# Cursor 代码库空间可视化指南

- **Canonical URL**: https://archray.dev/zh/guides/cursor-codebase-visualization/
- **Summary**: 在 Cursor 中安装 ArchRay 的 .cursor/rules 规则与斜杠指令，让 Agent 基于源码证据构建 3D 立体与 2D Bento 离线架构图。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

给 Cursor Composer 和 Agent 装上一副“空间架构透视镜”：直读代码依赖、标出耦合热点、并导出可脱离 IDE 分享的单文件交互架构图。

在仓库根目录执行 `sh -s -- . cursor`，会自动写入 `.cursor/rules/archray.mdc` 与斜杠命令（`/archray`、`/archray-frontend`、`/archray-backend`、`/archray-data`）。新开 Cursor 会话触发后，即可生成带源码依据的 `.archray/graph.json` 与离线 3D/2D `.archray/index.html`。

## 1. 一键写入 Cursor 规则与快捷命令

如果团队成员混用 Claude Code 和 Cursor，安装时可直接用逗号拼接（`claude,cursor`），两套宿主共用同一份 `.archray/tool` 与语义规范：

| 写入宿主路径 | 在 Cursor 中的作用 |
| --- | --- |
| .cursor/rules/archray.mdc | 持久化工程规则，规范 Agent 先核验真实源码再写入 Graph v2 JSON |
| .cursor/commands/archray*.md | 提供 `/archray` 与分层短命令（`/archray-frontend`、`/archray-backend`、`/archray-data`） |
| .archray/tool/schema/graph.schema.json | TypeBox 强校验契约，彻底拦截无效节点、断边和坐标幻觉 |

```sh
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . cursor
# 多宿主共用一份仓库图谱：
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . claude,cursor
```

## 2. Cursor 触发语法与局部切片工作流

注意 Cursor 预置命令使用短横线连接（如 `/archray-frontend`）；也可直接在 Composer / Agent 里用中文自然语言触发，因为 `.cursor/rules/archray.mdc` 已纳入工作区规则：

```sh
# 在 Cursor 对话框输入：
/archray

# 只审视前端及其一跳关联接口：
/archray-frontend

# 零 Token 消耗切换极光玻璃（Glass）主题与跨层切片：
./.archray/archray build .archray/graph.json --layers frontend,gateway,data --style glass --force --no-open
```

## 3. 为什么 Cursor 重度用户喜欢配合 ArchRay？

重构老项目或跨模块排错时，纯文本对话很快会被上下滚动淹没。ArchRay 为 Cursor 补充了持久化空间地图：

- 直观定位热点：用健康度视图把 6,200 行同步锁或硬编码密钥风险直接亮在模块卡片上，不必来回翻 grep 标签页。
- 平替方案直连 Composer：在可替代性面板比较完工作量与风险后，直接把迁移 Prompt 复制回 Cursor 让 Agent 执行改动。
- 跨部门无障碍分享：导出 `.archray/index.html` 或高清整图 PNG 发给产品、运维或未打开 Cursor 的同事。

## 常见问题

### Claude Code 和 Cursor 可以在同一个仓库共存吗？

可以。安装时传入 `claude,cursor` 或 `all`，两者生成和消费同一份 `.archray/graph.json`，图谱格式完全通用。

### ArchRay 会拖慢 Cursor 的代码库索引或常驻后台进程吗？

不会。ArchRay 不需要启动常驻 MCP Server，规则文件只是轻量 Markdown，CLI 仅在构建或校验图谱时按需执行毫秒级计算。

### 纯后端仓库执行 `/archray-frontend` 会直接报错中断吗？

不会卡死。预设指令检测到仓库缺少对应层时，会自动回退到真实存在的层重建图谱，并向你说明哪些层在当前项目不存在。

## 30 秒装入你的仓库实测

纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。

## 继续阅读相关指南
