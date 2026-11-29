import preset from "./preset.json" with { type: "json" };
import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { DEFAULT_PRICING_ENDPOINT } from "@app/core/provider-registry.js";

const PRICE_MAP = {"base":"tokenflux"};

export const sitePlugin = defineSitePlugin({
  preset,
  hosts: ["coderelay.cn", "www.coderelay.cn"],
  paths: ["/", "/pricing", "/console/topup"],
  baseUrlPath: "/pricing",
  adapter: { kind: "declarative", endpoint: DEFAULT_PRICING_ENDPOINT, method: "GET", responseFormat: "price-map", priceMap: PRICE_MAP },
  endpoint: DEFAULT_PRICING_ENDPOINT,
  matchAnyPath: true,
  rationale: "CodeRelay 的 /api/pricing 匿名可读，54 个模型 16 个分组，充值口径按站点自报字段核过",
});
