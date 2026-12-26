# Angular

## Header

Put the block at the very top of the TypeScript file that holds `@Component`, above the imports, as a `/** */` comment. Don't put it in the template or the stylesheet. Use the class name for `component`, and mention the selector in the description if it isn't obvious from the name:

```ts
/**
 * ---
 * component: TextFieldComponent
 * category: input
 * description: Single-line text input with label and error message (app-text-field). Use for any short free text in a form.
 * ---
 */
```

## Where to search

- `shared/`, `ui/`, `core/`, `libs/` in an Nx workspace.
- Usages: find the `selector`, then search the templates for it. Templates can be `.html` files or inline in `.ts` files.
- Directives and pipes too: the need may be a behaviour to add to an element rather than a component.
- Libraries: check `package.json` for Angular Material and the CDK, PrimeNG, NG-ZORRO.

## Ways to extend, lightest first

1. **Bind existing inputs.** This needs no change, so it counts as reuse.
2. **Project content** through an existing `<ng-content>`.
3. **Add an `<ng-content select="...">` slot.**
4. **Add an optional input** with a default that keeps today's behaviour. Match the project's style: `input()` signals or `@Input()`.
5. **Extract a directive or a service** when two components share behaviour but not markup.

Prefer these to class inheritance: a subclass doesn't inherit the template in a usable way, so the markup ends up copied.

To use a standalone component, add it to the `imports` of the consumer. Otherwise import the module that exports it. A new form field should implement `ControlValueAccessor` if the project's other fields do.
