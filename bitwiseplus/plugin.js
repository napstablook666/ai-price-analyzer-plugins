import preset from "./preset.json" with { type: "json" };
import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { DEFAULT_PRICING_ENDPOINT as PRICING_ENDPOINT } from "@app/core/provider-registry.js";

const PRICE_MAP = {"base":"allrouter"};

export const sitePlugin = defineSitePlugin({
  preset,
  hosts: ["bitwiseplus.cc"],
  paths: ["/", "/pricing", "/console", "/console/topup", "/topup"],
  adapter: { kind: "declarative", endpoint: PRICING_ENDPOINT, method: "GET", responseFormat: "price-map", priceMap: PRICE_MAP },
  endpoint: PRICING_ENDPOINT,
  matchAnyPath: true,
  rationale: "BitwisePlus 的 /api/pricing 匿名可读，16 个模型 54 条价目与分组倍率都不需要登录",
});
