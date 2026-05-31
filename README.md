# 今日热搜

多平台热搜聚合网站。一个页面聚合微博、知乎、B 站实时热榜，访客无需登录即可浏览。

## 版本

- **V0.1** ✅ 纯静态 HTML，Mock 数据，3 平台，响应式布局
- **V0.2** 🚧 React + Vite + Express，真实数据接入

## 技术栈

| 层 | 选型 | 部署 |
|------|------|------|
| 前端 | React 18 + TypeScript + Vite | Vercel |
| 后端 | Node.js + Express | Railway |
| 缓存 | 内存 Map + cache-dump.json | — |

## 本地开发

```bash
# 后端
cd server && npm run dev     # Express，端口 3001

# 前端
cd client && npm run dev     # Vite，端口 5173
```

## 文档

- [PRD](PRD-今日热搜.md)
- [技术设计](技术设计-今日热搜.md)
- [需求研究](今日热搜-需求研究.md)
