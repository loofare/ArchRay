# 架构感知的安全升级审计

- **Canonical URL**: https://archray.dev/zh/guides/architecture-aware-security-upgrade/
- **Summary**: 用 OSV、impactOf 爆炸半径与分支最小安全版本，把嘈杂的依赖告警收敛成少量、可验证的升级决策。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

原始漏洞源只回答“有没有”，不回答“是否真的能被打到”。ArchRay 把每条告警接到真实导入模块，再展示直连邻居、上游调用方、必须保持的契约与业务流。

运行 `archray scan` 与 `archray audit`，只保留可达生产路径且已知修复版本的发现；用 impactOf 判断影响面，再让本地 Agent 给出最小补丁与验证步骤。

## 1. 先度量真实信号，而不是告警数量

锁文件里存在并不等于生产可达。ArchRay 在定级前记录导入模块、归因链与暴露面。

| 阶段 | 问题 | 决策 |
| --- | --- | --- |
| 原始 OSV 条目 | 包是否安装？ | 保留为清单 |
| 生产可达性 | 是否被生产入口导入？ | 移除纯开发噪音 |
| 图谱归属 | 哪个模块拥有该导入？ | 绑定层级与负责人 |
| 修复版本 | 是否已知安全分支？ | 生成可行动项 |

## 2. 修改前先读爆炸半径

impactOf 会返回模块、直连邻居、上游调用方、必须保持的契约和受影响业务流。触碰网关契约的大版本升级，与叶子依赖的补丁完全不是同一种决策。

- 把 `mustKeep` 当作 API 形状与协议契约的复核清单。
- 优先升级最窄的分支，并保持锁文件重复实例可见。
- 极严环境直接输出本地命令，不上传项目元数据。

## 3. 生成最小可审阅任务包

本地 Agent 会拿到已安装版本、最小安全版本、分支路径与防越界护栏，不得发布、推送或触碰生产。

```sh
# 1) Scan and audit locally (no source upload)
archray scan . --json
archray audit . --offline --advisories docs/phase0/sample-advisories.json

# 2) Ask for one card's copy-ready repair package
archray audit . --advisory ARC-2026-0110 --prompt
```

## 常见问题

### ArchRay 会替代 OSV 或 Dependabot 吗？

不会。它把 OSV/KEV/EPSS 当作信号，再叠加仓库归属、可达性与架构影响，帮助人做优先级。

### 66% 降噪是什么口径？

这是 Phase 0 基准在 scope、归因与可达性过滤后测得的 P2 占比，不代表每个仓库都恰好相同。

## 30 秒装入你的仓库实测

纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。

## 继续阅读相关指南
