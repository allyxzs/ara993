// Gráfico SVG determinístico gerado pelo próprio código: barras empilhadas
// dos argumentos registrados por cenário (favoráveis × críticos × cautelas).
// Contagem descritiva da deliberação — não é placar nem recomendação.
import { CENARIOS_DEMO } from "./demo.ts";
import { analisarConjunto } from "./laboratorio.ts";

function escapar(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function graficoSvg(): string {
  const r = analisarConjunto(CENARIOS_DEMO);
  const largura = 880;
  const margemEsq = 300;
  const margemDir = 70;
  const topo = 92;
  const alturaBarra = 30;
  const passo = 52;
  const altura = topo + r.cenarios.length * passo + 84;
  const maximo = Math.max(
    ...r.cenarios.map(
      (c) => c.contagemPorLado.favoravel + c.contagemPorLado.critico + c.contagemPorLado.cautela,
    ),
  );
  const escala = (largura - margemEsq - margemDir) / maximo;
  const cores = { favoravel: "#14665a", critico: "#9c3d2e", cautela: "#b87333" };
  const partes: string[] = [];
  partes.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}">`,
  );
  partes.push(`<rect width="${largura}" height="${altura}" fill="#f3e6c8"/>`);
  partes.push(
    `<rect x="10" y="10" width="${largura - 20}" height="${altura - 20}" fill="none" stroke="#4a3421" stroke-width="2"/>`,
  );
  partes.push(
    `<text x="36" y="44" font-family="Georgia, serif" font-size="23" fill="#4a3421">ARA 993 — Pós-humanismo: argumentos registrados por cenário fictício</text>`,
  );
  partes.push(
    `<text x="36" y="68" font-family="Georgia, serif" font-size="14" font-style="italic" fill="#6b4f35">Laboratório ético conceitual — contagem descritiva, sem veredito e sem recomendação</text>`,
  );
  r.cenarios.forEach((c, i) => {
    const y = topo + i * passo;
    partes.push(
      `<text x="${margemEsq - 14}" y="${y + 20}" text-anchor="end" font-family="Georgia, serif" font-size="14" fill="#4a3421">${escapar(c.titulo)}</text>`,
    );
    let x = margemEsq;
    for (const lado of ["favoravel", "critico", "cautela"] as const) {
      const n = c.contagemPorLado[lado];
      if (n === 0) continue;
      const w = Math.round(n * escala);
      partes.push(
        `<rect x="${x}" y="${y}" width="${w}" height="${alturaBarra}" fill="${cores[lado]}"/>`,
      );
      partes.push(
        `<text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#f8efdb">${n}</text>`,
      );
      x += w;
    }
    partes.push(
      `<text x="${x + 10}" y="${y + 20}" font-family="Georgia, serif" font-size="13" fill="#6b4f35">lentes ${Math.round(c.coberturaLentes * 100)}%</text>`,
    );
  });
  const legendaY = topo + r.cenarios.length * passo + 26;
  const legenda: [string, string][] = [
    ["favoráveis", cores.favoravel],
    ["críticos", cores.critico],
    ["cautelas", cores.cautela],
  ];
  legenda.forEach(([nome, cor], i) => {
    const x = margemEsq + i * 170;
    partes.push(`<rect x="${x}" y="${legendaY - 14}" width="18" height="18" fill="${cor}"/>`);
    partes.push(
      `<text x="${x + 26}" y="${legendaY}" font-family="Georgia, serif" font-size="14" fill="#4a3421">${nome}</text>`,
    );
  });
  partes.push("</svg>");
  return partes.join("\n") + "\n";
}
