# ユーザー受け入れ確認ガイド（T1_FOUNDATION）

推奨実行順に留意してください: Common → Stories → Non-Functional。
まずCommon（`T1_FOUNDATION`）を完了してから次のタスクを実行してください。

以降はブラウザ確認手順：

1) ファイルを開く（Cursor からの開き方）
- エクスプローラで `../../dev/src/index.html` を右クリック → 「Open in Browser」 または Live Server で起動
- ブラウザが起動したら、開発者ツールを開く（Chrome: Option+Command+I）→ Console タブを選択

2) 表示確認（常駐ウィンドウ/半透明/角丸/ドロップシャドウ）
- 右上に200x80pxのウィンドウが表示される
- 半透明（85%）で背景が透けて見える
- 角丸（8px）とドロップシャドウが適用されている
- 「資料作成 15:30まで」のようなタスク表示がある
- 「完了」「延期」「相談」のクイックボタンがある

3) 操作確認（ドラッグ移動/クイックボタン/エラー無し）
- ウィンドウをドラッグで移動できる
- クイックボタンがクリックできる
- 他の要素のフォーカスを奪わない
- エラーが発生しない

4) 期待ログの確認
- `[init] TaskKiller resident window loaded` が出力される
- `[drag] start/move/end` がドラッグ時に出力される
- `[click] complete/postpone/consult` がボタンクリック時に出力される
- `[storage] save/load` がlocalStorage操作時に出力される

5) ACをYes/Noで判定
- ✅ 常駐ウィンドウ（200x80px）が右上に表示される
- ✅ 半透明（85%）、角丸、ドロップシャドウが適用される
- ✅ フォーカスを奪わず、ドラッグで移動可能
- ✅ localStorage基本機能が動作する

