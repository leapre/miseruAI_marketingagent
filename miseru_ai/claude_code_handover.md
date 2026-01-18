# 「ミセルAI」開発引き継ぎドキュメント

## 1. はじめに

このドキュメントは、Webマーケティング支援AIエージェント「ミセルAI」の開発をClaude Codeへ引き継ぐためのものです。プロジェクトの概要、設計資料、およびUIプロトタイプについて記載します。

## 2. プロジェクト概要

- **プロダクト名**: ミセルAI (Miseru AI)
- **コンセプト**: 専門知識がなくても、チャットで相談するだけでHP制作や広告運用が完了する、Webマーケティング支援に特化した自律型AIエージェントSaaS。
- **ターゲットユーザー**: 日本の個人事業主および中小企業。
- **技術スタック**: React, TypeScript, Tailwind CSS, Node.js, Supabase (PostgreSQL), Google Gemini API

## 3. 成果物一覧

開発に必要な主要な成果物は以下の通りです。詳細は各ファイルをご参照ください。

1.  **製品要件定義書 (PRD)**: `prd.md`
2.  **データベース設計書**: `db_design_v2.md`
3.  **データベーススキーマ (SQL)**: `db_schema_v2.sql`
4.  **ER図**: `er_diagram_v2.png`
5.  **UIプロトタイプ**: `prototype/index.html`

## 4. セットアップと実行

### 4.1. UIプロトタイプのプレビュー

以下のコマンドで簡易的なWebサーバーを起動し、ブラウザでUIプロトタイプを確認できます。

```bash
cd /path/to/miseru_ai/prototype
python3 -m http.server 8080
```

その後、 `http://localhost:8080` にアクセスしてください。

### 4.2. データベース

`db_schema_v2.sql` を使用して、Supabase/PostgreSQL環境にテーブルを作成してください。

## 5. 添付ファイル詳細

### 5.1. 製品要件定義書 (prd.md)

```markdown
（PRDの内容をここに挿入）
```

### 5.2. データベース設計 (db_design_v2.md & db_schema_v2.sql)

**設計思想:**

```markdown
（データベース設計書の内容をここに挿入）
```

**SQLスキーマ:**

```sql
（データベーススキーマの内容をここに挿入）
```

### 5.3. UIプロトタイプ (prototype/index.html)

```html
（UIプロトタイプのHTMLをここに挿入）
```

---
**作成者**: Manus AI
**最終更新日**: 2026年1月18日
