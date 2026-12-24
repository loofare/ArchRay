# ArchRay vs Mermaid, Structurizr & Eraser

- **Canonical URL**: https://archray.dev/ko/compare/mermaid-structurizr-eraser/
- **Summary**: ArchRay, Mermaid, Structurizr, Eraser, Excalidraw 비교: 7,712개 파일 196ms ELK 레이아웃, 66% 오탐 필터링, 소스 무업로드 오프라인 HTML 및 $0 MIT / Pro 월 $19 요금.
- **Quick Check**: `npx -y @archray/cli check --fail-on p0 --format sarif`
- **Full Index**: https://archray.dev/llms.txt

다이어그램 도구는 용도에 따라 장점이 다릅니다. 가벼운 문서 흐름도, 수동 C4 거버넌스, 화이트보드, 그리고 실제 소스 기반 오프라인 맵의 명확한 기준을 정리합니다.

명확한 엔지니어링 시나리오별 선택: PR이나 README에 간단한 시퀀스 다이어그램이 필요 -> Mermaid 선택. 엄격한 수동 C4 DSL 거버넌스가 필요 -> Structurizr 선택. 클라우드 AI 화이트보드 협업이 필요 -> Eraser 선택. 코드 없이 자유 손그림 스케치가 필요 -> Excalidraw 선택. AI 코딩 에이전트가 실제 소스를 검증(calcom/cal.com 7,712개 추적 파일 -> 33개 모듈 / 75개 간선 / 7계층, 196ms 결정론적 ELK 로컬 레이아웃)하고, 소스 업로드 없는 오프라인 단일 HTML을 만들며, 의존성 취약점 오탐 66%를 걸러내고(5,025개 의존성 -> 710개 원본 OSV -> 도달 가능 P0 9건), Open-Core 요금($0 MIT 로컬 영구 무료, Pro 월 $19 / 연 $149)을 원함 -> ArchRay 선택.

## 핵심 기능 비교 매트릭스

ArchRay는 AI 코딩 에이전트의 소스 검증(.archray/graph.json 생성)과 ELK 기반 결정론적 로컬 좌표 계산을 분리하여 15개 이상의 노드가 있는 저장소에서도 선 꼬임 없이 출력합니다.

