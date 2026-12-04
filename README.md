# NIVEL Arena 計數器（單人直向版）

手機網頁版的 NIVEL Arena 計數器，用 GitHub Pages 開網址就能用。

## 功能
- 受到的傷害（滿 10 點判定敗北，附 10 格進度條）
- Leader 等級（起始 0）；總容量＝Leader 等級＋基礎容量 2＋傷害，自動計算並顯示公式
- 可用容量：本回合剩餘的容量，自己按 +/− 扣除；傷害或 Leader 增減時同步增減
- 3 個角色格子（依場地布局放在最上方），點一下切換本回合是否已用部署權
- 下一回合：回合數 +1、Leader 等級 +1、可用容量補滿、格子恢復可部署
- 一鍵重置（按錯可以用「復原」救回）、自動存檔
- 對局紀錄：每次操作都會記下，按右上「紀錄」查看（新的在上）
- 擲硬幣／擲骰子：決定先後攻，結果也會寫進紀錄
- 離線可用：打開過一次後，沒網路也能使用（sw.js）
- 直向版面；加入主畫面後鎖定直向，對局中螢幕不熄滅

## 修改規則
打開 `index.html`，改 `CONFIG` 裡的數值：`startLeader`（Leader 起始等級）、`baseCapacity`（基礎容量）、`leaderPerTurn`（每回合 Leader 加多少）、`slotCount`（格子數）、`maxDamage`（幾點傷害輸）。

## 發布
repo 的 Settings → Pages → Deploy from a branch → `main` / `(root)`。
