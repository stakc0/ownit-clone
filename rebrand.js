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
    document.querySelectorAll('svg[aria-label="OWNIT"], svg[aria-label="Ownit"]').forEach((svg) => {
      const img = document.createElement("img");
      img.src = brand.logoUrl;
      img.alt = `${brand.name || "Brand"} logo`;
      img.style.cssText = "display:block;width:100%;height:auto;max-width:340px;max-height:90px;object-fit:contain;cursor:pointer;";
      img.onclick = () => { window.location.href = "/"; };
      svg.replaceWith(img);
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

  const hideDiscord = () => {
    document.querySelectorAll("a,button,[role=button]").forEach((el) => {
      const text = (el.textContent || "").toLowerCase();
      const label = `${el.getAttribute("aria-label") || ""} ${el.getAttribute("title") || ""}`.toLowerCase();
      if (text.includes("discord") || label.includes("discord")) el.style.display = "none";
    });
  };

  const apply = () => {
    applyText(document.body);
    applyLogo();
    normalizeAccentColors();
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
    [data-brand] button:hover, [data-brand] a:hover { border-color: var(--brand-accent, #52dfa7); }
    [data-brand] ::selection { background: var(--brand-accent, #52dfa7); color: #04110b; }
  `;
  document.head.appendChild(style);
  const observer = new MutationObserver(() => apply());
  observer.observe(document.documentElement, { childList: true, subtree: true });
  if (document.body) apply(); else document.addEventListener("DOMContentLoaded", apply, { once: true });
})();
