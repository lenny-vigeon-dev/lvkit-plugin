import { StateBadge } from "../components/StateBadge";

export function InvoicesPage({ invoices }: { invoices: { id: string; name: string; status: string }[] }) {
  if (invoices.length === 0) {
    return (
      <div className="empty">
        <span className="empty__icon" aria-hidden="true">🧾</span>
        <h2>No invoices yet</h2>
        <p>Invoices appear here once an order is paid.</p>
      </div>
    );
  }
  return (
    <ul>
      {invoices.map((item) => (
        <li key={item.id}>
          {item.name} <StateBadge state={item.status} />
        </li>
      ))}
    </ul>
  );
}
