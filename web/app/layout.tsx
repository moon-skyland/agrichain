import "./globals.css";

export const metadata = {
  title: "AgriChain",
  description: "RWA Map + Market",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* top nav */}
        <nav
          style={{
            display: "flex",
            gap: "1rem",
            padding: "0.75rem 1.5rem",
            borderBottom: "1px solid #eee",
            position: "sticky",
            top: 0,
            background: "#fff",
            zIndex: 50,
          }}
        >
          <a href="/" style={{ fontWeight: 700 }}>AgriChain</a>
          <a href="/map">Map</a>
          <a href="/market">Market</a>
        </nav>

        {/* page content */}
        <main style={{ padding: "1.5rem" }}>{children}</main>
      </body>
    </html>
  );
}
