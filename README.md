# 광고 상품 구매 서비스

광고 상품을 선택하고 계약하여 광고를 시작할 수 있는 Full Stack 웹 애플리케이션입니다.

## 📋 프로젝트 개요

- **과제명**: 광고 상품 구매 서비스 개발
- **과제 유형**: Full Stack (Frontend + Backend)
- **주요 기능**: 광고 상품 선택, 계약, 계약 상세/목록 조회

## 🛠 기술 스택

### Backend
- **언어**: Java 17
- **프레임워크**: Spring Boot 3.2.0
- **데이터베이스**: H2 Database (파일 기반 모드)
- **빌드 도구**: Gradle
- **테스트**: JUnit 5, Mockito, Spring Boot Test
- **API 문서화**: Spring Doc (Swagger)

### Frontend
- **언어**: TypeScript 5.x
- **프레임워크**: Next.js 16.1.1 (App Router)
- **스타일링**: Tailwind CSS 4.x
- **상태 관리**: React Hooks
- **API 클라이언트**: Axios
- **폼 관리**: React Hook Form + Zod
- **날짜 처리**: date-fns

### 사용한 오픈 소스
- **Backend**: Spring Boot, Spring Data JPA, H2 Database, Lombok, Spring Doc
- **Frontend**: Next.js, React, Tailwind CSS, Axios, React Hook Form, Zod, date-fns

## 📁 프로젝트 구조

```
nol/
├── backend/                    # Spring Boot 백엔드
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/nol/advertisement/
│   │   │   │   ├── AdvertisementApplication.java
│   │   │   │   ├── common/          # 공통 모듈
│   │   │   │   │   ├── exception/   # 예외 처리
│   │   │   │   │   └── response/    # 응답 DTO
│   │   │   │   ├── product/         # 상품 도메인
│   │   │   │   ├── company/         # 업체 도메인
│   │   │   │   └── contract/        # 계약 도메인
│   │   │   └── resources/
│   │   │       ├── application.yml
│   │   │       ├── schema.sql       # DDL
│   │   │       └── data.sql         # 초기 데이터
│   │   └── test/                    # 테스트 코드
│   └── build.gradle
│
├── frontend/                   # Next.js 프론트엔드
│   ├── app/                     # App Router 페이지
│   │   ├── page.tsx            # 홈 페이지
│   │   ├── products/           # 상품 선택 페이지
│   │   └── contracts/          # 계약 관련 페이지
│   │       ├── new/            # 계약 생성
│   │       ├── [id]/           # 계약 상세
│   │       └── list/           # 계약 목록
│   ├── components/             # 공통 컴포넌트
│   ├── lib/                    # 유틸리티 및 서비스
│   └── types/                  # TypeScript 타입 정의
│
└── README.md                   # 프로젝트 문서
```

## 🏗 설계 및 구현 설명

### 아키텍처

#### Backend
- **레이어 구조**: Controller → Service → Repository
- **도메인 모델**: Entity, DTO 분리
- **예외 처리**: 전역 예외 핸들러 (`GlobalExceptionHandler`)
- **에러 응답 규격**: 일관된 에러 응답 형식 (`ApiResponse`, `ErrorResponse`)

#### Frontend
- **컴포넌트 구조**: 기능별 폴더 구조
- **페이지 라우팅**: Next.js App Router 사용
- **API 통신**: 서비스 레이어로 추상화 (`lib/services/`)
- **에러 처리**: try-catch 및 사용자 피드백

### 데이터베이스 설계

#### ERD
```
Product (1) ──< Contract (N)
Company (1) ──< Contract (N)
```

#### 주요 엔티티
1. **Product** (광고 상품)
   - id, name, description, createdAt

2. **Company** (업체)
   - id, name, type, createdAt

3. **Contract** (광고 계약)
   - id, companyId, productId, startDate, endDate, amount, status, createdAt

#### 계약 상태 (ContractStatus)
- `BEFORE_START`: 집행전
- `IN_PROGRESS`: 진행중
- `CANCELLED`: 광고취소
- `ENDED`: 광고종료

### API 설계

#### 공통 응답 형식
```json
// 성공 응답
{
  "success": true,
  "data": { ... }
}

// 에러 응답
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "에러 메시지"
  }
}
```

#### 주요 엔드포인트
- `GET /api/products` - 상품 조회
- `GET /api/companies?keyword={keyword}` - 업체 조회 (자동완성)
- `POST /api/contracts` - 계약 체결
- `GET /api/contracts/{id}` - 계약 상세
- `GET /api/contracts?page={page}&size={size}&...` - 계약 목록 (Pagination)

### 비즈니스 로직

#### 계약 상태 자동 계산
- 현재 날짜 기준으로 계약 상태를 자동 계산
- 조회 시 상태가 변경되면 자동 업데이트
- 취소된 계약은 상태 변경 불가

#### 계약 기간 검증
- 계약 시작일: 오늘 이후만 가능
- 계약 종료일: 시작일 + 28일 이후만 선택 가능
- 기본값: 시작일=오늘, 종료일=오늘+28일

#### 계약 기간 겹침 조회
- 조회 기간(startDate ~ endDate)과 계약 기간이 겹치는 경우만 조회
- 겹침 조건: `contract.startDate <= search.endDate && contract.endDate >= search.startDate`

## 🚀 실행 방법

