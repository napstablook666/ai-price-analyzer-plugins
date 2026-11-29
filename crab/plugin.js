import preset from "./preset.json" with { type: "json" };
import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { SUB2API_MODEL_PLAZA_ENDPOINT } from "@app/core/provider-registry.js";

export const sitePlugin = defineSitePlugin({
  preset,
  hosts: ["crab-ai.net"],
  paths: ["/model-plaza"],
  adapter: { kind: "sub2api-model-plaza", endpoint: SUB2API_MODEL_PLAZA_ENDPOINT, method: "GET", responseFormat: "sub2api-model-plaza" },
  endpoint: SUB2API_MODEL_PLAZA_ENDPOINT,
  matchAnyPath: true,
  rationale: "Crab-AI 的模型广场接口匿名可读，直连采集分组价",
  extras: {"preserveRechargeRateVerification":true,"preservePriceCurrency":true},
});
