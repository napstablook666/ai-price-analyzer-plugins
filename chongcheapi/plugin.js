import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { DEFAULT_PRICING_ENDPOINT, requestPolicy } from "@app/core/provider-registry.js";
import { tokenfluxPriceMap } from "@app/core/price-maps/tokenflux.js";
import preset from "./preset.json" with { type: "json" };

const FREE_BILLING_EXPR = 'tier("free", 0)';
const PRICE_MAP = {
  ...tokenfluxPriceMap,
  source: "chongcheapi",
  rules: [
    {
      when: { path: "billing_expr", equals: FREE_BILLING_EXPR },
      kind: "token",
      input: "model_ratio * 0",
      output: "model_ratio * 0",
      tierName: "免费"
    },
    ...tokenfluxPriceMap.rules
  ]
};
const IMAGE_GROUP = "生图模型";


function pricePerImage(expression) {
  const insertions = [];
  let cursor = 0;
  while (cursor < expression.length) {
    const match = /\btier\s*\(/g;
    match.lastIndex = cursor;
    const found = match.exec(expression);
    if (!found) break;

    const open = found.index + found[0].lastIndexOf("(");
    let depth = 1;
    let quote = null;
    let escaped = false;
    let close = open + 1;
    for (; close < expression.length && depth > 0; close += 1) {
      const char = expression[close];
      if (quote) {
        if (escaped) escaped = false;
        else if (char === "\\") escaped = true;
        else if (char === quote) quote = null;
      } else if (char === "\"" || char === "'") {
        quote = char;
      } else if (char === "(") {
        depth += 1;
      } else if (char === ")") {
        depth -= 1;
      }
    }
    if (depth !== 0) break;

    const after = expression.slice(close);
    if (!/^\s*\*\s*image_count\b/i.test(after)) insertions.push(close);
    cursor = close;
  }

  for (const index of insertions.reverse()) {
    expression = `${expression.slice(0, index)} * image_count${expression.slice(index)}`;
  }
  return expression;
}

function normalizeImageBillingUnits(payload) {
  if (!Array.isArray(payload?.data)) return payload;

  let changed = false;
  const data = payload.data.map(item => {
    if (!item?.enable_groups?.includes(IMAGE_GROUP) || typeof item.billing_expr !== "string") return item;
    const billingExpr = pricePerImage(item.billing_expr);
    if (billingExpr === item.billing_expr) return item;
    changed = true;
    return { ...item, billing_expr: billingExpr };
  });

  return changed ? { ...payload, data } : payload;
}

export const sitePlugin = {
  ...defineSitePlugin({
    preset,
    hosts: ["chongcheapi.com", "www.chongcheapi.com"],
    paths: ["/", "/pricing", "/dashboard", "/console", "/topup", "/console/topup", "/sign-in"],
    adapter: {
      kind: "declarative",
      endpoint: DEFAULT_PRICING_ENDPOINT,
      method: "GET",
      responseFormat: "price-map",
      priceMap: PRICE_MAP
    },
    endpoint: DEFAULT_PRICING_ENDPOINT,
    matchAnyPath: true,
    rationale: "匿名 /api/pricing 返回 101 个模型、18 个倍率组；公开页面标价为美元，生图表达式按站点说明展开为每张图片计价。充值详情接口需要登录，1:1 未验证。"
  }),
  preserveRechargeRateVerification: true,
  request: requestPolicy(() => DEFAULT_PRICING_ENDPOINT, {
    credentials: "omit",
    decodeResponse: normalizeImageBillingUnits
  })
};
