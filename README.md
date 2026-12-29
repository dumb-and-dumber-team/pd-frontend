# PLAYDNA (lol.pd)

PLAYDNA는 KR 솔로 랭크 최근 최대 20경기를 바탕으로 플레이 스타일을 분석하는 비공개 시연용 MVP입니다. 다섯 영역의 수치로 강점과 보완점을 설명하고, 협곡 칭호 10종 중 하나로 플레이 성향을 표현합니다.

## 개발 현황과 목표

| 영역 | #19 문서 개정 시점 | 목표 |
| --- | --- | --- |
| HOME | 브랜드 로고, 서비스 소개, 분석 영역 안내 | Riot ID 검색, 잠금 티저·예시, 분석 후 실제 결과 요약 |
| 결과 화면 | 플레이어 경로와 임시 페이지, DASHBOARD / ANALYSIS / MATCHES 내비게이션 | 공통 프로필과 ANALYSIS / DNA / MATCHES 3탭 |
| 데이터 | 동일 출처 GET 도구와 Query Provider | 통합 분석 결과 재사용, 취소·오류·재시도 처리 |
| 접근 제한 | 미구현 | 비공개 시연 전 Next 프록시와 Basic Auth 적용 |

검색 성공 시 **ANALYSIS**에서 점수와 근거를 확인합니다. **DNA**는 칭호·짝꿍·도감·공유를, **MATCHES**는 분석에 사용한 경기 목록을 담당합니다. 이 흐름은 [목표 화면 정의](docs/SCREEN_SPEC.md)이며 현재 검색과 실제 API 연동은 구현 전입니다.

FE 담당자는 공통 기반과 HOME·ANALYSIS·DNA, BE 저장소의 경기별 Java 지표 추출을 맡습니다. BE 담당자는 서버 분석과 MATCHES 화면·전용 테스트를 맡습니다. [협업 범위](docs/ai/frontend-convention.md)와 [API 계약 확인 항목](docs/ai/api-convention.md)을 참고하세요.

## 로컬 실행

Node 24.19.0과 npm 11.17.0에서 검증했습니다. 초기 화면에는 환경변수나 BE 서버가 필요하지 않습니다.

