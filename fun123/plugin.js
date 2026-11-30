import preset from "./preset.json" with { type: "json" };
import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { SUB2API_MODEL_PLAZA_ENDPOINT } from "@app/core/provider-registry.js";

export const sitePlugin = defineSitePlugin({
  preset,
  hosts: ["fun123.ai"],
  paths: ["/", "/pricing", "/model-plaza"],
  adapter: { kind: "sub2api-model-plaza", endpoint: SUB2API_MODEL_PLAZA_ENDPOINT, method: "GET", responseFormat: "sub2api-model-plaza" },
  endpoint: SUB2API_MODEL_PLAZA_ENDPOINT,
  matchAnyPath: true,
  rationale: "fun123.ai 的模型广场接口匿名可读，分组倍率 0.07–1，含长上下文档与图片/视频模型",
  extras: {"preserveRechargeRateVerification":true,"preservePriceCurrency":true}
});
