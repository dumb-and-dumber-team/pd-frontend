# PLAYDNA 개발 지침

KR 솔로 랭크 플레이 스타일을 분석하는 비공개 시연용 MVP다. Next.js 16 App Router, React 19, strict TypeScript, Tailwind 4, TanStack Query, Fetch를 사용한다.

- 작업 전 현재 코드와 관련 테스트, 최신 요구사항 및 화면 정의서가 있는지 확인한다. 합의와 충돌하면 먼저 알린다.
- 기본은 학습 모드다. 초기 환경 구축은 명시한 설정 범위에서만 직접 수행한다. 요청 없는 파일 변경, 의존성 추가, 범위 밖 리팩터링, Git 작업을 하지 않는다.
- #19 기획 기준은 [화면 정의서](docs/SCREEN_SPEC.md)다. 검색 성공 후 ANALYSIS로 진입한다. 공통 프로필 아래 ANALYSIS / DNA / MATCHES 순으로 배치한다. 독립 요약 화면은 폐기 대상이다.
- 전투·성장·생존·시야·팀 기여는 정량 분석 축이다. 협곡 칭호 10종 중 하나가 최종 플레이 성향이다. 별도 대표·보조 성향을 만들지 않는다.
- FE는 HOME·검색, 공통 프로필과 UI, ANALYSIS, DNA, 공유, 조회 기반, 프록시·접근 제한, FE 테스트·문서·배포를 맡는다. BE 담당자가 MATCHES 화면 전체와 전용 컴포넌트 테스트를 구현한다. 해당 작업을 대신하지 않는다.
- FE 담당자의 BE 교차 작업은 FR-A01~02 Java 경기별 지표 추출·DTO·기존 서비스 연결 및 해당 테스트에 한정한다. BE 담당자는 경기 선별·집계·점수·칭호·궁합 판정과 통합 API를 맡는다. [담당 경계](docs/ai/frontend-convention.md)를 확인한다.
- app에서 기능을 조립하고 features에 도메인 코드를 둔다. lib는 기능에 의존하지 않는다.
- 분석과 스타일 계산은 BE가 담당한다. FE는 표시한다. BE 저장소 docs/api-contract.md를 확인하기 전에는 필드, 경로, 오류 코드나 Mock을 추측하지 않는다.
- 변경 후 npm run lint, npm run typecheck, npm run build, npm run test를 범위에 맞춰 실행한다. 실패와 미실행을 구분한다.

## 세부 문서

- [구조와 구현 규칙](docs/ai/frontend-convention.md)
- [API와 보안](docs/ai/api-convention.md)
- [학습 방법과 진도](docs/ai/learning-guide.md)
- [실행 환경](README.md)

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
