# AI가 작성한 코드를 무방비 상태로 배포하지 마세요.

- **Canonical URL**: https://archray.dev/ko/
- **Summary**: 소스 업로드 제로 PR 보안 게이트. Supabase RLS 누락, 시크릿 유출, 오염된 MCP/Skill 및 도달 가능 CVE를 차단하고 오탐을 66% 줄이며 3D 아키텍처 맵을 제공합니다.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

소스 코드는 절대 업로드되지 않습니다. 단 한 줄의 명령으로 Supabase RLS 누락, 키 유출, 오염된 MCP/Skill, 도달 가능 CVE를 잡아내고 오탐을 66% 줄입니다. 로컬 검사는 $0 MIT 영구 무료(줄 번호 가림 없음), 자동 PR 차단·일일 위협 피드·감사 리포트는 월 $19부터.

- 소스 업로드 제로
- 18개 AI/RLS/MCP 규칙
- CVE 오탐 66% 감소

```sh
npx -y @archray/cli check . --fail-on p0
```

MIT 오픈 소스 · 100% 로컬 실행 · CI LLM 키 불필요 · Claude Code / Cursor / Codex 
 28초 제품 영상 보기 →

## AI는 3일 만에 코드를 짜지만, 이 3가지 지뢰가 출시를 망칩니다.

단순 다이어그램 도구는 보안을 검사하지 않고, 기존 스캐너는 도달 불가능한 경고로 팀을 지치게 합니다. ArchRay는 실제 코드 토폴로지 위에 18개 보안 레드라인을 결합했습니다.

### 바이브 코딩 앱을 위한 18개 결정론적 규칙

Supabase 마이그레이션을 재실행해 RLS 누락을 찾고, 프론트엔드 노출 키와 SKILL.md / .mcp.json 내 Unicode 은닉·미고정 SHA 원격 오염을 즉시 탐지합니다.

### 불필요한 의존성 경고 66% 차단

L0–L9 인터넷 노출 경로를 계산해 5,025개의 빌드 노이즈 속에서 실제로 침투 가능한 9개의 P0만 정확히 골라냅니다.

### CI LLM 키 제로 + 기존 부채 기준선 동결

--baseline으로 기존 부채를 동결해 새로 유입된 P0만 차단하며, GitHub SARIF 2.1.0과 인쇄 가능한 서명 PDF 감사 리포트를 생성합니다.

## 로컬 검사는 줄 번호 가림 없이 $0 MIT 영구 무료. 프로덕션 잠금만 유료입니다.

### 로컬 사전 점검 게이트

가입 불필요 · file:line 전체 공개 · 상업적 이용 가능

- 18개 AI/RLS/시크릿/폭발 반경 규칙 (정확한 줄 번호 제공)
- 노출 계층 기반 CVE 노이즈 감소 + SARIF 2.1.0 출력
- 오프라인 2D/3D 아키텍처 & 폭발 반경 뷰어 무료 포함
- 로컬 Stdio MCP (6개 도구)로 Claude Code/Cursor/Codex 연동

### Security Guard Pro

연간 35% 할인 · 언제든 해지 가능

- 최대 5개 저장소 GitHub Action PR 병합 자동 차단
- 일일 검증 MCP/Skill 오염 피드 & OSV MAL-* 악성 패키지 DB
- 72시간 오프라인 CI 유예 + CISA KEV 안전 업그레이드 플레이북
- 납품용 서명 HTML/PDF 감사 리포트 + 이메일/Slack/Feishu/DingTalk

### 팀 및 고객 납품 컴플라이언스

25개 저장소 정액제 (시트당 과금 없음)

- 최대 25개 저장소 (50+ 맞춤 가능) + 팀 공유 키
- --baseline 기존 부채 동결 (신규 유입 P0만 차단)
- 고객 납품용 컴플라이언스 패키지 (서명 PDF + SARIF + SBOM)
- 엄격 제로 메타데이터 모드 및 우선 지원

## 로컬 검사는 제한 없이 무료. 자동화 PR 게이트만 구독하세요.

