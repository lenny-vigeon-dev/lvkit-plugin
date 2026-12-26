/**
 * ---
 * component: SummaryCard
 * category: summary
 * description: Bordered card showing one labelled figure. Use to highlight a total or a count on an overview page.
 * ---
 */
interface SummaryCardProps {
  title: string;
  value: string | number;
}

export function SummaryCard({ title, value }: SummaryCardProps) {
  return (
    <section className="summary-card">
      <h3 className="summary-card__title">{title}</h3>
      <strong className="summary-card__value">{value}</strong>
    </section>
  );
}
