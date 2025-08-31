import "./globals.css";

export const metadata = {
  title: "Manual de Startups",
  description: "Conteúdo organizado do guia completo: da ideia ao exit",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body className="min-h-screen bg-white text-slate-900">
        <header className="border-b">
          <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
            <a href="/" className="font-semibold">Manual de Startups</a>
            <nav className="text-sm space-x-4">
              <a href="/manual" className="hover:underline">Manual</a>
              <a href="/sobre" className="hover:underline">Sobre</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t mt-16">
          <div className="mx-auto max-w-6xl px-6 py-6 text-sm text-gray-600">
            © {new Date().getFullYear()} Manual de Startups
          </div>
        </footer>
      </body>
    </html>
  );
}