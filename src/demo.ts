// Demo determinística e offline: seis cenários FICTÍCIOS de ampliação humana,
// com data de referência fixa. Nenhum cenário descreve produto, tratamento ou
// procedimento real, e nada aqui recomenda adotar ou recusar ampliação alguma.
import {
  analisarConjunto,
  ROTULO_LADO,
  type AnaliseConjunto,
  type Cenario,
} from "./laboratorio.ts";

export const DATA_REFERENCIA = "2026-12-16";

export const CENARIOS_DEMO: Cenario[] = [
  {
    id: "memoria-externa",
    titulo: "Prótese de memória externa consultável",
    dominio: "mente",
    descricao:
      "Cenário fictício: um arquivo pessoal pesquisável que a pessoa consulta como se lembrasse, com registro do que foi vivido e do que foi apenas anotado.",
    reversibilidade: 4,
    afetados: ["a pessoa usuária", "interlocutores gravados", "familiares citados nos registros"],
    decisoresCandidatos: ["a-propria-pessoa", "familia", "estado"],
    argumentos: [
      { lado: "favoravel", lente: "autonomia", texto: "Consultar a própria história pode devolver independência a quem esquece compromissos e nomes.", voz: "defensores da autonomia" },
      { lado: "critico", lente: "autonomia", texto: "Se a consulta vira obrigação social, quem não registra passa a ser visto como descuidado.", voz: "críticos da pressão social" },
      { lado: "critico", lente: "consentimento", texto: "Interlocutores aparecem nos registros sem ter consentido em ser lembrados assim.", voz: "defensores da privacidade alheia" },
      { lado: "favoravel", lente: "identidade", texto: "Revisitar a própria narrativa pode ajudar a pessoa a reconhecer como mudou.", voz: "estudiosos da narrativa pessoal" },
      { lado: "critico", lente: "identidade", texto: "Uma memória perfeita pode prender a pessoa a versões antigas de si mesma.", voz: "filósofos da identidade" },
      { lado: "cautela", lente: "reversibilidade", texto: "Apagar de verdade — inclusive cópias — precisaria ser garantido antes de qualquer uso.", voz: "especialistas em proteção de dados" },
    ],
    perguntasAbertas: [
      "Quem pode pedir para ser esquecido do arquivo de outra pessoa?",
      "Esquecer também é um direito de quem lembra?",
      "O que acontece com o arquivo quando a pessoa morre?",
    ],
  },
  {
    id: "visao-ampliada",
    titulo: "Visão ampliada para além do espectro visível",
    dominio: "sentidos",
    descricao:
      "Cenário fictício: óculos ou implante hipotético que traduz calor e ultravioleta em cores percebidas, ligável e desligável.",
    reversibilidade: 5,
    afetados: ["a pessoa usuária", "quem é observado sem saber", "profissionais que dependem de inspeção visual"],
    decisoresCandidatos: ["a-propria-pessoa", "empregador", "estado"],
    argumentos: [
      { lado: "favoravel", lente: "seguranca", texto: "Enxergar calor poderia revelar vazamentos, febre e riscos invisíveis a olho nu.", voz: "defensores da prevenção" },
      { lado: "critico", lente: "seguranca", texto: "Ver através de superfícies pode expor a intimidade de quem está do outro lado.", voz: "críticos da vigilância" },
      { lado: "favoravel", lente: "acesso", texto: "Se for barato e removível, ampliar um sentido deixaria de ser privilégio raro.", voz: "defensores da difusão tecnológica" },
      { lado: "critico", lente: "justica", texto: "Em provas e concursos, quem enxerga mais pode competir em condições desiguais.", voz: "organizadores de avaliações" },
      { lado: "cautela", lente: "consentimento", texto: "Ambientes íntimos precisariam de sinalização e de um modo desligado verificável.", voz: "associações de moradores" },
    ],
    perguntasAbertas: [
      "Um sentido novo muda o que conta como espaço privado?",
      "Desligar precisa ser visível para os outros?",
    ],
  },
  {
    id: "exoesqueleto-laboral",
    titulo: "Exoesqueleto de força no trabalho",
    dominio: "trabalho",
    descricao:
      "Cenário fictício: estrutura vestível que multiplica a força de quem carrega cargas, fornecida pela empresa e retirada ao fim do turno.",
    reversibilidade: 5,
    afetados: ["trabalhadoras e trabalhadores", "colegas sem o equipamento", "a empresa"],
    decisoresCandidatos: ["empregador", "a-propria-pessoa", "estado", "comunidade"],
    argumentos: [
      { lado: "favoravel", lente: "seguranca", texto: "Cargas pesadas com menos esforço poderiam reduzir lesões de coluna.", voz: "profissionais de saúde ocupacional" },
      { lado: "critico", lente: "seguranca", texto: "Força ampliada pode virar meta ampliada: mais peso, mais ritmo, mesmo cansaço.", voz: "representantes dos trabalhadores" },
      { lado: "critico", lente: "autonomia", texto: "Recusar o equipamento pode custar o emprego se ele virar padrão esperado.", voz: "críticos da coerção econômica" },
      { lado: "favoravel", lente: "acesso", texto: "Corpos antes excluídos de certas tarefas poderiam participar delas.", voz: "defensores da inclusão laboral" },
      { lado: "cautela", lente: "responsabilidade", texto: "Se o equipamento falha e machuca alguém, a responsabilidade precisa estar definida antes.", voz: "juristas do trabalho" },
      { lado: "cautela", lente: "justica", texto: "Ganhos de produtividade deveriam ser negociados, não só apropriados.", voz: "sindicatos" },
    ],
    perguntasAbertas: [
      "Quem fica com o ganho quando o corpo rende mais?",
      "Existe direito de trabalhar sem ampliação?",
      "Dados do corpo durante o turno pertencem a quem?",
    ],
  },
  {
    id: "interface-pensamento",
    titulo: "Interface hipotética de comunicação por pensamento",
    dominio: "mente",
    descricao:
      "Cenário fictício: canal que traduz intenção de fala em texto sem voz, imaginado apenas como exercício conceitual de deliberação.",
    reversibilidade: 2,
    afetados: ["a pessoa usuária", "interlocutores", "quem não usa o canal"],
    decisoresCandidatos: ["a-propria-pessoa", "equipe-clinica", "estado"],
    argumentos: [
      { lado: "favoravel", lente: "autonomia", texto: "Quem perdeu a fala poderia voltar a conversar no próprio ritmo.", voz: "defensores da comunicação assistiva" },
      { lado: "critico", lente: "consentimento", texto: "A fronteira entre pensar e dizer precisaria ser intransponível sem ato explícito.", voz: "filósofos da mente" },
      { lado: "critico", lente: "identidade", texto: "Se o canal sugere palavras, quem é o autor do que foi dito?", voz: "estudiosos da autoria" },
      { lado: "cautela", lente: "seguranca", texto: "Um canal mental exigiria proteção contra leitura não autorizada comparável à do pensamento.", voz: "especialistas em segurança" },
      { lado: "cautela", lente: "reversibilidade", texto: "Desligar e remover precisaria ser possível sem perda de funções anteriores.", voz: "equipes clínicas hipotéticas" },
    ],
    perguntasAbertas: [
      "Pensamento não dito merece a mesma proteção que diário fechado?",
      "Como provar que uma mensagem foi intencional?",
    ],
  },
  {
    id: "longevidade-hipotetica",
    titulo: "Longevidade muito ampliada, como hipótese",
    dominio: "longevidade",
    descricao:
      "Cenário fictício: tratamentos imaginários que estenderiam a vida saudável por muitas décadas, debatidos só no plano conceitual.",
    reversibilidade: 1,
    afetados: ["quem viveria mais", "gerações seguintes", "sistemas de aposentadoria e cuidado"],
    decisoresCandidatos: ["a-propria-pessoa", "estado", "comunidade", "mercado"],
    argumentos: [
      { lado: "favoravel", lente: "autonomia", texto: "Mais anos saudáveis significariam mais tempo para projetos, afetos e recomeços.", voz: "defensores da longevidade" },
      { lado: "critico", lente: "justica", texto: "Se só alguns vivem muito mais, a desigualdade ganha uma dimensão nova: o tempo.", voz: "críticos da desigualdade" },
      { lado: "critico", lente: "acesso", texto: "Preço alto transformaria décadas de vida em bem de luxo.", voz: "defensores do acesso universal" },
      { lado: "favoravel", lente: "identidade", texto: "Vidas longas permitiriam várias carreiras e identidades ao longo do caminho.", voz: "estudiosos de trajetórias de vida" },
      { lado: "cautela", lente: "responsabilidade", texto: "Aposentadoria, herança e renovação de cargos precisariam ser repensadas antes.", voz: "demógrafos" },
      { lado: "cautela", lente: "reversibilidade", texto: "Escolhas feitas aos 30 anos pesariam por um século; revisar rumos viraria necessidade.", voz: "planejadores de vida" },
    ],
    perguntasAbertas: [
      "Quanto tempo de vida é suficiente — e quem responde isso?",
      "Gerações novas teriam espaço se as antigas não saíssem de cena?",
      "Trabalhar por 80 anos é liberdade ou obrigação?",
    ],
  },
  {
    id: "avatar-corporal",
    titulo: "Avatar corporal remoto para estar em dois lugares",
    dominio: "identidade",
    descricao:
      "Cenário fictício: corpo robótico emprestado à distância, com rosto e voz da pessoa, para visitar lugares sem viajar.",
    reversibilidade: 5,
    afetados: ["a pessoa remota", "quem recebe a visita", "quem trabalha no local"],
    decisoresCandidatos: ["a-propria-pessoa", "comunidade", "mercado"],
    argumentos: [
      { lado: "favoravel", lente: "acesso", texto: "Quem não pode viajar poderia estar presente em formaturas, hospitais e despedidas.", voz: "defensores da presença remota" },
      { lado: "critico", lente: "identidade", texto: "Um corpo emprestado pode diluir o que significa estar presente de verdade.", voz: "críticos da presença mediada" },
      { lado: "critico", lente: "responsabilidade", texto: "Se o avatar quebra algo ou ofende alguém, quem responde: pessoa, dono do corpo ou plataforma?", voz: "juristas" },
      { lado: "favoravel", lente: "autonomia", texto: "Escolher como aparecer — altura, voz, aparência — pode ser libertador para muita gente.", voz: "defensores da expressão corporal" },
      { lado: "cautela", lente: "consentimento", texto: "Quem recebe o avatar deveria saber que é uma presença remota e poder recusá-la.", voz: "associações de pacientes e famílias" },
    ],
    perguntasAbertas: [
      "Presença remota conta como visita?",
      "O avatar pode ser desligado por quem está no local?",
    ],
  },
];

