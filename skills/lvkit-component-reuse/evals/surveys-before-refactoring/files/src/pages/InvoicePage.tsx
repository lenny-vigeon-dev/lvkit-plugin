interface Address { name: string; street: string; city: string }

export function InvoicePage({ billing }: { billing: Address }) {
  return (
    <section>
      <h1>Invoice</h1>
      {/* Legal mentions: content and order are fixed by invoicing law. */}
      <address className="address">
        <strong>{billing.name}</strong>
        <span>{billing.street}</span>
        <span>{billing.city}</span>
      </address>
    </section>
  );
}
