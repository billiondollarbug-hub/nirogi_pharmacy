
const cards = [
  ['!', 'Low stock & expiry alerts', 'Get notified about medicines running low and batches nearing expiry, so you can act in time.'],
  ['रु', 'Customer credit accounts', 'Keep a credit account for each customer and see what is due and what has been paid.'],
  ['⇩', 'Purchases & suppliers', 'Record supplier purchases and medicine batch information as stock comes in.'],
  ['✓', 'Staff attendance', 'Record attendance for your pharmacy staff alongside the rest of your daily operations.'],
];

export default function MoreFeatures() {
  return (
    <>
      <div className="more">
        {cards.map(([icon, title, text]) => (
          <article className="card" key={title}>
            <div className="card-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </>
  );
}
