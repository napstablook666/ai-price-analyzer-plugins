import preset from "./preset.json" with { type: "json" };
import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { TOKENFLUX_PRICING_ENDPOINT } from "@app/core/provider-registry.js";

export const sitePlugin = defineSitePlugin({
  preset,
  hosts: ["tokenflux.cloud"],
  paths: ["/", "/pricing"],
  baseUrlPath: "/pricing",
  adapter: { kind: "tokenflux", endpoint: TOKENFLUX_PRICING_ENDPOINT, method: "GET", responseFormat: "tokenflux" },
  endpoint: TOKENFLUX_PRICING_ENDPOINT,
  matchAnyPath: true,
  rationale: "TokenFlux 通过公开定价 API 直连采集",
  extras: { preserveRechargeRateVerification: true },
});
