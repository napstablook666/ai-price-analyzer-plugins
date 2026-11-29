import preset from "./preset.json" with { type: "json" };
import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { AIAPI_MODEL_CATALOG_ENDPOINT, AIAPI_MODEL_CATALOG_FORMAT, AIAPI_PRICE_KEYS, cookiePageAuth } from "@app/core/provider-registry.js";

export const sitePlugin = defineSitePlugin({
  preset,
  hosts: ["cn.aiapi.bot"],
  paths: ["/dashboard/model-prices"],
  adapter: { kind: "aiapi-model-catalog", endpoint: AIAPI_MODEL_CATALOG_ENDPOINT, method: "GET", responseFormat: AIAPI_MODEL_CATALOG_FORMAT },
  endpoint: AIAPI_MODEL_CATALOG_ENDPOINT,
  credentials: "include",
  requestOptions: { priceKeys: AIAPI_PRICE_KEYS, pageAuth: cookiePageAuth() },
  rationale: "AIAPI 通过已登录页面读取模型价格",
  extras: { openTemporaryPage: true },
});
