# Backend - 광고 상품 구매 서비스 API

광고 상품 구매 서비스를 위한 RESTful API 서버입니다.

## 📋 프로젝트 개요

### 프로젝트 소개
- **프로젝트명**: 광고 상품 구매 서비스 Backend API
- **프로젝트 유형**: Full Stack 과제의 Backend 부분
- **주요 기능**: 상품 조회, 업체 조회, 계약 생성/조회 API 제공

### 제공하는 API
1. **상품 조회 API**: 등록된 광고 상품 목록 조회
2. **업체 조회 API**: 키워드 기반 업체 검색 (자동완성)
3. **계약 생성 API**: 새로운 광고 계약 생성
4. **계약 상세 조회 API**: 계약 ID로 상세 정보 조회
5. **계약 목록 조회 API**: 조건별 계약 목록 조회 (Pagination 지원)

---

## 🛠 기술 스택 및 실행 환경

### 언어 및 프레임워크
- **언어**: Java 17
- **프레임워크**: Spring Boot 3.2.0
- **빌드 도구**: Gradle 8.x

### 데이터베이스
- **데이터베이스**: H2 Database (파일 기반 모드)
- **ORM**: Spring Data JPA
- **트랜잭션**: Spring Transaction Management

### 주요 라이브러리
- **Spring Boot Web**: RESTful API 구현
- **Spring Data JPA**: 데이터 접근 계층
- **Spring Validation**: 요청 데이터 검증
- **Lombok**: 보일러플레이트 코드 제거
- **Spring Doc (Swagger)**: API 문서 자동 생성

### 개발 도구
- **테스트**: JUnit 5, Mockito, Spring Boot Test
- **로깅**: SLF4J + Logback

### 실행 환경
- **Java**: 17 이상
- **JVM**: OpenJDK 또는 Oracle JDK
- **메모리**: 최소 512MB 권장

---

## 📁 프로젝트 구조

```
backend/src/main/java/com/nol/advertisement/
├── AdvertisementApplication.java    # 메인 애플리케이션 클래스
│
├── common/                          # 공통 모듈
│   ├── config/                     # 설정 클래스
│   │   └── CorsConfig.java        # CORS 설정
│   ├── constants/                 # 상수 정의
│   │   ├── ErrorCodes.java        # 에러 코드 상수
│   │   └── ContractConstants.java # 계약 관련 상수
│   ├── exception/                 # 예외 처리
│   │   ├── BusinessException.java # 비즈니스 예외
│   │   └── GlobalExceptionHandler.java  # 전역 예외 핸들러
│   └── response/                  # 응답 DTO
│       ├── ApiResponse.java       # 공통 성공 응답
│       └── ErrorResponse.java     # 공통 에러 응답
│
├── product/                        # 상품 도메인
│   ├── controller/                 # REST 컨트롤러
│   │   └── ProductController.java
│   ├── service/                    # 비즈니스 로직
│   │   └── ProductService.java
│   ├── repository/                 # 데이터 접근 계층
│   │   └── ProductRepository.java
│   ├── entity/                     # 엔티티
│   │   └── Product.java
│   └── dto/                        # 데이터 전송 객체
│       └── ProductResponse.java
│
├── company/                        # 업체 도메인
│   ├── controller/
│   │   └── CompanyController.java
│   ├── service/
│   │   └── CompanyService.java
│   ├── repository/
│   │   └── CompanyRepository.java
│   ├── entity/
│   │   └── Company.java
│   └── dto/
│       └── CompanyResponse.java
│
└── contract/                       # 계약 도메인
    ├── controller/
    │   └── ContractController.java
    ├── service/
    │   └── ContractService.java
    ├── repository/
    │   └── ContractRepository.java
    ├── entity/
    │   └── Contract.java          # ContractStatus enum 포함
    └── dto/
        ├── ContractCreateRequest.java
        ├── ContractListRequest.java
        ├── ContractListResponse.java
        └── ContractResponse.java
```

### 레이어 구조

```
Controller Layer (REST API)
    ↓
Service Layer (비즈니스 로직)
    ↓
Repository Layer (데이터 접근)
    ↓
Database (H2)
```

### 도메인별 구조

