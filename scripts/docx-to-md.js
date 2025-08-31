const fs = require("fs");
const path = require("path");
const mammoth = require("mammoth");

// Util: remover tags HTML simples e ruídos de markdown
function stripHtml(md) {
  return md
    .replace(/<[^>]*>/g, "") // remove HTML tags como <a id="...">
    .replace(/[\\*_`~]/g, "") // remove marcadores simples de markdown e barra invertida de escape
    .replace(/\s+/g, " ")
    .trim();
}

// Tenta extrair número inicial "1.", "2 -", "3)" do título
function parseLeadingNumber(title) {
  const m = title.match(/^\s*(\d{1,3})[\.)\-–—\s]+(.+)$/);
  if (m) {
    return { number: parseInt(m[1], 10), rest: m[2].trim() };
  }
  return null;
}

// Slug simples
function slugify(str) {
  return stripHtml(str)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

async function convertDocxToMarkdown(inputPath, outputDir) {
  if (!fs.existsSync(inputPath)) {
    throw new Error(`Arquivo DOCX não encontrado: ${inputPath}`);
  }
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Limpa arquivos antigos (.md e _index.json) para evitar sobras
  const oldFiles = fs.readdirSync(outputDir, { withFileTypes: true });
  for (const dirent of oldFiles) {
    if (dirent.isFile()) {
      const fp = path.join(outputDir, dirent.name);
      if (dirent.name.endsWith(".md") || dirent.name === "_index.json") {
        try { fs.unlinkSync(fp); } catch {}
      }
    }
  }

  const { value: md } = await mammoth.convertToMarkdown({ path: inputPath });

  // Divide por H1/H2
  const parts = md
    .trim()
    .split(/\n(?=#{1,2}\s+)/g)
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length === 0) {
    const singlePath = path.join(outputDir, "01-manual.md");
    fs.writeFileSync(singlePath, md, "utf8");
    console.log(`Gerado: ${singlePath}`);
    return;
  }

  const index = [];

  parts.forEach((section, i) => {
    const headerLine = section.split(/\r?\n/, 1)[0] || "";
    const match = headerLine.match(/^#{1,2}\s+(.*)/);
    const rawTitle = match ? match[1] : `Seção ${i + 1}`;

    // Extrai número inicial para limpar o título, mas NÃO para ordenar
    const np = parseLeadingNumber(stripHtml(rawTitle));
    const order = i + 1; // garante ordem sequencial única
    const titleCore = stripHtml(np ? np.rest : rawTitle);

    const prefix = String(order).padStart(2, "0");
    const slug = `${prefix}-${slugify(titleCore)}`;
    const filename = `${slug}.md`;
    const outPath = path.join(outputDir, filename);

    // Reescreve o cabeçalho principal como H1 padronizado: "# 01. Título"
    const lines = section.split(/\r?\n/);
    const rest = lines.slice(1).join("\n");
    const newHeader = `# ${prefix}. ${titleCore}`;
    const rebuilt = newHeader + (rest ? "\n" + rest : "");

    const content = rebuilt.endsWith("\n") ? rebuilt : rebuilt + "\n";

    fs.writeFileSync(outPath, content, "utf8");
    index.push({ order, title: titleCore, slug, file: filename });
    console.log(`Gerado: ${outPath}`);
  });

  // Ordena o índice por ordem crescente
  index.sort((a, b) => a.order - b.order);

  const indexPath = path.join(outputDir, "_index.json");
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2), "utf8");
  console.log(`Gerado índice: ${indexPath}`);
}

(async () => {
  const inputPath = process.argv[2];
  const outputDir = process.argv[3] || path.join(process.cwd(), "content");

  if (!inputPath) {
    console.error("Uso: node scripts\\docx-to-md.js \"c:\\caminho\\arquivo.docx\" [pasta-saida]");
    process.exit(1);
  }

  try {
    await convertDocxToMarkdown(inputPath, outputDir);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();