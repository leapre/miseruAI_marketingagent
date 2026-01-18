# データベース設計書：ミセルAI

## 1. 概要

本ドキュメントは、ミセルAIのデータベーススキーマを定義します。データベースはSupabase（PostgreSQL）を想定しており、ユーザー管理、チャットセッション管理、およびトークン使用量の追跡を実現します。

## 2. ER図

以下のER図は、テーブル間のリレーションシップを視覚的に表現しています。

![ER図](./er_diagram_v2.png)

## 3. テーブル定義

### 3.1. Plans（料金プラン）

料金プランを管理するテーブルです。Free、Pro、Enterpriseの3つのプランを想定しています。

| カラム名 | データ型 | 制約 | 説明 |
| :--- | :--- | :--- | :--- |
| id | SERIAL | PRIMARY KEY | プランID（自動採番） |
| name | VARCHAR(255) | NOT NULL, UNIQUE | プラン名（Free, Pro, Enterprise） |
| token_limit | BIGINT | NOT NULL | 月間トークン上限（-1は無制限） |
| price | INT | NOT NULL | 月額料金（円） |
| created_at | TIMESTAMPTZ | DEFAULT now() | 作成日時 |
| updated_at | TIMESTAMPTZ | DEFAULT now() | 更新日時 |

### 3.2. Users（ユーザー）

ユーザー情報を管理するテーブルです。

| カラム名 | データ型 | 制約 | 説明 |
| :--- | :--- | :--- | :--- |
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | ユーザーID |
| email | VARCHAR(255) | NOT NULL, UNIQUE | メールアドレス |
| password_hash | VARCHAR(255) | NOT NULL | パスワードハッシュ |
| plan_id | INT | REFERENCES Plans(id) | 契約プランID |
| created_at | TIMESTAMPTZ | DEFAULT now() | 作成日時 |
| updated_at | TIMESTAMPTZ | DEFAULT now() | 更新日時 |

### 3.3. ChatSessions（チャットセッション）

ユーザーとAIエージェント間のチャットセッションを管理するテーブルです。

| カラム名 | データ型 | 制約 | 説明 |
| :--- | :--- | :--- | :--- |
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | セッションID |
| user_id | UUID | REFERENCES Users(id) | ユーザーID |
| agent_type | VARCHAR(255) | NOT NULL | エージェント種別（Web Builder, Search Analyst, Map Analyst, Social Manager, Ads Planner） |
| created_at | TIMESTAMPTZ | DEFAULT now() | 作成日時 |

### 3.4. TokenUsageLogs（トークン使用ログ）

LLM APIの使用量を記録するテーブルです。コスト管理とプラン制限の実装に使用されます。

| カラム名 | データ型 | 制約 | 説明 |
| :--- | :--- | :--- | :--- |
| id | BIGSERIAL | PRIMARY KEY | ログID（自動採番） |
| session_id | UUID | REFERENCES ChatSessions(id) | セッションID |
| user_id | UUID | REFERENCES Users(id) | ユーザーID |
| input_tokens | INT | NOT NULL | 入力トークン数 |
| output_tokens | INT | NOT NULL | 出力トークン数 |
| total_tokens | INT | NOT NULL | 合計トークン数 |
| model_name | VARCHAR(255) | | 使用モデル名 |
| cost | DECIMAL(10, 6) | | リクエストコスト |
| created_at | TIMESTAMPTZ | DEFAULT now() | 作成日時 |

### 3.5. BusinessProfiles（ビジネスプロフィール）

MEO対策エージェントが使用するユーザーの店舗・ビジネス情報を管理するテーブルです。

| カラム名 | データ型 | 制約 | 説明 |
| :--- | :--- | :--- | :--- |
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | プロフィールID |
| user_id | UUID | REFERENCES Users(id), NOT NULL | ユーザーID |
| business_name | VARCHAR(255) | NOT NULL | 店舗・ビジネス名 |
| address | TEXT | | 住所 |
| category | VARCHAR(255) | | 業種 |
| gmb_url | VARCHAR(255) | | GoogleビジネスプロフィールURL |
| created_at | TIMESTAMPTZ | DEFAULT now() | 作成日時 |
| updated_at | TIMESTAMPTZ | DEFAULT now() | 更新日時 |

## 4. リレーションシップ

テーブル間のリレーションシップは以下の通りです。

| 親テーブル | 子テーブル | 関係 | 説明 |
| :--- | :--- | :--- | :--- |
| Plans | Users | 1:N | 1つのプランに複数のユーザーが紐付く |
| Users | ChatSessions | 1:N | 1人のユーザーが複数のセッションを持つ |
| Users | TokenUsageLogs | 1:N | 1人のユーザーが複数の使用ログを持つ |
| Users | BusinessProfiles | 1:N | 1人のユーザーが複数のビジネスプロフィールを持つ |
| ChatSessions | TokenUsageLogs | 1:N | 1つのセッションに複数の使用ログが紐付く |

## 5. 初期データ

```sql
INSERT INTO Plans (name, token_limit, price) VALUES
("Free", 10000, 0),
("Pro", 1000000, 9800),
("Enterprise", -1, 50000);
```

---

**文書バージョン**: 1.2
**作成日**: 2026年1月18日
**作成者**: Manus AI
