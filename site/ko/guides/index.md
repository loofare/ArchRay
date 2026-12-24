# ArchRay 가이드 및 기술 레퍼런스

- **Canonical URL**: https://archray.dev/ko/guides/
- **Summary**: ArchRay 공식 가이드 허브: 실제 소스 기반 3D/2D 시각화, Claude Code·Cursor·MCP 보안 게이트, Supabase RLS 감사, Snyk 비교 안내.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

실제 소스 코드 기반의 오프라인 3D/2D 아키텍처 맵 생성, AI 코드·MCP 공급망 PR 보안 게이트, 다이어그램 및 보안 도구 비교를 정리했습니다.

총 17개 실전 가이드(상세 문서는 영문 원문으로 연결되며 EN 배지로 표시됩니다). 로컬 CLI(npx -y @archray/cli check)나 /ko/의 3D 샌드박스로 30초 만에 시작해 보세요.

바로가기 리소스: [라이브 3D 샌드박스](https://archray.dev/demo) · [보안 인텔리전스](https://archray.dev/ko/advisories/) · [상용 플랜](https://archray.dev/ko/pro/) · [Graph v2 Schema](https://archray.dev/schema/v2/graph.json)

## 핵심 워크플로우 & 온보딩

- [코드베이스에서 3D/2D 아키텍처 다이어그램 생성EN sourcePaths 근거가 연결된 단일 오프라인 HTML 맵 빌드 가이드. 핵심 아키텍처2026-12-10 읽기 →](https://archray.dev/guides/generate-architecture-diagram-from-codebase/)
- [코드베이스 온보딩, 헬스 핫스팟 및 마이그레이션EN 0–100 점수와 Passport → Clerk 대체 프롬프트 활용법. 핵심 아키텍처2026-12-10 읽기 →](https://archray.dev/guides/codebase-onboarding-health-migration/)
- [오프라인 아키텍처 감사 & 모노레포 벤치마크EN 7,712개 파일 규모의 cal.com을 196ms 만에 로컬 분석한 실측 결과. 핵심 아키텍처2026-12-10 읽기 →](https://archray.dev/guides/offline-codebase-architecture-audit/)

## 아키텍처 및 보안 도구 비교

- [ArchRay vs Snyk, Dependabot & Semgrep (AI 코드 PR 보안 게이트 비교)EN 66% CVE 노이즈 제거, Supabase RLS 누락 및 MCP 오염 탐지 비교. 도구 비교2026-12-24 읽기 →](https://archray.dev/compare/snyk-dependabot-semgrep/)
- [ArchRay vs Mermaid, Structurizr, Eraser & Draw.io 소스 증거, 결정론적 ELK 레이아웃, 오프라인 프라이버시 비교. 도구 비교2026-12-24 읽기 →](https://archray.dev/ko/compare/mermaid-structurizr-eraser/)
- [ArchRay vs PlantUML, D2 & IcePanelEN 텍스트 DSL 및 호스팅 C4 모델링 도구와의 적합성 비교. 도구 비교2026-12-24 읽기 →](https://archray.dev/compare/plantuml-d2-icepanel/)

## AI 코딩 에이전트 플레이북

- [Claude Code 아키텍처 다이어그램 가이드 (/archray)EN /archray 스킬 설치 및 L0–L9 계층 슬라이스 출력 방법. 핵심 아키텍처2026-12-10 읽기 →](https://archray.dev/guides/claude-code-architecture-diagram/)
- [Cursor 코드베이스 시각화 가이드 (/archray)EN MDC 규칙과 슬래시 명령으로 대형 저장소를 빠르게 파악. 핵심 아키텍처2026-12-10 읽기 →](https://archray.dev/guides/cursor-codebase-visualization/)
- [Codex, Pi & Antigravity 연동 가이드EN 5대 호스트 간 동일 그래프 호환성 및 검증 방법. 핵심 아키텍처2026-12-10 읽기 →](https://archray.dev/guides/codex-pi-antigravity/)

## 스펙, 스키마 & 릴리스 내역

- [표준 10계층(L0–L9), 19종 노드 & Graph v2 레퍼런스EN 계층 분류, 14종 프로토콜, 4가지 시각 스타일 공식 명세. 스펙 및 릴리스2026-12-10 읽기 →](https://archray.dev/guides/architecture-layers-reference/)
- [ArchRay 변경 내역 (v0.8.0) & 호스트 호환성EN CLI PR 보안 게이트(18개 AI/MCP/RLS 규칙), SARIF 2.1.0 및 UTF-8 검증. 스펙 및 릴리스2026-12-24 읽기 →](https://archray.dev/changelog/)

## 보안, MCP & 지속 가드

- [Claude Code, Cursor & MCP 서버 보안 감사 (19개 오픈소스 실측)EN SKILL.md 은닉 주입, 미고정 MCP 의존성, 유출 키 CI 자동 차단. 보안 업그레이드2026-12-24 읽기 →](https://archray.dev/guides/claude-code-cursor-mcp-security/)
- [Supabase RLS 누락 및 service_role 노출 CI 사전 차단 가이드EN 다중 SQL 마이그레이션을 재생해 RLS 비활성 테이블을 배포 전 차단. 보안 업그레이드2026-12-24 읽기 →](https://archray.dev/guides/supabase-rls-security-audit/)
- [아키텍처 기반 보안 업그레이드 감사EN 노출면 필터링으로 오탐 66%를 제거하고 최소 안전 버전을 도출. 보안 업그레이드2026-12-10 읽기 →](https://archray.dev/guides/architecture-aware-security-upgrade/)
- [Local Stdio & Remote HTTP MCP 설정EN @archray/mcp 및 mcp.archray.dev 연동과 API 키 구성. 보안 업그레이드2026-12-10 읽기 →](https://archray.dev/guides/local-remote-mcp-setup/)
- [5줄 GitHub Action SBOM 지속 가드EN 소스 업로드 없이 일일 P0 즉시 알림과 주간 리포트 수신. 보안 업그레이드2026-12-10 읽기 →](https://archray.dev/guides/ci-sbom-continuous-guard/)
- [AI 의존성 업그레이드 가드레일EN git push 금지 및 시크릿 보호가 포함된 안전한 AI 수정 팩. 보안 업그레이드2026-12-10 읽기 →](https://archray.dev/guides/ai-dependency-upgrade-guardrails/)
