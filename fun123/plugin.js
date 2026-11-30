import { defineSitePlugin } from "@app/core/site-plugin-factory.js";
import { localStoragePageAuth, SUB2API_MODEL_PLAZA_ENDPOINT } from "@app/core/provider-registry.js";
import preset from "./preset.json" with { type: "json" };

// 站点画像（2026-11-30 匿名实测 + 前端 bundle 逆向）：
//   /api/v1/model-plaza 匿名 200，报文是 sub2api 模型广场同款：data.vendors /
//   data.model_groups / data.prices，prices 行带 model_ratio / completion_ratio /
//   cache_ratio / cache_creation_ratio_5m / cache_creation_ratio_1h / billing_mode /
//   price / official_price / audio_ratio / tier_key / enable_groups。
//   19 个分组倍率 0.01 到 1，倍率口径：实付 = 官方价（USD/百万 token）× 倍率，
//   页面「实付价格(折后) $ / 1M token」列证实；音频 token 价 = 文本输入价 × audio_ratio。
// 登录态（bundle 逆向，2026-11-30）：localStorage 存 auth_token（access）、refresh_token、
//   token_expires_at（epoch 秒）；登录 POST /api/v1/auth/login，刷新 POST /api/v1/auth/refresh
//   （匿名 401，端点存在）。access 走 Authorization: Bearer <token>，价格接口匿名即可，
//   登录态主要为凭据仓与充值率核验（/api/v1/payment/plans 需 Authorization）服务。
//   报文字段名按 bundle 推导，真机未验证 → 标「待实测」。
const pageAuth = localStoragePageAuth(
  "auth_token",
  "Authorization",
  "未找到 Fun123 登录凭据，请先在当前 Chrome 配置文件登录后重试",
  "Bearer",
  [401, 403],
  {
    endpoint: "/api/v1/auth/refresh",
    requestTokenKey: "refresh_token",
    responsePath: "data",
    accessTokenKey: "access_token",
    refreshTokenKey: "refresh_token",
    expiresInKey: "expires_in",
    refreshTokenStorageKey: "refresh_token",
    expiresAtStorageKey: "token_expires_at",
    includeAccessToken: true,
    statuses: [400, 401, 403]
  }
);

export const sitePlugin = defineSitePlugin({
  preset,
  hosts: ["fun123.ai"],
  paths: ["/", "/pricing", "/model-plaza"],
  adapter: { kind: "sub2api-model-plaza", endpoint: SUB2API_MODEL_PLAZA_ENDPOINT, method: "GET", responseFormat: "sub2api-model-plaza" },
  endpoint: SUB2API_MODEL_PLAZA_ENDPOINT,
  matchAnyPath: true,
  rationale: "fun123.ai 的模型广场接口匿名可读，19 个分组倍率 0.01–1，含长上下文档与图片/视频模型",
  extras: { preserveRechargeRateVerification: true, preservePriceCurrency: true },
  requestOptions: { pageAuth }
});
