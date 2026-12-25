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
  clientVersion: "1.7.0",
  clientSha256: "2749a4413bc0c7aee7c1a13aa3c36fab07c1d14942e8b29ef2e11d09847a641d",
  hostVersion: "1.7.0",
  hostFormat: "dmg",
  hostSha256: "55d7b635622871fa25ee3afe9570b0cbe009acb7550c3376212a2120fbb39e77",
  hostWindowsVersion: "1.7.0",
  hostWindowsSha256: "7209799c21d0bfe27aa047e50f29ea9931055f0fd60d44f9dea12e0b1d4d6cf1",
};
