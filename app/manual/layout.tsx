import fs from "fs";
import path from "path";
import Link from "next/link";
import React from "react";

export default function ManualLayout({ children }: { children: React.ReactNode }) {
  const contentDir = path.join(process.cwd(), "content");
  const indexPath = path.join(contentDir, "_index.json");
  let items: { order: number; title: string; slug: string; file: string }[] = [];
  if (fs.existsSync(indexPath)) {
    try {
      items = JSON.parse(fs.readFileSync(indexPath, "utf8"));
    } catch {}
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-8 lg:py-12">
      {/* Navegação móvel */}
      {items.length > 0 && (
        <div className="lg:hidden mb-6 overflow-x-auto">
          <nav className="flex gap-3 whitespace-nowrap text-sm">
            {items.map((item) => (
              <Link key={item.slug} href={`/manual/${item.slug}`} className="px-3 py-2 border rounded hover:bg-gray-50">
                {String(item.order).padStart(2, "0")} {item.title}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Sumário</h2>
            <ol className="space-y-1 text-sm">
              {items.map((item) => (
                <li key={item.slug}>
                  <Link href={`/manual/${item.slug}`} className="block px-3 py-2 rounded hover:bg-slate-50">
                    <span className="mr-2 text-slate-400">{String(item.order).padStart(2, "0")}.</span>
                    <span className="font-medium text-slate-800">{item.title}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </aside>
        {/* Conteúdo */}
        <section className="lg:col-span-9 min-w-0">
          {children}
        </section>
      </div>
    </div>
  );
}