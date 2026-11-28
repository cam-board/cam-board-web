# cam-board-web

cam-board 的網站：介紹、兩個 App 的下載、安裝說明、畫面去了哪裡的說明。純靜態網頁（沒有框架、沒有建置流程、不連任何後端），預計部署到 GitHub Pages。

cam-board 沒有伺服器也沒有登入，所以這個網站沒有管理後台，也沒有登入按鈕。

## 頁面

只有一個 `index.html`，上方三個頁籤在同一頁切換，網址會帶 `?tab=`，可以直接分享：

| 頁籤 | 網址 | 內容 |
|---|---|---|
| 介紹 | `index.html` | 這是什麼、兩個 App（鄉民看板、看板的鄉民）與下載按鈕、怎麼用 |
| 安裝說明 | `index.html?tab=install` | Android 的安裝步驟；Mac 第一次打開被系統擋下來時怎麼「強制打開」 |
| 你的畫面去了哪裡 | `index.html?tab=privacy` | 不經過伺服器、不收集資料；同一個網路上的人都看得到、沒有另外加密 |

## 出新版時

1. 把安裝檔上傳到各自 repo 的 GitHub Releases，標籤和檔名要照這個格式，下載按鈕的網址是照它組出來的：
   - 看板端：`beethoreven/cam-board-client`，標籤 `v1.0.0`，檔名 `cam-board-client-1.0.0.apk`
   - 鄉民端：`beethoreven/cam-board-host`，標籤 `v1.0.0`，檔名 `cam-board-host-1.0.0.zip`（把 `看板的鄉民.app` 壓成 zip）
2. 改 `js/config.js` 裡的版本號和檢查碼（SHA-256）。版本留空字串就不顯示那個下載按鈕。
3. 推上來之前先確認下載得到、檢查碼對得上。

這三步都由 meta repo 的 `tools/release.sh` 帶著做：`tools/release.sh build` 建置兩端、照上面的檔名放進 `dist/`、印出要貼進 `config.js` 的值；`tools/release.sh check` 實際下載網站上寫的版本並比對檢查碼。

## 在自己電腦上預覽

直接用瀏覽器打開 `index.html` 就可以，不需要伺服器。

## 圖示

`cam-board-client-icon.png`、`cam-board-host-icon.png`、`favicon.png`、`apple-touch-icon.png` 是從兩個 App 的圖示複製、縮小來的。圖示改了（meta repo 的 `tools/icons/make.py`）之後要重新複製一次。