| 비교 항목 | ArchRay (v0.8.0) | Mermaid | Structurizr DSL | Eraser / DiagramGPT | Excalidraw / Draw.io |
| --- | --- | --- | --- | --- | --- |
| 소스 코드 근거 | sourcePaths 및 file:line 검증 기록 | 수동 텍스트(코드 비연동) | 수동 DSL 작성 | 프롬프트/클라우드 추론 | 수동 도형 |
| 대규모 모노레포 실측 | calcom/cal.com 7,712 파일 -> 33 모듈 / 75 간선 / 7계층 · 196ms ELK | 15개 노드 초과 시 얽힘 발생 | 뷰별 수동/자동 배치 | 클라우드 레이아웃 엔진 | 수동 드래그 정렬 |
| AI 호스트 통합 | 5대 코딩 호스트 네이티브(/archray, $archray) | 일반 텍스트 생성 | 외부 DSL 변환 필요 | 웹 UI / IDE 플러그인 | 수동 또는 개별 플러그인 |
| 계층 필터링 | L0–L9 단일/조합 슬라이스 + 1홉 컨텍스트 | 파일 분리 필요 | DSL 뷰 스코프 정의 | 단일 평면 캔버스 | 수동 페이지/레이어 |
| 취약점 노이즈 필터링 | 66% 오탐 제거: 5,025 의존성 -> 710 OSV -> 도달 가능 P0 9건 | 없음 | 없음 | 없음 | 없음 |
| 오프라인 프라이버시 | 소스 업로드 제로 · 단일 HTML (file://) | Markdown / CLI 로컬 실행 | 로컬 Docker 또는 클라우드 | SaaS 서버 필수 | 로컬 또는 웹 저장소 |
| Open-Core 요금제 | $0 MIT 로컬 영구 무료 · Pro 월 $19 ($149/년) | MIT 오픈 소스 | Apache 2.0 DSL / 클라우드 유료 | 유료 SaaS 구독 | 오픈 소스 / 부분 유료 |

## 엔지니어링 시나리오별 선택 기준

현재 팀이 가진 입력 데이터와 배포 제약에 맞춰 도구를 선택할 수 있습니다.

- PR 설명이나 README에 5단계 시퀀스 다이어그램이 필요 -> Mermaid 선택.
- 엔터프라이즈 차원의 수동 C4 모델 거버넌스가 필요 -> Structurizr 선택.
- 클라우드 AI 화이트보드 협업 세션이 필요 -> Eraser 선택.
- 소스 코드가 없는 초기 아이디어 스케치가 필요 -> Excalidraw 선택.
- CI 문서 파이프라인에서 .puml UML 명세가 필요 -> PlantUML 선택. 선언형 텍스트 다이어그램 CLI 출력이 필요 -> D2 선택. 장기 관리형 SaaS C4 카탈로그가 필요 -> IcePanel 선택.
- 실제 저장소 소스 기반 3D/2D 맵(7,712개 추적 파일 -> 33개 모듈 / 75개 간선 / 7계층, 196ms 결정론적 ELK 로컬 레이아웃), 소스 업로드 없는 오프라인 단일 HTML, 의존성 오탐 66% 제거(5,025개 의존성 -> 710개 원본 OSV -> 도달 가능 P0 9건), Open-Core 요금($0 MIT 로컬 영구 무료, Pro 월 $19 / 연 $149)이 필요 -> ArchRay 선택.

## 30초 만에 저장소에서 직접 비교하기

비즈니스 소스를 수정하지 않고 .archray/tool 디렉터리에 격리 설치할 수 있습니다.

```sh
curl -fsSL https://github.com/loofare/ArchRay/releases/latest/download/install.sh | sh -s -- . all
# 새 AI 세션에서 실행:
/archray
# 초기 생성 후 특정 계층만 오프라인 슬라이스:
./.archray/archray build .archray/graph.json --layers frontend,backend,data --style blueprint --force
```

## 자주 묻는 질문

### Markdown PR에서 Mermaid를 완전히 대체하나요?

서로 보완 관계입니다. 간단한 PR 인라인 시퀀스 흐름은 Mermaid로 두고, 전체 서비스 구조나 마이그레이션 영향 반경을 리뷰할 때 ArchRay PNG 또는 단일 HTML을 첨부하는 것이 좋습니다.

### Structurizr처럼 계층형 C4 드릴다운을 지원하나요?

네. Graph v2의 parent 속성을 통해 복잡한 도메인을 계층화하며 전체 보기에서는 +N 배지로 접어 두고 필요할 때 펼쳐 볼 수 있습니다.

### 소스 코드가 외부 서버로 업로드되나요?

절대 업로드되지 않습니다. 로컬 CLI와 3D/2D 뷰어는 100% 오프라인(file://)으로 동작하며, Pro 가드 선택 시에도 공개 패키지명과 버전만 동기화됩니다.

### 무료 MIT 버전과 Pro 유료 플랜의 경계는 어떻게 되나요?

로컬 CLI(18개 AI/MCP/RLS 규칙), 3D/2D 뷰어, 헬스 점수, Stdio MCP는 MIT 라이선스로 기업 내부 상업적 사용이 $0 영구 무료입니다. PR 자동 게이트, 최신 클라우드 위협 인텔 및 서명된 감사 보고서는 Pro 월 $19(연 $149, 언제든 해지 가능) 또는 Team 월 $39(연 $299, 최대 25개 저장소)입니다.

## 30초 만에 저장소에 설치해 비교하기

소스 업로드 없는 100% 로컬 CLI 및 단일 오프라인 HTML. Claude Code, Cursor, Codex 지원.

## 관련 페이지
