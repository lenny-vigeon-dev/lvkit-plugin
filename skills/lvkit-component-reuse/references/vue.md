# Vue, Nuxt

## Header

Put the block at the very top of the `.vue` file, before `<script>` and `<template>`, as an HTML comment:

```vue
<!--
---
component: TextField
category: input
description: Single-line text input with label, hint and error message. Use for any short free text in a form.
---
-->
<script setup lang="ts">
```

Keep it outside `<template>`, where it would become part of the rendered markup in development.

## Where to search

- `components/`, `src/components/`, and Nuxt layers.
- Nuxt imports components automatically, so there may be no `import` line. The name can include the folder: `components/form/Field.vue` is `<FormField>`.
- Usages: search for both `<TextField` and `<text-field`.
- Logic shared without markup lives in `composables/`.
- Libraries: check `package.json` for Vuetify, PrimeVue, Element Plus, Nuxt UI, Quasar.

## Ways to extend, lightest first

1. **Pass existing props, or attributes** that fall through to the root element. This needs no change, so it counts as reuse. Check `inheritAttrs` and what the root element is: on a labelled field, attributes may land on the wrapper instead of the `<input>`.
2. **Fill an existing slot.**
3. **Add a named slot** whose fallback content is today's markup.
4. **Add an optional prop** with a default that keeps today's behaviour. An absent boolean prop is `false`, not `undefined`, so name it such that `false` means "as before".
5. **Extract a composable** when two components share logic but not markup.