각 도메인(product, company, contract)은 다음과 같은 구조를 가집니다:
- **Controller**: REST API 엔드포인트 정의
- **Service**: 비즈니스 로직 처리
- **Repository**: 데이터베이스 접근
- **Entity**: JPA 엔티티 (데이터베이스 테이블 매핑)
- **DTO**: 데이터 전송 객체 (요청/응답)

---

## 🗄 데이터베이스 설계

### ERD

```
Product (1) ──< Contract (N)
Company (1) ──< Contract (N)
```

### 테이블 구조

#### 1. Product (광고 상품)
```sql
CREATE TABLE product (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**필드 설명:**
- `id`: 상품 ID (자동 증가)
- `name`: 상품명
- `description`: 상품 설명
- `created_at`: 생성일시

#### 2. Company (업체)
```sql
CREATE TABLE company (
    id BIGINT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**필드 설명:**
- `id`: 업체 ID (수동 지정)
- `name`: 업체명
- `type`: 업체 유형 (호텔, 펜션 등)
- `created_at`: 생성일시

#### 3. Contract (광고 계약)
```sql
CREATE TABLE contract (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'BEFORE_START',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES company(id),
    FOREIGN KEY (product_id) REFERENCES product(id),
    CHECK (end_date >= start_date),
    CHECK (amount >= 0)
);
```

**필드 설명:**
- `id`: 계약 ID (자동 증가)
- `company_id`: 업체 ID (외래키)
- `product_id`: 상품 ID (외래키)
- `start_date`: 계약 시작일
- `end_date`: 계약 종료일
- `amount`: 계약 금액
- `status`: 계약 상태 (BEFORE_START, IN_PROGRESS, CANCELLED, ENDED)
- `created_at`: 계약일시

**인덱스:**
- `idx_contract_company`: 업체 ID 인덱스
- `idx_contract_product`: 상품 ID 인덱스
- `idx_contract_dates`: 계약 기간 인덱스
- `idx_contract_status`: 계약 상태 인덱스
- `idx_company_name`: 업체명 인덱스 (검색 성능 향상)

### 계약 상태 (ContractStatus)

| 상태 | 코드 | 설명 |
|------|------|------|
| 집행전 | `BEFORE_START` | 계약 체결 완료, 시작일 미도래 |
| 진행중 | `IN_PROGRESS` | 현재 광고 노출 중 |
| 광고취소 | `CANCELLED` | 중도 해지/취소 |
| 광고종료 | `ENDED` | 계약 기간 만료 |

### 초기 데이터

#### 상품 데이터
- **상품명**: 노출 보장화 광고
- **설명**: 고객이 활발하게 탐색하는 지면에 최적화되어 숙소가 유동적으로 노출됩니다.

#### 업체 데이터 (6개)
| 업체번호 | 업체명 | 업체 유형 |
|---------|--------|----------|
| 10001 | 놀유니버스 그랜드 호텔 | 호텔 |
| 10002 | 놀유니버스 시티 호텔 강남 | 호텔 |
| 10003 | 놀유니버스 오션뷰 호텔 | 호텔 |
| 10004 | 포레스트 강남 펜션 | 펜션 |
| 10005 | 포레스트 서초 펜션 | 펜션 |
| 10006 | 포레스트 구로 펜션 | 펜션 |

### 스키마 및 데이터 파일

- **schema.sql**: 데이터베이스 스키마 정의 (테이블 생성, 인덱스 생성)
- **data.sql**: 초기 데이터 삽입

애플리케이션 시작 시 자동으로 실행됩니다 (`spring.sql.init.mode=always`).

---

## 🚀 실행 방법

### 사전 요구사항
- Java 17 이상
- Gradle (또는 Gradle Wrapper 사용)

### 1. 환경변수 설정

Spring Boot는 `spring.profiles.active` 속성으로 활성 프로파일을 지정합니다. 프로파일별로 다른 설정을 사용할 수 있습니다.

#### 프로파일별 설정

**로컬 개발 환경 (local)**

로컬 개발 환경은 기본 프로파일입니다. 별도 설정 없이 실행하면 local 프로파일이 활성화됩니다.

```bash
# 방법 1: 환경변수로 설정
export SPRING_PROFILES_ACTIVE=local
./gradlew bootRun

# 방법 2: 실행 시 옵션으로 지정
./gradlew bootRun --args='--spring.profiles.active=local'

# 방법 3: IDE에서 실행 시 VM 옵션
-Dspring.profiles.active=local
```

로컬 환경 설정 특징:
- H2 파일 기반 데이터베이스 사용
- H2 콘솔 활성화
- SQL 로그 출력
- DEBUG 레벨 로깅

**개발 환경 (develop)**

```bash
export SPRING_PROFILES_ACTIVE=develop
./gradlew bootRun
```

개발 환경 설정 특징:
- 환경변수로 데이터베이스 설정 가능
- H2 콘솔 활성화 (선택)
- SQL 로그 출력 (선택)
- DEBUG 레벨 로깅 (선택)

환경변수 예시:
```bash
export SPRING_PROFILES_ACTIVE=develop
export DB_URL=jdbc:h2:file:./data/advertisement
export DB_USERNAME=sa
export DB_PASSWORD=
export SERVER_PORT=8080
```

**운영 환경 (production)**

```bash
export SPRING_PROFILES_ACTIVE=production
./gradlew bootRun
```

운영 환경 설정 특징:
- 모든 설정이 환경변수로 필수 지정
- H2 콘솔 비활성화
- SQL 로그 비활성화
- WARN 레벨 로깅

환경변수 예시:
```bash
export SPRING_PROFILES_ACTIVE=production
export DB_URL=jdbc:postgresql://localhost:5432/advertisement
export DB_DRIVER=org.postgresql.Driver
export DB_USERNAME=admin
export DB_PASSWORD=secure_password
export SERVER_PORT=8080
export SERVER_CONTEXT_PATH=/api
export JPA_DATABASE_PLATFORM=org.hibernate.dialect.PostgreSQLDialect
export LOG_LEVEL_ROOT=WARN
export LOG_LEVEL_APP=INFO
```

#### 환경변수 목록

| 변수명 | 설명 | 기본값 (local) |
|--------|------|----------------|
| `SPRING_PROFILES_ACTIVE` | 활성 프로파일 | `local` |
| `SERVER_PORT` | 서버 포트 | `8080` |
| `SERVER_CONTEXT_PATH` | 컨텍스트 경로 | `/api` |
| `DB_URL` | 데이터베이스 URL | `jdbc:h2:file:./data/advertisement` |
| `DB_DRIVER` | 데이터베이스 드라이버 | `org.h2.Driver` |
| `DB_USERNAME` | 데이터베이스 사용자명 | `sa` |
| `DB_PASSWORD` | 데이터베이스 비밀번호 | (없음) |
| `JPA_DATABASE_PLATFORM` | JPA 데이터베이스 플랫폼 | `org.hibernate.dialect.H2Dialect` |
| `JPA_DDL_AUTO` | DDL 자동 실행 모드 | `none` |
| `JPA_SHOW_SQL` | SQL 로그 출력 여부 | `true` |
| `SQL_INIT_MODE` | SQL 초기화 모드 | `always` |
| `H2_CONSOLE_ENABLED` | H2 콘솔 활성화 여부 | `true` |
| `LOG_LEVEL_ROOT` | 루트 로그 레벨 | `INFO` |
| `LOG_LEVEL_APP` | 애플리케이션 로그 레벨 | `DEBUG` |
| `LOG_LEVEL_SQL` | SQL 로그 레벨 | `DEBUG` |

#### 데이터베이스 교체

현재 프로젝트는 H2 파일 기반 데이터베이스를 기본으로 사용하지만, 환경변수를 통해 다른 데이터베이스로 쉽게 교체할 수 있도록 설계했습니다.

**H2에서 PostgreSQL로 변경 예시:**

```bash
export SPRING_PROFILES_ACTIVE=production
export DB_URL=jdbc:postgresql://localhost:5432/advertisement
export DB_DRIVER=org.postgresql.Driver
export DB_USERNAME=admin
export DB_PASSWORD=password
export JPA_DATABASE_PLATFORM=org.hibernate.dialect.PostgreSQLDialect
./gradlew bootRun
```

**MySQL로 변경 예시:**

```bash
export SPRING_PROFILES_ACTIVE=production
export DB_URL=jdbc:mysql://localhost:3306/advertisement
export DB_DRIVER=com.mysql.cj.jdbc.Driver
export DB_USERNAME=root
export DB_PASSWORD=password
export JPA_DATABASE_PLATFORM=org.hibernate.dialect.MySQLDialect
./gradlew bootRun
```

코드 변경 없이 환경변수만으로 데이터베이스를 교체할 수 있습니다. Spring Data JPA를 사용하여 데이터베이스에 독립적인 코드를 작성했기 때문입니다.

#### 주의사항

1. **프로파일 우선순위**: 환경변수 > application-{profile}.yml > application.yml
2. **운영 환경 보안**: 운영 환경에서는 반드시 환경변수로 민감한 정보를 설정하세요.
3. **환경변수 확인**: 애플리케이션 시작 시 로그에서 활성 프로파일을 확인할 수 있습니다.
4. **데이터베이스 드라이버**: 다른 데이터베이스를 사용하려면 해당 드라이버를 `build.gradle`에 추가해야 합니다.

### 2. 빌드 (선택사항)

```bash
cd backend
./gradlew build
```

### 3. 애플리케이션 실행

#### 방법 1: Gradle로 실행
```bash
cd backend
./gradlew bootRun
```

#### 방법 2: IDE에서 실행
- `AdvertisementApplication.java` 파일을 열고 실행
- IDE에서 Run Configuration 설정:
  - VM options: `-Dspring.profiles.active=local` (선택사항)

#### 방법 3: JAR 파일로 실행
```bash
cd backend
./gradlew build
java -jar build/libs/advertisement-service-0.0.1-SNAPSHOT.jar
```

### 4. 확인

애플리케이션이 실행되면 다음 URL로 접근할 수 있습니다:

- **API 기본 URL**: http://localhost:8080/api
- **Swagger UI**: http://localhost:8080/api/swagger-ui.html
- **H2 Console**: http://localhost:8080/api/h2-console
  - JDBC URL: `jdbc:h2:file:./data/advertisement`
  - 사용자명: `sa`
  - 비밀번호: (비워두기)

### 5. 프로파일별 실행

#### 로컬 환경 (local)
```bash
export SPRING_PROFILES_ACTIVE=local
./gradlew bootRun
```
- H2 파일 기반 데이터베이스 사용
- H2 콘솔 활성화
- SQL 로그 출력
- DEBUG 레벨 로깅

#### 개발 환경 (develop)
```bash
export SPRING_PROFILES_ACTIVE=develop
export DB_URL=jdbc:h2:file:./data/advertisement
export DB_USERNAME=sa
export DB_PASSWORD=
./gradlew bootRun
```
- 환경변수로 데이터베이스 설정 가능
- H2 콘솔 선택적 활성화

#### 운영 환경 (production)
```bash
export SPRING_PROFILES_ACTIVE=production
export DB_URL=jdbc:postgresql://localhost:5432/advertisement
export DB_DRIVER=org.postgresql.Driver
export DB_USERNAME=admin
export DB_PASSWORD=secure_password
./gradlew bootRun
```
- 모든 설정이 환경변수로 필수 지정
- H2 콘솔 비활성화
- SQL 로그 비활성화
- WARN 레벨 로깅

---

## 🏗 설계 및 구현

프로젝트를 진행하면서 다음과 같이 설계하고 구현했습니다.

### 아키텍처 설계

#### 레이어 구조
```
Controller → Service → Repository → Database
```

Controller 레이어에서 REST API 엔드포인트를 정의하고 요청/응답을 변환합니다. Service 레이어에서 비즈니스 로직을 처리하고 트랜잭션을 관리합니다. Repository 레이어에서 데이터베이스에 접근하고 JPA 쿼리를 실행합니다.

#### 도메인 모델 설계
Entity는 데이터베이스 테이블과 매핑되는 도메인 객체로 사용했고, DTO는 계층 간 데이터 전송 객체로 Request/Response를 분리했습니다. Entity와 DTO를 분리하여 도메인 모델과 API 스펙을 분리했습니다.

#### 예외 처리 설계
`@RestControllerAdvice`로 전역 예외 핸들러를 구현하여 모든 예외를 일관되게 처리했습니다. 비즈니스 예외는 `BusinessException` 커스텀 예외를 사용했고, 일관된 `ErrorResponse` 형식으로 에러 응답을 제공합니다.

#### API 설계 원칙
RESTful API로 리소스 중심 설계를 했고, HTTP 메서드는 GET(조회), POST(생성)를 적절히 사용했습니다. 응답 형식은 일관된 `ApiResponse<T>` 구조로 했고, 에러 응답은 구조화된 `ErrorResponse` 형식으로 했습니다.

### 주요 설계 결정

#### 1. 레이어 분리
관심사 분리와 테스트 용이성, 유지보수성을 위해 레이어를 분리했습니다. 각 레이어의 책임이 명확해지고 독립적으로 테스트할 수 있습니다.

#### 2. 도메인별 패키지 구조
도메인 중심 설계와 확장성을 위해 도메인별로 패키지를 구성했습니다. 새로운 도메인을 추가할 때 독립적으로 개발할 수 있습니다.

#### 3. Entity와 DTO 분리
도메인 모델과 API 스펙을 분리하기 위해 Entity와 DTO를 분리했습니다. API 변경 시 Entity에 영향을 최소화할 수 있습니다.

#### 4. 전역 예외 핸들러
예외 처리 로직을 중앙화하기 위해 전역 예외 핸들러를 구현했습니다. 일관된 에러 응답을 제공하고 코드 중복을 제거할 수 있습니다.

### 비즈니스 로직

#### 계약 상태 자동 계산
조회 시 현재 날짜 기준으로 계약 상태를 자동으로 계산하도록 구현했습니다. 상태가 변경되면 자동으로 업데이트되고, 취소된 계약은 상태 변경이 불가능합니다.

계산 로직은 다음과 같습니다:
- 오늘이 시작일 이전 → BEFORE_START
- 오늘이 종료일 이후 → ENDED
- 그 외 → IN_PROGRESS
- 취소된 계약 → CANCELLED (변경 불가)

#### 계약 기간 검증
시작일은 오늘 이후만 가능하도록 했고, 종료일은 시작일로부터 최소 28일 이후만 선택할 수 있도록 했습니다. 기본값은 시작일=오늘, 종료일=오늘+28일로 설정했습니다.

#### 계약 기간 겹침 조회
조회 기간과 계약 기간이 겹치는 경우만 조회하도록 구현했습니다. 수식은 `contract.startDate <= search.endDate && contract.endDate >= search.startDate`입니다.

---

## 📡 API 문서

### 공통 응답 형식

#### 성공 응답
```json
{
  "success": true,
  "data": { ... }
}
```

#### 에러 응답
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "에러 메시지",
    "details": { ... }  // 선택사항 (검증 에러 등)
  }
}
```

### API 엔드포인트 목록

#### 1. 상품 조회
```
GET /api/products
```

**응답 예시:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "노출 보장화 광고",
      "description": "고객이 활발하게 탐색하는 지면에 최적화되어 숙소가 유동적으로 노출됩니다."
    }
  ]
}
```

