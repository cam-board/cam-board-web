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
  download("host", cfg.hostVersion, "zip", cfg.hostSha256);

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
