import preset from "./preset.json" with { type: "json" };
import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { DEFAULT_PRICING_ENDPOINT } from "@app/core/provider-registry.js";

const PRICE_MAP = {"base":"tokenflux"};

export const sitePlugin = defineSitePlugin({
  preset,
  hosts: ["undyapi.com", "www.undyapi.com"],
  paths: ["/", "/pricing", "/console/topup"],
  baseUrlPath: "/pricing",
  adapter: { kind: "declarative", endpoint: DEFAULT_PRICING_ENDPOINT, method: "GET", responseFormat: "price-map", priceMap: PRICE_MAP },
  endpoint: DEFAULT_PRICING_ENDPOINT,
  matchAnyPath: true,
  rationale: "Undy API 的 /api/pricing 匿名可读，88 个模型 75 个分组，充值口径按站点自报字段核过",
});
