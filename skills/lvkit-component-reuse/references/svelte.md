# Svelte, SvelteKit

## Header

Put the block at the very top of the `.svelte` file, before `<script>`, as an HTML comment:

```svelte
<!--
---
component: TextField
category: input
description: Single-line text input with label, hint and error message. Use for any short free text in a form.
---
-->
<script lang="ts">
```

If the file already has a `<!-- @component ... -->` comment, which editors show on hover, keep it and add the header separately.

## Where to search

- `src/lib/components/`, `src/lib/`, and components placed next to a route in `src/routes/`.
- Usages: search for `<ComponentName`.
- Libraries: check `package.json` for Skeleton, Flowbite Svelte, bits-ui. A `components.json` means shadcn-svelte, whose components are copied into the project.

## Ways to extend, lightest first

First find out which style the project uses, and match it: Svelte 5 runes (`$props()`, snippets, `onclick`) or the older one (`export let`, `<slot>`, `on:click`).

1. **Pass existing props**, or rest attributes when the component spreads them. This needs no change, so it counts as reuse.
2. **Fill an existing snippet or slot.**
3. **Add an optional snippet or named slot** that falls back to today's markup.
4. **Add an optional prop** with a default that keeps today's behaviour.
5. **Extract a `.svelte.ts` module or a store** when two components share logic but not markup.
