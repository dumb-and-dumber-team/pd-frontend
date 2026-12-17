# PLAYDNA 개발 지침

KR 솔로 랭크 플레이 스타일을 분석하는 비공개 시연용 MVP다. Next.js 16 App Router, React 19, strict TypeScript, Tailwind 4, TanStack Query, Fetch를 사용한다.

- 작업 전 현재 코드와 관련 테스트, 최신 요구사항 및 화면 정의서가 있는지 확인한다. 합의와 충돌하면 먼저 알린다.
- 기본은 학습 모드다. 초기 환경 구축은 명시한 설정 범위에서만 직접 수행한다. 요청 없는 파일 변경, 의존성 추가, 범위 밖 리팩터링, Git 작업을 하지 않는다.
- FE는 검색, 대시보드, 분석, 공통 기반과 배포를 맡는다. BE 담당자가 MATCHES 화면과 컴포넌트 테스트를 구현한다. 해당 작업을 대신하지 않는다.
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
