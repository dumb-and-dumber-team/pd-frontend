# API와 보안 경계

## 현재 구현

- 브라우저용 src/lib/api.ts의 getJson은 동일 출처 /api/ 아래 GET만 호출한다. params는 undefined를 빼고 문자열로 인코딩한다. signal을 fetch에 전달하고 204는 undefined로 돌려준다.
- 제네릭은 런타임 검증을 보장하지 않는다. 서비스에서 unknown 응답을 계약과 대조한다. ApiError.kind는 FE 내부 분류다. http는 상태와 Retry-After, 파싱 가능한 JSON 본문을 보존한다. network와 invalid-json을 구분한다. 원본 오류 본문을 그대로 화면이나 로그에 출력하지 않는다.
- 취소는 원래 예외로 전파한다. 네트워크와 HTTP 오류를 자동 재시도하지 않는다. 재시도 가능 여부는 계약 확인 후 결정하고 429는 Retry-After가 지날 때까지 수동 재시도를 막는다.
- 루트 Provider가 마운트될 때 QueryClient를 만든다. 서버에 공유 인스턴스를 두지 않는다. 브라우저에서는 5분간 최신으로 보고 사용이 끝난 뒤 10분간 보관한다. 둘 다 초기값이다. 포커스 재조회와 자동 재시도는 껐다. HTTP no-store, 브라우저 메모리, BE Caffeine은 독립적이다.

## 계약 확인 후 구현할 흐름

페이지 → 기능 컴포넌트 → 조회 훅 → 서비스 → getJson → Next Route Handler → 서버 전용 클라이언트 → Spring Boot → Riot API

- BE 저장소 docs/api-contract.md를 기준으로 경로, 파라미터, 응답 필드, 단위, nullable과 오류를 확인한다. 변경 시 타입과 Mock을 함께 검토한다.
- analysis에서 하나의 통합 조회와 matches[].metrics를 관리한다. 세 화면이 같은 Riot ID 기반 Query Key와 타입을 사용하고 필요한 값만 선택한다. 대소문자 정규화는 보류한다. 별도 전역 저장이나 서버와 브라우저 중복 조회를 피한다.
- 검색 대상이 바뀌면 이전 요청을 취소하고 현재 키의 결과만 표시한다. Query 함수의 signal을 서비스와 fetch까지 전달한다. Route Handler는 요청의 signal을 BE 호출에 전달한다. 이미 시작된 BE 처리와 Riot 요청의 종료까지 보장하지 않는다.

## 비공개 배포 전 구현할 항목

현재 접근 제한은 없다. 민감한 데이터를 연결하거나 시연 환경에 배포하기 전에 아래 항목을 구현하고 검증한다.

1. HTTPS에서 src/proxy.ts로 시연 페이지와 API를 Basic Auth로 보호한다. 공개 정적 자산만 명시적으로 제외한다. 인증 실패 시 401과 WWW-Authenticate를 반환한다.
2. Route Handler도 독립적으로 인증한다. 클라이언트가 대상 URL을 지정할 수 없도록 고정한 BE 주소와 허용 경로만 조합한다. 임의 리다이렉트를 따라가지 않는다.
3. src/lib/server/backend.ts는 server-only로 격리한다. 새 헤더를 구성해 Accept만 선별하고 서버에서 합의된 비밀 헤더를 추가한다. Authorization, Cookie, 브라우저가 보낸 비밀 헤더는 전달하지 않는다. BE에서 비밀값을 검증한다.
4. 필요한 상태와 본문, Content-Type과 Retry-After만 선별해 반환한다. 비공개 응답은 Cache-Control을 no-store로 설정한다. CORS만으로 인증을 대체하지 않는다.
5. .env.example은 후보 이름만 제공한다. 실제 값은 서버 환경에만 두고 NEXT_PUBLIC_ 접두사, 저장소, 로그, 오류 메시지에 노출하지 않는다. Riot 키는 BE에서만 관리한다.
