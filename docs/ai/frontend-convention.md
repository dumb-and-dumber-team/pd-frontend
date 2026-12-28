# 프론트엔드 구현 규칙

## 기능 추가 순서

1. 화면 정의와 담당 범위를 확인한다. 실제 코드가 생길 때 src/features/<기능명> 아래 필요한 폴더만 만든다.
2. search는 Riot ID 입력과 검색, dashboard는 대표 스타일과 지표, analysis는 통합 조회와 차트 및 리포트, matches는 경기 목록과 필터를 맡는다.
3. components에 화면, hooks에 React 상태와 조회, services에 요청과 매핑, utils에 순수 가공, types와 constants에 기능 전용 정의를 둔다. 단순 이벤트는 컴포넌트에 둔다.
4. src/app의 페이지와 레이아웃에서 조립한다. 경로를 임의로 확정하지 않는다. 기능 간 공유는 analysis가 공개하는 타입과 조회 훅으로 제한한다. 내부 컴포넌트 직접 참조, 순환 의존, 무분별한 재내보내기를 피한다.
5. 재사용이 확인되면 features/common으로 UI를 옮긴다. 전역 타입과 상수만 src/types와 src/constants에 둔다. 공통 통신과 라이브러리 설정은 src/lib에 둔다.
6. tests/unit에서 순수 함수와 렌더링, tests/integration에서 조회와 오류 전환을 *.test.ts 또는 *.test.tsx로 검증한다. tests/e2e에는 사용자 흐름을 *.spec.ts로 작성한다. 계약 확인 후 tests/mocks에 사례별 데이터를 둔다.

## 이름과 경계

- 폴더는 kebab-case, 컴포넌트와 타입은 PascalCase, 훅은 usePascalCase, 유틸과 변수 및 함수는 camelCase로 쓴다.
- 서비스, 타입, 상수 파일은 각각 analysis.service.ts, analysis.types.ts, analysis.constants.ts 형식으로 작성한다. 전역 상수는 UPPER_SNAKE_CASE다.
- 이벤트 처리는 handle, 이벤트 Props는 on, 불리언은 is, has, can, should로 시작한다. Next 예약 파일명은 그대로 두고 src는 @/로 참조한다.
- 함수형 Server Component로 시작하고 이벤트나 브라우저 상태가 필요한 경계에만 use client를 둔다. Props를 명시하고 any를 금지한다. 외부 값은 unknown부터 검증한다.
- 입력과 필터는 useState, 복잡한 전이는 useReducer를 검토한다. 정렬 등 파생값은 렌더링 시 계산한다. 불필요한 effect와 메모화를 피한다. 검색 대상의 URL 보존은 추후 검토하며 필터 URL 동기화는 보류한다.
- 로딩, 오류, 빈 결과를 구분한다. 정상 0을 보존하고 NOT_APPLICABLE과 MISSING을 구별한다.
- globals.css의 @theme 토큰과 Tailwind 간격 및 모서리 단위를 사용한다. 모바일부터 구성하고 시맨틱 요소, 키보드 탐색, hover, focus-visible, disabled를 확인한다.

## 타이포그래피

Root Layout에서 로컬 Pretendard Variable을 한 번 등록한다. `globals.css`의 `@theme inline`으로 연결한 `font-sans`를 기본으로 사용한다. 글꼴을 불러오지 못하면 Next.js 보정 글꼴과 기기에 설치된 대체 글꼴을 사용한다. [폰트 라이선스](../../src/app/font/LICENSE.txt)를 폰트와 함께 관리한다.

| 용도 | 글자 크기 / 줄 높이 | Tailwind 클래스 |
| --- | --- | --- |
| HOME 제목 | 32/40px, sm 이상 48/60px | `text-[2rem] leading-tight font-bold tracking-tight sm:text-5xl` |
| 섹션 제목 | 20/28px | `text-xl font-bold` |
| 본문·보조 설명 | 14/20px | `text-sm font-normal` |
| 검색 입력 | 16/24px | `text-base font-normal` |
| 주요 버튼·내비게이션 | 14/20px | `text-sm font-bold` |
| Footer 브랜드명 | 16/24px | `text-base font-extrabold` |

기본 글자 크기 16px 기준이다. 360px 화면에서도 긴 문구는 줄바꿈을 허용하고 텍스트 높이를 고정하지 않는다.
