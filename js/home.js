(function () {
  const cfg = window.CAM_BOARD_CONFIG || {};
  const $ = (id) => document.getElementById(id);

  // 下載按鈕：連到各自 repo 的 GitHub Releases。
  function download(part, version, extension, sha256) {
    if (!version) return;
    $(`${part}-link`).href =
      `https://github.com/beethoreven/cam-board-${part}/releases/download/v${version}/cam-board-${part}-${version}.${extension}`;
    $(`${part}-version`).textContent = `版本 ${version}`;
    $(`${part}-download`).hidden = false;
    if (sha256) {
      $(`${part}-sha`).textContent = sha256;
      $(`${part}-check`).hidden = false;
    }
  }
  download("client", cfg.clientVersion, "apk", cfg.clientSha256);
  // 鄉民端的安裝檔 1.3.0 以前是 zip，之後是 dmg；安裝說明裡兩種寫法都有，只顯示對的那一種。
  const hostFormat = cfg.hostFormat === "dmg" ? "dmg" : "zip";
  download("host", cfg.hostVersion, hostFormat, cfg.hostSha256);
  for (const element of document.querySelectorAll("[data-host-format]")) {
    element.hidden = element.dataset.hostFormat !== hostFormat;
  }
  if (cfg.hostVersion) {
    $("host-file").textContent = `cam-board-host-${cfg.hostVersion}.${hostFormat}`;
  }
  // 鄉民端的 Windows 版放在它自己的 Release（標籤 v<版本>-windows）：安裝檔要在
  // Windows 上建，跟 Mac 的不是同一台電腦，而 Release 發布之後不能再加檔案。
  if (cfg.hostWindowsVersion) {
    const version = cfg.hostWindowsVersion;
    const file = `cam-board-host-${version}-setup.exe`;
    $("host-windows-link").href =
      `https://github.com/beethoreven/cam-board-host/releases/download/v${version}-windows/${file}`;
    $("host-windows-version").textContent = `版本 ${version}`;
    $("host-windows-download").hidden = false;
    $("host-windows-file").textContent = file;
    if (cfg.hostWindowsSha256) {
      $("host-windows-sha").textContent = cfg.hostWindowsSha256;
      $("host-windows-check").hidden = false;
    }
  }

  // 頁籤：網址帶 ?tab=，可以直接分享某一頁。
  const tabs = ["intro", "install", "privacy"];
  function show(tab, push) {
    if (!tabs.includes(tab)) tab = "intro";
    for (const name of tabs) $(name).hidden = name !== tab;
    for (const button of $("tabs").querySelectorAll("button")) {
      button.classList.toggle("active", button.dataset.tab === tab);
    }
    if (push) {
      const url = new URL(location.href);
      if (tab === "intro") url.searchParams.delete("tab");
      else url.searchParams.set("tab", tab);
      history.pushState(null, "", url);
    }
  }
  $("tabs").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) show(button.dataset.tab, true);
  });
  const current = () => new URLSearchParams(location.search).get("tab") || "intro";
  window.addEventListener("popstate", () => show(current(), false));
  show(current(), false);
})();
