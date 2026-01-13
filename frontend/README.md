# Frontend - 광고 상품 구매 서비스

광고 상품을 선택하고 계약하여 광고를 시작할 수 있는 웹 애플리케이션의 프론트엔드입니다.

## 📋 프로젝트 개요

### 프로젝트 소개
- **프로젝트명**: 광고 상품 구매 서비스 Frontend
- **프로젝트 유형**: Full Stack 과제의 Frontend 부분
- **주요 기능**: 광고 상품 선택, 계약 생성, 계약 상세/목록 조회

### 주요 기능
1. **광고 상품 선택**: 상품 카드를 선택하여 계약 페이지로 이동
2. **광고 계약 생성**: 업체 선택, 계약 기간 설정, 계약 금액 입력
3. **계약 상세 조회**: 계약 정보 상세 표시 및 상태 확인
4. **계약 목록 조회**: 조건별 계약 목록 조회 및 필터링

---

## 🛠 기술 스택 및 실행 환경

### 언어 및 프레임워크
- **언어**: TypeScript 5.x
- **프레임워크**: Next.js 16.1.1 (App Router)
- **UI 라이브러리**: React 19.2.3

### 주요 라이브러리
- **스타일링**: Tailwind CSS 4.x
- **API 클라이언트**: Axios 1.13.2
- **폼 관리**: React Hook Form 7.69.0
- **검증**: Zod 4.3.0
- **날짜 처리**: date-fns 4.1.0
- **폼 검증 통합**: @hookform/resolvers 5.2.2

### 개발 도구
- **타입 체크**: TypeScript 5.x (strict 모드)
- **린터**: ESLint 9.x
- **패키지 관리**: npm

### 실행 환경
- **Node.js**: 18 이상 권장
- **브라우저**: 최신 Chrome, Firefox, Safari, Edge

---

## 📁 프로젝트 구조

```
frontend/
├── app/                          # Next.js App Router 페이지
│   ├── layout.tsx               # 루트 레이아웃 (네비게이션 포함)
│   ├── page.tsx                 # 홈 페이지
│   ├── products/                # 상품 선택 페이지
│   │   └── page.tsx
│   └── contracts/               # 계약 관련 페이지
│       ├── new/                 # 계약 생성 페이지
│       │   └── page.tsx
│       ├── [id]/                # 계약 상세 페이지 (동적 라우팅)
│       │   └── page.tsx
│       └── list/                # 계약 목록 조회 페이지
│           └── page.tsx
│
├── components/                   # React 컴포넌트
│   └── common/                  # 공통 UI 컴포넌트
│       ├── Button.tsx            # 버튼 컴포넌트
│       ├── Input.tsx             # 입력 필드 컴포넌트
│       ├── Label.tsx             # 레이블 컴포넌트
│       ├── FormField.tsx         # 폼 필드 래퍼 컴포넌트
│       ├── DateInput.tsx         # 날짜 입력 컴포넌트
│       ├── CompanyAutocomplete.tsx  # 업체 자동완성 컴포넌트
│       ├── StatusFilter.tsx      # 계약 상태 필터 컴포넌트
│       ├── ErrorMessage.tsx      # 에러 메시지 컴포넌트 (Alert)
│       └── Layout.tsx            # 레이아웃 컴포넌트
│
├── lib/                          # 유틸리티 및 서비스
│   ├── api.ts                   # Axios 인스턴스 및 인터셉터
│   ├── constants/               # 상수 정의
│   │   └── index.ts             # 애플리케이션 상수
│   ├── services/                # API 서비스 레이어
│   │   ├── productService.ts    # 상품 API 서비스
│   │   ├── companyService.ts    # 업체 API 서비스
│   │   └── contractService.ts   # 계약 API 서비스
│   ├── utils/                   # 유틸리티 함수
│   │   ├── errorHandler.ts      # 에러 처리 유틸리티
│   │   └── format.ts            # 포맷팅 유틸리티 (날짜, 금액)
│   ├── validation/              # 폼 검증
│   │   ├── schemas.ts           # Zod 검증 스키마
│   │   └── utils.ts             # 검증 유틸리티 함수
│   └── styles/                  # 스타일 유틸리티
│       ├── bootstrapStyles.ts   # Bootstrap 스타일 참고
│       └── formStyles.ts        # 폼 스타일
│
├── types/                        # TypeScript 타입 정의
│   └── index.ts                 # 공통 타입 정의
│
├── public/                       # 정적 파일
├── .env.example                  # 환경변수 템플릿
├── .env.local                    # 로컬 환경변수 (버전 관리 제외)
├── next.config.ts                # Next.js 설정
├── tsconfig.json                 # TypeScript 설정
├── tailwind.config.ts            # Tailwind CSS 설정
└── package.json                  # 의존성 및 스크립트
```

