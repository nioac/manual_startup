import fs from "fs";
import path from "path";
import Link from "next/link";

// Helpers e tipos para CSV das timelines
type TimelineRow = {
  Mes: string;
  Fase: string;
  Objetivo: string;
  Principais_Entregaveis: string;
  Responsavel_Principal: string;
  Ferramentas_Sugeridas: string;
  Indicadores_Chave: string;
  Checkpoints_de_Qualidade: string;
  Riscos_e_RedFlags: string;
  Saida_para_Proxima_Fase: string;
};

function splitSemicolons(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
      cur += ch;
    } else if (ch === ";" && !inQuotes) {
      out.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function unquote(cell: string): string {
  let c = cell.trim();
  if (c.startsWith('"') && c.endsWith('"')) {
    c = c.slice(1, -1);
  }
  return c.trim();
}

function parseCSV(text: string): TimelineRow[] {
  const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
  if (lines.length === 0) return [];
  const headers = splitSemicolons(lines[0]).map(h => unquote(h));
  const rows: TimelineRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const parts = splitSemicolons(lines[i]).map(p => unquote(p));
    const rec: any = {};
    headers.forEach((h, idx) => { rec[h] = parts[idx] ?? ""; });
    rows.push(rec as TimelineRow);
  }
  return rows;
}

