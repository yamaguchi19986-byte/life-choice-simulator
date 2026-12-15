# 人生・未定義 — 人生選擇模擬器

一款簡約高級風格的單人互動式人生模擬網頁遊戲。玩家從 18 歲開始，在不同人生階段做出選擇，累積四項人生數值，最後獲得專屬結局。

## 遊戲特色

- 8 個人生階段：18、20、22、25、28、32、38、45 歲
- 每個階段提供 4 個不同選項
- 四項狀態數值：事業成就、人際關係、財務資源、內心幸福
- 選擇會影響數值與最終人生結局
- 支援桌面、平板與手機的響應式版面
- 可切換簡單音效、重新開始、複製結局
- 無需安裝套件、無需後端或資料庫

## 本機執行

1. 下載或複製整個專案。
2. 開啟 `index.html`，即可使用瀏覽器遊玩。
3. 建議使用最新版 Chrome、Edge、Safari 或 Firefox。

## 發布到 GitHub Pages

1. 登入 GitHub，建立新的 Repository，例如 `life-choice-simulator`。
2. 將 `index.html`、`style.css`、`game.js`、`README.md` 上傳到 Repository 根目錄。
3. 進入 Repository 的 **Settings → Pages**。
4. 在 **Build and deployment** 中，選擇 **Deploy from a branch**。
5. Branch 選 `main`，資料夾選 `/ (root)`，按下 **Save**。
6. 等待 GitHub Pages 部署完成，頁面會顯示公開網址。

## 專案結構

```text
life-choice-simulator/
├── index.html   # 遊戲頁面結構
├── style.css    # 視覺設計與手機版排版
├── game.js      # 遊戲劇情、選項、數值與結局邏輯
└── README.md    # 專案說明與部署教學
```

## 技術

- HTML5
- CSS3（Responsive Design）
- Vanilla JavaScript
- GitHub Pages

## 自訂內容

- 修改 `game.js` 中的 `chapters` 陣列，可新增或調整人生事件與選項。
- 修改 `style.css` 的 `:root` 色彩變數，可調整整體配色。
- 遊戲不會要求玩家註冊或登入，所有遊戲狀態只在目前頁面記憶體中運作。

---

Made with care. Your story, your choice, your life.
