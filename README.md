# 中文

## cam-board-web — 網站

cam-board 對外的網站：介紹、兩個 app 的下載、安裝說明。網址是 <https://cam-board.github.io/cam-board-web/>。這份文件分成兩個獨立的部分，請依需求閱讀:

- **[專案報告](#專案報告)**：網站有哪些內容、為什麼做成純靜態。
- **[架設 SOP](#架設-sop)**：怎麼在自己電腦上預覽、怎麼部署到 GitHub Pages。

這兩部分刻意分開，不要交叉閱讀；報告是背景知識，SOP 是操作手冊。

---

## 專案報告

### 這是什麼

只有一個頁面（`index.html`），上方三個頁籤在同一頁切換，網址會帶 `?tab=`，可以直接分享某一頁：

| 頁籤 | 網址 | 內容 |
|---|---|---|
| 介紹 | `index.html` | 這是什麼、兩個 app 與下載按鈕、怎麼用 |
| 安裝說明 | `index.html?tab=install` | Android 的安裝步驟；Mac 第一次打開被系統擋下來時怎麼處理；怎麼核對檢查碼 |
| 你的畫面去了哪裡 | `index.html?tab=privacy` | 畫面傳到哪裡、哪些有加密、要注意什麼 |

### 系統架構

```
cam-board/                 ← meta-repo，本身不部署
├── cam-board-core/        ← 兩端共用的規則
├── cam-board-client/      ← 看板端（Android）
├── cam-board-host/        ← 鄉民端（macOS、Windows）
└── cam-board-web/         ← 本 repo：網站（GitHub Pages）
```

### 為什麼是純靜態網頁，沒有後台

cam-board 沒有伺服器也沒有登入，所以網站不需要後端，也沒有管理後台。沒有框架、沒有建置流程，`.html`、`.css`、`.js` 直接交給 GitHub Pages。頁面的內容安全政策只允許執行這個網站自己的 script，而且不連到任何其他主機。

### 為什麼下載按鈕下面有一串檢查碼

Mac 版沒有經過 Apple 的公證，系統沒辦法幫使用者確認下載到的檔案沒被換過。所以每個下載按鈕下面顯示那個檔案的 SHA-256，安裝說明裡教人怎麼核對。這是使用者唯一能自己驗證檔案的方法。

### 下載的檔案不放在這個 repo

安裝檔放在兩個 app 各自 repo 的 GitHub Releases，這裡只記版本號和檢查碼（`js/config.js`），下載連結是照固定的格式組出來的：

- 看板端：`beethoreven/cam-board-client`，標籤 `v<版本>`，檔名 `cam-board-client-<版本>.apk`
- 鄉民端：`beethoreven/cam-board-host`，標籤 `v<版本>`，檔名 `cam-board-host-<版本>.<格式>`。格式寫在 `js/config.js` 的 `hostFormat`：1.3.0 以前是 `zip`，1.4.0 起是 `dmg`；安裝說明會跟著它顯示對應的步驟。
- 鄉民端 Windows 版：同一個 repo，標籤 `v<版本>-windows`，檔名 `cam-board-host-<版本>-setup.exe`。它有自己的 Release，因為安裝檔要在 Windows 上建，而 Release 發布之後不能再加檔案。

版本留空字串時，那一個下載按鈕不會顯示，安裝說明裡它的步驟與核對檢查碼的指令也一起不顯示。

### 檔案結構

| 檔案 | 內容 |
|---|---|
| `index.html` | 整個網站的內容 |
| `css/style.css` | 樣式，跟著系統的深淺色 |
| `js/config.js` | 目前提供下載的版本、鄉民端安裝檔的格式、檢查碼 |
| `js/home.js` | 組出下載連結、切換頁籤 |
| `*.png` | 兩個 app 的圖示與網站圖示 |

### 已知限制

- 只有中文。
- 版本號和檢查碼要在出新版時手動更新。

---

# 架設 SOP / Setup Guide

## Part A. 在自己電腦上預覽

### 1. 拿到程式碼

```bash
git clone https://github.com/cam-board/cam-board-web.git
```

### 2. 打開頁面

不需要伺服器，也不需要安裝任何東西，直接用瀏覽器打開：

```bash
open cam-board-web/index.html
```

## Part B. 部署到 GitHub Pages

### 1. 開啟 Pages

到這個 repo 的 GitHub 頁面 → **Settings → Pages → Build and deployment**：

- Source：選 **Deploy from a branch**
- Branch：選 `main`，資料夾選 `/ (root)`
- 按 **Save**

repo 要是公開的，GitHub 免費方案才能用 Pages。

### 2. 確認

等一兩分鐘後打開 `https://<帳號或組織>.github.io/cam-board-web/`，看得到頁面就完成了。之後每次推送到 `main` 都會自動更新。

## Part C. 環境變數總覽

這個網站不使用任何環境變數。要調整的值只有 `js/config.js` 裡的版本號與檢查碼。

---

# English

## cam-board-web — website

cam-board's public website: an introduction, downloads for the two apps, and install instructions. It lives at <https://cam-board.github.io/cam-board-web/>. This document has two independent parts; read whichever you need:

- **[Project Report](#project-report)**: what the site contains and why it is purely static.
- **[Setup Guide](#setup-guide)**: how to preview it locally and deploy it to GitHub Pages.

The two parts are deliberately separate; do not read them interleaved. The report is background, the guide is an operating manual.

---

## Project Report

### What This Is

There is a single page (`index.html`) with three tabs that switch in place; the URL carries `?tab=`, so a tab can be shared directly:

| Tab | URL | Contents |
|---|---|---|
| 介紹 (Introduction) | `index.html` | What this is, the two apps with download buttons, how to use it |
| 安裝說明 (Install) | `index.html?tab=install` | Android install steps; what to do when macOS blocks the first launch; how to verify the checksum |
| 你的畫面去了哪裡 (Where your picture goes) | `index.html?tab=privacy` | Where the picture is sent, what is encrypted, what to watch out for |

### System Architecture

```
cam-board/                 ← meta-repo, not deployed itself
├── cam-board-core/        ← rules shared by both sides
├── cam-board-client/      ← board side (Android)
├── cam-board-host/        ← viewer side (macOS, Windows)
└── cam-board-web/         ← this repo: website (GitHub Pages)
```

### Why it is purely static, with no admin console

cam-board has no server and no sign-in, so the site needs no backend and no admin console. There is no framework and no build step; the `.html`, `.css` and `.js` files are served by GitHub Pages as they are. The page's content security policy allows only this site's own scripts and no connection to any other host.

### Why there is a checksum under each download button

The Mac app is not notarised by Apple, so the system cannot confirm for the user that the downloaded file was not replaced. Each download button therefore shows that file's SHA-256, and the install instructions explain how to compare it. It is the only way a user can verify the file themselves.

### The downloadable files are not in this repo

The installers are in the GitHub Releases of each app's own repo; this repo only records the version and checksum (`js/config.js`), and the download links are built from a fixed pattern:

- Board side: `beethoreven/cam-board-client`, tag `v<version>`, file `cam-board-client-<version>.apk`
- Viewer side: `beethoreven/cam-board-host`, tag `v<version>`, file `cam-board-host-<version>.<format>`. The format is `hostFormat` in `js/config.js`: `zip` up to 1.3.0, `dmg` from 1.4.0 on; the install instructions show the matching steps.
- Viewer side for Windows: the same repo, tag `v<version>-windows`, file `cam-board-host-<version>-setup.exe`. It has its own release because the installer has to be built on Windows, and a release cannot take more files once it is published.

When a version is an empty string, that download button is not shown, and neither are its install steps or the command for checking its checksum.

### File Structure

| File | Contents |
|---|---|
| `index.html` | All of the site's content |
| `css/style.css` | Styles; follows the system's light or dark mode |
| `js/config.js` | The versions currently offered, the viewer installer's format, and the checksums |
| `js/home.js` | Builds the download links and switches tabs |
| `*.png` | Icons of the two apps and the site icon |

### Known Limitations

- Chinese only.
- The version and checksum have to be updated by hand for each release.

---

# Setup Guide

## Part A. Preview locally

### 1. Get the code

```bash
git clone https://github.com/cam-board/cam-board-web.git
```

### 2. Open the page

No server and nothing to install; open it straight in a browser:

```bash
open cam-board-web/index.html
```

## Part B. Deploy to GitHub Pages

### 1. Turn on Pages

On this repo's GitHub page → **Settings → Pages → Build and deployment**:

- Source: choose **Deploy from a branch**
- Branch: choose `main`, folder `/ (root)`
- Press **Save**

The repo must be public for Pages to work on GitHub's free plan.

### 2. Confirm

After a minute or two, open `https://<account or organisation>.github.io/cam-board-web/`; if the page shows, it is done. Every later push to `main` updates it automatically.

## Part C. Environment variables

This site uses no environment variables. The only values to adjust are the versions and checksums in `js/config.js`.
