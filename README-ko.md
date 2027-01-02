# dsh-bid-ca-precheck

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

버전 관리되는 규칙 팩(BC-001…BC-006)을 기준으로 입찰 적합성 응답 대장의 완전성과 내부 일관성을 사전 점검하여 빈 응답, 중복 조항 번호, 고위험 증빙 누락 및 템플릿 자리표시자 잔존을 행 단위로 찾아냅니다.

![dsh-bid-ca-precheck 도구 카드](docs/assets/dsh-bid-ca-precheck-tool-card-2026-12-13.png)

## 개요

`dsh-bid-ca-precheck`는 입찰 담당자와 입찰 대행 기관을 위한 DeepSeek Harness(DSH) 로컬 읽기 전용 사전 점검 플러그인입니다. JSON/YAML 형식의 입찰 적합성 응답 대장(중문·영문 열 이름 지원)을 읽어 `rules/bid-ca-precheck.yaml`에 따라 응답 누락, 판정 어휘 일탈, 조항 번호 중복, 프로젝트/입찰자 헤더 누락, 고위험 조항 증빙 미비 및 미치환 자리표시자를 표시합니다.

## 빠른 시작

### 1. 플러그인 설치

```bash
dsh plugin --profile <name> add dsh-bid-ca-precheck
```

### 2. 내장 샘플로 실행

DeepSeek Harness 대화창에 다음을 입력합니다:

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

플러그인은 `samples/quickstart/input/BC-001-unsafe.json`을 분석해 결과(`warn` 1건, `skipped: 2`)를 행 번호와 열 이름과 함께 출력합니다.

![dsh-bid-ca-precheck 빠른 시작 예시](docs/assets/quickstart.png)

## 핵심 기능

- **6개 선언적 규칙(BC-001…BC-006)**: `rules/bid-ca-precheck.yaml`에 정의되어 코드 수정 없이 자리표시자 목록과 고위험 키워드를 맞춤 설정할 수 있습니다.
- **`error` 판정 배제**: 자동화 테스트로 어떤 규칙도 `error`를 출력하지 않음을 보장하며(`derived-from-principle`은 `warn` 상한, `institutional-configuration`은 `info` 상한), 최종 판정은 평가위원회에 남깁니다.
- **중복 조항 및 자리표시자 탐지**: `BC-003`은 공백을 무시하고 조항 번호 고유성을 검사하며, `BC-006`은 `【`, `】`, `{{`, `}}`, `XXX`, `待填`, `TBD` 등의 잔존 토큰을 잡아냅니다.
- **미설정 목록의 명시적 `skipped`**: `BC-002`(`values`)와 `BC-005`(`highRiskKeywords`)는 기본값이 비어 있어 설정 전까지 묵시적 통과 없이 `skipped`를 보고합니다.

## 작동 방식

네트워크 요청이나 외부 모델 호출 없이 로컬 읽기 전용 ESM으로 동작하며, 대장을 파싱해 `BC-001…BC-006`을 평가하고 `issues`, `skipped`, `warnings` 및 면책 조항을 반환합니다.

![dsh-bid-ca-precheck 워크플로](docs/assets/dsh-bid-ca-precheck-flow-v5-light.svg)

## 명령어, 도구 및 UI

| 도구 이름 | 위험 등급 | 역할 |
|---|---|---|
| `bid_ca_precheck` | R0(읽기 전용) | JSON/YAML 입찰 적합성 대장에 BC-001…BC-006을 실행하고 구조화된 차이 보고서 반환 |

6개 규칙 상세, 근거 및 설정 키는 [docs/configuration.md](docs/configuration.md)를 참조하세요.

## 설정

기본적으로 `rules/bid-ca-precheck.yaml`을 사용합니다. 필요 시 `cordis.patch.yml`에서 `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes`, `timeoutMs`(기본값 `120000`)를 재정의할 수 있습니다. 자세한 내용은 [docs/configuration.md](docs/configuration.md)를 확인하세요.

## 보안 경계, 권한 및 알려진 제한 사항

- **오프라인 읽기 전용**: 원본 대장을 수정하지 않고 네트워크 통신을 하지 않아 기밀 입찰 자료가 로컬에 유지됩니다.
- **대장 사전 점검 전용**: 입찰 유효성, 실질적 일탈 또는 실격 여부는 판단하지 않으며 평가위원회의 권한입니다.
- **입력 형식**: JSON/YAML 대장을 기본 지원합니다. Excel 대장은 점검 전 대화에서 변환해 사용하세요.

## 호환성

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`(`0.4.1-alpha.1` PTC 기본 모드 지원) · Node.js `^24.22.3 || >=26.13.1` · 오프라인 읽기 전용 규칙 검사기

## 확장 및 고급 사용법

- `BC-002`의 `values`와 `BC-005`의 `highRiskKeywords`를 설정해 기관별 판정 어휘 및 증빙 점검을 활성화할 수 있습니다.
- `dsh-check-pack`의 `tender` 팩(`./install-pack.sh --pack tender`)으로 관련 플러그인과 함께 설치할 수 있습니다.

## FAQ

**Q: `BC-002`와 `BC-005`가 기본적으로 `skipped`로 표시되는 이유는 무엇인가요?**
A: 두 규칙은 기관 고유의 판정 어휘(`values`)와 고위험 키워드(`highRiskKeywords`)가 필요하므로 기본값이 비어 있으며, 값을 채우면 자동 활성화됩니다.

**Q: 조항 번호 `3.2`와 ` 3.2 `는 중복으로 처리되나요?**
A: 네. `BC-003`은 비교 시 공백 문자를 무시합니다.

**Q: `BC-001`은 응답 내용이 요구사항을 실질적으로 충족하는지 판정하나요?**
A: 아니요. `response` 열이 채워져 있는지만 확인합니다.

## 생태계 및 상호운용성

- `dsh-check-pack`의 `tender` 도메인 팩 구성원입니다.
- 전체 PerryLink 플러그인 목록은 [docs/family.md](docs/family.md)를 참조하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm run check
```

`pnpm run check`는 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`을 실행합니다.

[Apache-2.0](LICENSE) 라이선스를 따릅니다.
