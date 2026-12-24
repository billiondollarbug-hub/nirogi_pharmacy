import './globals.css';

export const metadata = {
  title: 'Nirogi | Pharmacy Management System in Nepal',
  description: "Nirogi is a pharmacy management system for pharmacies in Nepal. Manage medicine inventory, batch and expiry tracking, billing, purchases, customers and reports in one connected platform.",
  keywords: "pharmacy management system Nepal, pharmacy software Nepal, pharmacy billing software, medicine inventory management, batch and expiry tracking, pharmacy POS, Nirogi",
  openGraph: {
    type: 'website',
    title: "Nirogi | Pharmacy Management System in Nepal",
    description: "Manage pharmacy inventory, billing, purchases and everyday operations with Nirogi. Explore the pharmacy management system and book a personal demo.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
