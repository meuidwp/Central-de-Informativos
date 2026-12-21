/* Desenha um informativo a partir dos dados (dados/informativos.js) */
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const br=s=>esc(s).replace(/\n/g,"<br>");
const svg=(p,x="")=>`<svg viewBox="0 0 24 24" ${x}>${p}</svg>`;
const PIN='<path fill-rule="evenodd" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>';
const FONE='M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z';
const ICONES={
  endereco:svg(PIN),
  telefone:svg(`<path d="${FONE}"/>`),
  whatsapp:svg(`<path fill="none" stroke="#fff" stroke-width="2" d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path transform="translate(6 6) scale(.5)" d="${FONE}"/>`),
  email:svg('<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>'),
  horario:svg('<path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>')
};
ICONES.calendario=svg('<path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM7 12h5v5H7z"/>');
ICONES.tecnico=svg('<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>');
const FAMILIA=`<svg class="familia" viewBox="0 0 200 180"><path d="M12 62L100 10l88 52" fill="none" stroke="#0b4a8a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><rect x="140" y="14" width="16" height="26" rx="3" fill="#0b4a8a"/><circle cx="68" cy="62" r="17" fill="#1b7bc4"/><path d="M38 142V98Q38 80 62 80H80Q98 80 98 100V142Z" fill="#1b7bc4"/><circle cx="130" cy="55" r="18" fill="#3fa535"/><path d="M96 142V90Q96 72 120 72H142Q166 72 166 92V142Z" fill="#3fa535"/><g stroke="#fbfcfd" stroke-width="3"><circle cx="66" cy="112" r="11" fill="#ffc61a"/><path d="M48 142V130Q48 122 66 122Q84 122 84 130V142Z" fill="#ffc61a"/><circle cx="140" cy="106" r="11" fill="#ef4b4b"/><path d="M120 142V128Q120 120 140 120Q160 120 160 128V142Z" fill="#ef4b4b"/></g><path d="M6 138Q100 152 194 138Q150 174 100 174Q40 174 6 138Z" fill="#0b4a8a"/></svg>`;
const DECO=`<svg class="deco sobre" style="left:0;top:0;width:15cqw" viewBox="0 0 30 30"><path d="M0 0H30Q8 6 0 26Z" fill="#ffc61a"/></svg>
<svg class="deco" style="right:0;top:27cqw;width:26cqw" viewBox="0 0 60 40"><path d="M60 0C58 24 34 36 0 38C32 28 54 20 60 6Z" fill="#ffc61a"/></svg>
<svg class="deco" style="left:0;bottom:0;width:27cqw" viewBox="0 0 60 60"><path d="M0 6C22 36 40 52 60 60H0Z" fill="#ffc61a"/><path d="M0 18C20 42 38 54 60 60H0Z" fill="#0b4a8a"/><path d="M0 38C14 50 30 58 44 60H0Z" fill="#3fa535"/></svg>
<svg class="deco" style="right:0;bottom:0;width:12cqw" viewBox="0 0 40 60"><path d="M40 4C26 6 16 16 16 30C30 28 40 18 40 4Z" fill="#3fa535"/><path d="M40 26C28 26 20 34 22 46C34 46 42 38 40 26Z" fill="#ffc61a"/><path d="M40 50C30 46 18 52 14 60H40Z" fill="#0b4a8a"/></svg>
<svg class="deco" style="left:50%;margin-left:-17cqw;bottom:1cqw;width:34cqw" viewBox="0 0 100 12"><path d="M0 10Q50 -2 100 8Q50 4 0 10Z" fill="#ffc61a"/></svg>`;

