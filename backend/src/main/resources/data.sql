-- 광고 상품 초기 데이터 (중복 방지)
INSERT INTO product (name, description)
SELECT '노출 보장화 광고', '고객이 활발하게 탐색하는 지면에 최적화되어 숙소가 유동적으로 노출됩니다.'
WHERE NOT EXISTS (SELECT 1 FROM product WHERE name = '노출 보장화 광고');

-- 업체 초기 데이터 (중복 방지)
MERGE INTO company (id, name, type) KEY(id) VALUES
(10001, '놀유니버스 그랜드 호텔', '호텔'),
(10002, '놀유니버스 시티 호텔 강남', '호텔'),
(10003, '놀유니버스 오션뷰 호텔', '호텔'),
(10004, '포레스트 강남 펜션', '펜션'),
(10005, '포레스트 서초 펜션', '펜션'),
(10006, '포레스트 구로 펜션', '펜션');

