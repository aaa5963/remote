```mermaid
flowchart TD
  subgraph PH1[PH1: 朝の準備・確認]
    A101[A101: メールチェック<br/>MTG確認]
    A101 --> PR1[PR1: 情報が散らばりすぎて<br/>優先度がつけられない]
  end
  
  subgraph PH2[PH2: 企画・実行作業]
    A201[A201: 資料作成<br/>アプローチ準備]
    A201 --> PR2[PR2: 企画と実行のバランスが取れず<br/>思いつきで動いてしまう]
  end
  
  subgraph PH3[PH3: MTG・記録作業]
    A301[A301: MTG参加<br/>議事録作成]
    A301 --> PR3[PR3: MTGで発生するタスクの<br/>集約と管理が面倒すぎる]
  end
  
  subgraph PH4[PH4: 整理・準備]
    A401[A401: タスク整理<br/>明日の準備]
    A401 --> PR4[PR4: タスク管理ツールを開くのも<br/>面倒で継続できない]
  end
  
  PH1 --> PH2
  PH2 --> PH3
  PH3 --> PH4
  PH4 --> PH1
  
  classDef phase fill:#f9d71c
  classDef action fill:#fff9c4
  classDef problem fill:#ff6b6b
  class PH1,PH2,PH3,PH4 phase
  class A101,A201,A301,A401 action
  class PR1,PR2,PR3,PR4 problem
```