### 주요 디렉토리 설명

#### `app/`
Next.js App Router를 사용한 페이지 라우팅입니다.
- 각 폴더가 URL 경로가 됩니다
- `[id]`는 동적 라우팅을 의미합니다

#### `components/common/`
재사용 가능한 공통 UI 컴포넌트입니다.
- Bootstrap 스타일을 참고하여 일관된 디자인 제공
- Props 타입 정의로 타입 안정성 확보

#### `lib/services/`
API 통신을 추상화한 서비스 레이어입니다.
- 각 도메인별로 서비스 파일 분리
- Axios 인스턴스를 사용하여 일관된 API 호출

#### `lib/utils/`
공통 유틸리티 함수입니다.
- 에러 처리, 포맷팅 등 재사용 가능한 함수

#### `lib/validation/`
폼 검증 로직입니다.
- Zod 스키마로 타입 안전한 검증
- 한글 에러 메시지 제공

---

## 🚀 실행 방법

### 사전 요구사항
- Node.js 18 이상
- npm 또는 yarn

### 1. 환경변수 설정

#### 파일 생성

```bash
cd frontend
cp .env.example .env.local
```

#### 환경변수 수정

`.env.local` 파일을 열어 필요한 값들을 수정합니다:

```env
NEXT_PUBLIC_NODE_ENV=local
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

#### 사용 가능한 환경변수

| 변수명 | 설명 | 기본값 |
|--------|------|--------|
| `NEXT_PUBLIC_NODE_ENV` | 실행 환경 (local, develop, production) | `local` |
| `NEXT_PUBLIC_API_URL` | 백엔드 API 기본 URL | `http://localhost:8080/api` |

#### 주의사항

- Next.js는 `NEXT_PUBLIC_` 접두사가 붙은 환경변수만 클라이언트에서 접근 가능합니다.
- `.env.local` 파일은 `.gitignore`에 의해 버전 관리에서 제외됩니다.
- 환경변수 변경 후 개발 서버를 재시작해야 합니다.

### 2. 의존성 설치

```bash
npm install
```

### 3. 개발 서버 실행

```bash
npm run dev
```

개발 서버가 실행되면 브라우저에서 http://localhost:3000 접속합니다.

### 4. 빌드 및 프로덕션 실행

```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

### 5. 환경별 실행 (package.json 스크립트)

```bash
# 로컬 환경
npm run serve

# 개발 환경
npm run serve-development

