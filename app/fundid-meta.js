(() => {
  const CA = "CVQdEEYr5WG9RVk1gymiCUyC23QpFWrHwce6h9LU6fun";
  const add = () => {
    if (document.getElementById("fundid-meta")) return;
    const bar = document.createElement("div");
    bar.id = "fundid-meta";
    bar.innerHTML = '<a href="https://x.com/fundidfun" target="_blank" rel="noreferrer">X / @fundidfun</a><button type="button" data-copy-ca>CA <span>' + CA + '</span></button>';
    const style = document.createElement("style");
    style.textContent = `
      #fundid-meta{position:fixed;top:14px;right:18px;z-index:2147483000;display:flex;gap:8px;align-items:center;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em}
      #fundid-meta a,#fundid-meta button{color:#52dfa7;background:rgba(5,8,7,.82);border:1px solid rgba(82,223,167,.42);border-radius:999px;padding:9px 12px;text-decoration:none;backdrop-filter:blur(12px);cursor:pointer}
      #fundid-meta a:hover,#fundid-meta button:hover{background:#52dfa7;color:#04110b;border-color:#52dfa7}
      #fundid-meta span{opacity:.8}
      @media(max-width:700px){#fundid-meta{top:auto;bottom:12px;right:12px;left:12px;justify-content:center}#fundid-meta span{max-width:150px;overflow:hidden;text-overflow:ellipsis;display:inline-block;vertical-align:bottom}}
    `;
    document.head.appendChild(style); document.body.appendChild(bar);
    if (location.pathname === "/" || location.pathname === "") {
      const shine = document.createElement("div");
      shine.id = "fundid-shine";
      shine.innerHTML = '<img src="/fundid-logo.svg" alt="" aria-hidden="true">';
      const shineStyle = document.createElement("style");
      shineStyle.textContent = `
        #fundid-shine{position:fixed;left:50%;bottom:-3vw;z-index:0;pointer-events:none;transform:translateX(-50%);width:min(92vw,1100px);opacity:.16;filter:drop-shadow(0 0 18px rgba(82,223,167,.35));animation:fundid-shine 5s ease-in-out infinite}
        #fundid-shine img{display:block;width:100%;height:auto;filter:brightness(1.45) saturate(.75)}
        @keyframes fundid-shine{0%,100%{opacity:.09;transform:translateX(-50%) scale(.985)}50%{opacity:.25;transform:translateX(-50%) scale(1.01)}}
      `;
      document.head.appendChild(shineStyle); document.body.appendChild(shine);
    }
    bar.querySelector("[data-copy-ca]").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(CA); bar.querySelector("[data-copy-ca]").firstChild.textContent = "Copied "; setTimeout(() => bar.querySelector("[data-copy-ca]").firstChild.textContent = "CA ", 1200); } catch {}
    });
  };
  if (document.body) add(); else addEventListener("DOMContentLoaded", add, {once:true});
})();
