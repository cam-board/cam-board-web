// 目前提供下載的版本，以及每個安裝檔的檢查碼（SHA-256）。
// 這幾個值由 meta repo 的 tools/release.sh build 印出來，照貼就好；改完先跑
// tools/release.sh check，確認下載得到、檢查碼對得上，再推上來。
//   看板端：https://github.com/beethoreven/cam-board-client/releases  標籤 v<版本>，檔名 cam-board-client-<版本>.apk
//   鄉民端：https://github.com/beethoreven/cam-board-host/releases    標籤 v<版本>，檔名 cam-board-host-<版本>.<hostFormat>
// hostFormat 是鄉民端安裝檔的格式：1.3.0 以前是 "zip"，1.4.0 起是 "dmg"。安裝說明會跟著它換。
//   鄉民端 Windows 版：同一個 repo，標籤 v<版本>-windows，檔名 cam-board-host-<版本>-setup.exe。
//   它的值由 tools/release-windows.sh build 印出來（要在 Windows 上跑）。
// 版本留空字串就不顯示那一個下載按鈕。
window.CAM_BOARD_CONFIG = {
  clientVersion: "1.6.0",
  clientSha256: "53695abf6df919858cebfa347aab4f3c688e21107897359bf34264c4094c9994",
  hostVersion: "1.6.0",
  hostFormat: "dmg",
  hostSha256: "c0e5b9b7c9b75565633469c3c3324ffad90161a2a6776beb99df80c5a6148bc1",
  hostWindowsVersion: "1.6.1",
  hostWindowsSha256: "8e12cb0df5b8db106b34ba3590c2c23627695e86b658112d0f1556aa0c08a569",
};