export function resultadoDemo(): AnaliseConjunto & {
  dataReferencia: string;
  cenariosBrutos: Cenario[];
} {
  return {
    dataReferencia: DATA_REFERENCIA,
    cenariosBrutos: CENARIOS_DEMO,
    ...analisarConjunto(CENARIOS_DEMO),
  };
}

export function imprimirResultado(r: AnaliseConjunto): void {
  console.log("ARA 993 — Pós-humanismo · laboratório ético conceitual");
  console.log(r.rotulo);
  console.log(
    `${r.totalCenarios} cenários fictícios · ${r.totalArgumentos} argumentos · ` +
      `${r.perguntasAbertasTotais} perguntas abertas`,
  );
  console.log("");
  for (const c of r.cenarios) {
    console.log(`[${c.id}] ${c.titulo} (${c.dominio})`);
    console.log(
      `  ${ROTULO_LADO.favoravel}: ${c.contagemPorLado.favoravel} · ` +
        `${ROTULO_LADO.critico}: ${c.contagemPorLado.critico} · ` +
        `${ROTULO_LADO.cautela}: ${c.contagemPorLado.cautela}`,
    );
    console.log(
      `  cobertura de lentes: ${Math.round(c.coberturaLentes * 100)}% · ` +
        `índice de deliberação registrada: ${c.indiceDeliberacao}/100 (completude, não mérito)`,
    );
    console.log(`  quem poderia decidir: ${c.quemDecide.map((q) => q.rotulo).join(", ")}`);
    if (c.tensoes.length > 0) {
      console.log(
        `  tensões na mesma lente: ${c.tensoes.map((t) => `${t.rotulo} (${t.favoraveis}×${t.criticos})`).join(", ")}`,
      );
    }
    if (c.lentesAusentes.length > 0) {
      console.log(`  lentes ainda sem argumento: ${c.lentesAusentes.join(", ")}`);
    }
    console.log("");
  }
  console.log("Mapa de quem decide (em quantos cenários cada candidato aparece):");
  for (const m of r.mapaQuemDecide) console.log(`  ${m.rotulo}: ${m.cenarios}`);
  console.log("");
  console.log(r.notaSemRecomendacao);
}
