# PLAYDNA (lol.pd)

KR 솔로 랭크 플레이 스타일 분석 서비스의 프론트엔드 개발 환경입니다. 현재 / 에는 실행 확인용 문구만 있습니다. API와 비공개 접근 제한은 아직 연결하지 않았습니다.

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
| npm run test:e2e | Chromium으로 초기 화면 검사 |
| npm run test | Jest 성공 후 Playwright 실행 |

E2E는 127.0.0.1의 3177 포트에 개발 서버를 직접 띄웁니다. 같은 작업 폴더의 개발 서버를 먼저 종료하고 브라우저를 설치한 사용자 환경에서 실행합니다.

기본 Chromium 실행이 어려우면 설치된 Edge 또는 Chrome을 선택할 수 있습니다. PowerShell에서 `$env:PW_CHANNEL = 'msedge'` 또는 `$env:PW_CHANNEL = 'chrome'`을 설정한 뒤 실행합니다. `Remove-Item Env:PW_CHANNEL`로 기본값을 복원합니다.

## 파일 안내

| 위치 | 역할과 선택 이유 |
| --- | --- |
| package.json, package-lock.json | 실행 명령과 직접 및 전이 의존성 버전을 고정해 환경을 재현합니다. |
| tsconfig.json, eslint.config.mjs | strict와 @/ 별칭을 적용하고 Next 기본 규칙과 타입 규칙을 함께 검사합니다. |
| postcss.config.mjs, src/app/globals.css | Tailwind 4를 PostCSS에 연결하고 임시 색상 및 글꼴을 한곳에서 관리합니다. |
| src/app/layout.tsx, page.tsx | 한국어 문서와 메타데이터를 설정하고 기본 라우트 실행을 확인합니다. |
| src/app/providers.tsx, src/lib/query-client.ts | 클라이언트 경계와 캐시 정책을 분리합니다. |
| src/lib/api.ts | 브라우저 GET 요청의 취소와 오류 처리를 통일합니다. |
| jest.config.mjs, jest.setup.ts | next/jest 변환과 DOM 검증을 설정합니다. 별도 TS 설정 로더가 필요 없는 ESM을 사용합니다. |
| tests/unit/api.test.ts, providers.test.tsx | Node의 Fetch 응답 처리와 jsdom의 Provider 상태 유지를 각각 확인합니다. |
| playwright.config.ts, tests/e2e/home.spec.ts | 브라우저에서 문서 언어와 제목을 확인합니다. |
| .env.example, .gitignore | 환경변수 후보를 공유하고 실제 값과 생성물을 제외합니다. |
| AGENTS.md | 작업 범위와 학습 원칙의 진입점입니다. |

Next.js 기본 설정을 사용합니다. ESLint 9는 지원 종료 경고가 있지만 현재 import, React, 접근성 플러그인의 호환 범위에 맞췄습니다. 플러그인 갱신 시 재검토합니다.

## 개발 문서

- [기능 추가와 코드 규칙](docs/ai/frontend-convention.md)
- [조회 흐름과 배포 전 보안 항목](docs/ai/api-convention.md)
- [학습 방식과 이어갈 지점](docs/ai/learning-guide.md)
