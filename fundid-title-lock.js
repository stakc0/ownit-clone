(() => {
  const TITLE = "FUNDID";
  const setTitle = () => {
    if (document.title !== TITLE) document.title = TITLE;
  };
  setTitle();
  document.addEventListener("DOMContentLoaded", setTitle, { once: false });
  new MutationObserver(setTitle).observe(document.documentElement, { childList: true, subtree: true });
  window.setInterval(setTitle, 250);
})();