#### 2. 업체 조회 (자동완성)
```
GET /api/companies?keyword={keyword}
```

**요청 파라미터:**
- `keyword` (선택): 검색 키워드 (업체명 일부)

**응답 예시:**
```json
{
  "success": true,
  "data": [
    {
      "id": 10001,
      "name": "놀유니버스 그랜드 호텔",
      "type": "호텔"
    }
  ]
}
```

#### 3. 계약 생성
```
POST /api/contracts
Content-Type: application/json
```

**요청 본문:**
```json
{
  "companyId": 10001,
  "productId": 1,
  "startDate": "2025-01-13",
  "endDate": "2025-02-10",
  "amount": 50000
}
```

**응답 예시:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "companyId": 10001,
    "companyName": "놀유니버스 그랜드 호텔",
    "productId": 1,
    "productName": "노출 보장화 광고",
    "startDate": "2025-01-13",
    "endDate": "2025-02-10",
    "amount": 50000,
    "status": "BEFORE_START",
    "statusDisplay": "집행전",
    "createdAt": "2025-01-13T10:00:00"
  }
}
```

#### 4. 계약 상세 조회
```
GET /api/contracts/{id}
```

**경로 변수:**
- `id`: 계약 ID

**응답 예시:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "companyId": 10001,
    "companyName": "놀유니버스 그랜드 호텔",
    "productId": 1,
    "productName": "노출 보장화 광고",
    "startDate": "2025-01-13",
    "endDate": "2025-02-10",
    "amount": 50000,
    "status": "IN_PROGRESS",
    "statusDisplay": "진행중",
    "createdAt": "2025-01-13T10:00:00"
  }
}
```

