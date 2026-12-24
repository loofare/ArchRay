# 接手陌生代码库：健康度热点与平替规划指南

- **Canonical URL**: https://archray.dev/zh/guides/codebase-onboarding-health-migration/
- **Summary**: 如何利用 ArchRay 的拓扑、健康度热点与可替代性三大透镜快速摸底陌生或遗留代码库，区分实测与静态估算并安全规划组件迁移。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

接手老项目最怕“只见框线不见病灶”。ArchRay 在同一份经过源码验证的图谱上叠加拓扑、健康度热点与可替代性三重视角，让交接摸底、重构排期与组件平替有据可依。

ArchRay 基于同一份 `.archray/graph.json` 提供三种分析透镜：**拓扑视角**（L0–L9 分层与核心链路 Flow）、**健康度视角**（可拖拽总览面板，严格区分实测值与 `≈` 估算值）以及**可替代性视角**（工作量/风险评估、拓扑 diff 预览与一键复制 AI 迁移 Prompt）。

## 1. 一份图谱数据，三种深度审查透镜

面对几万行陌生代码，研发通常要连续回答三个问题：“请求怎么流转？”、“哪里最脆弱耦合最重？”、“哪些三方或老组件值得平替？”。ArchRay 将三类答案统一收敛到一个文件内：

| 分析透镜 | 核心呈现内容 | 证据与诚实口径 |
| --- | --- | --- |
| 拓扑视角 (Topology) | L0–L9 十层空间分区、`+N` 子模块折叠、分步业务 Flow 高亮 | 节点强制关联 `sourcePaths`，未证实关系隔离在未知项清单 |
| 健康度热点 (Health) | 可拖拽健康度总览卡片、按层健康分布、严重/警告热点清单 | 严格区隔 `measured`（源码实测）与 `estimated`（UI 标注 `≈`） |
| 可替代性 (Replaceability) | 高/中/低可替代评级、耦合点说明、开源平替/托管方案与拓扑 Diff | 仅在内存克隆视图中预览替换差异，绝不直接改动业务源码 |

## 2. 真实样本中被揪出的热点与安全隐患

正因为 AI 读的是具体实现文件而非 README 简介，健康度透镜能直观暴露藏在代码深处的结构隐患：

- FreshMart `order.service.ts`（`6,200` 行，实测 `measured`）：被标为严重热点——订单服务在同步链路内直接耦合库存锁与支付扣款，极易成为吞吐瓶颈。
- FreshMart 推荐引擎与 Elasticsearch：分别因“每次请求实时算向量无缓存”及“3 节点集群利用率不足 15%”被标为 `warn` 警告。
- RealWorld Express API（`30b68e1`）实测：在审查 `Auth & JWT` 源码时直接捕获“环境变量 `JWT_SECRET` 缺失时回退到硬编码字面量 `superSecret`”的严重风险。

## 3. 预览平替方案并导出团队交接产物

在可替代性视角下，标注了 `alternatives` 的节点支持一键对比自托管开源方案（如 Redis → Valkey / Dragonfly、Passport → Keycloak）与托管 SaaS（如 Passport → Clerk），确认上下游影响后再复制迁移 Prompt：

```sh
# 通过 URL 参数直达沙盒指定透镜（支持中英文）：
https://archray.dev/demo?locale=zh-CN&projection=3d&lens=health
https://archray.dev/demo?locale=zh-CN&projection=3d&lens=replaceability

# 本地仅保留服务与数据层并切换蓝图主题：
./.archray/archray build .archray/graph.json --layers service,data --style blueprint --force
```

## 常见问题

### 为什么健康度总览旁边会出现 ≈ 符号？

ArchRay 严格把代码统计出的真实数值（`origin: "measured"`，如文件数、代码行数）与静态推导的复杂度/健康评分（`origin: "estimated"`，带 `≈` 前缀）分开标注，避免把静态评估误当成线上 APM 监控。

### 点击“预览目标”对比 Clerk 或 Keycloak 会修改我的本地文件吗？

完全不会。方案预览只在浏览器内存中对图谱副本执行安全 Patch 演算；确认方案可行后，再由你主动复制迁移 Prompt 发给 AI 编程助手修改代码。

### 调好的视角、缩放与隐藏层怎么发给新同事交接？

可在顶部工具栏导出 `view.json`（保存相机坐标、旋转角度、透镜与层筛选状态），或直接导出无裁切全画幅 PNG 与离线二维码海报。

## 30 秒装入你的仓库实测

纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。

## 继续阅读相关指南
