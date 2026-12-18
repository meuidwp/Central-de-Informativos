/* Para criar um informativo novo: copie um bloco abaixo, mude o "id" e os textos.
   Todos os informativos são quadrados.
   cabecalho: titulo ("\n" quebra linha), destaque (linha amarela), subtitulo, endereco, local, pin:true,
              linhas:[{t:"Texto", c:"y"(amarelo), tam:5}] (para controlar cada linha do título)
   itens[].tipo: endereco | telefone | whatsapp | email | horario  (rotulo, valor, complemento)
   categoria: "Agendamento" agrupa na página inicial; copias: quantas por folha ao abrir a impressão (1, 2, 4, 6 ou 12)
   lista: ["item", ...]   horario: balão azul   rodape: [{rotulo,texto}]   slogan: frase manuscrita no fim
   Blocos que você não preencher simplesmente não aparecem. */
window.INFORMATIVOS=[
{
  id:"cras-boicucanga", nome:"CRAS Boiçucanga",
  cabecalho:{titulo:"CRAS", tamanho:15, subtitulo:"Centro de Referência\nda Assistência Social", local:"Boiçucanga"},
  itens:[
    {tipo:"endereco", estilo:"destaque", valor:"Rua Sgto. Filisbino\nTeodoro da Silva, 200", complemento:"(RUA DO ATENA PRAIA HOTEL)"},
    {tipo:"telefone", rotulo:"Telefones:", valor:"3865-1527 / 3865-3807"},
    {tipo:"whatsapp", rotulo:"WhatsApp:", valor:"12 3865-1527"}
  ],
  slogan:"CRAS, juntos por uma comunidade mais forte!"
},
{
  id:"agiliza-sao-sebastiao", nome:"Agiliza São Sebastião",
  cabecalho:{titulo:"Agiliza São", destaque:"Sebastião", tamanho:8, pin:true, endereco:"Avenida Guarda Mor Lobo Viana,\n335, Centro, São Sebastião"},
  horario:"segunda a sexta-feira,\ndas 9h às 16h30",
  itens:[
    {tipo:"telefone", rotulo:"Telefones:", valor:"(12) 3891-3419 / 3891-3422"},
    {tipo:"whatsapp", rotulo:"WhatsApp:", valor:"(12) 99112-0361"}
  ],
  rodape:[{rotulo:"E-mail:", texto:"agiliza-pmss@saosebastiao.sp.gov.br"}]
},
{
  id:"cadastro-unico", nome:"Cadastro Único (Centro)",
  cabecalho:{titulo:"Contato", tamanho:12, subtitulo:"Cadastro Único", local:"Centro"},
  itens:[
    {tipo:"endereco", valor:"Rua Capitão Luiz Soares, Nº 218,\nCentro, São Sebastião"},
    {tipo:"telefone", rotulo:"Telefone:", valor:"12 3893-2111"},
    {tipo:"whatsapp", rotulo:"WhatsApp:", valor:"12 99211-7483"}
  ],
  slogan:"Cadastro Único, juntos por uma comunidade mais forte!"
},
{
  id:"caps-ad", nome:"CAPS AD – Canto do Mar",
  cabecalho:{titulo:"CAPS AD", tamanho:12, subtitulo:"Centro de Atenção\nPsicossocial\nÁlcool e Outras Drogas", local:"Canto do Mar"},
  itens:[
    {tipo:"endereco", rotulo:"Endereço:", valor:"Av. Machado de Assis, 1203"},
    {tipo:"telefone", rotulo:"Telefones:", valor:"3892-5936"},
    {tipo:"horario", rotulo:"Triagem:", valor:"Segunda à sexta-feira\nManhã: 9h30 às 11h30\nTarde: 13h30 às 15h30"}
  ],
  slogan:"CAPS AD, juntos por uma comunidade mais forte!"
},
{
  id:"conselho-tutelar-costa-sul", nome:"Conselho Tutelar Costa Sul",
  cabecalho:{titulo:"Conselho\nTutelar", tamanho:10, subtitulo:"Costa Sul", local:"Boiçucanga"},
  itens:[
    {tipo:"endereco", valor:"R. Canto Sul,\n25 São Sebastião SP"},
    {tipo:"telefone", rotulo:"Telefone:", valor:"12 3863 1431 / 12 3865 1268"},
    {tipo:"whatsapp", rotulo:"WhatsApp:", valor:"12 97409 8066"}
  ],
  slogan:"Conselho Tutelar, juntos por uma comunidade mais forte!"
},
{
  id:"creas-sul", nome:"CREAS Sul",
  cabecalho:{titulo:"CREAS Sul", tamanho:11, subtitulo:"Centro de Referência\nEspecializado de\nAssistência Social", local:"Boiçucanga"},
  itens:[
    {tipo:"endereco", valor:"Rua do Cascalho,\n1.470 - Boiçucanga"},
    {tipo:"telefone", rotulo:"Telefone:", valor:"3861-1424"}
  ],
  slogan:"CREAS, juntos por uma comunidade mais forte!"
},
{
  id:"defensoria-publica", nome:"Defensoria Pública",
  cabecalho:{titulo:"Defensoria\nPública"},
  itens:[
    {tipo:"telefone", valor:"12 3893-3300"},
    {tipo:"endereco", valor:"Rua Ipiranga, 50 - Centro\nSão Sebastião - SP\nCEP 11608-606"}
  ],
  slogan:"São Sebastião"
},
{
  id:"defesa-civil", nome:"Defesa Civil",
  cabecalho:{titulo:"Defesa\nCivil", icone:"sirene", local:"199", localTam:9},
  itens:[
    {tipo:"telefone", valor:"12 3862-6840"},
    {tipo:"endereco", valor:"Av. Vereador Antonio Borges, 1905 - Centro\nSão Sebastião - SP"}
  ],
  slogan:"São Sebastião"
},
{
  id:"fundo-social", nome:"Fundo Social de São Sebastião",
  cabecalho:{titulo:"Fundo Social\nde São Sebastião"},
  itens:[
    {tipo:"telefone", valor:"12 3892-4991\n12 3892-5560"},
    {tipo:"email", valor:"fundosocial.saosebastiao@gmail.com"},
    {tipo:"horario", valor:"Horário de atendimento:\ndas 8h às 17h"}
  ]
},
{
  id:"juizado-especial-federal", nome:"Juizado Especial Federal",
  cabecalho:{titulo:"Juizado Especial\nFederal"},
  itens:[
    {tipo:"telefone", valor:"12 3897-3633"},
    {tipo:"endereco", valor:"Rua São Benedito, 39 - Centro\nCaraguatatuba - SP, 11660-000"}
  ]
},
{
  id:"naas-maresias", nome:"NAAS Maresias",
  cabecalho:{titulo:"NAAS\nMaresias"},
  itens:[
    {tipo:"telefone", valor:"12 3865-5324"},
    {tipo:"endereco", valor:"Av. Doutor Francisco Loup,\n1316, Maresias,\nSão Sebastião"}
  ],
  slogan:"naas.maresias@saosebastiao.sp.gov.br"
},
{
  id:"sehab", nome:"SEHAB",
  cabecalho:{titulo:"SEHAB", tamanho:12},
  itens:[
    {tipo:"telefone", valor:"12 3892-6568\n12 3867-1764"},
    {tipo:"endereco", valor:"Rua Cidade de Santos,\n222 - Vila Amélia"},
    {tipo:"whatsapp", valor:"12 99193-5228"}
  ],
  slogan:"sehab@saosebastiao.sp.gov.br"
},
{
  id:"sedes", nome:"SEDES",
  cabecalho:{titulo:"SEDES", tamanho:14, subtitulo:"Secretaria de Desenvolvimento\nEconômico e Social", pin:true},
  itens:[
    {tipo:"endereco", rotulo:"Endereço:", valor:"Rua Prefeito Mansueto Pierotti,\n391, Loja 4 - Centro"},
    {tipo:"telefone", rotulo:"Telefones:", valor:"12 3892-2844 / 3892-1480"},
    {tipo:"whatsapp", rotulo:"WhatsApp:", valor:"12 99211 2856", complemento:"email: suassedes.pmss@saosebastiao.sp.gov.br"}
  ],
  slogan:"SEDES, juntos por uma comunidade mais forte!"
},
{
  id:"sepedi", nome:"SEPEDI",
  cabecalho:{titulo:"SEPEDI", tamanho:12},
  itens:[
    {tipo:"telefone", valor:"12 3892-4890"},
    {tipo:"endereco", valor:"Vereador Mário Olegário\nLeite, 121 - Centro"},
    {tipo:"whatsapp", valor:"12 3892-4890"}
  ],
  slogan:"sepedi@saosebastiao.sp.gov.br"
},
{
  id:"transporte-sesau", nome:"Transporte SESAU",
  cabecalho:{linhas:[{t:"Transporte",c:"y"},{t:"SESAU"}], tamanho:10},
  itens:[
    {tipo:"telefone", valor:"0800 773 4343", complemento:"De segunda-feira\na sexta-feira\ndas 09:00 às 16:30"}
  ],
  slogan:"São Sebastião"
},
{
  id:"poupatempo", nome:"Poupatempo",
  cabecalho:{linhas:[{t:"Poupatempo",c:"y"},{t:"Portal na Internet",tam:5}], tamanho:10},
  itens:[
    {tipo:"whatsapp", valor:"11 95220-2974", complemento:"Use apenas canais oficiais\npara obter informações\nou serviços."}
  ],
  slogan:"www.poupatempo.sp.gov.br"
},
{
  id:"viva-leite", nome:"Programa Viva Leite",
  cabecalho:{titulo:"Programa\nViva Leite", subtitulo:"Inscritos no Cad. Único\n6 meses a 6 anos de idade", subtituloNormal:true},
  lista:["Carteira de Vacinação;","R.G. da mãe e da criança;","Nº NIS da mãe e da criança;","Comp. de residência;","Peso e altura atual da criança."],
  slogan:"Após avaliação social seu pedido será atendido conforme surgimento de vaga."
}

/* ===== AGENDAMENTO: campos "data", "hora" e "tecnico" são linhas para escrever à mão ===== */
,{
  id:"ag-atendimento-acolhida", nome:"Agendamento – Atendimento Acolhida", categoria:"Agendamento", copias:4,
  cabecalho:{titulo:"Atendimento Acolhida", tamanho:7.5, compacto:true, subtitulo:"CRAS Boiçucanga"},
  campos:[{tipo:"dia",valor:"Quarta-feira"},{tipo:"data",rotulo:"Data:"},{tipo:"hora",rotulo:"Horário:"}],
  aviso:{destaque:"Não atenderemos com atraso"},
  contatos:[{tipo:"telefone",valor:"12 3865-1527 / 12 3865-3807"},{tipo:"whatsapp",valor:"12 3865-1527"}]
},
{
  id:"ag-atendimento-tecnico", nome:"Agendamento – Atendimento Técnico", categoria:"Agendamento", copias:4,
  cabecalho:{titulo:"Atendimento Técnico", tamanho:7.5, compacto:true, subtitulo:"CRAS Boiçucanga"},
  campos:[{tipo:"data",rotulo:"Data:"},{tipo:"hora",rotulo:"Horário:"},{tipo:"tecnico",rotulo:"Técnico:"}],
  aviso:{texto:"Comparecer com 5 minutos de antecedência", destaque:"Não atenderemos com atraso"},
  contatos:[{tipo:"telefone",valor:"12 3865-1527 / 12 3865-3807"}]
},
{
  id:"ag-reuniao-paif", nome:"Agendamento – Reunião (PAIF)", categoria:"Agendamento", copias:4,
  cabecalho:{titulo:"Reunião (PAIF)", tamanho:9, compacto:true, subtitulo:"CRAS Boiçucanga"},
  campos:[{tipo:"data",rotulo:"Data:"},{tipo:"hora",rotulo:"Horário:"},{tipo:"tecnico",rotulo:"Técnico:"}],
  aviso:{destaque:"Comparecer com 5 minutos de antecedência"},
  contatos:[{tipo:"telefone",valor:"12 3865-1527 / 12 3892-1568"}]
},
{
  id:"ag-oficina-condicionalidade", nome:"Agendamento – Oficina de Condicionalidade", categoria:"Agendamento", copias:4,
  cabecalho:{titulo:"Oficina de\nCondicionalidade", tamanho:8, compacto:true, subtitulo:"CRAS Boiçucanga"},
  campos:[{tipo:"data",rotulo:"Data:"},{tipo:"hora",rotulo:"Horário:"}],
  aviso:{texto:"Comparecer com 15 minutos de antecedência", destaque:"Não atenderemos com atraso"},
  contatos:[{tipo:"telefone",valor:"12 3865-1527 / 12 3865-3807"}]
},
{
  id:"ag-oficina-beneficio-eventual", nome:"Agendamento – Oficina de Benefício Eventual", categoria:"Agendamento", copias:4,
  cabecalho:{titulo:"Oficina de\nBenefício Eventual", tamanho:8, compacto:true, subtitulo:"CRAS Boiçucanga"},
  campos:[{tipo:"data",rotulo:"Data:"},{tipo:"hora",rotulo:"Horário:"}],
  aviso:{texto:"Comparecer com 15 minutos de antecedência", destaque:"Não atenderemos com atraso"},
  contatos:[{tipo:"telefone",valor:"12 3865-1527 / 12 3865-3807"}]
}
];
