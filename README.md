# 小程序发布平台 · 移动端

小程序发布平台的微信小程序客户端，用于在手机上查看发布单进度、处理审批待办。

- 技术栈：Taro 4.1.9 + React 18 + TypeScript + SCSS Modules
- 目标平台：微信小程序（AppID `wxd77c9c69e53df7f3`）
- 状态管理：zustand
- 数据来源：当前为本地 mock，接入后端只需切换一个开关

## 功能

| 页面 | 说明 |
| --- | --- |
| 登录 | 账号密码登录，登录态写入本地缓存 |
| 发布单 | 发布单列表、状态筛选、构建进度、下拉刷新 |
| 待办 | 待审批 / 构建失败 / 待核对 分类列表 |
| 我的 | 用户信息、退出登录 |
| 发布单详情 | 基本信息、构建任务、进度时间线、审批通过/驳回 |

## 目录结构

```
src/
├── app.config.ts          # 全局配置（页面、tabBar）
├── app.tsx                # 入口
├── app.scss               # 全局样式
├── assets/tabbar/         # tabBar 图标（SVG）
├── components/            # StatusTag / OrderCard / Timeline / EmptyState
├── data/                  # mock 数据（orders / todos / user）
├── pages/                 # login / orders / todos / mine / order-detail
├── services/              # request / auth / orders
├── store/                 # useAuthStore（zustand）
├── styles/                # theme / variables / compat
├── types/                 # 类型定义
└── utils/                 # 格式化工具
```

## 本地开发

```bash
npm ci
npm run dev:mp-weixin   # 开发模式，产物输出到 dist/
npm run dev:h5         # 浏览器预览
```

构建：

```bash
npm run build:mp-weixin   # 微信小程序，产物 dist/
```

> 依赖安装必须走 `npm ci`。仓库内 `.npmrc` 已固定 `legacy-peer-deps=true`，用于绕开 Taro 模板自带的 webpack 版本冲突，请勿删除。

## 发布平台构建配置

在发布平台创建构建修订时按下表填写：

| 字段 | 值 |
| --- | --- |
| Node / npm | 22.13.0 / 10.9.2（平台固定） |
| 安装命令 | `npm ci` |
| 构建脚本 | `build:mp-weixin` |
| 产物目录 | `dist` |
| 必需文件 | `app.json`、`app.js` |

产物目录 `dist` 下会生成 `app.json`、`app.js`、`project.config.json` 等小程序运行文件。

## 接入真实后端

`src/services/request.ts` 中：

```ts
export const API_BASE_URL = 'http://47.113.204.30:8080';
export const USE_MOCK = true;
```

- `USE_MOCK = true`：使用 `src/data/` 下的本地 mock 数据，便于界面预览
- `USE_MOCK = false`：走真实接口，各 service 已写好请求分支

已对接/预留的接口：

| 能力 | 接口 |
| --- | --- |
| 登录 | `POST /api/v1/auth/login` |
| 当前用户 | `GET /api/v1/auth/me` |
| 退出登录 | `POST /api/v1/auth/logout` |
| 发布单详情 | `GET /api/v1/release-orders/{orderId}` |
| 发布单列表 | `GET /api/v1/release-orders`（待后端提供） |
| 待办列表 | `GET /api/v1/approvals/todos`（待后端提供） |
| 审批通过 | `POST /api/v1/release-orders/{orderId}/actions/approve`（待后端提供） |
| 审批驳回 | `POST /api/v1/release-orders/{orderId}/actions/reject`（待后端提供） |

## 上线前必须处理

1. **HTTPS 域名**：小程序正式环境要求 HTTPS 且域名已备案，并在微信公众平台配置为 `request 合法域名`。当前服务端为 HTTP，仅可用于开发者工具勾选「不校验合法域名」的调试。
2. **登录态**：服务端当前是 Session + CSRF Cookie，小程序对 Cookie 支持有限。正式接入前建议后端补充 Token（`Authorization: Bearer`）登录方式。
3. **mock 开关**：上线前把 `USE_MOCK` 置为 `false`，避免展示演示数据。

## 演示账号

mock 模式下任意账号均可，密码固定为 `123456`。
