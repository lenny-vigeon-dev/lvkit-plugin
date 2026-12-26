import { StatusPill } from "../components/StatusPill";

export function OrdersPage({ orders }: { orders: { id: string; name: string; status: string }[] }) {
  if (orders.length === 0) {
    return (
      <div className="empty">
        <span className="empty__icon" aria-hidden="true">📦</span>
        <h2>No orders yet</h2>
        <p>Orders appear here once a customer buys something.</p>
      </div>
    );
  }
  return (
    <ul>
      {orders.map((item) => (
        <li key={item.id}>
          {item.name} <StatusPill status={item.status} />
        </li>
      ))}
    </ul>
  );
}