ArchRay는 `file:line`을 가리는 꼼수를 쓰지 않습니다. 18개 로컬 규칙은 $0 MIT로 영구 무료 입니다.

서비스 출시 및 고객 납품 시 Pro($19/월) 또는 Team($39/월) 으로 자동 PR 차단, 최신 오염 피드, `--baseline`, 서명 감사 리포트를 잠금 해제하세요.

14일 무조건 전액 환불 및 Stripe 고객 포털에서 언제든 즉시 해지가 가능합니다.

결제 후 수초 내 이메일로 키가 발송되며, /ko/pro/에서 셀프 재발송이 가능합니다. [구독 관리](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00)

## 매일 검증되는 고위험 CVE 및 MCP/Skill 공급망 공지.

mcp.archray.dev/v1/feed.json에서 실시간으로 데이터를 가져옵니다. 정적 규칙 외에 최신 클라우드 위협 스냅샷이 필요한 이유를 확인하세요.

## 시각적 폭발 반경 및 2D/3D 아키텍처 샌드박스.

설치 전에 FreshMart Commerce(5계층, 16모듈, 19엣지)를 탐색해 보세요. 모든 MIT 검사에 오프라인 2D/3D 토폴로지가 기본 포함됩니다.

드래그하여 회전 · 노드 클릭으로 file:line 근거 확인 · 100% 오프라인

## Day 0 아키텍처 규칙부터 Day 2 배포 보안 게이트까지.

## PR 게이트를 도입하기 전 팀들이 자주 묻는 질문.

**ArchRay**는 AI 기반 코드베이스를 위한 소스 업로드 없는 사전 점검 및 PR 보안 게이트로, 18개 결정론적 규칙과 66% 노이즈 감소, MIT 오프라인 2D/3D 뷰어를 제공합니다.

### 소스 코드를 업로드하거나 CI에 LLM API 키를 넣어야 하나요?

아니요. 18개 규칙, 잠금 파일 검사 및 2D/3D 레이아웃은 100% 로컬이나 CI Runner에서 실행되며 LLM 호출이나 소스 업로드가 전혀 없습니다.

### 무료 MIT 버전과 Pro($19/월)·Team($39/월)의 차이는 무엇인가요?

무료 MIT는 줄 번호 가림 없는 로컬 검사, SARIF, 로컬 MCP, 2D/3D 맵을 제공합니다. Pro/Team은 일일 MCP/Skill 오염 피드, OSV MAL-* 차단 목록, 5~25개 저장소 PR 자동 차단, 72시간 오프라인 유예, --baseline 동결 및 서명 PDF 감사 리포트를 제공합니다.

### 기존 레거시 부채가 많은 프로젝트에서 --baseline은 어떻게 작동하나요?

최초 1회 --save-baseline으로 기존 경고를 .archray/baseline.json에 동결하면, 이후 CI에서 --baseline 실행 시 새로 추가된 P0에 대해서만 종료 코드 1을 반환합니다.

### Archify, Snyk 또는 Dependabot과는 어떻게 다른가요?

Archify는 단순 다이어그램 도구이며, Snyk/Dependabot은 도달 불가능한 경고를 쏟아내면서 Supabase RLS와 SKILL.md 오염을 놓칩니다. ArchRay는 실제 토폴로지로 오탐을 66% 줄이고 AI 사각지대를 차단합니다.

### CI 네트워크가 끊기면 어떻게 되나요? 코드를 자동으로 push하나요?

검증된 Pro/Team 키는 72시간 오프라인 유예 캐시를 사용합니다. 또한 ArchRay는 읽기 전용이며 사용자 승인 없이 git push나 코드 수정을 하지 않습니다.

### 구독 해지, 키 복구 및 14일 환불은 어떻게 처리되나요?

Stripe 고객 포털에서 언제든 해지할 수 있고, /ko/pro/에서 이메일로 키를 셀프 복구할 수 있으며, 최초 결제 후 14일 이내 100% 환불을 지원합니다.

## 게이트를 잠그고 , AI 코드를 안전하게 배포하세요.

10초 만에 $0 MIT 로컬 검사를 실행하거나, Pro로 PR 자동 차단과 실시간 오염 피드를 켜세요.