export default function HomePage() {
  const contentDir = path.join(process.cwd(), "content");
  const indexPath = path.join(contentDir, "_index.json");

  let items: { order: number; title: string; slug: string }[] = [];
  if (fs.existsSync(indexPath)) {
    try {
      items = JSON.parse(fs.readFileSync(indexPath, "utf8"));
    } catch {}
  }

  const firstItems = items.slice(0, 5);

  // Leitura das timelines
  const timelinesDir = path.join(process.cwd(), "timelines");
  const inicialPath = path.join(timelinesDir, "timeline_inicial_m0_m9.csv");
  const recorrentePath = path.join(timelinesDir, "timeline_recorrente_18m.csv");

  let inicialRows: TimelineRow[] = [];
  if (fs.existsSync(inicialPath)) {
    const txt = fs.readFileSync(inicialPath, "utf8");
    inicialRows = parseCSV(txt).sort((a, b) => {
      const ma = parseInt(a.Mes.replace(/[^0-9]/g, "")) || 0;
      const mb = parseInt(b.Mes.replace(/[^0-9]/g, "")) || 0;
      return ma - mb;
    });
  }

  let recorrenteRows: TimelineRow[] = [];
  if (fs.existsSync(recorrentePath)) {
    const txt = fs.readFileSync(recorrentePath, "utf8");
    recorrenteRows = parseCSV(txt).sort((a, b) => {
      const ma = parseInt(a.Mes.replace(/[^0-9]/g, "")) || 0;
      const mb = parseInt(b.Mes.replace(/[^0-9]/g, "")) || 0;
      return ma - mb;
    });
  }

  return (<main>
    <section className="bg-slate-50 border-b">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Guia Completo: da ideia ao Exit</h1>
        <p className="text-lg text-slate-600 mb-8 max-w-2xl">
          Um manual organizado para construir sua startup com clareza: do zero à escala, inspirado em um layout moderno e legível.
        </p>
        <div className="flex gap-3">
          <Link href="/manual" className="inline-flex items-center rounded-md bg-slate-900 text-white px-5 py-3 text-sm font-medium hover:bg-slate-800">Acessar o Manual</Link>
          <a href="#timelines" className="inline-flex items-center rounded-md border border-slate-300 px-5 py-3 text-sm font-medium hover:bg-white">Ver Timelines</a>
        </div>
      </div>
      </section>

      {/* Gráfico temporal: visão geral (moderno) */}
      <section id="grafico-temporal" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">Ritmo do projeto — visão geral</h2>
            <p className="text-slate-600 mt-2 max-w-2xl">
              Comparativo visual entre a fase inicial (M0–M9) e o ciclo recorrente (18 meses).
            </p>
          </div>
          <a href="#timelines" className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900">
            Ver fases detalhadas
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="opacity-80"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
        </div>

        <div className="relative rounded-2xl border border-slate-200 bg-white/70 shadow-sm overflow-hidden">
          {/* Fundo decorativo */}
          <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white,transparent_70%)]">
            <div className="absolute -inset-x-16 -top-24 h-40 bg-gradient-to-r from-indigo-500/10 via-emerald-500/10 to-transparent blur-2xl" />
          </div>

          <div className="p-5 sm:p-8">
            <div className="w-full overflow-x-auto">
              {(() => {
                const MAX = 18;
                const LEFT = 110;
                const RIGHT = 140;
                const INNER = 760;
                const WIDTH = LEFT + INNER + RIGHT;
                const HEIGHT = 240;
                const scale = (m: number) => LEFT + (m / MAX) * INNER;

                const initialMonths = 9; // M0–M9 (9 meses completos)
                const recurringMonths = 18;
                const ticks = [0, 3, 6, 9, 12, 15, 18];

                const lane1Y = 86; // centro da barra 1
                const lane2Y = 140; // centro da barra 2
                const barH = 16;
                const r = barH / 2;

                const endInitial = scale(initialMonths);
                const endRecurring = scale(recurringMonths);
                const safeRight = WIDTH - RIGHT + 8;
                const safeX = (x: number) => Math.min(x + 8, safeRight);

                return (
                  <svg
                    viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
                    preserveAspectRatio="xMidYMid meet"
                    role="img"
                    aria-label="Comparação entre fase inicial e ciclo recorrente"
                    className="w-full h-auto"
                  >
                    <defs>
                      <linearGradient id="gInitial" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#818CF8" />
                        <stop offset="100%" stopColor="#4F46E5" />
                      </linearGradient>
                      <linearGradient id="gRecurring" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#34D399" />
                        <stop offset="100%" stopColor="#10B981" />
                      </linearGradient>
                      <filter id="softGlow" x="-20%" y="-200%" width="140%" height="500%">
                        <feGaussianBlur stdDeviation="8" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Grid de fundo (linhas verticais nas marcações) */}
                    {ticks.map((t) => (
                      <line key={`grid-${t}`} x1={scale(t)} y1={40} x2={scale(t)} y2={190} stroke="#E2E8F0" strokeWidth={1} strokeDasharray="3 6" />
                    ))}

                    {/* Trilhas (tracks) */}
                    <rect x={LEFT} y={lane1Y - r} width={INNER} height={barH} rx={r} fill="#F1F5F9" />
                    <rect x={LEFT} y={lane2Y - r} width={INNER} height={barH} rx={r} fill="#F1F5F9" />

                    {/* Barra Inicial */}
                    <g className="group">
                      {/* Glow */}
                      <rect x={LEFT} y={lane1Y - r} width={endInitial - LEFT} height={barH} rx={r} fill="#6366F1" opacity={0.25} filter="url(#softGlow)" />
                      {/* Fill */}
                      <rect x={LEFT} y={lane1Y - r} width={endInitial - LEFT} height={barH} rx={r} fill="url(#gInitial)" />
                      {/* Labels */}
                      <text x={LEFT - 14} y={lane1Y + 4} textAnchor="end" fontSize={12} fill="#334155">Inicial</text>
                      {/* Duração */}
                      <g className="opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <rect x={safeX(endInitial)} y={lane1Y - 18} width={64} height={20} rx={10} fill="#EEF2FF" stroke="#C7D2FE" />
                        <text x={safeX(endInitial) + 32} y={lane1Y - 4} textAnchor="middle" fontSize={11} fill="#4338CA">9 meses</text>
                      </g>
                    </g>
                    {/* Barra Recorrente */}
                    <g className="group">
                      {/* Glow */}
                      <rect x={LEFT} y={lane2Y - r} width={endRecurring - LEFT} height={barH} rx={r} fill="#10B981" opacity={0.25} filter="url(#softGlow)" />
                      {/* Fill */}
                      <rect x={LEFT} y={lane2Y - r} width={endRecurring - LEFT} height={barH} rx={r} fill="url(#gRecurring)" />
                      {/* Labels */}
                      <text x={LEFT - 14} y={lane2Y + 4} textAnchor="end" fontSize={12} fill="#334155">Ciclo recorrente</text>
                      {/* Duração */}
                      <g className="opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <rect x={safeX(endRecurring)} y={lane2Y - 18} width={70} height={20} rx={10} fill="#ECFDF5" stroke="#A7F3D0" />
                        <text x={safeX(endRecurring) + 35} y={lane2Y - 4} textAnchor="middle" fontSize={11} fill="#047857">18 meses</text>
                      </g>
                    </g>
                    {/* Eixo e marcações */}
                    <line x1={LEFT} y1={190} x2={WIDTH - RIGHT} y2={190} stroke="#CBD5E1" strokeWidth={1} />
                    {ticks.map((t) => (
                      <g key={`tick-${t}`}>
                        <line x1={scale(t)} y1={186} x2={scale(t)} y2={194} stroke="#CBD5E1" strokeWidth={1} />
                        {/* chip do label */}
                        <rect x={scale(t) - 16} y={198} width={32} height={18} rx={9} fill="#F8FAFC" stroke="#E2E8F0" />
                        <text x={scale(t)} y={210.5} textAnchor="middle" fontSize={11} fill="#475569">{t}m</text>
                      </g>
                    ))}

                    {/* Rótulo do eixo */}
                    <text x={LEFT - 14} y={190} textAnchor="end" fontSize={11} fill="#64748B">Meses</text>
                  </svg>
                );
              })()}
            </div>

            {/* Legenda */}
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-700">
              <div className="inline-flex items-center gap-2">
                <span className="inline-block w-4 h-4 rounded-full" style={{ background: "linear-gradient(90deg,#818CF8,#4F46E5)" }} />
                Inicial (M0–M9)
              </div>
              <div className="inline-flex items-center gap-2">
                <span className="inline-block w-4 h-4 rounded-full" style={{ background: "linear-gradient(90deg,#34D399,#10B981)" }} />
                Ciclo recorrente (18 meses)
              </div>
            </div>
          </div>

          {/* Hover controlado por Tailwind (group-hover) nos grupos SVG; nenhum styled-jsx aqui */}
         </div>
      </section>

      {/* Timelines */}
      <section id="timelines" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold mb-6">Timelines do Projeto</h2>
        <div className="space-y-10">
          <div>
            <h3 className="text-xl font-semibold mb-4">Linha do tempo inicial (M0–M9)</h3>
            {inicialRows.length === 0 ? (
              <p className="text-slate-600">Arquivo <code className="bg-slate-100 px-1 py-0.5 rounded">timelines/timeline_inicial_m0_m9.csv</code> não encontrado.</p>
            ) : (
              <ol className="space-y-4">
                {inicialRows.map((row) => (
                  <li key={row.Mes} className="border rounded p-4">
                    <div className="flex items-start gap-3">
                      <span className="inline-flex items-center justify-center rounded-full bg-slate-900 text-white text-xs font-semibold w-10 h-10">{row.Mes}</span>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold">{row.Fase}</h4>
                        <p className="text-slate-600 mt-1">{row.Objetivo}</p>
                        <details className="mt-3">
                          <summary className="cursor-pointer text-sm text-blue-600 hover:underline">Ver detalhes</summary>
                          <div className="mt-3 space-y-2 text-sm">
                            <div><span className="font-medium text-slate-700">Principais Entregáveis: </span>{row.Principais_Entregaveis}</div>
                            <div><span className="font-medium text-slate-700">Responsável Principal: </span>{row.Responsavel_Principal}</div>
                            <div><span className="font-medium text-slate-700">Ferramentas Sugeridas: </span>{row.Ferramentas_Sugeridas}</div>
                            <div><span className="font-medium text-slate-700">Indicadores-Chave: </span>{row.Indicadores_Chave}</div>
                            <div><span className="font-medium text-slate-700">Checkpoints de Qualidade: </span>{row.Checkpoints_de_Qualidade}</div>
                            <div><span className="font-medium text-slate-700">Riscos & Red Flags: </span>{row.Riscos_e_RedFlags}</div>
                            <div><span className="font-medium text-slate-700">Saída para Próxima Fase: </span>{row.Saida_para_Proxima_Fase}</div>
                          </div>
                        </details>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Ciclo recorrente (18 meses)</h3>
            {recorrenteRows.length === 0 ? (
              <p className="text-slate-600">Arquivo <code className="bg-slate-100 px-1 py-0.5 rounded">timelines/timeline_recorrente_18m.csv</code> não encontrado.</p>
            ) : (
              <ol className="space-y-4">
                {recorrenteRows.map((row) => (
                  <li key={row.Mes} className="border rounded p-4">
                    <div className="flex items-start gap-3">
                      <span className="inline-flex items-center justify-center rounded-full bg-slate-900 text-white text-xs font-semibold w-10 h-10">{row.Mes}</span>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold">{row.Fase}</h4>
                        <p className="text-slate-600 mt-1">{row.Objetivo}</p>
                        <details className="mt-3">
                          <summary className="cursor-pointer text-sm text-blue-600 hover:underline">Ver detalhes</summary>
                          <div className="mt-3 space-y-2 text-sm">
                            <div><span className="font-medium text-slate-700">Principais Entregáveis: </span>{row.Principais_Entregaveis}</div>
                            <div><span className="font-medium text-slate-700">Responsável Principal: </span>{row.Responsavel_Principal}</div>
                            <div><span className="font-medium text-slate-700">Ferramentas Sugeridas: </span>{row.Ferramentas_Sugeridas}</div>
                            <div><span className="font-medium text-slate-700">Indicadores-Chave: </span>{row.Indicadores_Chave}</div>
                            <div><span className="font-medium text-slate-700">Checkpoints de Qualidade: </span>{row.Checkpoints_de_Qualidade}</div>
                            <div><span className="font-medium text-slate-700">Riscos & Red Flags: </span>{row.Riscos_e_RedFlags}</div>
                            <div><span className="font-medium text-slate-700">Saída para Próxima Fase: </span>{row.Saida_para_Proxima_Fase}</div>
                          </div>
                        </details>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}