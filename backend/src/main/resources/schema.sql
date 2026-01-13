-- 광고 상품 테이블
CREATE TABLE IF NOT EXISTS product (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 업체 테이블
CREATE TABLE IF NOT EXISTS company (
    id BIGINT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 광고 계약 테이블
CREATE TABLE IF NOT EXISTS contract (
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

-- 인덱스 생성
CREATE INDEX IF NOT EXISTS idx_contract_company ON contract(company_id);
CREATE INDEX IF NOT EXISTS idx_contract_product ON contract(product_id);
CREATE INDEX IF NOT EXISTS idx_contract_dates ON contract(start_date, end_date);
CREATE INDEX IF NOT EXISTS idx_contract_status ON contract(status);
CREATE INDEX IF NOT EXISTS idx_company_name ON company(name);

