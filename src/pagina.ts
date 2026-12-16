// Página-objeto única: o Homem Vitruviano redesenhado em pergaminho —
// círculo e quadrado em tinta sépia, figura com braços e pernas em duas
// posições, um braço e uma perna de prótese em cobre articulado e trilhas
// de circuito saindo da cabeça, do peito e da mão. As anotações nas margens
// são as cartelas dos cenários fictícios. Sem CDN, sem fonte externa.
export const PAGINA_HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 993 — Pós-humanismo · laboratório ético conceitual</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; background:#e8d7ae; color:#4a3421; font-family:Georgia,'Times New Roman',serif; }
  .folha { max-width:1240px; margin:18px auto; background:#f3e6c8;
    background-image:radial-gradient(circle at 18% 12%, rgba(184,115,51,.14), transparent 42%),
                     radial-gradient(circle at 86% 88%, rgba(74,52,33,.12), transparent 46%);
    border:3px double #4a3421; box-shadow:0 10px 34px rgba(58,38,18,.35); padding:22px 30px 30px; }
  header { text-align:center; border-bottom:1px solid #b39b6d; padding-bottom:12px; }
  h1 { margin:2px 0; font-size:34px; letter-spacing:.14em; font-variant:small-caps; font-weight:normal; }
  .sub { font-style:italic; color:#6b4f35; margin:4px 0 0; }
  .rotulo { display:inline-block; margin-top:10px; padding:5px 16px; border:2px solid #9c3d2e;
    color:#9c3d2e; letter-spacing:.12em; font-size:13px; transform:rotate(-.6deg);
    background:rgba(156,61,46,.06); }
  .prancha { display:grid; grid-template-columns:minmax(340px,560px) 1fr; gap:26px; margin-top:18px; }
  @media (max-width:900px){ .prancha{grid-template-columns:1fr;} }
  figure { margin:0; text-align:center; }
  figcaption { font-style:italic; color:#6b4f35; font-size:14px; margin-top:6px; }
  svg text { font-family:Georgia,serif; }
  .no { cursor:pointer; }
  .no circle { fill:#f3e6c8; stroke:#14665a; stroke-width:2.4; }
  .no.ativo circle { fill:#14665a; }
  .no text { fill:#14665a; font-size:13px; font-style:italic; }
  .no.ativo text { fill:#f8efdb; }
  .cartelas { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px; }
  .cartela { font-family:inherit; cursor:pointer; background:#efe0ba; color:#4a3421;
    border:1px solid #8a6d45; padding:7px 12px; font-size:14px; box-shadow:2px 2px 0 rgba(74,52,33,.25); }
  .cartela:hover { background:#f8efdb; }
  .cartela.ativa { background:#4a3421; color:#f3e6c8; }
  .anotacao { border:1px solid #b39b6d; background:rgba(248,239,219,.65); padding:16px 20px; }
  .anotacao h2 { margin:0 0 4px; font-size:24px; font-variant:small-caps; font-weight:normal; }
  .meta { font-style:italic; color:#6b4f35; margin:0 0 10px; }
  .colunas { display:grid; grid-template-columns:1fr 1fr 1fr; gap:16px; }
  @media (max-width:760px){ .colunas{grid-template-columns:1fr;} }
  .coluna h3 { margin:10px 0 6px; font-size:15px; letter-spacing:.08em; font-variant:small-caps;
    border-bottom:2px solid; padding-bottom:3px; }
  .fav h3{ color:#14665a; border-color:#14665a; } .cri h3{ color:#9c3d2e; border-color:#9c3d2e; }
  .cau h3{ color:#96581f; border-color:#b87333; }
  .arg { margin:0 0 12px; font-size:14.5px; line-height:1.45; }
  .arg .lente { display:block; font-size:12px; letter-spacing:.1em; text-transform:uppercase; color:#6b4f35; }
  .arg .voz { display:block; font-style:italic; font-size:13px; color:#6b4f35; }
  .ficha { margin-top:14px; border-top:1px dashed #8a6d45; padding-top:10px; font-size:14.5px; line-height:1.55; }
  .selo { display:inline-block; border:1.5px solid #14665a; color:#14665a; border-radius:999px;
    padding:1px 10px; margin:2px 4px 2px 0; font-size:13px; }
  .ausente { border-color:#9c3d2e; color:#9c3d2e; }
  footer { margin-top:20px; border-top:1px solid #b39b6d; padding-top:10px;
    font-size:13.5px; font-style:italic; color:#6b4f35; text-align:center; }
  #erro { color:#9c3d2e; font-style:italic; }
</style>
</head>
<body>
<div class="folha">
  <header>
    <h1>ARA 993 · Pós-Humanismo</h1>
    <p class="sub">Humanidade ampliada: ética, corpo e mente — o vitruviano redesenhado com circuitos e próteses</p>
    <span class="rotulo">LABORATÓRIO ÉTICO CONCEITUAL — CENÁRIOS FICTÍCIOS, SEM RECOMENDAÇÃO</span>
  </header>

  <div class="prancha">
    <figure>
      <svg viewBox="0 0 560 560" width="100%" role="img" aria-label="Figura vitruviana com próteses de cobre e trilhas de circuito dentro de círculo e quadrado">
        <circle cx="280" cy="272" r="238" fill="none" stroke="#8a6d45" stroke-width="2.4"/>
        <circle cx="280" cy="272" r="228" fill="none" stroke="#b39b6d" stroke-width="1"/>
        <rect x="92" y="84" width="376" height="376" fill="none" stroke="#8a6d45" stroke-width="2.4"/>
        <!-- trilhas de circuito -->
        <g fill="none" stroke="#14665a" stroke-width="2">
          <path d="M280 118 V64 H196"/><path d="M280 118 V52 H372"/>
          <path d="M296 226 H420 V168"/><path d="M264 252 H140 V330"/>
          <path d="M452 214 H504 V300"/><path d="M196 468 V516 H300"/>
        </g>
        <g fill="#14665a">
          <circle cx="196" cy="64" r="5"/><circle cx="372" cy="52" r="5"/>
          <circle cx="420" cy="168" r="5"/><circle cx="140" cy="330" r="5"/>
          <circle cx="504" cy="300" r="5"/><circle cx="300" cy="516" r="5"/>
        </g>
        <!-- pernas em duas posições -->
        <g stroke="#4a3421" stroke-width="12" stroke-linecap="round" fill="none">
          <path d="M268 318 L240 452"/><path d="M292 318 L322 452"/>
          <path d="M266 316 L176 428"/>
        </g>
        <!-- perna-prótese de cobre articulada -->
        <g stroke="#b87333" stroke-width="13" stroke-linecap="round" fill="none">
          <path d="M294 316 L356 372"/><path d="M356 372 L392 440"/>
        </g>
        <circle cx="356" cy="372" r="10" fill="#f3e6c8" stroke="#96581f" stroke-width="3"/>
        <circle cx="392" cy="440" r="7" fill="#b87333"/>
        <g stroke="#4a3421" stroke-width="5" stroke-linecap="round">
          <path d="M240 452 l-16 8"/><path d="M322 452 l16 8"/><path d="M176 428 l-18 2"/>
        </g>
        <!-- torso -->
        <path d="M280 168 C262 210 260 272 268 322 L292 322 C300 272 298 210 280 168 Z"
              fill="rgba(184,115,51,.16)" stroke="#4a3421" stroke-width="3"/>
        <circle cx="280" cy="226" r="13" fill="none" stroke="#14665a" stroke-width="2.4"/>
        <circle cx="280" cy="226" r="4.5" fill="#14665a"/>
        <circle cx="280" cy="306" r="5" fill="#4a3421"/>
        <!-- braços em duas posições: um par humano, um par com prótese -->
        <g stroke="#4a3421" stroke-width="12" stroke-linecap="round" fill="none">
          <path d="M268 196 L150 214"/><path d="M268 188 L168 118"/>
        </g>
        <circle cx="146" cy="214" r="8" fill="#f3e6c8" stroke="#4a3421" stroke-width="3"/>
        <circle cx="166" cy="114" r="8" fill="#f3e6c8" stroke="#4a3421" stroke-width="3"/>
        <g stroke="#b87333" stroke-width="13" stroke-linecap="round" fill="none">
          <path d="M292 196 L376 206"/><path d="M376 206 L452 214"/>
          <path d="M292 188 L372 140"/><path d="M372 140 L430 96"/>
        </g>
        <circle cx="376" cy="206" r="10" fill="#f3e6c8" stroke="#96581f" stroke-width="3"/>
        <circle cx="372" cy="140" r="10" fill="#f3e6c8" stroke="#96581f" stroke-width="3"/>
        <g stroke="#96581f" stroke-width="4" stroke-linecap="round">
          <path d="M452 214 l20 -6"/><path d="M452 214 l20 4"/><path d="M452 214 l18 14"/>
          <path d="M430 96 l18 -12"/><path d="M430 96 l20 0"/><path d="M430 96 l14 12"/>
        </g>
        <!-- cabeça com circuito -->
        <circle cx="280" cy="132" r="36" fill="#f3e6c8" stroke="#4a3421" stroke-width="3"/>
        <path d="M252 118 q28 -26 56 0" fill="none" stroke="#4a3421" stroke-width="3"/>
        <g fill="none" stroke="#14665a" stroke-width="2">
          <path d="M258 140 h20 v-14 h22"/><path d="M262 154 h34"/>
        </g>
        <circle cx="266" cy="140" r="3.4" fill="#4a3421"/><circle cx="294" cy="140" r="3.4" fill="#4a3421"/>
        <path d="M270 158 q10 6 20 0" fill="none" stroke="#4a3421" stroke-width="2.4"/>
        <!-- nós clicáveis por domínio -->
        <g class="no" data-dominio="mente" tabindex="0"><circle cx="280" cy="86" r="17"/><text x="280" y="91" text-anchor="middle">mente</text></g>
        <g class="no" data-dominio="sentidos" tabindex="0"><circle cx="352" cy="132" r="21"/><text x="352" y="137" text-anchor="middle">sentidos</text></g>
        <g class="no" data-dominio="corpo" tabindex="0"><circle cx="196" cy="300" r="19"/><text x="196" y="305" text-anchor="middle">corpo</text></g>
        <g class="no" data-dominio="trabalho" tabindex="0"><circle cx="470" cy="352" r="23"/><text x="470" y="357" text-anchor="middle">trabalho</text></g>
        <g class="no" data-dominio="longevidade" tabindex="0"><circle cx="120" cy="470" r="30"/><text x="120" y="475" text-anchor="middle">longevidade</text></g>
        <g class="no" data-dominio="identidade" tabindex="0"><circle cx="448" cy="470" r="27"/><text x="448" y="475" text-anchor="middle">identidade</text></g>
        <text x="280" y="544" text-anchor="middle" font-size="14" font-style="italic" fill="#6b4f35">toque num nó do corpo para filtrar os cenários fictícios</text>
      </svg>
      <figcaption>Prancha I — o corpo ampliado em estudo: próteses de cobre, circuitos em verde-azulado, nenhuma recomendação.</figcaption>
    </figure>

    <section>
      <div class="cartelas" id="cartelas"></div>
      <div class="anotacao" id="anotacao"><p id="erro">Carregando os cenários fictícios da demo…</p></div>
    </section>
  </div>

  <footer id="rodape">Laboratório conceitual local: nada sai desta máquina (127.0.0.1:9930), nenhum cenário é produto ou tratamento real.</footer>
</div>
<script>
var dados = null, cenarioAtual = null, filtroDominio = null;
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function coluna(titulo, classe, args){
  var h = '<div class="coluna ' + classe + '"><h3>' + titulo + ' (' + args.length + ')</h3>';
  if (!args.length) h += '<p class="arg">Nenhum argumento registrado deste lado — lacuna da deliberação.</p>';
  args.forEach(function(a){
    h += '<p class="arg"><span class="lente">' + esc(a.lente) + '</span>' + esc(a.texto) +
         '<span class="voz">— ' + esc(a.voz) + '</span></p>';
  });
  return h + '</div>';
}
function mostrar(id){
  cenarioAtual = id;
  var bruto = dados.cenariosBrutos.filter(function(c){ return c.id === id; })[0];
  var analise = dados.cenarios.filter(function(c){ return c.id === id; })[0];
  document.querySelectorAll('.cartela').forEach(function(b){
    b.classList.toggle('ativa', b.getAttribute('data-id') === id);
  });
  var fav = bruto.argumentos.filter(function(a){ return a.lado === 'favoravel'; });
  var cri = bruto.argumentos.filter(function(a){ return a.lado === 'critico'; });
  var cau = bruto.argumentos.filter(function(a){ return a.lado === 'cautela'; });
  var h = '<h2>' + esc(bruto.titulo) + '</h2>';
  h += '<p class="meta">cenário fictício · domínio: ' + esc(bruto.dominio) +
       ' · reversibilidade imaginada: ' + bruto.reversibilidade + '/5 · cobertura de lentes: ' +
       Math.round(analise.coberturaLentes * 100) + '% · índice de deliberação registrada: ' +
       analise.indiceDeliberacao + '/100 (completude, não mérito)</p>';
  h += '<p>' + esc(bruto.descricao) + '</p>';
  h += '<div class="colunas">' + coluna('Favoráveis','fav',fav) + coluna('Críticos','cri',cri) +
       coluna('Cautelas','cau',cau) + '</div>';
  h += '<div class="ficha"><strong>Quem poderia decidir?</strong><br>';
  analise.quemDecide.forEach(function(q){ h += '<span class="selo">' + esc(q.rotulo) + '</span>'; });
  h += '<br><strong>Quem seria afetado:</strong> ' + esc(bruto.afetados.join('; ')) + '.';
  if (analise.tensoes.length) {
    h += '<br><strong>Tensões na mesma lente:</strong> ' + analise.tensoes.map(function(t){
      return esc(t.rotulo) + ' (' + t.favoraveis + ' favorável × ' + t.criticos + ' crítico)';
    }).join(', ') + '.';
  }
  if (analise.lentesAusentes.length) {
    h += '<br><strong>Lentes ainda sem argumento:</strong><br>';
    analise.lentesAusentes.forEach(function(l){ h += '<span class="selo ausente">' + esc(l) + '</span>'; });
  }
  h += '<br><strong>Perguntas abertas:</strong><ul>';
  bruto.perguntasAbertas.forEach(function(p){ h += '<li>' + esc(p) + '</li>'; });
  h += '</ul><em>' + esc(dados.notaSemRecomendacao) + '</em></div>';
  document.getElementById('anotacao').innerHTML = h;
}
function montarCartelas(){
  var caixa = document.getElementById('cartelas');
  caixa.innerHTML = '';
  dados.cenariosBrutos
    .filter(function(c){ return !filtroDominio || c.dominio === filtroDominio; })
    .forEach(function(c){
      var b = document.createElement('button');
      b.className = 'cartela'; b.textContent = c.titulo; b.setAttribute('data-id', c.id);
      b.addEventListener('click', function(){ mostrar(c.id); });
      caixa.appendChild(b);
    });
  var visiveis = dados.cenariosBrutos.filter(function(c){ return !filtroDominio || c.dominio === filtroDominio; });
  if (visiveis.length) mostrar(visiveis[0].id);
}
document.querySelectorAll('.no').forEach(function(no){
  function alternar(){
    var d = no.getAttribute('data-dominio');
    filtroDominio = (filtroDominio === d) ? null : d;
    document.querySelectorAll('.no').forEach(function(n){
      n.classList.toggle('ativo', n.getAttribute('data-dominio') === filtroDominio);
    });
    montarCartelas();
  }
  no.addEventListener('click', alternar);
  no.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alternar(); } });
});
fetch('/api/demo').then(function(r){ return r.json(); }).then(function(j){
  dados = j; montarCartelas();
}).catch(function(){
  document.getElementById('erro').textContent = 'Não foi possível carregar /api/demo.';
});
</script>
</body>
</html>
`;
