import { StatusPill } from "../components/StatusPill";

export function CustomersPage({ customers }: { customers: { id: string; name: string; status: string }[] }) {
  if (customers.length === 0) {
    return (
      <div className="empty">
        <span className="empty__icon" aria-hidden="true">👤</span>
        <h2>No customers yet</h2>
        <p>Customers appear here once they create an account.</p>
      </div>
    );
  }
  return (
    <ul>
      {customers.map((item) => (
        <li key={item.id}>
          {item.name} <StatusPill status={item.status} />
        </li>
      ))}
    </ul>
  );
}
