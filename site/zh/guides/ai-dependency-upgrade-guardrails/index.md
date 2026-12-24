# AI 依赖升级防越界护栏

- **Canonical URL**: https://archray.dev/zh/guides/ai-dependency-upgrade-guardrails/
- **Summary**: 给编码 Agent 一个确定性的修复任务包：精确分支、最小安全版本、真实爆炸半径与明确边界，而不是一句模糊的“升级依赖”。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Agent 需要的是有边界的任务，不是愿望。ArchRay 把已安装版本、修复版本、架构影响、避坑提示、验证步骤与停止条件渲染成任务包。

已有情报卡时使用本地提示词；粘贴到 Claude Code、Cursor、Codex 或任意 Agent，要求先给计划、再做最小补丁、最后跑测试与锁文件核验。

## 1. 修复任务包包含什么

任务包由生成发现所依据的同一张已核验情报卡与图谱生成，明确写清已安装版本与精确安全版本，不存在“升到最新”的捷径。

| 区块 | 用途 |
| --- | --- |
| 决策卡 | 紧急度、证据、修复版本、分支 EOL |
| 架构影响 | direct、upstream、mustKeep、flows |
| 升级路径 | 受影响范围 → 最小安全版本 |
| 护栏 | 禁止推送、发布、生产操作与密钥访问 |
| 验证 | 测试、锁文件一致性、冒烟检查 |

## 2. 本地运行

极严命令只需要情报 ID 与本地卡文件，直接打印任务包，不发送任何项目元数据。

```sh
# 1) Scan and audit locally (no source upload)
archray scan . --json
archray audit . --offline --advisories docs/phase0/sample-advisories.json

# 2) Ask for one card's copy-ready repair package
archray audit . --advisory ARC-2026-0110 --prompt
```

## 3. 审 Agent，不只审 diff

要求 Agent 复述受影响模块、必须保持的契约与回滚路径。改动无关文件或隐藏第二份锁文件副本的补丁，视为失败修复。

- 拒绝悄悄跨大版本的升级。
- 要求显式锁文件一致性核验。
- 把生成的任务包与 PR 放在一起，便于审计。

## 常见问题

### 没有中台账号也能运行吗？

可以。使用 `archray audit --offline --advisories --advisory --prompt`，任务包完全在本地渲染。

### 这个提示词能保证升级安全吗？

不能。它负责限定任务与暴露证据；是否安全仍由测试和人工复核决定。

## 30 秒装入你的仓库实测

纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。

## 继续阅读相关指南
