(() => {
  "use strict";

  const notice = document.getElementById("shuttle-notice");
  const dismissalKey = "wedding.shuttle-notice.2026-12-11";
  if (typeof notice.showModal !== "function") return;
  try {
    if (sessionStorage.getItem(dismissalKey)) return;
  } catch {
    if (history.state?.[dismissalKey]) return;
  }

  const content = window.WEDDING_CONTENT;
  document.getElementById("shuttle-boarding").textContent = content.shuttleBoarding;
  document.getElementById("shuttle-address").textContent = `${content.venue} · ${content.shuttleAddress}`;
  const shortcuts = document.getElementById("shuttle-map-links");
  for (const link of shortcuts.querySelectorAll("[data-map-url]")) {
    let url;
    try { url = new URL(content[link.dataset.mapUrl]); }
    catch { continue; }
    if (url.protocol !== "https:") continue;
    link.href = url.href;
    link.hidden = false;
    shortcuts.hidden = false;
  }

  notice.addEventListener("close", () => {
    document.documentElement.classList.remove("shuttle-notice-open");
    try {
      sessionStorage.setItem(dismissalKey, "1");
    } catch {
      // Some in-app browsers only allow per-entry history state.
      try { history.replaceState({ ...history.state, [dismissalKey]: true }, ""); } catch {}
    }
  }, { once: true });
  document.documentElement.classList.add("shuttle-notice-open");
  notice.showModal();
})();
