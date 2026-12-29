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
  tema: { classe: "lebleu", escuro: "#132335", acento: "#C98A62", tinta: "#132335", realce: "#8A4F30", papel: "#EFE4DF", papel2: "#E4D5CE", claro: "#F9F4F1",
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
  investir: {
    t: T("Um destino desejado por muitos. Um endereço seu.", "A destination desired by many. An address of your own.", "Un destino deseado por muchos. Una dirección tuya."),
    p: [
      T("Pensado para locação por temporada: recepção bilíngue, fechadura eletrônica, lavanderia, Grab & Go e kit praia.", "Designed for short stays: bilingual reception, keyless entry, laundry, Grab & Go and beach kit.", "Pensado para alquiler temporario: recepción bilingüe, cerradura electrónica, lavandería, Grab & Go y kit de playa."),
      T("O book prevê administradora especializada em short stay: você acompanha, ela opera.", "The brochure provides for a specialised short-stay manager: you follow, they operate.", "El book prevé una administradora especializada en short stay: tú supervisas, ella opera."),
      T("Até set/2029 você paga 35% do valor. O restante fica para o financiamento.", "Until Sep 2029 you pay 35% of the price. The balance comes later, with a mortgage or your own funds.", "Hasta sep 2029 pagas el 35% del valor. El saldo queda para la financiación.")
    ]
  },
  fim: { t: T("Descubra um Leblon para poucos.", "Discover a Leblon for the few.", "Descubre un Leblon para pocos."), p: T("Conte qual planta mexeu com você. O Rafael mostra as unidades, os andares e a tabela.", "Tell us which layout moved you. Rafael will walk you through units, floors and prices.", "Cuéntanos qué planta te movió. Rafael te muestra unidades, pisos y precios.") },
  legal: T("Memorial de incorporação prenotado em 29/10/2026 sob o nº 605219, 2º Ofício de Registro de Imóveis. Projeto legal: DC Arquitetura. Alguns serviços são pagos por uso.",
    "Development filing no. 605219 lodged on 29 Oct 2026 at the 2nd Real Estate Registry. Legal project: DC Arquitetura. Some services are pay-per-use.",
    "Memoria de incorporación prenotada el 29/10/2026 con el nº 605219, 2º Registro de Inmuebles. Proyecto legal: DC Arquitetura. Algunos servicios se pagan por uso."),
  seo: { t: T("LeBleu Signature Studios, Leblon: studios a 250 m da praia", "LeBleu Signature Studios, Leblon: studios 250 m from the beach", "LeBleu Signature Studios, Leblon: studios a 250 m de la playa") }
},
/* ------------------------------------------------------------------- LAZUR */
{
  slug: "lazur", nome: "L'azur", assinatura: "Leblon Praia Studios", bairro: "Leblon", status: "lancamento",
  endereco: "Rua General Urquiza, 16, Leblon", mapa: "Rua General Urquiza, 16, Leblon, Rio de Janeiro",
  incorporadora: "Brix", arquitetura: T("Arquitetura: Marcelo de Mattos Bezerra, com colaboração de Guilherme Lozinsky e consultoria do a+ arquitetura. Interiores: Jean de Just. Arte: Aura Galeria. Construção: RASA", "Architecture: Marcelo de Mattos Bezerra, with Guilherme Lozinsky and consultancy by a+ arquitetura. Interiors: Jean de Just. Art: Aura Galeria. Construction: RASA", "Arquitectura: Marcelo de Mattos Bezerra, con la colaboración de Guilherme Lozinsky y consultoría de a+ arquitetura. Interiores: Jean de Just. Arte: Aura Galeria. Construcción: RASA"),
  entrega: T("Sob consulta", "On request", "A consultar"),
  tema: { classe: "lazur", escuro: "#123F49", acento: "#E0BE96", tinta: "#2B2320", realce: "#86402A", papel: "#F4F2EC", papel2: "#E4DDD1", claro: "#FBFAF6",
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
    p: T("O quarto ainda no escuro, o lençol morno, o barulho das ondas chegando baixinho. Você levanta descalço, puxa o tecido e o azul ocupa tudo: a parede, a cama, a pele. Ninguém diz nada por um tempo. É assim que o dia começa na General Urquiza, 16.",
      "The room still dark, the sheets warm, the sound of the waves arriving softly. You get up barefoot, draw the fabric and the blue takes over everything: the wall, the bed, your skin. Nobody speaks for a while. This is how the day begins at General Urquiza, 16.",
      "El cuarto todavía a oscuras, la sábana tibia, el sonido de las olas llegando bajito. Te levantas descalzo, corres la tela y el azul lo ocupa todo: la pared, la cama, la piel. Nadie dice nada por un rato. Así empieza el día en General Urquiza, 16.")
  },
  capitulos: [
    { forma: "cheia", fotos: ["irmaos"], k: T("O lugar", "The place", "El lugar"), t: T("Entre o azul do mar e o Dois Irmãos", "Between the blue of the sea and the Dois Irmãos peaks", "Entre el azul del mar y el Dois Irmãos"),
      p: T("Do lado de cá, a areia do Leblon. Do lado de lá, a montanha que o mundo inteiro fotografa. O L'azur nasce num dos últimos terrenos tão próximos do mar, na parte mais tranquila do bairro. É perto o bastante para voltar da praia ainda molhado.",
        "On this side, the sand of Leblon. On the other, the mountain the whole world photographs. L'azur rises on one of the last plots this close to the sea, in the quietest part of the neighbourhood. Close enough to walk home from the beach still wet.",
        "De este lado, la arena de Leblon. Del otro, la montaña que todo el mundo fotografía. L'azur nace en uno de los últimos terrenos tan cercanos al mar, en la parte más tranquila del barrio. Lo bastante cerca para volver de la playa todavía mojado.") },
    { forma: "duo", fotos: ["janela","suite802"], k: T("A manhã", "The morning", "La mañana"), t: T("Todos os quartos olham para fora", "Every room looks outward", "Todos los cuartos miran hacia afuera"),
      p: T("O arquiteto virou as salas para a frente, para a vista e para a brisa. Por dentro, Jean de Just misturou a leveza carioca com o charme parisiense: madeira clara, pedra, linho. Dá vontade de ficar na cama. Dá vontade de não ficar sozinho nela.",
        "The architect turned the living spaces to the front, to the view and the breeze. Inside, Jean de Just blended Rio's lightness with Parisian charm: pale wood, stone, linen. It makes you want to stay in bed. And not to stay there alone.",
        "El arquitecto giró las salas hacia el frente, hacia la vista y la brisa. Por dentro, Jean de Just mezcló la ligereza carioca con el encanto parisino: madera clara, piedra, lino. Dan ganas de quedarse en la cama. Y de no quedarse solo en ella.") },
    { forma: "cheia", fotos: ["piscina"], k: T("L'azur Spa"), t: T("Depois da praia, a pausa", "After the beach, the pause", "Después de la playa, la pausa"),
      p: T("Tire o sal com calma. No subsolo, a luz desce entre folhas e pedra bruta até a piscina climatizada. Duas taças na borda, sauna a vapor, um silêncio que quase não existe no Rio. O tempo aqui obedece a você.",
        "Rinse off the salt slowly. Below ground, light falls through leaves and rough stone onto the heated pool. Two glasses on the edge, a steam sauna, a silence almost unheard of in Rio. Here, time does as you say.",
        "Quítate la sal con calma. En el subsuelo, la luz baja entre hojas y piedra hasta la piscina climatizada. Dos copas en el borde, sauna de vapor, un silencio que casi no existe en Río. Aquí el tiempo te obedece.") },
    { forma: "lado", fotos: ["cobertura903","inclinada"], k: T("As coberturas", "The penthouses", "Las penthouses"), t: T("Duas chaves abrem o céu", "Two keys open the sky", "Dos llaves abren el cielo"),
      p: T("São só duas coberturas duplex, a 902 e a 903. Pérgola de madeira, espaço para a hidro, mesa posta para o jantar e o mar inteiro como convidado. O sol se põe, alguém acende uma vela, e ninguém olha o relógio.",
        "There are only two duplex penthouses, 902 and 903. A timber pergola, room for a hot tub, a table set for dinner and the whole sea as your guest. The sun goes down, someone lights a candle, and nobody checks the time.",
        "Son solo dos penthouses dúplex, la 902 y la 903. Pérgola de madera, espacio para el hidromasaje, la mesa puesta para la cena y el mar entero como invitado. Cae el sol, alguien enciende una vela y nadie mira el reloj.") },
    { forma: "cheia", fotos: ["noite"], k: T("A noite", "The night", "La noche"), t: T("Luz acesa, varanda aberta, Leblon lá embaixo", "Lights on, balcony open, Leblon below", "Luz encendida, balcón abierto, Leblon abajo"),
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
  investir: {
    t: T("O azul que todo hóspede procura", "The blue every guest is looking for", "El azul que todo huésped busca"),
    p: [
      T("Studio compacto, vista para o mar e Leblon no mesmo endereço: três coisas que raramente aparecem juntas.", "A compact studio, a sea view and Leblon at one address: three things that rarely come together.", "Studio compacto, vista al mar y Leblon en una misma dirección: tres cosas que rara vez aparecen juntas."),
      T("Um estudo da operadora Charlie (nov/2025), feito para outro prédio da Brix no Leblon, aponta diárias médias de R$ 553 a R$ 855 na região para studios e quarto e sala de padrão superior e luxo. Fonte: AirDNA. É dado histórico, sem garantia de rentabilidade.", "A study by operator Charlie (Nov 2025), made for another Brix building in Leblon, shows average nightly rates of R$553 to R$855 in the area for upscale and luxury studios and one-bedrooms. Source: AirDNA. Historical data, with no guarantee of returns.", "Un estudio de la operadora Charlie (nov/2025), hecho para otro edificio de Brix en Leblon, indica tarifas medias de R$ 553 a R$ 855 por noche en la zona para studios y un dormitorio de categoría superior y lujo. Fuente: AirDNA. Dato histórico, sin garantía de rentabilidad."),
      T("A obra é por administração: o comprador paga o custo da construção, não um preço fechado. O Rafael mostra as contas antes de você decidir.", "The building is delivered at cost: buyers pay the actual construction cost rather than a fixed price. Rafael goes through the numbers with you before you decide.", "La obra es por administración: el comprador paga el costo de la construcción, no un precio cerrado. Rafael te muestra las cuentas antes de decidir.")
    ]
  },
  fim: { t: T("A cortina ainda está fechada. Abra.", "The curtain is still closed. Open it.", "La cortina sigue cerrada. Ábrela."), p: T("Diga qual planta fez você parar. O Rafael confirma valores, prazo e o que ainda está disponível.", "Tell us which layout made you stop. Rafael will confirm prices, completion date and what is still available.", "Dinos qué planta te hizo detenerte. Rafael confirma valores, plazo y lo que sigue disponible.") },
  legal: T("Obra por administração. Licença de obras 01/0447/2025A. Hidro, deck e piscina das coberturas são kits contratados à parte.", "Built under a construction-at-cost contract. Building permit 01/0447/2025A. Hot tub, deck and pool in the penthouses are optional kits at extra cost.", "Obra por administración. Licencia de obra 01/0447/2025A. Hidromasaje, deck y piscina de las penthouses son kits contratados aparte."),
  seo: { t: T("L'azur Leblon Praia Studios: vista mar na General Urquiza", "L'azur Leblon Praia Studios: sea-view homes near the beach", "L'azur Leblon Praia Studios: vista al mar en Leblon") }
  /* Fontes: L'azur Book Versão Digital (07/11/2025), book de plantas e lâmina. 23 = soma do quadro de áreas. Sem tabela de preços no material. */
},
/* ------------------------------------------------------------------- SWELL */
{
  slug: "swell", nome: "SWELL", assinatura: "Ipanema All Suites", bairro: "Ipanema", status: "lancamento",
  endereco: "Rua Farme de Amoedo, 16, Ipanema", mapa: "Rua Farme de Amoedo, 16, Ipanema, Rio de Janeiro",
  incorporadora: "SIG e RJZ Cyrela", arquitetura: T("Fachada e interiores: Bernardes Arquitetura", "Façade and interiors: Bernardes Arquitetura", "Fachada e interiores: Bernardes Arquitetura"),
  entrega: T("Junho de 2029", "June 2029", "Junio de 2029"),
  tema: { classe: "swell", escuro: "#4A332A", acento: "#E8B27C", tinta: "#3A2820", realce: "#92502B", papel: "#F6EEE6", papel2: "#EADACB", claro: "#FFF6EC",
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
    p: T("Escuta. São cinco idiomas na mesma calçada, a mesma pele dourada, o mesmo sorriso de quem acabou de sair do mar. Eles atravessaram oceanos para estar em Ipanema por alguns dias. Você vai abrir a porta. E a porta é sua.",
      "Listen. Five languages on one pavement, the same golden skin, the same smile of someone fresh from the sea. They crossed oceans for a few days in Ipanema. You will open the door. And the door is yours.",
      "Escucha. Cinco idiomas en la misma vereda, la misma piel dorada, la misma sonrisa de quien acaba de salir del mar. Cruzaron océanos para pasar unos días en Ipanema. Tú abrirás la puerta. Y la puerta es tuya.")
  },
  capitulos: [
    { forma: "cheia", fotos: ["praia"], k: T("Liberdade", "Freedom", "Libertad"), t: T("Quem vem quer voltar", "Those who come want to return", "Quien viene quiere volver"),
      p: T("O sol desce atrás do Dois Irmãos e a praia inteira se cala para olhar. Bola no ar, corpos na água, gente que se conheceu há uma hora. Ipanema não se visita. Ipanema acontece com você.",
        "The sun drops behind Dois Irmãos and the whole beach stops to watch. A ball in the air, bodies in the water, people who met an hour ago. You do not visit Ipanema. Ipanema happens to you.",
        "El sol baja detrás del Dois Irmãos y toda la playa se detiene a mirar. Una pelota en el aire, cuerpos en el agua, gente que se conoció hace una hora. Ipanema no se visita. Ipanema te sucede.") },
    { forma: "duo", fotos: ["bar","mulher"], k: T("Intensidade", "Intensity", "Intensidad"), t: T("O mundo se encontra aqui", "The world meets here", "El mundo se encuentra aquí"),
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
    p: T("São 74 suítes na quadra da praia. O espelho de vendas da incorporadora mostra 6 livres e 5 em assinatura. Os Doubles, os gardens e as coberturas já têm dono. A quadra da praia de Ipanema já está construída: para nascer um prédio aqui, outro precisa sair. É por isso que quase nunca acontece.",
      "There are 74 suites on the beach block. The developer's sales chart shows 6 available and 5 being signed. The Doubles, garden suites and penthouses already have owners. Ipanema's beach block is already built: for a new building to rise, another has to go. That is why it almost never happens.",
      "Son 74 suites en la cuadra de la playa. El cuadro de ventas de la desarrolladora muestra 6 libres y 5 en proceso de firma. Los Doubles, los gardens y los penthouses ya tienen dueño. La cuadra de la playa de Ipanema ya está construida: para que nazca un edificio, otro tiene que salir. Por eso casi nunca sucede."),
    itens: [["74", T("suítes no total", "suites in total", "suites en total")], ["6", T("livres", "available", "libres")], ["5", T("em assinatura", "being signed", "en proceso de firma")]]
  },
  investir: {
    t: T("Para quem vive. Para quem investe.", "For those who live. For those who invest.", "Para quien vive. Para quien invierte."),
    p: [
      T("A locação por temporada está prevista na convenção do condomínio.", "Short-stay rental is allowed in the condominium rules.", "El alquiler temporario está previsto en el reglamento del condominio."),
      T("Operação de hotel: recepção bilíngue, lavanderia, Grab & Go, kit praia e concierge.", "Hotel-style operation: bilingual reception, laundry, Grab & Go, beach kit and concierge.", "Operación de hotel: recepción bilingüe, lavandería, Grab & Go, kit de playa y concierge."),
      T("Durante a obra você paga 39% do valor, em etapas. O saldo vence em ago/2029.", "During construction you pay 39% of the price in stages. The balance falls due in Aug 2029.", "Durante la obra pagas el 39% del valor, por etapas. El saldo vence en ago 2029.")
    ]
  },
  fim: { t: T("Vire a maçaneta. Ipanema está do outro lado.", "Turn the handle. Ipanema is on the other side.", "Gira el picaporte. Ipanema está del otro lado."), p: T("Escolha a sua suíte e receba a tabela com o Rafael.", "Choose your suite and get the price list from Rafael.", "Elige tu suite y recibe la lista de precios con Rafael.") },
  legal: T("Memorial de incorporação de 16/10/2026, protocolo nº 723549, 5º Ofício de Registro de Imóveis. Projeto legal: DC Arquitetura. Sem vagas de garagem. Alguns serviços são pagos por uso.",
    "Development filing of 16 Oct 2026, no. 723549, 5th Real Estate Registry. Legal project: DC Arquitetura. No parking spaces. Some services are pay-per-use.",
    "Memoria de incorporación del 16/10/2026, protocolo nº 723549, 5º Registro de Inmuebles. Proyecto legal: DC Arquitetura. Sin cocheras. Algunos servicios se pagan por uso."),
  seo: { t: T("SWELL Ipanema All Suites: studios na quadra da praia", "SWELL Ipanema All Suites: studios on the beach block", "SWELL Ipanema All Suites: studios en la cuadra de la playa") }
},
/* -------------------------------------------------------------------- RIÔ */
{
  slug: "rio-signature", nome: "Riô", assinatura: "Signature Résidence & Spa", bairro: "Ipanema", status: "lancamento",
  endereco: "Rua Maria Quitéria, 19, Ipanema", mapa: "Rua Maria Quitéria, 19, Ipanema, Rio de Janeiro",
  incorporadora: "SIG", arquitetura: T("Arquitetura e interiores: Cité Arquitetura", "Architecture and interiors: Cité Arquitetura", "Arquitectura e interiores: Cité Arquitetura"),
  entrega: T("Outubro de 2027 (previsão)", "October 2027 (expected)", "Octubre de 2027 (previsión)"),
  tema: { classe: "rio", escuro: "#2F1A12", acento: "#E6B793", tinta: "#33201A", realce: "#8A4030", papel: "#F5EFE8", papel2: "#E2D6C7", claro: "#FBF3EA",
    titulo: "Jost", corpo: "Barlow", fontes: "Jost:wght@300;400;500&family=Barlow:wght@400;500;600;700" },
  tabela: T("novembro de 2026", "November 2026", "noviembre de 2026"),
  precoDe: 8358078, precoTipo: "ref", totalUnidades: 31, simDiaria: 1700,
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
  resumo: T("Uma única cobertura duplex a 100 metros do mar de Ipanema, com spa L'Occitane en Provence no prédio. As outras trinta portas já têm dono.",
    "One single duplex penthouse 100 metres from Ipanema beach, with a L'Occitane en Provence spa in the building. The other thirty doors already have owners.",
    "Un único penthouse dúplex a 100 metros del mar de Ipanema, con spa L'Occitane en Provence en el edificio. Las otras treinta puertas ya tienen dueño."),
  abertura: {
    t: T("Atemporal. Sublime. Singular. Como Ipanema.", "Timeless. Sublime. Singular. Like Ipanema.", "Atemporal. Sublime. Singular. Como Ipanema."),
    p: T("O vento desarruma o cabelo, o vestido cola no corpo, os pés afundam na areia molhada. Atrás de você, o Dois Irmãos. À sua frente, cem metros até a porta de casa. Foi aqui que o Rio aprendeu a ser desejado, e é aqui que o Riô assina o próprio nome.",
      "The wind undoes your hair, the dress clings to your body, your feet sink into wet sand. Behind you, Dois Irmãos. Ahead, a hundred metres to your own front door. This is where Rio learned to be desired, and where Riô signs its name.",
      "El viento desordena el pelo, el vestido se pega al cuerpo, los pies se hunden en la arena mojada. Detrás de ti, el Dois Irmãos. Delante, cien metros hasta la puerta de casa. Aquí Río aprendió a ser deseado, y aquí el Riô firma su nombre.")
  },
  capitulos: [
    { forma: "cheia", texto: "esq", fotos: ["carro"], k: T("Atemporal", "Timeless", "Atemporal"), t: T("Há um tipo de elegância que não olha o relógio", "There is an elegance that never checks the time", "Hay una elegancia que no mira el reloj"),
      p: T("Pérolas, volante de madeira, o mar passando devagar pela janela. O Quadrilátero do Charme sempre foi assim: vitrines, mesas na calçada, gente bonita sem pressa de chegar. A Maria Quitéria fica bem no meio dele.",
        "Pearls, a wooden steering wheel, the sea drifting past the window. Ipanema's Charm Quadrangle has always been like this: shop windows, tables on the pavement, beautiful people in no hurry to arrive. Maria Quitéria runs right through it.",
        "Perlas, volante de madera, el mar que pasa despacio por la ventanilla. El Cuadrilátero del Encanto siempre fue así: vidrieras, mesas en la vereda, gente linda sin apuro por llegar. Maria Quitéria está en pleno centro.") },
    { forma: "lado", fotos: ["massagem","rosto"], k: T("Sublime", "Sublime", "Sublime"), t: T("Um spa francês no andar de baixo", "A French spa just downstairs", "Un spa francés en el piso de abajo"),
      p: T("Você desce descalço. Meia-luz, madeira morna, óleo entre as mãos, o som da cascata cobrindo o resto do mundo. Um andar inteiro assinado pela L'Occitane en Provence, só para quem mora aqui. O corpo entende antes da cabeça.",
        "You go down barefoot. Half-light, warm wood, oil between the hands, a waterfall drowning out the rest of the world. An entire floor by L'Occitane en Provence, for residents only. The body understands before the mind does.",
        "Bajas descalzo. Media luz, madera tibia, aceite entre las manos, el sonido de la cascada que tapa el resto del mundo. Un piso entero firmado por L'Occitane en Provence, solo para quienes viven aquí. El cuerpo entiende antes que la cabeza.") },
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
    itens: [["31", T("unidades no prédio", "homes in the building", "unidades en el edificio")], ["30", T("vendidas", "sold", "vendidas")], ["1", T("livre: a cobertura 803", "available: penthouse 803", "libre: el penthouse 803")]]
  },
  investir: {
    t: T("O que é único não tem concorrente.", "What is unique has no competitor.", "Lo único no tiene competencia."),
    p: [
      T("A 100 metros da orla: o book cita diária média anual de R$ 1.700 no aluguel por temporada da quadra da praia, em pesquisa da incorporadora. É referência, não promessa.", "100 metres from the seafront: the brochure cites an average nightly rate of R$ 1,700 for short stays on the beach block, from the developer's own survey. A reference, not a promise.", "A 100 metros de la costanera: el book cita una tarifa media anual de R$ 1.700 por noche en alquiler temporario en la cuadra de la playa, según un estudio de la desarrolladora. Es referencia, no promesa."),
      T("O book prevê parceria com empresa de locação por temporada, recepção bilíngue e concierge.", "The brochure provides for a partnership with a short-stay manager, bilingual reception and concierge.", "El book prevé una alianza con una empresa de alquiler temporario, recepción bilingüe y concierge."),
      T("Até out/2027 você paga 35% do valor. O restante fica para o financiamento.", "Until Oct 2027 you pay 35% of the price. The balance comes later, with a mortgage or your own funds.", "Hasta oct 2027 pagas el 35% del valor. El saldo queda para la financiación.")
    ]
  },
  fim: { t: T("Uma porta. Uma chave. Um nome.", "One door. One key. One name.", "Una puerta. Una llave. Un nombre."), p: T("Fale com o Rafael e confirme hoje se a 803 ainda está livre.", "Talk to Rafael and check today whether 803 is still available.", "Habla con Rafael y confirma hoy si la 803 sigue libre.") },
  legal: T("Memorial de incorporação prenotado em 14/10/2024 sob o nº 692376, 5º Ofício de Registro de Imóveis. As imagens da cobertura mostram as unidades 801 e 802. O spa pode sofrer ajustes conforme os padrões da marca L'Occitane. Kits de piscina, spa e churrasqueira não fazem parte do contrato. Alguns serviços são pagos por uso.",
    "Development filing no. 692376 lodged on 14 Oct 2024, 5th Real Estate Registry. Penthouse images show units 801 and 802. The spa may be adjusted to L'Occitane brand standards. Pool, spa and barbecue kits are not part of the contract. Some services are pay-per-use.",
    "Memoria de incorporación prenotada el 14/10/2024 con el nº 692376, 5º Registro de Inmuebles. Las imágenes del penthouse muestran las unidades 801 y 802. El spa puede tener ajustes según los estándares de L'Occitane. Los kits de piscina, spa y parrilla no forman parte del contrato. Algunos servicios se pagan por uso."),
  seo: { t: T("Riô Signature Résidence & Spa, Ipanema: última cobertura duplex", "Riô Signature Résidence & Spa, Ipanema: the last duplex penthouse", "Riô Signature Résidence & Spa, Ipanema: último penthouse dúplex") }
},
/* -------------------------------------------------------------------- ARC */
{
  slug: "arc", nome: "ARC", assinatura: "Ipanema", bairro: "Ipanema", status: "lancamento",
  endereco: "Rua Alberto de Campos, 84, Ipanema", mapa: "Rua Alberto de Campos, 84, Ipanema, Rio de Janeiro",
  incorporadora: "SIG", arquitetura: T("Fachada: PBA, Paulo Baruki. Interiores: SER Arquitetura e Melina Romano. Paisagismo: Heloísa Guinle Dantas", "Façade: PBA, Paulo Baruki. Interiors: SER Arquitetura and Melina Romano. Landscaping: Heloísa Guinle Dantas", "Fachada: PBA, Paulo Baruki. Interiores: SER Arquitetura y Melina Romano. Paisajismo: Heloísa Guinle Dantas"),
  entrega: T("Setembro de 2027 (previsão)", "September 2027 (expected)", "Septiembre de 2027 (previsión)"),
  tema: { classe: "arc", escuro: "#12333D", acento: "#EADFA9", tinta: "#22363C", realce: "#2B6273", papel: "#F8F6EA", papel2: "#D3E3E8", claro: "#F7F6EC",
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
  claim: T("Onde os tempos se encontram.", "Where the ages meet.", "Donde los tiempos se encuentran."),
  resumo: T("Uma casa dos anos 30 abre o portão. Atrás dela, 32 apartamentos entre a praia e a Lagoa. Em Ipanema, isso não se repete.",
    "A house from the 1930s opens its gate. Behind it, 32 homes between the beach and the lagoon. In Ipanema, this does not happen twice.",
    "Una casa de los años 30 abre el portón. Detrás, 32 apartamentos entre la playa y la Laguna. En Ipanema, esto no se repite."),
  abertura: {
    t: T("Antes de ser prédio, foi casa. E a casa ficou.", "Before the building there was a house. And the house stayed.", "Antes de ser edificio, fue casa. Y la casa se quedó."),
    p: T("Você empurra o portão e o barulho da rua fica para trás. Vem o cheiro de jasmim. As pedras do caminho ainda guardam o calor da tarde. No fim do jardim, um arco dos anos 30 espera por você, como esperou por gente que dançava bossa nova com a janela aberta.",
      "You push the gate and the noise of the street falls away. Then comes the scent of jasmine. The stones on the path still hold the heat of the afternoon. At the end of the garden an arch from the 1930s is waiting for you, as it once waited for people who danced to bossa nova with the windows open.",
      "Empujas el portón y el ruido de la calle queda atrás. Llega el perfume del jazmín. Las piedras del camino todavía guardan el calor de la tarde. Al final del jardín, un arco de los años 30 te espera, como esperó a quienes bailaban bossa nova con la ventana abierta.")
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
    p: T("O espelho de vendas da SIG mostra 27 unidades vendidas. Restam um garden, três apartamentos de 2 quartos e uma cobertura duplex. Casas dos anos 30 preservadas não se constroem de novo: quando a quinta porta fechar, este endereço sai do mercado.",
      "SIG's sales chart shows 27 homes sold. What remains: one garden home, three two-bedroom apartments and one duplex penthouse. Preserved houses from the 1930s cannot be built again: once the fifth door closes, this address leaves the market.",
      "El cuadro de ventas de SIG muestra 27 unidades vendidas. Quedan un garden, tres apartamentos de 2 dormitorios y un penthouse dúplex. Las casas preservadas de los años 30 no se construyen de nuevo: cuando se cierre la quinta puerta, esta dirección sale del mercado."),
    itens: [["32", T("unidades no prédio", "homes in the building", "unidades en el edificio")], ["27", T("vendidas", "sold", "vendidas")], ["5", T("livres", "available", "libres")]]
  },
  investir: {
    t: T("Patrimônio, no sentido inteiro da palavra.", "Heritage, in every sense of the word.", "Patrimonio, en todo el sentido de la palabra."),
    p: [
      T("Entrega prevista para setembro de 2027: pouca espera entre a assinatura e a chave.", "Completion expected in September 2027: a short wait between signature and key.", "Entrega prevista para septiembre de 2027: poca espera entre la firma y la llave."),
      T("Até a entrega você paga 30% do valor. O restante fica para o financiamento.", "Until completion you pay 30% of the price. The balance comes later, with a mortgage or your own funds.", "Hasta la entrega pagas el 30% del valor. El saldo queda para la financiación."),
      T("Endereço entre a praia e a Lagoa, com vaga na garagem e duas estações de metrô no bairro.", "An address between beach and lagoon, with a parking space and two metro stations in the neighbourhood.", "Una dirección entre la playa y la Laguna, con cochera y dos estaciones de metro en el barrio.")
    ]
  },
  fim: { t: T("O arco está aberto. Entre.", "The arch is open. Come in.", "El arco está abierto. Entra."), p: T("Conte se você se viu no jardim, na varanda ou na cobertura. O Rafael confirma quais das cinco ainda estão livres.", "Tell us whether you saw yourself in the garden, on the balcony or in the penthouse. Rafael will confirm which of the five are still available.", "Cuéntanos si te viste en el jardín, en el balcón o en el penthouse. Rafael confirma cuáles de las cinco siguen libres.") },
  legal: T("Memorial de incorporação prenotado em 06/02/2025 sob o nº 697003, 5º Ofício de Registro de Imóveis. Projeto legal: DC Arquitetura. A Casa ARC é preservada pelo IRPH: a fachada não pode ser alterada.",
    "Development filing no. 697003 lodged on 6 Feb 2025, 5th Real Estate Registry. Legal project: DC Arquitetura. Casa ARC is protected by IRPH: its façade cannot be altered.",
    "Memoria de incorporación prenotada el 06/02/2025 con el nº 697003, 5º Registro de Inmuebles. Proyecto legal: DC Arquitetura. La Casa ARC está preservada por el IRPH: su fachada no puede modificarse."),
  seo: { t: T("ARC Ipanema: 2 quartos, garden e cobertura entre a praia e a Lagoa", "ARC Ipanema: 2-bedroom, garden and penthouse homes by beach and lagoon", "ARC Ipanema: 2 dormitorios, garden y penthouse entre la playa y la Laguna") }
},
/* ------------------------------------------------------------------ AMARÉ */
{
  slug: "amare", nome: "Amaré", assinatura: "Arpoador", bairro: "Arpoador", status: "consulta",
  endereco: "Rua Raul Pompéia, 12, Arpoador (Copacabana)", mapa: "Rua Raul Pompéia, 12, Copacabana, Rio de Janeiro",
  incorporadora: "Progress (Grupo CTV)", arquitetura: T("Fachada: Cité Arquitetura. Interiores: Dudi Duarte", "Façade: Cité Arquitetura. Interiors: Dudi Duarte", "Fachada: Cité Arquitetura. Interiores: Dudi Duarte"),
  entrega: T("A confirmar", "To be confirmed", "A confirmar"),
  tema: { classe: "amare", escuro: "#1F2C57", acento: "#D9BD94", tinta: "#1F2C57", realce: "#22659B", papel: "#F5F8FB", papel2: "#DFE9F3", claro: "#FFFFFF",
    titulo: "Unbounded", corpo: "Red Hat Display", fontes: "Unbounded:wght@200;300;400&family=Red+Hat+Display:wght@400;500;600;700" },
  tabela: T("dezembro de 2026", "December 2026", "diciembre de 2026"),
  precoDe: 1769202, precoTipo: "de", totalUnidades: 22, simDiaria: 580,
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
    { n: "22", t: T("unidades no prédio inteiro", "homes in the whole building", "unidades en todo el edificio") }, { n: "2", t: T("na tabela de dezembro", "on the December price list", "en la lista de diciembre") }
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
    p: T("Ela sobe devagar, molha os pés, recua, volta. No Arpoador, o corpo aprende esse ritmo rápido. Um mergulho, a pedra ainda morna, alguém que se aproxima para ver o mesmo sol cair. O mundo inteiro já desejou este fim de tarde. Você só precisa de três minutos a pé.",
      "It rises slowly, wets your feet, draws back, returns. At Arpoador the body learns that rhythm quickly. A dive, the rock still warm, someone moving closer to watch the same sun go down. The whole world has longed for this late afternoon. You are only a three-minute walk away.",
      "Sube despacio, moja los pies, retrocede, vuelve. En el Arpoador el cuerpo aprende rápido ese ritmo. Un chapuzón, la piedra todavía tibia, alguien que se acerca para ver caer el mismo sol. El mundo entero deseó alguna vez este atardecer. Tú solo necesitas tres minutos a pie.")
  },
  capitulos: [
    { forma: "duo", fotos: ["mulher","capa"], k: T("Maré alta", "High tide", "Marea alta"), t: T("Azul na água. Azul na fachada.", "Blue in the water. Blue on the façade.", "Azul en el agua. Azul en la fachada."),
      p: T("A Cité Arquitetura desenhou o vai e vem das marés: planos que avançam, varandas com cor no teto, um volume de azuis no térreo. A cada passo na calçada o prédio se revela um pouco mais. Como tudo o que é bom, ele não se mostra de uma vez.",
        "Cité Arquitetura drew the coming and going of the tides: planes that step forward, balconies with coloured ceilings, a volume of blues at street level. With each step along the pavement the building reveals a little more. Like all good things, it does not show itself at once.",
        "Cité Arquitetura dibujó el ir y venir de las mareas: planos que avanzan, balcones con color en el techo, un volumen de azules en la planta baja. A cada paso el edificio se revela un poco más. Como todo lo bueno, no se muestra de una vez.") },
    { forma: "cheia", fotos: ["piscina"], k: T("O rooftop", "The rooftop", "El rooftop"), t: T("A noite cai. A água continua acesa.", "Night falls. The water stays lit.", "Cae la noche. El agua sigue encendida."),
      p: T("Pedra clara, jardim, luz baixa. Lá no alto, a piscina guarda o calor do dia e a conversa perde a pressa. Com 22 unidades no prédio, o rooftop é um segredo dividido entre poucos.",
        "Pale stone, greenery, low light. Up here the pool holds the warmth of the day and conversation loses its hurry. With 22 homes in the building, the rooftop is a secret shared by few.",
        "Piedra clara, jardín, luz baja. En lo alto, la piscina guarda el calor del día y la charla pierde la prisa. Con 22 unidades en el edificio, el rooftop es un secreto compartido entre pocos.") },
    { forma: "lado", fotos: ["lounge","hall"], k: T("A memória", "The memory", "La memoria"), t: T("Aqui já se jogou bridge até tarde", "They once played bridge here until late", "Aquí se jugó al bridge hasta tarde"),
      p: T("Por muitos anos este endereço abrigou um clube de bridge. O lounge traz essa boemia de volta: sofá sinuoso, luminárias baixas, a penumbra certa. As cartas saíram da mesa. O jogo de olhares ficou.",
        "For many years this address was home to a bridge club. The lounge brings that bohemian spirit back: a curving sofa, low pendant lamps, just the right half-light. The cards have left the table. The exchange of glances has stayed.",
        "Durante muchos años esta dirección albergó un club de bridge. El lounge trae de vuelta esa bohemia: sofá sinuoso, lámparas bajas, la penumbra justa. Las cartas dejaron la mesa. El juego de miradas se quedó.") },
    { forma: "lado", fotos: ["quarto","cozinha"], k: T("O studio", "The studio", "El studio"), t: T("De dia, sala. À noite, o resto da história.", "By day, a living room. By night, the rest of the story.", "De día, sala. De noche, el resto de la historia."),
      p: T("A cozinha se esconde atrás das portas. A cama se recolhe no armário e volta quando você quiser. No projeto do decorado, cada metro muda de papel conforme a hora. Para morar, para receber ou para deixar a chave com quem veio de longe.",
        "The kitchen hides behind doors. The bed folds into the cupboard and returns whenever you like. In the show-flat design, every metre changes role with the hour. To live in, to host in, or to hand the key to someone who came from far away.",
        "La cocina se esconde detrás de las puertas. La cama se guarda en el armario y vuelve cuando quieras. En el proyecto decorado, cada metro cambia de papel según la hora. Para vivir, para recibir o para dejarle la llave a quien vino de lejos.") }
  ],
  frase: { foto: "silhuetas", t: T("Arpoador, o encontro das marés.", "Arpoador, where the tides meet.", "Arpoador, el encuentro de las mareas.") },
  escassez: {
    t: T("Restam dois nomes na lista.", "Two are left on the list.", "Quedan dos en la lista."),
    p: T("O prédio inteiro tem 22 unidades: 19 studios e 3 duplex. A tabela de dezembro traz apenas duas, o studio 604 e o duplex 602. Não há segunda torre nem próxima fase. Quando essas duas saírem da lista, resta esperar que alguém queira vender. E quem tem o Arpoador na porta raramente quer.",
      "The whole building has 22 homes: 19 studios and 3 duplexes. The December list shows just two, studio 604 and duplex 602. There is no second tower and no next phase. Once those two leave the list, all that is left is waiting for someone to sell. And people with Arpoador at their door rarely want to.",
      "Todo el edificio tiene 22 unidades: 19 studios y 3 dúplex. La lista de diciembre trae solo dos, el studio 604 y el dúplex 602. No hay segunda torre ni próxima etapa. Cuando esas dos salgan de la lista, solo queda esperar a que alguien quiera vender. Y quien tiene el Arpoador en la puerta rara vez quiere."),
    itens: [["22", T("unidades no prédio", "homes in the building", "unidades en el edificio")], ["2", T("na tabela de dezembro", "on the December list", "en la lista de diciembre")], ["1", T("duplex disponível", "duplex available", "dúplex disponible")]]
  },
  investir: {
    t: T("O endereço que o turista já procura.", "The address travellers already look for.", "La dirección que el turista ya busca."),
    p: [
      T("O book prevê a Lobie, especializada em aluguel por temporada: anúncio, check-in, limpeza e prestação de contas pelo aplicativo.", "The brochure provides for Lobie, a short-stay specialist: listing, check-in, cleaning and reporting through an app.", "El book prevé a Lobie, especializada en alquiler temporario: anuncio, check-in, limpieza y rendición de cuentas por aplicación."),
      T("O estudo da Lobie para os studios trabalha com diária média de R$ 578. É estimativa, não garantia: use o simulador abaixo com os seus números.", "Lobie's study for the studios assumes an average nightly rate of R$ 578. It is an estimate, not a guarantee: try your own numbers in the simulator below.", "El estudio de Lobie para los studios parte de una tarifa media de R$ 578 por noche. Es una estimación, no una garantía: usa el simulador con tus propios números."),
      T("Fluxo curto: 30% até fev/2027 e 70% em mar/2027, com financiamento sujeito a análise do banco.", "Short payment plan: 30% by Feb 2027 and 70% in Mar 2027, with a mortgage subject to bank approval.", "Plan corto: 30% hasta feb 2027 y 70% en mar 2027, con financiación sujeta a aprobación del banco.")
    ]
  },
  fim: { t: T("A maré volta. A unidade, não.", "The tide returns. The home does not.", "La marea vuelve. La unidad, no."), p: T("Studio 604 ou duplex 602? Conte ao Rafael e ele confirma a disponibilidade.", "Studio 604 or duplex 602? Tell Rafael and he will confirm availability.", "¿Studio 604 o dúplex 602? Cuéntale a Rafael y él confirma la disponibilidad.") },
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
  tema: { classe: "arti", escuro: "#2F5558", acento: "#D9B183", tinta: "#263F41", realce: "#3C686B", papel: "#F5F2EE", papel2: "#E7DFD5", claro: "#FBF8F4",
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
      p: T("Do rooftop, o verde das copas encosta no azul do Atlântico. A água na altura do peito, o sol nas costas, o mundo lá embaixo. Alguns lugares a gente visita. Este a gente deseja.",
        "From the rooftop, green treetops meet the blue Atlantic. Water at your chest, sun on your back, the world down below. Some places you visit. This one you desire.",
        "Desde el rooftop, el verde de las copas toca el azul del Atlántico. El agua a la altura del pecho, el sol en la espalda, el mundo allá abajo. Algunos lugares se visitan. Este se desea.") },
    { forma: "lado", fotos: ["up","varanda"], k: T("O íntimo", "The intimate", "Lo íntimo"), t: T("Acordar devagar é uma forma de riqueza", "Waking slowly is a form of wealth", "Despertar despacio es una forma de riqueza"),
      p: T("A luz passa pelas ripas e se deita na cama antes de você levantar. Studios Design, apartamentos de um quarto, Up Studios e Coberturas Lineares, de 36 a 72 m². Poucos metros, todos com intenção.",
        "Light slips through the slats and lies on the bed before you rise. Design Studios, one-bedroom apartments, Up Studios and Linear Penthouses, from 36 to 72 m². Few metres, all of them deliberate.",
        "La luz pasa entre las lamas y se acuesta en la cama antes de que te levantes. Studios Design, apartamentos de un dormitorio, Up Studios y Penthouses Lineales, de 36 a 72 m². Pocos metros, todos con intención.") }
  ],
  frase: { foto: "chapeu", t: T("A arte que se habita não se repete.", "Art you can live in is never repeated.", "El arte que se habita no se repite.") },
  escassez: {
    t: T("Obra de arte não tem segunda tiragem.", "A work of art has no second edition.", "Una obra de arte no tiene segunda edición."),
    p: T("São 52 apartamentos na esquina da General Artigas com a San Martin. A tabela de dezembro traz 19. Entre eles, uma única cobertura. Quem coleciona arte sabe: a peça certa não espera a segunda visita.",
      "There are 52 apartments on the corner of General Artigas and San Martin. The December list shows 19. Among them, a single penthouse. Art collectors know it: the right piece does not wait for a second visit.",
      "Son 52 apartamentos en la esquina de General Artigas y San Martin. La lista de diciembre trae 19. Entre ellos, un único penthouse. Quien colecciona arte lo sabe: la pieza justa no espera una segunda visita."),
    itens: [["52", T("apartamentos no total", "apartments in total", "apartamentos en total")], ["19", T("na tabela de dezembro", "on the December list", "en la lista de diciembre")], ["1", T("cobertura na tabela", "penthouse on the list", "penthouse en la lista")]]
  },
  investir: {
    t: T("Um ativo que as pessoas querem fotografar, habitar e disputar", "An asset people want to photograph, inhabit and compete for", "Un activo que la gente quiere fotografiar, habitar y disputar"),
    p: [
      T("Parceria prevista com gestora de short stay, para quem quer renda sem operar.", "Planned partnership with a short-stay manager, for income without running it yourself.", "Alianza prevista con una gestora de short stay, para quien quiere renta sin operar."),
      T("Entrega em outubro de 2028, a data mais próxima entre os lançamentos desta seleção com prazo publicado.", "Completion in October 2028, the earliest dated among the off-plan projects in this selection.", "Entrega en octubre de 2028, la más cercana entre los proyectos en pozo con fecha de esta selección."),
      T("Durante a obra você paga 35% do valor. O saldo vence em nov/2028.", "During construction you pay 35% of the price. The balance falls due in Nov 2028.", "Durante la obra pagas el 35% del valor. El saldo vence en nov 2028.")
    ]
  },
  fim: { t: T("Assine embaixo da sua obra.", "Sign your name under the work.", "Firma debajo de tu obra."), p: T("Peça a tabela e veja com o Rafael quais das unidades combinam com você.", "Ask for the price list and see with Rafael which units suit you.", "Pide la lista de precios y mira con Rafael qué unidades van contigo.") },
  legal: T("Memorial de incorporação de 20/03/2026, nº 596456, 2º Ofício de Registro de Imóveis. Alguns serviços são pagos por uso.",
    "Development filing of 20 Mar 2026, no. 596456, 2nd Real Estate Registry. Some services are pay-per-use.", "Memoria de incorporación del 20/03/2026, nº 596456, 2º Registro de Inmuebles. Algunos servicios se pagan por uso."),
  seo: { t: T("ARTi Leblon: studios e coberturas a 150 m da orla", "ARTi Leblon: studios and penthouses 150 m from the seafront", "ARTi Leblon: studios y penthouses a 150 m de la costa") }
},
/* --------------------------------------------------------------------- IPA */
{
  slug: "ipa", nome: "IPA", assinatura: "Studios Design", bairro: "Ipanema", status: "pronto",
  endereco: "Rua Prudente de Morais, 1.117, Ipanema", mapa: "Rua Prudente de Morais, 1117, Ipanema, Rio de Janeiro",
  incorporadora: "SIG", arquitetura: T("Arquitetura: Cité · Interiores: Studio Ro+Ca · Paisagismo: Embyá", "Architecture: Cité · Interiors: Studio Ro+Ca · Landscaping: Embyá", "Arquitectura: Cité · Interiores: Studio Ro+Ca · Paisajismo: Embyá"),
  entrega: T("Pronto, habite-se de nov/2025", "Ready, occupancy permit Nov 2025", "Terminado, habilitado en nov 2025"),
  tema: { classe: "ipa", escuro: "#123A48", acento: "#D8D0C5", tinta: "#17343E", realce: "#1D5A6E", papel: "#EFECE7", papel2: "#D9D3CA", claro: "#FFFFFF",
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
    p: T("Em Ipanema existe um ritual: quando o sol encosta na montanha, a praia aplaude. Do alto do IPA, você gira o corpo e o espetáculo continua. Mar de um lado, lagoa do outro, o Cristo e o Dois Irmãos no meio. A água da piscina bate na altura do peito. Não falta mais nada.",
      "Ipanema has a ritual: when the sun touches the mountain, the beach applauds. From the top of IPA you simply turn around and the show goes on. The sea on one side, the lagoon on the other, Christ and Dois Irmãos in between. The water rests at chest height. Nothing is missing.",
      "En Ipanema hay un ritual: cuando el sol toca la montaña, la playa aplaude. Desde lo alto del IPA, giras el cuerpo y el espectáculo continúa. El mar de un lado, la laguna del otro, el Cristo y el Dois Irmãos en el medio. El agua de la piscina llega a la altura del pecho. No falta nada.")
  },
  capitulos: [
    { forma: "duo", fotos: ["ondas","mergulho"], k: T("0º · O mar", "0º · The sea", "0º · El mar"), t: T("Acorde com a vista que o mundo inteiro sonha ter", "Wake up to the view the whole world dreams of", "Despierta con la vista que el mundo entero sueña tener"),
      p: T("O corpo flutua, o som some. Só a respiração e a linha do horizonte. Depois você atravessa a rua com a pele salgada, sobe e percebe que as férias dos outros são a sua terça-feira.",
        "The body floats, the sound disappears. Only your breath and the line of the horizon. Then you cross the street with salty skin, go up, and realise other people's holiday is your Tuesday.",
        "El cuerpo flota, el sonido desaparece. Solo la respiración y la línea del horizonte. Después cruzas la calle con la piel salada, subes y notas que las vacaciones de otros son tu martes.") },
    { forma: "cheia", fotos: ["piscina"], k: T("90º · A montanha", "90º · The mountain", "90º · La montaña"), t: T("A água termina onde o Dois Irmãos começa", "The water ends where Dois Irmãos begins", "El agua termina donde empieza el Dois Irmãos"),
      p: T("Rooftop com borda infinita, wet deck, saunas, hidro e bar. O lugar para chegar às quatro da tarde e só lembrar do relógio quando as luzes da lagoa se acendem.",
        "A rooftop with an infinity edge, wet deck, saunas, whirlpool and bar. Somewhere to arrive at four in the afternoon and only remember the time when the lagoon lights up.",
        "Rooftop con borde infinito, wet deck, saunas, hidromasaje y bar. El lugar para llegar a las cuatro de la tarde y recordar el reloj recién cuando se encienden las luces de la laguna.") },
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
    t: T("De 190, restam cinco.", "Out of 190, five are left.", "De 190, quedan cinco."),
    p: T("O IPA já está de pé. O elevador funciona, a piscina está cheia, a vista é esta mesma. Das 190 unidades do prédio, só 5 continuam livres no espelho de vendas. Quem espera a próxima fase espera em vão: não haverá próxima fase.",
      "IPA is already standing. The lift works, the pool is full, the view is exactly this one. Of the building's 190 units, only 5 are still available on the sales chart. There is no point waiting for the next phase: there will not be one.",
      "El IPA ya está en pie. El ascensor funciona, la piscina está llena, la vista es esta misma. De las 190 unidades del edificio, solo 5 siguen libres en el cuadro de ventas. No tiene sentido esperar la próxima etapa: no habrá próxima etapa."),
    itens: [["190", T("unidades no prédio", "units in the building", "unidades en el edificio")], ["5", T("livres", "available", "libres")], ["1", T("prédio, sem próxima fase", "building, no next phase", "edificio, sin próxima etapa")]]
  },
  investir: {
    t: T("Pronto para morar. Pronto para render.", "Ready to live in. Ready to earn.", "Listo para vivir. Listo para rendir."),
    p: [
      T("Sem espera de obra: o imóvel pode ser usado ou alugado logo após a entrega das chaves.", "No construction wait: the home can be used or rented as soon as you get the keys.", "Sin espera de obra: puedes usarlo o alquilarlo en cuanto recibas las llaves."),
      T("Studios acima de 80 m², metragem rara para essa tipologia em Ipanema.", "Studios above 80 m², a rare size for this type of home in Ipanema.", "Studios de más de 80 m², un tamaño poco común para esta tipología en Ipanema."),
      T("Fluxo curto: 25% de sinal e o saldo em jan/2027, com financiamento.", "Short payment plan: 25% down and the balance in Jan 2027, with a mortgage or your own funds.", "Plan corto: 25% de seña y el saldo en ene 2027, con financiación.")
    ]
  },
  fim: { t: T("A chave já existe. Falta a sua mão.", "The key already exists. It is only missing your hand.", "La llave ya existe. Falta tu mano."), p: T("Este você pode visitar. Combine com o Rafael e veja a vista ao vivo.", "This one you can visit. Arrange it with Rafael and see the view in person.", "Este lo puedes visitar. Coordina con Rafael y mira la vista en persona.") },
  legal: T("Memorial de incorporação nº 652496, de 11/4/2022, 5º Ofício de Registro de Imóveis.", "Development filing no. 652496 of 11 Apr 2022, 5th Real Estate Registry.", "Memoria de incorporación nº 652496, del 11/4/2022, 5º Registro de Inmuebles."),
  seo: { t: T("IPA Studios Design, Ipanema: studios prontos com rooftop 360º", "IPA Studios Design, Ipanema: ready studios with a 360º rooftop", "IPA Studios Design, Ipanema: studios terminados con rooftop 360º") }
},
/* --------------------------------------------------------------- OBA URCA */
{
  slug: "oba", nome: "OBA", assinatura: "Urca", bairro: "Urca", status: "pronto",
  endereco: "Rua Odílio Bacelar, 16, Urca", mapa: "Rua Odílio Bacelar, 16, Urca, Rio de Janeiro",
  incorporadora: "SIG", arquitetura: T("Arquitetura: Cité Arquitetura. Paisagismo: Embyá", "Architecture: Cité Arquitetura. Landscaping: Embyá", "Arquitectura: Cité Arquitetura. Paisajismo: Embyá"),
  entrega: T("Pronto (habite-se em março de 2026)", "Ready (occupancy permit March 2026)", "Terminado (habilitación en marzo de 2026)"),
  tema: { classe: "oba", escuro: "#06231F", acento: "#DDBB90", tinta: "#14302B", realce: "#855F35", papel: "#F6F0EC", papel2: "#EADFD8", claro: "#FAF4EC",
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
    { n: "76 m²", t: T("no maior deles", "in the largest of them", "en el más grande") }, { n: "0", t: T("meses de espera de obra", "months waiting for construction", "meses de espera de obra") }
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
    t: T("Quem mora na Urca vive em um estado de espírito.", "Living in Urca is a state of mind.", "Quien vive en Urca vive en un estado de ánimo."),
    p: T("Existe um Rio que fala baixo. Barcos balançando, casas claras sob a pedra, um copo gelado apoiado na mureta enquanto o céu passa do ouro ao vinho. Todo carioca sabe chegar. Quase nenhum consegue ficar. O bairro é pequeno, cercado de mar e de montanha, e guarda os seus endereços como quem guarda um segredo.",
      "There is a Rio that speaks softly. Boats swaying, pale houses beneath the rock, a cold glass resting on the sea wall while the sky turns from gold to wine. Every local knows how to get here. Almost none manage to stay. The neighbourhood is small, hemmed in by sea and mountain, and keeps its addresses the way one keeps a secret.",
      "Existe un Río que habla bajito. Barcos que se mecen, casas claras bajo la roca, una copa helada apoyada en la mureta mientras el cielo pasa del oro al vino. Todo carioca sabe llegar. Casi ninguno logra quedarse. El barrio es pequeño, rodeado de mar y montaña, y guarda sus direcciones como quien guarda un secreto.")
  },
  capitulos: [
    { forma: "duo", fotos: ["bondinho","poente"], k: T("O bairro", "The neighbourhood", "El barrio"), t: T("O charme de ontem, com a luz de hoje", "Yesterday's charm in today's light", "El encanto de ayer con la luz de hoy"),
      p: T("O bondinho sobe devagar, como subia nas fotos dos seus avós. O mundo inteiro atravessa o oceano para ver o Pão de Açúcar por uma tarde. Você vai vê-lo de chinelo, a caminho do pão.",
        "The cable car climbs slowly, just as it did in your grandparents' photographs. People cross oceans to see Sugarloaf for one afternoon. You will see it in flip-flops, on your way to buy bread.",
        "El teleférico sube despacio, como subía en las fotos de tus abuelos. El mundo entero cruza el océano para ver el Pan de Azúcar una tarde. Tú lo verás en ojotas, camino a la panadería.") },
    { forma: "cheia", texto: "esq", fotos: ["edificio"], k: T("A casa", "The house", "La casa"), t: T("O art déco e o contemporâneo em uma nota só", "Art deco and contemporary in a single note", "El art déco y lo contemporáneo en una sola nota"),
      p: T("De um lado, a casa preservada, com os detalhes originais restaurados. Do outro, um edifício novo que aprendeu com ela. Os vitrais da escada viraram azulejo, os gradis antigos inspiraram os novos. O projeto é da Cité Arquitetura, os jardins são da Embyá.",
        "On one side, the preserved house with its original details restored. On the other, a new building that learned from it. The stained glass of the staircase became tile; the old ironwork inspired the new. Architecture by Cité Arquitetura, gardens by Embyá.",
        "De un lado, la casa preservada, con sus detalles originales restaurados. Del otro, un edificio nuevo que aprendió de ella. Los vitrales de la escalera se volvieron azulejo, las rejas antiguas inspiraron las nuevas. El proyecto es de Cité Arquitetura, los jardines son de Embyá.") },
    { forma: "lado", fotos: ["studio101","grade"], k: T("O interior", "Inside", "El interior"), t: T("Piso de desenho antigo, manhã sem relógio", "Old patterned floors, mornings without a clock", "Piso de dibujo antiguo, mañana sin reloj"),
      p: T("Studios de 71 a 76 m², com varanda ou jardim próprio. O café passa, a porta fica aberta, o vento traz cheiro de mato e de mar. Tem tamanho de casa e a leveza de quem mora só com o que ama.",
        "Studios from 71 to 76 m², with a veranda or a private garden. Coffee brews, the door stays open, the breeze carries forest and sea. The size of a house, with the lightness of living only with what you love.",
        "Studios de 71 a 76 m², con galería o jardín propio. El café se hace, la puerta queda abierta, la brisa trae olor a selva y a mar. Tiene tamaño de casa y la liviandad de vivir solo con lo que amas.") },
    { forma: "cheia", texto: "esq", fotos: ["spa"], k: T("O corpo", "The body", "El cuerpo"), t: T("Uma pausa que começa na pele", "A pause that begins on the skin", "Una pausa que empieza en la piel"),
      p: T("Hidro, vapor, a pele ainda úmida sobre a madeira. Os azulejos foram desenhados só para o OBA, a partir dos vitrais da casa. Lá fora, as árvores da Odílio Bacelar fazem sombra. Ninguém está com pressa.",
        "Whirlpool, steam, skin still damp against the wood. The tiles were drawn exclusively for OBA, from the stained glass of the house. Outside, the trees of Odílio Bacelar cast their shade. No one is in a hurry.",
        "Hidromasaje, vapor, la piel todavía húmeda sobre la madera. Los azulejos fueron diseñados solo para OBA, a partir de los vitrales de la casa. Afuera, los árboles de Odílio Bacelar dan sombra. Nadie tiene apuro.") }
  ],
  frase: { foto: "barcos", t: T("O melhor lugar para viver é o seu.", "The best place to live is your own.", "El mejor lugar para vivir es el tuyo.") },
  escassez: {
    t: T("Vinte e nove já têm dono. Faltam três.", "Twenty-nine have owners. Three remain.", "Veintinueve ya tienen dueño. Faltan tres."),
    p: T("O prédio novo está todo vendido. Restam três studios, e os três ficam dentro da casa art déco: 101, 102 e 201. O imóvel é preservado por decreto. Não existe outra igual para esperar.",
      "The new building is completely sold. Three studios remain, all inside the art deco house: 101, 102 and 201. Protection by decree covers the property. There is no other like it to wait for.",
      "El edificio nuevo está todo vendido. Quedan tres studios, y los tres están dentro de la casa art déco: 101, 102 y 201. El inmueble está preservado por decreto. No hay otra igual que esperar."),
    itens: [["32", T("unidades no conjunto", "homes in the project", "unidades en el conjunto")], ["29", T("vendidas", "sold", "vendidas")], ["3", T("livres, na casa art déco", "available, in the art deco house", "libres, en la casa art déco")]]
  },
  investir: {
    t: T("Raro para morar. Raro para ter.", "Rare to live in. Rare to own.", "Raro para vivir. Raro para tener."),
    p: [
      T("Pronto: com a chave na mão, você mora, aluga ou guarda, sem esperar obra.", "Ready: with the key in hand you can live in it, let it or simply hold it, with no construction wait.", "Terminado: con la llave en la mano puedes vivir, alquilar o conservar, sin esperar obra."),
      T("Imóvel preservado, aos pés do Pão de Açúcar, um dos cartões-postais mais conhecidos do país.", "A protected property at the foot of Sugarloaf, one of the country's best-known landmarks.", "Inmueble preservado, a los pies del Pan de Azúcar, una de las postales más conocidas del país."),
      T("Fluxo curto: 30% de sinal e o saldo em jan/2027, com financiamento.", "Short payment plan: 30% down and the balance in Jan 2027, with a mortgage or your own funds.", "Plan corto: 30% de seña y el saldo en ene 2027, con financiación.")
    ]
  },
  fim: { t: T("O sol já vai se pôr. Venha ver de casa.", "The sun is about to set. Watch it from home.", "El sol ya va a ponerse. Míralo desde casa."), p: T("Este está pronto para visitar. Combine com o Rafael e conheça os três studios.", "This one is ready to visit. Arrange it with Rafael and see the three studios.", "Este está listo para visitar. Coordina con Rafael y conoce los tres studios.") },
  legal: T("Memorial de incorporação prenotado em 30/10/2023 sob o nº 371374, 3º Ofício de Registro de Imóveis. As três unidades da tabela não têm vaga de garagem. Conjunto preservado pelo Decreto 7451/88: a fachada não pode ser alterada.",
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
  tema: { classe: "ceu", escuro: "#4A2413", acento: "#F2A65E", tinta: "#4A2413", realce: "#A2431A", papel: "#F8ECD8", papel2: "#EFD9B7", claro: "#FFF8EC",
    titulo: "Italiana", corpo: "Montserrat Alternates", fontes: "Italiana&family=Montserrat+Alternates:wght@400;500;600;700" },
  tabela: T("dezembro de 2026", "December 2026", "diciembre de 2026"),
  precoDe: 600797, precoTipo: "de", totalUnidades: 96, simDiaria: 440,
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
    { forma: "duo", fotos: ["guinle","feira"], k: T("O bairro", "The neighbourhood", "El barrio"), t: T("O Rio que todo mundo ama acontece aqui", "The Rio everyone loves happens here", "El Río que todos aman sucede aquí"),
      p: T("Sombra de mangueira, chorinho na praça, pão saindo do forno. Laranjeiras tem a sofisticação de quem não faz esforço. O Parque Guinle fica a 850 metros, a feira da General Glicério é programa de sábado e o Maracanã, a Lapa e a praia estão sempre logo ali.",
        "The shade of mango trees, live choro in the square, bread fresh from the oven. Laranjeiras has the sophistication of those who never try too hard. Parque Guinle is 850 metres away, the General Glicério street market is a ritual, and Maracanã, Lapa and the beach are never far.",
        "Sombra de mangos, chorinho en la plaza, pan recién salido del horno. Laranjeiras tiene la sofisticación de quien no se esfuerza. El Parque Guinle está a 850 metros, la feria de General Glicério es un ritual, y el Maracaná, Lapa y la playa están siempre cerca.") },
    { forma: "cheia", fotos: ["mulher"], texto: "esq", k: T("O rooftop", "The rooftop", "El rooftop"), t: T("De braços abertos para o prazer", "Open arms to pleasure", "De brazos abiertos al placer"),
      p: T("A água escorre, o sol seca devagar. Piscina, deck molhado, bar, spa com sauna. Ninguém sobe com pressa. E quem sobe quase nunca quer descer.",
        "Water runs off, the sun dries you slowly. Pool, wet deck, bar, spa with sauna. No one comes up in a hurry. And hardly anyone wants to go back down.",
        "El agua resbala, el sol seca despacio. Piscina, deck húmedo, bar, spa con sauna. Nadie sube con prisa. Y casi nadie quiere bajar.") },
    { forma: "lado", fotos: ["lobby","podcast"], k: T("A chegada", "The arrival", "La llegada"), t: T("A essência do que é chegar em casa", "The essence of coming home", "La esencia de llegar a casa"),
      p: T("Uma árvore sob um círculo de luz, madeira curva, silêncio. A Feu Arquitetura renovou sem perder a essência e deixou espaço até para a sua voz: há um studio de podcast no prédio. Aqui, até as ideias encontram morada.",
        "A tree beneath a circle of light, curved timber, silence. Feu Arquitetura renewed the building without losing its essence and made room even for your voice, with a podcast studio. Here, even ideas find a home.",
        "Un árbol bajo un círculo de luz, madera curva, silencio. Feu Arquitetura renovó sin perder la esencia y dejó lugar hasta para tu voz, con un estudio de podcast. Aquí, hasta las ideas encuentran hogar.") },
    { forma: "cheia", fotos: ["capa"], k: T("Seis da tarde", "Six in the evening", "Seis de la tarde"), t: T("O Corcovado mergulha com você", "Corcovado takes the plunge with you", "El Corcovado se zambulle contigo"),
      p: T("O céu pega fogo, a montanha escurece, a piscina devolve tudo em dobro. É o tipo de cena que faz alguém atravessar um oceano. Você só atravessa o corredor e aperta o último andar.",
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
    itens: [["96", T("unidades no prédio", "homes in the building", "unidades en el edificio")], ["50", T("na tabela de dezembro", "on the December list", "en la lista de diciembre")], ["5", T("de 3 quartos na lista", "three-bedroom homes listed", "de 3 dormitorios en la lista")]]
  },
  investir: {
    t: T("A entrada mais leve da nossa seleção.", "The lightest way into our selection.", "La entrada más liviana de nuestra selección."),
    p: [
      T("Studios a partir de R$ 600.797, o menor valor entre os empreendimentos deste portal com preço divulgado.", "Studios from R$ 600,797, the lowest price among the projects on this site with published prices.", "Studios desde R$ 600.797, el menor valor entre los proyectos de este portal con precio publicado."),
      T("Até nov/2028 você paga 30% do valor, com 22 mensais que somam só 5%. O saldo de 70% fica para dez/2028.", "By Nov 2028 you pay 30% of the price, with 22 monthly payments adding up to just 5%. The 70% balance is due in Dec 2028.", "Hasta nov 2028 pagas el 30% del valor, con 22 mensuales que suman solo el 5%. El saldo del 70% queda para dic 2028."),
      T("O estudo da incorporadora para os studios trabalha com diária média de R$ 440. É estimativa, não garantia: use o simulador abaixo com os seus números.", "The developer's study for the studios assumes an average nightly rate of R$ 440. It is an estimate, not a guarantee: try your own numbers in the simulator below.", "El estudio de la desarrolladora para los studios parte de una tarifa media de R$ 440 por noche. Es una estimación, no una garantía: usa el simulador con tus propios números.")
    ]
  },
  fim: { t: T("O céu já está aberto. Suba.", "The sky is already open. Come up.", "El cielo ya está abierto. Sube."), p: T("Studio, 1, 2 ou 3 quartos? Conte ao Rafael o que você procura e receba as unidades da tabela.", "Studio, 1, 2 or 3 bedrooms? Tell Rafael what you are looking for and receive the units on the list.", "¿Studio, 1, 2 o 3 dormitorios? Cuéntale a Rafael qué buscas y recibe las unidades de la lista.") },
  legal: T("", "", ""),
  seo: { t: T("Céu Laranjeiras: studios a 3 quartos com rooftop para o Corcovado", "Céu Laranjeiras: studios to 3 bedrooms with a rooftop facing Corcovado", "Céu Laranjeiras: de studios a 3 dormitorios con rooftop al Corcovado") }
},
/* --------------------------------------------------------------------- HUM */
{
  slug: "hum", nome: "HUM", assinatura: "Humaitá", bairro: "Humaitá", status: "consulta",
  endereco: "Rua Humaitá, 52, Humaitá", mapa: "Rua Humaitá, 52, Humaitá, Rio de Janeiro",
  incorporadora: "TAO Empreendimentos", arquitetura: T("Arquitetura: Cité Arquitetura", "Architecture: Cité Arquitetura", "Arquitectura: Cité Arquitetura"),
  entrega: T("Sob consulta", "On request", "A consultar"),
  tema: { classe: "hum", escuro: "#1E2433", acento: "#DCC7AE", tinta: "#2A2430", realce: "#8E3A33", papel: "#F1E9DD", papel2: "#E2D2BC", claro: "#FBF5EB",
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
      p: T("Dois e três quartos, varanda larga, verde na janela. Os gardens passam dos 100 m² e têm área externa própria. É onde a noite começa na sala, e ninguém tem pressa de terminar.",
        "Two and three bedrooms, a wide balcony, green at the window. Some gardens exceed 100 m², with their own outdoor space. It is where the evening begins in the living room and no one is in a hurry to end it.",
        "Dos y tres dormitorios, balcón amplio, verde en la ventana. Hay gardens de más de 100 m², con área externa propia. Es donde la noche empieza en la sala y nadie tiene prisa por terminarla.") }
  ],
  frase: { foto: "panorama", t: T("Histórico. Único. Moderno.", "Historic. Unique. Modern.", "Histórico. Único. Moderno.") },
  escassez: {
    t: T("Só existe um casarão. Só existe um HUM.", "There is only one mansion. There is only one HUM.", "Existe una sola casona. Existe un solo HUM."),
    p: T("O Humaitá é pequeno, cercado por mata e lagoa, e quase todo construído. São 92 apartamentos em três blocos, um deles o próprio casarão. É o tipo de endereço que passa de pai para filho antes de chegar a um anúncio.",
      "Humaitá is small, ringed by forest and lagoon, and almost fully built. There are 92 apartments in three blocks, one of them the mansion itself. It is the kind of address handed down in the family before it ever reaches a listing.",
      "Humaitá es pequeño, rodeado de selva y laguna, y casi todo construido. Son 92 apartamentos en tres bloques, uno de ellos la propia casona. Es el tipo de dirección que pasa de padres a hijos antes de llegar a un aviso."),
    itens: [["92", T("apartamentos no total", "apartments in total", "apartamentos en total")], ["3", T("blocos", "blocks", "bloques")], ["1", T("casarão", "mansion", "casona")]]
  },
  investir: {
    t: T("Patrimônio que se vive", "Wealth you can live in", "Patrimonio que se vive"),
    p: [
      T("Dois e três quartos no meio da Zona Sul: produto para família, que mora por muitos anos.", "Two and three bedrooms in the middle of the South Zone: homes for families who stay for years.", "Dos y tres dormitorios en el corazón de la Zona Sur: un producto para familias que se quedan muchos años."),
      T("Perto da Lagoa, do Jardim Botânico e de Botafogo, sem estar no agito de nenhum.", "Close to Lagoa, Jardim Botânico and Botafogo, away from the bustle of all three.", "Cerca de Lagoa, Jardim Botânico y Botafogo, sin el bullicio de ninguno."),
      T("Valores, disponibilidade e prazo são informados pelo consultor.", "Prices, availability and completion date are provided by the consultant.", "Valores, disponibilidad y plazo los informa el consultor.")
    ]
  },
  fim: { t: T("Suba os degraus. A casa é sua.", "Climb the steps. The house is yours.", "Sube los escalones. La casa es tuya."), p: T("Conte quantos quartos você procura. O Rafael confirma valores e disponibilidade.", "Tell us how many bedrooms you need. Rafael will confirm prices and availability.", "Cuéntanos cuántos dormitorios buscas. Rafael confirma valores y disponibilidad.") },
  legal: T("", "", ""),
  seo: { t: T("HUM Humaitá: 2 e 3 quartos com vista para o Cristo", "HUM Humaitá: 2 and 3 bedrooms with a view of Christ", "HUM Humaitá: 2 y 3 dormitorios con vista al Cristo") }
},
/* ----------------------------------------------------------- DIAS FERREIRA */
{
  slug: "dias-ferreira", nome: "Dias Ferreira", assinatura: "Leblon Studios", bairro: "Leblon", status: "vendido", alternativa: "lazur",
  endereco: "Rua Dias Ferreira, 618, Leblon", mapa: "Rua Dias Ferreira, 618, Leblon, Rio de Janeiro",
  incorporadora: "Brix", arquitetura: T("Arquitetura: A+ Arquitetura. Interiores: La Rous Studio. Curadoria de arte: Galeria Aura", "Architecture: A+ Arquitetura. Interiors: La Rous Studio. Art curation: Galeria Aura", "Arquitectura: A+ Arquitetura. Interiores: La Rous Studio. Curaduría de arte: Galeria Aura"),
  entrega: T("Julho de 2028", "July 2028", "Julio de 2028"),
  tema: { classe: "dias", escuro: "#3E3A34", acento: "#D3CDB4", tinta: "#2F2B26", realce: "#76552F", papel: "#ECE9E2", papel2: "#CFCBBC", claro: "#F7F5F0",
    titulo: "Syncopate", corpo: "Barlow", fontes: "Syncopate:wght@400;700&family=Barlow:wght@300;400;500;600" },
  tabela: null, precoDe: null, precoTipo: null, totalUnidades: 42,
  fotos: { capa: "noite", hero: "piscina2", final: "gourmet", rio: "palmeiras" },
  tipos: [ { id: "studio", nome: T("Studio"), area: "29–35 m²", preco: null }, { id: "1q", nome: T("Quarto e sala", "1 bedroom", "1 dormitorio"), area: "29–30 m²", preco: null }, { id: "double", nome: T("Double suíte", "Double suite", "Doble suite"), area: "41–58 m²", preco: null }, { id: "garden", nome: T("Garden"), area: "51–59 m²", preco: null }, { id: "2q", nome: T("2 quartos", "2 bedrooms", "2 dormitorios"), area: "42 m²", preco: null }, { id: "cobertura", nome: T("Cobertura linear", "Penthouse", "Penthouse"), area: "38–113 m²", preco: null } ],
  unidades: [], fluxo: [],
  plantas: [
    { src: "p-201", nome: T("Studio · 35 m²") }, { src: "p-306", nome: T("Quarto e sala · 30 m²", "1 bedroom · 30 m²", "1 dormitorio · 30 m²") }, { src: "p-505", nome: T("Double · 41 m²") }, { src: "p-207", nome: T("Double garden · 59 m²") }, { src: "p-803", nome: T("2 quartos · 42 m²", "2 bedrooms · 42 m²", "2 dormitorios · 42 m²") }, { src: "p-801", nome: T("Cobertura 801 · 55 m²", "Penthouse 801 · 55 m²", "Penthouse 801 · 55 m²") }, { src: "p-802", nome: T("Cobertura 802 · 82 m²", "Penthouse 802 · 82 m²", "Penthouse 802 · 82 m²") }, { src: "p-604", nome: T("Cobertura 604 · 113 m²", "Penthouse 604 · 113 m²", "Penthouse 604 · 113 m²") }
  ],
  numeros: [
    { n: "100%", t: T("vendido", "sold", "vendido") }, { n: "42", t: T("residências", "homes", "residencias") }, { n: "4", t: T("lojas no térreo", "street-level shops", "locales a la calle") }, { n: "2028", t: T("entrega prevista para julho", "completion due in July", "entrega prevista para julio") }
  ],
  galeria: ["fachada","jardins","piscina","studio","lobby","double","garden","terraco","ducha","academia","sauna","coworking","market","lavanderia","bicicletario","bar"],
  lazer: [
    T("Piscina no rooftop", "Rooftop pool", "Piscina en el rooftop"), T("Spa e banheira de imersão", "Spa and soaking tub", "Spa y bañera de inmersión"), T("Sauna"), T("Academia", "Gym", "Gimnasio"), T("Espaço gourmet com self bar", "Gourmet lounge with self bar", "Espacio gourmet con self bar"), T("Lobby com biblioteca", "Lobby with library", "Lobby con biblioteca"), T("Coworking"), T("Minimercado e maleiro", "Mini market and luggage room", "Minimercado y guardaequipaje"), T("Lavanderia 24 h", "24-hour laundry", "Lavandería 24 h"), T("Bicicletário", "Bike storage", "Bicicletero")
  ],
  perto: [[T("Praia do Leblon", "Leblon beach", "Playa de Leblon"), T("a poucos passos", "a few steps", "a pocos pasos")], [T("Metrô Antero de Quental", "Antero de Quental metro", "Metro Antero de Quental"), T("a pé", "walking distance", "a pie")], [T("CT Boucherie, Sushi Leblon, Celeiro", "CT Boucherie, Sushi Leblon, Celeiro", "CT Boucherie, Sushi Leblon, Celeiro"), T("na rua", "on the street", "en la calle")], [T("Livraria Argumento", "Argumento bookshop", "Librería Argumento"), T("na rua", "on the street", "en la calle")]],
  shortStay: true,
  claim: T("A rua mais desejada do Leblon já escolheu os seus donos.", "Leblon's most desired street has already chosen its owners.", "La calle más deseada de Leblon ya eligió a sus dueños."),
  resumo: T("42 residências e 4 lojas na Dias Ferreira, 618. Todas vendidas. Entre na lista de espera ou conheça outro endereço da Brix, a poucas quadras, perto do mar.",
    "42 homes and 4 shops at Rua Dias Ferreira, 618. All sold. Join the waiting list, or discover another Brix address, a few blocks away and close to the sea.",
    "42 residencias y 4 locales en Dias Ferreira, 618. Todo vendido. Entra en la lista de espera o conoce otra dirección de Brix, a pocas cuadras y cerca del mar."),
  abertura: {
    t: T("Algumas ruas a gente atravessa. Nesta, a gente fica.", "Some streets you cross. On this one, you stay.", "Algunas calles se cruzan. En esta, uno se queda."),
    p: T("Começa com um café que vira almoço. Depois uma vitrine, um encontro na calçada, uma taça que alguém insiste em pagar. Quando você percebe, já é noite, a rua está acesa e ninguém quer ir embora. As quarenta e duas residências já são de quem resolveu ficar.",
      "It begins with a coffee that turns into lunch. Then a shop window, a chance meeting on the pavement, a glass someone insists on paying for. Before you know it, it is night, the street is glowing and nobody wants to leave. All forty-two homes now belong to people who decided to stay.",
      "Empieza con un café que se vuelve almuerzo. Después una vidriera, un encuentro en la vereda, una copa que alguien insiste en pagar. Cuando te das cuenta es de noche, la calle está encendida y nadie quiere irse. Cuarenta y dos residencias ya son de quienes decidieron quedarse.")
  },
  capitulos: [
    { forma: "duo", fotos: ["mesa","vinho"], k: T("Gastronomia", "Food", "Gastronomía"), t: T("O jantar mora no térreo da sua vida", "Dinner lives downstairs", "La cena vive en la planta baja de tu vida"),
      p: T("CT Boucherie, Sushi Leblon, Celeiro, Belmonte. Do restaurante premiado ao bar de esquina, tudo a passos de casa. Você desce sem reserva, volta sem pressa, e o gosto do vinho sobe com você no elevador.",
        "CT Boucherie, Sushi Leblon, Celeiro, Belmonte. From award-winning restaurants to the corner bar, all steps from home. You go down without a booking, come back without hurrying, and the taste of wine rides up in the lift with you.",
        "CT Boucherie, Sushi Leblon, Celeiro, Belmonte. Del restaurante premiado al bar de la esquina, todo a pasos de casa. Bajas sin reserva, vuelves sin prisa, y el sabor del vino sube contigo en el ascensor.") },
    { forma: "cheia", fotos: ["irmaos"], k: T("O Leblon", "Leblon", "Leblon"), t: T("Entre o mar e a montanha", "Between the sea and the mountain", "Entre el mar y la montaña"),
      p: T("A poucos passos, a praia. No horizonte, o Dois Irmãos ficando dourado. É a luz que faz estranhos conversarem na areia e que traz gente do mundo inteiro para cá, ano após ano.",
        "A few steps away, the beach. On the horizon, the Dois Irmãos peaks turning gold. It is the light that makes strangers talk on the sand and brings people from all over the world here, year after year.",
        "A pocos pasos, la playa. En el horizonte, el Dois Irmãos volviéndose dorado. Es la luz que hace conversar a desconocidos en la arena y que trae gente de todo el mundo, año tras año.") },
    { forma: "cheia", fotos: ["piscina"], k: T("Rooftop"), t: T("No topo, o Leblon se revela", "At the top, Leblon reveals itself", "En lo alto, Leblon se revela"),
      p: T("A água acende antes das estrelas. Piscina, spa, sauna e banheira de imersão acima da copa das árvores, com vista para o Morro Dois Irmãos. O tipo de fim de tarde que se conta baixinho.",
        "The water lights up before the stars. Pool, spa, sauna and soaking tub above the treetops, with a view of the Dois Irmãos peaks. The kind of evening you describe in a whisper.",
        "El agua se enciende antes que las estrellas. Piscina, spa, sauna y bañera de inmersión sobre la copa de los árboles, con vista al Morro Dois Irmãos. El tipo de atardecer que se cuenta en voz baja.") },
    { forma: "lado", fotos: ["studio","double"], k: T("Por dentro", "Inside", "Por dentro"), t: T("Madeira escura, luz baixa, porta fechada", "Dark wood, low light, closed door", "Madera oscura, luz baja, puerta cerrada"),
      p: T("O La Rous Studio desenhou ambientes que abraçam: madeira, tons neutros, texturas que pedem a mão. Lá fora a rua continua. Aqui dentro, só vocês dois sabem que horas são.",
        "La Rous Studio designed rooms that hold you close: wood, neutral tones, textures that ask to be touched. Outside, the street carries on. In here, only the two of you know what time it is.",
        "La Rous Studio diseñó ambientes que abrazan: madera, tonos neutros, texturas que piden la mano. Afuera la calle sigue. Aquí dentro, solo ustedes dos saben qué hora es.") }
  ],
  frase: { foto: "homem", t: T("Quem chegou primeiro ficou com o pôr do sol.", "Those who came first kept the sunset.", "Quien llegó primero se quedó con el atardecer.") },
  escassez: {
    t: T("Vendido. Do térreo ao oitavo andar.", "Sold. From the street to the eighth floor.", "Vendido. De la planta baja al octavo piso."),
    p: T("As 42 residências e as 4 lojas têm dono. A lista de espera não garante uma unidade: se um proprietário decidir revender, o Rafael avisa você. E, na rua General Urquiza, o L'azur ainda está sendo escrito.",
      "All 42 homes and 4 shops have owners. The waiting list does not guarantee a unit: if an owner decides to resell, Rafael will let you know. And on Rua General Urquiza, L'azur is still being written.",
      "Las 42 residencias y los 4 locales tienen dueño. La lista de espera no garantiza una unidad: si un propietario decide revender, Rafael te avisa. Y en la calle General Urquiza, L'azur todavía se está escribiendo."),
    itens: [["42", T("residências vendidas", "homes sold", "residencias vendidas")], ["4", T("lojas vendidas", "shops sold", "locales vendidos")], ["0", T("unidades disponíveis", "units available", "unidades disponibles")]]
  },
  investir: {
    t: T("O que esta rua acaba de provar", "What this street has just proved", "Lo que esta calle acaba de demostrar"),
    p: [
      T("Tudo vendido bem antes da entrega, prevista para julho de 2028. Quando o endereço é raro, a decisão não espera a obra.", "Sold out well before completion, due in July 2028. When the address is rare, the decision does not wait for the building.", "Todo vendido mucho antes de la entrega, prevista para julio de 2028. Cuando la dirección es rara, la decisión no espera la obra."),
      T("O estudo da operadora Charlie (nov/2025) aponta diárias médias de R$ 553 a R$ 855 na região para studios e quarto e sala de padrão superior e luxo. Fonte: AirDNA. É dado histórico, sem garantia de rentabilidade.", "The study by operator Charlie (Nov 2025) shows average nightly rates of R$553 to R$855 in the area for upscale and luxury studios and one-bedrooms. Source: AirDNA. Historical data, with no guarantee of returns.", "El estudio de la operadora Charlie (nov/2025) indica tarifas medias de R$ 553 a R$ 855 por noche en la zona para studios y un dormitorio de categoría superior y lujo. Fuente: AirDNA. Dato histórico, sin garantía de rentabilidad."),
      T("Perdeu este? O L'azur, da mesma Brix, fica na General Urquiza, 16, com vista para o mar em todas as unidades.", "Missed this one? L'azur, also by Brix, is at General Urquiza, 16, with a sea view from every home.", "¿Te perdiste este? L'azur, también de Brix, está en General Urquiza, 16, con vista al mar en todas las unidades.")
    ]
  },
  fim: { t: T("Da próxima vez, chegue antes.", "Next time, arrive first.", "La próxima vez, llega antes."), p: T("Deixe seu contato. O Rafael avisa se surgir uma revenda aqui e conta o que ainda está disponível no Leblon.", "Leave your details. Rafael will let you know if a resale comes up here, and tell you what is still available in Leblon.", "Deja tu contacto. Rafael te avisa si surge una reventa aquí y te cuenta qué sigue disponible en Leblon.") },
  legal: T("Empreendimento 100% vendido, conforme quadro de disponibilidade da incorporadora de 21/12/2026.", "Project 100% sold, according to the developer's availability chart of 21 December 2026.", "Proyecto 100% vendido, según el cuadro de disponibilidad de la desarrolladora del 21/12/2026."),
  seo: { t: T("Dias Ferreira Leblon Studios: 100% vendido, lista de espera", "Dias Ferreira Leblon Studios: sold out, waiting list", "Dias Ferreira Leblon Studios: 100% vendido, lista de espera") }
  /* Fontes: book digital PT, ficha técnica, quadro de disponibilidade (21/12/2026) e estudo Charlie (27/11/2025), pasta da Brix. Para reabrir vendas: trocar status. */
}
];
