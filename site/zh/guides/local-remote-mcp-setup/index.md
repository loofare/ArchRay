# Local 与 Remote MCP 接入

- **Canonical URL**: https://archray.dev/zh/guides/local-remote-mcp-setup/
- **Summary**: 用 Local Stdio MCP 查询私有图谱，或用 Remote HTTP MCP 共享持续更新的情报中台；两种传输共用一套决策语言。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

两种传输，一套词汇：本地查架构与影响，远程查已核验情报；无论哪种都不上传源码。

需要私有仓库图谱时接入 Local Stdio MCP；需要共享中台与现成升级 playbook 时接入 Remote HTTP MCP。两者都要求显式 project_path，并只发送脱敏载荷。

## 1. Local Stdio MCP

本地服务作为子进程运行，源码始终留在本机。它提供五个工具：架构、影响面、结构问题、依赖审计与图谱渲染。

```sh
# Local stdio MCP (inside the repo)
npx -y @archray/mcp

# Remote HTTP MCP
# https://mcp.archray.dev
```

## 2. Remote HTTP MCP

远程端点从中台快照返回同一套决策词汇。它不需要源码路径；公开层返回决策信息，Pro Key 解锁 playbook 与 Agent 提示词。

| 需求 | Local Stdio | Remote HTTP |
| --- | --- | --- |
| 私有源码图谱 | 支持 | 不上传源码 |
| 共享已核验情报 | 本地卡片文件 | 支持 |
| AI 客户端接入 | 命令 + 项目路径 | URL + API Key |

## 3. Claude Code、Cursor 与 Codex

在宿主里注册一次 MCP 服务，然后用自然语言请求架构摘要或影响面。始终显式传 project_path，避免会话读错仓库。

- Claude Code：把 stdio 命令加入项目 MCP 配置。
- Cursor：在 MCP 设置里注册同一命令并重启工作区。
- Codex：通过项目 MCP 块使用 stdio 服务，密钥放在环境变量。

## 常见问题

### Remote MCP 会收到我的源码吗？

不会。远程调用只发送脱敏包清单，渲染与图谱影响计算都留在本地。

### 团队应该先接哪种？

先用 Local Stdio 做私有图谱；需要共享持续更新的情报源时再接 Remote HTTP。

## 30 秒装入你的仓库实测

纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。

## 继续阅读相关指南
