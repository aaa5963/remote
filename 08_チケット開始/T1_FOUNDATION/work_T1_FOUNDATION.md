# 作業メモ T1_FOUNDATION

## 目的
基盤環境 + 常駐ウィンドウ基本構造

## 受け入れ基準（AC）
- index.htmlで常駐ウィンドウ（200x80px）が右上に表示される
- 半透明（85%）、角丸、ドロップシャドウが適用される
- フォーカスを奪わず、ドラッグで移動可能
- localStorage基本機能が動作する

## 実装方針（HTML/CSS/JS, localStorage）
- **HTML**: 常駐ウィンドウの基本DOM構造、タスク表示エリア、クイックボタン
- **CSS**: 半透明、角丸、ドロップシャドウ、ドラッグ可能な見た目
- **JS**: ドラッグ移動、localStorage基本操作、状態管理クラス

## インストルメンテーション（Console出力）
- スニペット: `./instrumentation_snippets.md` を参照して貼り付け
- 最低限の観測ログ:
  - `[init] TaskKiller resident window loaded`
  - `[drag] start/move/end`
  - `[click] complete/postpone/consult`
  - `[storage] save/load`
  - `[error] exception ...`（例外時のみ）

## 参照（設計）
- **トータル開発仕様書**: `../../07_開発タスク分解/total_development_spec.md`（必読・全体コンテキスト）
- 設計バンドル: `./work_T1_FOUNDATION__design.md`
- Story/Screen対応: `../../05_UIワイヤーフレーム/screen_map.yaml`
- スクリーンフロー: `../../05_UIワイヤーフレーム/screen_flow.yaml` / `screen_flow_mermaid.md`

## タスク分解（小さく）
- [ ] dev/src/index.html に常駐ウィンドウのDOM構造を追加
- [ ] dev/src/styles.css に半透明・角丸・ドロップシャドウスタイルを追加
- [ ] dev/src/app.js にResidentWindowクラスとドラッグ機能を追加
- [ ] localStorage基本操作（save/load）を実装
- [ ] 観測ログを追加（上記スニペット）
- [ ] 動作確認（手動）

## 動作確認観点（最低限）
- 常駐ウィンドウが右上に表示される
- 半透明で角丸、ドロップシャドウが適用されている
- ドラッグで移動できる
- クイックボタンがクリックできる
- Consoleにエラーが出ていない

## 実装先
- **メインディレクトリ**: `../../dev/src/`
- **動作確認**: `../../dev/src/index.html` をブラウザで開く

---

## ユーザー受け入れ確認ガイド（ブラウザ手順）
以下を順にご確認ください（Chrome推奨）。

1) ファイルを開く（Cursor からの開き方）
- エクスプローラで `../../dev/src/index.html` を右クリック → 「Open in Browser」 または Live Server で起動
- ブラウザが起動したら、開発者ツールを開く（Chrome: Option+Command+I）→ Console タブを選択

2) 表示確認（常駐ウィンドウ/半透明/角丸/ドロップシャドウ）
3) 操作確認（ドラッグ移動/クイックボタン/エラー無し）
4) 期待ログの確認
- `[init] TaskKiller resident window loaded` が出力される
- `[drag] start/move/end` がドラッグ時に出力される
- `[click] complete/postpone/consult` がボタンクリック時に出力される
- `[storage] save/load` がlocalStorage操作時に出力される
5) ACをYes/Noで判定