#### 5. 계약 목록 조회
```
GET /api/contracts?page={page}&size={size}&companyId={id}&statuses={statuses}&startDate={date}&endDate={date}
```

**쿼리 파라미터:**
- `page` (선택, 기본값: 0): 페이지 번호
- `size` (선택, 기본값: 5): 페이지 크기
- `companyId` (선택): 업체 ID
- `statuses` (선택): 계약 상태 목록 (쉼표로 구분, 예: `BEFORE_START,IN_PROGRESS`)
- `startDate` (선택): 계약 시작일 범위 시작일 (ISO 날짜 형식)
- `endDate` (선택): 계약 시작일 범위 종료일 (ISO 날짜 형식)

**응답 예시:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "companyId": 10001,
        "companyName": "놀유니버스 그랜드 호텔",
        "productId": 1,
        "productName": "노출 보장화 광고",
        "startDate": "2025-01-13",
        "endDate": "2025-02-10",
        "amount": 50000,
        "status": "IN_PROGRESS",
        "statusDisplay": "진행중",
        "createdAt": "2025-01-13T10:00:00"
      }
    ],
    "page": 0,
    "size": 5,
    "totalElements": 1,
    "totalPages": 1
  }
}
```

### Swagger UI 접근

애플리케이션 실행 후 다음 URL로 접근:
```
http://localhost:8080/api/swagger-ui.html
```

Swagger UI에서 모든 API 엔드포인트를 확인하고 테스트할 수 있습니다.

### 에러 응답 예시

#### 비즈니스 예외
```json
{
  "success": false,
  "error": {
    "code": "COMPANY_NOT_FOUND",
    "message": "업체를 찾을 수 없습니다."
  }
}
```

#### 검증 예외
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "입력값 검증에 실패했습니다.",
    "details": {
      "companyId": "업체 ID는 필수입니다.",
      "amount": "계약 금액은 0보다 커야 합니다."
    }
  }
}
```

