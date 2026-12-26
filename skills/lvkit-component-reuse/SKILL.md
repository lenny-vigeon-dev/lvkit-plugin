---
name: lvkit-component-reuse
description: Find, reuse, extend or create frontend UI components, and keep a registry of them in docs/components.yml. Use this skill whenever the user wants to add, build, create, change or look for any piece of UI (a field, button, card, modal, table, layout, page section, form...) in a frontend project, in any framework (React, Next.js, Vue, Nuxt, Svelte, Angular, Astro, web components...), even if they never say "component" or "reuse". Also use it when they ask "do we already have a component for X?", want to refactor duplicated UI, want to progressively move an existing codebase to reusable components (or continue doing so), or want to list, categorize or document existing components.
---

# Component reuse

Projects collect near-identical components because whoever builds the next one doesn't know what already exists. So look before you build, and leave a trace so the next search is cheap.

Two things hold that knowledge:

- **A header comment in each component file**, saying what the component is for. This is the source of truth.
- **`docs/components.yml`**, generated from those headers and grouped by category. It lists every component of the project, including those tied to one feature or used only once. Never edit it by hand: the next run overwrites it.

## 1. Load the registry

From the project root (the folder that has, or should have, `docs/components.yml`), run the script in this skill's base directory:

```bash
node <skill-base-directory>/scripts/build-registry.mjs
```

It rebuilds the registry, so moved and deleted files are already accounted for. Then read `docs/components.yml`. Components that have no header yet appear under `undocumented`, with only their path.

Next, read the guide for the project's framework. It covers where the header goes, how to search, and how to extend a component idiomatically:

- React, Next.js, Preact, Solid: `references/react.md`
- Vue, Nuxt: `references/vue.md`
- Svelte, SvelteKit: `references/svelte.md`
- Angular: `references/angular.md`
- Anything else: `references/other.md`

**To clean up a whole project or folder** rather than meet one UI need, or to continue such a clean-up, follow `references/progressive-refactor.md` from here. It uses the header and registry rules of step 5 below.

## 2. Look for a match

Search by what the component must *do*, not by the name the user gave it: a "phone field" may already be covered by `TextField`, a "KPI tile" by `SummaryCard`.

1. Shortlist from the registry, using categories and descriptions.
2. Check the `undocumented` ones too. The registry only gives you their path, and in a project new to this skill that is all of them.
3. Look for the same markup written inline in pages. Repeated inline markup is a component waiting to be extracted.
4. Check whether an installed UI library already provides it.
5. Open the files of the serious candidates. Descriptions get you to a shortlist; only the props and the markup tell you whether it fits. Look at one existing usage as well.

## 3. Decide

| What you found | What to do |
|---|---|
| A component fits as it is | Use it, without asking. Say which one and why. |
| One nearly fits | **Stop and ask**: extend it, or create a new one? |
| Duplicated code could become one component | **Stop and ask**: extract it, or leave it? |
| Nothing close | Create a new one, without asking. Say what you checked. |

Ask because changing a shared component affects every place that uses it, and a near-duplicate is a cost the user should choose knowingly. Until they answer, leave the code untouched.

When asking, give the user what they need to decide, briefly:

- the candidate, its path, and what it lacks for this need
- the options: use as is with a compromise, extend, refactor, or create new
- how many places use it, and whether they would be affected
- the option you recommend, and why

Recommend a new component when extending would bolt on an unrelated responsibility or a pile of flags. Reuse is a means to less code to maintain, not a goal in itself.

If the user has already made the choice ("extend SummaryCard", "make a new one, the old one doesn't suit"), follow it. When they turn a suggestion down, create the new component rather than arguing for the old one, and make its description say how the two differ.

## 4. Implement

- **Reusing**: import it and pass props. Don't modify it.
- **Extending**: keep existing usages working with no change, so new props are optional and defaults keep today's behaviour. Update the description if its purpose grew.
- **Refactoring**: replace the duplicated usages the user agreed to, and only those.
- **Creating**: follow the folder, naming, styling and typing conventions of the neighbouring components. Build what was asked, without speculative props.

## 5. Write the header and refresh the registry

Every component you create, extend, reuse or edit for the task needs a header, even if it serves a single feature. Pages and routes are not components, so they get none. The fields are the same in every language; only the comment syntax changes:

```tsx
/**
 * ---
 * component: TextField
 * category: input
 * description: Single-line text input with label, hint and error message. Use for any short free text in a form (name, email, phone).
 * ---
 */
```

- `component`: the name it is imported by.
- `category`: one word or a kebab-case term. Use a category already in the registry when one suits, since near-synonyms split the list and hide components. Common ones: `input`, `action`, `container`, `summary`, `list`, `navigation`, `feedback`, `overlay`.
- `description`: what it does and when to use it, on a single line. Someone who doesn't know the component must be able to recognise their need in it, so describe the purpose rather than the markup.

Then run the script again. It reports malformed headers, so fix any it lists.

Don't add headers to components unrelated to the task: they are already listed as `undocumented`, and a large comment-only diff nobody asked for is hard to review. Tell the user how many there are and offer to document them. If they accept, read each component before describing it.

## 6. Report

In a few lines: what you reused, extended or created, with paths, why, and the registry entry that was added or changed.

If Node isn't available, read and update `docs/components.yml` by hand in the same format, and tell the user it wasn't generated.
