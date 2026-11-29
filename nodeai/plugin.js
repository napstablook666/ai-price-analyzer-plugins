import preset from "./preset.json" with { type: "json" };
import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { NODEAI_MODEL_PLAZA_ENDPOINT } from "@app/core/provider-registry.js";

export const sitePlugin = defineSitePlugin({
  preset,
  hosts: ["nodeai.cc"],
  paths: ["/model-plaza"],
  adapter: { kind: "nodeai-model-plaza", endpoint: NODEAI_MODEL_PLAZA_ENDPOINT, method: "GET", responseFormat: "nodeai-model-plaza" },
  endpoint: NODEAI_MODEL_PLAZA_ENDPOINT,
  rationale: "NodeAI 通过公开模型广场 API 直连采集",
});