---

## 🧪 테스트 방법

### 테스트 실행

```bash
cd backend
./gradlew test
```

### 테스트 커버리지 확인

```bash
./gradlew test jacocoTestReport
```

테스트 커버리지 리포트는 `build/reports/jacoco/test/html/index.html`에서 확인할 수 있습니다.

### 주요 테스트

#### 단위 테스트
- **ContractServiceTest**: 계약 생성, 조회, 상태 계산 로직 테스트
- **CompanyServiceTest**: 업체 검색 로직 테스트
- **ProductServiceTest**: 상품 조회 로직 테스트

#### 통합 테스트
- **ContractControllerTest**: API 엔드포인트 통합 테스트
  - 계약 생성 API 테스트
  - 계약 조회 API 테스트
  - 계약 목록 조회 API 테스트
  - 에러 케이스 테스트

### 테스트 전략

1. **단위 테스트**: Service 레이어의 비즈니스 로직 테스트
2. **통합 테스트**: Controller 레이어의 API 엔드포인트 테스트
3. **Repository 테스트**: JPA 쿼리 테스트 (선택사항, 실제 DB 사용)

---

## 🔧 개발 가이드라인

### 코딩 컨벤션

#### Java 코딩 스타일
- **네이밍**: camelCase (변수, 메서드), PascalCase (클래스)
- **패키지 구조**: `com.nol.advertisement.{domain}.{layer}`
- **주석**: JavaDoc 형식 사용

