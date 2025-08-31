import fs from "fs";
import path from "path";
import React from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Params = { slug: string };

export async function generateStaticParams() {
  const contentDir = path.join(process.cwd(), "content");
  if (!fs.existsSync(contentDir)) return [];
  const files = fs.readdirSync(contentDir).filter(f => f.endsWith(".md"));
  return files.map(f => ({ slug: f.replace(/\.md$/, "") }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const contentDir = path.join(process.cwd(), "content");
  const indexPath = path.join(contentDir, "_index.json");
  try {
    const items: { order: number; title: string; slug: string }[] = JSON.parse(fs.readFileSync(indexPath, "utf8"));
    const found = items.find((it) => it.slug === params.slug);
    if (found) {
      const prefix = String(found.order).padStart(2, "0");
      return {
        title: `${prefix} ${found.title} — Manual de Startups`,
        description: `Seção ${prefix} do Manual de Startups: ${found.title}`,
      };
    }
  } catch {}
  return {
    title: `Manual — Seção`,
  };
}

export default function ManualSectionPage({ params }: { params: Params }) {
  const contentDir = path.join(process.cwd(), "content");
  const filePath = path.join(contentDir, `${params.slug}.md`);
  const indexPath = path.join(contentDir, "_index.json");

  if (!fs.existsSync(filePath)) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="text-2xl font-bold mb-4">Seção não encontrada</h1>
        <p>O arquivo {params.slug}.md não foi localizado.</p>
        <div className="mt-6">
          <Link href="/manual" className="text-sm text-blue-600 hover:underline">← Voltar ao índice</Link>
        </div>
      </main>
    );
  }

  const md = fs.readFileSync(filePath, "utf8");

  let items: { order: number; title: string; slug: string }[] = [];
  if (fs.existsSync(indexPath)) {
    try {
      items = JSON.parse(fs.readFileSync(indexPath, "utf8"));
    } catch {}
  }
  // Ordena por order, se existir
  items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const currentIndex = items.findIndex((it) => it.slug === params.slug);
  const prev = currentIndex > 0 ? items[currentIndex - 1] : null;
  const next = currentIndex >= 0 && currentIndex < items.length - 1 ? items[currentIndex + 1] : null;

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <article className="prose prose-slate max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {md}
        </ReactMarkdown>
      </article>
      <nav className="mt-10 pt-6 border-t flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div>
          {prev && (
            <Link href={`/manual/${prev.slug}`} className="inline-flex items-center text-sm px-3 py-2 border rounded hover:bg-slate-50">
              ← {String(prev.order).padStart(2, "0")} {prev.title}
            </Link>
          )}
        </div>
        <div className="text-right">
          {next && (
            <Link href={`/manual/${next.slug}`} className="inline-flex items-center text-sm px-3 py-2 border rounded hover:bg-slate-50">
              {String(next.order).padStart(2, "0")} {next.title} →
            </Link>
          )}
        </div>
      </nav>
      <div className="mt-6">
        <Link href="/manual" className="text-sm text-blue-600 hover:underline">← Voltar ao índice</Link>
      </div>
    </main>
  );
}