```sh
npm ci
npx playwright install chromium --only-shell
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다. Windows PowerShell에서 실행 정책으로 막히면 npm.cmd와 npx.cmd를 사용합니다.

| 명령 | 용도 |
| --- | --- |
| npm run dev | 개발 서버 |
| npm run build | 프로덕션 빌드 |
| npm run start | 빌드 후 프로덕션 서버 실행 |
| npm run lint | ESLint로 Next.js 규칙과 명시적 any 검사 |
| npm run typecheck | 라우트 타입 생성 후 출력 없이 타입 검사 |
| npm run test:unit | Jest 단위 및 통합 테스트 |
| npm run test:e2e | Chromium으로 HOME과 플레이어 화면 이동 검사 |
| npm run test | Jest 성공 후 Playwright 실행 |

E2E는 127.0.0.1의 3177 포트에 개발 서버를 직접 띄웁니다. 같은 작업 폴더의 개발 서버를 먼저 종료하고 브라우저를 설치한 사용자 환경에서 실행합니다.

기본 Chromium 실행이 어려우면 설치된 Edge 또는 Chrome을 선택할 수 있습니다. PowerShell에서 `$env:PW_CHANNEL = 'msedge'` 또는 `$env:PW_CHANNEL = 'chrome'`을 설정한 뒤 실행합니다. `Remove-Item Env:PW_CHANNEL`로 기본값을 복원합니다.

## 파일 안내

| 위치 | 역할과 선택 이유 |
| --- | --- |
| package.json, package-lock.json | 실행 명령과 직접 및 전이 의존성 버전을 고정해 환경을 재현합니다. |
| tsconfig.json, eslint.config.mjs | strict와 @/ 별칭을 적용하고 Next 기본 규칙과 타입 규칙을 함께 검사합니다. |
| postcss.config.mjs, src/app/globals.css | Tailwind 4를 PostCSS에 연결하고 공통 색상 및 글꼴을 한곳에서 관리합니다. |
| src/app/layout.tsx, page.tsx | 한국어 문서와 메타데이터를 설정하고 공통 레이아웃과 HOME을 구성합니다. |
| src/app/providers.tsx, src/lib/query-client.ts | 클라이언트 경계와 캐시 정책을 분리합니다. |
| src/lib/api.ts | 브라우저 GET 요청의 취소와 오류 처리를 통일합니다. |
| jest.config.mjs, jest.setup.ts | next/jest 변환과 DOM 검증을 설정합니다. 별도 TS 설정 로더가 필요 없는 ESM을 사용합니다. |
| tests/unit/api.test.ts, providers.test.tsx | Node의 Fetch 응답 처리와 jsdom의 Provider 상태 유지를 각각 확인합니다. |
| playwright.config.ts, tests/e2e/home.spec.ts | 브라우저에서 문서 언어와 제목을 확인합니다. |
| .env.example, .gitignore | 환경변수 후보를 공유하고 실제 값과 생성물을 제외합니다. |
| AGENTS.md | 작업 범위와 학습 원칙의 진입점입니다. |

Next.js 기본 설정을 사용합니다. ESLint 9는 지원 종료 경고가 있지만 현재 import, React, 접근성 플러그인의 호환 범위에 맞췄습니다. 플러그인 갱신 시 재검토합니다.

## 브랜치명, 이슈 및 커밋 메시지 작성 규칙

이슈를 먼저 등록해 번호를 확인한 뒤 작업 브랜치를 만들고, 이슈 본문의 **작업 브랜치** 항목에 실제 브랜치명을 기록합니다.

| 작업 유형 | 이슈 제목 예시 | 브랜치명 예시 |
| --- | --- | --- |
| 기능 개발 | `[FEAT] HOME Riot ID 검색 구현` | `feat/home-search#3` |
| 버그 수정 | `[FIX] HOME 입력값 검증 오류 수정` | `fix/home-validation#4` |
| 운영 긴급 수정 | `[HOTFIX] HOME 검색 장애 복구` | `hotfix/home-search#5` |
| 리팩터링 | `[REFACTOR] HOME 검색 로직 분리` | `refactor/home-search#6` |
| 문서 작성·수정 | `[DOCS] PLAYDNA MVP 화면 정의서 및 라우팅 구조 설계` | `docs/screen-spec#2` |

### 브랜치명

- 기본 형식은 `유형/작업내용#이슈번호`입니다. 화면별 기능은 `feat/화면명-작업내용#이슈번호`로 작성합니다.
- 유형과 작업 내용은 영문 소문자로 쓰고 단어는 하이픈으로 연결합니다. 이슈 번호는 작업 내용 바로 뒤에 공백이나 하이픈 없이 붙입니다.

### 이슈 제목과 본문

- 제목은 `[작업유형] 작업 내용` 형식으로 작성합니다. 작업 유형은 영문 대문자로 쓰고 닫는 대괄호 뒤에 한 칸을 띄웁니다.
- [공통 작업 이슈 템플릿](.github/ISSUE_TEMPLATE/task.md)에 변경 목적, 작업 범위, 영향 범위와 제외 범위를 작성합니다. 해당 작업 영역을 선택하고 관련 문서와 선행 작업을 연결합니다.
- 검증 방법에는 무엇을 어떻게 확인할지 적습니다. 완료 조건은 팀원 검토를 포함해 항목별로 작성하고 확인이 끝난 항목만 체크합니다.

### 커밋 메시지

- 형식은 `[작업유형] 작업 내용#이슈번호`입니다.
- 이슈 제목과 같은 작업 유형을 영문 대문자로 쓰고, 닫는 대괄호 뒤에 한 칸을 띄웁니다.
- 변경 내용을 한글로 간결하게 적고, 마지막에 공백 없이 `#이슈번호`를 붙입니다.

이슈 #2의 커밋 메시지 예시입니다.

```text
[DOCS] PLAYDNA MVP 화면 정의서 및 라우팅 설계 작성#2
```

## 개발 문서

- [기능 추가와 코드 규칙](docs/ai/frontend-convention.md)
- [조회 흐름과 배포 전 보안 항목](docs/ai/api-convention.md)
- [학습 방식과 이어갈 지점](docs/ai/learning-guide.md)
