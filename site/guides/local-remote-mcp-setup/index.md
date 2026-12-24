# Local and Remote MCP Setup

- **Canonical URL**: https://archray.dev/guides/local-remote-mcp-setup/
- **Summary**: Connect ArchRay through Local Stdio MCP for private graph queries or Remote HTTP MCP for a shared, continuously updated advisory hub.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

Two transports, one vocabulary: inspect architecture and impact locally, or query the verified advisory hub remotely without uploading source.

Add the Local Stdio MCP for private repository queries. Add Remote HTTP MCP when you want the shared hub and ready-made upgrade playbooks. Both use explicit project paths and sanitized payloads.

## 1. Local Stdio MCP

The local server runs as a child process and reads the repository on your machine. It exposes five tools: architecture, impact, structure issues, dependency audit and diagram rendering.

```sh
# Local stdio MCP (inside the repo)
npx -y @archray/mcp

# Remote HTTP MCP
# https://mcp.archray.dev
```

## 2. Remote HTTP MCP

The remote endpoint serves the same decision vocabulary from the hub snapshot. It never needs source paths; public tier returns the decision layer, Pro keys unlock the playbook and agent prompt.

| Need | Local Stdio | Remote HTTP |
| --- | --- | --- |
| Private source graph | Yes | No source upload |
| Shared verified advisories | Local card file | Yes |
| AI client setup | Command + project path | URL + API key |

## 3. Claude Code, Cursor and Codex

Point the host at the MCP server once, then ask for an architecture summary or impact query in natural language. Keep project_path explicit so a session cannot inspect the wrong repository.

- Claude Code: add the stdio command to the project MCP configuration.
- Cursor: register the same command in the MCP settings and restart the workspace.
- Codex: use the stdio server through the project MCP block; keep keys in environment variables.

## Frequently Asked Questions

### Does Remote MCP receive my source code?

No. The remote call sends only sanitized package inventory; rendering and graph impact stay local.

### Which transport should a team start with?

Start Local Stdio for private graph work. Add Remote HTTP when the team needs a shared, continuously updated advisory feed.

## Try ArchRay on your repository in 30 seconds

100% local CLI and single-file offline HTML across Claude Code, Cursor, Antigravity, Pi, and Codex.

## Related Guides & Reference
