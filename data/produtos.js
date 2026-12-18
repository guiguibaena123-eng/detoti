/* ============================================================
   PRODUTOS DA DETOTI (páginas de cada linha)
   ------------------------------------------------------------
   São EXEMPLOS para trocar pelos produtos de verdade.
   Cada linha (limpeza, piscina, descartaveis, equipamentos) tem
   grupos; o nome do grupo deve ser igual a um item da lista
   "itens" da linha em data/config.js.

   Cada produto:
     nome:  nome que aparece no cartão
     emb:   desenho da embalagem (frasco, borrifador, galao, balde,
            pote, saco, fardo, caixa, pacote, prato, talher, luva,
            touca, avental, marmitex, spray, escova, peneira,
            aspirador, cabo, lixeira, conteiner, rodo, vassoura, pa,
            mop, espremedor, carrinho, placa, dispenser, pano,
            esponja)
     tam:   tamanhos/embalagens que a pessoa pode escolher
     desc:  uma frase curta (opcional)
     foto:  caminho de uma foto real (opcional; quando tiver, troca o desenho)
     ficha: ficha técnica, lista de [campo, valor] (aparece em "Ficha técnica")
     descricao: texto completo que aparece em "Descrição do produto" na página
            de cada opção (linha em branco no texto = novo parágrafo)
     variacoes: as MARCAS/opções do produto (o "Saber mais" abre a lista
            delas; cada uma tem a sua página com o botão "Entre em contato").
            Sem este campo, o protótipo mostra "Marca A", "Marca B"… de exemplo.
            Exemplo:
              variacoes: [
                { marca: "Nome da marca", tam: ["2 L", "5 L"], foto: "img/produtos/lavanda-marca.jpg" },
                { marca: "Outra marca", tam: ["5 L"], desc: "frase própria (opcional)", detalhes: "texto longo (opcional)" }
              ]
   ============================================================ */
