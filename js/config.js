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
  clientVersion: "1.5.0",
  clientSha256: "7c0920f01294b6dd1ffd01e8df4c47619c28e8dae5df279baad6aa9fcab6d82b",
  hostVersion: "1.5.0",
  hostFormat: "dmg",
  hostSha256: "5e1773a9f9027626a0bec29195b698cdd4d24d534acba43e650a93cbf985d643",
  hostWindowsVersion: "1.6.0",
  hostWindowsSha256: "e9ff6d063446303fbb9726fe20db14056abf97eed5011f77566943ad81d8712e",
};
