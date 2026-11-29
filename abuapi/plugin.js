import preset from "./preset.json" with { type: "json" };
import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { DEFAULT_PRICING_ENDPOINT } from "@app/core/provider-registry.js";

const PRICE_MAP = {"base":"tokenflux"};

export const sitePlugin = defineSitePlugin({
  preset,
  hosts: ["www.abuai.chat"],
  paths: ["/pricing", "/console/topup"],
  adapter: { kind: "declarative", endpoint: DEFAULT_PRICING_ENDPOINT, method: "GET", responseFormat: "price-map", priceMap: PRICE_MAP },
  endpoint: DEFAULT_PRICING_ENDPOINT,
  matchAnyPath: true,
  rationale: "AbuAPI 的 /api/pricing 匿名可读，245 个模型 24 个分组，充值口径按站点自报字段核过",
});
