// ARA 993 — Pós-humanismo: laboratório ético conceitual.
// Núcleo puro e testável: organiza cenários FICTÍCIOS de ampliação humana,
// os argumentos favoráveis, críticos e de cautela, as lentes éticas cobertas
// e quem poderia decidir. Descreve a deliberação registrada — nunca emite
// veredito, nota de mérito nem recomendação sobre ampliar ou não o corpo/mente.

export const ROTULO =
  "LABORATÓRIO ÉTICO CONCEITUAL — cenários fictícios, sem recomendação";
export const NOTA_SEM_RECOMENDACAO =
  "As contagens descrevem apenas o que foi registrado na deliberação. " +
  "Não são veredito, não medem o mérito do cenário e não recomendam adotar, " +
  "recusar ou procurar qualquer ampliação corporal ou mental.";

export const DOMINIOS = [
  "corpo",
  "mente",
  "sentidos",
  "longevidade",
  "identidade",
  "trabalho",
] as const;
export type Dominio = (typeof DOMINIOS)[number];

export const LADOS = ["favoravel", "critico", "cautela"] as const;
export type Lado = (typeof LADOS)[number];
export const ROTULO_LADO: Record<Lado, string> = {
  favoravel: "Argumentos favoráveis",
  critico: "Argumentos críticos",
  cautela: "Cautelas e condições",
};

export const LENTES = [
  "autonomia",
  "consentimento",
  "justica",
  "acesso",
  "seguranca",
  "identidade",
  "reversibilidade",
  "responsabilidade",
] as const;
export type Lente = (typeof LENTES)[number];
export const ROTULO_LENTE: Record<Lente, string> = {
  autonomia: "Autonomia",
  consentimento: "Consentimento",
  justica: "Justiça",
  acesso: "Acesso",
  seguranca: "Segurança",
  identidade: "Identidade",
  reversibilidade: "Reversibilidade",
  responsabilidade: "Responsabilidade",
};

export const DECISORES = [
  "a-propria-pessoa",
  "familia",
  "equipe-clinica",
  "empregador",
  "estado",
  "comunidade",
  "mercado",
] as const;
export type Decisor = (typeof DECISORES)[number];
export const ROTULO_DECISOR: Record<Decisor, string> = {
  "a-propria-pessoa": "A própria pessoa",
  familia: "Família",
  "equipe-clinica": "Equipe clínica",
  empregador: "Empregador",
  estado: "Estado / regulação",
  comunidade: "Comunidade afetada",
  mercado: "Mercado / fornecedor",
};

export interface Argumento {
  lado: Lado;
  lente: Lente;
  texto: string;
  voz: string; // quem levanta o argumento, em termos genéricos
}

export interface Cenario {
  id: string;
  titulo: string;
  dominio: Dominio;
  descricao: string; // sempre fictícia/hipotética
  reversibilidade: number; // 0 (irreversível no cenário) a 5 (desfaz-se fácil)
  afetados: string[];
  decisoresCandidatos: Decisor[];
  argumentos: Argumento[];
  perguntasAbertas: string[];
}

export interface Tensao {
  lente: Lente;
  rotulo: string;
  favoraveis: number;
  criticos: number;
}

export interface AnaliseCenario {
  id: string;
  titulo: string;
  dominio: Dominio;
  rotulo: string;
  contagemPorLado: Record<Lado, number>;
  contagemPorLente: Record<Lente, number>;
  lentesPresentes: Lente[];
  lentesAusentes: Lente[];
  coberturaLentes: number; // 0..1, fração das lentes com algum argumento
  tensoes: Tensao[];
  equilibrio: { favoraveis: number; criticos: number; diferenca: number; nota: string };
  quemDecide: { decisor: Decisor; rotulo: string }[];
  afetados: string[];
  reversibilidade: number;
  perguntasAbertas: string[];
  lacunas: string[];
  indiceDeliberacao: number; // 0..100, completude do registro, não mérito
  notaIndice: string;
}

