# Changelog

## v0.7.1（2026-12-12）

- **全站品牌与多语言重构（v077 Warm Paper Print Studio）**：启用全新 A1 矢量分层品牌图标（全站 favicon、页头与 3D/2D 视图 HUD、导出海报与离线单文件页签全部统一）；官网升级为暖米纸点阵印刷风格（支持浅色/深色双皮肤），全面支持 **6 种语言**（EN / 简体中文 / 日本語 / 한국어 / Deutsch / Español），覆盖首页、6 语种原生指南主页、6 语种安全情报总榜与 6 语种商用方案页（共 105 个可索引页、44 组对称 `hreflang`）。
- **MCP 生态分发与 GitHub Marketplace**：`@archray/mcp@0.7.1` 上架 npm、Official MCP Registry（`io.github.loofare/archray`）与 Glama（含 `Dockerfile`、`glama.json` 质检与 Remote HTTP MCP `https://mcp.archray.dev/mcp`）；根目录新增 `action.yml` 上架 GitHub Marketplace（`uses: loofare/ArchRay@v0.7.1`）。
- **安全情报扩充与 Open-Core 商用闭环**：公开核验安全情报扩充至 23 张（覆盖 npm / PyPI / Docker，7 路官方源每日同步）；明确 Open-Core 商用边界并上线 Stripe 订阅与自动发 Key 闭环（含 `/legal/terms/`、`/legal/privacy/`、`/legal/refund/` 14 天无理由退款政策）。

## v0.7.0（2026-12-10）

- **架构感知安全升级底座（零 LLM 确定性扫描 + 爆炸半径降噪）**：新增 `archray scan`（解析 npm / pnpm / yarn、PyPI `requirements.txt` / `pyproject.toml` / `poetry.lock` / `uv.lock` 以及 `Dockerfile` / `docker-compose.yml` 中间件镜像，冷启动生成 `measured` 骨架图并将包与中间件归属至架构模块）与 `archray audit`（结合 `core/src/layers.ts` 暴露面定级与 `impactOf` 爆炸半径将 P0 紧急 / P1 重要 / P2 噪声分层，支持 `--advisory <ARC-ID> --prompt` 本地拼装架构级 AI 修复任务包）。
- **Local Stdio MCP Server（5 个无状态工具）**：新增独立入口 `cli/bin/archray-mcp.mjs`、`archray mcp` 子命令与独立零依赖 npm 打包流水线 `@archray/mcp`，提供 `get_architecture`、`get_impact`、`list_structure_issues`、`audit_dependencies`、`render_diagram` 五个符合 MCP `2025-03-26` / `2024-11-05` 规范的无状态工具；Viewer 新增 `?select=<module_id>` 自动展开定位并打开详情侧栏。
- **零源码上传 CI SBOM 同步与持续守护协议**：新增 `archray watch`（`standard` / `strict` 两档字段白名单脱敏）与 5 行零依赖 GitHub Action（`actions/sbom-sync`）及 GitLab CI 模板（`docs/ci/`），严格拦截源码、文件路径、`.env`、密钥与私有作用域包名。
- **官网全面升级（v072 Refined Editorial Studio）与内容扩充**：统一全站 5 项零抖动顶栏导航与通用分享弹窗，切换为柔和克制的现代画廊视觉体系；新增 4 组 ArchRay v3 双语深度指南、安全情报公开决策页（含实时增量水合、P0 紧急插播横幅与站内检索）及 Pro / 企业方案页。

## v0.6.0（2026-11-19）

- **Style B 3D 空间全景 + 2D Bento 视觉重塑**：新增默认 3D 空间全景视图（四象限分离核心纵轴、异步/AI 侧翼、外部服务轨与底座，修正透视俯仰方向与分层画家遮挡排序，同层连线采用立体拱起贝塞尔曲线并带方向箭头，智能避让楼层与节点标签），同时重做 2D Bento 版图（平滑贝塞尔圆弧连线、超宽单层自动多行 Bento 网格重排、右翼外部虚线边界区）。
- **VisionOS 悬浮导航与可交互总览**：重排顶栏控制岛消除桌面端碰撞；新增拓扑/健康度/可替代性 `?` 帮助说明；健康度与可替代性总览支持拖拽、折叠、关闭与一键恢复；支持 3D/2D 完整无裁切“整图 PNG”导出与带离线开源二维码的分享海报导出；增强中英文全量双语校验与切换。
- **编码防护与乱码拦截**：CLI 读取 `graph.json` 自动兼容 UTF-8 BOM、UTF-16 LE/BE BOM 与 GB18030 中文解码，HTML 数据内嵌对非 ASCII 字符执行 `\uXXXX` 安全转义；校验器（`validate` / `build`）主动拦截 `\uFFFD` 替换符与 `????` / `API ??` 类问号占位符；`SKILL.md` 与 `/archray` 指令明确要求无 BOM UTF-8 写入。

## v0.5.1（2026-11-18）

- 修复默认楼层/等轴视图中节点标签随缩放计算失真问题，`autoZoom` 按当前投影包围盒计算，缩略图视口框与点击同步支持旋转。
- 斜杠命令与文档补齐 `--force` 用于重建派生的 `.archray/index.html`；详情页参考链接严格限制 `http:`/`https:` 协议；`SKILL.md` 统一全球唯一节点 ID 与 19 种已知 `kind`。
- 自更新链路拒绝非本地明文 `http://` 与跳转降级，增加超时/体积限制，并在解压前预检归档路径与条目类型；引导脚本修复 POSIX `sh` `shift` 参数处理与正则转义。
- `install` 失败回滚清理新建空目录并恢复文件权限；`uninstall` 精确清理所选宿主空目录并对未安装宿主给出明确提示；`doctor` 增加 `tar` 可用性检查。
- 纳入 `cli/` 与 `scripts/*.ts` 类型检查（`tsconfig.cli.json`）并新增 Ubuntu / macOS / Windows GitHub Actions CI。

## v0.5.0（2026-11-18）

- 项目内 `archray update` / `update --check`，保留 graph/view/index。
- `archray uninstall` 默认保留数据，`--purge` 完整清除。
- 一次性 bootstrap 安装/旧版升级；`.archray/archray` 短命令。
- 楼层/等轴导航、缩略图、健康度与可替代性总览。

## v0.4.0（2026-11-17）

- AI 宿主：Claude Code、Cursor、Antigravity、Pi、Codex；`install --agent all` 一次安装。
- 真实仓库验证：前端 saas-starter、后端 Express + Prisma、大型 Cal.com 包级架构。
- 大图可读缩放：25+ 模块在宽屏按布局边界打开到可读字号，最高 4×；Fit 回全图。
- 知识库与图标：212 条技术/品牌提示、167 个品牌图标。
- 单文件离线 HTML；四套风格；分层、下钻、链路、导出与视图保存。

## 视觉与导航更新（2026-11-18）

- 默认楼层视图；等轴/平面可切换。
- 滚轮以指针为中心缩放；拖拽平移；右键或 Alt+拖拽旋转等轴/楼层。
- 全屏与缩略图导航。
- 健康度总览：评分、热点、分层健康。
- 可替代性总览：高/中/低/未分析分布、锁定点、已保存方案。
- 深色/浅色主题与悬浮工具栏更新。
