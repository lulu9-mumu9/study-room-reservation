# study-room-reservation

自习室座位预约系统（课程实训项目）。

## 技术栈

- Next.js 14 + React 18
- Tailwind CSS
- 预约数据保存在浏览器本地存储（localStorage），无需后端数据库

## 页面说明

- 首页：自习室列表入口
- 座位选择：按自习室查看座位，区分空闲 / 已约 / 使用中，校验时间冲突
- 我的预约：查看和取消已提交的预约

## 本地运行

```bash
npm install
npm run dev
```

打开 http://localhost:3000 查看。

## 部署记录

- 2026-12-20：修复模块路径别名解析、类型与冗余路由问题，重新触发生产部署。
