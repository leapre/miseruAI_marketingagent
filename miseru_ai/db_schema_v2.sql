-- Supabase/PostgreSQL 向けデータベーススキーマ
-- ミセルAI (Miseru AI)

-- 料金プラン (Free, Pro, Enterprise)
CREATE TABLE Plans (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE, -- 'Free', 'Pro', 'Enterprise'
    token_limit BIGINT NOT NULL, -- 月間のトークン上限
    price INT NOT NULL, -- 月額料金
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- ユーザー情報
CREATE TABLE Users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    plan_id INT REFERENCES Plans(id),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- チャットセッション
CREATE TABLE ChatSessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES Users(id),
    agent_type VARCHAR(255) NOT NULL, -- 'Web Builder', 'Search Analyst', 'Map Analyst', 'Social Manager', 'Ads Planner'
    created_at TIMESTAMPTZ DEFAULT now()
);

-- トークン使用ログ
CREATE TABLE TokenUsageLogs (
    id BIGSERIAL PRIMARY KEY,
    session_id UUID REFERENCES ChatSessions(id),
    user_id UUID REFERENCES Users(id),
    input_tokens INT NOT NULL,
    output_tokens INT NOT NULL,
    total_tokens INT NOT NULL,
    model_name VARCHAR(255), -- 使用したモデル名 (e.g., 'gpt-4.1-mini')
    cost DECIMAL(10, 6), -- このリクエストにかかったコスト
    created_at TIMESTAMPTZ DEFAULT now()
);

-- MEO対策用ビジネスプロフィール
CREATE TABLE BusinessProfiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES Users(id) NOT NULL,
    business_name VARCHAR(255) NOT NULL,
    address TEXT,
    category VARCHAR(255),
    gmb_url VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- サンプルデータの挿入 (任意)
INSERT INTO Plans (name, token_limit, price) VALUES
('Free', 10000, 0),
('Pro', 1000000, 9800),
('Enterprise', -1, 50000); -- -1は無制限を示す
