# 公寓房源聚合平台（后台管理 + 小程序端）

本项目提供一个可落地的初始版本：

- **后台管理系统（Vue3 + Element Plus）**：房源管理、租客管理、预约看房、运营看板。
- **小程序端（Vue3 语法，可基于 uni-app 适配）**：房源浏览、筛选、预约、个人中心。
- **后端微服务（Java + Spring Cloud）**：网关服务 + 房源服务，提供统一 API。

> 这是一个可继续扩展的脚手架，已经包含 UI 结构、核心页面、REST API、基础数据模型。

## 目录结构

```txt
.
├── backend
│   ├── pom.xml
│   ├── gateway-service
│   └── housing-service
├── frontend
│   ├── admin-web
│   └── mini-app
└── docs
    └── ui-design.md
```

## 快速启动（建议）

### 1) 启动后端

```bash
cd backend
mvn spring-boot:run -pl gateway-service
mvn spring-boot:run -pl housing-service
```

- 网关默认端口：`8080`
- 房源服务端口：`8081`

### 2) 启动后台管理端

```bash
cd frontend/admin-web
npm install
npm run dev
```

### 3) 启动小程序端（H5 调试）

```bash
cd frontend/mini-app
npm install
npm run dev
```

## 核心接口

- `GET /api/houses`：房源列表（支持城市、价格区间、房型关键词筛选）
- `GET /api/houses/{id}`：房源详情
- `POST /api/admin/houses`：后台新增房源
- `PUT /api/admin/houses/{id}/status`：上下架
- `POST /api/reservations`：预约看房

详细 UI 与交互流程见 `docs/ui-design.md`。
