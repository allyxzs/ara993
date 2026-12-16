import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  analisarCenario,
  analisarConjunto,
  filtrarCenarios,
  validarCenario,
  validarConjunto,
  ROTULO,
  type Cenario,
} from "../src/laboratorio.ts";
import { CENARIOS_DEMO, resultadoDemo } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";

const base: Cenario = {
  id: "teste",
  titulo: "Cenário de teste",
  dominio: "corpo",
  descricao: "Cenário fictício para teste.",
  reversibilidade: 1,
  afetados: ["grupo afetado"],
  decisoresCandidatos: ["a-propria-pessoa"],
  argumentos: [
    { lado: "favoravel", lente: "autonomia", texto: "A favor.", voz: "voz a" },
    { lado: "critico", lente: "autonomia", texto: "Contra.", voz: "voz b" },
  ],
  perguntasAbertas: [],
};

test("validação aceita cenário bem formado e normaliza textos", () => {
  const c = validarCenario({ ...base, titulo: "  Título  " });
  assert.equal(c.titulo, "Título");
  assert.equal(c.argumentos.length, 2);
});

test("validação rejeita domínio, lente, lado e decisor inválidos", () => {
  assert.throws(() => validarCenario({ ...base, dominio: "espaco" }), /dominio inválido/);
  assert.throws(
    () =>
      validarCenario({
        ...base,
        argumentos: [{ lado: "favoravel", lente: "sorte", texto: "x", voz: "y" }],
      }),
    /lente inválida/,
  );
  assert.throws(
    () =>
      validarCenario({
        ...base,
        argumentos: [{ lado: "talvez", lente: "autonomia", texto: "x", voz: "y" }],
      }),
    /lado inválido/,
  );
  assert.throws(
    () => validarCenario({ ...base, decisoresCandidatos: ["vizinho"] }),
    /decisor inválido/,
  );
  assert.throws(() => validarCenario({ ...base, reversibilidade: 9 }), /reversibilidade/);
  assert.throws(() => validarCenario({ ...base, argumentos: [] }), /argumentos/);
});

test("conjunto rejeita ids duplicados e lista vazia", () => {
  assert.throws(() => validarConjunto([base, base]), /duplicado/);
  assert.throws(() => validarConjunto([]), /não vazia/);
});

test("análise conta lados, cobertura e tensão na mesma lente", () => {
  const a = analisarCenario(base);
  assert.equal(a.rotulo, ROTULO);
  assert.deepEqual(a.contagemPorLado, { favoravel: 1, critico: 1, cautela: 0 });
  assert.equal(a.coberturaLentes, 0.125);
  assert.equal(a.lentesAusentes.length, 7);
  assert.deepEqual(a.tensoes, [
    { lente: "autonomia", rotulo: "Autonomia", favoraveis: 1, criticos: 1 },
  ]);
  assert.equal(a.equilibrio.diferenca, 0);
  assert.match(a.equilibrio.nota, /não é veredito/);
});

test("lacunas apontam cautela ausente, decisor único e reversibilidade não debatida", () => {
  const a = analisarCenario(base);
  assert.ok(a.lacunas.some((l) => l.includes("nenhuma cautela")));
  assert.ok(a.lacunas.some((l) => l.includes("só um candidato")));
  assert.ok(a.lacunas.some((l) => l.includes("reversibilidade baixa")));
  assert.ok(a.lacunas.some((l) => l.includes("nenhuma pergunta aberta")));
});

test("índice de deliberação mede completude, não mérito", () => {
  const pobre = analisarCenario(base).indiceDeliberacao;
  const rico = analisarCenario(CENARIOS_DEMO[0]).indiceDeliberacao;
  assert.ok(rico > pobre);
  assert.ok(rico <= 100 && pobre >= 0);
  assert.match(analisarCenario(base).notaIndice, /não mede mérito/);
});

test("conjunto monta mapa de quem decide e lentes menos cobertas", () => {
  const r = analisarConjunto(CENARIOS_DEMO);
  assert.equal(r.totalCenarios, 6);
  assert.equal(r.totalArgumentos, 33);
  assert.match(r.notaSemRecomendacao, /não recomendam/);
  const pessoa = r.mapaQuemDecide.find((m) => m.decisor === "a-propria-pessoa");
  assert.equal(pessoa?.cenarios, 6);
  assert.equal(r.lentesMenosCobertas.length, 8);
  assert.ok(r.lentesMenosCobertas[0].argumentos <= r.lentesMenosCobertas[7].argumentos);
  assert.equal(r.perguntasAbertasTotais, 15);
});

test("demo é determinística e todo cenário tem os três lados", () => {
  assert.equal(JSON.stringify(resultadoDemo()), JSON.stringify(resultadoDemo()));
  for (const c of CENARIOS_DEMO) {
    const lados = new Set(c.argumentos.map((a) => a.lado));
    assert.deepEqual([...lados].sort(), ["cautela", "critico", "favoravel"], c.id);
    assert.ok(c.perguntasAbertas.length >= 2, c.id);
    assert.match(c.descricao, /fictício|hipotétic/i, c.id);
  }
});

test("nenhuma saída traz campo de recomendação ou veredito", () => {
  const texto = JSON.stringify(resultadoDemo());
  assert.ok(!/"recomendacao"\s*:/.test(texto));
  assert.ok(!/"veredito"\s*:/.test(texto));
  assert.match(texto, /sem recomendação/i);
});

test("filtros por domínio, lente e decisor", () => {
  assert.equal(filtrarCenarios(CENARIOS_DEMO, { dominio: "mente" }).length, 2);
  assert.ok(filtrarCenarios(CENARIOS_DEMO, { lente: "justica" }).length >= 2);
  assert.equal(filtrarCenarios(CENARIOS_DEMO, { decisor: "empregador" }).length, 2);
  assert.throws(() => filtrarCenarios(CENARIOS_DEMO, { dominio: "lua" }), /dominio inválido/);
  assert.throws(() => filtrarCenarios(CENARIOS_DEMO, { lente: "sorte" }), /lente inválida/);
});

test("exemplo JSON do repositório é válido e analisável", () => {
  const bruto = JSON.parse(readFileSync("exemplo/cenarios.json", "utf-8")) as unknown;
  const cenarios = validarConjunto(bruto);
  assert.equal(cenarios.length, 2);
  const r = analisarConjunto(cenarios);
  assert.equal(r.totalArgumentos, 8);
});

test("grafico SVG é determinístico e rotulado sem recomendação", () => {
  const a = graficoSvg();
  assert.equal(a, graficoSvg());
  assert.match(a, /^<svg /);
  assert.match(a, /sem veredito e sem recomendação/);
  assert.match(a, /Prótese de memória externa/);
});
