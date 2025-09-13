# 設計バンドル T1_FOUNDATION

## 関連ストーリー/スクリーン
- Story: ST1（快感入力型 無意識整理）, ST2（儀式的快感型 1日開始）
- Screens: SC1（常駐ミニウィンドウ）

## スクリーン設計（YAML 抜粋）
### SC1: 常駐ミニウィンドウ
```yaml
screen: SC1
title: "常駐ミニウィンドウ"
type: "resident"
size: "200x80px"
position: "top-right"
links_stories: [ST1, ST2]
features:
  - "半透明表示"
  - "フォーカス奪わない"
  - "ドラッグ移動可能"
  - "最小化可能"
```

## AAワイヤー
### SC1: 常駐ミニウィンドウ
```
+--------------------------------+
| 🎯 資料作成 15:30まで          |
| ●●○ [完了] [延期] [相談]       |
+--------------------------------+
```

## Draw.io
- 図面: `../../05_UIワイヤーフレーム/drawio/SC1.drawio`（存在する場合）
- 出力先（任意）: `drawio/exports/SC1.png`

## 反映メモ
- コンポーネントIDとDOMの紐付け
- アクセシビリティ（focus順/ARIA）の確認
- スクリーンフロー整合性（`../../05_UIワイヤーフレーム/screen_flow.yaml`）

