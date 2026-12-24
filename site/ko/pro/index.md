# 노출된 데이터나 오염된 스킬 없이 AI 코드를 배포하세요.

- **Canonical URL**: https://archray.dev/ko/pro/
- **Summary**: 노출된 데이터나 오염된 스킬 없이 AI 코드를 안전하게 배포하세요. MIT 영구 $0, Pro(월 $19/연 $149, 일 $0.41) & Team(월 $39/연 $299, 25개 저장소 정액).
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

MIT 로컬 CLI와 3D/2D 맵은 file:line 마스킹 없이 영구 $0입니다. Pro(일 $0.41)와 Team으로 PR 병합 차단, --baseline 부채 고정, 실시간 MCP/Skill 오염 피드 및 서명된 HTML/PDF 리포트를 잠금 해제하세요.

- 소스 업로드 없음 · CI LLM 키 불필요
- PR 게이트 + SARIF / HTML 리포트
- 언제든 해지 가능 · 14일 환불 보장

## 요금제

### Free

$0 · MIT 오픈 소스

로컬 3D/2D 맵, 18개 기본 규칙, CLI check 및 Stdio MCP. 기업 내부 사용 무료.

- 로컬 3D/2D 뷰어 및 헬스 점수 (MIT)
- CLI check (18개 규칙 · file:line 전체 표시)
- 로컬 Stdio MCP (6개 도구) & SARIF 2.1.0 출력
- 1개 체험 프로젝트 주간 다이제스트

### Pro

$19/월 · 또는 $149/년 ($0.41/일 · 35% 할인)

최대 5개 저장소: PR 차단 CI 게이트, 최신 클라우드 MCP/Skill 오염 인텔, 72h 오프라인 유예 및 HTML/PDF 리포트.

- 최대 5개 저장소 지속 가드
- 최신 클라우드 위협 인텔 + MCP/Skill 오염 규칙
- 72시간 오프라인 유예 + 서명된 HTML/PDF 리포트
- P0 즉시 이메일 + Slack/Feishu/DingTalk 웹훅

Stripe 자동 갱신 구독(Visa · Mastercard · JCB · Apple/Google Pay) · 언제든 해지 가능 · 14일 환불 · Embertide Studio

### Team & Enterprise

$39/월 · 또는 $299/년 (25개 저장소 정액 · 인원 과금 없음)

최대 25개 저장소 정액: --baseline 기존 부채 고정, 서명된 감사 리포트 패키지, SBOM 동기화 및 엄격 모드.

- 최대 25개 저장소 정액 (인원 과금 없음)
- --baseline 부채 고정 + 납품용 감사 리포트 패키지
- 엄격 제로 메타데이터 모드
- 팀 공유 키 + 우선 트리아지

Stripe 자동 갱신 구독(Visa · Mastercard · JCB · Apple/Google Pay) · 언제든 해지 가능 · 14일 환불 · Embertide Studio

Stripe 고객 포털에서 언제든 해지할 수 있는 자동 갱신 구독입니다(연간 결제 시 35% 할인). 결제 직후 전용 API 키가 이메일로 발송됩니다: [Stripe 고객 포털](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00) · 약관: [이용약관](https://archray.dev/legal/terms/) · [개인정보](https://archray.dev/legal/privacy/) · [14일 환불 정책](https://archray.dev/legal/refund/).

## 구독 전 자주 묻는 질문

### Pro 또는 Team 구독을 언제든 취소할 수 있나요?

네. 월간($19 Pro / $39 Team) 및 연간($149 Pro / $299 Team) 모두 Stripe 고객 포털에서 언제든 취소할 수 있습니다.

### CI PR 게이트에 LLM API 키나 소스 코드 업로드가 필요한가요?

아니요. 18개 AI/MCP/RLS 규칙과 잠금 파일 검사는 100% 로컬/Runner에서 실행되며 소스 업로드가 전혀 없습니다.

### CI Runner가 오프라인일 때는 어떻게 동작하나요?

검증된 Pro/Team 키는 최신 위협 인텔 스냅샷을 로컬에 캐시하여 72시간 오프라인 유예 기간 동안 계속 사용할 수 있습니다.

### 14일 무조건 환불은 어떻게 신청하나요?

결제 후 14일 이내에 pro@archray.dev로 요청하시면 영업일 기준 2일 이내에 Stripe를 통해 100% 전액 환불해 드립니다.

## 네 가지 연동 방식

### PR / CI 보안 게이트 CLI (LLM 키 불필요)

```sh
npx -y @archray/cli check --fail-on p0 --format sarif
```

### 로컬 Stdio & Remote HTTP MCP

```sh
npx -y @archray/mcp
```

로컬 MCP: `npx -y @archray/mcp` · Remote MCP: `https://mcp.archray.dev/mcp` · [Glama Connector](https://glama.ai/mcp/connectors/io.github.loofare/archray) 지원 (`io.github.loofare/archray`).

### GitHub Action PR 게이트 (SARIF + HTML 리포트)

```sh
- uses: loofare/ArchRay@v0.8.0
  with:
    mode: check
    fail-on: p0
    sarif-file: archray-results.sarif
    report-file: archray-report.html
    api-key: ${{ secrets.ARCHRAY_API_KEY }}
```

레거시 하위 경로 `loofare/ArchRay/actions/sbom-sync@v0.7.1`도 계속 지원됩니다.

## 두 가지 프라이버시 모드. 소스 업로드 없음.

| 데이터 | standard | strict |
| --- | --- | --- |
| 패키지 이름 + 버전 | ✓ | ✓ |
| 범위 / 계층 / 노출 | ✓ | – |
| 소스 코드, 경로, .env, 시크릿 | – | – |
| 프라이빗 패키지 이름 / 레지스트리 | – | – |

엄격 모드 이메일은 경로를 추측하지 않고 다음과 같은 로컬 명령만 출력합니다 `archray audit . --advisory ARC-2026-0110 --prompt`.

## API 키를 분실하셨나요? 이메일로 즉시 복구

결제 시 사용한 이메일을 입력하면 활성 Pro/Team 구독이 있는 경우 alerts@archray.dev에서 API 키와 관리 링크를 다시 보내드립니다.

결제 수단 변경, 영수증 확인 또는 해지는 다음 포털에서 가능합니다: [Stripe 고객 포털](https://billing.stripe.com/p/login/14A4gAg8e1qR3Ur43Ib7y00).

## 엔터프라이즈 및 파트너십

50개 이상 저장소, 프라이빗 허브, 맞춤 보안 규칙, CI 도입이 필요하시면 스택과 요구사항을 알려주세요.

- 이메일: [pro@archray.dev](mailto:pro@archray.dev)
- GitHub Discussions: [github.com/loofare/ArchRay/discussions](https://github.com/loofare/ArchRay/discussions)

무료 로컬 기반은 계정이나 카드 없이도 완전히 사용할 수 있습니다.
