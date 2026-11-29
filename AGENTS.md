## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Offline support

The production build automatically precaches local pages and assets. When adding a feature that depends on network data, include a local fallback for its offline flow. Extend the browser tests when adding or changing an offline flow, and run pnpm test:offline.

## Scrolling

Keep native scrollbars hidden on both axes throughout the app, including pages, dialogs, lists, and horizontal galleries. Use the shared rule in `src/styles/global.css` for new components. Preserve native scrolling with touch, mouse wheel, trackpad, and keyboard.

## Design and release

For visitor-facing features, reuse the carnival’s illustrated neighborhood prints, lettering and colors where they help people recognize the place or the action. Check the flow on both mobile and desktop. When publishing an approved change, group the feature in one clearly named commit on `main`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
