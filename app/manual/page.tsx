import fs from "fs";
import path from "path";
import Link from "next/link";

type Item = {
  order: number;
  title: string;
  slug: string;
  file: string;
};

export default function ManualIndexPage() {
  const contentDir = path.join(process.cwd(), "content");
  const indexPath = path.join(contentDir, "_index.json");

  let items: Item[] = [];
  if (fs.existsSync(indexPath)) {
    items = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  } else {
    // fallback: listar .md diretamente
    const files = fs.readdirSync(contentDir).filter(f => f.endsWith(".md"));
    items = files.map((f, i) => {
      const slug = f.replace(/\.md$/, "");
      const title = slug.replace(/^\d+-/, "").replace(/-/g, " ");
      return { order: i + 1, title, slug, file: f };
    });
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Manual</h1>
      <p className="text-gray-600 mb-8">Selecione uma seção abaixo para começar a leitura.</p>
      <ul className="space-y-2">
        {items.map(item => (
          <li key={item.slug} className="border rounded p-3 hover:bg-gray-50">
            <Link href={`/manual/${item.slug}`} className="block">
              <span className="mr-2 text-gray-500">{String(item.order).padStart(2, "0")}.</span>
              <span className="font-medium capitalize">{item.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}