# 운영 환경
npm run serve-production
```

---

## 🏗 설계 및 구현

프로젝트를 진행하면서 다음과 같이 설계하고 구현했습니다.

### 아키텍처 설계

#### 컴포넌트 구조
공통 컴포넌트를 `components/common/`에 분리하여 재사용성을 높였습니다. Atomic Design 원칙을 참고하여 모든 페이지에서 동일한 컴포넌트를 사용하도록 했고, TypeScript로 모든 컴포넌트 Props 타입을 정의했습니다.

#### 상태 관리
로컬 상태는 React Hooks (`useState`, `useEffect`)를 사용했고, 폼 상태는 React Hook Form으로 관리했습니다. 서버 상태는 API 호출 결과를 컴포넌트 상태로 관리했습니다.

#### API 통신 구조
```
Component → Service Layer → Axios Instance → Backend API
```

`lib/services/`에서 API 호출을 추상화하여 서비스 레이어로 분리했습니다. Axios 인터셉터에서 일관된 에러 처리를 하도록 했고, TypeScript로 요청/응답 타입을 정의했습니다.

#### 에러 처리
`lib/utils/errorHandler.ts`에 중앙화된 에러 핸들러를 구현했습니다. 사용자에게 친화적인 한글 에러 메시지를 제공하고, `ErrorMessage` 컴포넌트로 일관된 UI를 제공했습니다.

#### 폼 검증
React Hook Form과 Zod를 통합하여 클라이언트 사이드 검증을 구현했습니다. 백엔드 API에서도 추가 검증을 하도록 했고, 모든 검증 메시지를 한글로 작성했습니다.

### 주요 설계 결정

#### 1. Next.js App Router 선택
최신 Next.js 기능을 활용하고 파일 기반 라우팅의 명확성을 위해 App Router를 선택했습니다. 서버 컴포넌트 지원과 향상된 성능이 장점입니다.

#### 2. TypeScript Strict 모드
타입 안정성을 확보하고 런타임 에러를 방지하기 위해 strict 모드를 사용했습니다. 개발 시점에 에러를 발견할 수 있고 코드 자동완성이 향상됩니다.

#### 3. 공통 컴포넌트 분리
코드 재사용성과 일관된 UI/UX를 위해 공통 컴포넌트를 분리했습니다. 유지보수가 용이하고 개발 속도가 향상됩니다.

#### 4. 서비스 레이어 분리
API 호출 로직을 중앙화하고 테스트 용이성을 위해 서비스 레이어를 분리했습니다. API 변경 시 한 곳만 수정하면 되고 재사용성이 높아집니다.

---

## 📝 주요 기능 설명

### 1. 광고 상품 선택 페이지 (`/products`)

**기능:**
- 등록된 모든 광고 상품을 카드 형태로 표시
- 상품 카드 클릭 시 계약 생성 페이지로 이동 (`productId` 쿼리 파라미터 전달)

**구현 특징:**
- 반응형 그리드 레이아웃
- 로딩 상태 및 에러 처리
- 상품이 없을 때 안내 메시지 표시

### 2. 광고 계약 생성 페이지 (`/contracts/new`)

**기능:**
- 업체명 자동완성 (키워드 검색)
- 상품명 표시 (선택된 상품, 수정 불가)
- 계약 시작일/종료일 선택
- 계약 금액 입력
- 계약 기간 검증 (최소 28일)

**구현 특징:**
- React Hook Form으로 폼 상태 관리
- Zod로 클라이언트 사이드 검증
- 업체 자동완성에 debounce 및 AbortController 적용
- 날짜 입력에 최소/최대 날짜 제한
- 실시간 검증 피드백

**주요 컴포넌트:**
- `CompanyAutocomplete`: 업체명 자동완성 (debounce, 요청 취소)
- `DateInput`: 날짜 입력 (최소/최대 날짜 제한)
- `FormField`: 폼 필드 래퍼 (레이블, 입력, 에러 통합)

### 3. 계약 상세 조회 페이지 (`/contracts/[id]`)

**기능:**
- 계약 ID로 계약 상세 정보 조회
- 계약번호, 업체, 상품명, 계약 기간, 계약 금액, 계약 상태 표시
- 계약 금액 천단위 콤마 표시
- 뒤로가기 기능

**구현 특징:**
- 동적 라우팅 사용 (`[id]`)
- 로딩 상태 및 에러 처리
- 계약 정보 테이블 형태로 표시

### 4. 계약 목록 조회 페이지 (`/contracts/list`)

**기능:**
- 조회 조건: 업체명, 계약상태, 계약시작일/종료일
- 계약 상태 필터 (다중 선택, 전체 선택/해제)
- Pagination (페이지당 5건)
- 계약일 기준 정렬 (최신순)

**구현 특징:**
- 검색 조건 입력 및 조회 버튼
- 계약 상태 필터의 전체 선택/해제 로직
- Pagination UI (Previous/Next 버튼)
- 계약번호 클릭 시 상세 페이지로 이동

**주요 컴포넌트:**
- `StatusFilter`: 계약 상태 필터 (전체 선택/해제 로직)
- `CompanyAutocomplete`: 업체명 검색

---

## 🧪 테스트 방법

### 테스트 실행

```bash
npm test
```

### 테스트 커버리지 확인

```bash
npm run test:coverage
```

### 테스트 전략

- **단위 테스트**: 컴포넌트, 훅, 유틸리티 함수
- **통합 테스트**: 페이지 컴포넌트, API 통신
- **E2E 테스트**: (향후 구현 예정)

---

## 🔧 개발 가이드라인

### 코딩 컨벤션

#### TypeScript
- **타입 정의**: `interface` 사용 (type alias는 필요시)
- **타입 안정성**: strict 모드 사용
- **네이밍**: camelCase (변수, 함수), PascalCase (컴포넌트)

#### React 컴포넌트
- **함수형 컴포넌트**: 함수형 컴포넌트와 Hooks 사용
- **Props 타입**: 모든 Props에 타입 정의
- **컴포넌트 분리**: 단일 책임 원칙 준수

#### 스타일링
- **Tailwind CSS**: 유틸리티 클래스 사용
- **공통 스타일**: `lib/styles/`에서 중앙 관리
- **반응형**: 모바일 우선 설계

### 컴포넌트 작성 가이드

#### 공통 컴포넌트 작성 시
1. Props 타입 명확히 정의
2. 재사용 가능하도록 설계
3. 에러 상태, disabled 상태 등 고려
4. 접근성 고려 (aria-label 등)

#### 예시:
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}
```

