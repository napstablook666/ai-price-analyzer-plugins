import preset from "./preset.json" with { type: "json" };
import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { MAOLAO_PRICING_ENDPOINT } from "@app/core/provider-registry.js";

export const sitePlugin = defineSitePlugin({
  preset,
  hosts: ["maolaoapi.com"],
  paths: ["/pricing", "/", "/console/topup"],
  adapter: { kind: "tokenflux", endpoint: MAOLAO_PRICING_ENDPOINT, method: "GET", responseFormat: "tokenflux" },
  endpoint: MAOLAO_PRICING_ENDPOINT,
  matchAnyPath: true,
  rationale: "maolaoapi.com 通过公开定价 API 直连采集，充值档位已核验",
});