export interface AnaliseConjunto {
  rotulo: string;
  notaSemRecomendacao: string;
  totalCenarios: number;
  totalArgumentos: number;
  porDominio: Record<string, number>;
  porLado: Record<Lado, number>;
  porLente: Record<Lente, number>;
  mapaQuemDecide: { decisor: Decisor; rotulo: string; cenarios: number; ids: string[] }[];
  lentesMenosCobertas: { lente: Lente; rotulo: string; argumentos: number }[];
  perguntasAbertasTotais: number;
  cenarios: AnaliseCenario[];
}

function ehUmDe<T extends readonly string[]>(lista: T, valor: unknown): valor is T[number] {
  return typeof valor === "string" && (lista as readonly string[]).includes(valor);
}

function textoObrigatorio(valor: unknown, campo: string): string {
  if (typeof valor !== "string" || valor.trim() === "") {
    throw new Error(`campo '${campo}' obrigatório (texto não vazio)`);
  }
  return valor.trim();
}

function listaTextos(valor: unknown, campo: string): string[] {
  if (!Array.isArray(valor)) throw new Error(`campo '${campo}' deve ser uma lista`);
  return valor.map((v, i) => textoObrigatorio(v, `${campo}[${i}]`));
}

/** Valida e normaliza um cenário vindo de JSON. Lança Error com o motivo. */
export function validarCenario(bruto: unknown): Cenario {
  if (typeof bruto !== "object" || bruto === null) {
    throw new Error("cenário deve ser um objeto JSON");
  }
  const c = bruto as Record<string, unknown>;
  const id = textoObrigatorio(c.id, "id");
  const titulo = textoObrigatorio(c.titulo, "titulo");
  if (!ehUmDe(DOMINIOS, c.dominio)) {
    throw new Error(`dominio inválido: ${String(c.dominio)} (use ${DOMINIOS.join(", ")})`);
  }
  const descricao = textoObrigatorio(c.descricao, "descricao");
  const rev = c.reversibilidade;
  if (typeof rev !== "number" || !Number.isInteger(rev) || rev < 0 || rev > 5) {
    throw new Error("reversibilidade deve ser inteiro de 0 a 5");
  }
  const afetados = listaTextos(c.afetados ?? [], "afetados");
  if (!Array.isArray(c.decisoresCandidatos) || c.decisoresCandidatos.length === 0) {
    throw new Error("decisoresCandidatos deve listar ao menos um candidato a decidir");
  }
  const decisores: Decisor[] = [];
  for (const d of c.decisoresCandidatos) {
    if (!ehUmDe(DECISORES, d)) {
      throw new Error(`decisor inválido: ${String(d)} (use ${DECISORES.join(", ")})`);
    }
    if (!decisores.includes(d)) decisores.push(d);
  }
  if (!Array.isArray(c.argumentos) || c.argumentos.length === 0) {
    throw new Error("argumentos deve listar ao menos um argumento");
  }
  const argumentos: Argumento[] = c.argumentos.map((a, i) => {
    if (typeof a !== "object" || a === null) throw new Error(`argumentos[${i}] deve ser objeto`);
    const arg = a as Record<string, unknown>;
    if (!ehUmDe(LADOS, arg.lado)) {
      throw new Error(`argumentos[${i}].lado inválido: ${String(arg.lado)} (use ${LADOS.join(", ")})`);
    }
    if (!ehUmDe(LENTES, arg.lente)) {
      throw new Error(`argumentos[${i}].lente inválida: ${String(arg.lente)} (use ${LENTES.join(", ")})`);
    }
    return {
      lado: arg.lado,
      lente: arg.lente,
      texto: textoObrigatorio(arg.texto, `argumentos[${i}].texto`),
      voz: textoObrigatorio(arg.voz, `argumentos[${i}].voz`),
    };
  });
  const perguntasAbertas = listaTextos(c.perguntasAbertas ?? [], "perguntasAbertas");
  return {
    id,
    titulo,
    dominio: c.dominio,
    descricao,
    reversibilidade: rev,
    afetados,
    decisoresCandidatos: decisores,
    argumentos,
    perguntasAbertas,
  };
}

