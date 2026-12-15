# 人生・未定義 V2.0

單人互動式人生模擬器，簡約高級風格。

## V2.0 新功能
- 角色姓名、角色設定與人生起點
- 十個人生階段：18、20、22、25、30、35、45、55、65、80 歲
- 戀愛、穩定交往、結婚與育兒標記
- 隨機人生事件
- 多重人生結局
- 本機存檔與讀檔
- 音效開關、結局複製
- 手機、平板、桌機響應式介面

## 更新 GitHub Pages
1. 解壓縮 ZIP。
2. 開啟 GitHub 的 `life-choice-simulator` Repository。
3. 點 `Add file` → `Upload files`。
4. 將這四個檔案直接拖入上傳區：`index.html`、`style.css`、`game.js`、`README.md`。
5. 確認同名檔案要更新，按 `Commit changes`。
6. 等待 Actions 的 `pages build and deployment` 出現綠色勾勾。
7. 重新整理原本的 GitHub Pages 網址。若仍看到舊版，請按 Ctrl+F5 強制重新整理。

## 專案結構
- `index.html`：遊戲頁面與角色設定
- `style.css`：視覺樣式與響應式排版
- `game.js`：劇情、選項、隨機事件、數值、結局、存檔
- `README.md`：專案說明

## 存檔注意事項
存檔使用瀏覽器 localStorage，只保存在目前瀏覽器與裝置中，不會同步到其他裝置或伺服器。清除網站資料或更換瀏覽器可能會使存檔消失。
