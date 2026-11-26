(function () {
    const THEME_MESSAGE_TYPE = 'mintlify-theme';
    const DARK_CLASS = 'dark';
    const CLASS_ATTRIBUTE = 'class';
    const IFRAME_TAG = 'IFRAME';

    const currentTheme = () =>
        document.documentElement.classList.contains(DARK_CLASS) ? DARK_CLASS : 'light';

    const notifyIframe = (iframe, theme) =>
        iframe?.contentWindow?.postMessage({ type: THEME_MESSAGE_TYPE, theme }, '*');

    const notifyAllIframes = (theme) =>
        document.querySelectorAll('iframe').forEach((iframe) => notifyIframe(iframe, theme));

    const syncTheme = () => notifyAllIframes(currentTheme());

    const isIframeTarget = (target) => target?.tagName === IFRAME_TAG;

    new MutationObserver(syncTheme).observe(document.documentElement, {
        attributes: true,
        attributeFilter: [CLASS_ATTRIBUTE],
    });

    document.addEventListener(
        'load',
        (event) => {
            if (isIframeTarget(event.target)) {
                notifyIframe(event.target, currentTheme());
            }
        },
        true,
    );

    syncTheme();
})();
