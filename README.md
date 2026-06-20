# 経絡AI学習

鍼灸・経絡の国家試験対策向けに、経絡順番、経穴、属性、位置を「聞いて覚える」ための学習アプリです。

## できること

- 七経絡の順番を音声で反復
- 経穴名を5個ずつ読み上げ
- 経穴を末端側から中心側へ並べ替えて読み上げ
- 恥骨結合、臍、天突などの体幹寸法を読み上げ
- 五輸穴、原穴、絡穴、郄穴などの属性クイズ
- 人体図上で選んだ経穴を赤く表示
- 間違えた問題をブラウザ内に保存して苦手復習
- AI先生風の覚え方提案
- GitHub / Vercelにそのまま載せられる静的サイト構成

## 試験範囲として入っている経絡

- 手太陰肺経
- 手陽明大腸経
- 足陽明胃経
- 足太陰脾経
- 手少陰心経
- 手太陽小腸経
- 足太陽膀胱経

## ローカルで開く

一番簡単なのは `index.html` をブラウザで開く方法です。

ローカルサーバーで確認する場合:

```bash
npm run preview
```

表示先:

```text
http://localhost:4173
```

## GitHubに置く

```bash
git init
git add .
git commit -m "Create keiraku study app"
git branch -M main
git remote add origin https://github.com/YOUR_NAME/YOUR_REPO.git
git push -u origin main
```

## Vercelで公開する

1. Vercelで「Add New Project」を選ぶ
2. GitHubのこのリポジトリを選ぶ
3. Framework Presetは「Other」
4. Build Commandは空欄
5. Output Directoryも空欄
6. Deploy

## 教材データについて

初期版では学習しやすさを優先して、重要穴の位置・属性を中心に入れています。学校指定の教科書や配布資料と完全一致させたい場合は、`app.js` の `ATTRIBUTES` と `IMPORTANT_LOCATIONS` を教材に合わせて更新してください。

## 次に追加しやすい機能

- 教材CSVから経穴データを読み込む
- ユーザーごとのログイン
- 日別の復習通知
- 実際のAI APIを使った質問回答
- 画像ベースの詳細な人体図
- スマホのホーム画面に置けるPWA対応
