# Other frameworks

## Header

Put the block at the top of the file, inside whatever comment syntax the language has. The script understands plain lines and lines starting with `*`, `//`, `///` or `#`. Put the opening and closing marks of a block comment on their own lines.

- **Astro**: put a `/** */` comment inside the code fence at the top of the file, not above it.
- **Web components, Lit, Stencil**: a `/** */` comment at the top of the file.
- **Blade**: `{{--` and `--}}`, each on its own line.
- **Twig, Jinja, Django, Nunjucks**: `{#` and `#}`, each on its own line. Django only accepts single-line `{# #}`, so use `{% comment %}` and `{% endcomment %}` there.
- **ERB, ViewComponent**: `#` comments at the top of the Ruby class.
- **Flutter**: `///` lines at the top of the file.

## Where to search

Find out how the framework shares UI (partials, includes, macros, widgets, custom elements), then look for where the project keeps them and one existing usage of each candidate.

The script recognises components without a header only in JSX, Vue, Svelte, Astro, Angular and TypeScript custom elements. Elsewhere, `undocumented` misses them, so search yourself.

## Ways to extend, lightest first

1. Pass existing parameters.
2. Pass content through a slot, a block or children.
3. Add an optional parameter with a default that keeps today's behaviour.
4. Extract the shared part into a smaller component used by both.
