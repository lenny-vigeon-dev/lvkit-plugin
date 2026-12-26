import { Panel } from "../../components/ui/Panel";
import { SummaryCard } from "../../components/ui/SummaryCard";

export function Dashboard({ orders, customers, revenue }: { orders: number; customers: number; revenue: string }) {
  return (
    <Panel title="This month">
      <SummaryCard title="Orders" value={orders} />
      <SummaryCard title="Customers" value={customers} />
      <p>Revenue: {revenue}</p>
    </Panel>
  );
}
