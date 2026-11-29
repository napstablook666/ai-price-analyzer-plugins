import preset from "./preset.json" with { type: "json" };
import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { RELAYROUTER_PRICING_ENDPOINT } from "@app/core/provider-registry.js";

const PRICE_MAP = {"base":"relayrouter"};

export const sitePlugin = defineSitePlugin({
  preset,
  hosts: ["sucloud.vip", "www.sucloud.vip"],
  paths: ["/pricing", "/console/topup", "/"],
  adapter: { kind: "declarative", endpoint: RELAYROUTER_PRICING_ENDPOINT, method: "GET", responseFormat: "price-map", priceMap: PRICE_MAP },
  endpoint: RELAYROUTER_PRICING_ENDPOINT,
  matchAnyPath: true,
  rationale: "SuCloud 公开 /api/pricing 直连采集，321 个模型 83 个分组，报文与 RelayRouter 同源",
});