#### 패키지 구조 규칙
```
com.nol.advertisement.{domain}.{layer}
```

- `domain`: product, company, contract
- `layer`: controller, service, repository, entity, dto

#### 예외 처리 규칙
1. **Service 레이어**: 비즈니스 예외는 `BusinessException`으로 throw
2. **Controller 레이어**: 예외를 catch하지 않고 전역 핸들러에서 처리
3. **에러 코드**: `ErrorCodes` 상수 클래스에서 관리

#### API 설계 규칙
1. **RESTful 설계**: 리소스 중심 URL 설계
2. **HTTP 메서드**: GET (조회), POST (생성) 적절히 사용
3. **응답 형식**: 일관된 `ApiResponse<T>` 구조
4. **에러 응답**: 구조화된 `ErrorResponse` 형식

#### 주석 작성 규칙
- **클래스**: JavaDoc 주석으로 클래스 설명
- **public 메서드**: JavaDoc 주석으로 메서드 설명, 파라미터, 반환값 설명
- **복잡한 로직**: 인라인 주석으로 로직 설명

### 예외 처리 가이드

#### 비즈니스 예외 발생
```java
throw new BusinessException(ErrorCodes.COMPANY_NOT_FOUND, "업체를 찾을 수 없습니다.");
```

#### 전역 예외 핸들러에서 처리
- `BusinessException`: 비즈니스 로직 예외
- `MethodArgumentNotValidException`: 검증 예외
- `Exception`: 기타 예외

