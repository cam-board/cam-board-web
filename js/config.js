// 目前提供下載的版本，以及每個安裝檔的檢查碼（SHA-256）。
// 這幾個值由 meta repo 的 tools/release.sh build 印出來，照貼就好；改完先跑
// tools/release.sh check，確認下載得到、檢查碼對得上，再推上來。
//   看板端：https://github.com/beethoreven/cam-board-client/releases  標籤 v<版本>，檔名 cam-board-client-<版本>.apk
//   鄉民端：https://github.com/beethoreven/cam-board-host/releases    標籤 v<版本>，檔名 cam-board-host-<版本>.zip
// 版本留空字串就不顯示那一個下載按鈕。
window.CAM_BOARD_CONFIG = {
  clientVersion: "1.1.0",
  clientSha256: "a4e76dd22477e01d44894fc9bc23ddb2e1fce5a81dfcca68e7bc2f9493653aa1",
  hostVersion: "1.1.0",
  hostSha256: "d1e3a7d4ddc563ac7c8a6dd16d4f2a2a714d21d9917fa94b93a251d5444ecb1c",
};
