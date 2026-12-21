/* Para criar um informativo novo: copie um bloco abaixo, mude o "id" e os textos.
   Todos os informativos são quadrados.
   cabecalho: titulo ("\n" quebra linha), destaque (linha amarela), subtitulo, endereco, local, pin:true,
              linhas:[{t:"Texto", c:"y"(amarelo), tam:5}] (para controlar cada linha do título)
   itens[].tipo: endereco | telefone | whatsapp | email | horario  (rotulo, valor, complemento)
   categoria: "Agendamento" agrupa na página inicial; copias: quantas por folha ao abrir a impressão (1, 2, 4, 6 ou 12)
   verso: {mesma estrutura} = 2ª página da impressão, nas costas da frente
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
  id:"cadastro-unico", nome:"Cadastro Único – Centro",
  cabecalho:{titulo:"Cadastro\nÚnico", tamanho:10, subtitulo:"Contato", local:"Centro"},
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
    {tipo:"telefone", valor:"12 3893-3300\n0800 773 4340"},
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
  slogan:"sepedi@saosebastiao.sp.gov.br",
  copias:4,
  /* verso: sai na 2ª página, nas costas do informativo de contato (imprimir frente e verso) */
  verso:{
    cabecalho:{linhas:[{t:"Documentos"},{t:"necessários",c:"y"}], tamanho:8, compacto:true, endereco:"SEPEDI – para seu atendimento compareça com:"},
    lista:["RG","CPF","Cartão SUS","Comprovante de residência no nome do responsável","Comprovante de renda","Laudo médico atualizado há no máximo 6 meses"]
  }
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
,
{
  id:"cadastro-unico-boicucanga", nome:"Cadastro Único – Boiçucanga",
  cabecalho:{titulo:"Cadastro\nÚnico", tamanho:10, subtitulo:"Contato", local:"Boiçucanga"},
  itens:[
    {tipo:"endereco", valor:"Rua Sgto. Filisbino\nTeodoro da Silva, 200", complemento:"(Rua do Atena Praia Hotel)"},
    {tipo:"telefone", rotulo:"Telefone:", valor:"12 3892-1568"},
    {tipo:"whatsapp", rotulo:"WhatsApp:", valor:"12 99211-7483"}
  ],
  slogan:"Cadastro Único, juntos por uma comunidade mais forte!"
},
{
  id:"caps-i", nome:"CAPS I – Topolândia",
  cabecalho:{titulo:"CAPS I", tamanho:12, subtitulo:"Centro de Atenção\nPsicossocial", local:"Topolândia"},
  itens:[
    {tipo:"endereco", rotulo:"Endereço:", valor:"Rua Antônio Pereira da Silva,\ns/nº - Topolândia"},
    {tipo:"telefone", rotulo:"Telefones:", valor:"12 3892-3470\n12 3892-1835"}
  ],
  slogan:"CAPS I, juntos por uma comunidade mais forte!"
},
{
  id:"caps-infantil", nome:"CAPS Infantil – Centro",
  cabecalho:{titulo:"CAPS Infantil", tamanho:10, subtitulo:"Centro de Atenção\nPsicossocial", local:"Centro"},
  itens:[
    {tipo:"endereco", rotulo:"Endereço:", valor:"Rua João Cupertino Santos, 58\nCentro"},
    {tipo:"telefone", rotulo:"Telefone:", valor:"12 3893-0900"}
  ],
  slogan:"CAPS Infantil, juntos por uma comunidade mais forte!"
},
{
  id:"sesau", nome:"SESAU – Secretaria de Saúde",
  cabecalho:{titulo:"SESAU", tamanho:12, subtitulo:"Secretaria Municipal de Saúde"},
  itens:[
    {tipo:"telefone", rotulo:"Telefone:", valor:"(12) 3891-3469"},
    {tipo:"telefone", rotulo:"Ouvidoria Saúde:", valor:"0800 770 0029"},
    {tipo:"horario", valor:"Atendimento das 8h às 17h,\nde segunda a sexta-feira"}
  ]
},
{
  id:"cip-costa-sul", nome:"CIP Costa Sul",
  cabecalho:{titulo:"CIP\nCosta Sul", tamanho:10},
  itens:[{tipo:"whatsapp", rotulo:"WhatsApp:", valor:"12 98828 1511"}]
},
{
  id:"siga-antenado", nome:"Siga Antenado",
  cabecalho:{titulo:"Siga\nAntenado", tamanho:10},
  itens:[{tipo:"telefone", rotulo:"Telefone:", valor:"0800 729 2404"}]
},
/* ===== SAÚDE – COSTA SUL (fonte: fspss.org.br/unidades) ===== */
{
  id:"saude-hospital-costa-sul", nome:"Saúde – Hospital da Costa Sul", categoria:"Saúde Costa Sul",
  cabecalho:{titulo:"Hospital da", destaque:"Costa Sul", tamanho:10, local:"Boiçucanga"},
  itens:[
    {tipo:"endereco", rotulo:"Endereço:", valor:"Rua Imperatriz, 39\nBoiçucanga"},
    {tipo:"telefone", rotulo:"Telefone:", valor:"12 3865-2040"}
  ]
},
{
  id:"saude-boicucanga", nome:"Saúde – Boiçucanga (UBS e USF)", categoria:"Saúde Costa Sul",
  cabecalho:{linhas:[{t:"Saúde"},{t:"Boiçucanga",c:"y"}], tamanho:8.5, compacto:true, subtitulo:"Unidades de Saúde", endereco:"Rua Tropicanga, 22 - Boiçucanga"},
  itens:[
    {tipo:"telefone", rotulo:"Centro de Saúde Dr. Arno Sens", valor:"12 3865-1532"},
    {tipo:"telefone", rotulo:"USF Boiçucanga I", valor:"12 3865-4103"},
    {tipo:"telefone", rotulo:"USF Boiçucanga II / UBS", valor:"12 3865-3877"}
  ]
},
{
  id:"saude-reabilitacao-ciama-boicucanga", nome:"Saúde – Reabilitação e CIAMA Boiçucanga", categoria:"Saúde Costa Sul",
  cabecalho:{linhas:[{t:"Saúde"},{t:"Boiçucanga",c:"y"}], tamanho:8.5, compacto:true, subtitulo:"Reabilitação e Aleitamento", endereco:"Av. Walkir Vergani, 878 - 1º andar\nBoiçucanga"},
  itens:[
    {tipo:"telefone", rotulo:"Centro de Reabilitação", valor:"12 3865-4008 / 12 99793-8986"},
    {tipo:"telefone", rotulo:"CIAMA (Aleitamento Materno)", valor:"12 3865-8087"}
  ]
},
{
  id:"saude-maresias", nome:"Saúde – Maresias", categoria:"Saúde Costa Sul",
  cabecalho:{linhas:[{t:"Saúde"},{t:"Maresias",c:"y"}], tamanho:10, compacto:true, subtitulo:"Unidades de Saúde", endereco:"Rua Sebastião Romão Cesar, 750 - Maresias"},
  itens:[
    {tipo:"telefone", rotulo:"USF Maresias I e III", valor:"12 3865-6605"},
    {tipo:"telefone", rotulo:"USF Maresias II", valor:"12 3865-7879"}
  ]
},
{
  id:"saude-pauba", nome:"Saúde – Paúba", categoria:"Saúde Costa Sul",
  cabecalho:{linhas:[{t:"Saúde"},{t:"Paúba",c:"y"}], tamanho:10, compacto:true, subtitulo:"Unidades de Saúde"},
  itens:[
    {tipo:"telefone", rotulo:"USF Paúba", valor:"12 3865-7879"},
    {tipo:"endereco", rotulo:"Endereço:", valor:"Rua Bragança Paulista, 180\nPaúba"}
  ]
},
{
  id:"saude-juquehy", nome:"Saúde – Juquehy", categoria:"Saúde Costa Sul",
  cabecalho:{linhas:[{t:"Saúde"},{t:"Juquehy",c:"y"}], tamanho:10, compacto:true, subtitulo:"Unidades de Saúde"},
  itens:[
    {tipo:"telefone", rotulo:"USF Juquehy I", valor:"12 3863-2030", complemento:"Av. Benedito Isidoro de Moraes, 175"},
    {tipo:"telefone", rotulo:"USF Juquehy II", valor:"12 3863-3084", complemento:"Rua Ladislau Serafim dos Santos, 222"}
  ]
},
{
  id:"saude-barra-do-sahy", nome:"Saúde – Barra do Sahy", categoria:"Saúde Costa Sul",
  cabecalho:{linhas:[{t:"Saúde"},{t:"Barra do Sahy",c:"y"}], tamanho:9, compacto:true, subtitulo:"Unidades de Saúde"},
  itens:[
    {tipo:"telefone", rotulo:"USF Barra do Sahy", valor:"12 3863-7127"},
    {tipo:"endereco", rotulo:"Endereço:", valor:"Rua Zeferino Marquez, 66\nVila Sahy"}
  ]
},
{
  id:"saude-camburi", nome:"Saúde – Camburi", categoria:"Saúde Costa Sul",
  cabecalho:{linhas:[{t:"Saúde"},{t:"Camburi",c:"y"}], tamanho:10, compacto:true, subtitulo:"Unidades de Saúde", endereco:"Rua Bandeirantes, 35 - Camburi"},
  itens:[
    {tipo:"telefone", rotulo:"USF Camburi I", valor:"12 3865-3069"},
    {tipo:"telefone", rotulo:"USF Camburi II", valor:"12 3865-4121"}
  ]
},
{
  id:"saude-barra-do-una", nome:"Saúde – Barra do Una", categoria:"Saúde Costa Sul",
  cabecalho:{linhas:[{t:"Saúde"},{t:"Barra do Una",c:"y"}], tamanho:9, compacto:true, subtitulo:"Unidades de Saúde"},
  itens:[
    {tipo:"telefone", rotulo:"USF Barra do Una", valor:"12 3867-1331"},
    {tipo:"endereco", rotulo:"Endereço:", valor:"Rua Olinda, 75\nBarra do Una"}
  ]
},
{
  id:"saude-boraceia", nome:"Saúde – Boracéia", categoria:"Saúde Costa Sul",
  cabecalho:{linhas:[{t:"Saúde"},{t:"Boracéia",c:"y"}], tamanho:10, compacto:true, subtitulo:"Unidades de Saúde"},
  itens:[
    {tipo:"telefone", rotulo:"USF Boracéia", valor:"12 3867-6109"},
    {tipo:"endereco", rotulo:"Endereço:", valor:"Rod. Manoel Hipólito do Rego, 764\nBoracéia"}
  ]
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
  contatos:[{tipo:"telefone",valor:"12 3865-1527 / 12 3865-3807"}]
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
