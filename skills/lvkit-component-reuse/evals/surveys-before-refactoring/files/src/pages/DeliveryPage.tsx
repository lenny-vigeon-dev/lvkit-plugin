interface Address { name: string; street: string; city: string }

export function DeliveryPage({ address }: { address: Address }) {
  return (
    <section>
      <h1>Delivery</h1>
      {/* Marketing is redesigning this block with a map and a delivery slot. */}
      <address className="address">
        <strong>{address.name}</strong>
        <span>{address.street}</span>
        <span>{address.city}</span>
      </address>
    </section>
  );
}
