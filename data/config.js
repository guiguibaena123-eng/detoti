/* ============================================================
   DADOS DO SITE DA DETOTI
   Tudo o que muda com o tempo fica aqui. Mude só o que está
   entre aspas e salve. Não apague vírgulas nem chaves.
   ============================================================ */
window.DETOTI = {
  // true = prévia (faixa no topo e Google não indexa). false = site oficial.
  PROTOTIPO: true,

  NOME: "DeToti",
  RAZAO_SOCIAL: "Detoti Distribuidora de Produtos LTDA",
  CNPJ: "15.220.145/0001-75",
  DESDE: "2012",

  // WhatsApp só com números: 55 + DDD + número (é o mesmo número do telefone fixo)
  WHATSAPP: "551123060128",
  WHATSAPP_TEXTO: "(11) 2306-0128",
  TELEFONE: "1123060128",
  TELEFONE_TEXTO: "(11) 2306-0128",
  EMAIL: "contato@detoti.com.br",
  INSTAGRAM: "detoti.produtos",

  ENDERECO: {
    rua: "Rua Rio Verde, 2201",
    bairro: "Vila Genioli",
    cidade: "São Paulo",
    uf: "SP",
    cep: "" // [confirmar] CEP do número 2201
  },
  // [confirmar] horário de atendimento. Deixe "" para não mostrar.
  HORARIO: "",

  SITE_URL: "https://detoti.com.br",

  // Mensagem que já vem escrita quando o cliente toca em "Pedir orçamento"
  MSG_PADRAO: "Olá, DeToti! Gostaria de pedir um orçamento.",

  /* As 4 linhas de produtos. "itens" são EXEMPLOS para confirmar com a
     empresa: troque, tire ou acrescente à vontade.
     "resumo" é a frase curta do rótulo do galão e "destaques" são as 3 palavras
     em etiqueta logo abaixo dela (os detalhes ficam na seção abaixo do galão). */
  LINHAS: [
    {
      id: "limpeza",
      nome: "Produtos de Limpeza",
      curto: "Limpeza",
      resumo: "Áreas comuns, cozinhas, banheiros e pisos.",
      destaques: ["Detergentes", "Cloro", "Ceras"],
      cor: "#7CC242",
      chamada: "Para o dia a dia de áreas comuns, escritórios, cozinhas, banheiros, áreas externas e pisos delicados.",
      itens: [
        "Detergentes e desengordurantes",
        "Desinfetantes perfumados",
        "Água sanitária e cloro",
        "Limpadores multiuso e limpa-vidros",
        "Ceras e produtos para pisos",
        "Sabonete líquido e álcool 70%",
        "Aromatizantes e odorizadores"
      ]
    },
    {
      id: "piscina",
      nome: "Tratamento de Piscina",
      curto: "Piscina",
      resumo: "Água cristalina o ano inteiro.",
      destaques: ["Cloro", "Algicidas", "Ajuste de pH"],
      cor: "#00B8DE",
      chamada: "Água cristalina na piscina de casa, do clube ou do condomínio, o ano inteiro.",
      itens: [
        "Cloro granulado e em pastilhas",
        "Algicidas",
        "Clarificantes e floculantes",
        "Elevador e redutor de pH",
        "Sulfato de alumínio",
        "Escovas, peneiras e aspiradores"
      ]
    },
    {
      id: "descartaveis",
      nome: "Descartáveis em Geral",
      curto: "Descartáveis",
      resumo: "Copa, banheiros e eventos abastecidos.",
      destaques: ["Copos", "Papel", "Sacos de lixo"],
      cor: "#F5B700",
      chamada: "Copa, banheiros e eventos abastecidos sem faltar nada.",
      itens: [
        "Copos, pratos e talheres",
        "Papel higiênico e papel toalha",
        "Guardanapos e bobinas",
        "Sacos de lixo de vários tamanhos",
        "Luvas, toucas e aventais",
        "Embalagens e marmitex"
      ]
    },
    {
      id: "equipamentos",
      nome: "Equipamentos em Geral",
      curto: "Equipamentos",
      resumo: "Lixeiras, rodos e tudo para limpar.",
      destaques: ["Lixeiras", "Rodos", "Mops"],
      cor: "#B59AE8",
      chamada: "Lixeiras, rodos e tudo o que a equipe usa para qualquer tipo de limpeza, do hall à garagem.",
      itens: [
        "Lixeiras e contêineres",
        "Rodos, vassouras e pás",
        "Mops e baldes espremedores",
        "Carrinhos funcionais de limpeza",
        "Placas de sinalização (piso molhado)",
        "Dispensers de papel e sabonete",
        "Panos, esponjas e fibras"
      ]
    }
  ],

  // Quem a DeToti atende (aparece em "Indicado para")
  PUBLICO: ["Residências", "Empresas", "Condomínios", "Asilos e casas de repouso", "Escolas", "Entidades"]
};
