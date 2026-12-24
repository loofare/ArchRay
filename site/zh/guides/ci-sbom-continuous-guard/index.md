# 5 行 CI SBOM 持续守护

- **Canonical URL**: https://archray.dev/zh/guides/ci-sbom-continuous-guard/
- **Summary**: 用五行 GitHub Action 扫描锁文件、剥离私有元数据并刷新受守护项目，让 P0 情报在升级冲刺前抵达。
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

持续守护不应以上传源码为代价。Action 复用与 CLI 相同的扫描与脱敏逻辑，在主干构建或定时任务中刷新一条项目记录。

加入 `loofare/archray/actions/sbom-sync@main` 并配置仓库 Secret。standard 带层级/暴露面，strict 只发包名与版本；P0 即时发送，P1 汇总为周报。

## 1. 五行 Action

Action 委托本地 CLI 执行，扫描与脱敏逻辑和开发者手跑 `archray watch` 完全一致。

```sh
- uses: loofare/archray/actions/sbom-sync@main
  with:
    hub-url: https://mcp.archray.dev
    api-key: ${{ secrets.ARCHRAY_API_KEY }}
    project-name: ${{ github.repository }}
```

## 2. standard 与 strict

standard 发送脱敏后的包名、版本、作用域、层级与暴露面布尔值；strict 只发送生态、包名、版本。源码路径、私有包与密钥永不离开 Runner。

| 字段 | standard | strict |
| --- | --- | --- |
| 包名 + 版本 | 是 | 是 |
| 作用域/层级/暴露面 | 是 | 否 |
| 源码/路径/密钥 | 永不 | 永不 |
| 私有包 | 永不 | 永不 |

## 3. P0 即时、P1 周报、P2 静默

守护引擎按情报卡、包、版本去重。P1 升级为 P0 会重新触发；完全干净的项目只收可选的月度健康报。

- P0：巡检窗口内即时邮件 + Slack/飞书/钉钉 Webhook。
- P1：每周一次汇总，不产生每日噪音。
- P2：只计数，不推送。

## 常见问题

### Action 会上传锁文件吗？

不会。只上传共享 CLI 脱敏器生成的组件清单。

### 可以定时跑吗？

可以。主干推送加每日 cron；中台会按项目幂等更新并去重。

## 30 秒装入你的仓库实测

纯本地运行、零源码上传，支持 Claude Code、Cursor、Antigravity、Pi 与 Codex。

## 继续阅读相关指南
