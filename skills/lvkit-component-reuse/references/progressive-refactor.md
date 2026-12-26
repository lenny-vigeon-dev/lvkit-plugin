# Progressive refactor

Move an existing project towards reusable components, one small reviewable step at a time. The user can stop after any step and still have a working project. Progress lives in `docs/components-refactor.md`, so any later session can continue.

If that file exists, read it and go to step 3, unless the user asks for a new survey. Otherwise start at step 1.

## 1. Survey

This step changes no code. On a large project, agree on one folder or feature to start with: a survey of everything is slow, and out of date before it is used.

Read the pages and the components, including the `undocumented` ones, and look for:

- the same markup written inline in several places
- components that do nearly the same thing under different names
- inline markup that an existing component already covers

The script finds components, not repeated markup, so this comes from reading. Searching for repeated class names, tag structures and labels helps you find the places to read.

**Looking alike is not enough.** Ask whether a change to one copy should always reach the others. If they would change for different reasons (one follows a legal format, the other a design choice), merging them ties unrelated things together, and the shared component soon fills up with flags. Record those as `rejected`, with the reason, so they aren't suggested again.

## 2. Write the plan

Create `docs/components-refactor.md`, best candidates first. Rank by number of copies, how alike they are, and risk. Something small, identical and used everywhere makes a good first step.

```markdown
# Component refactor plan

Surveyed: src/pages, src/components (2026-01-31)

## 1. EmptyState

- **Status:** to do
- **Action:** create a component
- **Why:** the same icon, title and text block is written 3 times, with only the text changing
- **Places:** `src/pages/Orders.tsx`, `src/pages/Invoices.tsx`, `src/pages/Customers.tsx`
- **Risk:** low, the markup is identical

## 2. Address blocks

- **Status:** rejected
- **Why:** they look alike, but the invoice format is set by law and the delivery one by design
- **Places:** `src/pages/Invoice.tsx`, `src/pages/Delivery.tsx`
```

`Action` is one of: create a component, extend one, merge several, or use an existing one. `Status` is `to do`, `done` or `rejected`.

Then summarise the candidates for the user, recommend a first one, and stop. Which to do, and in what order, is their choice.

## 3. Propose one candidate

Work on a single candidate at a time, so that each change can be reviewed and undone on its own.

Open every place again first, because the code may have moved since the survey. Then show the user:

- the component, its props, and an example of use
- each place it replaces
- any difference between the copies, and what happens to it: kept through a prop, or made uniform. Making it uniform changes what people see, so that is the user's decision.

Wait for their agreement. If they turn it down, set the status to `rejected` with their reason.

## 4. Apply it

Check for uncommitted changes in the files you are about to edit. If there are any, tell the user before mixing yours in.

Create or extend the component as the main skill describes, then replace the agreed places and nothing else. Keep the rendered result the same, apart from the differences the user accepted. Once nothing uses a component that was merged into another, ask before deleting it.

## 5. Check

Run what the project has: type-check, lint, tests, build. If something fails because of the change, fix it before going on. If it failed already, say so and leave it.

These checks don't see layout. List the pages the user should look at, and what could differ.

## 6. Record

Add the header, run the registry script, and set the candidate's status to `done`. Then report what changed and name the next candidate, without starting it. This is a good moment for the user to commit; commit yourself only if they ask.
