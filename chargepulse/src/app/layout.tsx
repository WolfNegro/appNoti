import "./globals.css";

export const metadata = {
  title: "ChargePulse — Tech & Precisión",
  description: "Cobros de Meta en tiempo real.",
  themeColor: "#007BFF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <meta name="theme-color" content="#007BFF" />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