window.DETOTI.PRODUTOS = {
  limpeza: [
    { grupo: "Detergentes e desengordurantes", produtos: [
      { nome: "Detergente neutro", emb: "frasco", tam: ["500 mL", "5 L"], desc: "Louças, superfícies e limpeza do dia a dia.",
        descricao: "Detergente de pH neutro para a limpeza do dia a dia. Remove gordura leve e sujeira de louças, bancadas, azulejos e pisos sem agredir as superfícies nem ressecar as mãos. Rende bem quando diluído em água e pode ser usado puro em sujeiras localizadas.",
        ficha: [["Aparência", "Líquido viscoso"], ["Cor", "Incolor ou amarelo-claro"], ["Perfume", "Neutro ou leve"], ["pH", "Neutro (6,5 a 7,5)"], ["Princípio ativo", "Tensoativo aniônico biodegradável"], ["Diluição de uso", "Até 1:50 em água, ou puro na esponja"], ["Validade", "24 meses"], ["Armazenamento", "Local fresco, longe do sol"]],
        variacoes: [
          { marca: "Detergente Limpol Neutro", fabricante: "Bombril", tam: ["500 mL", "5 L"], foto: "img/produtos/detergente-neutro-detergente-limpol-neutro-2.webp", fotos: ["img/produtos/detergente-neutro-detergente-limpol-neutro-3.webp"] },
          { marca: "Detergente Líquido Ypê Neutro", fabricante: "Ypê", tam: ["500 mL", "5 L"], foto: "img/produtos/detergente-neutro-detergente-liquido-ype-neutro-2.webp", fotos: ["img/produtos/detergente-neutro-detergente-liquido-ype-neutro-3.webp"] },
          { marca: "Detergente Líquido Agi Fácil Neutro", fabricante: "Archote", tam: ["500 mL"], foto: "img/produtos/detergente-neutro-detergente-liquido-agifacil-neutro.webp" },
          { marca: "Detergente Líquido Ypê Clear", fabricante: "Ypê", tam: ["500 mL"], foto: "img/produtos/detergente-neutro-detergente-liquido-ype-clear.webp" },
          { marca: "Dergente Limpol Cristal", fabricante: "Bombril", tam: ["500 mL", "5 L"], foto: "img/produtos/detergente-neutro-dergente-limpol-cristal.webp", fotos: ["img/produtos/detergente-neutro-dergente-limpol-cristal-2.webp"] }
        ] },
      { nome: "Desengordurante", emb: "galao", tam: ["5 L"], desc: "Cozinhas, coifas e pisos com gordura.",
        variacoes: [
          { marca: "Detergente Desincrustrante Seven Grill", fabricante: "Sevengel", tam: ["1 L", "5 L"], foto: "img/produtos/desengordurante-detergente-desincrustrante-seven-grill.webp", fotos: ["img/produtos/desengordurante-detergente-desincrustrante-seven-grill-2.webp"] },
          { marca: "Desincrustrante PROKitchen Limpa Coifa e Grill", fabricante: "Audax", tam: ["5 L"], foto: "img/produtos/desengordurante-desincrustrante-prokitchen-limpa-coifa-e-gri.webp" }
        ] },
      { nome: "Limpador pesado alcalino", emb: "galao", tam: ["5 L"], desc: "Sujeira difícil em pisos e áreas externas.",
        descricao: "Limpador de alta ação para sujeira difícil: barro, fuligem, manchas de pneu e encardido em pisos de garagens, calçadas, quadras e áreas externas. Pode ser usado com esfregão, vassoura ou lavadora de piso. Use luvas e enxágue bem depois da aplicação.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Incolor a verde"], ["Perfume", "Sem perfume"], ["pH", "Alcalino (12 a 13,5)"], ["Princípio ativo", "Hidróxido de sódio e tensoativos"], ["Diluição de uso", "1:20 a 1:100, conforme a sujeira"], ["Validade", "24 meses"], ["Cuidados", "Usar luvas e óculos; enxaguar bem"]] }
    ] },
    { grupo: "Desinfetantes perfumados", produtos: [
      { nome: "Desinfetantes Valência", emb: "galao", tam: ["5 L"], desc: "Limpa, desinfeta e deixa o ambiente perfumado.",
        descricao: "Desinfetante de uso geral com perfume de lavanda. Limpa, elimina germes e bactérias e deixa o ambiente perfumado por mais tempo. Ideal para pisos, banheiros, áreas comuns, corredores e recepções. Pode ser usado diluído na limpeza diária ou puro em ralos e vasos sanitários.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Lilás"], ["Perfume", "Lavanda"], ["pH", "Neutro (6 a 8)"], ["Princípio ativo", "Quaternário de amônio"], ["Ação", "Bactericida"], ["Diluição de uso", "1:10 a 1:30 na limpeza diária"], ["Validade", "24 meses"]],
        variacoes: [
          { marca: "Desinfetante Lavanda", fabricante: "Valência", tam: ["5 L"], foto: "img/produtos/desinfetantes-valencia-desinfetante-lavanda.webp" },
          { marca: "Desinfetante Dovie", fabricante: "Valência", tam: ["5 L"], foto: "img/produtos/desinfetantes-valencia-desinfetante-dovie.webp" },
          { marca: "Desinfetante Casa Limpa", fabricante: "Valência", tam: ["5 L"], foto: "img/produtos/desinfetantes-valencia-desinfetante-casa-limpa.webp" },
          { marca: "Desinfetante Floral", fabricante: "Valência", tam: ["5 L"], foto: "img/produtos/desinfetantes-valencia-desinfetante-floral.webp" },
          { marca: "Desinfetante Giovanna Baby", fabricante: "Valência", tam: ["5 L"], foto: "img/produtos/desinfetantes-valencia-desinfetante-giovanna-baby.webp" },
          { marca: "Desinfetante Brisa", fabricante: "Valência", tam: ["5 L"], foto: "img/produtos/desinfetantes-valencia-desinfetante-brisa.webp" },
          { marca: "Desinfetante Talco", fabricante: "Valência", foto: "img/produtos/desinfetantes-valencia-desinfetante-talco.webp" }
        ] },
      { nome: "Desinfetantes Facilita", emb: "galao", tam: ["2 L", "5 L"], desc: "Perfume fresco para banheiros e áreas comuns.",
        descricao: "Desinfetante com perfume fresco de eucalipto, muito usado em banheiros, vestiários e áreas de grande circulação. Limpa e desinfeta pisos, azulejos, ralos e lixeiras, deixando sensação de ambiente limpo. Rende bem quando diluído em água.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Verde"], ["Perfume", "Eucalipto"], ["pH", "Neutro (6 a 8)"], ["Princípio ativo", "Quaternário de amônio"], ["Ação", "Bactericida"], ["Diluição de uso", "1:10 a 1:30 na limpeza diária"], ["Validade", "24 meses"]],
        variacoes: [
          { marca: "Desinfetante Facilita", fabricante: "Audax", tam: ["2 L", "5 L"], foto: "img/produtos/desinfetantes-facilita-desinfetante-facilita-5.webp", fotos: ["img/produtos/desinfetantes-facilita-desinfetante-facilita-6.webp"] }
        ] },
      { nome: "Desinfetantes Butterfly", emb: "galao", tam: ["5 L"], desc: "Perfume suave e duradouro.",
        descricao: "Desinfetante com perfume floral suave e duradouro, indicado para salas, quartos, recepções e ambientes onde o perfume não pode ser forte. Limpa e desinfeta pisos e superfícies laváveis, deixando o ambiente agradável por horas.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Rosa"], ["Perfume", "Floral suave"], ["pH", "Neutro (6 a 8)"], ["Princípio ativo", "Quaternário de amônio"], ["Ação", "Bactericida"], ["Diluição de uso", "1:10 a 1:30 na limpeza diária"], ["Validade", "24 meses"]],
        variacoes: [
          { marca: "Desinfetantes Butterfly", fabricante: "Audax", tam: ["5 L"], foto: "img/produtos/desinfetantes-butterfly-desinfetantes-butterfly-marine.webp", fotos: ["img/produtos/desinfetantes-butterfly-desinfetantes-butterfly.webp", "img/produtos/desinfetantes-butterfly-desinfetantes-butterfly-2.webp", "img/produtos/desinfetantes-butterfly-desinfetantes-butterfly-3.webp", "img/produtos/desinfetantes-butterfly-desinfetantes-butterfly-4.webp"] }
        ] }
    ] },
    { grupo: "Água sanitária e cloro", produtos: [
      { nome: "Água Sanitária", emb: "frasco", tam: ["1 L", "2 L", "5 L"], desc: "Alvejante e bactericida de uso geral.",
        descricao: "Alvejante e bactericida à base de hipoclorito de sódio. Desinfeta pisos, banheiros, ralos, lixeiras e panos de limpeza, e ajuda a clarear roupas brancas. Também é usada na higienização de frutas e verduras, na diluição indicada no rótulo. Não misture com outros produtos.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Amarelo-esverdeado claro"], ["Odor", "Característico de cloro"], ["Princípio ativo", "Hipoclorito de sódio"], ["Teor de cloro ativo", "2,0% a 2,5%"], ["Ação", "Alvejante e bactericida"], ["Validade", "6 meses"], ["Cuidados", "Não misturar com outros produtos"]],
        variacoes: [
          { marca: "Água Sanitária Facilita", fabricante: "Audax", tam: ["1 L", "2 L", "5 L"], foto: "img/produtos/facilita-agua-sanitaria-facilita-5.webp", fotos: ["img/produtos/facilita-agua-sanitaria-facilita-7.webp", "img/produtos/facilita-agua-sanitaria-facilita-8.webp"] },
          { marca: "Água Sanitária Agi Fácil", fabricante: "Archote", tam: ["1 L", "2 L", "5 L"], foto: "img/produtos/facilita-agua-sanitaria-agi-facil.webp", fotos: ["img/produtos/facilita-agua-sanitaria-agi-facil-2.webp", "img/produtos/facilita-agua-sanitaria-agi-facil-3.webp"] }
        ] },
      { nome: "Hipoclorito de Sódio", emb: "galao", tam: ["1 L", "5 L"], desc: "Alta concentração para diluir.",
        descricao: "Hipoclorito de sódio em alta concentração, para quem precisa diluir e render mais. Usado na desinfecção de grandes áreas, caixas d'água, pisos, banheiros coletivos e no tratamento de água. Manuseie com luvas e sempre diluído conforme a orientação do rótulo.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Amarelo-esverdeado"], ["Odor", "Característico de cloro"], ["Princípio ativo", "Hipoclorito de sódio"], ["Teor de cloro ativo", "10% a 12%"], ["Uso", "Sempre diluído"], ["Validade", "3 a 6 meses"], ["Cuidados", "Usar luvas e óculos; guardar fechado e longe do sol"]],
        variacoes: [
          { marca: "Hipoclorito de Sódio Butterfly", fabricante: "Audax", tam: ["1 L", "5 L"], foto: "img/produtos/hipoclorito-de-sodio-hipoclorito-de-sodio-butterfly.webp", fotos: ["img/produtos/hipoclorito-de-sodio-hipoclorito-de-sodio-butterfly-2.webp"] },
          { marca: "Hipoclorito de Sódio Agi Pro Deep Wash", fabricante: "Archote", tam: ["5 L"], foto: "img/produtos/hipoclorito-de-sodio-hipoclorito-de-sodio-agi-pro.webp" }
        ] },
      { nome: "Detergente Clorado", emb: "galao", tam: ["5 L"],
        variacoes: [
          { marca: "Detergente Clorado Gold", fabricante: "Audax", tam: ["5 L"], foto: "img/produtos/detergente-clorado-detergente-clorado-gold.webp" },
          { marca: "Detergente Clorado Agi Pro Cleene", fabricante: "Archote", tam: ["5 L"], foto: "img/produtos/detergente-clorado-detergente-clorado-agi-pro-cleene.webp" }
        ] }
    ] },
    { grupo: "Limpadores multiuso e limpa-vidros", produtos: [
      { nome: "Limpador multiuso", emb: "borrifador", tam: ["500 mL", "5 L"], desc: "Bancadas, azulejos, portas e eletrodomésticos.",
        descricao: "Limpador pronto para uso que tira gordura e sujeira do dia a dia de bancadas, mesas, azulejos, portas, interruptores e eletrodomésticos. Seca rápido e não deixa resíduos. A versão de 5 L serve para reabastecer os borrifadores.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Incolor ou azul"], ["Perfume", "Leve"], ["pH", "Levemente alcalino (8 a 10)"], ["Princípio ativo", "Tensoativos e solventes"], ["Uso", "Pronto para uso"], ["Secagem", "Rápida, sem resíduo"], ["Validade", "24 meses"]],
        variacoes: [
          { marca: "Limpador Veja Multiuso Gold Original", fabricante: "Veja", tam: ["500 mL"], foto: "img/produtos/limpador-multiuso-limpador-veja-multiuso-gold-original.webp", fotos: ["img/produtos/limpador-multiuso-limpador-veja-multiuso-gold-original-2.webp"] },
          { marca: "Limpador Multiuso Facilita", fabricante: "Audax", tam: ["500 mL"], foto: "img/produtos/limpador-multiuso-limpador-multiuso-facilita.webp", fotos: ["img/produtos/limpador-multiuso-limpador-multiuso-facilita-2.webp", "img/produtos/limpador-multiuso-limpador-multiuso-facilita-3.webp", "img/produtos/limpador-multiuso-limpador-multiuso-facilita-4.webp", "img/produtos/limpador-multiuso-limpador-multiuso-facilita-5.webp"] },
          { marca: "Multiuso Perfumado Incolor Valência", fabricante: "Valência", tam: ["5 L"], foto: "img/produtos/limpador-multiuso-multiuso-perfumado-incolor-valencia.webp" },
          { marca: "Multiuso Poly Valência", fabricante: "Valência", tam: ["5 L"], foto: "img/produtos/limpador-multiuso-multiuso-poly-valencia.webp" },
          { marca: "Limpador Multiplic Multiuso Butterfly", fabricante: "Audax", tam: ["5 L"], foto: "img/produtos/limpador-multiuso-limpador-multiplic-multiuso-butterfly.webp" }
        ] },
      { nome: "Limpa-vidros", emb: "borrifador", tam: ["500 mL", "5 L"], desc: "Vidros e espelhos sem manchas.",
        descricao: "Limpa vidros, espelhos, janelas, vitrines e telas de vidro sem deixar manchas nem marcas de pano. Secagem rápida e brilho na hora. Aplique com borrifador e espalhe com pano macio ou papel toalha.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Azul"], ["Perfume", "Leve"], ["pH", "Levemente alcalino (8 a 10)"], ["Princípio ativo", "Álcool e tensoativos"], ["Uso", "Pronto para uso"], ["Secagem", "Rápida, sem manchas"], ["Validade", "24 meses"]],
        variacoes: [
          { marca: "Limpa Vidros Veja Vidrex", fabricante: "Veja", tam: ["500 mL"], foto: "img/produtos/limpa-vidros-limpa-vidros-veja-vidrex.webp" },
          { marca: "Limpa Vidros Facilita", fabricante: "Audax", tam: ["500 mL"], foto: "img/produtos/limpa-vidros-limpa-vidros-facilita.webp" },
          { marca: "Limpa Vidros Vidrax Butterfly", fabricante: "Audax", tam: ["5 L"], foto: "img/produtos/limpa-vidros-limpa-vidros-vidrax-butterfly.webp" }
        ] }
    ] },
    { grupo: "Ceras e produtos para pisos", produtos: [
      { nome: "Cera líquida", emb: "galao", tam: ["5 L"], desc: "Brilho e proteção para pisos.",
        descricao: "Cera para pisos que dá brilho e cria uma camada de proteção contra riscos e desgaste. Indicada para pisos frios, vinílicos, cerâmicos e de madeira com acabamento. Aplique em camadas finas com aplicador ou mop e deixe secar entre as demãos.",
        ficha: [["Aparência", "Líquido leitoso"], ["Cor", "Incolor ou vermelha"], ["Acabamento", "Brilho"], ["Base", "Acrílica"], ["Rendimento", "Cerca de 40 m² por litro, por demão"], ["Secagem", "20 a 30 minutos por demão"], ["Pisos", "Cerâmica, vinílico, ardósia, granilite"], ["Validade", "24 meses"]] },
      { nome: "Removedor de cera", emb: "galao", tam: ["5 L"], desc: "Tira camadas antigas antes de encerar.",
        descricao: "Remove camadas antigas de cera e sujeira impregnada antes de uma nova aplicação. Deixa o piso limpo e pronto para receber cera nova, com acabamento mais bonito e uniforme. Use com esfregão ou enceradeira e enxágue bem.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Incolor a amarelo"], ["Odor", "Característico"], ["pH", "Alcalino (11 a 13)"], ["Princípio ativo", "Alcalinizantes e solventes"], ["Diluição de uso", "1:5 a 1:20"], ["Validade", "24 meses"], ["Cuidados", "Usar luvas; enxaguar bem antes de encerar"]] },
      { nome: "Limpador para porcelanato", emb: "galao", tam: ["5 L"], desc: "Limpa sem deixar marcas no piso.",
        descricao: "Limpador desenvolvido para porcelanato e pisos polidos. Limpa sem deixar marcas, manchas ou película, preservando o brilho natural do piso. Use diluído em água com mop ou pano bem torcido.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Incolor"], ["Perfume", "Leve"], ["pH", "Neutro (6,5 a 7,5)"], ["Princípio ativo", "Tensoativos de baixa espuma"], ["Diluição de uso", "1:50 a 1:100"], ["Acabamento", "Sem marcas nem película"], ["Validade", "24 meses"]] }
    ] },
    { grupo: "Sabonete líquido e álcool 70%", produtos: [
      { nome: "Sabonete líquido", emb: "galao", tam: ["5 L"], desc: "Para refil de saboneteiras.",
        descricao: "Sabonete líquido perfumado para refil de saboneteiras e dispensers. Limpa as mãos com espuma cremosa e não resseca a pele. Ideal para banheiros de empresas, condomínios, escolas, asilos e restaurantes.",
        ficha: [["Aparência", "Líquido perolado"], ["Cor", "Branco, rosa ou verde"], ["Perfume", "Suave"], ["pH", "Neutro, compatível com a pele (5,5 a 7)"], ["Base", "Tensoativos suaves e emolientes"], ["Uso", "Puro, em saboneteira ou dispenser"], ["Validade", "24 meses"]],
        variacoes: [
          { marca: "Sabonete Líquido Perolado Erva Doce Valência", fabricante: "Valência", tam: ["5 L"], foto: "img/produtos/sabonete-liquido-sabonete-liquido-perolado-erva-doce-valenci.webp" }
        ] },
      { nome: "Álcool 70% líquido", emb: "frasco", tam: ["1 L", "5 L"], desc: "Higienização de superfícies.",
        descricao: "Álcool etílico 70% para higienizar superfícies: mesas, maçanetas, corrimãos, teclados, balcões e equipamentos. Evapora rápido e não deixa resíduos. Mantenha longe do fogo e fora do alcance de crianças.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Incolor"], ["Odor", "Característico de álcool"], ["Composição", "Álcool etílico 70% INPM"], ["Ação", "Antisséptico de superfícies"], ["Uso", "Pronto para uso"], ["Validade", "24 meses"], ["Cuidados", "Inflamável; longe do fogo"]],
        variacoes: [
          { marca: "Álcool Facilita Bactericida 70º", fabricante: "Audax", tam: ["1 L", "5 L"], foto: "img/produtos/alcool-70-liquido-alcool-facilita-bactericida-70.webp" }
        ] },
      { nome: "Álcool 92% líquido", emb: "frasco", tam: ["1 L"],
        variacoes: [
          { marca: "Álcool Facilita 92,8º", fabricante: "Audax", tam: ["1 L"], foto: "img/produtos/alcool-92-liquido-alcool-facilita-92-8.webp" }
        ] },
      { nome: "Álcool 46% líquido", emb: "frasco", tam: ["1 L"],
        variacoes: [
          { marca: "Álcool Facilita Tradicional 46º", fabricante: "Audax", tam: ["1 L"], foto: "img/produtos/alcool-46-liquido-alcool-facilita-tradicional-46.webp" },
          { marca: "Álcool Perfumado Lavanda Coperalcool 46°INPM", fabricante: "Coperalcool", tam: ["1 L"], foto: "img/produtos/alcool-46-liquido-alcool-perfumado-lavanda-coperalcool-46-in-2.webp" }
        ] },
      { nome: "Álcool em gel 70%", emb: "frasco", tam: ["500 mL", "1 L", "5 L"], desc: "Higiene das mãos.",
        descricao: "Álcool em gel 70% para higiene das mãos quando não há água e sabonete por perto. Seca rápido e não deixa as mãos grudentas. A versão de 5 L serve para reabastecer frascos e dispensers de parede.",
        ficha: [["Aparência", "Gel"], ["Cor", "Incolor"], ["Odor", "Característico de álcool"], ["Composição", "Álcool etílico 70% INPM e espessante"], ["Uso", "Puro, nas mãos secas"], ["Hidratante", "Com emoliente"], ["Validade", "24 meses"], ["Cuidados", "Inflamável; longe do fogo"]],
        variacoes: [
          { marca: "Álcool em Gel All Clean 70º", fabricante: "Audax", tam: ["500 mL", "1 L", "5 L"], foto: "img/produtos/alcool-em-gel-70-alcool-em-gel-all-clean-70.webp", fotos: ["img/produtos/alcool-em-gel-70-alcool-em-gel-all-clean-70-2.webp", "img/produtos/alcool-em-gel-70-alcool-em-gel-all-clean-70-3.webp"] }
        ] }
    ] },
    { grupo: "Aromatizantes e odorizadores", produtos: [
      { nome: "Aromatizante de ambiente", emb: "spray", tam: ["145", "400 mL"], desc: "Perfume rápido para salas e recepções.",
        descricao: "Aromatizante em spray que perfuma salas, recepções, banheiros e escritórios em segundos. Neutraliza odores e deixa o ambiente agradável para quem chega. Basta borrifar para o alto, longe de pessoas e alimentos.",
        ficha: [["Apresentação", "Aerossol"], ["Volume", "360 mL"], ["Fragrâncias", "Lavanda, floral, cítrico, talco"], ["Uso", "Borrifar para o alto, longe de pessoas"], ["Duração do perfume", "Algumas horas"], ["Validade", "36 meses"], ["Cuidados", "Inflamável; não perfurar a lata"]],
        variacoes: [
          { marca: "Aromatizador de Ambientes Ultra Fresh", fabricante: "Dom Line", tam: ["400 mL"], foto: "img/produtos/aromatizante-de-ambiente-aromatizador-de-ambientes-ultra-fre.webp", fotos: ["img/produtos/aromatizante-de-ambiente-aromatizador-de-ambientes-ultra-fre-2.webp", "img/produtos/aromatizante-de-ambiente-aromatizador-de-ambientes-ultra-fre-3.webp", "img/produtos/aromatizante-de-ambiente-aromatizador-de-ambientes-ultra-fre-4.webp", "img/produtos/aromatizante-de-ambiente-aromatizador-de-ambientes-ultra-fre-5.webp"] },
          { marca: "Difusor de Aromas", fabricante: "Mil Aromas", tam: ["145 mL"], foto: "img/produtos/aromatizante-de-ambiente-difusor-de-aromas.webp", fotos: ["img/produtos/aromatizante-de-ambiente-difusor-de-aromas-2.webp", "img/produtos/aromatizante-de-ambiente-difusor-de-aromas-3.webp", "img/produtos/aromatizante-de-ambiente-difusor-de-aromas-4.webp"] }
        ] },
      { nome: "Pastilha sanitária", emb: "pote", tam: ["Caixa com 12"], desc: "Perfuma e limpa a cada descarga.",
        descricao: "Pastilha que se coloca na caixa acoplada ou no vaso para limpar e perfumar a cada descarga. Ajuda a evitar manchas e o acúmulo de sujeira no vaso sanitário. Prática para banheiros de uso coletivo.",
        ficha: [["Apresentação", "Pastilha sólida"], ["Embalagem", "Caixa com 12"], ["Uso", "Na caixa acoplada ou no vaso"], ["Duração", "Cerca de 30 dias por pastilha"], ["Fragrâncias", "Lavanda, pinho, floral"], ["Ação", "Limpa e perfuma a cada descarga"], ["Validade", "36 meses"]] }
    ] }
  ],
  piscina: [
    { grupo: "Cloro granulado e em pastilhas", produtos: [
      { nome: "Cloro granulado", emb: "balde", tam: ["1 kg", "10 kg"], desc: "Tratamento diário da água.",
        descricao: "Cloro granulado para o tratamento diário da água da piscina. Elimina bactérias, fungos e algas e mantém a água própria para o banho. Dissolva em um balde com água da própria piscina e distribua pela borda, com o filtro ligado.",
        ficha: [["Aparência", "Grânulos brancos"], ["Princípio ativo", "Dicloroisocianurato de sódio"], ["Cloro ativo", "Cerca de 56% a 65%"], ["Dosagem diária", "Cerca de 4 g por 1.000 litros"], ["pH ideal da água", "7,2 a 7,6"], ["Validade", "24 meses"], ["Cuidados", "Não misturar com outros produtos"]] },
      { nome: "Pastilha de cloro", emb: "pote", tam: ["1 kg"], desc: "Dissolve devagar no flutuador ou no skimmer.",
        descricao: "Pastilha de cloro de dissolução lenta, que libera o produto aos poucos e mantém a água tratada por mais tempo. Use no flutuador clorador ou no skimmer. Prática para quem quer menos trabalho na manutenção da piscina.",
        ficha: [["Aparência", "Pastilha branca de 200 g"], ["Princípio ativo", "Ácido tricloroisocianúrico"], ["Cloro ativo", "Cerca de 90%"], ["Uso", "Flutuador ou skimmer"], ["Dissolução", "Lenta, de 5 a 7 dias"], ["Validade", "24 meses"], ["Cuidados", "Não colocar direto no fundo da piscina"]] }
    ] },
    { grupo: "Algicidas", produtos: [
      { nome: "Algicida de manutenção", emb: "frasco", tam: ["1 L", "5 L"], desc: "Evita a formação de algas.",
        descricao: "Algicida para uso semanal que impede a formação de algas e mantém a água transparente. Use depois de corrigir o pH e o cloro. Ajuda a economizar cloro e evita que a piscina fique esverdeada.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Incolor ou azul"], ["Princípio ativo", "Quaternário de amônio"], ["Dosagem", "Cerca de 6 mL por 1.000 litros, por semana"], ["Frequência", "Semanal"], ["Espuma", "Baixa"], ["Validade", "24 meses"]] },
      { nome: "Algicida de choque", emb: "frasco", tam: ["1 L"], desc: "Para água esverdeada.",
        descricao: "Algicida de ação rápida para recuperar piscinas com água esverdeada ou com algas aparentes. Aplique conforme o volume de água, escove as paredes e mantenha o filtro ligado. Depois, siga com o algicida de manutenção.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Azul"], ["Princípio ativo", "Sulfato de cobre ou quaternário"], ["Dosagem", "Cerca de 15 mL por 1.000 litros"], ["Uso", "Água verde, depois escovar"], ["Banho", "Aguardar 12 horas"], ["Validade", "24 meses"]] }
    ] },
    { grupo: "Clarificantes e floculantes", produtos: [
      { nome: "Clarificante", emb: "frasco", tam: ["1 L"], desc: "Deixa a água cristalina.",
        descricao: "Clarificante que junta as partículas finas que deixam a água turva, para que o filtro consiga retê-las. Deixa a água cristalina sem precisar esvaziar a piscina. Use com o filtro ligado.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Incolor"], ["Princípio ativo", "Policloreto de alumínio"], ["Dosagem", "Cerca de 4 mL por 1.000 litros"], ["Uso", "Com o filtro ligado"], ["Resultado", "Água cristalina em até 24 horas"], ["Validade", "24 meses"]] },
      { nome: "Floculante", emb: "frasco", tam: ["1 L", "5 L"], desc: "Junta a sujeira no fundo para aspirar.",
        descricao: "Floculante que aglomera a sujeira e faz com que ela desça para o fundo da piscina. Depois do tempo de descanso, basta aspirar a sujeira acumulada no fundo. Indicado para água muito turva ou depois de chuvas fortes.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Incolor a amarelado"], ["Princípio ativo", "Polímero floculante"], ["Dosagem", "Cerca de 8 mL por 1.000 litros"], ["Descanso", "8 a 12 horas, com o filtro desligado"], ["Depois", "Aspirar o fundo no modo drenar"], ["Validade", "24 meses"]] }
    ] },
    { grupo: "Elevador e redutor de pH", produtos: [
      { nome: "Elevador de pH", emb: "pote", tam: ["2 kg"], desc: "Corrige a água ácida.",
        descricao: "Corrige a água ácida, elevando o pH e a alcalinidade para a faixa ideal. Com o pH certo, o cloro funciona melhor, a água fica mais confortável para os olhos e a pele, e os equipamentos duram mais.",
        ficha: [["Aparência", "Pó branco"], ["Princípio ativo", "Carbonato de sódio (barrilha)"], ["Dosagem", "Cerca de 10 g por 1.000 litros por ajuste"], ["Uso", "Dissolver em balde antes de aplicar"], ["pH ideal da água", "7,2 a 7,6"], ["Validade", "36 meses"]] },
      { nome: "Redutor de pH", emb: "frasco", tam: ["1 L"], desc: "Corrige a água alcalina.",
        descricao: "Corrige a água alcalina, baixando o pH para a faixa ideal. Ajuda o cloro a agir melhor e evita água turva e incrustações nas paredes da piscina. Aplique aos poucos, diluído, e meça o pH novamente depois de algumas horas.",
        ficha: [["Aparência", "Líquido"], ["Cor", "Incolor"], ["Princípio ativo", "Ácido clorídrico diluído"], ["Dosagem", "Cerca de 10 mL por 1.000 litros por ajuste"], ["pH ideal da água", "7,2 a 7,6"], ["Validade", "24 meses"], ["Cuidados", "Usar luvas; aplicar diluído"]] }
    ] },
    { grupo: "Sulfato de alumínio", produtos: [
      { nome: "Sulfato de alumínio", emb: "saco", tam: ["2 kg", "25 kg"], desc: "Decanta a sujeira da água.",
        descricao: "Decantador que faz a sujeira em suspensão descer para o fundo da piscina. Muito usado na recuperação de água turva ou depois de chuvas. Depois da decantação, aspire o fundo com o filtro na posição drenar.",
        ficha: [["Aparência", "Pó ou grânulos brancos"], ["Princípio ativo", "Sulfato de alumínio"], ["Dosagem", "Cerca de 40 g por 1.000 litros"], ["Uso", "Dissolver em água e espalhar pela piscina"], ["Descanso", "8 a 12 horas, com o filtro desligado"], ["Validade", "36 meses"]] }
    ] },
    { grupo: "Escovas, peneiras e aspiradores", produtos: [
      { nome: "Escova para piscina", emb: "escova", tam: ["45 cm"], desc: "Paredes e fundo.",
        descricao: "Escova de cerdas firmes para limpar paredes, fundo, degraus e bordas da piscina. Remove o limo e a sujeira grudada antes que virem algas. Encaixa no cabo telescópico.",
        ficha: [["Material", "Corpo em plástico, cerdas de nylon"], ["Largura", "45 cm"], ["Formato", "Curvo, alcança os cantos"], ["Encaixe", "Cabo telescópico padrão"], ["Uso", "Paredes, fundo, degraus e bordas"]] },
      { nome: "Peneira cata-folhas", emb: "peneira", tam: ["Rasa", "Funda"], desc: "Tira folhas e insetos da superfície.",
        descricao: "Peneira para retirar folhas, insetos e sujeira que flutuam na água. A versão rasa é ideal para a superfície; a funda recolhe mais folhas de uma vez e também alcança o fundo. Encaixa no cabo telescópico.",
        ficha: [["Material", "Aro plástico e rede de nylon"], ["Modelos", "Rasa e funda"], ["Largura", "Cerca de 40 cm"], ["Encaixe", "Cabo telescópico padrão"], ["Uso", "Folhas e insetos da superfície e do fundo"]] },
      { nome: "Aspirador de piscina", emb: "aspirador", tam: ["Com rodinhas"], desc: "Limpa o fundo com a mangueira do filtro.",
        descricao: "Aspirador com rodinhas para limpar o fundo da piscina. Liga na mangueira do filtro e desliza sem riscar o revestimento. Recolhe a sujeira assentada depois do floculante ou do sulfato de alumínio.",
        ficha: [["Material", "Plástico com lastro"], ["Rodas", "Sim, não risca o revestimento"], ["Conexão", "Mangueira de 1½\""], ["Encaixe", "Cabo telescópico padrão"], ["Uso", "Fundo da piscina, com o filtro ligado"]] },
      { nome: "Cabo telescópico", emb: "cabo", tam: ["3 m", "5 m"], desc: "Encaixa na escova, peneira e aspirador.",
        descricao: "Cabo de alumínio que estica até o tamanho que você precisa e trava no comprimento certo. Encaixa na escova, na peneira e no aspirador de piscina. Leve, resistente e não enferruja.",
        ficha: [["Material", "Alumínio"], ["Comprimento", "Até 3 m ou até 5 m, estendido"], ["Trava", "Rosca, trava no tamanho certo"], ["Encaixe", "Escova, peneira e aspirador"], ["Peso", "Leve, não enferruja"]] }
    ] }
  ],
  descartaveis: [
    { grupo: "Copos, pratos e talheres", produtos: [
      { nome: "Copo descartável", emb: "pacote", tam: ["50 mL", "180 mL", "200 mL", "300 mL"], desc: "Pacote com 100 unidades.",
        descricao: "Copos descartáveis resistentes para água, café, sucos e refrigerantes. Tamanhos para cafezinho, água e bebidas, em pacotes com 100 unidades. Ideais para copas, recepções, eventos e bebedouros.",
        ficha: [["Material", "Polipropileno (PP)"], ["Capacidades", "50, 180, 200 e 300 mL"], ["Cor", "Branco ou transparente"], ["Embalagem", "Pacote com 100"], ["Uso", "Água, café, sucos e refrigerantes"], ["Norma", "Conforme ABNT NBR 14865"]] },
      { nome: "Prato descartável", emb: "prato", tam: ["15 cm", "21 cm"], desc: "Pacote com 10 unidades.",
        descricao: "Pratos descartáveis firmes para lanches, bolos e refeições. Disponíveis em tamanho de sobremesa e de refeição. Práticos para festas, eventos, refeitórios e confraternizações.",
        ficha: [["Material", "Plástico rígido"], ["Diâmetro", "15 cm (sobremesa) ou 21 cm (refeição)"], ["Cor", "Branco"], ["Embalagem", "Pacote com 10"], ["Uso", "Lanches, bolos e refeições"]] },
      { nome: "Talheres descartáveis", emb: "talher", tam: ["Garfo", "Faca", "Colher"], desc: "Pacote com 50 unidades.",
        descricao: "Garfos, facas e colheres descartáveis resistentes, que não quebram com facilidade. Vendidos separados, em pacotes com 50 unidades. Ideais para refeitórios, eventos e entregas.",
        ficha: [["Material", "Plástico reforçado"], ["Tipos", "Garfo, faca e colher"], ["Cor", "Branco ou cristal"], ["Embalagem", "Pacote com 50 de cada tipo"], ["Uso", "Refeitórios, eventos e entregas"]] }
    ] },
    { grupo: "Papel higiênico e papel toalha", produtos: [
      { nome: "Papel higiênico rolão", emb: "fardo", tam: ["Fardo 8 rolos"], desc: "Para dispenser de rolão.",
        descricao: "Papel higiênico em rolo grande para dispensers de rolão. Dura muito mais que o rolo comum, diminui a troca e o desperdício. Ideal para banheiros de empresas, condomínios, escolas e áreas de grande circulação.",
        ficha: [["Folha", "Simples, alta qualidade"], ["Comprimento", "300 m por rolo"], ["Largura", "10 cm"], ["Cor", "Branco"], ["Embalagem", "Fardo com 8 rolos"], ["Uso", "Dispenser de rolão"]] },
      { nome: "Papel higiênico 30 m", emb: "fardo", tam: ["Fardo 64 rolos"], desc: "Folha simples ou dupla.",
        descricao: "Papel higiênico em rolos de 30 metros, em folha simples ou dupla, macio e resistente. Vendido em fardos para quem compra em quantidade, como condomínios, asilos, escolas e empresas.",
        ficha: [["Folha", "Simples ou dupla"], ["Comprimento", "30 m por rolo"], ["Largura", "10 cm"], ["Cor", "Branco"], ["Embalagem", "Fardo com 64 rolos"], ["Toque", "Macio"]] },
      { nome: "Papel toalha interfolhado", emb: "caixa", tam: ["Caixa 1.000 folhas"], desc: "Para dispenser de parede.",
        descricao: "Papel toalha em folhas dobradas, que saem uma de cada vez do dispenser. Evita desperdício e é mais higiênico, já que a pessoa só toca na folha que vai usar. Ideal para banheiros e cozinhas.",
        ficha: [["Folha", "Simples, 2 ou 3 dobras"], ["Medida", "Cerca de 23 x 21 cm"], ["Cor", "Branco"], ["Embalagem", "Caixa com 1.000 folhas"], ["Uso", "Dispenser de papel interfolhado"]] },
      { nome: "Papel toalha bobina", emb: "fardo", tam: ["Fardo 6 bobinas"], desc: "Para dispenser de bobina.",
        descricao: "Papel toalha em bobina para dispensers de bobina. Absorve bem e rende bastante, com menos trocas. Indicado para banheiros, cozinhas, refeitórios e áreas de grande uso.",
        ficha: [["Folha", "Simples"], ["Comprimento", "200 m por bobina"], ["Largura", "20 cm"], ["Cor", "Branco"], ["Embalagem", "Fardo com 6 bobinas"], ["Uso", "Dispenser de bobina"]] }
    ] },
    { grupo: "Guardanapos e bobinas", produtos: [
      { nome: "Guardanapo de papel", emb: "pacote", tam: ["Pacote 50", "Pacote 1.000"], desc: "Copa, refeitório e eventos.",
        descricao: "Guardanapos de papel macios e absorventes para copas, refeitórios, lanchonetes e eventos. Disponíveis em pacote pequeno ou em pacote econômico com 1.000 unidades.",
        ficha: [["Folha", "Simples"], ["Medida", "Cerca de 20 x 20 cm"], ["Cor", "Branco"], ["Embalagem", "Pacote com 50 ou com 1.000"], ["Uso", "Copa, refeitório e eventos"]] },
      { nome: "Bobina picotada", emb: "saco", tam: ["Rolo 30x40 cm"], desc: "Sacos plásticos para alimentos.",
        descricao: "Rolo de sacos plásticos picotados para embalar e separar alimentos, frios, pães e hortifrúti. Os sacos destacam fácil, um de cada vez. Muito usada em cozinhas, refeitórios e no comércio.",
        ficha: [["Material", "Polietileno de baixa densidade"], ["Medida do saco", "30 x 40 cm"], ["Cor", "Transparente"], ["Embalagem", "Rolo picotado"], ["Uso", "Contato com alimentos"]] }
    ] },
    { grupo: "Sacos de lixo de vários tamanhos", produtos: [
      { nome: "Saco de lixo preto", emb: "saco", tam: ["30 L", "50 L", "100 L", "200 L"], desc: "Reforçado, pacote com 100.",
        descricao: "Sacos de lixo reforçados, que não rasgam com facilidade. Do tamanho de cesto de banheiro ao de contêiner, em pacotes com 100 unidades. Indicados para empresas, condomínios, escolas e áreas externas.",
        ficha: [["Material", "Polietileno reciclado reforçado"], ["Capacidades", "30, 50, 100 e 200 litros"], ["Cor", "Preto"], ["Embalagem", "Pacote com 100"], ["Norma", "Conforme ABNT NBR 9191"]] },
      { nome: "Saco de lixo colorido", emb: "saco", tam: ["100 L"], desc: "Cores da coleta seletiva.",
        descricao: "Sacos de lixo nas cores da coleta seletiva (azul, vermelho, verde, amarelo e outras) para separar papel, plástico, vidro, metal e orgânico. Ajudam a organizar a reciclagem em condomínios, empresas e escolas.",
        ficha: [["Material", "Polietileno"], ["Capacidade", "100 litros"], ["Cores", "Azul, vermelho, verde, amarelo, marrom e cinza"], ["Embalagem", "Pacote com 100"], ["Uso", "Coleta seletiva"]] }
    ] },
    { grupo: "Luvas, toucas e aventais", produtos: [
      { nome: "Luva de látex", emb: "luva", tam: ["P", "M", "G"], desc: "Para limpeza pesada, reutilizável.",
        descricao: "Luva de borracha reutilizável para limpeza pesada. Protege as mãos de produtos químicos, água quente e sujeira, com interior que facilita vestir e tirar. Disponível nos tamanhos P, M e G.",
        ficha: [["Material", "Látex natural"], ["Tamanhos", "P, M e G"], ["Interior", "Com flocos, fácil de vestir"], ["Palma", "Antiderrapante"], ["Uso", "Limpeza pesada, reutilizável"], ["Certificado", "Com CA (Certificado de Aprovação)"]] },
      { nome: "Luva descartável", emb: "caixa", tam: ["Caixa com 100"], desc: "Vinil ou nitrílica.",
        descricao: "Luvas descartáveis de vinil ou nitrílicas para manipular alimentos, fazer limpezas rápidas e cuidados de higiene. Caixa com 100 unidades. Muito usadas em cozinhas, asilos e casas de repouso.",
        ficha: [["Material", "Vinil ou nitrílica"], ["Tamanhos", "P, M e G"], ["Pó", "Sem pó"], ["Embalagem", "Caixa com 100"], ["Uso", "Alimentos, limpeza e cuidados"]] },
      { nome: "Touca descartável", emb: "touca", tam: ["Pacote com 100"], desc: "Cozinha e manipulação de alimentos.",
        descricao: "Touca descartável com elástico que prende bem o cabelo. Obrigatória em cozinhas e na manipulação de alimentos, também é usada em limpezas e cuidados de saúde. Pacote com 100 unidades.",
        ficha: [["Material", "TNT (tecido não tecido)"], ["Cor", "Branca"], ["Ajuste", "Elástico"], ["Embalagem", "Pacote com 100"], ["Uso", "Cozinha e manipulação de alimentos"]] },
      { nome: "Avental descartável", emb: "avental", tam: ["Pacote com 50"], desc: "Proteção na limpeza e na cozinha.",
        descricao: "Avental plástico descartável que protege a roupa de respingos de água, gordura e produtos de limpeza. Prático para cozinhas, limpezas pesadas e cuidados com idosos. Pacote com 50 unidades.",
        ficha: [["Material", "Polietileno"], ["Medida", "Cerca de 70 x 120 cm"], ["Cor", "Transparente ou branco"], ["Embalagem", "Pacote com 50"], ["Uso", "Cozinha, limpeza e cuidados"]] }
    ] },
    { grupo: "Embalagens e marmitex", produtos: [
      { nome: "Marmitex de alumínio", emb: "marmitex", tam: ["Nº 7", "Nº 8", "Nº 9"], desc: "Com tampa, pacote com 100.",
        descricao: "Marmitex de alumínio com tampa, que pode ir ao forno e mantém a comida quente por mais tempo. Disponível nos tamanhos mais usados, em pacotes com 100 unidades. Ideal para restaurantes, cozinhas e entregas.",
        ficha: [["Material", "Alumínio"], ["Tamanhos", "Nº 7, Nº 8 e Nº 9"], ["Tampa", "Papelão laminado"], ["Forno", "Pode ir ao forno convencional"], ["Embalagem", "Pacote com 100"]] },
      { nome: "Pote com tampa", emb: "pote", tam: ["250 mL", "500 mL", "750 mL"], desc: "Pacote com 25.",
        descricao: "Potes plásticos com tampa para guardar, congelar e entregar alimentos. Tampa com bom fechamento, que evita vazamentos. Vários tamanhos, em pacotes com 25 unidades.",
        ficha: [["Material", "Polipropileno (PP)"], ["Capacidades", "250, 500 e 750 mL"], ["Tampa", "Com bom fechamento"], ["Uso", "Freezer e micro-ondas (sem a tampa)"], ["Embalagem", "Pacote com 25"]] }
    ] }
  ],
  equipamentos: [
    { grupo: "Lixeiras e contêineres", produtos: [
      { nome: "Lixeira com pedal", emb: "lixeira", tam: ["15 L", "30 L", "50 L"], desc: "Tampa que abre pelo pé.",
        descricao: "Lixeira com tampa que abre pelo pedal, sem precisar tocar com as mãos. Mais higiênica para banheiros, cozinhas, consultórios e escritórios. Disponível em vários tamanhos.",
        ficha: [["Material", "Plástico resistente"], ["Capacidades", "15, 30 e 50 litros"], ["Abertura", "Pedal"], ["Cores", "Branca, cinza ou nas cores da coleta"], ["Limpeza", "Lavável"]] },
      { nome: "Contêiner com rodas", emb: "conteiner", tam: ["120 L", "240 L"], desc: "Para áreas externas e coleta.",
        descricao: "Contêiner de lixo com rodas e tampa, para armazenar e levar grandes volumes até a coleta. Resistente ao sol e à chuva, ideal para condomínios, empresas, escolas e áreas externas.",
        ficha: [["Material", "Polietileno de alta densidade (PEAD)"], ["Capacidades", "120 e 240 litros"], ["Rodas", "2 rodas de borracha"], ["Tampa", "Articulada"], ["Uso", "Áreas externas, sol e chuva"]] },
      { nome: "Lixeira de coleta seletiva", emb: "lixeira", tam: ["50 L"], desc: "Nas cores de cada material.",
        descricao: "Lixeira nas cores da coleta seletiva, com identificação de cada material. Ajuda a separar o lixo reciclável em condomínios, empresas, escolas e áreas comuns.",
        ficha: [["Material", "Plástico resistente"], ["Capacidade", "50 litros"], ["Cores", "Azul, vermelha, verde, amarela e marrom"], ["Identificação", "Adesivo de cada material"], ["Tampa", "Basculante"]] }
    ] },
    { grupo: "Rodos, vassouras e pás", produtos: [
      { nome: "Rodo de espuma", emb: "rodo", tam: ["40 cm", "60 cm"], desc: "Puxa a água sem riscar.",
        descricao: "Rodo com espuma dupla que puxa a água e seca o piso sem riscar. Ideal para pisos lisos, cerâmicos e porcelanatos, em áreas internas e externas. Disponível em dois tamanhos de lâmina.",
        ficha: [["Material", "Base plástica com espuma dupla"], ["Lâmina", "40 cm ou 60 cm"], ["Cabo", "Rosqueável, de 1,20 m"], ["Uso", "Pisos lisos, cerâmica e porcelanato"], ["Risco", "Não risca o piso"]] },
      { nome: "Vassoura de pelo", emb: "vassoura", tam: ["30 cm", "40 cm"], desc: "Pisos lisos e internos.",
        descricao: "Vassoura de pelo macio para varrer pisos lisos e internos sem espalhar a poeira. Ótima para salas, corredores, escritórios e recepções. Disponível em dois tamanhos.",
        ficha: [["Cerdas", "Pelo sintético macio"], ["Largura", "30 cm ou 40 cm"], ["Cabo", "Rosqueável, de 1,20 m"], ["Uso", "Pisos lisos e internos"]] },
      { nome: "Pá coletora com cabo", emb: "pa", tam: ["Cabo longo"], desc: "Recolhe sem abaixar.",
        descricao: "Pá coletora com cabo longo para recolher a sujeira sem precisar se abaixar. A tampa fecha com o movimento, evitando que o lixo caia. Ideal para áreas comuns, calçadas e grandes ambientes.",
        ficha: [["Material", "Plástico resistente"], ["Cabo", "Longo, cerca de 80 cm"], ["Tampa", "Fecha com o movimento"], ["Uso", "Áreas comuns, calçadas e grandes ambientes"]] }
    ] },
    { grupo: "Mops e baldes espremedores", produtos: [
      { nome: "Mop úmido", emb: "mop", tam: ["Refil", "Completo"], desc: "Limpeza molhada de grandes áreas.",
        descricao: "Mop para limpeza molhada de grandes áreas, como corredores, salões, halls e refeitórios. Absorve bem a água e limpa mais rápido que o pano de chão. Vendido completo (com cabo) ou só o refil.",
        ficha: [["Material", "Fios de algodão ou microfibra"], ["Peso do refil", "Cerca de 300 g"], ["Cabo", "Alumínio, de 1,40 m"], ["Opções", "Completo ou só o refil"], ["Lavagem", "Lavável, reutilizável"]] },
      { nome: "Mop pó", emb: "mop", tam: ["60 cm"], desc: "Tira a poeira antes de lavar.",
        descricao: "Mop para tirar poeira e sujeira solta antes da limpeza molhada. Usado a seco, recolhe o pó sem levantar sujeira. Ideal para pisos lisos de grandes ambientes.",
        ficha: [["Material", "Microfibra ou fios acrílicos"], ["Largura", "60 cm"], ["Armação", "Articulada"], ["Cabo", "Alumínio, de 1,40 m"], ["Uso", "A seco, antes da limpeza molhada"]] },
      { nome: "Balde espremedor", emb: "espremedor", tam: ["20 L", "30 L"], desc: "Com rodinhas e prensa.",
        descricao: "Balde com prensa para torcer o mop sem esforço e sem molhar as mãos. Rodinhas para mover com facilidade pelos ambientes. Disponível em dois tamanhos.",
        ficha: [["Material", "Polipropileno"], ["Capacidades", "20 e 30 litros"], ["Prensa", "Espremedor de alavanca"], ["Rodas", "4 rodízios"], ["Divisória", "Água limpa e água suja"]] }
    ] },
    { grupo: "Carrinhos funcionais de limpeza", produtos: [
      { nome: "Carrinho funcional", emb: "carrinho", tam: ["Com saco de lixo"], desc: "Leva baldes, produtos e o saco de lixo.",
        descricao: "Carrinho de limpeza que leva baldes, mop, produtos, panos e o saco de lixo num só lugar. Agiliza o trabalho da equipe e deixa tudo organizado. Ideal para condomínios, empresas, escolas e hospitais.",
        ficha: [["Material", "Polipropileno e alumínio"], ["Itens", "Bandejas, porta-baldes e suporte para saco de lixo"], ["Saco", "Até 120 litros, com tampa"], ["Rodas", "4 rodízios"], ["Uso", "Condomínios, empresas, escolas e hospitais"]] }
    ] },
    { grupo: "Placas de sinalização (piso molhado)", produtos: [
      { nome: "Placa piso molhado", emb: "placa", tam: ["Cavalete"], desc: "Avisa e evita quedas.",
        descricao: "Placa em cavalete que avisa que o piso está molhado e ajuda a evitar quedas. Cor chamativa, visível de longe, e fecha para guardar. Item importante na limpeza de áreas de circulação.",
        ficha: [["Material", "Polipropileno"], ["Altura", "Cerca de 60 cm"], ["Formato", "Cavalete dobrável"], ["Cor", "Amarela"], ["Texto", "\"Cuidado: piso molhado\" e pictograma"]] }
    ] },
    { grupo: "Dispensers de papel e sabonete", produtos: [
      { nome: "Dispenser de papel toalha", emb: "dispenser", tam: ["Interfolhado"], desc: "De parede.",
        descricao: "Dispenser de parede para papel toalha interfolhado. Protege o papel da umidade e da sujeira e libera uma folha de cada vez. Visor que mostra quando está acabando.",
        ficha: [["Material", "Plástico ABS"], ["Instalação", "Parede, com parafusos"], ["Capacidade", "Até 600 folhas interfolhadas"], ["Visor", "Mostra quando está acabando"], ["Cor", "Branco"]] },
      { nome: "Dispenser de papel rolão", emb: "dispenser", tam: ["Rolão 300 m"], desc: "De parede, com chave.",
        descricao: "Dispenser de parede para papel higiênico rolão, com chave para evitar desperdício e retirada do rolo. Ideal para banheiros de uso coletivo.",
        ficha: [["Material", "Plástico ABS"], ["Instalação", "Parede, com parafusos"], ["Capacidade", "1 rolão de até 300 m"], ["Trava", "Com chave"], ["Cor", "Branco"]] },
      { nome: "Dispenser de sabonete", emb: "dispenser", tam: ["800 mL"], desc: "Com reservatório para refil.",
        descricao: "Dispenser de parede para sabonete líquido ou álcool em gel, com reservatório para refil. Higiênico e econômico, libera a quantidade certa a cada toque.",
        ficha: [["Material", "Plástico ABS"], ["Instalação", "Parede, com parafusos"], ["Reservatório", "800 mL"], ["Uso", "Sabonete líquido ou álcool em gel"], ["Acionamento", "Botão"]] }
    ] },
    { grupo: "Panos, esponjas e fibras", produtos: [
      { nome: "Pano de chão", emb: "pano", tam: ["Unidade", "Pacote com 12"], desc: "Algodão alvejado.",
        descricao: "Pano de chão de algodão alvejado, grosso e absorvente. Resistente a lavagens com água sanitária e desinfetante. Vendido por unidade ou em pacote com 12.",
        ficha: [["Material", "Algodão alvejado"], ["Medida", "Cerca de 45 x 70 cm"], ["Cor", "Branco"], ["Embalagem", "Unidade ou pacote com 12"], ["Lavagem", "Resiste a água sanitária"]] },
      { nome: "Pano multiuso", emb: "pano", tam: ["Rolo com 50"], desc: "Bancadas e cozinhas.",
        descricao: "Pano multiuso descartável e lavável para bancadas, mesas, cozinhas e superfícies. Absorve bem e não solta fiapos. Vem em rolo picotado com 50 panos.",
        ficha: [["Material", "Viscose e poliéster"], ["Medida", "Cerca de 28 x 50 cm"], ["Embalagem", "Rolo picotado com 50"], ["Fiapos", "Não solta"], ["Uso", "Lavável e reutilizável"]] },
      { nome: "Esponja dupla face", emb: "esponja", tam: ["Unidade", "Pacote com 10"], desc: "Lado macio e lado abrasivo.",
        descricao: "Esponja com um lado macio para lavar sem riscar e um lado abrasivo para sujeira grudada. Ideal para louças, panelas, pias e bancadas.",
        ficha: [["Material", "Espuma de poliuretano e fibra abrasiva"], ["Medida", "Cerca de 11 x 7,5 cm"], ["Faces", "Macia e abrasiva"], ["Embalagem", "Unidade ou pacote com 10"]] },
      { nome: "Fibra de limpeza", emb: "esponja", tam: ["Pacote com 10"], desc: "Para sujeira pesada.",
        descricao: "Fibra abrasiva para limpezas pesadas: grelhas, chapas, panelas, pisos e rejuntes. Remove crostas e sujeira difícil. Pacote com 10 unidades.",
        ficha: [["Material", "Fibra sintética abrasiva"], ["Medida", "Cerca de 10 x 26 cm"], ["Uso", "Sujeira pesada"], ["Embalagem", "Pacote com 10"]] }
    ] }
  ]
};