const SIRENE=svg('<path d="M6 18v-4a6 6 0 0 1 12 0v4zM11 2h2v3h-2zM3.5 5.2l1.4-1.4 2.1 2.1-1.4 1.4zM20.5 5.2l-1.4-1.4-2.1 2.1 1.4 1.4zM4 19h16v2.5H4z"/>');
function cartao(d){
  const c=d.cabecalho||{}, itens=d.itens||[], sir=c.icone==="sirene";
  const local=(c.local||c.pin)?`<div class="div"></div><div class="local" style="--lt:${c.localTam||4.6}">${(sir?SIRENE:svg(PIN)).replace("<svg",sir?'<svg class="g"':"<svg")}${c.local?`<span>${esc(c.local)}</span>`:""}</div>`:"";
  const linhas=c.linhas||[...String(c.titulo||"").split("\n").map(t=>({t})),...(c.destaque?[{t:c.destaque,c:"y"}]:[])];
  const titulos=linhas.map(l=>`<div class="lt${l.c==="y"?" dest":""}"${l.tam?` style="--tam:${l.tam}"`:""}>${esc(l.t)}</div>`).join("");
  const cab=`<div class="cab${c.compacto?" compacto":""}"><div class="topo" data-ajuste><div class="bloco" style="--tam:${c.tamanho||9}">${titulos}
    <div class="sublinhado"></div>${c.subtitulo?`<div class="sub${c.subtituloNormal?" normal":""}">${br(c.subtitulo)}</div>`:""}</div>${local}</div>
    ${c.endereco?`<div class="end">${br(c.endereco)}</div>`:""}</div>`;
  const lin=itens.map(i=>{
    const cls=i.estilo==="destaque"?" caixa":(i.estilo==="texto"||["endereco","email","horario"].includes(i.tipo))?" texto":"";
    const fone=i.tipo==="telefone"||i.tipo==="whatsapp";
    const valor=fone?String(i.valor).replace(/\s+\/\s+/g,"\n"):i.valor;
    return `<div class="item${fone?" n":""}"><div class="icone ${i.tipo==="whatsapp"?"zap":""}">${ICONES[i.tipo]||ICONES.endereco}</div><div class="barra"></div><div class="txt">
      ${i.rotulo?`<div class="rot">${esc(i.rotulo)}</div>`:""}
      <div class="val${cls}${fone?" num":""}" data-ajuste ${i.tamanho?`style="--tam:${i.tamanho}"`:""}>${br(valor)}</div>
      ${i.complemento?`<div class="comp" data-ajuste>${br(i.complemento)}</div>`:""}</div></div>`}).join("");
  const lista=(d.lista||[]).length?`<ul class="lista">${d.lista.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"";
  /* modelo de agendamento: campos para escrever à mão, aviso e contatos */
  const campos=(d.campos||[]).map(f=>{
    if(f.tipo==="dia")return `<div class="dia">${esc(f.valor)}</div>`;
    const ic=f.tipo==="data"?ICONES.calendario:f.tipo==="hora"?ICONES.horario:ICONES.tecnico;
    const seg=f.tipo==="data"?'<i style="flex:1"></i><b>/</b><i style="flex:1"></i><b>/</b><i style="flex:1.7"></i>':'<i style="flex:1"></i>';
    return `<div class="campo"><div class="icone">${ic}</div><div class="barra"></div><div class="esc"><div class="rot">${esc(f.rotulo)}</div><div class="linha">${seg}</div></div></div>`}).join("");
  const a=d.aviso;
  const aviso=a?`<div class="aviso">${a.texto?`<div class="at" data-ajuste>${esc(a.texto)}</div>`:""}${a.destaque?`<div class="ad" data-ajuste>${esc(a.destaque)}</div>`:""}</div>`:"";
  const contatos=(d.contatos||[]).length?`<div class="contatos">${d.contatos.map(i=>`<div class="ct"><div class="icone ${i.tipo==="whatsapp"?"zap":""}">${ICONES[i.tipo]}</div><div class="cn" data-ajuste>${esc(i.valor)}</div></div>`).join("")}</div>`:"";
  const rod=(d.rodape||[]).length?`<div class="rodape">${d.rodape.map(r=>`<div class="rl" data-ajuste>${r.rotulo?`<b>${esc(r.rotulo)}</b> `:""}${esc(r.texto)}</div>`).join("")}</div>`:"";
  return `<div class="cartao" style="--razao:1">${DECO}${FAMILIA}${cab}
    <div class="painel${d.campos?" ag":""}${(rod||d.slogan||aviso||contatos)?"":" solto"}">${(d.intro||d.horario)?`<div class="balao">${br(d.intro||d.horario)}</div>`:""}${campos}${lin}${lista}</div>${aviso}${contatos}
    ${rod}${d.slogan?(d.slogan.length>44?`<div class="slogan quebra">${esc(d.slogan)}</div>`:`<div class="slogan" data-ajuste>${esc(d.slogan)}</div>`):""}</div>`;
}

/* Ajusta cada informativo para o texto caber sem sobrepor:
   1) encolhe linhas largas; 2) reduz o painel (--d) até o conteúdo caber na altura */
function fitEl(el){let e=1;el.style.setProperty("--e",1);while(el.scrollWidth>el.clientWidth+1&&e>.4){e-=.03;el.style.setProperty("--e",e.toFixed(2))}}
function ajustar(raiz){
  raiz.querySelectorAll(".topo,.rl,.slogan[data-ajuste],.at,.ad,.cn").forEach(fitEl);
  raiz.querySelectorAll(".painel").forEach(p=>{
    const vals=()=>p.querySelectorAll(".val,.comp").forEach(fitEl), cabe=()=>p.scrollHeight<=p.clientHeight+1;
    p.style.setProperty("--g",1);
    let d=1;
    for(;;){p.style.setProperty("--d",d.toFixed(2));vals();if(cabe()||d<=.4)break;d-=.03}
    if(d>=1){ /* sobrou espaço: aumenta os números de contato */
      let g=1;
      for(let k=1.06;k<=1.45;k+=.06){p.style.setProperty("--g",k.toFixed(2));vals();if(!cabe())break;g=k}
      p.style.setProperty("--g",g.toFixed(2));vals();
    }
  });
}
function aposFontes(fn){
  const l=["500","600","700","800"].map(w=>document.fonts.load(w+" 1em Montserrat")).concat([document.fonts.load("800 1em 'Barlow Semi Condensed'"),document.fonts.load("700 1em Caveat")]);
  Promise.all(l).catch(()=>{}).then(()=>document.fonts.ready).then(fn);
}
