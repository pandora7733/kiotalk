-- 1. 메뉴 테이블 (가장 먼저 생성)
CREATE TABLE IF NOT EXISTS menu (
    menu_id INTEGER PRIMARY KEY AUTOINCREMENT,
    menu_name TEXT NOT NULL,
    description TEXT NOT NULL,
    price REAL NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('meal', 'snack', 'drink')),
    image TEXT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT (DATETIME('now', 'localtime')),
    updated_at DATETIME NOT NULL DEFAULT (DATETIME('now', 'localtime'))
);

-- 2. 주문 테이블
CREATE TABLE IF NOT EXISTS orders (
    order_id INTEGER PRIMARY KEY AUTOINCREMENT,
    total_price REAL NOT NULL,
    order_status TEXT NOT NULL CHECK (
        order_status IN ('pending', 'paid', 'preparing', 'completed', 'canceled', 'refunded')
    ),
    created_at DATETIME NOT NULL DEFAULT (DATETIME('now', 'localtime')),
    updated_at DATETIME NOT NULL DEFAULT (DATETIME('now', 'localtime')) -- 쉼표 제거됨
);

-- 3. 주문 상세 테이블
CREATE TABLE IF NOT EXISTS orderItems (
    item_id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    menu_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    CONSTRAINT fk_orderItems_order FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    CONSTRAINT fk_orderItems_menu FOREIGN KEY (menu_id) REFERENCES menu(menu_id)
);

-- 4. 결제 테이블
CREATE TABLE IF NOT EXISTS payments (
    payment_id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    amount REAL NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('pending', 'failed', 'success')),
    created_at DATETIME NOT NULL DEFAULT (DATETIME('now', 'localtime')),
    CONSTRAINT fk_payments_order FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE
);

-- 5. API 키 관리
CREATE TABLE IF NOT EXISTS apikeys (
    api_id INTEGER PRIMARY KEY AUTOINCREMENT,
    api_name TEXT NOT NULL,          -- API 식별을 위한 이름 (예: 'Kiosk_Main', 'Mobile_App')
    api_owner TEXT NOT NULL,         -- API 소유자/담당자 이름 (예: 'Park Sihoo')
    api_key TEXT NOT NULL UNIQUE,    -- 실제 API 키 (중복 방지를 위해 UNIQUE 추가 권장)
    password TEXT NOT NULL,          -- 인증을 위한 비밀번호
    created_at DATETIME NOT NULL DEFAULT (DATETIME('now', 'localtime')) -- 생성일 추가
);