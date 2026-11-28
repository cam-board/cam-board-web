// 目前提供下載的版本，以及每個安裝檔的檢查碼（SHA-256）。
// 這幾個值由 meta repo 的 tools/release.sh build 印出來，照貼就好；改完先跑
// tools/release.sh check，確認下載得到、檢查碼對得上，再推上來。
//   看板端：https://github.com/beethoreven/cam-board-client/releases  標籤 v<版本>，檔名 cam-board-client-<版本>.apk
//   鄉民端：https://github.com/beethoreven/cam-board-host/releases    標籤 v<版本>，檔名 cam-board-host-<版本>.zip
// 版本留空字串就不顯示那一個下載按鈕。
window.CAM_BOARD_CONFIG = {
  clientVersion: "1.0.0",
  clientSha256: "ee7888d56b07c5711b1ee59f03bc8e19afc9d1b336ec9a7b378274f7a40b7910",
  hostVersion: "1.0.0",
  hostSha256: "7e34ad81a89ab7bd1da559e15a69b64b04ee82ab84c75e3c24f044f976a6da0f",
};