### API 연동 가이드

#### 서비스 레이어 사용
```typescript
import { contractService } from '@/lib/services/contractService';

// 계약 생성
const contract = await contractService.createContract({
  companyId: 1,
  productId: 1,
  startDate: '2025-01-13',
  endDate: '2025-02-10',
  amount: 50000,
});
```

#### 에러 처리
```typescript
try {
  const data = await contractService.getContract(id);
} catch (error) {
  const apiError = error as ApiError;
  const errorMessage = getUserFriendlyMessage(apiError);
  setError(errorMessage);
}
```

### 스타일링 가이드

#### Tailwind CSS 사용
- 유틸리티 클래스 우선 사용
- 공통 스타일은 `lib/styles/`에서 관리
- Bootstrap 스타일 참고하여 일관성 유지

---

## 📦 사용한 오픈 소스

### 핵심 프레임워크
- **Next.js** (16.1.1) - MIT License
  - React 기반 풀스택 프레임워크
- **React** (19.2.3) - MIT License
  - UI 라이브러리
- **TypeScript** (5.x) - Apache-2.0 License
  - 타입 안전성을 위한 언어

### 주요 라이브러리
- **Tailwind CSS** (4.x) - MIT License
  - 유틸리티 우선 CSS 프레임워크
- **Axios** (1.13.2) - MIT License
  - HTTP 클라이언트
- **React Hook Form** (7.69.0) - MIT License
  - 폼 상태 관리 라이브러리
- **Zod** (4.3.0) - MIT License
  - TypeScript 우선 스키마 검증 라이브러리
- **date-fns** (4.1.0) - MIT License
  - 날짜 유틸리티 라이브러리
- **@hookform/resolvers** (5.2.2) - MIT License
  - React Hook Form과 Zod 통합

### 개발 도구
- **ESLint** (9.x) - MIT License
  - 코드 린터
- **@types/node**, **@types/react**, **@types/react-dom** - MIT License
  - TypeScript 타입 정의

---

## ⚠️ 제약 사항 및 향후 개선 방향

### 구현한 내용

1. **공통 컴포넌트 시스템**
   재사용 가능한 UI 컴포넌트(Button, Input, FormField 등)를 만들어 일관된 디자인 시스템을 구축했습니다. Bootstrap 스타일을 참고하여 사용자 친화적인 UI를 구현했습니다.

2. **에러 처리**
   `lib/utils/errorHandler.ts`에 중앙화된 에러 핸들러를 구현했습니다. 사용자에게 친화적인 한글 에러 메시지를 제공하고, 네트워크 에러, 타임아웃 등 다양한 에러 상황을 처리하도록 했습니다.

