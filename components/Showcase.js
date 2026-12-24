// To use a real screenshot, put it in public/screens/ and add image: '/screens/file.png' below.
// The table rows are made-up sample data.
const features = [
  {
    title: 'Inventory & batch tracking',
    text: 'Manage medicine stock with batch details, expiry dates and stock entry in one place.',
    points: ['Batch-wise quantities', 'Expiry dates at a glance'],
    screen: 'Inventory',
    head: ['Medicine', 'Batch', 'Expiry', 'Qty'],
    rows: [['Paracetamol 500', 'B-102', '2028-03', '240'], ['Amoxicillin 250', 'A-417', '2027-11', '96'], ['Cetirizine 10', 'C-220', '2027-08', '130'], ['ORS sachet', 'O-058', '2028-01', '75']],
  },
  {
    title: 'POS & billing',
    text: 'Handle counter sales, invoices and payment records in one billing workflow.',
    points: ['Quick counter billing', 'Cash and credit sales'],
    screen: 'New bill',
    head: ['Item', 'Qty', 'Rate', 'Amount'],
    rows: [['Paracetamol 500', '10', 'Rs. 2', 'Rs. 20'], ['Cetirizine 10', '10', 'Rs. 4', 'Rs. 40'], ['ORS sachet', '5', 'Rs. 20', 'Rs. 100'], ['Total', '', '', 'Rs. 160']],
  },
  {
    title: 'Sales & reports',
    text: 'Review sales, inventory, dues, expenses and profit-and-loss reports, including past data.',
    points: ['Sales history', 'Expenses and dues'],
    screen: 'Sales report',
    head: ['Day', 'Bills', 'Sales', 'Dues'],
    rows: [['Sunday', '42', 'Rs. 18,400', 'Rs. 900'], ['Monday', '51', 'Rs. 22,150', 'Rs. 1,200'], ['Tuesday', '38', 'Rs. 15,780', 'Rs. 400'], ['Wednesday', '47', 'Rs. 20,310', 'Rs. 750']],
  },
  {
    title: 'Staff roles & permissions',
    text: 'Set up staff accounts and role-based permission options for your pharmacy team.',
    points: ['Separate staff accounts', 'Access by role'],
    screen: 'Team access',
    head: ['Role', 'Billing', 'Stock', 'Reports'],
    rows: [['Owner', '✓', '✓', '✓'], ['Pharmacist', '✓', '✓', '—'], ['Cashier', '✓', '—', '—'], ['Stock keeper', '—', '✓', '—']],
  },
];

export default function Showcase() {
  return (
    <div className="showcase">
      {features.map((f, i) => (
        <article key={f.title} className={i % 2 ? 'row flip' : 'row'}>
          <div className="shot">
            {f.image ? (
              <img src={f.image} alt={`${f.title} screen`} />
            ) : (
              <>
                <div className="shot-top">{f.screen}<span>Sample data</span></div>
                <table>
                  <thead><tr>{f.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                  <tbody>{f.rows.map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
                </table>
              </>
            )}
          </div>
          <div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
            <ul>{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  );
}
