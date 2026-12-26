# React, Next.js, Preact, Solid

## Header

Put the block at the very top of the file, as a `/** */` comment. It may sit above `"use client"`: comments are allowed before a directive.

When a file exports a family used together (`Card`, `CardHeader`, `CardFooter`), write one header for the family, named after the main export.

## Where to search

- `components/`, `ui/`, `features/*/components/`, `packages/ui/`, and barrel files (`index.ts`), which show what is meant to be shared.
- Usages: search for `<ComponentName` followed by a space, `>` or a line break.
- Libraries: check `package.json` for MUI, Mantine, Chakra, Radix and similar. A `components.json` at the root means shadcn/ui, whose components are copied into the project and can be edited like any other.

## Ways to extend, lightest first

1. **Pass existing props**, including native attributes when the component spreads `...props`. This needs no change, so it counts as reuse.
2. **Compose**: wrap it, or pass `children`.
3. **Add a variant** to the mechanism already there (a `variant` prop, `cva`), instead of a new boolean.
4. **Add an optional prop** whose default keeps today's behaviour.
5. **Extract a hook** when two components share logic but not markup.

In Next.js, adding state or an event handler to a server component forces `"use client"` on it. Mention this when asking, because it affects everything that component imports.