### 사전 요구사항
- Java 17 이상
- Node.js 18 이상
- npm 또는 yarn

### 환경변수 설정

**상세한 환경변수 설정 방법은 각 서브 프로젝트의 README를 참고하세요:**
- Frontend: [`frontend/README.md`](./frontend/README.md#환경변수-설정)
- Backend: [`backend/README.md`](./backend/README.md#환경변수-설정)

#### Frontend 환경변수 설정 (간단 요약)

```bash
cd frontend
cp .env.example .env.local
# .env.local 파일을 열어 NEXT_PUBLIC_API_URL 수정 (기본값: http://localhost:8080/api)
```

#### Backend 환경변수 설정 (간단 요약)

기본적으로 `local` 프로파일이 사용됩니다. 다른 프로파일을 사용하려면:

```bash
export SPRING_PROFILES_ACTIVE=develop  # 또는 production
```

### Backend 실행

1. 프로젝트 루트로 이동
```bash
cd backend
```

2. Gradle 빌드 (선택사항)
```bash
./gradlew build
```

3. 애플리케이션 실행
```bash
# 기본 프로파일 (local) 사용
./gradlew bootRun

# 또는 특정 프로파일 지정
export SPRING_PROFILES_ACTIVE=develop
./gradlew bootRun
```

또는 IDE에서 `AdvertisementApplication.java` 실행

4. 확인
- 서버 실행: http://localhost:8080
- API 문서: http://localhost:8080/api/swagger-ui.html
- H2 Console: http://localhost:8080/api/h2-console
  - JDBC URL: `jdbc:h2:file:./data/advertisement`
  - 사용자명: `sa`
  - 비밀번호: (비워두기)

### Frontend 실행

1. 프로젝트 루트로 이동
```bash
cd frontend
```

2. 환경변수 설정 (최초 1회)
```bash
cp .env.example .env.local
```

3. 의존성 설치
```bash
npm install
```

3. 개발 서버 실행
```bash
npm run dev
```

4. 확인
- 브라우저에서 http://localhost:3000 접속

### 전체 실행 순서

1. Backend 실행 (터미널 1)
```bash
cd backend
./gradlew bootRun
```

2. Frontend 실행 (터미널 2)
```bash
cd frontend
npm install
npm run dev
```

3. 브라우저에서 http://localhost:3000 접속

## 🧪 테스트 방법

### Backend 테스트

```bash
cd backend
./gradlew test
```

#### 테스트 커버리지 확인
```bash
./gradlew test jacocoTestReport
```

#### 주요 테스트
- `ContractServiceTest`: 계약 생성, 조회, 상태 계산 로직 테스트
- `ContractControllerTest`: API 엔드포인트 통합 테스트
- `ContractRepositoryTest`: 데이터베이스 쿼리 테스트

### Frontend 테스트

```bash
cd frontend
npm test
```

## 📝 주요 기능

### 1. 광고 상품 선택
- 상품 카드 선택 시 계약 페이지로 이동

### 2. 광고 계약
- 업체명 자동완성 (키워드 검색)
- 계약 기간 선택 (시작일/종료일)
- 계약 금액 입력
- 계약 기간 검증 (최소 28일)

### 3. 계약 상세 조회
- 계약 정보 상세 표시
- 계약 상태 자동 계산 및 표시
- 뒤로가기 동작 (진입 경로에 따라 다름)

### 4. 계약 목록 조회
- 조회 조건: 업체명, 계약상태, 계약기간
- 계약 상태 필터 (다중 선택, 전체 선택)
- Pagination (페이지당 5건)
- 계약일 기준 정렬

## 📚 상세 문서

프로젝트의 상세한 내용은 각 서브 프로젝트의 README를 참고하세요:

- **Frontend 상세 문서**: [`frontend/README.md`](./frontend/README.md)
  - 프로젝트 구조, 컴포넌트 설명, 환경변수 설정, 테스트 방법 등
- **Backend 상세 문서**: [`backend/README.md`](./backend/README.md)
  - API 설계, 데이터베이스 스키마, 환경변수 설정, 테스트 방법 등

## 🔧 제약 사항 및 향후 개선 방향

### 제약 사항
1. **인프라 없이 개발**: 외부 DB, Redis 등 사용하지 않음 (H2 내장 DB만 사용)
2. **단일 인스턴스**: H2 파일 모드 특성상 동시에 여러 인스턴스 실행 불가
3. **인증/인가 미구현**: 요구사항에 없어 구현하지 않음
4. **실시간 알림**: WebSocket 등 실시간 기능 미구현

### 더 많은 시간이 있다면 개선하고 싶은 부분
1. **인증/인가**: JWT 기반 인증 시스템 구현
2. **캐싱**: Redis를 통한 조회 성능 향상
3. **이벤트 기반 아키텍처**: 계약 생성 시 이벤트 발행
4. **테스트 커버리지 향상**: E2E 테스트, 통합 테스트 확대
5. **성능 최적화**: 데이터베이스 쿼리 최적화, 페이지네이션 개선
6. **UI/UX 개선**: 로딩 상태, 에러 처리, 사용자 피드백 개선
7. **접근성**: ARIA 속성, 키보드 네비게이션 개선
8. **다국어 지원**: i18n 구현

## 📄 라이선스

이 프로젝트는 과제 제출용으로 작성되었습니다.

## 👤 작성자

과제 제출자

