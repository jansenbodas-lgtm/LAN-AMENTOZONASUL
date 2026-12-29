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
    { id: "studio", nome: T("Studio"), area: "39–50 m²", preco: 2132630 },
    { id: "double", nome: T("Double"), area: "81 m²", preco: 4377020 },
    { id: "garden", nome: T("Garden"), area: "49–88 m²", preco: null },
    { id: "cobertura", nome: T("Cobertura", "Penthouse", "Penthouse"), area: "67–72 m²", preco: null }
  ],
  unidades: [["201","studio",50.09,2795910],["202","studio",44.10,2575510],["204","studio",44.35,2680020],["304","studio",44.35,2800050],["306","studio",44.42,2897320],["309","studio",41.13,2159540],["401","studio",50.09,2984240],["404","studio",44.35,2860070],["507","double",81.17,4377020],["601","studio",50.09,3141520],["707","double",81.17,4715380],["708","studio",39.95,2132630],["804","studio",44.35,3251200],["901","studio",50.09,3518170]],
  fluxo: [
    { pct: 12, nome: T("Sinal", "Down payment", "Seña") }, { pct: 3, nome: T("3 parcelas de 1%", "3 instalments of 1%", "3 cuotas de 1%") }, { pct: 15, nome: T("26 mensais", "26 monthly payments", "26 mensuales") },
    { pct: 5, nome: T("4 semestrais", "4 half-yearly payments", "4 semestrales") }, { pct: 4, nome: T("Parcela única", "Single payment", "Cuota única") },
    { pct: 60, nome: T("Financiamento, ago/2029", "Balance / mortgage, Aug 2029", "Saldo / financiación, ago 2029") }, { pct: 1, nome: T("Parcela final", "Final payment", "Cuota final") }
  ],
  plantas: [
    { src: "p-studio-202", nome: T("Studio · final 02", "Studio · stack 02", "Studio · línea 02") }, { src: "p-studio-308", nome: T("Studio · final 08", "Studio · stack 08", "Studio · línea 08") },
    { src: "p-double-307", nome: T("Double · final 07", "Double · stack 07", "Double · línea 07") }, { src: "p-garden-208", nome: T("Garden · 208") },
    { src: "p-cob-1001", nome: T("Cobertura · 1001", "Penthouse · 1001", "Penthouse · 1001") }, { src: "p-cob-1002", nome: T("Cobertura · 1002", "Penthouse · 1002", "Penthouse · 1002") }
  ],
  numeros: [
    { n: "Nº 16", t: T("na quadra da praia de Ipanema", "on Ipanema's beach block", "en la cuadra de la playa de Ipanema") }, { n: "74", t: T("suítes no prédio inteiro", "suites in the whole building", "suites en todo el edificio") },
    { n: "14", t: T("unidades na tabela de dezembro", "units on the December price list", "unidades en la lista de diciembre") }, { n: "2029", t: T("entrega prevista em junho", "completion expected in June", "entrega prevista en junio") }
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
      p: T("Lençol branco, madeira, a varanda filtrando o sol da manhã. Studios de 39 a 50 m² e Doubles de 81 m², com projeto Bernardes. Desenho de hotel, alma de casa, escritura no seu nome.",
        "White sheets, timber, a balcony filtering the morning sun. Studios from 39 to 50 m² and 81 m² Doubles, designed by Bernardes. The design of a hotel, the soul of a home, the deed in your name.",
        "Sábanas blancas, madera, el balcón filtrando el sol de la mañana. Studios de 39 a 50 m² y Doubles de 81 m², con proyecto de Bernardes. Diseño de hotel, alma de casa, escritura a tu nombre.") }
  ],
  frase: { foto: "canga", t: T("Mais do que um endereço, um destino internacional.", "More than an address, an international destination.", "Más que una dirección, un destino internacional.") },
  escassez: {
    t: T("Ondas voltam. Unidades, não.", "Waves come back. Units do not.", "Las olas vuelven. Las unidades, no."),
    p: T("São 74 suítes na quadra da praia. Na tabela de dezembro constam 14. Dessas, só 2 são Doubles. A quadra da praia de Ipanema já está construída: para nascer um prédio aqui, outro precisa sair. É por isso que quase nunca acontece.",
      "There are 74 suites on the beach block. The December price list shows 14. Of those, only 2 are Doubles. Ipanema's beach block is already built: for a new building to rise, another has to go. That is why it almost never happens.",
      "Son 74 suites en la cuadra de la playa. En la lista de diciembre figuran 14. De esas, solo 2 son Doubles. La cuadra de la playa de Ipanema ya está construida: para que nazca un edificio, otro tiene que salir. Por eso casi nunca sucede."),
    itens: [["74", T("suítes no total", "suites in total", "suites en total")], ["14", T("na tabela de dezembro", "on the December list", "en la lista de diciembre")], ["2", T("Doubles na tabela", "Doubles on the list", "Doubles en la lista")]]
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
  unidades: [["201","studio",85.24,3535947],["410","studio",84.16,3259614],["509","studio",81.49,3179412],["710","studio",84.16,4302249],["802","studio",82.23,3689098],["902","studio",82.23,3781809]],
  fluxo: [ { pct: 25, nome: T("Sinal", "Down payment", "Seña") }, { pct: 74.5, nome: T("Financiamento, jan/2027", "Balance / mortgage, Jan 2027", "Saldo / financiación, ene 2027") }, { pct: 0.5, nome: T("Parcela final", "Final payment", "Cuota final") } ],
  plantas: [ { src: "p-01-10", nome: T("Studio · finais 01 e 10", "Studio · stacks 01 and 10", "Studio · líneas 01 y 10") }, { src: "p-02-09", nome: T("Studio · finais 02 e 09", "Studio · stacks 02 and 09", "Studio · líneas 02 y 09") } ],
  numeros: [
    { n: "360º", t: T("mar, lagoa e montanha", "sea, lagoon and mountains", "mar, laguna y montaña") }, { n: "6", t: T("unidades na tabela de dezembro", "units on the December price list", "unidades en la lista de diciembre") },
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
    t: T("De 190, seis na tabela.", "Out of 190, six on the list.", "De 190, seis en la lista."),
    p: T("O IPA já está de pé. O elevador funciona, a piscina está cheia, a vista é esta mesma. Das 190 unidades do prédio, 6 constam na tabela de dezembro. Quem espera a próxima fase espera em vão: não haverá próxima fase.",
      "IPA is already standing. The lift works, the pool is full, the view is exactly this one. Of the building's 190 units, 6 appear on the December list. There is no point waiting for the next phase: there will not be one.",
      "El IPA ya está en pie. El ascensor funciona, la piscina está llena, la vista es esta misma. De las 190 unidades del edificio, 6 figuran en la lista de diciembre. No tiene sentido esperar la próxima etapa: no habrá próxima etapa."),
    itens: [["190", T("unidades no prédio", "units in the building", "unidades en el edificio")], ["6", T("na tabela de dezembro", "on the December list", "en la lista de diciembre")], ["1", T("prédio, sem próxima fase", "building, no next phase", "edificio, sin próxima etapa")]]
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
}
];
