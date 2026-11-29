// 目前提供下載的版本，以及每個安裝檔的檢查碼（SHA-256）。
// 這幾個值由 meta repo 的 tools/release.sh build 印出來，照貼就好；改完先跑
// tools/release.sh check，確認下載得到、檢查碼對得上，再推上來。
//   看板端：https://github.com/beethoreven/cam-board-client/releases  標籤 v<版本>，檔名 cam-board-client-<版本>.apk
//   鄉民端：https://github.com/beethoreven/cam-board-host/releases    標籤 v<版本>，檔名 cam-board-host-<版本>.<hostFormat>
// hostFormat 是鄉民端安裝檔的格式：1.3.0 以前是 "zip"，1.4.0 起是 "dmg"。安裝說明會跟著它換。
// 版本留空字串就不顯示那一個下載按鈕。
window.CAM_BOARD_CONFIG = {
  clientVersion: "1.3.0",
  clientSha256: "58d631b3e6d51e2a36c04aa884090e22d5450095d450b6bf6e600c49ebd13375",
  hostVersion: "1.3.0",
  hostFormat: "zip",
  hostSha256: "7002c77945b3870d63c29786e007dc25dd0b65d61bf4e66ad97ff8b472de9b82",
};
