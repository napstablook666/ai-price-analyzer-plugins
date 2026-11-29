import preset from "./preset.json" with { type: "json" };
import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { ALLROUTER_PRICING_ENDPOINT } from "@app/core/provider-registry.js";

const PRICE_MAP = {"base":"allrouter"};

export const sitePlugin = defineSitePlugin({
  preset,
  hosts: ["allrouter.cc", "www.allrouter.cc"],
  paths: ["/", "/console", "/console/topup"],
  baseUrlPath: "/console/topup",
  adapter: { kind: "declarative", endpoint: ALLROUTER_PRICING_ENDPOINT, method: "GET", responseFormat: "price-map", priceMap: PRICE_MAP },
  endpoint: ALLROUTER_PRICING_ENDPOINT,
  matchAnyPath: true,
  rationale: "AllRouter 的 /api/pricing 匿名可读，在售模型、分组倍率、充值口径都不需要登录",
});
