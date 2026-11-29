// 目前提供下載的版本，以及每個安裝檔的檢查碼（SHA-256）。
// 這幾個值由 meta repo 的 tools/release.sh build 印出來，照貼就好；改完先跑
// tools/release.sh check，確認下載得到、檢查碼對得上，再推上來。
//   看板端：https://github.com/beethoreven/cam-board-client/releases  標籤 v<版本>，檔名 cam-board-client-<版本>.apk
//   鄉民端：https://github.com/beethoreven/cam-board-host/releases    標籤 v<版本>，檔名 cam-board-host-<版本>.zip
// 版本留空字串就不顯示那一個下載按鈕。
window.CAM_BOARD_CONFIG = {
  clientVersion: "1.2.0",
  clientSha256: "e1ec35d4688df12244c00f21157b682c7949ec8b763357b5b6ca068619fc3918",
  hostVersion: "1.2.0",
  hostSha256: "34c333a7e022db5960ba474f14658624ae50e3402ae8f6b4b7c6e5dd96b2f1b5",
};