export function validarConjunto(bruto: unknown): Cenario[] {
  if (!Array.isArray(bruto) || bruto.length === 0) {
    throw new Error("esperada uma lista não vazia de cenários");
  }
  const cenarios = bruto.map(validarCenario);
  const vistos = new Set<string>();
  for (const c of cenarios) {
    if (vistos.has(c.id)) throw new Error(`id de cenário duplicado: ${c.id}`);
    vistos.add(c.id);
  }
  return cenarios;
}

function zerosLado(): Record<Lado, number> {
  return { favoravel: 0, critico: 0, cautela: 0 };
}
function zerosLente(): Record<Lente, number> {
  const r = {} as Record<Lente, number>;
  for (const l of LENTES) r[l] = 0;
  return r;
}
const arred3 = (n: number): number => Math.round(n * 1000) / 1000;

/** Descreve a deliberação registrada num cenário. Sem veredito. */
export function analisarCenario(cenario: Cenario): AnaliseCenario {
  const porLado = zerosLado();
  const porLente = zerosLente();
  const favPorLente = zerosLente();
  const critPorLente = zerosLente();
  for (const a of cenario.argumentos) {
    porLado[a.lado] += 1;
    porLente[a.lente] += 1;
    if (a.lado === "favoravel") favPorLente[a.lente] += 1;
    if (a.lado === "critico") critPorLente[a.lente] += 1;
  }
  const presentes = LENTES.filter((l) => porLente[l] > 0);
  const ausentes = LENTES.filter((l) => porLente[l] === 0);
  const tensoes: Tensao[] = LENTES.filter(
    (l) => favPorLente[l] > 0 && critPorLente[l] > 0,
  ).map((l) => ({
    lente: l,
    rotulo: ROTULO_LENTE[l],
    favoraveis: favPorLente[l],
    criticos: critPorLente[l],
  }));

  const lacunas: string[] = [];
  if (porLado.favoravel === 0) lacunas.push("nenhum argumento favorável registrado");
  if (porLado.critico === 0) lacunas.push("nenhum argumento crítico registrado");
  if (porLado.cautela === 0) lacunas.push("nenhuma cautela ou condição registrada");
  for (const l of ausentes) lacunas.push(`lente sem argumento: ${ROTULO_LENTE[l]}`);
  if (cenario.decisoresCandidatos.length === 1) {
    lacunas.push("só um candidato a decidir foi considerado");
  }
  if (cenario.perguntasAbertas.length === 0) lacunas.push("nenhuma pergunta aberta registrada");
  if (cenario.reversibilidade <= 1 && porLente.reversibilidade === 0) {
    lacunas.push("reversibilidade baixa no cenário, mas a lente reversibilidade não foi debatida");
  }
  if (cenario.afetados.length === 0) lacunas.push("nenhum grupo afetado foi nomeado");

  const cobertura = presentes.length / LENTES.length;
  const indice = Math.round(
    50 * cobertura +
      20 * (Math.min(cenario.decisoresCandidatos.length, 4) / 4) +
      15 * (Math.min(cenario.perguntasAbertas.length, 3) / 3) +
      15 * (porLado.favoravel > 0 && porLado.critico > 0 ? 1 : 0),
  );

  return {
    id: cenario.id,
    titulo: cenario.titulo,
    dominio: cenario.dominio,
    rotulo: ROTULO,
    contagemPorLado: porLado,
    contagemPorLente: porLente,
    lentesPresentes: presentes,
    lentesAusentes: ausentes,
    coberturaLentes: arred3(cobertura),
    tensoes,
    equilibrio: {
      favoraveis: porLado.favoravel,
      criticos: porLado.critico,
      diferenca: porLado.favoravel - porLado.critico,
      nota: "contagem descritiva dos argumentos registrados — não é veredito nem placar",
    },
    quemDecide: cenario.decisoresCandidatos.map((d) => ({
      decisor: d,
      rotulo: ROTULO_DECISOR[d],
    })),
    afetados: cenario.afetados,
    reversibilidade: cenario.reversibilidade,
    perguntasAbertas: cenario.perguntasAbertas,
    lacunas,
    indiceDeliberacao: indice,
    notaIndice:
      "completude da deliberação registrada (lentes, decisores, perguntas, dois lados) — não mede mérito do cenário",
  };
}

