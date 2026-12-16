# ARA 993 — Pós-humanismo

![ARA 993 em ação: o vitruviano redesenhado acendendo nós do corpo e abrindo as colunas de argumentos](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 993: figura vitruviana com próteses de cobre e circuitos dentro de círculo e quadrado" width="180">

**Humanidade ampliada: ética, corpo e mente — um laboratório para deliberar antes de concluir.**

> **LABORATÓRIO ÉTICO CONCEITUAL — cenários fictícios, sem recomendação.**
> Nenhum cenário deste agente descreve produto, tratamento ou procedimento
> real. As contagens descrevem apenas o que foi registrado na deliberação:
> não são veredito, não medem o mérito de cenário algum e **não recomendam
> adotar, recusar ou procurar qualquer ampliação corporal ou mental**. Este
> agente não substitui debate público, comitê de ética, profissional de
> saúde nem assessoria jurídica.

O ARA 993, da família 9xx (Inteligência & Pesquisa), é uma ferramenta
**local e privada** para organizar a conversa sobre pós-humanismo: para cada
cenário fictício de ampliação — memória externa, visão além do espectro
visível, exoesqueleto de força, interface de pensamento, longevidade
hipotética, avatar corporal — ele registra os **argumentos favoráveis,
críticos e as cautelas**, classifica cada um numa **lente ética**, aponta
**tensões** (a mesma lente puxando para os dois lados), lista as **lentes
ainda sem argumento**, nomeia **quem seria afetado**, mapeia **quem poderia
decidir** e guarda as **perguntas abertas**. O que ele entrega é a
deliberação mais completa e honesta — a conclusão continua sendo das pessoas.

## A interface: o vitruviano redesenhado

A página é uma prancha em pergaminho: o Homem Vitruviano redesenhado com
**braço e perna de prótese em cobre articulado** e **trilhas de circuito
verde-azuladas** saindo da cabeça, do peito e da mão, dentro do círculo e do
quadrado clássicos. Os nós do corpo (mente, sentidos, corpo, trabalho,
longevidade, identidade) são clicáveis e filtram os cenários; ao lado, as
anotações de margem mostram as três colunas de argumentos, os selos de
"quem poderia decidir", as lentes ausentes e as perguntas abertas.

![Print da prancha do ARA 993](assets/print.png)

## O que ele calcula (e o que ele se recusa a calcular)

Para cada cenário fictício:

- **Contagem por lado** — favoráveis × críticos × cautelas, como descrição
  do registro, explicitamente **sem placar e sem veredito**;
- **Cobertura de lentes** — fração das 8 lentes (autonomia, consentimento,
  justiça, acesso, segurança, identidade, reversibilidade, responsabilidade)
  com ao menos um argumento, e quais ficaram de fora;
- **Tensões** — lentes em que há argumento favorável e crítico ao mesmo tempo;
- **Quem decide** — candidatos a decidir (a própria pessoa, família, equipe
  clínica, empregador, estado/regulação, comunidade afetada, mercado) e, no
  conjunto, em quantos cenários cada um aparece;
- **Lacunas da deliberação** — lado sem argumento, decisor único considerado,
  reversibilidade baixa sem debate da lente, nenhuma pergunta aberta etc.;
- **Índice de deliberação registrada (0–100)** — completude do registro
  (lentes cobertas, diversidade de decisores, perguntas abertas, dois lados
  presentes). Mede o quanto se deliberou, **nunca o mérito do cenário**.

Não existe campo de recomendação, nota de aprovação ou ranking de cenários —
há um teste que garante isso.

## Demo (saída real, determinística e offline)

```console
$ ./bin/ara993 demo
ARA 993 — Pós-humanismo · laboratório ético conceitual
LABORATÓRIO ÉTICO CONCEITUAL — cenários fictícios, sem recomendação
6 cenários fictícios · 33 argumentos · 15 perguntas abertas

[memoria-externa] Prótese de memória externa consultável (mente)
  Argumentos favoráveis: 2 · Argumentos críticos: 3 · Cautelas e condições: 1
  cobertura de lentes: 50% · índice de deliberação registrada: 70/100 (completude, não mérito)
  quem poderia decidir: A própria pessoa, Família, Estado / regulação
  tensões na mesma lente: Autonomia (1×1), Identidade (1×1)
  lentes ainda sem argumento: justica, acesso, seguranca, responsabilidade

[exoesqueleto-laboral] Exoesqueleto de força no trabalho (trabalho)
  Argumentos favoráveis: 2 · Argumentos críticos: 2 · Cautelas e condições: 2
  cobertura de lentes: 63% · índice de deliberação registrada: 81/100 (completude, não mérito)
  quem poderia decidir: Empregador, A própria pessoa, Estado / regulação, Comunidade afetada
  tensões na mesma lente: Segurança (1×1)
  lentes ainda sem argumento: consentimento, identidade, reversibilidade

Mapa de quem decide (em quantos cenários cada candidato aparece):
  A própria pessoa: 6
  Estado / regulação: 5
  Comunidade afetada: 3
  Empregador: 2
  Mercado / fornecedor: 2
  Equipe clínica: 1
  Família: 1
```

![Gráfico de barras dos argumentos registrados por cenário fictício](assets/grafico.svg)

## Como rodar

Requer Node.js 22+ (TypeScript com type stripping nativo, zero dependências).

```bash
./bin/ara993 demo                                   # deliberação da demo
./bin/ara993 analisar --arquivo exemplo/cenarios.json
./bin/ara993 analisar --dominio mente               # filtra por domínio
./bin/ara993 analisar --lente justica               # só cenários que debatem justiça
./bin/ara993 analisar --decisor empregador          # quem decide em cena
./bin/ara993 grafico assets/grafico.svg             # regenera o gráfico (determinístico)
./bin/ara993 serve                                  # prancha em http://127.0.0.1:9930
./bin/ara993 --version
make check                                          # testes + gráfico com diff + demo + exemplo
```

### Seus próprios cenários fictícios

Um arquivo JSON com uma lista de cenários (veja `exemplo/cenarios.json`):

```json
[{"id": "sono-otimizado", "titulo": "Sono comprimido hipotético",
  "dominio": "corpo", "descricao": "Cenário fictício: ...",
  "reversibilidade": 3, "afetados": ["quem dormiria menos"],
  "decisoresCandidatos": ["a-propria-pessoa", "empregador", "estado"],
  "argumentos": [{"lado": "favoravel", "lente": "autonomia",
                  "texto": "...", "voz": "quem levanta o argumento"}],
  "perguntasAbertas": ["Descanso é necessidade ou direito?"]}]
```

Domínios: `corpo`, `mente`, `sentidos`, `longevidade`, `identidade`,
`trabalho`. Lados: `favoravel`, `critico`, `cautela`. Lentes: `autonomia`,
`consentimento`, `justica`, `acesso`, `seguranca`, `identidade`,
`reversibilidade`, `responsabilidade`. Decisores: `a-propria-pessoa`,
`familia`, `equipe-clinica`, `empregador`, `estado`, `comunidade`, `mercado`.

## API local (127.0.0.1:9930)

| Rota | Descrição |
|---|---|
| `GET /` | a prancha do vitruviano redesenhado |
| `GET /api/health` | `{"ok":true,"agente":"ara993","nome":"Pós-humanismo","porta":9930}` |
| `GET /api/demo` | análise completa dos 6 cenários fictícios da demo |
| `POST /api/analisar` | analisa `{"cenarios":[...]}`, ou a demo com filtro `{"dominio":"mente"}` / `{"lente":"justica"}` / `{"decisor":"empregador"}` |

## Testes

```bash
node --test tests/*.test.ts   # ou: make test
```

19 testes cobrindo validação de cenários (domínio/lente/lado/decisor
inválidos, ids duplicados), contagens, cobertura e tensões, lacunas, índice
de deliberação, mapa de quem decide, filtros, determinismo da demo e do
gráfico, ausência de qualquer campo de recomendação/veredito, e o servidor
(health, demo, POST, 400/404/405 e a página sem recurso externo).

## Privacidade

Tudo roda nesta máquina: servidor só em `127.0.0.1:9930`, sem rede externa,
sem CDN, sem telemetria, sem dependências — só a biblioteca padrão do Node.
Seus cenários fictícios nunca saem do seu computador.

## Estrutura

```
bin/ara993            lançador (Node 22+, sem build)
src/laboratorio.ts    núcleo: validação, cobertura, tensões, lacunas, quem decide
src/demo.ts           6 cenários fictícios determinísticos
src/grafico.ts        gráfico SVG gerado pelo próprio código
src/pagina.ts         prancha do vitruviano redesenhado (HTML/CSS/JS embutidos)
src/servidor.ts       servidor local e API JSON
src/main.ts           CLI (demo, analisar, grafico, serve, --version)
exemplo/cenarios.json cenários fictícios de exemplo
tests/                testes do núcleo e do servidor
tools/make_assets.py  gera logo, print e demo.gif com PIL
assets/               logo.svg, print.png, demo.gif, grafico.svg
```

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
