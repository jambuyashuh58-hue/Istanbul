
export const metadata = {
  title: 'GarageFlow — Garage Door Service SaaS',
  description: 'Multi-tenant TR/EN SaaS for garage door service management',
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body style={{margin:0}}>{children}</body>
    </html>
  );
}