/** Panorama de um conjunto de cenários fictícios. Sem recomendação. */
export function analisarConjunto(cenarios: Cenario[]): AnaliseConjunto {
  if (cenarios.length === 0) throw new Error("conjunto vazio de cenários");
  const analises = cenarios.map(analisarCenario);
  const porDominio: Record<string, number> = {};
  const porLado = zerosLado();
  const porLente = zerosLente();
  let totalArgumentos = 0;
  let perguntas = 0;
  const mapa = new Map<Decisor, string[]>();
  for (const c of cenarios) {
    porDominio[c.dominio] = (porDominio[c.dominio] ?? 0) + 1;
    totalArgumentos += c.argumentos.length;
    perguntas += c.perguntasAbertas.length;
    for (const a of c.argumentos) {
      porLado[a.lado] += 1;
      porLente[a.lente] += 1;
    }
    for (const d of c.decisoresCandidatos) {
      const ids = mapa.get(d) ?? [];
      ids.push(c.id);
      mapa.set(d, ids);
    }
  }
  const mapaQuemDecide = DECISORES.filter((d) => mapa.has(d)).map((d) => ({
    decisor: d,
    rotulo: ROTULO_DECISOR[d],
    cenarios: (mapa.get(d) as string[]).length,
    ids: mapa.get(d) as string[],
  })).sort((a, b) => b.cenarios - a.cenarios || a.decisor.localeCompare(b.decisor));

  const lentesMenosCobertas = LENTES.map((l) => ({
    lente: l,
    rotulo: ROTULO_LENTE[l],
    argumentos: porLente[l],
  })).sort((a, b) => a.argumentos - b.argumentos || a.lente.localeCompare(b.lente));

  return {
    rotulo: ROTULO,
    notaSemRecomendacao: NOTA_SEM_RECOMENDACAO,
    totalCenarios: cenarios.length,
    totalArgumentos,
    porDominio,
    porLado,
    porLente,
    mapaQuemDecide,
    lentesMenosCobertas,
    perguntasAbertasTotais: perguntas,
    cenarios: analises,
  };
}

export interface Filtro {
  dominio?: string;
  lente?: string;
  decisor?: string;
}

export function filtrarCenarios(cenarios: Cenario[], filtro: Filtro): Cenario[] {
  if (filtro.dominio !== undefined && !ehUmDe(DOMINIOS, filtro.dominio)) {
    throw new Error(`dominio inválido: ${filtro.dominio} (use ${DOMINIOS.join(", ")})`);
  }
  if (filtro.lente !== undefined && !ehUmDe(LENTES, filtro.lente)) {
    throw new Error(`lente inválida: ${filtro.lente} (use ${LENTES.join(", ")})`);
  }
  if (filtro.decisor !== undefined && !ehUmDe(DECISORES, filtro.decisor)) {
    throw new Error(`decisor inválido: ${filtro.decisor} (use ${DECISORES.join(", ")})`);
  }
  return cenarios.filter(
    (c) =>
      (filtro.dominio === undefined || c.dominio === filtro.dominio) &&
      (filtro.lente === undefined || c.argumentos.some((a) => a.lente === filtro.lente)) &&
      (filtro.decisor === undefined ||
        c.decisoresCandidatos.includes(filtro.decisor as Decisor)),
  );
}
