(function () {
  const brand = window.OWNIT_BRAND || {};
  const colors = brand.colors || {};
  const root = document.documentElement;
  const vars = {
    "--brand-background": colors.background,
    "--brand-surface": colors.surface,
    "--brand-foreground": colors.foreground,
    "--brand-muted": colors.muted,
    "--brand-accent": colors.accent,
    "--brand-accent-strong": colors.accentStrong
  };
  Object.entries(vars).forEach(([key, value]) => value && root.style.setProperty(key, value));
  if (brand.name) document.title = brand.name;

  const replacements = brand.text || {};
  const applyText = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      let value = node.nodeValue;
      Object.entries(replacements).forEach(([from, to]) => {
        if (from && to && value.includes(from)) value = value.split(from).join(to);
      });
      node.nodeValue = value;
    } else if (node.nodeType === Node.ELEMENT_NODE && !["SCRIPT", "STYLE"].includes(node.tagName)) {
      node.childNodes.forEach(applyText);
    }
  };

  const applyLogo = () => {
    if (!brand.logoUrl) return;
    document.querySelectorAll("img").forEach((img) => {
      const hint = `${img.alt || ""} ${img.src || ""}`.toLowerCase();
      if (hint.includes("logo") || hint.includes("ownit") || img.closest("header,nav")) {
        img.src = brand.logoUrl;
        img.alt = `${brand.name || "Brand"} logo`;
        img.style.objectFit = "contain";
        img.style.cursor = "pointer";
        img.onclick = () => { window.location.href = "/"; };
      }
    });
    document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach((link) => {
      link.href = brand.faviconUrl || brand.logoUrl;
    });

    // The captured Framer footer renders its wordmark as an inline SVG,
    // so the normal image replacement above cannot reach it.
    document.querySelectorAll('[data-framer-name="Wordmark Wrap"] svg[role="img"], svg[aria-label="OWNIT"], svg[aria-label="Ownit"]').forEach((svg) => {
      const img = document.createElement("img");
      img.src = brand.logoUrl;
      img.alt = `${brand.name || "Brand"} logo`;
      img.style.cssText = "display:block;width:100%;height:auto;max-width:340px;max-height:90px;object-fit:contain;cursor:pointer;";
      img.onclick = () => { window.location.href = "/"; };
      svg.replaceWith(img);
    });
  };

  const ensurePumpFunBacking = () => {
    document.querySelectorAll('[data-framer-name="Backed by"]').forEach((block) => {
      if (block.dataset.fundidPumpfun === "true") return;
      const original = block.querySelector('[data-framer-name="Solana Incubator"]');
      if (!original) return;
      const badge = document.createElement("div");
      badge.dataset.fundidPumpfun = "true";
      badge.style.cssText = "display:inline-flex;align-items:center;gap:8px;height:24px;color:rgba(240,242,243,.9);font:600 14px/1 Inter,system-ui,sans-serif;letter-spacing:-.02em;";
      badge.innerHTML = '<img src="/pumpfun-logo.png" alt="pump.fun" width="24" height="24" style="display:block;width:24px;height:24px;border-radius:50%;object-fit:cover;flex:none"><span>pump.fun</span>';
      original.replaceWith(badge);
      block.dataset.fundidPumpfun = "true";
    });
  };

  const removeWatermark = () => {
    document.querySelectorAll('[data-framer-name*="watermark" i], [class*="watermark" i]').forEach((el) => el.remove());
    document.querySelectorAll("a,div,span,p").forEach((el) => {
      const text = (el.textContent || "").trim();
      if (/^(made|built|created)\s+(in|with)\s+framer$/i.test(text)) el.remove();
    });
  };

  const normalizeAccentColors = () => {
    const legacy = /#(?:8D00CF|FF4794|FF5788|FF5C84|BEA5F8|123AB8)|rgb\(18\s*,\s*42\s*,\s*184\)/gi;
    document.querySelectorAll("[style], svg [fill], svg [stroke], svg [stop-color]").forEach((el) => {
      for (const attr of ["style", "fill", "stroke", "stop-color"]) {
        const value = el.getAttribute(attr);
        if (value && legacy.test(value)) el.setAttribute(attr, value.replace(legacy, colors.accent || "#52dfa7"));
        legacy.lastIndex = 0;
      }
    });
  };

  const fallbackMemecoins = ["BONK", "WIF", "POPCAT", "MOTHER", "BOME", "PONKE", "MEW", "FWOG", "GOAT", "PNUT", "GIGA", "MUMU"];

  const ensureMemecoinStrip = () => {
    const heading = [...document.querySelectorAll('[data-framer-name="Headline"]')]
      .find((node) => (node.textContent || "").includes("HOW FUNDID WORKS"));
    const section = heading?.closest('[data-framer-name="Showcase Section"]');
    if (!section || document.getElementById("fundid-market-strip")) return;
    const strip = document.createElement("div");
    strip.id = "fundid-market-strip";
    strip.style.cssText = "display:flex;align-items:center;gap:18px;width:100%;box-sizing:border-box;padding:72px 24px 0;margin-bottom:28px;overflow:hidden;";
    strip.innerHTML = `
      <span style="flex:none;font-family:var(--font-geist-mono,ui-monospace,SFMono-Regular,Menlo,monospace);font-size:11px;line-height:16px;letter-spacing:.06em;text-transform:uppercase;color:rgba(232,232,230,.75)">100+ MEMECOINS</span>
      <div style="flex:1;min-width:0;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 20px,#000 calc(100% - 20px),transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 20px,#000 calc(100% - 20px),transparent)">
        <div class="lps-track" style="display:flex;width:max-content;animation:lps-marquee 36s linear infinite"></div>
      </div>`;
    section.insertBefore(strip, section.firstElementChild);
  };

  const renderMemecoinTicker = (coins, force = false) => {
    document.querySelectorAll(".lps-track").forEach((track) => {
      if (track.dataset.fundidMemecoins === "true" && !force) return;
      const items = coins.map(({ symbol, icon }) => `
        <span style="display:flex;align-items:center;gap:6px;font-family:var(--font-geist-mono,ui-monospace,SFMono-Regular,Menlo,monospace);font-size:11px;line-height:16px;letter-spacing:.06em;color:rgba(232,232,230,.75)">
          ${icon ? `<img src="${icon}" alt="" width="16" height="16" loading="lazy" style="border-radius:50%;display:block;flex:none;object-fit:cover">` : ""}${symbol}
        </span>`).join("");
      const row = `<div style="display:flex;flex:none;gap:16px;padding-right:16px">${items}</div>`;
      track.innerHTML = row + row;
      track.dataset.fundidMemecoins = "true";
      track.style.animationPlayState = "running";
    });
  };

  const loadMemecoins = () => {
    ensureMemecoinStrip();
    const fallback = fallbackMemecoins.map((symbol) => ({ symbol }));
    renderMemecoinTicker(fallback);
    if (window.__fundidMemecoinsLoading) return;
    window.__fundidMemecoinsLoading = true;
    fetch("https://api.dexscreener.com/token-profiles/latest/v1")
      .then((response) => response.ok ? response.json() : [])
      .then((profiles) => (Array.isArray(profiles) ? profiles : [])
        .filter((profile) => profile.chainId === "solana" && profile.tokenAddress && profile.icon)
        .slice(0, 16))
      .then((profiles) => Promise.all(profiles.map((profile) =>
        fetch(`https://api.dexscreener.com/latest/dex/tokens/${profile.tokenAddress}`)
          .then((response) => response.ok ? response.json() : null)
          .then((data) => {
            const pair = data?.pairs?.find((candidate) => candidate.chainId === "solana");
            const address = profile.tokenAddress.toLowerCase();
            const token = pair?.baseToken?.address?.toLowerCase() === address ? pair.baseToken :
              pair?.quoteToken?.address?.toLowerCase() === address ? pair.quoteToken : pair?.baseToken;
            return token?.symbol ? { symbol: token.symbol, icon: pair?.info?.imageUrl || profile.icon } : null;
          })
          .catch(() => null)
      )))
      .then((coins) => {
        const fresh = coins.filter(Boolean).filter((coin, index, all) => all.findIndex((item) => item.symbol === coin.symbol) === index);
        if (fresh.length >= 4) renderMemecoinTicker(fresh, true);
      })
      .catch(() => {});
  };

  const hideDiscord = () => {
    document.querySelectorAll("a,button,[role=button]").forEach((el) => {
      const text = (el.textContent || "").toLowerCase();
      const label = `${el.getAttribute("aria-label") || ""} ${el.getAttribute("title") || ""}`.toLowerCase();
      if (text.includes("discord") || label.includes("discord")) el.style.display = "none";
    });
  };

  const apply = () => {
    applyText(document.body);
    document.querySelectorAll('a[href*="app.ownit.xyz"], a[href="/app/index.html"]').forEach((link) => {
      link.href = "/app/auth";
      link.removeAttribute("target");
    });
    document.querySelectorAll("[aria-label], [title], [alt]").forEach((el) => {
      for (const attr of ["aria-label", "title", "alt"]) {
        const value = el.getAttribute(attr);
        if (value && /ownit/i.test(value)) el.setAttribute(attr, value.replace(/ownit/gi, brand.name || "FUNDID"));
      }
    });
    applyLogo();
    ensurePumpFunBacking();
    normalizeAccentColors();
    loadMemecoins();
    removeWatermark();
    hideDiscord();
    document.body.dataset.brand = brand.shortName || brand.name || "brand";
  };

  const style = document.createElement("style");
  style.textContent = `
    :root { color-scheme: dark; }
    body { background: var(--brand-background, #000) !important; color: var(--brand-foreground, #f5f5f5); }
    a:focus-visible, button:focus-visible, input:focus-visible { outline: 2px solid var(--brand-accent, #52dfa7) !important; outline-offset: 3px; }
    [data-brand] img { transition: transform .2s ease, filter .2s ease; }
    [data-brand] img:hover { transform: scale(1.04); filter: drop-shadow(0 0 14px color-mix(in srgb, var(--brand-accent) 45%, transparent)); }
    [data-brand] svg[aria-label="OWNIT"] + img, [data-brand] img[alt$=" logo"] { cursor: pointer !important; }
    [data-brand] img[alt$=" logo"]:hover { filter: drop-shadow(0 0 14px var(--brand-accent, #52dfa7)) !important; }
    /* Re-tint captured blue/purple artwork without changing the monochrome layout. */
    [data-brand] img[src*="framerusercontent.com/images/"], [data-brand] video { filter: hue-rotate(-65deg) saturate(1.08); }
    [data-brand] button:hover, [data-brand] a:hover { border-color: var(--brand-accent, #52dfa7); }
    [data-brand] ::selection { background: var(--brand-accent, #52dfa7); color: #04110b; }
  `;
  document.head.appendChild(style);
  const observer = new MutationObserver(() => apply());
  observer.observe(document.documentElement, { childList: true, subtree: true });
  if (document.body) apply(); else document.addEventListener("DOMContentLoaded", apply, { once: true });
})();