---

## 📦 사용한 오픈 소스

### 핵심 프레임워크
- **Spring Boot** (3.2.0) - Apache-2.0 License
  - Java 애플리케이션 프레임워크
- **Spring Data JPA** - Apache-2.0 License
  - 데이터 접근 계층 추상화
- **Spring Web** - Apache-2.0 License
  - RESTful API 구현

### 데이터베이스
- **H2 Database** - MPL-2.0 또는 EPL-1.0 License
  - 인메모리/파일 기반 데이터베이스

### 유틸리티
- **Lombok** - MIT License
  - 보일러플레이트 코드 제거 (@Getter, @Builder 등)

### API 문서화
- **Spring Doc OpenAPI** (2.3.0) - Apache-2.0 License
  - Swagger UI를 통한 API 문서 자동 생성

### 테스트
- **JUnit 5** - EPL-2.0 License
  - 단위 테스트 프레임워크
- **Mockito** - MIT License
  - 모킹 프레임워크
- **Spring Boot Test** - Apache-2.0 License
  - 통합 테스트 지원

---

## ⚠️ 제약 사항 및 향후 개선 방향

### 구현한 내용

1. **예외 처리 공통화**
   전역 예외 핸들러로 모든 예외를 일관되게 처리하도록 구현했습니다. 일관된 에러 응답 형식을 사용하고, 에러 코드는 `ErrorCodes` 상수 클래스로 관리했습니다.

2. **상수 관리**
   매직 넘버를 `ContractConstants` 상수 클래스로 분리하여 유지보수성을 높였습니다.

3. **JavaDoc 주석**
   모든 public 클래스와 메서드에 JavaDoc 주석을 추가하여 코드 문서화를 완료했습니다.

4. **계약 상태 자동 계산**
   조회 시 현재 날짜 기준으로 상태를 자동으로 재계산하도록 구현했습니다. 상태가 변경되면 자동으로 업데이트됩니다.

5. **API 문서화**
   Swagger를 통한 API 문서 자동 생성을 구현했습니다. 인터랙티브하게 API를 테스트할 수 있습니다.

6. **환경별 설정**
   프로파일별 설정 파일(local, develop, production)을 분리했고, 환경변수로 설정을 오버라이드할 수 있도록 했습니다.

### 제약 사항

1. **인프라 없이 개발**
   - 외부 DB, Redis 등 사용하지 않음
   - H2 내장 데이터베이스만 사용

2. **단일 인스턴스**
   - H2 파일 모드 특성상 동시에 여러 인스턴스 실행 불가
   - 운영 환경에서는 외부 데이터베이스 사용 권장

3. **인증/인가 미구현**
   - 요구사항에 없어 구현하지 않음
   - JWT 토큰 관리 등 미구현

