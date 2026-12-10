# ArchRay SBOM Sync Action

Five lines of workflow config keep a repository's sanitized SBOM fresh in ArchRay Guard. No source code, local paths, `.env` files or private package names are uploaded.

```yaml
- uses: loofare/ArchRay@v0.7.1
  with:
    hub-url: https://mcp.archray.dev
    api-key: ${{ secrets.ARCHRAY_API_KEY }}
    project-name: ${{ github.repository }}
```

The subpath form `loofare/ArchRay/actions/sbom-sync@v0.7.1` remains supported for backwards compatibility.

## Privacy modes

| Field | standard | strict |
|---|---|---|
| ecosystem, package name, version | yes | yes |
| scope, layer category, exposed, in_core_flow | yes | no |
| source code, file paths, `.env`, secrets | never | never |
| private packages and private registries | never | never |

## Inputs

- `hub-url` — ArchRay hub origin, default `https://mcp.archray.dev`
- `api-key` — required; store in GitHub Secrets
- `project-path` — path to scan, default `.`
- `project-name` — name used in guard emails, default repository name
- `privacy-mode` — `standard` or `strict`, default `standard`
- `emails` — comma-separated recipients, optional
- `dry-run` — print the sanitized payload without sending, default `false`

## Outputs

- `components-synced` — number of sanitized components sent
- `project-id` — hub guard project id

The Action calls `archray watch`, which reuses the local scanner and `sanitizeForHub`. P0 findings go out immediately; P1 is collected into the weekly digest; P2 is counted but silent.