3. **폼 검증**
   React Hook Form과 Zod를 통합하여 클라이언트 사이드 검증을 구현했습니다. 모든 검증 메시지를 한글로 작성했습니다.

4. **API 요청 최적화**
   업체 자동완성에 debounce를 300ms로 적용했고, AbortController로 불필요한 요청을 취소하도록 했습니다. 최소 검색 키워드 길이를 2글자로 제한했습니다.

5. **타입 안정성**
   TypeScript strict 모드를 사용했고, 모든 API 요청/응답 타입과 컴포넌트 Props 타입을 정의했습니다.

6. **상수 관리**
   매직 넘버와 문자열을 `lib/constants/` 파일로 분리하여 유지보수성을 높였습니다.

### 제약 사항

1. **인프라 없이 개발**
   - 외부 DB, Redis 등 사용하지 않음
   - 백엔드 API에 의존

2. **인증/인가 미구현**
   - 요구사항에 없어 구현하지 않음
   - JWT 토큰 관리 등 미구현

3. **실시간 기능 미구현**
   - WebSocket 등 실시간 통신 미구현
   - 서버 사이드 이벤트 미구현

### 더 많은 시간이 있다면 개선하고 싶은 부분

1. **인증/인가 시스템**
   - JWT 기반 인증 구현
   - 사용자 세션 관리
   - 권한 기반 접근 제어

2. **성능 최적화**
   - React Query 또는 SWR로 서버 상태 관리
   - 이미지 최적화 (Next.js Image 컴포넌트 활용)
   - 코드 스플리팅 및 동적 임포트

3. **테스트 커버리지 향상**
   - 컴포넌트 단위 테스트 작성
   - 통합 테스트 작성
   - E2E 테스트 구현 (Playwright 또는 Cypress 사용)

4. **UI/UX 개선**
   - 로딩 스켈레톤 UI
   - 더 나은 에러 피드백
   - 애니메이션 및 트랜지션 추가

5. **접근성 개선**
   - ARIA 속성 추가
   - 키보드 네비게이션 개선
   - 스크린 리더 지원

6. **다국어 지원**
   - i18n 구현 (next-intl 등)
   - 영어/한국어 지원

7. **모니터링 및 로깅**
   - 에러 추적 시스템 연동 (Sentry 등)
   - 사용자 행동 분석

---

## 🔍 구현하면서 고려한 사항

### 요구사항 해석

1. **상품 선택 플로우**
   상품 선택 페이지에서 상품을 선택하면 계약 페이지로 이동하도록 했습니다. 계약 페이지에서는 상품은 표시만 하고 수정할 수 없도록 했는데, 이는 사용자 경험을 고려한 설계입니다.

2. **계약 상태 필터**
   아무것도 선택하지 않으면 0건이 조회되도록 했고, 전체 선택 시 모든 상태가 선택되도록 구현했습니다. 명확한 필터링 동작을 위해 이렇게 설계했습니다.

3. **에러 메시지 언어**
   모든 에러 메시지를 한글로 통일했습니다. 사용자 친화성을 위해 이렇게 결정했습니다.

### 기술 선택 이유

1. **TypeScript**
   타입 안정성을 확보하고 개발 생산성을 높이기 위해 선택했습니다.

2. **React Hook Form + Zod**
   타입 안전한 폼 검증을 위해 선택했고, 제어되지 않는 컴포넌트로 성능도 최적화했습니다.

3. **Tailwind CSS**
   빠른 개발 속도와 일관된 디자인 시스템을 위해 선택했습니다.

---

## 📚 참고 자료

- [Next.js 공식 문서](https://nextjs.org/docs)
- [React 공식 문서](https://react.dev)
- [TypeScript 공식 문서](https://www.typescriptlang.org/docs)
- [Tailwind CSS 공식 문서](https://tailwindcss.com/docs)
- [React Hook Form 공식 문서](https://react-hook-form.com)
- [Zod 공식 문서](https://zod.dev)

---

## 📄 라이선스

이 프로젝트는 과제 제출용으로 작성되었습니다.

## 👤 작성자

과제 제출자
