/* Para criar um informativo novo: copie um bloco abaixo, mude o "id" e os textos.
   formato: "quadrado" ou "paisagem"
   itens[].tipo: endereco | telefone | whatsapp | email | horario
   Use \n para quebrar linha. Blocos que você não preencher simplesmente não aparecem. */
window.INFORMATIVOS=[
{
  id:"cras-boicucanga", nome:"CRAS Boiçucanga", formato:"paisagem",
  cabecalho:{titulo:"CRAS", tamanho:15, subtitulo:"Centro de Referência\nda Assistência Social", local:"Boiçucanga"},
  itens:[
    {tipo:"endereco", valor:"Rua Sgto. Filisbino\nTeodoro da Silva, 200", complemento:"(Rua do Atena Praia Hotel)"},
    {tipo:"telefone", rotulo:"Telefones:", valor:"3865-1527 / 3865-3807"},
    {tipo:"whatsapp", rotulo:"WhatsApp:", valor:"12 3865-1527"}
  ],
  slogan:"CRAS, juntos por uma comunidade mais forte!"
},
{
  id:"agiliza-sao-sebastiao", nome:"Agiliza São Sebastião", formato:"quadrado",
  cabecalho:{titulo:"Agiliza São", destaque:"Sebastião", pin:true, endereco:"Avenida Guarda Mor Lobo Viana,\n335, Centro, São Sebastião"},
  horario:"segunda a sexta-feira,\ndas 9h às 16h30",
  itens:[
    {tipo:"telefone", rotulo:"Telefones:", valor:"(12) 3891-3419 / 3891-3422"},
    {tipo:"whatsapp", rotulo:"WhatsApp:", valor:"(12) 99112-0361"}
  ],
  rodape:[
    {rotulo:"E-mail:", texto:"agiliza-pmss@saosebastiao.sp.gov.br"},
    {texto:"segunda a sexta-feira, das 9h às 16h30"}
  ]
}
];
