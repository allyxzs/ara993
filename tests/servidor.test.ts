import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor, PORTA_PADRAO } from "../src/servidor.ts";

let servidor: Server;
let baseUrl = "";

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  assert.ok(endereco && typeof endereco === "object");
  baseUrl = `http://127.0.0.1:${endereco.port}`;
});

after(async () => {
  await new Promise<void>((resolve) => servidor.close(() => resolve()));
});

test("porta padrão é 9930", () => {
  assert.equal(PORTA_PADRAO, 9930);
});

test("GET /api/health", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  const j = (await r.json()) as Record<string, unknown>;
  assert.equal(j.ok, true);
  assert.equal(j.agente, "ara993");
  assert.equal(j.porta, 9930);
});

test("GET /api/demo traz cenários fictícios rotulados, sem recomendação", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  assert.equal(r.status, 200);
  const j = (await r.json()) as {
    rotulo: string;
    totalCenarios: number;
    cenariosBrutos: unknown[];
    notaSemRecomendacao: string;
  };
  assert.match(j.rotulo, /cenários fictícios, sem recomendação/i);
  assert.equal(j.totalCenarios, 6);
  assert.equal(j.cenariosBrutos.length, 6);
  assert.match(j.notaSemRecomendacao, /não recomendam/);
});

test("POST /api/analisar com filtro e com cenários próprios", async () => {
  const r = await fetch(`${baseUrl}/api/analisar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ dominio: "mente" }),
  });
  assert.equal(r.status, 200);
  const j = (await r.json()) as { totalCenarios: number };
  assert.equal(j.totalCenarios, 2);

  const r2 = await fetch(`${baseUrl}/api/analisar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      cenarios: [
        {
          id: "x",
          titulo: "Hipótese X",
          dominio: "corpo",
          descricao: "Cenário fictício.",
          reversibilidade: 5,
          afetados: ["alguém"],
          decisoresCandidatos: ["a-propria-pessoa", "estado"],
          argumentos: [
            { lado: "favoravel", lente: "acesso", texto: "A favor.", voz: "voz a" },
            { lado: "critico", lente: "justica", texto: "Contra.", voz: "voz b" },
          ],
          perguntasAbertas: ["E depois?"],
        },
      ],
    }),
  });
  assert.equal(r2.status, 200);
  const j2 = (await r2.json()) as { totalCenarios: number; totalArgumentos: number };
  assert.equal(j2.totalCenarios, 1);
  assert.equal(j2.totalArgumentos, 2);
});

test("POST inválido e filtro sem resultado retornam 400", async () => {
  const r = await fetch(`${baseUrl}/api/analisar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cenarios: [{ id: "quebrado" }] }),
  });
  assert.equal(r.status, 400);
  const r2 = await fetch(`${baseUrl}/api/analisar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ dominio: "corpo", decisor: "mercado" }),
  });
  assert.equal(r2.status, 400);
});

test("página é o vitruviano com circuitos e próteses, rotulada", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.match(html, /Pós-Humanismo/);
  assert.match(html, /LABORATÓRIO ÉTICO CONCEITUAL/);
  assert.match(html, /vitruviano/i);
  assert.match(html, /data-dominio="mente"/);
  assert.match(html, /Quem poderia decidir/);
  assert.ok(!/https?:\/\/(?!127\.0\.0\.1)/.test(html), "sem recurso externo");
});

test("rota desconhecida 404 e método errado 405", async () => {
  assert.equal((await fetch(`${baseUrl}/nada`)).status, 404);
  assert.equal((await fetch(`${baseUrl}/api/demo`, { method: "POST" })).status, 405);
});
