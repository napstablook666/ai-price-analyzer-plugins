import preset from "./preset.json" with { type: "json" };
import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { DEFAULT_PRICING_ENDPOINT as PRICING_ENDPOINT } from "@app/core/provider-registry.js";

const PRICE_MAP = {"base":"allrouter"};

export const sitePlugin = defineSitePlugin({
  preset,
  hosts: ["xycai.cn", "www.xycai.cn", "xyc.ai", "www.xyc.ai"],
  paths: ["/", "/pricing", "/console", "/console/topup"],
  adapter: { kind: "declarative", endpoint: PRICING_ENDPOINT, method: "GET", responseFormat: "price-map", priceMap: PRICE_MAP },
  endpoint: PRICING_ENDPOINT,
  matchAnyPath: true,
  rationale: "星云中转 的 /api/pricing 匿名可读，在售模型、分组倍率、表达式都不需要登录",
});
