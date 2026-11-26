# Rebranding

Edit `rebrand.config.js` to change the public brand without touching the captured runtime:

- `name` and `shortName`: page/app brand
- `logoUrl` and `faviconUrl`: replacement artwork URLs or local paths
- `colors`: background, surface, foreground, muted, and accent tokens
- `text`: exact source phrases mapped to replacement copy

The rebrand boot script runs before the app and observes dynamic route changes, so loading states, auth screens, dialogs, navigation, and app-rendered text receive the same configuration. The original app runtime remains responsible for its navigation, controls, loading behavior, and client interactions. Provider-backed authentication and trading mutations still require the original backend contracts and credentials.
