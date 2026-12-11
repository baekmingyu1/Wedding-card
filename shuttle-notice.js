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
  const summary = document.getElementById("shuttle-summary");
  const detail = document.getElementById("shuttle-detail");
  const enlarge = document.getElementById("shuttle-enlarge");
  const pan = document.getElementById("shuttle-pan");
  const preview = enlarge.querySelector("img");
  const guide = pan.querySelector("img");
  preview.src = preview.dataset.src;
  enlarge.addEventListener("click", () => {
    if (!guide.hasAttribute("src")) guide.src = guide.dataset.src;
    summary.hidden = true;
    detail.hidden = false;
    // Centre the enlarged sheet on the shuttle stop near its upper-right corner.
    pan.scrollLeft = guide.clientWidth * .77 - pan.clientWidth / 2;
    pan.scrollTop = guide.clientWidth * .34 - pan.clientHeight / 2;
    pan.focus({ preventScroll: true });
  });
  document.getElementById("shuttle-reduce").addEventListener("click", () => {
    detail.hidden = true;
    summary.hidden = false;
    enlarge.focus({ preventScroll: true });
  });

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
