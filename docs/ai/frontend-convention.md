# 프론트엔드 구현 규칙

## 기능 추가 순서

1. 화면 정의와 담당 범위를 확인한다. 실제 코드가 생길 때 src/features/<기능명> 아래 필요한 폴더만 만든다.
2. 아래 기능별 책임에 맞춰 배치한다. 폴더 이름은 역할을 설명하는 예시이며 기존 구조를 일괄 변경하지 않는다.
3. components에 화면, hooks에 React 상태와 조회, services에 요청과 매핑, utils에 순수 가공, types와 constants에 기능 전용 정의를 둔다. 단순 이벤트는 컴포넌트에 둔다.
4. src/app의 페이지와 레이아웃에서 조립한다. 경로를 임의로 확정하지 않는다. 공통 UI는 common에서 재사용하고 도메인 간 분석 데이터 공유는 analysis가 공개하는 타입과 조회 훅으로 제한한다. 다른 도메인의 내부 컴포넌트 직접 참조, 순환 의존, 무분별한 재내보내기를 피한다.
5. 재사용이 확인되면 features/common으로 UI를 옮긴다. 전역 타입과 상수만 src/types와 src/constants에 둔다. 공통 통신과 라이브러리 설정은 src/lib에 둔다.
6. tests/unit에서 순수 함수와 렌더링, tests/integration에서 조회와 오류 전환을 *.test.ts 또는 *.test.tsx로 검증한다. tests/e2e에는 사용자 흐름을 *.spec.ts로 작성한다. 계약 확인 후 tests/mocks에 사례별 데이터를 둔다.

## 기능별 책임과 협업

| 영역 | 책임 |
| --- | --- |
| home | 소개, 잠금 티저, 예시와 현재 분석 요약 전환 |
| search | HOME과 결과 Header에서 사용할 단일 Riot ID 폼, 파싱·입력 검증·제출 |
| common | 공통 입력·버튼·카드·모달, Header·Footer, 공통 프로필 표시와 결과 링크 |
| analysis | 계약 기반 통합 조회 서비스·공개 타입·조회 훅, 5축 차트와 근거·리포트 |
| dna | 최종 성향인 칭호, 캐릭터·짝꿍, 도감 선택·상세·공유 |
| matches | BE 담당자가 목록·필터·정렬·파생 상태·반응형·로딩·빈 결과·오류와 전용 컴포넌트 테스트 구현 |

공통 프로필과 탭은 플레이어 레이아웃에서 조립한다. 공통 UI는 전달받은 값을 표시하고 도메인 조회에 의존하지 않는다. HOME에서 검색 폼을 배치할 때는 페이지에서 조립해 자식으로 전달할 수 있다. 도감 선택은 DNA 내부의 탐색 상태다. 검색 대상과 실제 분석 결과를 덮어쓰지 않는다.

### 교차 개발 인계

- FE 담당자는 검색·프로필·ANALYSIS·DNA, 디자인 시스템, FE 프록시·Basic Auth, FE 문서·테스트·배포를 맡는다. MATCHES 개발자에게 공통 레이아웃, 조회 상태, 계약 기반 타입·Mock·공개 훅 및 [실행 방법](../../README.md)을 제공한다. 양측이 같은 결과를 읽는지 함께 검증한다.
- BE 담당자는 Java 프로젝트 골격·메서드 시그니처·fixture·실행 및 테스트 환경을 제공한다. Riot 연동·KR 검증·경기 선별과 제외·입력 최종 검증·Controller, 기간 집계·정규화·점수·칭호 판정·궁합·도감·리포트, 통합 응답·버전·캐시·호출 제한·서버 보안과 배포를 맡는다.
- **FE 담당자의 Java 교차 작업(FR-A01~02)**은 기존 BE 프로젝트에서 경기별 9개 지표와 원본 분자·분모·시간·포지션을 추출하고 DTO를 기존 Analysis Service에 연결하는 범위다. 독립 API를 신설하지 않는다. 단일 지표와 단위 테스트부터 시작해 전체 지표 및 서비스 통합 테스트로 확장한다.
- 정상 0은 VALUE로 보존한다. 적용 불가(분모 0 등)는 NOT_APPLICABLE, 원천 데이터 누락은 MISSING으로 구분한다. 필드 생략 규칙·단위·경기 시간과 KDA 경계는 fixture로 검증한다. 실제 응답 표기는 계약을 따른다.
- 양측은 [화면 정의서](../SCREEN_SPEC.md), 오류·결측 기준, API 계약, Mock과 fixture, 칭호 문구 및 통합 검증 결과를 함께 리뷰한다.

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
