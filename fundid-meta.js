(() => {
  const CA = "CVQdEEYr5WG9RVk1gymiCUyC23QpFWrHwce6h9LU6fun";
  const add = () => {
    if (document.getElementById("fundid-meta")) return;
    const bar = document.createElement("div");
    bar.id = "fundid-meta";
    bar.innerHTML = '<a href="https://x.com/fundidfun" target="_blank" rel="noreferrer">X / @fundidfun</a><button type="button" data-copy-ca title="Copy contract address">CA <span>' + CA.slice(0, 6) + "…" + CA.slice(-6) + '</span></button>';
    const style = document.createElement("style");
    style.textContent = `
      #fundid-meta{position:fixed;top:74px;right:24px;z-index:2147483000;display:flex;gap:8px;align-items:center;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em}
      #fundid-meta a,#fundid-meta button{color:#52dfa7;background:rgba(5,8,7,.82);border:1px solid rgba(82,223,167,.42);border-radius:999px;padding:8px 11px;white-space:nowrap;text-decoration:none;backdrop-filter:blur(12px);cursor:pointer}
      #fundid-meta a:hover,#fundid-meta button:hover{background:#52dfa7;color:#04110b;border-color:#52dfa7}
      #fundid-meta span{opacity:.8}
      @media(max-width:700px){#fundid-meta{top:68px;right:12px;left:12px;justify-content:flex-end}#fundid-meta span{max-width:150px;overflow:hidden;text-overflow:ellipsis;display:inline-block;vertical-align:bottom}}
    `;
    document.head.appendChild(style); document.body.appendChild(bar);
    bar.querySelector("[data-copy-ca]").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(CA); bar.querySelector("[data-copy-ca]").firstChild.textContent = "Copied "; setTimeout(() => bar.querySelector("[data-copy-ca]").firstChild.textContent = "CA ", 1200); } catch {}
    });
  };
  if (document.body) add(); else addEventListener("DOMContentLoaded", add, {once:true});
})();
