/* =========================================================================
   EMPREENDIMENTOS
   Fatos e preços: só do book ou da tabela oficial (fonte no fim de cada bloco).
   T("português", "inglês", "espanhol"). A ordem aqui é a ordem na home.

   capitulos[].forma: "lado" (foto ao lado do texto), "cheia" (foto de ponta a
   ponta com texto por cima) ou "duo" (duas fotos e texto).
   Quando chegar tabela nova: trocar `tabela`, `precoDe`, `unidades` e `fluxo`
   e rodar  node scripts/produtos.js
   ========================================================================= */
window.EMPREENDIMENTOS = [
/* ------------------------------------------------------------------ LEBLEU */
{
  slug: "lebleu", nome: "LeBleu", assinatura: "Signature Studios", bairro: "Leblon", status: "lancamento",
  endereco: "Av. Bartolomeu Mitre, 204, Leblon", mapa: "Av. Bartolomeu Mitre, 204, Leblon, Rio de Janeiro",
  incorporadora: "SIG e New View", arquitetura: T("Fachada e interiores: dpa", "Façade and interiors: dpa", "Fachada e interiores: dpa"),
  entrega: T("A confirmar", "To be confirmed", "A confirmar"),
  tema: { classe: "lebleu", escuro: "#142337", acento: "#D29A74", tinta: "#142337", realce: "#8A4F30", papel: "#EEE6E3", papel2: "#E1D6D1", claro: "#FFFFFF",
    titulo: "Archivo", corpo: "Nunito Sans", fontes: "Archivo:wdth,wght@125,300..500&family=Nunito+Sans:wght@300;400;600;700" },
  tabela: T("dezembro de 2026", "December 2026", "diciembre de 2026"),
  precoDe: 2300000, precoTipo: "ref", totalUnidades: 51,
  fotos: { capa: "capa", hero: "hero", final: "praia", rio: "horizonte" },
  tipos: [
    { id: "studio", nome: T("Studio"), area: "37–54 m²", preco: 2300000 },
    { id: "double", nome: T("Double"), area: "38 m²", preco: null },
    { id: "cobertura", nome: T("Cobertura", "Penthouse", "Penthouse"), area: "44–93 m²", preco: null }
  ],
  unidades: [],
  fluxo: [
    { pct: 12, nome: T("Sinal", "Down payment", "Seña") },
    { pct: 3, nome: T("2 parcelas (jan e fev/2027)", "2 instalments (Jan and Feb 2027)", "2 cuotas (ene y feb 2027)") },
    { pct: 15, nome: T("31 mensais, a partir de mar/2027", "31 monthly payments from Mar 2027", "31 mensuales desde mar 2027") },
    { pct: 5, nome: T("5 semestrais, a partir de jun/2027", "5 half-yearly payments from Jun 2027", "5 semestrales desde jun 2027") },
    { pct: 64, nome: T("Financiamento, set/2029", "Balance / mortgage, Sep 2029", "Saldo / financiación, sep 2029") },
    { pct: 1, nome: T("Parcela final, mai/2030", "Final payment, May 2030", "Cuota final, may 2030") }
  ],
  plantas: [
    { src: "p-studio-201", nome: T("Studio · final 01", "Studio · stack 01", "Studio · línea 01") },
    { src: "p-studio-501", nome: T("Studio · unidade 501", "Studio · unit 501", "Studio · unidad 501") },
    { src: "p-double-1002", nome: T("Double · unidade 1002", "Double · unit 1002", "Double · unidad 1002") },
    { src: "p-cob-902", nome: T("Cobertura Double · 902", "Double penthouse · 902", "Penthouse Double · 902") },
    { src: "p-cob-904", nome: T("Cobertura · 904", "Penthouse · 904", "Penthouse · 904") }
  ],
  numeros: [
    { n: "250 m", t: T("da areia do Leblon", "to Leblon beach", "de la arena de Leblon") },
    { n: "50 m", t: T("do metrô Antero de Quental", "to Antero de Quental metro", "del metro Antero de Quental") },
    { n: "400 m", t: T("da Rua Dias Ferreira", "to Rua Dias Ferreira", "de la Rua Dias Ferreira") },
    { n: "51", t: T("residências em todo o prédio", "residences in the whole building", "residencias en todo el edificio") }
  ],
  galeria: ["lobby","spa","massagem","hidro","academia","gourmet","estar","studio","studio802","terraco","varandas","torre"],
  lazer: [
    T("Piscina no rooftop com wet deck", "Rooftop pool with wet deck", "Piscina en el rooftop con wet deck"), T("Espaço gourmet", "Gourmet lounge", "Espacio gourmet"), T("Lounge a céu aberto", "Open-air lounge", "Lounge al aire libre"),
    T("Spa com hidro e crioterapia", "Spa with whirlpool and cold plunge", "Spa con hidromasaje y crioterapia"), T("Sauna a vapor", "Steam room", "Sauna de vapor"), T("Sala de massagem", "Massage room", "Sala de masajes"), T("Academia", "Gym", "Gimnasio"),
    T("Recepção bilíngue", "Bilingual reception", "Recepción bilingüe"), T("Grab & Go"), T("Lavanderia", "Laundry", "Lavandería"), T("Kit praia", "Beach kit", "Kit de playa"), T("Bicicletário", "Bike room", "Bicicletero"), T("Fechadura eletrônica", "Keyless entry", "Cerradura electrónica")
  ],
  perto: [
    [T("Praça Antero de Quental"), T("em frente", "across the street", "enfrente")], [T("Metrô Antero de Quental", "Antero de Quental metro", "Metro Antero de Quental"), "50 m"], [T("Praia do Leblon", "Leblon beach", "Playa de Leblon"), "250 m"],
    [T("Rua Dias Ferreira (gastronomia)", "Rua Dias Ferreira (dining)", "Rua Dias Ferreira (gastronomía)"), "400 m"], [T("Shopping Leblon"), "750 m"]
  ],
  shortStay: true,
  claim: T("O Rio como destino. O Leblon como desejo.", "Rio as the destination. Leblon as the desire.", "Río como destino. Leblon como deseo."),
  resumo: T("Studios assinados a 250 metros da areia, em frente à Praça Antero de Quental. Um endereço seu, no lugar que todo mundo quer.",
    "Signature studios 250 metres from the sand, facing Praça Antero de Quental. An address of your own, in the place everyone wants.",
    "Studios de autor a 250 metros de la arena, frente a la Praça Antero de Quental. Una dirección tuya, en el lugar que todos desean."),
  abertura: {
    t: T("Fecha os olhos. É fim de tarde no Leblon.", "Close your eyes. It is late afternoon in Leblon.", "Cierra los ojos. Es el final de la tarde en Leblon."),
    p: T("O sal ainda está na pele. O Dois Irmãos escurece devagar, o vento entra pela varanda e a cidade baixa a voz. Você sobe descalço, a piscina espelha o céu e ninguém pergunta a que horas vai embora. Porque desta vez você não vai.",
      "There is still salt on your skin. The Dois Irmãos peaks darken slowly, the breeze drifts in from the balcony and the city lowers its voice. You go up barefoot, the pool mirrors the sky, and no one asks what time you are leaving. Because this time, you are not.",
      "La sal todavía está en la piel. El Dois Irmãos se oscurece despacio, la brisa entra por el balcón y la ciudad baja la voz. Subes descalzo, la piscina refleja el cielo y nadie pregunta a qué hora te vas. Porque esta vez no te vas.")
  },
  capitulos: [
    { forma: "duo", fotos: ["maio","mergulho"], k: T("A manhã", "Morning", "La mañana"), t: T("O mar antes do café", "The sea before coffee", "El mar antes del café"),
      p: T("São 250 metros até a areia. Dá tempo de mergulhar, voltar com o cabelo molhado e ainda encontrar o pão quente na esquina. No Leblon, o luxo começa por não precisar de carro nem de pressa.",
        "It is 250 metres to the sand. Time enough to dive in, walk back with wet hair and still find warm bread on the corner. In Leblon, luxury begins with needing neither a car nor a hurry.",
        "Son 250 metros hasta la arena. Hay tiempo para zambullirse, volver con el pelo mojado y encontrar el pan caliente en la esquina. En Leblon, el lujo empieza por no necesitar coche ni prisa.") },
    { forma: "cheia", fotos: ["drinks"], k: T("A noite", "Evening", "La noche"), t: T("Perto de tudo. Longe do óbvio.", "Close to everything. Far from the obvious.", "Cerca de todo. Lejos de lo obvio."),
      p: T("A Dias Ferreira está a 400 metros: uma mesa na calçada, uma taça que demora, um olhar que demora mais. Voltar para casa é uma caminhada curta. Ficar mais um pouco também.",
        "Rua Dias Ferreira is 400 metres away: a table on the pavement, a glass that lingers, a glance that lingers longer. Walking home is short. So is the decision to stay a little more.",
        "La Dias Ferreira está a 400 metros: una mesa en la vereda, una copa que se demora, una mirada que se demora más. Volver a casa es una caminata corta. Quedarse un poco más, también.") },
    { forma: "lado", fotos: ["agua","massagem"], k: T("O corpo", "The body", "El cuerpo"), t: T("O luxo de ter tempo para cuidar de você", "The luxury of time to take care of yourself", "El lujo de tener tiempo para cuidarte"),
      p: T("Água morna, vapor, pedra clara. Hidro, crioterapia, sauna e massagem formam um spa inteiro sob o prédio. O tipo de silêncio que hóspedes procuram no mundo todo e que aqui fica a um elevador de distância.",
        "Warm water, steam, pale stone. Whirlpool, cold plunge, steam room and massage form an entire spa within the building. The kind of silence guests travel the world for, here just one lift ride away.",
        "Agua tibia, vapor, piedra clara. Hidromasaje, crioterapia, sauna y masajes forman un spa completo dentro del edificio. El silencio que los huéspedes buscan por el mundo, aquí a un ascensor de distancia.") },
    { forma: "cheia", fotos: ["entardecer"], k: T("O rooftop", "The rooftop", "El rooftop"), t: T("O céu acima, o mar à frente, o Leblon por inteiro.", "The sky above, the sea ahead, all of Leblon around you.", "El cielo arriba, el mar enfrente, Leblon por entero."),
      p: T("Lá em cima, a água encosta nas montanhas. É a fotografia que quem se hospeda vai mandar para os amigos. E é a que você vai ver sempre que quiser.",
        "Up here the water touches the mountains. It is the picture guests will send their friends. And the one you will see whenever you like.",
        "Allí arriba, el agua toca las montañas. Es la foto que los huéspedes enviarán a sus amigos. Y la que tú verás siempre que quieras.") },
    { forma: "lado", fotos: ["studio","casal"], k: T("O studio", "The studio", "El studio"), t: T("Para ficar alguns dias e querer ficar sempre", "Come for a few days, want to stay forever", "Para quedarse unos días y querer quedarse siempre"),
      p: T("Madeira, linho, luz baixa. Plantas de 37 a 54 m² pensadas para receber bem e viver melhor, com fechadura eletrônica e recepção bilíngue. Você entrega a chave ao hóspede sem estar no Rio. E guarda uma para quando estiver.",
        "Wood, linen, low light. Layouts from 37 to 54 m² designed to host well and live better, with keyless entry and bilingual reception. You can welcome a guest without being in Rio. And keep a key for when you are.",
        "Madera, lino, luz baja. Plantas de 37 a 54 m² pensadas para recibir bien y vivir mejor, con cerradura electrónica y recepción bilingüe. Recibes al huésped sin estar en Río. Y guardas una llave para cuando estés.") }
  ],
  frase: { foto: "areia", t: T("Um lugar único no Rio. Irreplicável.", "One of a kind in Rio. Impossible to replicate.", "Un lugar único en Río. Irrepetible.") },
  escassez: {
    t: T("O Leblon não estica.", "Leblon does not stretch.", "Leblon no se estira."),
    p: T("De um lado o mar, do outro a lagoa, na ponta a montanha. Um terreno a 250 metros desta areia, em frente à praça e ao metrô, é quase uma lenda. O LeBleu tem 51 residências. Só 6 são coberturas. Quando elas tiverem dono, a fila passa a ser de quem quer comprar deles.",
      "The sea on one side, the lagoon on the other, the mountain at the end. A plot 250 metres from this sand, facing the square and the metro, is almost a legend. LeBleu has 51 residences. Only 6 are penthouses. Once they have owners, the queue will be of people hoping to buy from them.",
      "De un lado el mar, del otro la laguna, al final la montaña. Un terreno a 250 metros de esta arena, frente a la plaza y al metro, es casi una leyenda. LeBleu tiene 51 residencias. Solo 6 son penthouses. Cuando tengan dueño, la fila será de quienes quieran comprárselas."),
    itens: [["51", T("residências no total", "residences in total", "residencias en total")], ["6", T("coberturas", "penthouses", "penthouses")], ["1", T("endereço como este", "address like this one", "dirección como esta")]]
  },
  investir:{
    t: T("Um destino desejado por muitos. Um endereço seu.", "A destination many desire. An address of your own.", "Un destino deseado por muchos. Una dirección tuya."),
    p: [
      T("Nasce pronto para receber: recepção bilíngue, fechadura eletrônica, lavanderia, Grab & Go e kit praia.", "Born ready to host: bilingual front desk, electronic locks, laundry, Grab & Go and beach kit.", "Nace listo para recibir: recepción bilingüe, cerradura electrónica, lavandería, Grab & Go y kit de playa."),
      T("O book prevê uma administradora de estadias curtas. Quando a cidade enche no Réveillon ou num grande show, outra pessoa cuida da chave por você.", "The brochure foresees a short-stay manager. When the city fills up for New Year's Eve or a big concert, someone else takes care of the key for you.", "El book prevé una administradora de estadías cortas. Cuando la ciudad se llena en Año Nuevo o en un gran show, otra persona cuida la llave por ti."),
      T("Até set/2029, 35% do valor em etapas. O banco só entra na história no fim da obra.", "Until Sep 2029, 35% of the price in stages. The bank only joins the story at the end of construction.", "Hasta sep/2029, el 35% del valor en etapas. El banco entra en la historia recién al final de la obra.")
    ]
  },
  voz: {
    quero: T("Quero viver o LeBleu", "I want LeBleu", "Quiero vivir LeBleu"),
    receber: T("Ver valores e plantas", "See prices and layouts", "Ver valores y plantas"),
    planta: T("Quero me ver aqui", "I can see myself here", "Quiero verme aquí"),
    gal: T("O Leblon em detalhes", "Leblon in detail", "Leblon en detalle"),
    pl: T("Escolha onde a luz vai entrar", "Choose where the light comes in", "Elige por dónde entra la luz"),
    esc: T("Para poucos", "For the few", "Para pocos"),
    laz: T("Do spa ao rooftop", "From the spa to the rooftop", "Del spa al rooftop"),
    outros: T("Outros endereços para se apaixonar", "More addresses to fall for", "Otras direcciones para enamorarse"),
    rioT: T("O destino que o mundo marca no calendário.", "The destination the world marks on its calendar.", "El destino que el mundo marca en el calendario."),
    rioP: T("Fevereiro traz o Carnaval e, na mesma semana em que ele se despede, o tênis do Rio Open toma o Jockey. Dezembro traz os fogos. Entre uma festa e outra, o Leblon continua sendo o lugar onde todos querem ficar.", "February brings Carnival and, in the very week it says goodbye, Rio Open tennis takes over the Jockey Club. December brings the fireworks. Between one party and the next, Leblon is still where everyone wants to stay.", "Febrero trae el Carnaval y, en la misma semana en que se despide, el tenis del Rio Open ocupa el Jockey. Diciembre trae los fuegos artificiales. Entre una fiesta y otra, Leblon sigue siendo el lugar donde todos quieren quedarse."),
    rio: [
      [T("99,75%", "99.75%", "99,75%"), T("dos quartos de hotel de Ipanema e Leblon ocupados no Carnaval de 2026", "of hotel rooms in Ipanema and Leblon occupied at Carnival 2026", "de las habitaciones de hotel de Ipanema y Leblon ocupadas en el Carnaval 2026"), "car"],
      [T("R$ 28.751", "R$ 28,751", "R$ 28.751"), T("por m² no Leblon, o bairro mais caro do Brasil em agosto de 2026", "per m² in Leblon, Brazil's most expensive neighbourhood in August 2026", "por m² en Leblon, el barrio más caro de Brasil en agosto de 2026"), "fz"],
      [T("13 a 21/2", "13–21 Feb", "13 al 21/2"), T("de 2027: Rio Open, no Jockey Club Brasileiro", "2027: Rio Open at the Jockey Club Brasileiro", "de 2027: Rio Open en el Jockey Club Brasileiro"), "ro"]
    ]
  },
  fim: { t: T("Descubra um Leblon para poucos.", "Discover a Leblon for the few.", "Descubre un Leblon para pocos."), p: T("Informe a planta de sua preferência. O Rafael mostra as unidades, os andares e a tabela.", "Let us know which layout you prefer. Rafael will walk you through units, floors and prices.", "Indícanos la planta que prefieres. Rafael te muestra unidades, pisos y precios.") },
  legal: T("Memorial de incorporação prenotado em 29/10/2026 sob o nº 605219, 2º Ofício de Registro de Imóveis. Projeto legal: DC Arquitetura. Alguns serviços são pagos por uso.",
    "Development filing no. 605219 lodged on 29 Oct 2026 at the 2nd Real Estate Registry. Legal project by DC Arquitetura. Some services are charged per use.",
    "Memoria de incorporación prenotada el 29/10/2026 con el nº 605219, 2º Registro de Inmuebles. Proyecto legal: DC Arquitetura. Algunos servicios se pagan por uso."),
  seo: { t: T("LeBleu Signature Studios, Leblon: studios a 250 m da praia", "LeBleu Signature Studios, Leblon: studios 250 m from the beach", "LeBleu Signature Studios, Leblon: studios a 250 m de la playa") }
},
/* ------------------------------------------------------------------- LAZUR */
{
  slug: "lazur", nome: "L'azur", assinatura: "Leblon Praia Studios", bairro: "Leblon", status: "lancamento",
  endereco: "Rua General Urquiza, 16, Leblon", mapa: "Rua General Urquiza, 16, Leblon, Rio de Janeiro",
  incorporadora: "Brix", arquitetura: T("Arquitetura: Marcelo de Mattos Bezerra, com colaboração de Guilherme Lozinsky e consultoria do a+ arquitetura. Interiores: Jean de Just. Arte: Aura Galeria. Construção: RASA", "Architecture: Marcelo de Mattos Bezerra, with Guilherme Lozinsky and consultancy by a+ arquitetura. Interiors: Jean de Just. Art: Aura Galeria. Construction: RASA", "Arquitectura: Marcelo de Mattos Bezerra, con la colaboración de Guilherme Lozinsky y consultoría de a+ arquitetura. Interiores: Jean de Just. Arte: Aura Galeria. Construcción: RASA"),
  entrega: T("Sob consulta", "On request", "A consultar"),
  tema: { classe: "lazur", escuro: "#1C5660", acento: "#E6C9A4", tinta: "#2B2320", realce: "#7A3A24", papel: "#F3F2EE", papel2: "#E8E1D6", claro: "#FBFAF6",
    titulo: "Tenor Sans", corpo: "Figtree", fontes: "Tenor+Sans&family=Figtree:wght@300;400;500;600" },
  tabela: null, precoDe: null, precoTipo: null, totalUnidades: 23,
  fotos: { capa: "varanda801", hero: "cobertura", final: "inclinada", rio: "praia" },
  tipos: [ { id: "studio", nome: T("Studio"), area: "32–38 m²", preco: null }, { id: "double", nome: T("Double suíte", "Double suite", "Doble suite"), area: "55–70 m²", preco: null }, { id: "cobertura", nome: T("Cobertura duplex", "Duplex penthouse", "Penthouse dúplex"), area: "77–96 m²", preco: null } ],
  unidades: [], fluxo: [],
  plantas: [
    { src: "p-302", nome: T("Studio · 32 m²") }, { src: "p-301", nome: T("Studio · 37 m²") }, { src: "p-303", nome: T("Studio · 38 m²") }, { src: "p-101", nome: T("Studio 101 · 37 m²") }, { src: "p-201", nome: T("Double 201 · 55 m²") }, { src: "p-502", nome: T("Double 502 · 70 m²") }, { src: "p-902", nome: T("Cobertura 902 · 77 m²", "Penthouse 902 · 77 m²", "Penthouse 902 · 77 m²") }, { src: "p-903", nome: T("Cobertura 903 · 96 m²", "Penthouse 903 · 96 m²", "Penthouse 903 · 96 m²") }
  ],
  numeros: [
    { n: "100%", t: T("das unidades com vista para o mar", "of the homes with a sea view", "de las unidades con vista al mar") }, { n: "23", t: T("unidades no prédio inteiro", "homes in the whole building", "unidades en todo el edificio") }, { n: "32–96", t: T("m² privativos", "m² of private area", "m² privados") }, { n: "2", t: T("coberturas duplex", "duplex penthouses", "penthouses dúplex") }
  ],
  galeria: ["terraco903","varanda803","suite802","piscina","repouso","suite502","tacas","cobertura903","academia","vista902","sauna","noite","drama","entrada","market"],
  lazer: [
    T("Piscina climatizada", "Heated pool", "Piscina climatizada"), T("Sauna a vapor", "Steam sauna", "Sauna de vapor"), T("Banheira recovery", "Recovery tub", "Bañera recovery"), T("Espaço contemplativo", "Contemplation space", "Espacio contemplativo"), T("Academia", "Gym", "Gimnasio"), T("Minimercado", "Mini market", "Minimercado"), T("Lavanderia", "Laundry", "Lavandería"), T("Reconhecimento facial na entrada", "Facial recognition at the entrance", "Reconocimiento facial en la entrada"), T("Fechadura biométrica", "Biometric door lock", "Cerradura biométrica")
  ],
  perto: [[T("Praia do Leblon", "Leblon beach", "Playa de Leblon"), T("a poucos passos", "a few steps", "a pocos pasos")], [T("Rua Dias Ferreira", "Rua Dias Ferreira", "Rua Dias Ferreira"), T("próxima", "nearby", "cerca")], [T("Shopping Leblon", "Shopping Leblon mall", "Shopping Leblon"), T("no bairro", "in the neighbourhood", "en el barrio")], [T("Baixo Bebê", "Baixo Bebê beach area", "Baixo Bebê"), T("no bairro", "in the neighbourhood", "en el barrio")]],
  shortStay: false,
  claim: T("O azul entra antes de você.", "The blue walks in before you do.", "El azul entra antes que tú."),
  resumo: T("Studios, double suítes e coberturas na General Urquiza, 16, a poucos passos da Praia do Leblon. Todas as unidades com vista para o mar.",
    "Studios, double suites and penthouses at Rua General Urquiza, 16, a few steps from Leblon beach. Every home has a sea view.",
    "Studios, dobles suites y penthouses en General Urquiza, 16, a pocos pasos de la playa de Leblon. Todas las unidades con vista al mar."),
  abertura: {
    t: T("Você vai lembrar da primeira vez que abriu esta cortina.", "You will remember the first time you opened this curtain.", "Vas a recordar la primera vez que abriste esta cortina."),
    p: T("O quarto ainda no escuro, o lençol morno, o barulho das ondas chegando baixinho. Você levanta devagar, puxa o tecido e o azul ocupa tudo: a parede, a cama, a pele. Ninguém diz nada por um tempo. É assim que o dia começa na General Urquiza, 16.",
      "The room still dark, the sheets warm, the sound of the waves arriving softly. You get up slowly, draw the fabric and the blue takes over everything: the wall, the bed, your skin. Nobody speaks for a while. This is how the day begins at General Urquiza, 16.",
      "El cuarto todavía a oscuras, la sábana tibia, el sonido de las olas llegando bajito. Te levantas despacio, corres la tela y el azul lo ocupa todo: la pared, la cama, la piel. Nadie dice nada por un rato. Así empieza el día en General Urquiza, 16.")
  },
  capitulos: [
    { forma: "cheia", fotos: ["irmaos"], k: T("O lugar", "The place", "El lugar"), t: T("Entre o azul do mar e o Dois Irmãos", "Between the blue of the sea and the Dois Irmãos peaks", "Entre el azul del mar y el Dois Irmãos"),
      p: T("Do lado de cá, a areia do Leblon. Do lado de lá, a montanha que está em todo álbum de viagem. O L'azur nasce num dos últimos terrenos tão próximos do mar, na parte mais tranquila do bairro. É perto o bastante para voltar da praia ainda molhado.",
        "On this side, the sand of Leblon. Over there, the mountain in every travel album. L'azur rises on one of the last plots this close to the sea, in the quietest part of the neighbourhood. Close enough to walk home from the beach still wet.",
        "De este lado, la arena de Leblon. Del otro, la montaña que está en todo álbum de viaje. L'azur nace en uno de los últimos terrenos tan cercanos al mar, en la parte más tranquila del barrio. Lo bastante cerca para volver de la playa todavía mojado.") },
    { forma: "duo", fotos: ["janela","suite802"], k: T("Ao acordar", "On waking", "Al despertar"), t: T("Todos os quartos olham para fora", "Every room looks outward", "Todos los cuartos miran hacia afuera"),
      p: T("O arquiteto virou as salas para a frente, para a vista e para a brisa. Por dentro, Jean de Just misturou a leveza carioca com o charme parisiense: madeira clara, pedra, linho. Dá vontade de ficar na cama. Dá vontade de não ficar sozinho nela.",
        "The architect turned the living spaces to the front, to the view and the breeze. Inside, Jean de Just blended Rio's lightness with Parisian charm: pale wood, stone, linen. It makes you want to stay in bed. And not to stay there alone.",
        "El arquitecto giró las salas hacia el frente, hacia la vista y la brisa. Por dentro, Jean de Just mezcló la ligereza carioca con el encanto parisino: madera clara, piedra, lino. Dan ganas de quedarse en la cama. Y de no quedarse solo en ella.") },
    { forma: "cheia", fotos: ["piscina"], k: T("L'azur Spa"), t: T("Depois da praia, a pausa", "After the beach, the pause", "Después de la playa, la pausa"),
      p: T("Tire o sal com calma. No subsolo, a luz desce entre folhas e pedra bruta até a piscina climatizada. Duas taças na borda, sauna a vapor, um silêncio que quase não existe no Rio. O tempo aqui obedece a você.",
        "Rinse off the salt slowly. Below ground, light falls through leaves and rough stone onto the heated pool. Two glasses on the edge, a steam sauna, a silence almost unheard of in Rio. Here, time does as you say.",
        "Quítate la sal con calma. En el subsuelo, la luz baja entre hojas y piedra hasta la piscina climatizada. Dos copas en el borde, sauna de vapor, un silencio que casi no existe en Río. Aquí el tiempo te obedece.") },
    { forma: "lado", fotos: ["cobertura903","inclinada"], k: T("As coberturas", "The penthouses", "Las penthouses"), t: T("Duas chaves abrem o céu", "Two keys open the sky", "Dos llaves abren el cielo"),
      p: T("São só duas coberturas duplex, a 902 e a 903. Pérgola de madeira, espaço para a hidro, mesa posta para o jantar e o mar inteiro como convidado. O sol se põe, alguém acende uma vela, e o jantar vira madrugada.",
        "There are only two duplex penthouses, 902 and 903. A timber pergola, room for a hot tub, a table set for dinner and the whole sea as your guest. The sun goes down, someone lights a candle, and dinner turns into the small hours.",
        "Son solo dos penthouses dúplex, la 902 y la 903. Pérgola de madera, espacio para el hidromasaje, la mesa puesta para la cena y el mar entero como invitado. Cae el sol, alguien enciende una vela y la madrugada llega sin permiso.") },
    { forma: "cheia", fotos: ["noite"], k: T("Depois do jantar", "After dinner", "Después de cenar"), t: T("Luz acesa, varanda aberta, Leblon lá embaixo", "Lights on, balcony open, Leblon below", "Luz encendida, balcón abierto, Leblon abajo"),
      p: T("Jantar na Dias Ferreira, voltar a pé, com o vento do mar na nuca. Aço corten, madeira e vidro guardam 23 unidades. Quem passa na calçada olha para cima e imagina quem mora ali.",
        "Dinner on Dias Ferreira, then the walk home with the sea breeze on the back of your neck. Corten steel, timber and glass hold 23 homes. People on the pavement look up and wonder who lives there.",
        "Cenar en Dias Ferreira y volver a pie, con el viento del mar en la nuca. Acero corten, madera y vidrio guardan 23 unidades. Quien pasa por la vereda mira hacia arriba e imagina quién vive ahí.") }
  ],
  frase: { foto: "mulher", t: T("Há um azul que transforma tudo à sua volta.", "There is a blue that transforms everything around it.", "Hay un azul que transforma todo a su alrededor.") },
  escassez: {
    t: T("O mar não aumenta de tamanho. A quadra da praia também não.", "The sea does not get any bigger. Neither does the beach block.", "El mar no crece. La cuadra de la playa tampoco."),
    p: T("Vinte e três unidades no prédio inteiro. Duas coberturas. Um terreno que a própria incorporadora descreve como um dos últimos tão próximos do mar. Na outra ponta da mesma rua, na esquina com a Dias Ferreira, um prédio da Brix já está 100% vendido.",
      "Twenty-three homes in the whole building. Two penthouses. A plot the developer itself describes as one of the last this close to the sea. At the other end of the same street, on the corner of Dias Ferreira, a Brix building is already 100% sold.",
      "Veintitrés unidades en todo el edificio. Dos penthouses. Un terreno que la propia desarrolladora describe como uno de los últimos tan cercanos al mar. En la otra punta de la misma calle, en la esquina con Dias Ferreira, un edificio de Brix ya está 100% vendido."),
    itens: [["23", T("unidades no total", "homes in total", "unidades en total")], ["2", T("coberturas duplex", "duplex penthouses", "penthouses dúplex")], ["1", T("double suíte de 70 m²", "double suite of 70 m²", "doble suite de 70 m²")]]
  },
  investir:{
    t: T("O azul que todo hóspede procura", "The blue every guest is looking for", "El azul que todo huésped busca"),
    p: [
      T("Studio compacto, vista para o mar e Leblon no mesmo endereço: três coisas que raramente aparecem juntas.", "A compact studio, a sea view and Leblon at one address: three things that rarely come together.", "Studio compacto, vista al mar y Leblon en una misma dirección: tres cosas que rara vez aparecen juntas."),
      T("Praia de dia, Dias Ferreira à noite e o Jockey do Rio Open no bairro vizinho: motivos para voltar em qualquer estação.", "Beach by day, Dias Ferreira by night and the Rio Open's Jockey Club in the next neighbourhood: reasons to return in any season.", "Playa de día, Dias Ferreira de noche y el Jockey del Rio Open en el barrio de al lado: motivos para volver en cualquier estación."),
      T("A obra é por administração: o comprador paga o custo da construção, não um preço fechado. O Rafael mostra as contas antes de você decidir.", "The building is delivered at cost: buyers pay the actual construction cost rather than a fixed price. Rafael goes through the numbers with you before you decide.", "La obra es por administración: el comprador paga el costo de la construcción, no un precio cerrado. Rafael te muestra las cuentas antes de decidir.")
    ]
  },
  voz: {
    quero: T("Quero acordar neste azul", "I want to wake up to this blue", "Quiero despertar en este azul"),
    receber: T("Pedir plantas e condições", "Ask for layouts and terms", "Pedir plantas y condiciones"),
    planta: T("Abrir esta janela", "Open this window", "Abrir esta ventana"),
    gal: T("Tons de L'azur", "Shades of L'azur", "Tonos de L'azur"),
    pl: T("De que lado da cama fica o mar?", "Which side of the bed is the sea on?", "¿De qué lado de la cama queda el mar?"),
    esc: T("Vinte e três janelas", "Twenty-three windows", "Veintitrés ventanas"),
    laz: T("Entre um mergulho e outro", "Between one dip and the next", "Entre un chapuzón y otro"),
    outros: T("Outras paisagens da Zona Sul", "Other South Zone landscapes", "Otros paisajes de la Zona Sur"),
    rioT: T("Verão após verão, o Leblon lota.", "Summer after summer, Leblon fills up.", "Verano tras verano, Leblon se llena."),
    rioP: T("Quem chega para a virada do ano escolhe primeiro o mar, depois o quarto. Mesmo com a cidade inteira à disposição, é nesta ponta da orla que as reservas somem cedo.", "People arriving to see the new year in choose the sea first and the room second. Even with the whole city to pick from, this end of the shore is where bookings vanish early.", "Quien llega para fin de año elige primero el mar y después el cuarto. Aun con toda la ciudad para elegir, en esta punta de la costa las reservas se agotan temprano."),
    rio: [
      [T("92,71%", "92.71%", "92,71%"), T("de ocupação hoteleira nesta região no último Réveillon (2025/26)", "hotel occupancy in this area for New Year's Eve (2025/26)", "de ocupación hotelera en esta zona el último Año Nuevo (2025/26)"), "rev"],
      [T("1º", "No. 1", "1º"), T("lugar do país: o metro quadrado do Leblon no ranking FipeZAP (ago/2026)", "in the country: Leblon's price per square metre in the FipeZAP Index, August 2026", "puesto del país: el metro cuadrado de Leblon en el ranking FipeZAP (ago/2026)"), "fz"],
      [T("2,18 mi", "2.18M", "2,18 M"), T("de estrangeiros desembarcaram no estado entre janeiro e novembro de 2026", "foreign visitors landed in the state between January and November 2026", "de extranjeros llegaron al estado entre enero y noviembre de 2026"), "tur"]
    ]
  },
  fim: { t: T("A cortina ainda está fechada. Abra.", "The curtain is still closed. Open it.", "La cortina sigue cerrada. Ábrela."), p: T("Diga qual planta fez você parar. O Rafael confirma valores, prazo e o que ainda está disponível.", "Tell us which layout made you stop. Rafael will confirm prices, completion date and what is still available.", "Dinos qué planta te hizo detenerte. Rafael confirma valores, plazo y lo que sigue disponible.") },
  legal: T("Obra por administração. Licença de obras 01/0447/2025A. Hidro, deck e piscina das coberturas são kits contratados à parte.", "Built under a construction-at-cost contract. Building permit 01/0447/2025A. Hot tub, deck and pool in the penthouses are optional kits at extra cost.", "Obra por administración. Licencia de obra 01/0447/2025A. Hidromasaje, deck y piscina de las penthouses son kits contratados aparte."),
  seo: { t: T("L'azur Leblon Praia Studios: vista mar na General Urquiza", "L'azur Leblon Praia Studios: sea-view homes near the beach", "L'azur Leblon Praia Studios: vista al mar en Leblon") }
  /* Fontes: L'azur Book Versão Digital (07/11/2025), book de plantas e lâmina. 23 = soma do quadro de áreas. Sem tabela de preços no material. */
},
/* -------------------------------------------------------------- JAGUARIPE */
{
  slug: "jaguaripe", nome: "Jaguaripe", assinatura: "289", bairro: "Ipanema", status: "lancamento",
  endereco: "Rua Barão de Jaguaripe, 289, Ipanema", mapa: "Rua Barão de Jaguaripe, 289, Ipanema, Rio de Janeiro",
  incorporadora: "Piimo", arquitetura: T("Arquitetura: Plano 8. Interiores do rooftop e do wellness: Duda Porto. Consultoria de bem-estar: WS. Curadoria de mobiliário: LZ Studio. Conceito: MCF", "Architecture: Plano 8. Rooftop and wellness interiors: Duda Porto. Wellness consultancy: WS. Furniture curation: LZ Studio. Concept: MCF", "Arquitectura: Plano 8. Interiores del rooftop y del wellness: Duda Porto. Consultoría de bienestar: WS. Curaduría de mobiliario: LZ Studio. Concepto: MCF"),
  entrega: T("31 de março de 2029 (previsão)", "31 March 2029 (planned)", "31 de marzo de 2029 (previsión)"),
  tema: { classe: "jaguaripe", escuro: "#5A2316", acento: "#EDB982", tinta: "#33231B", realce: "#8A3B22", papel: "#F3EDDB", papel2: "#E9DDC3", claro: "#FAF6EA",
    titulo: "Jost", corpo: "Albert Sans", fontes: "Jost:wght@300;400&family=Albert+Sans:wght@300;400;500;600" },
  tabela: T("dezembro de 2026", "December 2026", "diciembre de 2026"),
  precoDe: 1389000, precoTipo: "de", totalUnidades: 45,
  fotos: { capa: "piscina", hero: "ondas", final: "casal", rio: "caminho" },
  tipos: [ { id: "studio", nome: T("Studio"), area: "29 m²", preco: 1389000 }, { id: "1q", nome: T("1 quarto", "1 bedroom", "1 dormitorio"), area: "30–36 m²", preco: 1433000 } ],
  unidades: [["103","studio",29.02,1389000],["205","1q",29.71,1433000],["102","1q",29.77,1440000],["705","1q",29.71,1527000],["101","1q",36.11,1540000]],
  fluxo: [
    { pct: 15, nome: T("Ato", "On signing", "Al firmar") }, { pct: 11, nome: T("27 mensais, desde jan/2027", "27 monthly payments from Jan 2027", "27 cuotas mensuales desde ene/2027") }, { pct: 6.5, nome: T("4 semestrais, a primeira em jun/2027", "4 half-yearly payments, first in Jun 2027", "4 semestrales, la primera en jun/2027") }, { pct: 2.5, nome: T("Parcela de mar/2029", "Mar 2029 payment", "Cuota de mar/2029") }, { pct: 64.5, nome: T("Saldo em abr/2029, à vista ou financiado", "Balance in Apr 2029, cash or mortgage", "Saldo en abr/2029, al contado o financiado") }, { pct: .5, nome: T("37 mensais de valor pequeno", "37 small monthly payments", "37 cuotas mensuales pequeñas") }
  ],
  plantas: [
    { src: "p-103", nome: T("Studio 103 · 29 m²") }, { src: "p-205", nome: T("205 e 705 · 30 m²", "205 and 705 · 30 m²", "205 y 705 · 30 m²") }, { src: "p-102", nome: T("102 · 30 m²") }, { src: "p-101", nome: T("101 · 36 m²") }
  ],
  numeros: [
    { n: "45", t: T("apartamentos no miolo de Ipanema", "apartments in the heart of Ipanema", "apartamentos en el corazón de Ipanema") }, { n: "40", t: T("já escolhidos por alguém, coberturas incluídas", "already chosen by someone, penthouses included", "ya elegidos por alguien, penthouses incluidos") }, { n: "29–36", t: T("m² nos que você ainda pode ter", "m² in the ones you can still have", "m² en los que todavía puedes tener") }, { n: "2029", t: T("obra prevista até 31 de março", "construction planned to finish by 31 March", "obra prevista hasta el 31 de marzo") }
  ],
  galeria: ["lounge","cobertura","agua","sala803","irmaos","imersao","acesso","varanda902","yoga","gourmet","saunas","sala1001","rooftop","estar","academia","drama","repouso","jardim","fachada"],
  lazer: [
    T("Piscina no rooftop de frente para o Cristo e a Lagoa", "Rooftop pool facing Christ the Redeemer and the Lagoon", "Piscina en el rooftop frente al Cristo y la Laguna"), T("Circuito de contraste: água quente e tanque gelado", "Contrast circuit: hot water and ice-cold plunge", "Circuito de contraste: agua caliente y tanque helado"), T("Saunas seca e úmida", "Dry and steam saunas", "Saunas seca y húmeda"), T("Yoga e meditação ao ar livre", "Open-air yoga and meditation", "Yoga y meditación al aire libre"), T("Fitness aberto para o jardim", "Fitness room opening onto the garden", "Fitness abierto al jardín"), T("Gourmet e lounge no alto", "Gourmet space and lounge on top", "Gourmet y lounge en lo alto"), T("Espaço delivery", "Delivery room", "Espacio delivery"), T("Bicicletário com previsão para bikes elétricas", "Bike storage with provision for e-bikes", "Bicicletero con previsión para bicis eléctricas"), T("Lavanderia coletiva", "Shared laundry", "Lavandería compartida"), T("Fechadura biométrica nos apartamentos", "Biometric locks in every apartment", "Cerradura biométrica en los apartamentos")
  ],
  perto: [[T("Praia de Ipanema", "Ipanema beach", "Playa de Ipanema"), T("de um lado", "on one side", "de un lado")], [T("Lagoa Rodrigo de Freitas", "Rodrigo de Freitas Lagoon", "Laguna Rodrigo de Freitas"), T("do outro", "on the other", "del otro")], [T("Rua Garcia d'Ávila", "Rua Garcia d'Ávila", "Rua Garcia d'Ávila"), T("na vizinhança", "close by", "en la vecindad")], [T("Rua Aníbal de Mendonça", "Rua Aníbal de Mendonça", "Rua Aníbal de Mendonça"), T("na vizinhança", "close by", "en la vecindad")]],
  shortStay: false,
  claim: T("Bem-vindo ao Rio de Ipanema.", "Welcome to the Rio of Ipanema.", "Bienvenido al Río de Ipanema."),
  resumo: T("Quarenta e cinco apartamentos na Barão de Jaguaripe, com piscina no alto olhando para o Cristo. O novo luxo não é se hospedar em Ipanema. É pertencer a ela.",
    "Forty-five apartments on Rua Barão de Jaguaripe, with a pool up top gazing at Christ the Redeemer. The new luxury is not staying in Ipanema. It is belonging to it.",
    "Cuarenta y cinco apartamentos en Barão de Jaguaripe, con una piscina en lo alto que mira al Cristo. El nuevo lujo no es hospedarse en Ipanema. Es pertenecer a ella."),
  abertura: {
    t: T("Há lugares que se tornam maiores que bairros.", "Some places become bigger than neighbourhoods.", "Hay lugares que se vuelven más grandes que un barrio."),
    p: T("Solar, cosmopolita, livre. Ipanema pega o que é comum e devolve com outra temperatura: a corrida vira desfile, o café vira encontro, o banho de mar vira assunto para a noite. Você passa as férias tentando levar um pouco disso na mala. Desta vez, desfaça a mala.",
      "Sunlit, cosmopolitan, free. Ipanema takes the ordinary and returns it at another temperature: a run becomes a parade, a coffee becomes a date, a swim becomes the talk of the evening. You spend your holidays trying to pack a little of it in your suitcase. This time, unpack.",
      "Solar, cosmopolita, libre. Ipanema toma lo común y lo devuelve a otra temperatura: correr se vuelve desfile, el café se vuelve encuentro, el baño de mar da tema para la noche. Pasas las vacaciones intentando llevarte un poco de eso en la valija. Esta vez, deshaz la valija.")
  },
  capitulos: [
    { forma: "cheia", fotos: ["piscina"], k: T("Boutique"), t: T("Da piscina, mergulhado na Lagoa", "From the pool, immersed in the Lagoon", "Desde la piscina, sumergido en la Laguna"),
      p: T("Apoie os braços na borda. À frente, a água da Lagoa, o verde da montanha e o Cristo recortado no azul. Atrás, alguém prepara a segunda rodada. Duda Porto desenhou este rooftop para a hora em que a conversa acaba e o olhar continua.",
        "Rest your arms on the edge. Ahead, the water of the Lagoon, the green of the mountain and Christ outlined against the blue. Behind you, someone is mixing the second round. Duda Porto designed this rooftop for the moment when talk ends and the gaze goes on.",
        "Apoya los brazos en el borde. Al frente, el agua de la Laguna, el verde de la montaña y el Cristo recortado en el azul. Detrás, alguien prepara la segunda ronda. Duda Porto diseñó este rooftop para la hora en que termina la charla y sigue la mirada.") },
    { forma: "duo", fotos: ["detalhe","acesso"], k: T("Autoral", "Original", "De autor"), t: T("Entre a praia e a Lagoa, entre", "Between the beach and the Lagoon, come in", "Entre la playa y la Laguna, entra"),
      p: T("Tons de terra, madeira sob as varandas, plantas que descem pela fachada. Fernando Costa, do Plano 8, quis um prédio que se destaca sem levantar a voz. No térreo, pé-direito duplo e meia-luz. Um só passo e a rua vira lembrança.",
        "Earth tones, timber beneath the balconies, plants spilling down the façade. Fernando Costa of Plano 8 wanted a building that stands out without raising its voice. At street level, double height and half-light. One step and the city is outside.",
        "Tonos de tierra, madera bajo los balcones, plantas que bajan por la fachada. Fernando Costa, de Plano 8, quiso un edificio que se destaca sin levantar la voz. En la planta baja, doble altura y penumbra. Un solo paso y la calle queda afuera.") },
    { forma: "cheia", fotos: ["aguas"], k: T("Wellness"), t: T("Quente. Gelado. De novo.", "Hot. Cold. Again.", "Caliente. Helado. Otra vez."),
      p: T("Primeiro o vapor abre os poros. Depois o tanque gelado tira o fôlego, e a pele acende inteira. No subsolo, entre travertino, madeira e um jardim que recebe luz natural, o circuito de contraste ensina o corpo a pedir mais uma volta.",
        "First the steam opens your pores. Then the cold plunge takes your breath away and your skin lights up all over. Below ground, among travertine, timber and a garden with natural light, the contrast circuit teaches the body to ask for one more round.",
        "Primero el vapor abre los poros. Después el tanque helado corta el aliento y la piel se enciende entera. En el subsuelo, entre travertino, madera y un jardín con luz natural, el circuito de contraste le enseña al cuerpo a pedir una vuelta más.") },
    { forma: "lado", fotos: ["taca","gourmet"], k: T("À mesa", "At the table", "A la mesa"), t: T("Das estrelas do mar às estrelas Michelin", "From starfish to Michelin stars", "De las estrellas de mar a las estrellas Michelin"),
      p: T("Uma nova geração de chefs e artistas assina este momento de Ipanema. Você pode atravessar a rua e provar. Ou acender a grelha do rooftop, servir o vinho e deixar que a cidade venha até você.",
        "A new generation of chefs and artists is putting its name to this moment in Ipanema. You can cross the street and taste it. Or light the rooftop grill, pour the wine and let the city come to you.",
        "Una nueva generación de chefs y artistas firma este momento de Ipanema. Puedes cruzar la calle y probarlo. O encender la parrilla del rooftop, servir el vino y dejar que la ciudad venga a ti.") },
    { forma: "cheia", fotos: ["cobertura"], k: T("Da porta para dentro", "Behind the door", "Puertas adentro"), t: T("Estilo boutique, como as vitrines da Garcia", "Boutique style, like the windows on Garcia", "Estilo boutique, como las vidrieras de Garcia"),
      p: T("A cobertura da foto já encontrou quem a merecesse. O mesmo cuidado desenha os apartamentos menores: marcenaria quente, pedra clara, cada canto pensado. São poucos metros até a cama e poucos motivos para sair dela antes das dez.",
        "The penthouse in the picture has already found its match. The same care shapes the smaller apartments: warm joinery, pale stone, every corner considered. It is a few steps to the bed, and there are few reasons to leave it before ten.",
        "El penthouse de la foto ya encontró a quien lo mereciera. El mismo cuidado dibuja los apartamentos más pequeños: carpintería cálida, piedra clara, cada rincón pensado. Hay pocos metros hasta la cama y pocos motivos para salir de ella antes de las diez.") }
  ],
  frase: { foto: "mulher", t: T("O mundo descobriu o nosso Rio de Ipanema. E se apaixonou.", "The world discovered our Rio of Ipanema. And fell in love.", "El mundo descubrió nuestro Río de Ipanema. Y se enamoró.") },
  escassez: {
    t: T("Quarenta apartamentos já se foram. Ainda há cinco chaves.", "Forty apartments are gone. Five keys are left.", "Cuarenta apartamentos ya se fueron. Todavía hay cinco llaves."),
    p: T("No mapa de vendas consultado em 29 de dezembro de 2026, quase tudo está em vermelho: as duas coberturas e todos os apartamentos de 43 a 67 m² saíram. Em verde, só 101, 102, 103, 205 e 705. No sétimo andar, um único. Quando o último mudar de cor, resta esperar que alguém desista.",
      "On the sales map checked on 29 December 2026, almost everything is red: both penthouses and every apartment from 43 to 67 m² are gone. In green, only 101, 102, 103, 205 and 705. On the seventh floor, just one. When the last one changes colour, all you can do is hope someone changes their mind.",
      "En el mapa de ventas consultado el 29 de diciembre de 2026, casi todo está en rojo: los dos penthouses y todos los apartamentos de 43 a 67 m² ya salieron. En verde, solo 101, 102, 103, 205 y 705. En el séptimo piso, uno solo. Cuando el último cambie de color, quedará esperar que alguien desista."),
    itens: [["40", T("de 45 já vendidos", "of 45 already sold", "de 45 ya vendidos")], ["4", T("com um quarto, de 30 a 36 m²", "one-bedrooms, 30 to 36 m²", "de un dormitorio, de 30 a 36 m²")], ["1", T("último studio, o 103", "last studio, no. 103", "último studio, el 103")]]
  },
  investir: {
    t: T("Invista no Rio de Ipanema e curta a temporada.", "Invest in the Rio of Ipanema and enjoy the season.", "Invierte en el Río de Ipanema y disfruta la temporada."),
    p: [
      T("Metragem enxuta, endereço de primeira: entra-se em Ipanema a partir de R$ 1.389.000.", "Compact size, first-class address: your way into Ipanema starts at R$ 1,389,000.", "Metraje justo, dirección de primera: se entra en Ipanema desde R$ 1.389.000."),
      T("Quem visita a cidade para um congresso, um torneio ou um show quer dormir perto do mar e jantar a pé. Este quarteirão resolve as duas coisas.", "Visitors in town for a congress, a tournament or a concert want to sleep near the sea and walk to dinner. This block solves both.", "Quien visita la ciudad por un congreso, un torneo o un show quiere dormir cerca del mar y cenar a pie. Esta manzana resuelve las dos cosas."),
      T("Você assina com 15% e chega à entrega tendo pago cerca de 35%. O saldo pode ser financiado.", "You sign with 15% and reach completion having paid about 35%. The balance can be mortgaged.", "Firmas con 15% y llegas a la entrega habiendo pagado cerca del 35%. El saldo se puede financiar.")
    ]
  },
  voz: {
    quero: T("Quero pertencer a Ipanema", "I want to belong to Ipanema", "Quiero pertenecer a Ipanema"),
    receber: T("Ver preços do Jaguaripe", "See Jaguaripe prices", "Ver precios del Jaguaripe"),
    planta: T("Combina comigo", "This one suits me", "Va conmigo"),
    gal: T("Luz de Ipanema, hora por hora", "Ipanema light, hour by hour", "Luz de Ipanema, hora por hora"),
    pl: T("Sob medida para a sua temporada", "Made to measure for your season", "A medida de tu temporada"),
    esc: T("Entre a Aníbal e a Garcia", "Between Aníbal and Garcia", "Entre Aníbal y Garcia"),
    laz: T("Do gelo ao sol", "From ice to sun", "Del hielo al sol"),
    outros: T("Continue o passeio", "Keep strolling", "Sigue el paseo"),
    rioT: T("Uma ideia de Brasil que o planeta reconhece.", "An idea of Brazil the planet recognises.", "Una idea de Brasil que el planeta reconoce."),
    rioP: T("O nome Ipanema dispensa tradução. Ele está na música, na moda, no jeito de amarrar a canga. Quando o Rio recebe o mundo para um grande evento, este é um dos primeiros bairros que o visitante procura.", "The name Ipanema needs no translation. It is in the music, the fashion, the way a sarong is tied. When Rio welcomes the world for a big event, this is one of the first neighbourhoods visitors look for.", "El nombre Ipanema no necesita traducción. Está en la música, en la moda, en la forma de atar el pareo. Cuando Río recibe al mundo para un gran evento, este es uno de los primeros barrios que el visitante busca."),
    rio: [
      [T("24/6 a 25/7", "24 Jun–25 Jul", "24/6 al 25/7"), T("de 2027: o Brasil recebe a Copa do Mundo Feminina, e o Maracanã fica com a abertura e a final", "2027: Brazil hosts the Women's World Cup, with the opening match and the final at the Maracanã", "de 2027: Brasil recibe el Mundial Femenino, y el Maracaná se queda con la apertura y la final"), "copa"],
      [T("700 mil", "700,000", "700 mil"), T("pessoas em sete dias de Rock in Rio 2026; a volta está confirmada para 2028", "people over seven days of Rock in Rio 2026; its return is confirmed for 2028", "personas en siete días de Rock in Rio 2026; la vuelta está confirmada para 2028"), "rir"],
      [T("99,75%", "99.75%", "99,75%"), T("dos apartamentos de hotel da região tomados durante o Carnaval de 2026", "of hotel rooms around here taken during Carnival 2026", "de las plazas hoteleras de la zona tomadas durante el Carnaval 2026"), "car"]
    ]
  },
  fim: { t: T("Você já ama Ipanema. Falta ela saber o seu endereço.", "You already love Ipanema. It just needs your address.", "Ya amas Ipanema. Falta que ella sepa tu dirección."), p: T("Primeiro andar, segundo ou sétimo? Diga qual das chaves é a sua e o Rafael confere se ela ainda está no lugar.", "First floor, second or seventh? Tell us which key is yours and Rafael will check it is still on the hook.", "¿Primer piso, segundo o séptimo? Dinos cuál de las llaves es la tuya y Rafael verifica si sigue en su lugar.") },
  legal: T("Incorporação registrada na matrícula 53508 do 5º RGI. Processo na Prefeitura: EIS-PRO-2025/10661. O prédio não tem garagem. ITBI, IPTU, ligações e custos de cartório não estão no preço. Churrasqueira e bombas da piscina da cobertura 1001 não são entregues pela construtora. As vistas são aproximadas.", "Development registered under title 53508, 5th Real Estate Registry. City Hall file EIS-PRO-2025/10661. The building has no parking. Transfer tax, property tax, utility connections and registry costs are not included in the price. The barbecue and pool pumps of penthouse 1001 are not supplied by the builder. Views are approximate.", "Proyecto registrado en la matrícula 53508 del 5º Registro. Expediente municipal EIS-PRO-2025/10661. El edificio no tiene cocheras. Impuestos de transferencia y propiedad, conexiones y gastos de escribanía no están en el precio. La parrilla y las bombas de la piscina del penthouse 1001 no las entrega la constructora. Las vistas son aproximadas."),
  seo: { t: T("Jaguaripe 289, Ipanema: studios e 1 quarto com rooftop para o Cristo", "Jaguaripe 289, Ipanema: studios and 1-bedrooms by the Lagoon", "Jaguaripe 289, Ipanema: studios y 1 dormitorio con rooftop al Cristo") }
  /* Fontes: book (77 p.), tabela dez/2026 e mapa de disponibilidade da Piimo (Clientei, 29/12/2026: 40 vendidos, 5 livres). 45 = 101 a 103, colunas 01 a 05 do 2º ao 9º andar, 1001 e 1002. */
},
/* ------------------------------------------------------------------- SWELL */
{
  slug: "swell", nome: "SWELL", assinatura: "Ipanema All Suites", bairro: "Ipanema", status: "lancamento",
  endereco: "Rua Farme de Amoedo, 16, Ipanema", mapa: "Rua Farme de Amoedo, 16, Ipanema, Rio de Janeiro",
  incorporadora: "SIG e RJZ Cyrela", arquitetura: T("Fachada e interiores: Bernardes Arquitetura", "Façade and interiors: Bernardes Arquitetura", "Fachada e interiores: Bernardes Arquitetura"),
  entrega: T("Junho de 2029", "June 2029", "Junio de 2029"),
  tema: { classe: "swell", escuro: "#4B3228", acento: "#F3CFA3", tinta: "#FFFAF4", realce: "#FFE6C9", papel: "#78645A", papel2: "#6B4E42", claro: "#85604A",
    titulo: "Figtree", corpo: "Figtree", fontes: "Figtree:wght@300;400;500;600;700" },
  tabela: T("dezembro de 2026", "December 2026", "diciembre de 2026"),
  precoDe: 2132630, precoTipo: "de", totalUnidades: 74,
  fotos: { capa: "capa", hero: "hero", final: "sol", rio: "aerea" },
  tipos: [
    { id: "studio", nome: T("Studio"), area: "39–50 m²", preco: 2132630 }
  ],
  unidades: [["309","studio",41.13,2159540],["601","studio",50.09,3141520],["703","studio",44.36,3072190],["708","studio",39.95,2132630],["901","studio",50.09,3518170],["903","studio",44.36,3292590]],
  fluxo: [
    { pct: 12, nome: T("Sinal", "Down payment", "Seña") }, { pct: 3, nome: T("3 parcelas de 1%", "3 instalments of 1%", "3 cuotas de 1%") }, { pct: 15, nome: T("26 mensais", "26 monthly payments", "26 mensuales") },
    { pct: 5, nome: T("4 semestrais", "4 half-yearly payments", "4 semestrales") }, { pct: 4, nome: T("Parcela única", "Single payment", "Cuota única") },
    { pct: 60, nome: T("Financiamento, ago/2029", "Balance / mortgage, Aug 2029", "Saldo / financiación, ago 2029") }, { pct: 1, nome: T("Parcela final", "Final payment", "Cuota final") }
  ],
  plantas: [
    { src: "p-studio-202", nome: T("Studio · final 02", "Studio · stack 02", "Studio · línea 02") }, { src: "p-studio-308", nome: T("Studio · final 08", "Studio · stack 08", "Studio · línea 08") }
  ],
  numeros: [
    { n: "Nº 16", t: T("na quadra da praia de Ipanema", "on Ipanema's beach block", "en la cuadra de la playa de Ipanema") }, { n: "74", t: T("suítes no prédio inteiro", "suites in the whole building", "suites en todo el edificio") },
    { n: "6", t: T("unidades ainda livres", "units still available", "unidades todavía libres") }, { n: "2029", t: T("entrega prevista em junho", "completion expected in June", "entrega prevista en junio") }
  ],
  galeria: ["lobby","spa","cascata","saunas","massagem","rooftop","piscina","academia","studio","studio808","cozinha","banheiro","cobertura","coberturaint","fachada","noite"],
  lazer: [
    T("Piscina de borda infinita", "Infinity pool", "Piscina infinita"), T("Rooftop bar"), T("Solarium"), T("Spa com hidro e cascata", "Spa with whirlpool and waterfall", "Spa con hidromasaje y cascada"), T("Crioterapia", "Cold plunge", "Crioterapia"),
    T("Sauna seca e a vapor", "Dry sauna and steam room", "Sauna seca y de vapor"), T("Sala de massagem", "Massage room", "Sala de masajes"), T("Academia com vista", "Gym with a view", "Gimnasio con vista"), T("Recepção bilíngue", "Bilingual reception", "Recepción bilingüe"),
    T("Concierge"), T("Grab & Go"), T("Lavanderia", "Laundry", "Lavandería"), T("Kit praia", "Beach kit", "Kit de playa"), T("Bicicletário", "Bike room", "Bicicletero")
  ],
  perto: [[T("Praia de Ipanema", "Ipanema beach", "Playa de Ipanema"), T("na quadra da praia", "on the beach block", "en la cuadra de la playa")], [T("Bares e restaurantes de Ipanema", "Ipanema bars and restaurants", "Bares y restaurantes de Ipanema"), T("a pé", "on foot", "a pie")], [T("Arpoador e o pôr do sol", "Arpoador and the sunset", "Arpoador y el atardecer"), T("a pé pelo calçadão", "a stroll along the promenade", "a pie por la rambla")]],
  shortStay: true,
  claim: T("O mundo todo quer estar aqui.", "The whole world wants to be here.", "El mundo entero quiere estar aquí."),
  resumo: T("Suítes na quadra da praia de Ipanema, com arquitetura Bernardes. Um lugar onde o mundo chega em ondas.",
    "Suites on Ipanema's beach block, with architecture by Bernardes. A place where the world arrives in waves.",
    "Suites en la cuadra de la playa de Ipanema, con arquitectura de Bernardes. Un lugar donde el mundo llega en olas."),
  abertura: {
    t: T("Olá. Hello. Hola. Bonjour. Ciao.", "Hello. Olá. Hola. Bonjour. Ciao.", "Hola. Olá. Hello. Bonjour. Ciao."),
    p: T("Escuta. São cinco idiomas na mesma calçada, a mesma pele dourada, o mesmo sorriso de quem acabou de sair do mar. Eles contaram os meses para estar em Ipanema por alguns dias. Você vai abrir a porta. E a porta é sua.",
      "Listen. Five languages on one pavement, the same golden skin, the same smile of someone fresh from the sea. They counted the months for a few days in Ipanema. You will open the door. And the door is yours.",
      "Escucha. Cinco idiomas en la misma vereda, la misma piel dorada, la misma sonrisa de quien acaba de salir del mar. Contaron los meses para pasar unos días en Ipanema. Tú abrirás la puerta. Y la puerta es tuya.")
  },
  capitulos: [
    { forma: "cheia", fotos: ["praia"], k: T("Liberdade", "Freedom", "Libertad"), t: T("Quem vem quer voltar", "Those who come want to return", "Quien viene quiere volver"),
      p: T("O sol desce atrás do Dois Irmãos e a praia inteira se cala para olhar. Bola no ar, corpos na água, gente que se conheceu há uma hora. Ipanema não se visita. Ipanema acontece com você.",
        "The sun drops behind Dois Irmãos and the whole beach stops to watch. A ball in the air, bodies in the water, people who met an hour ago. You do not visit Ipanema. Ipanema happens to you.",
        "El sol baja detrás del Dois Irmãos y toda la playa se detiene a mirar. Una pelota en el aire, cuerpos en el agua, gente que se conoció hace una hora. Ipanema no se visita. Ipanema te sucede.") },
    { forma: "duo", fotos: ["bar","mulher"], k: T("Intensidade", "Intensity", "Intensidad"), t: T("A rua que não sabe dormir", "The street that cannot sleep", "La calle que no sabe dormir"),
      p: T("A Farme de Amoedo é uma das ruas mais vivas de Ipanema. Um chope gelado na esquina, música que vaza de uma janela, a noite que chama pelo nome. O SWELL fica no número 16, na quadra da praia.",
        "Farme de Amoedo is one of Ipanema's liveliest streets. A cold beer on the corner, music spilling from a window, a night that calls you by name. SWELL stands at number 16, on the beach block.",
        "Farme de Amoedo es una de las calles más vivas de Ipanema. Una cerveza helada en la esquina, música que se escapa de una ventana, la noche que te llama por tu nombre. SWELL está en el número 16, en la cuadra de la playa.") },
    { forma: "lado", fotos: ["cascata","agua"], k: T("A pausa", "The pause", "La pausa"), t: T("A arte de desacelerar", "The art of slowing down", "El arte de desacelerar"),
      p: T("Madeira quente, luz de vela, uma cascata que cobre a parede como um espelho. Entre a hidro, a crioterapia e as saunas, o corpo solta o que trouxe da rua. Aqui, a pressa fica do lado de fora da porta.",
        "Warm wood, candlelight, a waterfall that covers the wall like a mirror. Between whirlpool, cold plunge and saunas, the body lets go of the street. Here, hurry stays outside the door.",
        "Madera cálida, luz de vela, una cascada que cubre la pared como un espejo. Entre hidromasaje, crioterapia y saunas, el cuerpo suelta lo que trajo de la calle. Aquí, la prisa se queda del otro lado de la puerta.") },
    { forma: "cheia", fotos: ["rooftop"], k: T("O horizonte", "The horizon", "El horizonte"), t: T("Só você, o mar e as Ilhas Cagarras", "Just you, the sea and the Cagarras Islands", "Solo tú, el mar y las Islas Cagarras"),
      p: T("No alto, a borda da piscina desaparece e sobra o Atlântico. Um drinque gelado na mão, sol nos ombros e a areia de Ipanema logo abaixo. É a cena que o mundo imagina quando fecha os olhos e pensa no Rio.",
        "At the top, the edge of the pool vanishes and only the Atlantic remains. A cold drink in hand, sun on your shoulders, Ipanema's sand just below. It is the scene the world pictures when it closes its eyes and thinks of Rio.",
        "En lo alto, el borde de la piscina desaparece y queda el Atlántico. Un trago helado en la mano, sol en los hombros y la arena de Ipanema justo abajo. Es la escena que el mundo imagina cuando cierra los ojos y piensa en Río.") },
    { forma: "lado", fotos: ["studio","varanda"], k: T("A suíte", "The suite", "La suite"), t: T("Não perturbe. Ou melhor: não acorde.", "Do not disturb. Better still: do not wake me.", "No molestar. O mejor: no despertar."),
      p: T("Lençol branco, madeira, a varanda filtrando o sol da manhã. Studios de 39 a 50 m², com projeto Bernardes. Desenho de hotel, alma de casa, escritura no seu nome.",
        "White sheets, timber, a balcony filtering the morning sun. Studios from 39 to 50 m², designed by Bernardes. The design of a hotel, the soul of a home, the deed in your name.",
        "Sábanas blancas, madera, el balcón filtrando el sol de la mañana. Studios de 39 a 50 m², con proyecto de Bernardes. Diseño de hotel, alma de casa, escritura a tu nombre.") }
  ],
  frase: { foto: "canga", t: T("Mais do que um endereço, um destino internacional.", "More than an address, an international destination.", "Más que una dirección, un destino internacional.") },
  escassez: {
    t: T("Ondas voltam. Unidades, não.", "Waves come back. Units do not.", "Las olas vuelven. Las unidades, no."),
    p: T("São 74 suítes na quadra da praia. O espelho de vendas da incorporadora mostra 6 livres e 5 em assinatura. Os Doubles, os gardens e as coberturas já foram escolhidos. A quadra da praia de Ipanema já está construída: para nascer um prédio aqui, outro precisa sair. É por isso que quase nunca acontece.",
      "There are 74 suites on the beach block. The developer's sales chart shows 6 available and 5 being signed. The Doubles, garden suites and penthouses have all been chosen. Ipanema's beach block is already built: for a new building to rise, another has to go. That is why it almost never happens.",
      "Son 74 suites en la cuadra de la playa. El cuadro de ventas de la desarrolladora muestra 6 libres y 5 en proceso de firma. Los Doubles, los gardens y los penthouses ya fueron elegidos. La cuadra de la playa de Ipanema ya está construida: para que nazca un edificio, otro tiene que salir. Por eso casi nunca sucede."),
    itens: [["74", T("suítes no total", "suites in total", "suites en total")], ["6", T("livres", "available", "libres")], ["5", T("em assinatura", "being signed", "en proceso de firma")]]
  },
  investir:{
    t: T("Para quem vive. Para quem investe.", "For those who live it. For those who invest.", "Para quien vive. Para quien invierte."),
    p: [
      T("Aqui a hospedagem curta não depende de boa vontade: está prevista na convenção do condomínio.", "Short stays here do not depend on goodwill: they are written into the condominium rules.", "Aquí la estadía corta no depende de la buena voluntad: está prevista en el reglamento del condominio."),
      T("Enxoval de hotel no dia a dia: concierge, atendimento em dois idiomas, lavanderia, loja Grab & Go e itens de praia.", "Hotel comforts every day: concierge, service in two languages, laundry, Grab & Go shop and beach kit.", "Comodidades de hotel todos los días: concierge, atención en dos idiomas, lavandería, tienda Grab & Go y artículos de playa."),
      T("39% diluídos em etapas enquanto o prédio sobe. O saldo vence em ago/2029.", "39% spread in stages while the building rises. The balance is due in Aug 2029.", "39% repartido en etapas mientras el edificio crece. El saldo vence en ago/2029.")
    ]
  },
  voz: {
    quero: T("Quero a minha suíte", "I want my suite", "Quiero mi suite"),
    receber: T("Receber a tabela do SWELL", "Get the SWELL price list", "Recibir la lista de SWELL"),
    planta: T("Reservar uma conversa", "Book a conversation", "Reservar una charla"),
    gal: T("Passe os dedos, deixe a onda vir", "Swipe and let the wave come", "Desliza y deja venir la ola"),
    pl: T("Qual delas é a sua onda?", "Which one is your wave?", "¿Cuál de ellas es tu ola?"),
    esc: T("A maré está baixando", "The tide is going out", "La marea está bajando"),
    laz: T("Hotel por dentro, casa de verdade", "A hotel inside, a home for real", "Hotel por dentro, casa de verdad"),
    outros: T("Siga a orla", "Follow the shoreline", "Sigue la costa"),
    rioT: T("Ipanema fala todas as línguas.", "Ipanema speaks every language.", "Ipanema habla todos los idiomas."),
    rioP: T("Em fevereiro vem quem quer samba. Em junho, quem quer tecnologia. Em qualquer mês, vem quem ouviu a canção e precisava conferir. O sotaque muda na areia, a vontade de ficar é a mesma.", "In February come the samba lovers. In June, the tech crowd. In any month, those who heard the song and had to see for themselves. The accents on the sand change, the urge to stay does not.", "En febrero llega quien quiere samba. En junio, quien busca tecnología. En cualquier mes, quien escuchó la canción y tenía que comprobarlo. En la arena cambia el acento, las ganas de quedarse son las mismas."),
    rio: [
      [T("+100", "100+", "+100"), T("países representados no Web Summit Rio 2026; o próximo é de 14 a 17 de junho de 2027", "countries at Web Summit Rio 2026; the next one runs 14–17 June 2027", "países representados en el Web Summit Rio 2026; el próximo es del 14 al 17 de junio de 2027"), "ws"],
      [T("99,75%", "99.75%", "99,75%"), T("foi a lotação hoteleira da região Ipanema/Leblon no Carnaval de 2026", "was the Ipanema/Leblon hotel occupancy at Carnival 2026", "fue la ocupación hotelera de la zona Ipanema/Leblon en el Carnaval 2026"), "car"],
      [T("26,4%", "26.4%", "26,4%"), T("dos estrangeiros que vieram ao Brasil em 2026, até novembro, entraram pelo Rio", "of foreign visitors to Brazil in 2026, up to November, arrived through Rio", "de los extranjeros que vinieron a Brasil en 2026, hasta noviembre, entraron por Río"), "tur"]
    ]
  },
  fim: { t: T("Vire a maçaneta. Ipanema está do outro lado.", "Turn the handle. Ipanema is on the other side.", "Gira el picaporte. Ipanema está del otro lado."), p: T("Escolha a sua suíte e receba a tabela com o Rafael.", "Choose your suite and get the price list from Rafael.", "Elige tu suite y recibe la lista de precios con Rafael.") },
  legal: T("Memorial de incorporação de 16/10/2026, protocolo nº 723549, 5º Ofício de Registro de Imóveis. Autoria do projeto legal: DC Arquitetura. Sem vagas de garagem. Há serviços cobrados à parte, conforme o consumo.",
    "Development filing of 16 Oct 2026, no. 723549, 5th Real Estate Registry. Legal design credited to DC Arquitetura. No parking spaces. Certain services are billed separately.",
    "Memoria de incorporación del 16/10/2026, protocolo nº 723549, 5º Registro de Inmuebles. Autoría del proyecto legal: DC Arquitetura. Sin cocheras. Hay servicios que se cobran aparte."),
  seo: { t: T("SWELL Ipanema All Suites: studios na quadra da praia", "SWELL Ipanema All Suites: studios on the beach block", "SWELL Ipanema All Suites: studios en la cuadra de la playa") }
},
/* -------------------------------------------------------------------- RIÔ */
{
  slug: "rio-signature", nome: "Riô", assinatura: "Signature Résidence & Spa", bairro: "Ipanema", status: "lancamento",
  endereco: "Rua Maria Quitéria, 19, Ipanema", mapa: "Rua Maria Quitéria, 19, Ipanema, Rio de Janeiro",
  incorporadora: "SIG", arquitetura: T("Arquitetura e interiores: Cité Arquitetura", "Architecture and interiors: Cité Arquitetura", "Arquitectura e interiores: Cité Arquitetura"),
  entrega: T("Outubro de 2027 (previsão)", "October 2027 (expected)", "Octubre de 2027 (previsión)"),
  tema: { classe: "rio", escuro: "#3B2117", acento: "#E9BE99", tinta: "#33201A", realce: "#8A4A30", papel: "#FFFFFF", papel2: "#EFE6DB", claro: "#FAF6F1",
    titulo: "Jost", corpo: "Barlow", fontes: "Jost:wght@300;400;500&family=Barlow:wght@400;500;600;700" },
  tabela: T("novembro de 2026", "November 2026", "noviembre de 2026"),
  precoDe: 8358078, precoTipo: "ref", totalUnidades: 31,
  fotos: { capa: "capa", hero: "hero", final: "porsol", rio: "aerea" },
  tipos: [ { id: "cobertura", nome: T("Cobertura duplex", "Duplex penthouse", "Penthouse dúplex"), area: "129 m²", preco: 8358078 } ],
  unidades: [["803","cobertura",129.45,8358078]],
  fluxo: [
    { pct: 10, nome: T("Sinal", "Down payment", "Seña") }, { pct: 17, nome: T("10 mensais", "10 monthly payments", "10 mensuales") }, { pct: 5, nome: T("Parcela única, jun/2027", "Single payment, Jun 2027", "Cuota única, jun 2027") },
    { pct: 3, nome: T("Parcela única, out/2027", "Single payment, Oct 2027", "Cuota única, oct 2027") }, { pct: 64.5, nome: T("Financiamento, nov/2027", "Balance / mortgage, Nov 2027", "Saldo / financiación, nov 2027") }, { pct: 0.5, nome: T("Parcela final, dez/2029", "Final payment, Dec 2029", "Cuota final, dic 2029") }
  ],
  plantas: [ { src: "p-inf", nome: T("Piso inferior (planta da 801)", "Lower floor (layout of 801)", "Piso inferior (planta de la 801)") }, { src: "p-sup", nome: T("Piso superior (planta da 801)", "Upper floor (layout of 801)", "Piso superior (planta de la 801)") } ],
  numeros: [
    { n: "100 m", t: T("da orla de Ipanema", "from the Ipanema seafront", "de la costanera de Ipanema") }, { n: "31", t: T("apartamentos no prédio inteiro", "homes in the whole building", "apartamentos en todo el edificio") },
    { n: "1", t: T("cobertura ainda livre", "penthouse still available", "penthouse todavía libre") }, { n: "2027", t: T("entrega prevista em outubro", "completion expected in October", "entrega prevista en octubre") }
  ],
  galeria: ["piscina","massagem","spa","academia","lobby","recepcao","sala","cozinha","terraco","terracohidro","suite","banheiro","studio","fachada","acesso","calcadao"],
  lazer: [
    T("Spa by L'Occitane en Provence"), T("Espelho d'água com cascata", "Reflecting pool with waterfall", "Espejo de agua con cascada"), T("Hidromassagem", "Whirlpool", "Hidromasaje"), T("Sauna a vapor", "Steam room", "Sauna de vapor"), T("Sala de massagem", "Massage room", "Sala de masajes"), T("Espaço fitness", "Fitness room", "Espacio fitness"),
    T("Recepção bilíngue", "Bilingual reception", "Recepción bilingüe"), T("Concierge"), T("Grab & Go"), T("Lavanderia", "Laundry", "Lavandería"), T("Kit praia", "Beach kit", "Kit de playa"), T("Carregador de veículo elétrico", "EV charging", "Cargador para auto eléctrico"), T("Fechadura eletrônica", "Keyless entry", "Cerradura electrónica"), T("Bicicletário", "Bike room", "Bicicletero")
  ],
  perto: [[T("Praia de Ipanema", "Ipanema beach", "Playa de Ipanema"), T("100 m")], [T("Quadrilátero do Charme", "The \"Charm Quadrangle\"", "Cuadrilátero del Encanto"), T("você já está nele", "you are already in it", "ya estás en él")], [T("Postos 9 e 10", "Lifeguard posts 9 and 10", "Puestos 9 y 10"), T("entre um e outro", "right in between", "entre uno y otro")], [T("Praça Nossa Senhora da Paz"), T("a pé", "on foot", "a pie")]],
  shortStay: true,
  claim: T("Internacionalmente carioca.", "Internationally carioca.", "Internacionalmente carioca."),
  resumo: T("Uma única cobertura duplex a 100 metros do mar de Ipanema, com spa L'Occitane en Provence no prédio. As outras trinta portas já se fecharam.",
    "One single duplex penthouse 100 metres from Ipanema beach, with a L'Occitane en Provence spa in the building. The other thirty doors have already closed.",
    "Un único penthouse dúplex a 100 metros del mar de Ipanema, con spa L'Occitane en Provence en el edificio. Las otras treinta puertas ya se cerraron."),
  abertura: {
    t: T("Atemporal. Sublime. Singular. Como Ipanema.", "Timeless. Sublime. Singular. Like Ipanema.", "Atemporal. Sublime. Singular. Como Ipanema."),
    p: T("O vento desarruma o cabelo, o vestido cola no corpo, os pés afundam na areia molhada. Atrás de você, o Dois Irmãos. À sua frente, cem metros até a porta de casa. Foi aqui que o Rio aprendeu a ser desejado, e é aqui que o Riô assina o próprio nome.",
      "The wind undoes your hair, the dress clings to your body, your feet sink into wet sand. Behind you, Dois Irmãos. Ahead, a hundred metres to your own front door. This is where Rio learned to be desired, and where Riô signs its name.",
      "El viento desordena el pelo, el vestido se pega al cuerpo, los pies se hunden en la arena mojada. Detrás de ti, el Dois Irmãos. Delante, cien metros hasta la puerta de casa. Aquí Río aprendió a ser deseado, y aquí el Riô firma su nombre.")
  },
  capitulos: [
    { forma: "cheia", texto: "esq", fotos: ["carro"], k: T("Atemporal", "Timeless", "Atemporal"), t: T("Há um tipo de elegância que não olha o relógio", "There is an elegance that never checks the time", "Hay una elegancia que no mira el reloj"),
      p: T("Pérolas, volante de madeira, o mar passando devagar pela janela. O Quadrilátero do Charme sempre foi assim: vitrines, mesas na calçada, gente bonita que faz da calçada um passeio. A Maria Quitéria fica bem no meio dele.",
        "Pearls, a wooden steering wheel, the sea drifting past the window. Ipanema's Charm Quadrangle has always been like this: shop windows, tables on the pavement, beautiful people turning the pavement into a promenade. Maria Quitéria runs right through it.",
        "Perlas, volante de madera, el mar que pasa despacio por la ventanilla. El Cuadrilátero del Encanto siempre fue así: vidrieras, mesas en la vereda, gente linda que hace de la vereda un paseo. Maria Quitéria está en pleno centro.") },
    { forma: "lado", fotos: ["massagem","rosto"], k: T("Sublime", "Sublime", "Sublime"), t: T("Um spa francês no andar de baixo", "A French spa just downstairs", "Un spa francés en el piso de abajo"),
      p: T("Você desce de roupão. Meia-luz, madeira morna, óleo entre as mãos, o som da cascata cobrindo o resto do mundo. Um andar inteiro assinado pela L'Occitane en Provence, só para quem mora aqui. O corpo entende antes da cabeça.",
        "You go down in a robe. Half-light, warm wood, oil between the hands, a waterfall drowning out the rest of the world. An entire floor by L'Occitane en Provence, for residents only. The body understands before the mind does.",
        "Bajas en bata. Media luz, madera tibia, aceite entre las manos, el sonido de la cascada que tapa el resto del mundo. Un piso entero firmado por L'Occitane en Provence, solo para quienes viven aquí. El cuerpo entiende antes que la cabeza.") },
    { forma: "cheia", texto: "esq", fotos: ["sala"], k: T("Singular", "Singular", "Singular"), t: T("Dois andares, uma assinatura", "Two floors, one signature", "Dos pisos, una firma"),
      p: T("Embaixo, a intimidade: suíte, closet, um banho sem hora para acabar. Em cima, a sala que se abre para o terraço e para os amigos. O traço é da Cité Arquitetura: cores claras, texturas naturais, a bruma da manhã de Ipanema recriada dentro de casa.",
        "Downstairs, privacy: suite, walk-in closet, a bath with no end time. Upstairs, a living room that opens to the terrace and to friends. Designed by Cité Arquitetura: pale colours, natural textures, Ipanema's morning mist recreated indoors.",
        "Abajo, la intimidad: suite, vestidor, un baño sin hora de terminar. Arriba, la sala que se abre a la terraza y a los amigos. El trazo es de Cité Arquitetura: colores claros, texturas naturales, la bruma de la mañana de Ipanema recreada en casa.") },
    { forma: "duo", fotos: ["terracohidro","banheiro"], k: T("Exclusivo", "Exclusive", "Exclusivo"), t: T("O seu pedaço de céu em Ipanema", "Your own piece of Ipanema sky", "Tu pedazo de cielo en Ipanema"),
      p: T("Terraço descoberto, brisa salgada, uma taça suando sobre a madeira. Lá embaixo a cidade continua. Aqui em cima, a noite é de quem você convidar.",
        "An open terrace, salt breeze, a glass sweating on the wood. Down below the city carries on. Up here, the night belongs to whoever you invite.",
        "Terraza abierta, brisa salada, una copa helada sobre la madera. Abajo la ciudad sigue. Aquí arriba, la noche es de quien tú invites.") }
  ],
  frase: { foto: "noite", t: T("Sinta a brisa do mar no seu terraço.", "Feel the sea breeze on your terrace.", "Siente la brisa del mar en tu terraza.") },
  escassez: {
    t: T("Trinta já foram. Resta uma.", "Thirty are gone. One is left.", "Treinta ya se fueron. Queda una."),
    p: T("O espelho de vendas da SIG mostra 30 das 31 unidades vendidas. A que resta é a 803, uma das duas coberturas duplex do prédio. Quando ela sair, o Riô fecha a porta. Não há segunda chance numa história de um só exemplar.",
      "SIG's sales chart shows 30 of the 31 homes sold. The one left is 803, one of only two duplex penthouses in the building. When it goes, Riô closes its doors. There is no second chance in an edition of one.",
      "El cuadro de ventas de SIG muestra 30 de las 31 unidades vendidas. La que queda es la 803, uno de los dos penthouses dúplex del edificio. Cuando se venda, el Riô cierra la puerta. No hay segunda oportunidad cuando queda un solo ejemplar."),
    itens: [["31", T("portas no Riô", "doors at Riô", "puertas en el Riô")], ["30", T("vendidas", "sold", "vendidas")], ["1", T("livre: a cobertura 803", "available: penthouse 803", "libre: el penthouse 803")]]
  },
  investir:{
    t: T("O que é único não tem concorrente.", "What is unique has no competitor.", "Lo que es único no tiene competidor."),
    p: [
      T("Cobertura duplex com terraço, a uma quadra curta da areia, é peça de coleção: neste prédio só existem duas, e uma já foi.", "A duplex penthouse with a terrace, a short block from the sand, is a collector's piece: this building only has two, and one is gone.", "Un penthouse dúplex con terraza, a una cuadra corta de la arena, es pieza de colección: en este edificio solo hay dos, y una ya se fue."),
      T("Está prevista parceria com empresa de temporada, além de concierge e recepção em dois idiomas. Você viaja, a casa trabalha.", "A partnership with a short-stay company is planned, plus concierge and a two-language front desk. You travel, the home works.", "Está prevista una alianza con una empresa de alquiler temporario, además de concierge y recepción en dos idiomas. Tú viajas, la casa trabaja."),
      T("Prazo curto: 35% até out/2027 e, logo depois, a etapa do financiamento.", "A short wait: 35% by Oct 2027 and then, right after, the mortgage stage.", "Plazo corto: 35% hasta oct/2027 y, enseguida, la etapa de la financiación.")
    ]
  },
  voz: {
    quero: T("Quero a cobertura 803", "I want penthouse 803", "Quiero el penthouse 803"),
    receber: T("Consultar a 803", "Enquire about 803", "Consultar la 803"),
    planta: T("Subir ao terraço", "Go up to the terrace", "Subir a la terraza"),
    gal: T("Cenas de um Rio atemporal", "Scenes from a timeless Rio", "Escenas de un Río atemporal"),
    pl: T("Dois andares para desenhar a sua noite", "Two floors to shape your evening", "Dos pisos para dibujar tu noche"),
    esc: T("A última assinatura", "The last signature", "La última firma"),
    laz: T("Rituais da casa", "House rituals", "Rituales de la casa"),
    outros: T("Se o coração pedir outro cenário", "If your heart asks for another setting", "Si el corazón pide otro escenario"),
    rioT: T("Há cidades bonitas. E há o Rio.", "There are beautiful cities. And there is Rio.", "Hay ciudades bonitas. Y está Río."),
    rioP: T("O Quadrilátero do Charme é onde o visitante mais exigente larga as malas. Ele vem pela praia, fica pelas vitrines e pela mesa, e no ano seguinte pede o mesmo quarteirão.", "The Charm Quadrangle is where the most demanding visitors drop their bags. They come for the beach, stay for the shop windows and the table, and the following year ask for the same block.", "El Cuadrilátero del Encanto es donde el visitante más exigente deja las valijas. Viene por la playa, se queda por las vidrieras y la mesa, y al año siguiente pide la misma manzana."),
    rio: [
      [T("2º", "No. 2", "2º"), T("metro quadrado mais valorizado do Brasil é o de Ipanema (FipeZAP, agosto de 2026)", "most valued square metre in Brazil belongs to Ipanema (FipeZAP, August 2026)", "metro cuadrado más valorizado de Brasil es el de Ipanema (FipeZAP, agosto de 2026)"), "fz"],
      [T("+10,8%", "+10.8%", "+10,8%"), T("de visitantes internacionais no estado em 2026, comparando janeiro a novembro", "more international visitors to the state in 2026, comparing January to November", "de visitantes internacionales en el estado en 2026, comparando enero a noviembre"), "tur"],
      [T("92,71%", "92.71%", "92,71%"), T("dos quartos de hotel do bairro e do Leblon tomados na última virada de ano", "of rooms here and in Leblon taken as 2026 began", "de los cuartos de hotel del barrio y de Leblon tomadas el último fin de año"), "rev"]
    ]
  },
  fim: { t: T("Uma porta. Uma chave. Um nome.", "One door. One key. One name.", "Una puerta. Una llave. Un nombre."), p: T("Fale com o Rafael e confirme hoje se a 803 ainda está livre.", "Talk to Rafael and check today whether 803 is still available.", "Habla con Rafael y confirma hoy si la 803 sigue libre.") },
  legal: T("Memorial de incorporação prenotado em 14/10/2024 sob o nº 692376, 5º Ofício de Registro de Imóveis. As imagens da cobertura mostram as unidades 801 e 802. O spa pode sofrer ajustes conforme os padrões da marca L'Occitane. Kits de piscina, spa e churrasqueira não fazem parte do contrato. Parte dos serviços é cobrada à medida que você usa.",
    "Development filing no. 692376 lodged on 14 Oct 2024, 5th Real Estate Registry. Penthouse images show units 801 and 802. The spa may be adjusted to L'Occitane brand standards. Pool, spa and barbecue kits are not part of the contract. Part of the services is billed as you go.",
    "Memoria de incorporación prenotada el 14/10/2024 con el nº 692376, 5º Registro de Inmuebles. Las imágenes del penthouse muestran las unidades 801 y 802. El spa puede tener ajustes según los estándares de L'Occitane. Los kits de piscina, spa y parrilla no forman parte del contrato. Parte de los servicios se cobra según el consumo."),
  seo: { t: T("Riô Signature Résidence & Spa, Ipanema: última cobertura duplex", "Riô Signature Résidence & Spa, Ipanema: the last duplex penthouse", "Riô Signature Résidence & Spa, Ipanema: último penthouse dúplex") }
},
/* -------------------------------------------------------------------- ARC */
{
  slug: "arc", nome: "ARC", assinatura: "Ipanema", bairro: "Ipanema", status: "lancamento",
  endereco: "Rua Alberto de Campos, 84, Ipanema", mapa: "Rua Alberto de Campos, 84, Ipanema, Rio de Janeiro",
  incorporadora: "SIG", arquitetura: T("Fachada: PBA, Paulo Baruki. Interiores: SER Arquitetura e Melina Romano. Paisagismo: Heloísa Guinle Dantas", "Façade: PBA, Paulo Baruki. Interiors: SER Arquitetura and Melina Romano. Landscaping: Heloísa Guinle Dantas", "Fachada: PBA, Paulo Baruki. Interiores: SER Arquitetura y Melina Romano. Paisajismo: Heloísa Guinle Dantas"),
  entrega: T("Setembro de 2027 (previsão)", "September 2027 (expected)", "Septiembre de 2027 (previsión)"),
  tema: { classe: "arc", escuro: "#12333D", acento: "#F0EBCD", tinta: "#2C4147", realce: "#2B6273", papel: "#FFFFFF", papel2: "#D2E1E1", claro: "#F0EBCD",
    titulo: "Urbanist", corpo: "Urbanist", fontes: "Urbanist:wght@300;400;500;600;700" },
  tabela: T("dezembro de 2026", "December 2026", "diciembre de 2026"),
  precoDe: 2993434, precoTipo: "de", totalUnidades: 32,
  fotos: { capa: "capa", hero: "hero", final: "sol", rio: "coqueiro" },
  tipos: [
    { id: "2q", nome: T("2 quartos", "2 bedrooms", "2 dormitorios"), area: "94 m²", preco: 2993434 },
    { id: "garden", nome: T("Garden de 2 quartos", "2-bedroom garden home", "Garden de 2 dormitorios"), area: "116 m²", preco: 3878718 },
    { id: "cobertura", nome: T("Cobertura duplex", "Duplex penthouse", "Penthouse dúplex"), area: "139 m²", preco: 4785819 }
  ],
  unidades: [["104","garden",115.90,3878718],["204","2q",94.29,2993434],["404","2q",94.29,3212745],["504","2q",94.29,3305752],["803","cobertura",138.93,4785819]],
  fluxo: [
    { pct: 10, nome: T("Sinal", "Down payment", "Seña") }, { pct: 14, nome: T("8 mensais", "8 monthly payments", "8 mensuales") }, { pct: 3, nome: T("Parcela única, jun/2027", "Single payment, Jun 2027", "Cuota única, jun 2027") },
    { pct: 3, nome: T("Parcela única, set/2027", "Single payment, Sep 2027", "Cuota única, sep 2027") }, { pct: 69.5, nome: T("Financiamento, out/2027", "Balance / mortgage, Oct 2027", "Saldo / financiación, oct 2027") }, { pct: 0.5, nome: T("Parcela final, jan/2030", "Final payment, Jan 2030", "Cuota final, ene 2030") }
  ],
  plantas: [
    { src: "p-204", nome: T("2 quartos com closet · final 04", "2 bedrooms with closet · stack 04", "2 dormitorios con vestidor · línea 04") }, { src: "p-204b", nome: T("2 quartos com dependência · final 04", "2 bedrooms with service room · stack 04", "2 dormitorios con dependencia · línea 04") },
    { src: "p-104", nome: T("Garden · 104") }, { src: "p-803i", nome: T("Cobertura 803 · piso inferior", "Penthouse 803 · lower floor", "Penthouse 803 · piso inferior") }, { src: "p-803s", nome: T("Cobertura 803 · piso superior", "Penthouse 803 · upper floor", "Penthouse 803 · piso superior") }
  ],
  numeros: [
    { n: "1930", t: T("a década da casa preservada", "the decade of the preserved house", "la década de la casa preservada") }, { n: "32", t: T("apartamentos, e só", "homes, and no more", "apartamentos, y nada más") },
    { n: "5", t: T("ainda livres", "still available", "todavía libres") }, { n: "2027", t: T("entrega prevista em setembro", "completion expected in September", "entrega prevista en septiembre") }
  ],
  galeria: ["lobby","terraco","hidro","academia","sauna","cozinha","gourmet","reuniao","hall","varanda","living","sala","jardim","garden","cobertura","brinquedoteca","piscina","fachada","fachada2"],
  lazer: [
    T("Terraço com hidromassagem", "Terrace with whirlpool", "Terraza con hidromasaje"), T("Sauna"), T("Academia", "Gym", "Gimnasio"), T("Espaço gourmet", "Gourmet lounge", "Espacio gourmet"), T("Sala de reunião e coworking", "Meeting room and coworking", "Sala de reuniones y coworking"), T("Brinquedoteca", "Playroom", "Sala de juegos infantil"),
    T("Jardim frontal", "Front garden", "Jardín frontal"), T("1 vaga por apartamento da tabela", "1 parking space per listed home", "1 cochera por apartamento de la lista"), T("Recarga para carro elétrico", "EV charging", "Carga para auto eléctrico"), T("Fechadura eletrônica", "Keyless entry", "Cerradura electrónica"), T("Controle de acesso 24 horas", "24-hour access control", "Control de acceso 24 horas"), T("Gerador", "Generator", "Generador")
  ],
  perto: [[T("Lagoa Rodrigo de Freitas", "Rodrigo de Freitas Lagoon", "Laguna Rodrigo de Freitas"), T("ao lado", "next door", "al lado")], [T("Praia de Ipanema", "Ipanema beach", "Playa de Ipanema"), T("a pé", "on foot", "a pie")], [T("Praça Nossa Senhora da Paz e metrô", "Praça Nossa Senhora da Paz and metro", "Praça Nossa Senhora da Paz y metro"), T("a pé", "on foot", "a pie")], [T("Praça General Osório e metrô", "Praça General Osório and metro", "Praça General Osório y metro"), T("a pé", "on foot", "a pie")]],
  shortStay: false,
  claim: T("O tempo passou por aqui. E quis ficar.", "Time passed through here. And chose to stay.", "El tiempo pasó por aquí. Y quiso quedarse."),
  resumo: T("Uma casa dos anos 30 abre o portão. Atrás dela, 32 apartamentos, com o mar e a Lagoa por perto. Em Ipanema, isso não se repete.",
    "A house from the 1930s opens its gate. Behind it, 32 homes between the beach and the lagoon. In Ipanema, this does not happen twice.",
    "Una casa de los años 30 abre el portón. Detrás, 32 apartamentos, con el mar y la Laguna cerca. En Ipanema, esto no se repite."),
  abertura: {
    t: T("Antes de ser prédio, foi casa. E a casa ficou.", "Before the building there was a house. And the house stayed.", "Antes de ser edificio, fue casa. Y la casa se quedó."),
    p: T("Você empurra o portão e o barulho da rua fica para trás. Vem o cheiro de jasmim. As pedras do caminho ainda estão mornas de sol. No fim do jardim, um arco dos anos 30 espera por você, como esperou por gente que dançava bossa nova com a janela aberta.",
      "You push the gate and the noise of the street falls away. Then comes the scent of jasmine. The stones on the path are still warm from the sun. At the end of the garden an arch from the 1930s is waiting for you, as it once waited for people who danced to bossa nova with the windows open.",
      "Empujas el portón y el ruido de la calle queda atrás. Llega el perfume del jazmín. Las piedras del camino siguen tibias de sol. Al final del jardín, un arco de los años 30 te espera, como esperó a quienes bailaban bossa nova con la ventana abierta.")
  },
  capitulos: [
    { forma: "duo", fotos: ["portal","mulher"], k: T("O arco", "The arch", "El arco"), t: T("Uma curva que atravessou noventa anos", "A curve that crossed ninety years", "Una curva que atravesó noventa años"),
      p: T("O portal da casa deu nome ao edifício. É patrimônio preservado: ninguém pode mudar a sua forma nem a sua cor. Tudo em volta vai mudar com o tempo. Esse arco, não. E é por ele que você vai entrar todos os dias.",
        "The doorway of the house gave the building its name. It is protected heritage: no one may change its shape or its colour. Everything around it will change with time. Not this arch. And you will walk through it every single day.",
        "El portal de la casa le dio nombre al edificio. Es patrimonio preservado: nadie puede cambiar su forma ni su color. Todo alrededor cambiará con el tiempo. Ese arco, no. Y por él entrarás todos los días.") },
    { forma: "cheia", texto: "esq", fotos: ["trilha"], k: T("Entre duas águas", "Between two waters", "Entre dos aguas"), t: T("Mar de manhã. Lagoa no fim do dia.", "Sea in the morning. Lagoon at dusk.", "Mar por la mañana. Laguna al caer el día."),
      p: T("Poucos passos para um lado, sal e onda. Poucos passos para o outro, remo e luz dourada. Você corre com o Cristo à vista, volta com a pele quente e a única dúvida da semana é em qual das duas margens vai terminar a tarde.",
        "A few steps one way, salt and waves. A few steps the other, rowing and golden light. You run with Christ in sight, come back with warm skin, and the week's only question is which shore will end your afternoon.",
        "Unos pasos hacia un lado, sal y olas. Unos pasos hacia el otro, remo y luz dorada. Corres con el Cristo a la vista, vuelves con la piel tibia y la única duda de la semana es en cuál de las dos orillas terminará la tarde.") },
    { forma: "lado", fotos: ["terraco","sauna"], k: T("A Casa ARC", "Casa ARC", "La Casa ARC"), t: T("A antiga morada virou o seu refúgio", "The old residence is now your retreat", "La antigua morada es ahora tu refugio"),
      p: T("Sob as telhas de outro século, uma hidro ao ar livre. Atrás das janelas em arco, a mesa longa, a sauna, a academia. Os salões que já receberam famílias inteiras agora recebem só trinta e duas.",
        "Under the roof tiles of another century, an open-air whirlpool. Behind the arched windows, the long table, the sauna, the gym. Rooms that once welcomed whole families now welcome only thirty-two.",
        "Bajo las tejas de otro siglo, un hidromasaje al aire libre. Detrás de las ventanas en arco, la mesa larga, el sauna, el gimnasio. Los salones que recibieron a familias enteras ahora reciben solo a treinta y dos.") },
    { forma: "cheia", texto: "esq", fotos: ["suite"], k: T("O agora", "The present", "El ahora"), t: T("A luz entra. Ninguém precisa levantar.", "The light comes in. No one has to get up.", "La luz entra. Nadie tiene que levantarse."),
      p: T("Madeira, linho, a cortina que respira com a brisa. Nos 2 quartos de 94 m², o closet vira dependência se você quiser. Nos interiores de Melina Romano, nada pede atenção. Tudo pede demora.",
        "Wood, linen, a curtain breathing with the breeze. In the 94 m² two-bedroom homes the closet can become a service room if you prefer. In Melina Romano's interiors nothing asks for attention. Everything asks you to linger.",
        "Madera, lino, la cortina que respira con la brisa. En los 2 dormitorios de 94 m², el vestidor se vuelve dependencia si quieres. En los interiores de Melina Romano nada pide atención. Todo pide demora.") }
  ],
  frase: { foto: "passaros", t: T("Ipanema é um convite para sair. O ARC é um convite para ficar.", "Ipanema invites you out. ARC invites you to stay.", "Ipanema invita a salir. ARC invita a quedarse.") },
  escassez: {
    t: T("De 32, cinco portas ainda abertas.", "Out of 32, five doors still open.", "De 32, cinco puertas todavía abiertas."),
    p: T("Vinte e sete já foram vendidas, segundo a incorporadora. Restam um garden, três apartamentos de 2 quartos e uma cobertura duplex. Casas dos anos 30 preservadas não se constroem de novo: quando a quinta porta fechar, este endereço sai do mercado.",
      "SIG's sales chart shows 27 homes sold. What remains: one garden home, three two-bedroom apartments and one duplex penthouse. Preserved houses from the 1930s cannot be built again: once the fifth door closes, this address leaves the market.",
      "El cuadro de ventas de SIG muestra 27 unidades vendidas. Quedan un garden, tres apartamentos de 2 dormitorios y un penthouse dúplex. Las casas preservadas de los años 30 no se construyen de nuevo: cuando se cierre la quinta puerta, esta dirección sale del mercado."),
    itens: [["32", T("apartamentos atrás do arco", "apartments behind the arch", "apartamentos detrás del arco")], ["27", T("vendidas", "sold", "vendidas")], ["5", T("livres", "available", "libres")]]
  },
  investir:{
    t: T("Patrimônio, no sentido inteiro da palavra.", "Heritage, in every sense of the word.", "Patrimonio, en todo el sentido de la palabra."),
    p: [
      T("Com entrega prevista para setembro de 2027, a primeira virada de ano da casa nova pode ser a de 2027 para 2028.", "With completion planned for September 2027, the first New Year's Eve in your new home could be 2027 into 2028.", "Con entrega prevista para septiembre de 2027, el primer fin de año en la casa nueva puede ser el de 2027 a 2028."),
      T("30% durante a obra. Os 70% finais só chegam depois da conclusão, com financiamento.", "30% during construction. The final 70% only comes after completion, with a mortgage.", "30% durante la obra. El 70% final llega recién después de la conclusión, con financiación."),
      T("Vaga na garagem, praia e Lagoa a pé e duas estações de metrô no bairro: raro de achar, fácil de querer.", "A parking space, beach and Lagoon on foot and two metro stations in the neighbourhood: hard to find, easy to want.", "Cochera, playa y Laguna a pie y dos estaciones de metro en el barrio: difícil de encontrar, fácil de querer.")
    ]
  },
  voz: {
    quero: T("Quero atravessar o arco", "I want to walk through the arch", "Quiero cruzar el arco"),
    receber: T("Ver as cinco que restam", "See the five that remain", "Ver las cinco que quedan"),
    planta: T("Entrar neste apartamento", "Step into this apartment", "Entrar en este apartamento"),
    gal: T("Memórias de uma casa", "Memories of a house", "Memorias de una casa"),
    pl: T("Cômodos para ficar", "Rooms made for staying", "Ambientes para quedarse"),
    esc: T("Trinta e duas famílias", "Thirty-two families", "Treinta y dos familias"),
    laz: T("Dentro da antiga morada", "Inside the old residence", "Dentro de la antigua residencia"),
    outros: T("Outros portões da Zona Sul", "Other gates in the South Zone", "Otros portones de la Zona Sur"),
    rioT: T("A cidade lá fora em festa. Você no jardim.", "The city out there celebrating. You in the garden.", "La ciudad afuera de fiesta. Tú en el jardín."),
    rioP: T("Escolas de samba, quadras de saibro, congressos, regatas na Lagoa: o Rio inventa motivos para receber gente o ano inteiro. No ARC, a festa fica a poucos passos, e o silêncio também.", "Samba schools, clay courts, congresses, regattas on the Lagoon: Rio invents reasons to welcome people all year round. At ARC the party is a few steps away, and so is the silence.", "Escuelas de samba, canchas de polvo de ladrillo, congresos, regatas en la Laguna: Río inventa motivos para recibir gente todo el año. En el ARC, la fiesta queda a pocos pasos, y el silencio también."),
    rio: [
      [T("7, 8 e 9/2", "7, 8 & 9 Feb", "7, 8 y 9/2"), T("de 2027: as noites do Grupo Especial na Sapucaí", "2027: the Grupo Especial parade nights at the Sambadrome", "de 2027: las noches del Grupo Especial en el Sambódromo"), "sap"],
      [T("ATP 500", "ATP 500", "ATP 500"), T("é a categoria do Rio Open, o maior torneio de tênis da América do Sul, de volta em fevereiro de 2027", "is the category of the Rio Open, South America's biggest tennis tournament, back in February 2027", "es la categoría del Rio Open, el mayor torneo de tenis de Sudamérica, de vuelta en febrero de 2027"), "ro"],
      [T("Top 2", "Top 2", "Top 2"), T("entre os bairros mais caros do país para comprar imóvel, pelo levantamento FipeZAP de agosto: Ipanema", "among the most expensive neighbourhoods in Brazil to buy a home, per FipeZAP, August 2026: Ipanema", "entre los barrios más caros del país para comprar vivienda, según el relevamiento FipeZAP de agosto: Ipanema"), "fz"]
    ]
  },
  fim: { t: T("O arco está aberto. Entre.", "The arch is open. Come in.", "El arco está abierto. Entra."), p: T("Conte se você se viu no jardim, na varanda ou na cobertura. O Rafael confirma quais das cinco ainda estão livres.", "Tell us whether you saw yourself in the garden, on the balcony or in the penthouse. Rafael will confirm which of the five are still available.", "Cuéntanos si te viste en el jardín, en el balcón o en el penthouse. Rafael confirma cuáles de las cinco siguen libres.") },
  legal: T("Memorial de incorporação prenotado em 06/02/2025 sob o nº 697003, 5º Ofício de Registro de Imóveis. Projeto legal assinado por DC Arquitetura. A Casa ARC é preservada pelo IRPH: a fachada não pode ser alterada.",
    "Development filing no. 697003 lodged on 6 Feb 2025, 5th Real Estate Registry. Legal project signed by DC Arquitetura. Casa ARC is protected by IRPH: its façade cannot be altered.",
    "Memoria de incorporación prenotada el 06/02/2025 con el nº 697003, 5º Registro de Inmuebles. Proyecto legal firmado por DC Arquitetura. La Casa ARC está preservada por el IRPH: su fachada no puede modificarse."),
  seo: { t: T("ARC Ipanema: 2 quartos, garden e cobertura entre a praia e a Lagoa", "ARC Ipanema: 2-bedroom, garden and penthouse homes by beach and lagoon", "ARC Ipanema: 2 dormitorios, garden y penthouse entre la playa y la Laguna") }
},
/* ------------------------------------------------------------------ AMARÉ */
{
  slug: "amare", nome: "Amaré", assinatura: "Arpoador", bairro: "Arpoador", status: "consulta",
  endereco: "Rua Raul Pompéia, 12, Arpoador (Copacabana)", mapa: "Rua Raul Pompéia, 12, Copacabana, Rio de Janeiro",
  incorporadora: "Progress (Grupo CTV)", arquitetura: T("Fachada: Cité Arquitetura. Interiores: Dudi Duarte", "Façade: Cité Arquitetura. Interiors: Dudi Duarte", "Fachada: Cité Arquitetura. Interiores: Dudi Duarte"),
  entrega: T("A confirmar", "To be confirmed", "A confirmar"),
  tema: { classe: "amare", escuro: "#2D3C69", acento: "#E2C8A9", tinta: "#2D3C69", realce: "#1F5F98", papel: "#FFFFFF", papel2: "#F2EAE0", claro: "#F7F3EE",
    titulo: "Unbounded", corpo: "Red Hat Display", fontes: "Unbounded:wght@200;300;400&family=Red+Hat+Display:wght@400;500;600;700" },
  tabela: T("dezembro de 2026", "December 2026", "diciembre de 2026"),
  precoDe: 1769202, precoTipo: "de", totalUnidades: 22,
  fotos: { capa: "capa", hero: "hero", final: "porsol", rio: "ipanema" },
  tipos: [
    { id: "studio", nome: T("Studio"), area: "30–40 m²", preco: 1769202 },
    { id: "duplex", nome: T("Duplex 2 quartos", "2-bedroom duplex", "Dúplex 2 dormitorios"), area: "74–83 m²", preco: 3166215 }
  ],
  unidades: [["602","duplex",76.68,3166215],["604","studio",40.45,1769202]],
  fluxo: [
    { pct: 15, nome: T("Sinal", "Down payment", "Seña") }, { pct: 7.5, nome: T("Parcela de jan/2027", "January 2027 instalment", "Cuota de ene 2027") },
    { pct: 7.5, nome: T("Parcela única, fev/2027", "Single payment, Feb 2027", "Cuota única, feb 2027") }, { pct: 70, nome: T("Financiamento, mar/2027", "Balance / mortgage, Mar 2027", "Saldo / financiación, mar 2027") }
  ],
  plantas: [
    { src: "p-decorado", nome: T("Studio decorado", "Show studio", "Studio decorado") },
    { src: "p-pav5", nome: T("5º pavimento · 602 e 604", "5th floor · 602 and 604", "5º piso · 602 y 604") },
    { src: "p-rooftop", nome: T("Rooftop e andar superior do 602", "Rooftop and upper level of 602", "Rooftop y nivel superior del 602") }
  ],
  numeros: [
    { n: "3 min", t: T("a pé da Praia do Arpoador", "on foot to Arpoador beach", "a pie de la Playa del Arpoador") }, { n: "8 min", t: T("a pé da Pedra do Arpoador", "on foot to Arpoador rock", "a pie de la Piedra del Arpoador") },
    { n: "22", t: T("unidades no prédio inteiro", "homes in the whole building", "unidades en todo el edificio") }, { n: "2", t: T("ainda na lista", "on the December price list", "todavía en la lista") }
  ],
  galeria: ["piscina","terraco","lounge","hall","cozinha","compacta","quarto","estar","banheiro","academia","coworking","market","lavanderia","fachada","entrada"],
  lazer: [
    T("Piscina no rooftop", "Rooftop pool", "Piscina en el rooftop"), T("Terraço gourmet com churrasqueira", "Gourmet terrace with barbecue", "Terraza gourmet con parrilla"), T("Lounge gourmet", "Gourmet lounge", "Lounge gourmet"), T("Academia", "Gym", "Gimnasio"),
    T("Coworking"), T("Minimarket"), T("Lavanderia", "Laundry", "Lavandería"), T("Self storage"), T("Fechadura eletrônica", "Keyless entry", "Cerradura electrónica"), T("Infraestrutura para portaria remota", "Remote concierge infrastructure", "Infraestructura para portería remota")
  ],
  perto: [
    [T("Praia do Arpoador", "Arpoador beach", "Playa del Arpoador"), T("3 min a pé", "3 min walk", "3 min a pie")], [T("Parque Garota de Ipanema"), T("3 min a pé", "3 min walk", "3 min a pie")], [T("Pedra do Arpoador", "Arpoador rock", "Piedra del Arpoador"), T("8 min a pé", "8 min walk", "8 min a pie")],
    [T("Galeria River"), T("1 min a pé", "1 min walk", "1 min a pie")], [T("Hotel Fasano"), T("12 min a pé", "12 min walk", "12 min a pie")]
  ],
  shortStay: true,
  claim: T("Onde as marés se encontram.", "Where the tides meet.", "Donde las mareas se encuentran."),
  resumo: T("Studios e duplex a três minutos a pé da Praia do Arpoador. Só 22 unidades entre as praias mais desejadas do Rio.",
    "Studios and duplexes a three-minute walk from Arpoador beach. Only 22 homes between Rio's most desired beaches.",
    "Studios y dúplex a tres minutos a pie de la Playa del Arpoador. Solo 22 unidades entre las playas más deseadas de Río."),
  abertura: {
    t: T("A maré aponta o caminho.", "The tide shows the way.", "La marea señala el camino."),
    p: T("Ela sobe devagar, molha os pés, recua, volta. No Arpoador, o corpo aprende esse ritmo rápido. Um mergulho, a pedra ainda morna, alguém que se aproxima para ver o mesmo sol cair. Tem gente que guarda um verão inteiro nesta pedra. Você só precisa de três minutos a pé.",
      "It rises slowly, wets your feet, draws back, returns. At Arpoador the body learns that rhythm quickly. A dive, the rock still warm, someone moving closer to watch the same sun go down. Some people keep an entire summer on this rock. You are only a three-minute walk away.",
      "Sube despacio, moja los pies, retrocede, vuelve. En el Arpoador el cuerpo aprende rápido ese ritmo. Un chapuzón, la piedra todavía tibia, alguien que se acerca para ver caer el mismo sol. Hay quien guarda un verano entero en esta piedra. Tú solo necesitas tres minutos a pie.")
  },
  capitulos: [
    { forma: "duo", fotos: ["mulher","capa"], k: T("Maré alta", "High tide", "Marea alta"), t: T("Azul na água. Azul na fachada.", "Blue in the water. Blue on the façade.", "Azul en el agua. Azul en la fachada."),
      p: T("A Cité Arquitetura desenhou o vai e vem das marés: planos que avançam, varandas com cor no teto, um volume de azuis no térreo. A cada passo na calçada o prédio se revela um pouco mais. Como tudo o que é bom, ele não se mostra de uma vez.",
        "Cité Arquitetura drew the coming and going of the tides: planes that step forward, balconies with coloured ceilings, a volume of blues at street level. With each step along the pavement the building reveals a little more. Like all good things, it does not show itself at once.",
        "Cité Arquitetura dibujó el ir y venir de las mareas: planos que avanzan, balcones con color en el techo, un volumen de azules en la planta baja. A cada paso el edificio se revela un poco más. Como todo lo bueno, no se muestra de una vez.") },
    { forma: "cheia", fotos: ["piscina"], k: T("No alto", "Up high", "En lo alto"), t: T("A noite cai. A água continua acesa.", "Night falls. The water stays lit.", "Cae la noche. El agua sigue encendida."),
      p: T("Pedra clara, jardim, luz baixa. Lá no alto, a piscina segue morna e a conversa fica mais baixa. Com 22 unidades no prédio, o rooftop é um segredo dividido entre poucos.",
        "Pale stone, greenery, low light. Up here the pool stays warm and voices drop. With 22 homes in the building, the rooftop is a secret shared by few.",
        "Piedra clara, jardín, luz baja. En lo alto, la piscina sigue tibia y las voces bajan. Con 22 unidades en el edificio, el rooftop es un secreto compartido entre pocos.") },
    { forma: "lado", fotos: ["lounge","hall"], k: T("A memória", "The memory", "La memoria"), t: T("Aqui já se jogou bridge até tarde", "They once played bridge here until late", "Aquí se jugó al bridge hasta tarde"),
      p: T("Por muitos anos este endereço abrigou um clube de bridge. O lounge traz essa boemia de volta: sofá sinuoso, luminárias baixas, a penumbra certa. As cartas saíram da mesa. O jogo de olhares ficou.",
        "For many years this address was home to a bridge club. The lounge brings that bohemian spirit back: a curving sofa, low pendant lamps, just the right half-light. The cards have left the table. The exchange of glances has stayed.",
        "Durante muchos años esta dirección albergó un club de bridge. El lounge trae de vuelta esa bohemia: sofá sinuoso, lámparas bajas, la penumbra justa. Las cartas dejaron la mesa. El juego de miradas se quedó.") },
    { forma: "lado", fotos: ["quarto","cozinha"], k: T("O refúgio", "The hideaway", "El refugio"), t: T("De dia, sala. À noite, o resto da história.", "By day, a living room. By night, the rest of the story.", "De día, sala. De noche, el resto de la historia."),
      p: T("A cozinha se esconde atrás das portas. A cama se recolhe no armário e volta quando você quiser. No projeto do decorado, cada metro muda de papel conforme a hora. Para morar, para receber ou para deixar a chave com quem veio de longe.",
        "The kitchen hides behind doors. The bed folds into the cupboard and returns whenever you like. In the show-flat design, every metre changes role with the hour. To live in, to host in, or to hand the key to someone who came from far away.",
        "La cocina se esconde detrás de las puertas. La cama se guarda en el armario y vuelve cuando quieras. En el proyecto decorado, cada metro cambia de papel según la hora. Para vivir, para recibir o para dejarle la llave a quien vino de lejos.") }
  ],
  frase: { foto: "silhuetas", t: T("Arpoador, o encontro das marés.", "Arpoador, where the tides meet.", "Arpoador, el encuentro de las mareas.") },
  escassez: {
    t: T("Restam dois nomes na lista.", "Two are left on the list.", "Quedan dos en la lista."),
    p: T("O prédio inteiro tem 22 unidades: 19 studios e 3 duplex. Só duas seguem à venda na tabela, o studio 604 e o duplex 602. É um prédio só, e ele não cresce. Quando essas duas saírem da lista, resta esperar que alguém queira vender. E quem tem o Arpoador na porta raramente quer.",
      "The whole building has 22 homes: 19 studios and 3 duplexes. The December list shows just two, studio 604 and duplex 602. It is a single building, and it does not grow. Once those two leave the list, all that is left is waiting for someone to sell. And people with Arpoador at their door rarely want to.",
      "Todo el edificio tiene 22 unidades: 19 studios y 3 dúplex. Solo dos siguen a la venta en la lista, el studio 604 y el dúplex 602. Es un solo edificio, y no crece. Cuando esas dos salgan de la lista, solo queda esperar a que alguien quiera vender. Y quien tiene el Arpoador en la puerta rara vez quiere."),
    itens: [["22", T("endereços, nem um a mais", "addresses, not one more", "direcciones, ni una más")], ["2", T("ainda na lista", "still on the list", "todavía en la lista")], ["1", T("duplex disponível", "duplex available", "dúplex disponible")]]
  },
  investir:{
    t: T("O endereço que o turista já procura.", "The address tourists already look for.", "La dirección que el turista ya busca."),
    p: [
      T("O book prevê a Lobie na operação: anúncio, check-in, limpeza e prestação de contas pelo aplicativo.", "The brochure names Lobie as operator: listing, check-in, cleaning and reporting through the app.", "El book prevé a Lobie en la operación: anuncio, check-in, limpieza y rendición de cuentas por la aplicación."),
      T("Fogos em dezembro, blocos em fevereiro, shows na areia em maio: o Arpoador está no caminho de todos eles.", "Fireworks in December, street parties in February, concerts on the sand in May: Arpoador is on the way to all of them.", "Fuegos en diciembre, comparsas en febrero, shows en la arena en mayo: el Arpoador está en el camino de todos."),
      T("São 30% até fev/2027 e 70% em mar/2027. O financiamento passa pela análise do banco.", "It is 30% by Feb 2027 and 70% in Mar 2027. Mortgages are subject to bank approval.", "Son 30% hasta feb/2027 y 70% en mar/2027. La financiación pasa por el análisis del banco.")
    ]
  },
  voz: {
    quero: T("Quero entrar nesta maré", "I want to join this tide", "Quiero entrar en esta marea"),
    receber: T("Saber das duas últimas", "Ask about the last two", "Saber de las dos últimas"),
    planta: T("Este é o meu ritmo", "This is my rhythm", "Este es mi ritmo"),
    gal: T("Deixe a maré trazer", "Let the tide bring it in", "Deja que la marea lo traiga"),
    pl: T("Cada metro com dois segredos", "Every metre holds two secrets", "Cada metro con dos secretos"),
    esc: T("Antes que a água recue", "Before the water draws back", "Antes de que el agua retroceda"),
    laz: T("Quando a noite sobe", "When the night rises", "Cuando sube la noche"),
    outros: T("Outras marés, outros bairros", "Other tides, other neighbourhoods", "Otras mareas, otros barrios"),
    rioT: T("No Arpoador, até o sol tem plateia.", "At Arpoador, even the sun has an audience.", "En el Arpoador, hasta el sol tiene público."),
    rioP: T("Tem quem viaje pelo festival, pelo bloco, pelo show na praia. No último dia, quase todos acabam na mesma pedra, vendo a luz cair. A sua porta fica a três minutos dessa cena.", "Some travel for the festival, the street party, the concert on the beach. On the last day almost everyone ends up on the same rock, watching the light fall. Your door is three minutes from that scene.", "Hay quien viaja por el festival, por la comparsa, por el show en la playa. El último día casi todos terminan en la misma piedra, mirando caer la luz. Tu puerta queda a tres minutos de esa escena."),
    rio: [
      [T("89", "89", "89"), T("nacionalidades no Rock in Rio 2026, segundo a organização", "nationalities at Rock in Rio 2026, according to the organisers", "nacionalidades en Rock in Rio 2026, según la organización"), "rir"],
      [T("99,02%", "99.02%", "99,02%"), T("da rede hoteleira carioca cheia no Carnaval de 2026", "of Rio's hotels full at Carnival 2026", "de los hoteles de Río ocupados en el Carnaval 2026"), "car"],
      [T("2,18 mi", "2.18M", "2,18 M"), T("de chegadas internacionais ao estado em onze meses de 2026", "international arrivals in the state in eleven months of 2026", "de llegadas internacionales al estado en once meses de 2026"), "tur"]
    ]
  },
  fim: { t: T("A maré volta. A unidade, não.", "The tide returns. The home does not.", "La marea vuelve. La unidad, no."), p: T("Um studio, o 604. Um duplex, o 602. Escolha a sua maré e pergunte ao Rafael se ela ainda está livre.", "One studio, 604. One duplex, 602. Choose your tide and ask Rafael whether it is still free.", "Un studio, el 604. Un dúplex, el 602. Elige tu marea y pregúntale a Rafael si sigue libre.") },
  legal: T("Memorial de incorporação prenotado no 5º Ofício de Registro de Imóveis. Projeto aprovado na Prefeitura sob o nº EIS-PRO-2023/11953. Financiamento sujeito à análise do banco.",
    "Development filing lodged at the 5th Real Estate Registry. Project approved by the City under no. EIS-PRO-2023/11953. Mortgage subject to bank approval.",
    "Memoria de incorporación prenotada en el 5º Registro de Inmuebles. Proyecto aprobado por la Municipalidad con el nº EIS-PRO-2023/11953. Financiación sujeta a aprobación del banco."),
  seo: { t: T("Amaré Arpoador: studios e duplex a 3 minutos a pé da praia", "Amaré Arpoador: studios and duplexes 3 minutes' walk from the beach", "Amaré Arpoador: studios y dúplex a 3 minutos a pie de la playa") }
},
/* -------------------------------------------------------------------- ARTI */
{
  slug: "arti", nome: "ARTi", assinatura: "Leblon", bairro: "Leblon", status: "obras",
  endereco: "Rua General Artigas, 119, Leblon", mapa: "Rua General Artigas, 119, Leblon, Rio de Janeiro",
  incorporadora: "SIG, RJDI e Amplitude", arquitetura: T("Arquitetura e interiores: Miguel Pinto Guimarães", "Architecture and interiors: Miguel Pinto Guimarães", "Arquitectura e interiores: Miguel Pinto Guimarães"),
  entrega: T("Outubro de 2028", "October 2028", "Octubre de 2028"),
  tema: { classe: "arti", escuro: "#41696E", acento: "#E9C9A2", tinta: "#2E3B3C", realce: "#8A5E34", papel: "#F5F0F0", papel2: "#EBE1D8", claro: "#FFFFFF",
    titulo: "Michroma", corpo: "Nunito Sans", fontes: "Michroma&family=Nunito+Sans:wght@300;400;600;700" },
  tabela: T("dezembro de 2026", "December 2026", "diciembre de 2026"),
  precoDe: 2210816, precoTipo: "de", totalUnidades: 52,
  fotos: { capa: "capa", hero: "hero", final: "rooftop", rio: "aerea" },
  tipos: [
    { id: "studio", nome: T("Studio Design"), area: "36–65 m²", preco: 2210816 },
    { id: "1q", nome: T("1 quarto", "1 bedroom", "1 dormitorio"), area: "36 m²", preco: 2614540 },
    { id: "cobertura", nome: T("Cobertura Linear", "Linear penthouse", "Penthouse Lineal"), area: "53–72 m²", preco: 3561572 }
  ],
  unidades: [["101","studio",52.27,2997863],["102","studio",50.88,2932365],["201","studio",52.27,3150333],["202","studio",50.88,3081614],["203","studio",42.99,2616687],["205","studio",36.13,2210816],["206","studio",47.62,2468512],["302","studio",50.88,3132079],["401","studio",52.27,3253411],["402","studio",50.88,3182545],["501","studio",52.27,3303877],["502","studio",50.88,3233010],["702","studio",50.88,3350047],["802","studio",47.22,3394070],["804","cobertura",53.32,3561572],["902","studio",65.01,3987844],["1003","1q",36.59,2614540],["1102","studio",49.81,3687199],["1103","1q",null,2796001]],
  fluxo: [
    { pct: 12, nome: T("Sinal", "Down payment", "Seña") }, { pct: 15, nome: T("21 mensais", "21 monthly payments", "21 mensuales") }, { pct: 5, nome: T("3 semestrais", "3 half-yearly payments", "3 semestrales") }, { pct: 3, nome: T("Parcela única", "Single payment", "Cuota única") },
    { pct: 64, nome: T("Financiamento, nov/2028", "Balance / mortgage, Nov 2028", "Saldo / financiación, nov 2028") }, { pct: 1, nome: T("Parcela final", "Final payment", "Cuota final") }
  ],
  plantas: [
    { src: "p-studio-101b", nome: T("Studio Design · 101") }, { src: "p-cob-704", nome: T("Cobertura Linear · 704", "Linear penthouse · 704", "Penthouse Lineal · 704") },
    { src: "p-cob-804", nome: T("Cobertura Linear · 804", "Linear penthouse · 804", "Penthouse Lineal · 804") }, { src: "p-brise-1003", nome: T("Apartamento Brise · 1003", "Brise apartment · 1003", "Apartamento Brise · 1003") }, { src: "p-up-1002", nome: T("Up Studio · 1002") }
  ],
  numeros: [
    { n: "150 m", t: T("da orla do Leblon", "to the Leblon seafront", "de la costa de Leblon") }, { n: "52", t: T("apartamentos no prédio", "apartments in the building", "apartamentos en el edificio") },
    { n: "9.300", t: T("azulejos pintados à mão", "hand-painted tiles", "azulejos pintados a mano") }, { n: "2028", t: T("entrega prevista em outubro", "completion expected in October", "entrega prevista en octubre") }
  ],
  galeria: ["lobby","hidro","saunas","massagem","academia","rooftop","lounge","bar","studio","quarto","sala","cozinha","up","brises","fachada","esquina"],
  lazer: [
    T("Piscina no rooftop", "Rooftop pool", "Piscina en el rooftop"), T("Lounge bar"), T("Solarium"), T("Hidro", "Whirlpool", "Hidromasaje"), T("Sauna seca e a vapor", "Dry sauna and steam room", "Sauna seca y de vapor"), T("Ducha de conforto", "Comfort shower", "Ducha de confort"), T("Sala de massagem", "Massage room", "Sala de masajes"),
    T("Academia", "Gym", "Gimnasio"), T("Recepção bilíngue", "Bilingual reception", "Recepción bilingüe"), T("Concierge"), T("Lavanderia", "Laundry", "Lavandería"), T("Kit praia", "Beach kit", "Kit de playa"), T("Bicicletário", "Bike room", "Bicicletero"), T("Carregador para carro elétrico", "EV charger", "Cargador para auto eléctrico")
  ],
  perto: [[T("Orla do Leblon", "Leblon seafront", "Costa de Leblon"), "150 m"], [T("Av. General San Martin"), T("na esquina", "on the corner", "en la esquina")], [T("Restaurantes e galerias do Leblon", "Leblon restaurants and galleries", "Restaurantes y galerías de Leblon"), T("a pé", "on foot", "a pie")]],
  shortStay: true,
  claim: T("Onde o exclusivo não é adjetivo. É regra.", "Where exclusive is not an adjective. It is the rule.", "Donde lo exclusivo no es adjetivo. Es regla."),
  resumo: T("Arquitetura de Miguel Pinto Guimarães, arte pintada à mão na fachada e a orla do Leblon a 150 metros.",
    "Architecture by Miguel Pinto Guimarães, hand-painted art on the façade and the Leblon seafront 150 metres away.",
    "Arquitectura de Miguel Pinto Guimarães, arte pintada a mano en la fachada y la costa de Leblon a 150 metros."),
  abertura: {
    t: T("O Leblon é mais que um bairro. É um estado de espírito.", "Leblon is more than a neighbourhood. It is a state of mind.", "Leblon es más que un barrio. Es un estado de ánimo."),
    p: T("Você reconhece pela luz. Ela atravessa as árvores da General Artigas, desenha sombra na calçada e pousa no ombro de quem volta da praia. Há quem passe a vida querendo morar numa obra de arte. Existem 52 lugares onde isso é literal.",
      "You know it by the light. It slips through the trees of General Artigas, draws shadows on the pavement and rests on the shoulder of whoever is walking back from the beach. Some spend a lifetime wanting to live inside a work of art. There are 52 places where that is literal.",
      "Lo reconoces por la luz. Atraviesa los árboles de General Artigas, dibuja sombras en la vereda y se posa en el hombro de quien vuelve de la playa. Hay quien pasa la vida queriendo vivir en una obra de arte. Existen 52 lugares donde eso es literal.")
  },
  capitulos: [
    { forma: "lado", fotos: ["brises","esquina"], k: T("A obra", "The work", "La obra"), t: T("A escultura do tempo", "The sculpture of time", "La escultura del tiempo"),
      p: T("Brises de madeira que abrem e fecham com o sol. Um painel de 9.300 azulejos, pintados à mão por Lenzi Junior. Miguel Pinto Guimarães desenhou uma fachada que muda de humor ao longo do dia, como quem vive dentro dela.",
        "Timber screens that open and close with the sun. A panel of 9,300 tiles, hand-painted by Lenzi Junior. Miguel Pinto Guimarães designed a façade whose mood shifts through the day, like the people who live inside it.",
        "Parasoles de madera que se abren y cierran con el sol. Un panel de 9.300 azulejos, pintados a mano por Lenzi Junior. Miguel Pinto Guimarães diseñó una fachada que cambia de humor a lo largo del día, como quien vive en ella.") },
    { forma: "cheia", fotos: ["onda"], k: T("O sol", "The sun", "El sol"), t: T("O sol como essência", "The sun as essence", "El sol como esencia"),
      p: T("Cento e cinquenta metros. É menos do que a distância entre a vontade e o mergulho. A espuma toca o pé, a areia ainda guarda o calor do dia e você entende por que ninguém quer ir embora do Rio.",
        "One hundred and fifty metres. Less than the distance between wanting and diving in. Foam touches your feet, the sand still holds the heat of the day, and you understand why no one wants to leave Rio.",
        "Ciento cincuenta metros. Menos que la distancia entre las ganas y la zambullida. La espuma toca el pie, la arena aún guarda el calor del día y entiendes por qué nadie quiere irse de Río.") },
    { forma: "duo", fotos: ["lobby","saunas"], k: T("A pele", "The skin", "La piel"), t: T("A verdadeira exclusividade é autoral", "True exclusivity carries a signature", "La verdadera exclusividad es de autor"),
      p: T("No lobby, um painel do Coletivo MUDA. No wellness, pedra, vapor e penumbra. Cada superfície pede para ser tocada. Nada aqui parece ter saído de catálogo, e quem entra percebe antes de saber explicar.",
        "In the lobby, a panel by Coletivo MUDA. In the wellness area, stone, steam and half-light. Every surface asks to be touched. Nothing here feels off the shelf, and guests sense it before they can explain it.",
        "En el lobby, un panel del Coletivo MUDA. En el wellness, piedra, vapor y penumbra. Cada superficie pide ser tocada. Nada aquí parece salido de un catálogo, y quien entra lo percibe antes de poder explicarlo.") },
    { forma: "cheia", fotos: ["piscina"], k: T("O alto", "The height", "Lo alto"), t: T("O mar de cenário. A vida de protagonista.", "The sea as the set. Life in the leading role.", "El mar de escenario. La vida de protagonista."),
      p: T("Do rooftop, o verde das copas encosta no azul do Atlântico. A água até os ombros, o sol nas costas, o mundo lá embaixo. Alguns lugares a gente visita. Este a gente deseja.",
        "From the rooftop, green treetops meet the blue Atlantic. Water at your chest, sun on your back, the world down below. Some places you visit. This one you desire.",
        "Desde el rooftop, el verde de las copas toca el azul del Atlántico. El agua hasta los hombros, el sol en la espalda, el mundo allá abajo. Algunos lugares se visitan. Este se desea.") },
    { forma: "lado", fotos: ["up","varanda"], k: T("O íntimo", "The intimate", "Lo íntimo"), t: T("Acordar devagar é uma forma de riqueza", "Waking slowly is a form of wealth", "Despertar despacio es una forma de riqueza"),
      p: T("A luz passa pelas ripas e se deita na cama antes de você levantar. Studios Design, apartamentos de um quarto, Up Studios e Coberturas Lineares, de 36 a 72 m². Poucos metros, todos com intenção.",
        "Light slips through the slats and lies on the bed before you rise. Design Studios, one-bedroom apartments, Up Studios and Linear Penthouses, from 36 to 72 m². Few metres, all of them deliberate.",
        "La luz pasa entre las lamas y se acuesta en la cama antes de que te levantes. Studios Design, apartamentos de un dormitorio, Up Studios y Penthouses Lineales, de 36 a 72 m². Pocos metros, todos con intención.") }
  ],
  frase: { foto: "chapeu", t: T("A arte que se habita não se repete.", "Art you can live in is never repeated.", "El arte que se habita no se repite.") },
  escassez: {
    t: T("Obra de arte não tem segunda tiragem.", "A work of art has no second edition.", "Una obra de arte no tiene segunda edición."),
    p: T("São 52 apartamentos na esquina da General Artigas com a San Martin. Dezenove aparecem na lista mais recente. Entre eles, uma única cobertura. Quem coleciona arte sabe: a peça certa não espera a segunda visita.",
      "There are 52 apartments on the corner of General Artigas and San Martin. The December list shows 19. Among them, a single penthouse. Art collectors know it: the right piece does not wait for a second visit.",
      "Son 52 apartamentos en la esquina de General Artigas y San Martin. La lista de diciembre trae 19. Entre ellos, un único penthouse. Quien colecciona arte lo sabe: la pieza justa no espera una segunda visita."),
    itens: [["52", T("apartamentos nesta obra", "apartments in this work", "apartamentos en esta obra")], ["19", T("com preço publicado", "with a published price", "con precio publicado")], ["1", T("cobertura na tabela", "penthouse on the list", "penthouse en la lista")]]
  },
  investir:{
    t: T("Um ativo que as pessoas querem fotografar, habitar e disputar", "An asset people want to photograph, live in and compete for", "Un activo que la gente quiere fotografiar, habitar y disputar"),
    p: [
      T("Quem não quer lidar com hóspedes conta com a parceria prevista com uma gestora de estadias.", "If you would rather not deal with guests, a partnership with a stay manager is planned.", "Quien no quiere lidiar con huéspedes cuenta con la alianza prevista con una gestora de estadías."),
      T("Conclusão marcada para outubro de 2028, a tempo do Réveillon e do Carnaval seguintes.", "Completion set for October 2028, in time for the New Year's Eve and Carnival that follow.", "Conclusión prevista para octubre de 2028, a tiempo para el Año Nuevo y el Carnaval siguientes."),
      T("35% ao longo da construção. O saldo vence em nov/2028, um mês depois da data prevista para as chaves.", "35% over the construction period. The rest falls in Nov 2028, a month after the planned handover.", "35% a lo largo de la construcción. El saldo vence en nov/2028, un mes después de la fecha prevista para las llaves.")
    ]
  },
  voz: {
    quero: T("Quero assinar esta obra", "I want to sign this work", "Quiero firmar esta obra"),
    receber: T("Receber o catálogo de valores", "Get the price catalogue", "Recibir el catálogo de valores"),
    planta: T("Habitar esta tela", "Live inside this canvas", "Habitar este lienzo"),
    gal: T("Exposição permanente", "Permanent exhibition", "Exposición permanente"),
    pl: T("Traços de uma vida autoral", "Lines of an original life", "Trazos de una vida de autor"),
    esc: T("Série limitada", "Limited edition", "Serie limitada"),
    laz: T("O ateliê do corpo", "A studio for the body", "El taller del cuerpo"),
    outros: T("Outras obras em cartaz", "Other works on show", "Otras obras en cartel"),
    rioT: T("O Rio é a galeria. O Leblon, a sala principal.", "Rio is the gallery. Leblon is the main room.", "Río es la galería. Leblon, la sala principal."),
    rioP: T("Festivais, exposições, partidas de tênis, noites de samba. O visitante que consome cultura também escolhe onde dorme com os olhos. E uma fachada pintada à mão não passa despercebida.", "Festivals, exhibitions, tennis matches, samba nights. Visitors who love culture also choose where they sleep with their eyes. And a hand-painted façade does not go unnoticed.", "Festivales, exposiciones, partidos de tenis, noches de samba. El visitante que consume cultura también elige con los ojos dónde duerme. Y una fachada pintada a mano no pasa inadvertida."),
    rio: [
      [T("R$ 28.751", "R$ 28,751", "R$ 28.751"), T("foi quanto valeu, em média, cada m² anunciado no Leblon em agosto de 2026", "was the average asking price per m² in Leblon in August 2026", "fue el valor medio de cada m² anunciado en Leblon en agosto de 2026"), "fz"],
      [T("49%", "49%", "49%"), T("do público do Rock in Rio 2026 veio de fora do estado, informa o festival", "of the Rock in Rio 2026 audience came from outside the state, says the festival", "del público de Rock in Rio 2026 vino de fuera del estado, informa el festival"), "rir"],
      [T("9 dias", "9 days", "9 días"), T("de tênis no Rio Open, de 13 a 21 de fevereiro de 2027", "of world-class tennis at the Rio Open, 13 to 21 February 2027", "de tenis en el Rio Open, del 13 al 21 de febrero de 2027"), "ro"]
    ]
  },
  fim: { t: T("Assine embaixo da sua obra.", "Sign your name under the work.", "Firma debajo de tu obra."), p: T("Peça a tabela e veja com o Rafael quais das unidades combinam com você.", "Ask for the price list and see with Rafael which units suit you.", "Pide la lista de precios y mira con Rafael qué unidades van contigo.") },
  legal: T("Memorial de incorporação de 20/03/2026, nº 596456, 2º Ofício de Registro de Imóveis. Serviços sob demanda têm custo próprio.",
    "Development filing of 20 Mar 2026, no. 596456, 2nd Real Estate Registry. On-demand services have their own cost.", "Memoria de incorporación del 20/03/2026, nº 596456, 2º Registro de Inmuebles. Los servicios a pedido tienen costo propio."),
  seo: { t: T("ARTi Leblon: studios e coberturas a 150 m da orla", "ARTi Leblon: studios and penthouses 150 m from the seafront", "ARTi Leblon: studios y penthouses a 150 m de la costa") }
},
/* --------------------------------------------------------------------- IPA */
{
  slug: "ipa", nome: "IPA", assinatura: "Studios Design", bairro: "Ipanema", status: "pronto",
  endereco: "Rua Prudente de Morais, 1.117, Ipanema", mapa: "Rua Prudente de Morais, 1117, Ipanema, Rio de Janeiro",
  incorporadora: "SIG", arquitetura: T("Arquitetura: Cité · Interiores: Studio Ro+Ca · Paisagismo: Embyá", "Architecture: Cité · Interiors: Studio Ro+Ca · Landscaping: Embyá", "Arquitectura: Cité · Interiores: Studio Ro+Ca · Paisajismo: Embyá"),
  entrega: T("Pronto, habite-se de nov/2025", "Ready, occupancy permit Nov 2025", "Terminado, habilitado en nov 2025"),
  tema: { classe: "ipa", escuro: "#16404F", acento: "#DAD5CE", tinta: "#14272E", realce: "#17485A", papel: "#CDC8C3", papel2: "#BFB9B0", claro: "#D9D5D0",
    titulo: "Jost", corpo: "Jost", fontes: "Jost:wght@200;300;400;500;600" },
  tabela: T("dezembro de 2026", "December 2026", "diciembre de 2026"),
  precoDe: 3179412, precoTipo: "de", totalUnidades: 190,
  fotos: { capa: "piscina", hero: "hero", final: "terraco", rio: "vista" },
  tipos: [ { id: "studio", nome: T("Studio"), area: "81–85 m²", preco: 3179412 }, { id: "garden", nome: T("Garden"), area: "49–111 m²", preco: null } ],
  unidades: [["201","studio",85.24,3535947],["410","studio",84.16,3259614],["509","studio",81.49,3179412],["710","studio",84.16,4302249],["802","studio",82.23,3689098]],
  fluxo: [ { pct: 25, nome: T("Sinal", "Down payment", "Seña") }, { pct: 74.5, nome: T("Financiamento, jan/2027", "Balance / mortgage, Jan 2027", "Saldo / financiación, ene 2027") }, { pct: 0.5, nome: T("Parcela final", "Final payment", "Cuota final") } ],
  plantas: [ { src: "p-01-10", nome: T("Studio · finais 01 e 10", "Studio · stacks 01 and 10", "Studio · líneas 01 y 10") }, { src: "p-02-09", nome: T("Studio · finais 02 e 09", "Studio · stacks 02 and 09", "Studio · líneas 02 y 09") } ],
  numeros: [
    { n: "360º", t: T("mar, lagoa e montanha", "sea, lagoon and mountains", "mar, laguna y montaña") }, { n: "5", t: T("unidades ainda livres", "units still available", "unidades todavía libres") },
    { n: "85 m²", t: T("os maiores studios da tabela", "the largest studios on the list", "los studios más grandes de la lista") }, { n: "0", t: T("meses de espera de obra", "months waiting for construction", "meses de espera de obra") }
  ],
  galeria: ["piscina","terraco","bar","hidro","academia","living","sala","doisirmaos","studio","garden","convivio","gourmet","lobby","lounge","pranchas","acesso"],
  lazer: [
    T("Piscina de borda infinita", "Infinity pool", "Piscina infinita"), T("Wet deck"), T("Bar lounge"), T("Saunas"), T("Hidro", "Whirlpool", "Hidromasaje"), T("Sala de massagem", "Massage room", "Sala de masajes"), T("Academia panorâmica", "Panoramic gym", "Gimnasio panorámico"),
    T("Coworking"), T("Lounges"), T("Smart Food"), T("Lavanderia", "Laundry", "Lavandería"), T("Sala de delivery", "Delivery room", "Sala de delivery"), T("Espaço para pranchas", "Surfboard storage", "Espacio para tablas"), T("Bicicletário", "Bike room", "Bicicletero"), T("Tomadas para carro elétrico", "EV sockets", "Tomas para auto eléctrico")
  ],
  perto: [[T("Mar de Ipanema", "Ipanema beach", "Mar de Ipanema"), T("a pé", "on foot", "a pie")], [T("Lagoa Rodrigo de Freitas", "Rodrigo de Freitas Lagoon", "Laguna Rodrigo de Freitas"), T("a pé", "on foot", "a pie")], [T("Praça Nossa Senhora da Paz"), T("a pé", "on foot", "a pie")]],
  shortStay: false,
  claim: T("Mar ou lagoa? Na dúvida, fique com os dois.", "Sea or lagoon? When in doubt, take both.", "¿Mar o laguna? En la duda, quédate con los dos."),
  resumo: T("Studios de mais de 80 m² em Ipanema, prontos. Um jeito 360º de viver, com a chave na mão agora.",
    "Studios of more than 80 m² in Ipanema, ready. A 360º way of living, with the key in your hand now.",
    "Studios de más de 80 m² en Ipanema, terminados. Una forma 360º de vivir, con la llave en la mano ahora."),
  abertura: {
    t: T("Luxo é poder bater palmas para o nascer e o pôr do sol.", "Luxury is applauding both the sunrise and the sunset.", "Lujo es poder aplaudir el amanecer y el atardecer."),
    p: T("Em Ipanema existe um ritual: quando o sol encosta na montanha, a praia aplaude. Do alto do IPA, você gira o corpo e o espetáculo continua. Aqui o mar, ali a lagoa, o Cristo e o Dois Irmãos no meio. A água da piscina bate na altura do peito. Não falta mais nada.",
      "Ipanema has a ritual: when the sun touches the mountain, the beach applauds. From the top of IPA you simply turn around and the show goes on. Sea here, lagoon there, Christ and Dois Irmãos in between. The water rests at chest height. Nothing is missing.",
      "En Ipanema hay un ritual: cuando el sol toca la montaña, la playa aplaude. Desde lo alto del IPA, giras el cuerpo y el espectáculo continúa. El mar de un lado, la laguna del otro, el Cristo y el Dois Irmãos en el medio. El agua de la piscina llega a la altura del pecho. No falta nada.")
  },
  capitulos: [
    { forma: "duo", fotos: ["ondas","mergulho"], k: T("0º · O mar", "0º · The sea", "0º · El mar"), t: T("Acorde com a vista que o mundo inteiro sonha ter", "Wake up to the view the whole world dreams of", "Despierta con la vista que el mundo entero sueña tener"),
      p: T("O corpo flutua, o som some. Só a respiração e a linha do horizonte. Depois você atravessa a rua com a pele salgada, sobe e percebe que as férias dos outros são a sua terça-feira.",
        "The body floats, the sound disappears. Only your breath and the line of the horizon. Then you cross the street with salty skin, go up, and realise other people's holiday is your Tuesday.",
        "El cuerpo flota, el sonido desaparece. Solo la respiración y la línea del horizonte. Después cruzas la calle con la piel salada, subes y notas que las vacaciones de otros son tu martes.") },
    { forma: "cheia", fotos: ["piscina"], k: T("90º · A montanha", "90º · The mountain", "90º · La montaña"), t: T("A água termina onde o Dois Irmãos começa", "The water ends where Dois Irmãos begins", "El agua termina donde empieza el Dois Irmãos"),
      p: T("Rooftop com borda infinita, wet deck, saunas, hidro e bar. O lugar para chegar às quatro da tarde e só perceber a hora quando as luzes da lagoa se acendem.",
        "A rooftop with an infinity edge, wet deck, saunas, whirlpool and bar. Somewhere to arrive at four in the afternoon and only notice the hour when the lagoon lights up.",
        "Rooftop con borde infinito, wet deck, saunas, hidromasaje y bar. El lugar para llegar a las cuatro de la tarde y notar la hora recién cuando se encienden las luces de la laguna.") },
    { forma: "lado", fotos: ["doisirmaos","sala"], k: T("180º · A casa", "180º · The home", "180º · La casa"), t: T("Studio no nome. Amplo no gesto.", "Studio in name. Generous in gesture.", "Studio en el nombre. Amplio en el gesto."),
      p: T("Mais de 80 m² com varanda larga e sala que recebe. Interiores do Studio Ro+Ca, jardins de Embyá, azulejos da coleção de Oskar Metsavaht. O vento circula, a conversa se alonga e o jantar vira noite.",
        "More than 80 m² with a wide balcony and a living room made for company. Interiors by Studio Ro+Ca, gardens by Embyá, tiles from Oskar Metsavaht's collection. The breeze moves through, the conversation stretches and dinner turns into night.",
        "Más de 80 m² con balcón amplio y una sala que recibe. Interiores de Studio Ro+Ca, jardines de Embyá, azulejos de la colección de Oskar Metsavaht. La brisa circula, la charla se alarga y la cena se vuelve noche.") },
    { forma: "cheia", fotos: ["noite"], k: T("270º · A lagoa", "270º · The lagoon", "270º · La laguna"), t: T("E quando escurece, o Rio se acende", "And when it gets dark, Rio lights up", "Y cuando oscurece, Río se enciende"),
      p: T("O Cristo iluminado, a lagoa como um espelho negro, uma taça que ainda está gelada. Há vistas que se fotografam. Esta se guarda para mostrar a uma pessoa só.",
        "Christ in lights, the lagoon like a black mirror, a glass still cold. Some views are for photographs. This one you keep to show to just one person.",
        "El Cristo iluminado, la laguna como un espejo negro, una copa todavía helada. Hay vistas para fotografiar. Esta se guarda para mostrársela a una sola persona.") }
  ],
  frase: { foto: "origem", t: T("Bem-vindo a um jeito 360º de viver.", "Welcome to a 360º way of living.", "Bienvenido a una forma 360º de vivir.") },
  escassez: {
    t: T("Cinco unidades separam o IPA do esgotado.", "Five homes stand between IPA and sold out.", "Cinco unidades separan al IPA del agotado."),
    p: T("O IPA já está de pé. O elevador funciona, a piscina está cheia, a vista é esta mesma. Das 190 unidades do prédio, só 5 continuam livres no espelho de vendas. Quem espera a próxima fase espera em vão: não haverá próxima fase.",
      "IPA is already standing. The lift works, the pool is full, the view is exactly this one. Of the building's 190 units, only 5 are still available on the sales chart. There is no point waiting for the next phase: there will not be one.",
      "El IPA ya está en pie. El ascensor funciona, la piscina está llena, la vista es esta misma. De las 190 unidades del edificio, solo 5 siguen libres en el cuadro de ventas. No tiene sentido esperar la próxima etapa: no habrá próxima etapa."),
    itens: [["190", T("unidades no prédio", "units in the building", "unidades en el edificio")], ["5", T("livres", "available", "libres")], ["1", T("prédio, sem próxima fase", "building, no next phase", "edificio, sin próxima etapa")]]
  },
  investir:{
    t: T("Pronto para morar. Pronto para render.", "Ready to live in. Ready to earn.", "Listo para vivir. Listo para rendir."),
    p: [
      T("Nada de esperar obra: assinou, recebeu a chave, o imóvel já pode ser usado ou alugado.", "No waiting for construction: sign, get the key, and the home can be used or let.", "Nada de esperar la obra: firmas, recibes la llave y el inmueble ya se puede usar o alquilar."),
      T("Studios acima de 80 m² acomodam casais, famílias pequenas e estadias longas, um espaço difícil de achar em Ipanema.", "Studios above 80 m² suit couples, small families and long stays, a size that is hard to find in Ipanema.", "Studios de más de 80 m² reciben parejas, familias pequeñas y estadías largas, un espacio difícil de encontrar en Ipanema."),
      T("25% de sinal agora e a maior parte em jan/2027, com financiamento.", "25% down now and most of the rest in Jan 2027, with a mortgage.", "25% de seña ahora y la mayor parte en ene/2027, con financiación.")
    ]
  },
  voz: {
    quero: T("Quero girar 360º aqui", "I want my 360º here", "Quiero girar 360º aquí"),
    receber: T("Ver as unidades prontas", "See the finished homes", "Ver las unidades terminadas"),
    planta: T("Visitar uma assim", "Visit one like this", "Visitar una así"),
    gal: T("Dê a volta completa", "Go all the way round", "Da la vuelta completa"),
    pl: T("Oitenta metros de liberdade", "Eighty metres of freedom", "Ochenta metros de libertad"),
    esc: T("Reta final", "Final stretch", "Recta final"),
    laz: T("Quatro da tarde, lá em cima", "Four in the afternoon, up there", "Cuatro de la tarde, allá arriba"),
    outros: T("Vire o rosto para outras vistas", "Turn your head to other views", "Gira la cabeza hacia otras vistas"),
    rioT: T("As grandes datas de 2027 já estão marcadas. A sua porta também.", "The big dates of 2027 are set. So is your front door.", "Las grandes fechas de 2027 ya están marcadas. Tu puerta también."),
    rioP: T("Com o prédio pronto, o calendário vira convite: Carnaval em fevereiro, congresso de tecnologia em junho, a Copa Feminina logo em seguida. Cada data é um motivo para usar, emprestar ou alugar.", "With the building finished, the calendar becomes an invitation: Carnival in February, a tech congress in June, the Women's World Cup right after. Each date is a reason to use it, lend it or let it.", "Con el edificio terminado, el calendario se vuelve invitación: Carnaval en febrero, congreso de tecnología en junio, el Mundial Femenino enseguida. Cada fecha es un motivo para usar, prestar o alquilar."),
    rio: [
      [T("25/7", "25 Jul", "25/7"), T("de 2027: final da Copa do Mundo Feminina no Maracanã", "2027: Women's World Cup final at the Maracanã", "de 2027: final del Mundial Femenino en el Maracaná"), "copa"],
      [T("40.287", "40,287", "40.287"), T("pessoas na última Web Summit Rio, a maior já feita; ela volta em junho de 2027", "people at the latest Web Summit Rio, the biggest so far; it returns in June 2027", "personas en la última Web Summit Rio, la mayor hasta hoy; vuelve en junio de 2027"), "ws"],
      [T("99,75%", "99.75%", "99,75%"), T("dos quartos de hotel desta parte da orla ocupados no Carnaval passado", "of hotel rooms on this stretch of shore filled last Carnival", "de los cuartos de hotel de esta parte de la costa ocupadas el Carnaval pasado"), "car"]
    ]
  },
  fim: { t: T("A chave já existe. Falta a sua mão.", "The key already exists. It is only missing your hand.", "La llave ya existe. Falta tu mano."), p: T("Marque um fim de tarde, suba ao rooftop e decida com o vento no rosto. O Rafael abre a porta.", "Pick a late afternoon, go up to the rooftop and decide with the wind on your face. Rafael opens the door.", "Elige un atardecer, sube al rooftop y decide con el viento en la cara. Rafael abre la puerta.") },
  legal: T("Memorial de incorporação nº 652496, de 11/4/2022, 5º Ofício de Registro de Imóveis.", "Development filing no. 652496 of 11 Apr 2022, 5th Real Estate Registry.", "Memoria de incorporación nº 652496, del 11/4/2022, 5º Registro de Inmuebles."),
  seo: { t: T("IPA Studios Design, Ipanema: studios prontos com rooftop 360º", "IPA Studios Design, Ipanema: ready studios with a 360º rooftop", "IPA Studios Design, Ipanema: studios terminados con rooftop 360º") }
},
/* --------------------------------------------------------------- OBA URCA */
{
  slug: "oba", nome: "OBA", assinatura: "Urca", bairro: "Urca", status: "pronto",
  endereco: "Rua Odílio Bacelar, 16, Urca", mapa: "Rua Odílio Bacelar, 16, Urca, Rio de Janeiro",
  incorporadora: "SIG", arquitetura: T("Arquitetura: Cité Arquitetura. Paisagismo: Embyá", "Architecture: Cité Arquitetura. Landscaping: Embyá", "Arquitectura: Cité Arquitetura. Paisajismo: Embyá"),
  entrega: T("Pronto (habite-se em março de 2026)", "Ready (occupancy permit March 2026)", "Terminado (habilitación en marzo de 2026)"),
  tema: { classe: "oba", escuro: "#051E1E", acento: "#D9B58B", tinta: "#14302B", realce: "#7D5830", papel: "#EBE6E6", papel2: "#DDCFC4", claro: "#F0F0EB",
    titulo: "Josefin Sans", corpo: "Open Sans", fontes: "Josefin+Sans:wght@300;400;600&family=Open+Sans:wght@400;500;600;700" },
  tabela: T("dezembro de 2026", "December 2026", "diciembre de 2026"),
  precoDe: 1601635, precoTipo: "de", totalUnidades: 32,
  fotos: { capa: "capa", hero: "hero", final: "mureta", rio: "enseada" },
  tipos: [
    { id: "garden", nome: T("Studio garden", "Garden studio", "Studio garden"), area: "71 m²", preco: 1601635 },
    { id: "studio", nome: T("Studio com varanda", "Studio with veranda", "Studio con galería"), area: "75–76 m²", preco: 2002338 }
  ],
  unidades: [["101","studio",76.42,2002338],["102","garden",71.47,1601635],["201","studio",75.07,2047123]],
  fluxo: [ { pct: 30, nome: T("Sinal", "Down payment", "Seña") }, { pct: 69.5, nome: T("Financiamento, jan/2027", "Balance / mortgage, Jan 2027", "Saldo / financiación, ene 2027") }, { pct: 0.5, nome: T("Parcela final, jan/2030", "Final payment, Jan 2030", "Cuota final, ene 2030") } ],
  plantas: [ { src: "p-102", nome: T("Studio garden · 102", "Garden studio · 102", "Studio garden · 102") }, { src: "p-101", nome: T("Studio com varanda · 101", "Studio with veranda · 101", "Studio con galería · 101") }, { src: "p-201", nome: T("Studio com varanda · 201", "Studio with veranda · 201", "Studio con galería · 201") } ],
  numeros: [
    { n: "3", t: T("studios ainda livres", "studios still available", "studios todavía libres") }, { n: "12", t: T("apartamentos na casa art déco", "homes in the art deco house", "apartamentos en la casa art déco") },
    { n: "76 m²", t: T("no maior deles", "in the largest of them", "en el más grande") }, { n: "Zero", t: T("obra pela frente: o habite-se saiu em março de 2026", "construction ahead: occupancy permit issued in March 2026", "obra por delante: el permiso de habitación salió en marzo de 2026") }
  ],
  galeria: ["studio101","studio201","studio102","spa","academia","gourmet","reuniao","lobby","hall","edificio","noite","bondinho2","barcos"],
  lazer: [
    T("Spa com hidromassagem", "Spa with whirlpool", "Spa con hidromasaje"), T("Sauna a vapor", "Steam room", "Sauna de vapor"), T("Academia", "Gym", "Gimnasio"), T("Espaço gourmet com varanda", "Gourmet lounge with veranda", "Espacio gourmet con galería"), T("Sala de reunião", "Meeting room", "Sala de reuniones"),
    T("Jardim contemplativo", "Contemplative garden", "Jardín contemplativo"), T("Lavanderia", "Laundry", "Lavandería"), T("Central de delivery", "Delivery room", "Central de delivery"), T("Bicicletário com recarga", "Bike room with charging", "Bicicletero con carga"), T("Fechadura eletrônica", "Keyless entry", "Cerradura electrónica"), T("Gerador de emergência", "Emergency generator", "Generador de emergencia")
  ],
  perto: [[T("Mureta da Urca", "Urca sea wall", "Mureta da Urca"), T("no bairro", "in the neighbourhood", "en el barrio")], [T("Praia Vermelha", "Praia Vermelha beach", "Praia Vermelha"), T("no bairro", "in the neighbourhood", "en el barrio")], [T("Bondinho do Pão de Açúcar", "Sugarloaf cable car", "Teleférico del Pan de Azúcar"), T("no bairro", "in the neighbourhood", "en el barrio")], [T("Pista Cláudio Coutinho", "Cláudio Coutinho trail", "Sendero Cláudio Coutinho"), T("no bairro", "in the neighbourhood", "en el barrio")]],
  shortStay: false,
  claim: T("Seja vizinho do pôr do sol mais encantador do Rio.", "Be neighbours with Rio's most enchanting sunset.", "Sé vecino del atardecer más encantador de Río."),
  resumo: T("Uma casa art déco aos pés do Pão de Açúcar, restaurada e pronta. Três studios ainda esperam por dono.",
    "An art deco house at the foot of Sugarloaf, restored and ready. Three studios await their owners.",
    "Una casa art déco a los pies del Pan de Azúcar, restaurada y terminada. Tres studios esperan a sus dueños."),
  abertura: {
    t: T("A Urca é o Rio quando ninguém está olhando.", "Urca is Rio when no one is watching.", "Urca es Río cuando nadie está mirando."),
    p: T("Existe um Rio que fala baixo. Barcos balançando, casas claras sob a pedra, um copo gelado apoiado na mureta enquanto o céu passa do ouro ao vinho. Todo carioca sabe chegar. Quase nenhum consegue ficar. O bairro é pequeno, cercado de mar e de montanha, e guarda os seus endereços como quem guarda um segredo.",
      "There is a Rio that speaks softly. Boats swaying, pale houses beneath the rock, a cold glass resting on the sea wall while the sky turns from gold to wine. Every local knows how to get here. Almost none manage to stay. The neighbourhood is small, hemmed in by sea and mountain, and keeps its addresses the way one keeps a secret.",
      "Existe un Río que habla bajito. Barcos que se mecen, casas claras bajo la roca, una copa helada apoyada en la mureta mientras el cielo pasa del oro al vino. Todo carioca sabe llegar. Casi ninguno logra quedarse. El barrio es pequeño, rodeado de mar y montaña, y guarda sus direcciones como quien guarda un secreto.")
  },
  capitulos: [
    { forma: "duo", fotos: ["bondinho","poente"], k: T("A Urca", "Urca", "Urca"), t: T("O charme de ontem, com a luz de hoje", "Yesterday's charm in today's light", "El encanto de ayer con la luz de hoy"),
      p: T("O bondinho sobe devagar, como subia nas fotos dos seus avós. Gente de todo canto reserva uma tarde da viagem para ver o Pão de Açúcar. Você vai vê-lo de chinelo, a caminho do pão.",
        "The cable car climbs slowly, just as it did in your grandparents' photographs. People from everywhere set aside one afternoon of their trip for Sugarloaf. You will see it in flip-flops, on your way to buy bread.",
        "El teleférico sube despacio, como subía en las fotos de tus abuelos. Gente de todas partes reserva una tarde del viaje para ver el Pan de Azúcar. Tú lo verás en ojotas, camino a la panadería.") },
    { forma: "cheia", texto: "esq", fotos: ["edificio"], k: T("A casa", "The house", "La casa"), t: T("O art déco e o contemporâneo em uma nota só", "Art deco and contemporary in a single note", "El art déco y lo contemporáneo en una sola nota"),
      p: T("De um lado, a casa preservada, com os detalhes originais restaurados. Do outro, um edifício novo que aprendeu com ela. Os vitrais da escada viraram azulejo, os gradis antigos inspiraram os novos. O projeto é da Cité Arquitetura, os jardins são da Embyá.",
        "On one side, the preserved house with its original details restored. On the other, a new building that learned from it. The stained glass of the staircase became tile; the old ironwork inspired the new. Architecture by Cité Arquitetura, gardens by Embyá.",
        "De un lado, la casa preservada, con sus detalles originales restaurados. Del otro, un edificio nuevo que aprendió de ella. Los vitrales de la escalera se volvieron azulejo, las rejas antiguas inspiraron las nuevas. El proyecto es de Cité Arquitetura, los jardines son de Embyá.") },
    { forma: "lado", fotos: ["studio101","grade"], k: T("O interior", "Inside", "El interior"), t: T("Piso de desenho antigo, manhã inteira pela frente", "Old patterned floors, a whole morning ahead", "Piso de dibujo antiguo, toda la mañana por delante"),
      p: T("Studios de 71 a 76 m², com varanda ou jardim próprio. O café passa, a porta fica aberta, o vento traz cheiro de mato e de mar. Tem tamanho de casa e a leveza de quem mora só com o que ama.",
        "Studios from 71 to 76 m², with a veranda or a private garden. Coffee brews, the door stays open, the breeze carries forest and sea. The size of a house, with the lightness of living only with what you love.",
        "Studios de 71 a 76 m², con galería o jardín propio. El café se hace, la puerta queda abierta, la brisa trae olor a selva y a mar. Tiene tamaño de casa y la liviandad de vivir solo con lo que amas.") },
    { forma: "cheia", texto: "esq", fotos: ["spa"], k: T("O ritual", "The ritual", "El ritual"), t: T("Uma pausa que começa na pele", "A pause that begins on the skin", "Una pausa que empieza en la piel"),
      p: T("Hidro, vapor, a pele ainda úmida sobre a madeira. Os azulejos foram desenhados só para o OBA, a partir dos vitrais da casa. Lá fora, as árvores da Odílio Bacelar fazem sombra, e a tarde se deixa ficar.",
        "Whirlpool, steam, skin still damp against the wood. The tiles were drawn exclusively for OBA, from the stained glass of the house. Outside, the trees of Odílio Bacelar cast their shade, and the afternoon lingers.",
        "Hidromasaje, vapor, la piel todavía húmeda sobre la madera. Los azulejos fueron diseñados solo para OBA, a partir de los vitrales de la casa. Afuera, los árboles de Odílio Bacelar dan sombra, y la tarde se queda.") }
  ],
  frase: { foto: "barcos", t: T("O melhor lugar para viver é o seu.", "The best place to live is your own.", "El mejor lugar para vivir es el tuyo.") },
  escassez: {
    t: T("Três studios na casa antiga. E nenhum a mais.", "Three studios in the old house. And not one more.", "Tres studios en la casa antigua. Y ninguno más."),
    p: T("O prédio novo está todo vendido. Restam três studios, e os três ficam dentro da casa art déco: 101, 102 e 201. O imóvel é preservado por decreto. Não existe outra igual para esperar.",
      "The new building is completely sold. Three studios remain, all inside the art deco house: 101, 102 and 201. Protection by decree covers the property. There is no other like it to wait for.",
      "El edificio nuevo está todo vendido. Quedan tres studios, y los tres están dentro de la casa art déco: 101, 102 y 201. El inmueble está preservado por decreto. No hay otra igual que esperar."),
    itens: [["32", T("unidades no conjunto", "homes in the project", "unidades en el conjunto")], ["29", T("vendidas", "sold", "vendidas")], ["3", T("livres, na casa art déco", "available, in the art deco house", "libres, en la casa art déco")]]
  },
  investir:{
    t: T("Raro para morar. Raro para ter.", "Rare to live in. Rare to own.", "Raro para vivir. Raro para tener."),
    p: [
      T("Obra concluída: more, alugue ou simplesmente guarde. A decisão pode ser tomada olhando pela janela.", "Construction finished: live in it, let it or simply keep it. You can decide while looking out of the window.", "Obra terminada: vive, alquila o simplemente guarda. La decisión se puede tomar mirando por la ventana."),
      T("Casa protegida por decreto ao lado de uma das atrações mais visitadas do Rio: o que atrai o turista também preserva o endereço.", "A house protected by decree beside one of Rio's most visited attractions: what draws tourists also preserves the address.", "Casa protegida por decreto junto a una de las atracciones más visitadas de Río: lo que atrae al turista también preserva la dirección."),
      T("Entrada de 30%. Quase todo o restante fica para jan/2027 e aceita financiamento.", "30% down. Almost all the rest falls in Jan 2027 and can be mortgaged.", "Entrada del 30%. Casi todo el resto queda para ene/2027 y admite financiación.")
    ]
  },
  voz: {
    quero: T("Quero ser vizinho do pôr do sol", "I want the sunset next door", "Quiero ser vecino del atardecer"),
    receber: T("Conhecer os três studios", "Meet the three studios", "Conocer los tres studios"),
    planta: T("Sentar nesta varanda", "Sit on this balcony", "Sentarme en este balcón"),
    gal: T("Álbum da Urca", "Urca album", "Álbum de Urca"),
    pl: T("Um lugar para cada manhã", "A place for every morning", "Un lugar para cada mañana"),
    esc: T("Guardados a sete chaves", "Kept under lock and key", "Guardados bajo siete llaves"),
    laz: T("Pausas da casa", "Pauses at home", "Pausas de la casa"),
    outros: T("Atravesse a enseada", "Cross the bay", "Cruza la ensenada"),
    rioT: T("O mundo faz fila. Você faz café.", "The world queues up. You make coffee.", "El mundo hace fila. Tú haces café."),
    rioP: T("Todos os dias, o bondinho leva gente dos quatro cantos do planeta até o alto da pedra. Eles tiram a foto e vão embora. Você mora no caminho, no bairro que ficou de fora da correria.", "Every day the cable car carries people from all corners of the planet to the top of the rock. They take the picture and leave. You live along the way, in the neighbourhood the rush forgot.", "Todos los días, el teleférico lleva gente de los cuatro rincones del planeta a lo alto de la roca. Sacan la foto y se van. Tú vives en el camino, en el barrio que quedó fuera del apuro."),
    rio: [
      [T("54 mi", "54M", "54 M"), T("de pessoas já subiram o Pão de Açúcar de bondinho desde 1912", "people have ridden the Sugarloaf cable car since 1912", "de personas ya subieron al Pan de Azúcar en teleférico desde 1912"), "bon"],
      [T("99,02%", "99.02%", "99,02%"), T("foi a média de lotação dos hotéis da cidade no Carnaval de 2026", "was how full the city's hotels were, on average, last Carnival", "fue la ocupación media de los hoteles de la ciudad en el Carnaval 2026"), "car"],
      [T("24/6", "24 Jun", "24/6"), T("de 2027: a Copa Feminina abre no Maracanã, com o Brasil em campo", "2027: the Women's World Cup opens at the Maracanã, with Brazil on the pitch", "de 2027: el Mundial Femenino abre en el Maracaná, con Brasil en la cancha"), "copa"]
    ]
  },
  fim: { t: T("O sol já vai se pôr. Venha ver de casa.", "The sun is about to set. Watch it from home.", "El sol ya va a ponerse. Míralo desde casa."), p: T("Peça ao Rafael uma visita sem compromisso: 101, 102 e 201, um por um, no seu tempo.", "Ask Rafael for a visit with no strings attached: 101, 102 and 201, one by one, at your own pace.", "Pídele a Rafael una visita sin compromiso: 101, 102 y 201, uno por uno, a tu ritmo.") },
  legal: T("Memorial de incorporação prenotado em 30/10/2023 sob o nº 371374, 3º Ofício de Registro de Imóveis. As três unidades da tabela não têm vaga de garagem. Conjunto preservado pelo Decreto 7451/88: a aparência externa é protegida.",
    "Development filing no. 371374 lodged on 30 Oct 2023, 3rd Real Estate Registry. The three listed homes have no parking space. Protected by Decree 7451/88: the façade cannot be altered.",
    "Memoria de incorporación prenotada el 30/10/2023 con el nº 371374, 3º Registro de Inmuebles. Las tres unidades de la lista no tienen cochera. Conjunto preservado por el Decreto 7451/88: la fachada no puede modificarse."),
  seo: { t: T("OBA Urca: studios prontos em casa art déco aos pés do Pão de Açúcar", "OBA Urca: ready studios in an art deco house below Sugarloaf", "OBA Urca: studios terminados en casa art déco junto al Pan de Azúcar") }
},
/* --------------------------------------------------------------------- CÉU */
{
  slug: "ceu", nome: "Céu", assinatura: "Laranjeiras", bairro: "Laranjeiras", status: "lancamento",
  endereco: "Rua Moura Brasil, 44, Laranjeiras", mapa: "Rua Moura Brasil, 44, Laranjeiras, Rio de Janeiro",
  incorporadora: "Progress (Grupo CTV)", arquitetura: T("Arquitetura e interiores: Feu Arquitetura", "Architecture and interiors: Feu Arquitetura", "Arquitectura e interiores: Feu Arquitetura"),
  entrega: T("Dezembro de 2028 (previsão)", "December 2028 (expected)", "Diciembre de 2028 (previsión)"),
  tema: { classe: "ceu", escuro: "#5F3219", acento: "#F6B26B", tinta: "#4A2413", realce: "#98400F", papel: "#F6DFB4", papel2: "#F5EBDA", claro: "#FBF5EB",
    titulo: "Italiana", corpo: "Montserrat Alternates", fontes: "Italiana&family=Montserrat+Alternates:wght@400;500;600;700" },
  tabela: T("dezembro de 2026", "December 2026", "diciembre de 2026"),
  precoDe: 600797, precoTipo: "de", totalUnidades: 96,
  fotos: { capa: "capa", hero: "hero", final: "baia", rio: "horizonte" },
  tipos: [
    { id: "studio", nome: T("Studio"), area: "30–35 m²", preco: 600797 },
    { id: "1q", nome: T("1 quarto", "1 bedroom", "1 dormitorio"), area: "39–45 m²", preco: 696082 },
    { id: "2q", nome: T("2 quartos", "2 bedrooms", "2 dormitorios"), area: "62 m²", preco: 1085350.31 },
    { id: "3q", nome: T("3 quartos", "3 bedrooms", "3 dormitorios"), area: "74 m²", preco: 1407209 }
  ],
  unidades: [["104","studio",31.08,600797],["110","1q",44.75,788358],["202","2q",61.58,1085350.31],["208","studio",35.46,698088],["209","3q",74.26,1407209],["210","1q",44.75,834496],["308","studio",35.46,734196],["309","3q",74.26,1452344],["402","2q",61.58,1141563.45],["408","studio",35.46,740214],["410","1q",44.75,879631],["502","2q",61.58,1182537],["505","studio",34.87,753738.45],["506","studio",30.35,677927.7],["508","studio",35.46,762781.5],["509","3q",74.26,1541611],["510","1q",44.75,901697],["602","2q",61.58,1217240.8],["604","studio",31.08,696082],["605","studio",34.87,771307],["606","studio",30.35,692070],["607","studio",30.63,692070],["608","studio",35.46,785349],["609","3q",74.26,1586746],["610","1q",44.75,924766],["702","2q",61.58,1255756],["704","studio",31.08,712130],["705","studio",34.87,796382],["706","studio",30.35,707115],["708","studio",35.46,809421],["709","3q",74.26,1633887],["710","1q",44.75,946832],["711","1q",38.81,696082],["801","2q",62.14,1316939],["803","studio",30.8,730184],["804","studio",31.08,734196],["805","studio",34.87,820454],["806","studio",30.35,729181],["807","studio",30.63,729181],["808","studio",35.46,832490],["810","1q",44.75,968898],["902","2q",61.58,1349410.12],["903","studio",30.8,751247],["904","studio",31.08,751247],["905","studio",34.87,844526],["906","studio",30.35,754256],["907","studio",30.63,754256],["908","studio",35.46,859571],["910","1q",44.75,1001997],["911","1q",38.81,751247]],
  fluxo: [
    { pct: 12, nome: T("Sinal", "Down payment", "Seña") }, { pct: 5, nome: T("22 mensais", "22 monthly payments", "22 mensuales") },
    { pct: 8, nome: T("3 semestrais (jun/27, dez/27 e jun/28)", "3 half-yearly payments (Jun 27, Dec 27, Jun 28)", "3 semestrales (jun 27, dic 27 y jun 28)") },
    { pct: 5, nome: T("Parcela única, nov/2028", "Single payment, Nov 2028", "Cuota única, nov 2028") }, { pct: 70, nome: T("Saldo / financiamento, dez/2028", "Balance / mortgage, Dec 2028", "Saldo / financiación, dic 2028") }
  ],
  plantas: [
    { src: "p-04", nome: T("Studio · final 04", "Studio · stack 04", "Studio · línea 04") }, { src: "p-06", nome: T("Studio · final 06", "Studio · stack 06", "Studio · línea 06") }, { src: "p-08", nome: T("Studio · final 08", "Studio · stack 08", "Studio · línea 08") },
    { src: "p-11", nome: T("1 quarto · final 11", "1 bedroom · stack 11", "1 dormitorio · línea 11") }, { src: "p-10", nome: T("1 quarto com varanda · final 10", "1 bedroom with balcony · stack 10", "1 dormitorio con balcón · línea 10") },
    { src: "p-01", nome: T("2 quartos · final 01", "2 bedrooms · stack 01", "2 dormitorios · línea 01") }, { src: "p-02", nome: T("2 quartos · final 02", "2 bedrooms · stack 02", "2 dormitorios · línea 02") }, { src: "p-09", nome: T("3 quartos · final 09", "3 bedrooms · stack 09", "3 dormitorios · línea 09") }
  ],
  numeros: [
    { n: "96", t: T("unidades, de studio a 3 quartos", "homes, from studios to 3 bedrooms", "unidades, de studio a 3 dormitorios") }, { n: "30%", t: T("do valor até novembro de 2028", "of the price by November 2028", "del valor hasta noviembre de 2028") },
    { n: "400 m", t: T("do Palácio Guanabara", "to Guanabara Palace", "del Palacio Guanabara") }, { n: "850 m", t: T("da Praça São Salvador", "to Praça São Salvador", "de la Praça São Salvador") }
  ],
  galeria: ["piscina","deck","bar","lounge","lobby","academia","spa","festas","podcast","market","lavanderia","brinquedoteca","sala","quarto","varanda","infantil","torre","noite"],
  lazer: [
    T("Piscina no rooftop com deck molhado", "Rooftop pool with wet deck", "Piscina en el rooftop con deck húmedo"), T("Bar da piscina", "Pool bar", "Bar de la piscina"), T("Lounge externo", "Outdoor lounge", "Lounge exterior"), T("Espaço gourmet", "Gourmet lounge", "Espacio gourmet"),
    T("Spa com sauna", "Spa with sauna", "Spa con sauna"), T("Academia", "Gym", "Gimnasio"), T("Studio de podcast", "Podcast studio", "Estudio de podcast"), T("Brinquedoteca", "Playroom", "Sala de juegos infantil"), T("Minimarket"), T("Lavanderia", "Laundry", "Lavandería"),
    T("Bicicletário com tomadas", "Bike room with sockets", "Bicicletero con tomas"), T("Fechadura eletrônica", "Keyless entry", "Cerradura electrónica")
  ],
  perto: [
    [T("Palácio Guanabara", "Guanabara Palace", "Palacio Guanabara"), T("400 m, 6 min a pé", "400 m, 6 min walk", "400 m, 6 min a pie")], [T("Mercado São José"), T("600 m, 8 min a pé", "600 m, 8 min walk", "600 m, 8 min a pie")], [T("Praça São Salvador"), T("850 m, 12 min a pé", "850 m, 12 min walk", "850 m, 12 min a pie")],
    [T("Parque Guinle"), T("850 m, 4 min de bicicleta", "850 m, 4 min by bike", "850 m, 4 min en bicicleta")], [T("Metrô Flamengo", "Flamengo metro", "Metro Flamengo"), "1,4 km"], [T("Aeroporto Santos Dumont", "Santos Dumont airport", "Aeropuerto Santos Dumont"), T("15 min de carro", "15 min by car", "15 min en auto")]
  ],
  shortStay: true,
  claim: T("De braços abertos para o Rio.", "Open arms to Rio.", "De brazos abiertos a Río."),
  resumo: T("Studios, 1, 2 e 3 quartos em Laranjeiras, com piscina no rooftop de frente para o Corcovado. O cartão-postal agora tem endereço.",
    "Studios and 1, 2 and 3-bedroom homes in Laranjeiras, with a rooftop pool facing Corcovado. The postcard now has an address.",
    "Studios y 1, 2 y 3 dormitorios en Laranjeiras, con piscina en el rooftop frente al Corcovado. La postal ahora tiene dirección."),
  abertura: {
    t: T("Você já o conhece. Só não sabia que dava para morar nele.", "You already know it. You just never knew you could live in it.", "Ya lo conoces. Solo no sabías que se podía vivir en él."),
    p: T("O céu está em muitos lugares, mas é no Rio que ele se exibe. Às seis da tarde ele fica laranja, depois cobre, depois da cor da pele de quem passou o dia na praia. Você olha para cima, o Cristo abre os braços, e alguém ao seu lado esquece o que ia dizer.",
      "The sky is in many places, but it is in Rio that it shows off. At six in the evening it turns orange, then copper, then the colour of skin after a day at the beach. You look up, Christ opens his arms, and someone beside you forgets what they were about to say.",
      "El cielo está en muchos lugares, pero es en Río donde se luce. A las seis de la tarde se vuelve naranja, después cobre, después del color de la piel de quien pasó el día en la playa. Miras hacia arriba, el Cristo abre los brazos y alguien a tu lado olvida lo que iba a decir.")
  },
  capitulos: [
    { forma: "duo", fotos: ["guinle","feira"], k: T("Laranjeiras", "Laranjeiras", "Laranjeiras"), t: T("O Rio que todo mundo ama acontece aqui", "The Rio everyone loves happens here", "El Río que todos aman sucede aquí"),
      p: T("Sombra de mangueira, chorinho na praça, pão saindo do forno. Laranjeiras tem a sofisticação de quem não faz esforço. O Parque Guinle fica a 850 metros, a feira da General Glicério é programa de sábado e o Maracanã, a Lapa e a praia estão sempre logo ali.",
        "The shade of mango trees, live choro in the square, bread fresh from the oven. Laranjeiras has the sophistication of those who never try too hard. Parque Guinle is 850 metres away, the General Glicério street market is a ritual, and Maracanã, Lapa and the beach are never far.",
        "Sombra de mangos, chorinho en la plaza, pan recién salido del horno. Laranjeiras tiene la sofisticación de quien no se esfuerza. El Parque Guinle está a 850 metros, la feria de General Glicério es un ritual, y el Maracaná, Lapa y la playa están siempre cerca.") },
    { forma: "cheia", fotos: ["mulher"], texto: "esq", k: T("Lá em cima", "Up there", "Allá arriba"), t: T("De braços abertos para o prazer", "Open arms to pleasure", "De brazos abiertos al placer"),
      p: T("A água escorre, o sol seca devagar. Piscina, deck molhado, bar, spa com sauna. Quem sobe para cinco minutos costuma perder a hora.",
        "Water runs off, the sun dries you slowly. Pool, wet deck, bar, spa with sauna. Those who come up for five minutes tend to lose track of time.",
        "El agua resbala, el sol seca despacio. Piscina, deck húmedo, bar, spa con sauna. Quien sube por cinco minutos suele perder la hora.") },
    { forma: "lado", fotos: ["lobby","podcast"], k: T("A chegada", "The arrival", "La llegada"), t: T("A essência do que é chegar em casa", "The essence of coming home", "La esencia de llegar a casa"),
      p: T("Uma árvore sob um círculo de luz, madeira curva, silêncio. A Feu Arquitetura renovou sem perder a essência e deixou espaço até para a sua voz: há um studio de podcast no prédio. Aqui, até as ideias encontram morada.",
        "A tree beneath a circle of light, curved timber, silence. Feu Arquitetura renewed the building without losing its essence and made room even for your voice, with a podcast studio. Here, even ideas find a home.",
        "Un árbol bajo un círculo de luz, madera curva, silencio. Feu Arquitetura renovó sin perder la esencia y dejó lugar hasta para tu voz, con un estudio de podcast. Aquí, hasta las ideas encuentran hogar.") },
    { forma: "cheia", fotos: ["capa"], k: T("Seis da tarde", "Six in the evening", "Seis de la tarde"), t: T("O Corcovado mergulha com você", "Corcovado takes the plunge with you", "El Corcovado se zambulle contigo"),
      p: T("O céu pega fogo, a montanha escurece, a piscina devolve tudo em dobro. Uma cena assim faz alguém atravessar um oceano. Você só atravessa o corredor e aperta o último andar.",
        "The sky catches fire, the mountain darkens, the pool gives it all back twice. It is the kind of scene people cross an ocean for. You simply cross the hallway and press the top floor.",
        "El cielo se enciende, la montaña se oscurece, la piscina lo devuelve todo por duplicado. Es la clase de escena por la que alguien cruza un océano. Tú solo cruzas el pasillo y marcas el último piso.") },
    { forma: "lado", fotos: ["quarto","varanda"], k: T("O apartamento", "The home", "El apartamento"), t: T("Acorde com o cartão-postal na janela", "Wake with the postcard in your window", "Despierta con la postal en la ventana"),
      p: T("Studios a partir de 30 m², 1 quarto, 2 e 3 quartos com varanda. No decorado, a montanha entra pela janela do quarto antes do café. A vista varia conforme a coluna e o andar: peça ao Rafael para mostrar qual delas olha para o Cristo.",
        "Studios from 30 m², one-bedrooms, and two and three-bedroom homes with balconies. In the show flat, the mountain enters the bedroom window before coffee. Views vary by stack and floor: ask Rafael which ones look towards Christ.",
        "Studios desde 30 m², 1 dormitorio, y 2 y 3 dormitorios con balcón. En el decorado, la montaña entra por la ventana antes del café. La vista varía según la línea y el piso: pídele a Rafael que te muestre cuáles miran al Cristo.") }
  ],
  frase: { foto: "bairro", t: T("Privilégio é fazer parte de um cartão-postal.", "Privilege is being part of a postcard.", "Privilegio es formar parte de una postal.") },
  escassez: {
    t: T("Todo mundo vê o céu. Poucos têm a chave.", "Everyone sees the sky. Few have the key.", "Todos ven el cielo. Pocos tienen la llave."),
    p: T("São 96 unidades. Na tabela de dezembro constam 50. Para quem quer espaço, a porta é estreita: só 5 de 3 quartos e 7 de 2 quartos na lista. E o prédio não repete andar, coluna nem vista. A que você escolher é uma só.",
      "There are 96 homes. The December list shows 50. If you want space, the door is narrow: only 5 three-bedroom and 7 two-bedroom homes are listed. No two combine the same floor, stack and view. The one you choose is the only one.",
      "Son 96 unidades. En la lista de diciembre figuran 50. Para quien busca espacio, la puerta es angosta: solo 5 de 3 dormitorios y 7 de 2 dormitorios. Y ninguna repite piso, línea y vista. La que elijas es única."),
    itens: [["96", T("unidades, cada uma com sua vista", "homes, each with its own view", "unidades, cada una con su vista")], ["50", T("abertas na lista de dezembro", "open in December", "abiertas en diciembre")], ["5", T("de 3 quartos na lista", "three-bedroom homes listed", "de 3 dormitorios en la lista")]]
  },
  investir:{
    t: T("A entrada mais leve da nossa seleção.", "The lightest entry in our selection.", "La entrada más liviana de nuestra selección."),
    p: [
      T("Studios a partir de R$ 600.797, o menor valor entre os empreendimentos deste portal com preço divulgado.", "Studios from R$ 600,797, the lowest price among the projects on this portal with published prices.", "Studios desde R$ 600.797, el valor más bajo entre los proyectos de este portal con precio publicado."),
      T("Perto do Cristo, no caminho do Maracanã, longe do preço da orla: um ponto de partida para quem quer investir no turismo do Rio.", "Close to Christ the Redeemer, on the way to the Maracanã, far from beachfront prices: a starting point for investing in Rio's tourism.", "Cerca del Cristo, camino al Maracaná, lejos del precio de la costa: un punto de partida para invertir en el turismo de Río."),
      T("Entrada suave: 30% até nov/2028, com 22 mensais que somam só 5%. Os 70% finais ficam para dez/2028.", "A gentle start: 30% by Nov 2028, with 22 monthly payments adding up to just 5%. The final 70% falls in Dec 2028.", "Inicio suave: 30% hasta nov/2028, con 22 cuotas mensuales que suman solo 5%. El 70% final queda para dic/2028.")
    ]
  },
  voz: {
    quero: T("Quero o meu pedaço de céu", "I want my piece of sky", "Quiero mi pedazo de cielo"),
    receber: T("Receber tabela e vistas", "Get prices and views", "Recibir valores y vistas"),
    planta: T("Ver o Cristo daqui", "See Christ from here", "Ver el Cristo desde aquí"),
    gal: T("Laranja, cobre, azul", "Orange, copper, blue", "Naranja, cobre, azul"),
    pl: T("Do studio à família inteira", "From a studio to the whole family", "Del studio a la familia entera"),
    esc: T("Olhe para cima", "Look up", "Mira hacia arriba"),
    laz: T("O último andar é de todos", "The top floor belongs to everyone", "El último piso es de todos"),
    outros: T("Outros céus do Rio", "Other skies over Rio", "Otros cielos de Río"),
    rioT: T("Eles sobem a montanha. Você sobe de elevador.", "They climb the mountain. You take the lift.", "Ellos suben la montaña. Tú subes en ascensor."),
    rioP: T("Milhões de pessoas vêm ver o Cristo de perto e descem com saudade. Em Laranjeiras, ele faz parte da vizinhança: aparece entre as árvores, no fim da rua, na borda da piscina.", "Millions come to see Christ the Redeemer up close and go back down already missing it. In Laranjeiras he is one of the neighbours: between the trees, at the end of the street, at the edge of the pool.", "Millones de personas vienen a ver el Cristo de cerca y bajan con nostalgia. En Laranjeiras es parte del vecindario: aparece entre los árboles, al final de la calle, al borde de la piscina."),
    rio: [
      [T("2,8 mi", "2.8M", "2,8 M"), T("de visitas ao Alto Corcovado em 2025", "visits to the top of Corcovado in 2025", "de visitas al Alto Corcovado en 2025"), "tij"],
      [T("99,89%", "99.89%", "99,89%"), T("de ocupação hoteleira de Glória a Botafogo, os bairros ao lado, no Carnaval de 2026", "hotel occupancy from Glória to Botafogo, the areas next door, at Carnival 2026", "de ocupación hotelera de Glória a Botafogo, los barrios de al lado, en el Carnaval 2026"), "car"],
      [T("64", "64", "64"), T("jogos no Mundial Feminino de 2027, com abertura e final no Maracanã", "matches when the women's World Cup comes to Brazil in 2027, opening and closing at the Maracanã", "partidos en el Mundial Femenino 2027, con apertura y final en el Maracaná"), "copa"]
    ]
  },
  fim: { t: T("O céu já está aberto. Suba.", "The sky is already open. Come up.", "El cielo ya está abierto. Sube."), p: T("Um studio só seu ou três quartos para a casa cheia? Diga o tamanho do seu plano e o Rafael separa as opções da lista.", "A studio of your own or three bedrooms for a full house? Tell us the size of your plan and Rafael will pick the options from the list.", "¿Un studio solo tuyo o tres dormitorios para la casa llena? Dinos el tamaño de tu plan y Rafael separa las opciones de la lista.") },
  legal: T("", "", ""),
  seo: { t: T("Céu Laranjeiras: studios a 3 quartos com rooftop para o Corcovado", "Céu Laranjeiras: studios to 3 bedrooms with a rooftop facing Corcovado", "Céu Laranjeiras: de studios a 3 dormitorios con rooftop al Corcovado") }
},
/* --------------------------------------------------------------------- HUM */
{
  slug: "hum", nome: "HUM", assinatura: "Humaitá", bairro: "Humaitá", status: "consulta",
  endereco: "Rua Humaitá, 52, Humaitá", mapa: "Rua Humaitá, 52, Humaitá, Rio de Janeiro",
  incorporadora: "TAO Empreendimentos", arquitetura: T("Arquitetura: Cité Arquitetura", "Architecture: Cité Arquitetura", "Arquitectura: Cité Arquitetura"),
  entrega: T("Sob consulta", "On request", "A consultar"),
  tema: { classe: "hum", escuro: "#1E2332", acento: "#DCC8AF", tinta: "#2A2430", realce: "#914137", papel: "#F0E6DC", papel2: "#E0CDB6", claro: "#FBF6EE",
    titulo: "Italiana", corpo: "Work Sans", fontes: "Italiana&family=Work+Sans:wght@300;400;500;600" },
  tabela: null, precoDe: null, precoTipo: null, totalUnidades: 92,
  fotos: { capa: "capa", hero: "hero", final: "garden", rio: "panorama" },
  tipos: [ { id: "2q", nome: T("2 quartos", "2 bedrooms", "2 dormitorios"), area: "55–90 m²", preco: null }, { id: "3q", nome: T("3 quartos", "3 bedrooms", "3 dormitorios"), area: "85–101 m²", preco: null }, { id: "garden", nome: T("Garden"), area: "96–129 m²", preco: null } ],
  unidades: [], fluxo: [],
  plantas: [
    { src: "p-2q", nome: T("2 quartos", "2 bedrooms", "2 dormitorios") }, { src: "p-3q", nome: T("3 quartos", "3 bedrooms", "3 dormitorios") }, { src: "p-garden-101", nome: T("Garden · bloco 1", "Garden · block 1", "Garden · bloque 1") }, { src: "p-garden-103", nome: T("Garden · 103") }, { src: "p-casa", nome: T("Casarão", "The mansion", "La casona") }
  ],
  numeros: [
    { n: "92", t: T("apartamentos em 3 blocos", "apartments in 3 blocks", "apartamentos en 3 bloques") }, { n: "2 e 3", t: T("quartos, de 55 a 101 m²", "bedrooms, from 55 to 101 m²", "dormitorios, de 55 a 101 m²") }, { n: "74", t: T("vagas de garagem", "parking spaces", "cocheras") }, { n: "1", t: T("casarão preservado", "preserved mansion", "casona preservada") }
  ],
  galeria: ["piscina","churrasqueira","terraco","bosque","gourmet","academia","coworking","brinquedoteca","living","suite","garden","fachada","casarao"],
  lazer: [
    T("Piscina com vista para o Cristo", "Pool with a view of Christ", "Piscina con vista al Cristo"), T("Rooftop"), T("Academia", "Gym", "Gimnasio"), T("Espaço gourmet", "Gourmet lounge", "Espacio gourmet"), T("Churrasqueira", "Barbecue", "Parrilla"), T("Bosque", "Grove", "Bosque"), T("Brinquedoteca", "Playroom", "Ludoteca"), T("Coworking"), T("5 bicicletas elétricas compartilhadas", "5 shared e-bikes", "5 bicicletas eléctricas compartidas")
  ],
  perto: [[T("Lagoa Rodrigo de Freitas", "Rodrigo de Freitas Lagoon", "Laguna Rodrigo de Freitas"), T("vizinha", "next door", "vecina")], [T("Jardim Botânico"), T("bairro ao lado", "next neighbourhood", "barrio vecino")], [T("Botafogo"), T("bairro ao lado", "next neighbourhood", "barrio vecino")]],
  shortStay: false,
  claim: T("É o Cristo que tem vista para a sua piscina.", "It is Christ who has a view of your pool.", "Es el Cristo el que tiene vista a tu piscina."),
  resumo: T("Histórico, único, moderno. Um casarão preservado e 92 apartamentos entre a Lagoa, o Jardim Botânico e Botafogo.",
    "Historic, unique, modern. A preserved mansion and 92 apartments between Lagoa, Jardim Botânico and Botafogo.",
    "Histórico, único, moderno. Una casona preservada y 92 apartamentos entre Lagoa, Jardim Botânico y Botafogo."),
  abertura: {
    t: T("Algumas casas guardam histórias. Esta espera pela sua.", "Some houses keep stories. This one is waiting for yours.", "Algunas casas guardan historias. Esta espera la tuya."),
    p: T("Antes, o casarão da Rua Humaitá foi colégio. Ouviu risadas, segredos de recreio, o primeiro amor de muita gente. Agora as janelas voltam a se acender. Você sobe os degraus, passa a mão no corrimão e tem a sensação estranha e boa de já ter morado ali.",
      "The mansion on Rua Humaitá was once a school. It heard laughter, playground secrets, the first love of many. Now its windows light up again. You climb the steps, run your hand along the rail and get the strange, lovely feeling that you have lived here before.",
      "Antes, la casona de la Rua Humaitá fue un colegio. Oyó risas, secretos de recreo, el primer amor de mucha gente. Ahora sus ventanas vuelven a encenderse. Subes los escalones, pasas la mano por la baranda y tienes la sensación extraña y buena de haber vivido ahí.")
  },
  capitulos: [
    { forma: "cheia", fotos: ["casa"], k: T("Histórico", "Historic", "Histórico"), t: T("O passado, de luz acesa", "The past, with the lights on", "El pasado, con la luz encendida"),
      p: T("A fachada do antigo Colégio Padre Antônio Vieira foi preservada e virou parte do conjunto. Não se constrói um casarão desses hoje. Ou ele existe no seu endereço, ou não existe.",
        "The façade of the former Padre Antônio Vieira school has been preserved as part of the project. Nobody builds a mansion like this today. Either it exists at your address, or it does not exist.",
        "La fachada del antiguo Colégio Padre Antônio Vieira fue preservada y es parte del conjunto. Hoy no se construye una casona así. O existe en tu dirección, o no existe.") },
    { forma: "lado", fotos: ["terraco","bosque"], k: T("Único", "Unique", "Único"), t: T("Entre Lagoa, Jardim Botânico e Botafogo, fique com todos", "Between Lagoa, Jardim Botânico and Botafogo, take them all", "Entre Lagoa, Jardim Botânico y Botafogo, quédate con todos"),
      p: T("A mata desce do Corcovado e perfuma a noite. O Cristo acende, a água da piscina reflete, alguém abre um vinho. É o Rio que quase nenhum turista conhece, e que os cariocas guardam para si.",
        "The forest comes down from Corcovado and scents the night. Christ lights up, the pool reflects it, someone opens a bottle of wine. It is the Rio few tourists ever see, the one locals keep to themselves.",
        "La selva baja del Corcovado y perfuma la noche. El Cristo se enciende, el agua lo refleja, alguien abre un vino. Es el Río que casi ningún turista conoce, el que los cariocas se guardan.") },
    { forma: "cheia", fotos: ["piscina"], k: T("Moderno", "Modern", "Moderno"), t: T("O dia acaba na água", "The day ends in the water", "El día termina en el agua"),
      p: T("Rooftop com piscina, academia, espaço gourmet, bosque, coworking e cinco e-bikes para rodar a lagoa. Tudo o que você faria num fim de semana fora, sem sair de casa.",
        "A rooftop with pool, gym, gourmet lounge, grove, coworking and five e-bikes for riding around the lagoon. Everything you would do on a weekend away, without leaving home.",
        "Rooftop con piscina, gimnasio, espacio gourmet, bosque, coworking y cinco e-bikes para rodear la laguna. Todo lo que harías en un fin de semana afuera, sin salir de casa.") },
    { forma: "duo", fotos: ["living","suite"], k: T("Seu", "Yours", "Tuyo"), t: T("Espaço para uma vida inteira caber", "Room for a whole life", "Espacio para que quepa una vida entera"),
      p: T("Dois e três quartos, varanda larga, verde na janela. Os gardens passam dos 100 m² e têm área externa própria. É onde a noite começa na sala e termina onde vocês quiserem.",
        "Two and three bedrooms, a wide balcony, green at the window. Some gardens exceed 100 m², with their own outdoor space. It is where the evening begins in the living room and ends wherever you like.",
        "Dos y tres dormitorios, balcón amplio, verde en la ventana. Hay gardens de más de 100 m², con área externa propia. Es donde la noche empieza en la sala y termina donde ustedes quieran.") }
  ],
  frase: { foto: "panorama", t: T("Histórico. Único. Moderno.", "Historic. Unique. Modern.", "Histórico. Único. Moderno.") },
  escassez: {
    t: T("Só existe um casarão. Só existe um HUM.", "There is only one mansion. There is only one HUM.", "Existe una sola casona. Existe un solo HUM."),
    p: T("O Humaitá é pequeno, cercado por mata e lagoa, e quase todo construído. São 92 apartamentos em três blocos, um deles o próprio casarão. É o tipo de endereço que passa de pai para filho antes de chegar a um anúncio.",
      "Humaitá is small, ringed by forest and lagoon, and almost fully built. There are 92 apartments in three blocks, one of them the mansion itself. It is the kind of address handed down in the family before it ever reaches a listing.",
      "Humaitá es pequeño, rodeado de selva y laguna, y casi todo construido. Son 92 apartamentos en tres bloques, uno de ellos la propia casona. Es el tipo de dirección que pasa de padres a hijos antes de llegar a un aviso."),
    itens: [["92", T("apartamentos em todo o conjunto", "apartments in the whole complex", "apartamentos en todo el conjunto")], ["3", T("blocos", "blocks", "bloques")], ["1", T("casarão", "mansion", "casona")]]
  },
  investir:{
    t: T("Patrimônio que se vive", "Wealth you can live in", "Patrimonio que se vive"),
    p: [
      T("Dois e três quartos no meio da Zona Sul: produto para família, que mora por muitos anos.", "Two and three bedrooms in the middle of the South Zone: homes for families, who stay for many years.", "Dos y tres dormitorios en medio de la Zona Sur: producto para familias, que viven muchos años en el mismo lugar."),
      T("Cercado de bairros que lotam em cada feriado, mas com rua de quem mora. É esse equilíbrio que sustenta um endereço.", "Surrounded by neighbourhoods that fill up every holiday, yet on a street for residents. That balance is what sustains an address.", "Rodeado de barrios que se llenan en cada feriado, pero con calle de vecinos. Ese equilibrio es lo que sostiene una dirección."),
      T("Preço e prazo ainda não estão publicados. O Rafael busca a condição atual com a incorporadora e envia a você.", "Price and completion date are not published yet. Rafael gets the current terms from the developer and sends them to you.", "El precio y el plazo aún no están publicados. Rafael consulta la condición actual con la desarrolladora y te la envía.")
    ]
  },
  voz: {
    quero: T("Quero voltar para esta casa", "I want to come home to this house", "Quiero volver a esta casa"),
    receber: T("Pedir valores do HUM", "Ask for HUM prices", "Pedir valores de HUM"),
    planta: T("Minha família cabe aqui", "My family fits here", "Mi familia cabe aquí"),
    gal: T("Por trás das janelas antigas", "Behind the old windows", "Detrás de las ventanas antiguas"),
    pl: T("Quartos para crescer", "Bedrooms to grow in", "Dormitorios para crecer"),
    esc: T("De pai para filho", "From parent to child", "De padres a hijos"),
    laz: T("Recreio sem sino", "Playtime without a bell", "Recreo sin campana"),
    outros: T("Outras casas com história", "Other homes with a story", "Otras casas con historia"),
    rioT: T("O Rio que o visitante leva anos para descobrir.", "The Rio visitors take years to discover.", "El Río que el visitante tarda años en descubrir."),
    rioP: T("Primeiro vem a praia. Depois, na segunda ou terceira viagem, a pessoa encontra as trilhas, a Lagoa, o jantar em Botafogo. O Humaitá fica no centro desse segundo Rio, o que faz muita gente querer se mudar.", "First comes the beach. Then, on the second or third trip, people find the trails, the Lagoon, dinner in Botafogo. Humaitá sits at the centre of that second Rio, the one that makes many want to move here.", "Primero viene la playa. Después, en el segundo o tercer viaje, uno encuentra los senderos, la Laguna, la cena en Botafogo. Humaitá está en el centro de ese segundo Río, el que hace que muchos quieran mudarse."),
    rio: [
      [T("4,9 mi", "4.9M", "4,9 M"), T("de visitantes no Parque Nacional da Tijuca em 2025, recorde do parque mais visitado do Brasil", "visitors to Tijuca National Park in 2025, a record for Brazil's most visited park", "de visitantes en el Parque Nacional de Tijuca en 2025, récord del parque más visitado de Brasil"), "tij"],
      [T("99,89%", "99.89%", "99,89%"), T("da hotelaria entre Botafogo e Glória lotada no Carnaval de 2026, a maior taxa da cidade", "of hotels between Botafogo and Glória full at Carnival 2026, the city's highest rate", "de la hotelería entre Botafogo y Glória completa el Carnaval pasado, la tasa más alta de la ciudad"), "car"],
      [T("+10,8%", "+10.8%", "+10,8%"), T("é quanto cresceu o turismo estrangeiro no estado em 2026, até novembro", "is how much foreign tourism in the state grew this year, through November", "es lo que creció el turismo extranjero en el estado este año, hasta noviembre"), "tur"]
    ]
  },
  fim: { t: T("Suba os degraus. A casa é sua.", "Climb the steps. The house is yours.", "Sube los escalones. La casa es tuya."), p: T("Dois quartos ou três? Garden ou andar alto? O Rafael conversa com você e traz os números do HUM.", "Two bedrooms or three? Garden or high floor? Rafael will talk it through with you and bring you HUM's numbers.", "¿Dos dormitorios o tres? ¿Garden o piso alto? Rafael conversa contigo y trae los números de HUM.") },
  legal: T("", "", ""),
  seo: { t: T("HUM Humaitá: 2 e 3 quartos com vista para o Cristo", "HUM Humaitá: 2 and 3 bedrooms with a view of Christ", "HUM Humaitá: 2 y 3 dormitorios con vista al Cristo") }
}
];
