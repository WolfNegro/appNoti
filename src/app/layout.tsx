export const metadata = {
  title: "ChargePulse — Tech & Precisión",
  description: "Cobros de Meta en tiempo real.",
  themeColor: "#007BFF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#007BFF" />
      </head>
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
