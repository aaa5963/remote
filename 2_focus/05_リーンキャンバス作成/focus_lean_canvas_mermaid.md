---
doc_targets: [lean_canvas_visual, business_model_diagram]
importance: 4
program: AIPM_Hackathon
project: TaskKiller
date: 2025-09-13
---

# TaskKiller リーンキャンバス（視覚化）

## 📊 **Mermaid図表**

```mermaid
flowchart TB
    subgraph P["📝 Problem"]
        PR1["割り込み地獄<br/>（1日35回）"]
        PR2["見積もり困難<br/>（精度33%）"]
        PR3["安心感欠如<br/>（孤独感）"]
    end
    
    subgraph CS["👥 Customer Segments"]
        SEG["マリ型BizOps<br/>25-30歳<br/>スタートアップ"]
    end
    
    subgraph UVP["💎 Unique Value Proposition"]
        U["95%の割り込みを吸収<br/>本当に大切な5%にだけ集中"]
    end
    
    subgraph SOL["🛠️ Solution"]
        S1["割り込み耐性<br/>システム"]
        S2["見積もり支援<br/>システム"]
        S3["常時安心<br/>パートナー"]
    end
    
    subgraph CH["📢 Channels"]
        C1["口コミ・紹介"]
        C2["コンテンツ<br/>マーケティング"]
        C3["パートナー<br/>シップ"]
    end
    
    subgraph REV["💰 Revenue Streams"]
        R1["フリーミアム<br/>0円→500円→1000円"]
        R2["企業ライセンス<br/>年額10万円〜"]
    end
    
    subgraph COST["💸 Cost Structure"]
        CO1["開発コスト<br/>月額100万円"]
        CO2["運営コスト<br/>月額35万円"]
        CO3["マーケティング<br/>月額55万円"]
    end
    
    subgraph KM["📊 Key Metrics"]
        K1["割り込み削減率<br/>85%"]
        K2["見積もり精度<br/>75%"]
        K3["NPS +50以上"]
    end
    
    subgraph UA["🛡️ Unfair Advantage"]
        UA1["割り込み吸収<br/>アルゴリズム"]
        UA2["感情AI・<br/>安心感設計"]
        UA3["ドメイン特化<br/>知識"]
    end

    %% 関係性の定義
    PR1 & PR2 & PR3 --> U
    SEG --> U
    U --> S1 & S2 & S3
    S1 & S2 & S3 --> K1 & K2 & K3
    S1 & S2 & S3 --> C1 & C2 & C3
    C1 & C2 & C3 --> R1 & R2
    S1 & S2 & S3 --> CO1
    C1 & C2 & C3 --> CO3
    R1 & R2 --> CO2
    UA1 & UA2 & UA3 -.支える.-> S1 & S2 & S3

    %% スタイリング
    classDef problemBox fill:#ffebee,stroke:#f44336,stroke-width:2px
    classDef solutionBox fill:#e8f5e8,stroke:#4caf50,stroke-width:2px
    classDef uvpBox fill:#fff3e0,stroke:#ff9800,stroke-width:3px
    classDef revenueBox fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
    classDef advantageBox fill:#f3e5f5,stroke:#9c27b0,stroke-width:2px
    
    class P,PR1,PR2,PR3 problemBox
    class SOL,S1,S2,S3 solutionBox
    class UVP,U uvpBox
    class REV,R1,R2 revenueBox
    class UA,UA1,UA2,UA3 advantageBox
```

## 🔄 **ビジネスモデルの流れ**

```mermaid
sequenceDiagram
    participant User as 👤 マリ（ユーザー）
    participant TK as 🤖 TaskKiller
    participant Market as 🏪 市場
    participant Revenue as 💰 収益

    Note over User,Revenue: 価値創造・提供の流れ

    User->>TK: 1日35回の割り込みに悩む
    TK->>User: 95%の割り込みを自動吸収
    User->>TK: 見積もりが全然当たらない
    TK->>User: 見積もり精度を75%に向上
    User->>TK: 一人で抱え込んで辛い
    TK->>User: 24時間安心パートナーとして支援

    Note over User,TK: 価値実感・満足度向上

    User->>Market: 同僚に「TaskKiller最高！」と紹介
    Market->>TK: 口コミで新規ユーザー獲得
    TK->>Revenue: フリーミアム→有料転換
    Revenue->>TK: 継続的な機能改善・開発投資

    Note over TK,Revenue: 成長サイクル

    TK->>Market: より多くのユーザーに価値提供
    Market->>Revenue: 企業ライセンス需要の拡大
    Revenue->>TK: さらなる技術・UX投資
```

## 📈 **成長戦略の可視化**

```mermaid
graph TD
    A[Phase 1: MVP検証] --> B[Phase 2: 初期成長]
    B --> C[Phase 3: スケール]
    
    A --> A1[マリでα版テスト]
    A --> A2[価値仮説検証]
    A --> A3[初期ユーザー10名]
    
    B --> B1[β版リリース]
    B --> B2[口コミ拡散]
    B --> B3[ユーザー50名到達]
    
    C --> C1[企業ライセンス]
    C --> C2[API提供開始]
    C --> C3[1000名到達]
    
    style A fill:#ffcdd2
    style B fill:#c8e6c9
    style C fill:#bbdefb
```

## 🎯 **競合優位性マップ**

```mermaid
quadrantChart
    title TaskKiller vs 競合の位置づけ
    x-axis 機能の豊富さ --> 豊富
    y-axis 使いやすさ --> 簡単
    
    quadrant-1 理想ゾーン
    quadrant-2 機能過多
    quadrant-3 機能不足
    quadrant-4 シンプル特化
    
    TaskKiller: [0.8, 0.9]
    Notion: [0.9, 0.3]
    Todoist: [0.6, 0.7]
    Asana: [0.8, 0.5]
    Trello: [0.4, 0.8]
```

## 💡 **価値提案の構造**

```mermaid
mindmap
  root)TaskKiller価値提案(
    (割り込み吸収)
      95%自動処理
      瞬間文脈復帰
      集中時間確保
    (見積もり支援)
      隠れタスク発見
      過去実績学習
      リスク要因警告
    (安心感提供)
      24時間パートナー
      感情的サポート
      自己効力感回復
    (独自優位性)
      感情AI技術
      ドメイン特化
      ネットワーク効果
```

---

## 🚀 **リーンキャンバス活用方針**

### **検証優先順位**:
1. **Problem-Solution Fit**: マリの課題とTaskKillerの解決策がマッチするか
2. **Product-Market Fit**: より広いBizOps/マーケター層に刺さるか
3. **Business Model Fit**: 収益モデルが持続可能か

### **ピボット判断基準**:
- 割り込み削減効果が期待値を下回る場合
- 有料転換率が10%を下回る場合
- 競合が同様の機能を短期間でコピーした場合

### **成功指標**:
- 3ヶ月以内にNPS +30以上達成
- 6ヶ月以内に月次収益10万円達成
- 12ヶ月以内にブレイクイーブン達成
