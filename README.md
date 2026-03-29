# 公寓房源聚合平台（微服务 + Vue）

该仓库提供一个可直接二次开发的 MVP：

- **后端**：基于 Node.js 的微服务架构（网关 + 用户 + 房源 + 预约服务）
- **前端**：
  - `frontend/admin-vue`：公司内部后台管理系统（Vue 3）
  - `frontend/miniapp-vue`：面向租客的小程序风格前端（Vue 3 移动端 UI）
- **UI 方案**：`docs/ui-design.md` 包含信息架构、页面线框图和交互流程。

## 目录结构

```txt
.
├── backend
│   ├── docker-compose.yml
│   ├── gateway
│   └── services
│       ├── booking-service
│       ├── property-service
│       └── user-service
├── docs
│   └── ui-design.md
└── frontend
    ├── admin-vue
    └── miniapp-vue
```

## 快速启动（开发模式）

### 1) 后端微服务

```bash
cd backend/services/user-service && npm i && npm run dev
cd backend/services/property-service && npm i && npm run dev
cd backend/services/booking-service && npm i && npm run dev
cd backend/gateway && npm i && npm run dev
```

网关默认地址：`http://localhost:8080`

### 2) 前端（后台）

```bash
cd frontend/admin-vue
npm i
npm run dev
```

### 3) 前端（小程序风格）

```bash
cd frontend/miniapp-vue
npm i
npm run dev
```

## 服务端接口总览

- `GET /api/properties`：房源列表
- `GET /api/properties/:id`：房源详情
- `POST /api/properties`：新增房源（后台）
- `POST /api/users/login`：登录
- `GET /api/bookings`：预约列表（后台）
- `POST /api/bookings`：创建看房预约（小程序端）

> 说明：当前为演示级代码，数据存储为内存，可替换成 MySQL + Redis + 消息队列。