4. **캐싱 미구현**
   - Redis 등 캐싱 시스템 미사용
   - 조회 성능 최적화 미구현

### 더 많은 시간이 있다면 개선하고 싶은 부분

1. **인증/인가 시스템**
   - JWT 기반 인증 구현
   - Spring Security 통합
   - 역할 기반 접근 제어 (RBAC)

2. **성능 최적화**
   - 데이터베이스 쿼리 최적화 (N+1 문제 등)
   - Redis를 통한 캐싱
   - Connection Pool 튜닝

3. **테스트 커버리지 향상**
   - Repository 레이어 테스트 추가
   - 통합 테스트 확대
   - 성능 테스트 추가

4. **로깅 및 모니터링**
   - 구조화된 로깅 (Logback JSON Encoder)
   - 애플리케이션 모니터링 (Prometheus, Grafana)
   - 에러 추적 시스템 연동 (Sentry 등)

5. **API 버전 관리**
   - `/api/v1/...` 형태로 버전 관리
   - 하위 호환성 유지

6. **문서화 개선**
   - API 문서 상세화
   - 아키텍처 다이어그램 추가
   - 시퀀스 다이어그램 추가

7. **데이터베이스 마이그레이션**
   - Flyway 또는 Liquibase 통합
   - 스키마 버전 관리

8. **배치 처리**
   - 계약 상태 일괄 업데이트 배치 작업 구현

---

## 🔍 구현하면서 고려한 사항

### 요구사항 해석

1. **상품 선택 플로우**
   상품 선택 페이지에서 상품을 선택하면 계약 페이지로 이동하도록 했습니다. 계약 페이지에서는 상품은 표시만 하고 수정할 수 없도록 했는데, 이는 사용자 경험을 고려한 설계입니다.

2. **계약 상태 필터**
   아무것도 선택하지 않으면 0건이 조회되도록 했고, 전체 선택 시 모든 상태가 선택되도록 구현했습니다. 명확한 필터링 동작을 위해 이렇게 설계했습니다.

3. **계약 기간 검증**
   시작일은 오늘 이후만 가능하도록 했고, 종료일은 시작일 + 28일 이후만 선택할 수 있도록 했습니다. 비즈니스 요구사항으로 해석했습니다.

### 기술 선택 이유

1. **Spring Boot**
   빠른 개발 속도와 자동 설정으로 설정을 최소화할 수 있어 선택했습니다. 풍부한 생태계도 장점입니다.

2. **H2 Database**
   인프라 없이 개발할 수 있고 빠른 개발 및 테스트가 가능해서 선택했습니다. 파일 기반 모드로 데이터 영속성도 보장됩니다.

3. **Spring Data JPA**
   보일러플레이트 코드를 제거하고 타입 안전한 쿼리를 작성할 수 있어 선택했습니다. 자동 쿼리 생성도 편리합니다.

4. **Lombok**
   보일러플레이트 코드를 제거하고 코드 가독성을 높이기 위해 선택했습니다.

### 구현하면서 고민한 부분

1. **계약 상태 자동 계산**
   언제 상태를 업데이트할지 고민했는데, 조회 시마다 현재 날짜 기준으로 재계산하도록 구현했습니다.

2. **예외 처리 방식**
   Service에서 try-catch를 사용할지 고민했지만, 예외를 throw하고 전역 핸들러에서 처리하는 방식으로 구현했습니다. 이는 권장되는 패턴입니다.

3. **상수 관리**
   매직 넘버를 어떻게 관리할지 고민했는데, 상수 클래스로 중앙 관리하도록 구현했습니다.

---

## 📚 참고 자료

- [Spring Boot 공식 문서](https://spring.io/projects/spring-boot)
- [Spring Data JPA 공식 문서](https://spring.io/projects/spring-data-jpa)
- [H2 Database 공식 문서](https://www.h2database.com/html/main.html)
- [Lombok 공식 문서](https://projectlombok.org/)
- [Spring Doc OpenAPI 공식 문서](https://springdoc.org/)

---

## 📄 라이선스

이 프로젝트는 과제 제출용으로 작성되었습니다.

## 👤 작성자

과제 제출자
