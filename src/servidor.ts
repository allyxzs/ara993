import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { analisarConjunto, filtrarCenarios, validarConjunto } from "./laboratorio.ts";
import { CENARIOS_DEMO, resultadoDemo } from "./demo.ts";
import { PAGINA_HTML } from "./pagina.ts";

export const PORTA_PADRAO = 9930;

function json(res: ServerResponse, status: number, valor: unknown): void {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(valor));
}

async function lerCorpo(req: IncomingMessage): Promise<string> {
  const partes: Buffer[] = [];
  let total = 0;
  for await (const parte of req) {
    total += (parte as Buffer).length;
    if (total > 256 * 1024) throw new Error("corpo grande demais (máx. 256 KB)");
    partes.push(parte as Buffer);
  }
  return Buffer.concat(partes).toString("utf-8");
}

export function criarServidor(): Server {
  return createServer(async (req, res) => {
    const rota = (req.url ?? "/").split("?")[0];
    try {
      if (rota === "/" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
        res.end(PAGINA_HTML);
      } else if (rota === "/api/health" && req.method === "GET") {
        json(res, 200, { ok: true, agente: "ara993", nome: "Pós-humanismo", porta: PORTA_PADRAO });
      } else if (rota === "/api/demo" && req.method === "GET") {
        json(res, 200, resultadoDemo());
      } else if (rota === "/api/analisar" && req.method === "POST") {
        const corpo = JSON.parse(await lerCorpo(req)) as {
          cenarios?: unknown;
          dominio?: string;
          lente?: string;
          decisor?: string;
        };
        const base =
          corpo.cenarios === undefined ? CENARIOS_DEMO : validarConjunto(corpo.cenarios);
        const filtrados = filtrarCenarios(base, {
          dominio: corpo.dominio,
          lente: corpo.lente,
          decisor: corpo.decisor,
        });
        if (filtrados.length === 0) {
          json(res, 400, { erro: "nenhum cenário fictício corresponde ao filtro" });
          return;
        }
        json(res, 200, {
          cenariosBrutos: filtrados,
          ...analisarConjunto(filtrados),
        });
      } else if (
        rota === "/api/analisar" ||
        rota === "/api/demo" ||
        rota === "/api/health" ||
        rota === "/"
      ) {
        json(res, 405, { erro: "método não permitido" });
      } else {
        json(res, 404, { erro: "rota desconhecida" });
      }
    } catch (e) {
      json(res, 400, { erro: e instanceof Error ? e.message : String(e) });
    }
  });
}

export function servir(porta: number = PORTA_PADRAO): Server {
  const servidor = criarServidor();
  servidor.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 993 — laboratório ético conceitual em http://127.0.0.1:${porta} (só nesta máquina)`);
    console.log("Cenários fictícios, sem recomendação.");
  });
  return servidor;
}
