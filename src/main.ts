import { readFileSync, writeFileSync } from "node:fs";
import {
  analisarConjunto,
  filtrarCenarios,
  validarConjunto,
  type Filtro,
} from "./laboratorio.ts";
import { CENARIOS_DEMO, imprimirResultado, resultadoDemo } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { servir, PORTA_PADRAO } from "./servidor.ts";

const VERSAO = "1.0.0";
const AJUDA = `ARA 993 — Pós-humanismo (laboratório ético conceitual)
Humanidade ampliada: ética, corpo e mente. Organiza cenários FICTÍCIOS de
ampliação, argumentos favoráveis, críticos e de cautela, lentes éticas
cobertas e quem poderia decidir. Sem veredito e sem recomendação.

Uso:
  ./bin/ara993 demo                        deliberação da demo (cenários fictícios)
  ./bin/ara993 analisar                    analisa os cenários da demo
  ./bin/ara993 analisar --arquivo exemplo/cenarios.json
                                           analisa seus cenários fictícios (JSON)
  ./bin/ara993 analisar [--dominio corpo|mente|sentidos|longevidade|identidade|trabalho]
                        [--lente autonomia|consentimento|justica|acesso|seguranca|identidade|reversibilidade|responsabilidade]
                        [--decisor a-propria-pessoa|familia|equipe-clinica|empregador|estado|comunidade|mercado]
  ./bin/ara993 grafico [arquivo]           barras SVG da demo (padrão: stdout)
  ./bin/ara993 serve [--porta N]           vitruviano web em 127.0.0.1:9930
  ./bin/ara993 --version                   versão
  ./bin/ara993 --help                      esta ajuda

Formato dos cenários (veja exemplo/cenarios.json):
  [{"id":"...","titulo":"...","dominio":"mente","descricao":"cenário fictício...",
    "reversibilidade":3,"afetados":["..."],"decisoresCandidatos":["a-propria-pessoa"],
    "argumentos":[{"lado":"favoravel|critico|cautela","lente":"autonomia",
                   "texto":"...","voz":"quem levanta"}],
    "perguntasAbertas":["...?"]}]
`;

function main(args: string[]): number {
  const [comando, ...resto] = args;
  try {
    switch (comando) {
      case undefined:
      case "--help":
      case "-h":
      case "help":
      case "ajuda":
        console.log(AJUDA);
        return 0;
      case "--version":
      case "version":
        console.log(`ara993 ${VERSAO}`);
        return 0;
      case "demo":
        imprimirResultado(resultadoDemo());
        return 0;
      case "analisar": {
        let cenarios = CENARIOS_DEMO;
        const filtro: Filtro = {};
        for (let i = 0; i < resto.length; i++) {
          const arg = resto[i];
          const valor = resto[i + 1];
          if (arg === "--arquivo" && valor) {
            cenarios = validarConjunto(JSON.parse(readFileSync(valor, "utf-8")));
            i++;
          } else if (arg === "--dominio" && valor) {
            filtro.dominio = valor;
            i++;
          } else if (arg === "--lente" && valor) {
            filtro.lente = valor;
            i++;
          } else if (arg === "--decisor" && valor) {
            filtro.decisor = valor;
            i++;
          } else {
            throw new Error(`argumento desconhecido ou sem valor: ${arg}`);
          }
        }
        const filtrados = filtrarCenarios(cenarios, filtro);
        if (filtrados.length === 0) {
          throw new Error("nenhum cenário fictício corresponde ao filtro");
        }
        imprimirResultado(analisarConjunto(filtrados));
        return 0;
      }
      case "grafico": {
        const svg = graficoSvg();
        if (resto[0]) writeFileSync(resto[0], svg);
        else process.stdout.write(svg);
        return 0;
      }
      case "serve": {
        let porta = PORTA_PADRAO;
        for (let i = 0; i < resto.length; i++) {
          if (resto[i] === "--porta" && resto[i + 1]) {
            porta = Number(resto[i + 1]);
            if (!Number.isInteger(porta) || porta <= 0) {
              throw new Error(`porta inválida: ${resto[i + 1]}`);
            }
            i++;
          } else {
            throw new Error(`argumento desconhecido: ${resto[i]}`);
          }
        }
        servir(porta);
        return 0;
      }
      default:
        console.error(`comando desconhecido: ${comando}\n`);
        console.error(AJUDA);
        return 1;
    }
  } catch (e) {
    console.error(`erro: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

process.exitCode = main(process.argv.slice(2));
