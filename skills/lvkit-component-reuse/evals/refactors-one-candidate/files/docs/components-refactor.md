# Component refactor plan

Surveyed: src/pages, src/components (2026-12-20)

## 1. EmptyState

- **Status:** to do
- **Action:** create a component
- **Why:** the same icon, title and text block is written 3 times, with only the content changing
- **Places:** `src/pages/OrdersPage.tsx`, `src/pages/InvoicesPage.tsx`, `src/pages/CustomersPage.tsx`
- **Risk:** low, the markup is identical

## 2. StatusPill and StateBadge

- **Status:** to do
- **Action:** merge several
- **Why:** both render the same pill, StateBadge only adds upper case
- **Places:** `src/components/StatusPill.tsx`, `src/components/StateBadge.tsx`, `src/pages/InvoicesPage.tsx`
- **Risk:** medium, the text case differs

## 3. Address blocks

- **Status:** rejected
- **Why:** they look alike, but the invoice one is fixed by law and the delivery one is being redesigned
- **Places:** `src/pages/InvoicePage.tsx`, `src/pages/DeliveryPage.tsx`
