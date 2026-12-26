export const languages = ["fr", "en", "es", "eu"];
export const names = ["Français", "English", "Español", "Euskara"];
export const localize = (lang: string) => (s: string) =>
  s.split("|")[languages.indexOf(lang)] ?? s.split("|")[0];
export const root = (lang: string) =>
  import.meta.env.BASE_URL + (lang === "fr" ? "" : lang + "/");
export const navigation = [
  ["", "Accueil|Home|Inicio|Hasiera"],
  ["particulier/", "Particuliers|Personal|Particulares|Norbanakoak"],
  ["pro/", "Professionnels|Business|Empresas|Enpresak"],
  ["conseils/", "Conseils|Guides|Consejos|Gidak"],
  ["a-propos/", "La boutique|Shop|Tienda|Denda"],
  ["contact/", "Contact|Contact|Contacto|Kontaktua"],
];
export const titles: Record<string, string> = Object.fromEntries([
  ...navigation,
  ["pro/website/", "Création de sites web|Web design|Diseño web|Webguneak"],
  ["privacy/", "Confidentialité|Privacy|Privacidad|Pribatutasuna"],
  [
    "camino/",
    "Sur le chemin de Saint-Jacques|Camino de Santiago|Camino de Santiago|Donejakue bidean",
  ],
]);
export const services = [
  {
    slug: "reparation-ordinateur",
    name: "Réparation informatique|Computer repair|Reparación de ordenadores|Ordenagailuen konponketa",
    intro:
      "Votre PC ralentit, se fige ou refuse de démarrer ? Apportez le chargeur et notez le dernier message affiché.|Is your computer slow, frozen or unable to start? Bring its charger and the last error message.|¿Su ordenador va lento, se bloquea o no arranca? Traiga el cargador y el último mensaje de error.|Ordenagailua motel dabil edo ez da pizten? Ekarri kargagailua eta idatzi azken errore-mezua.",
    steps: [
      "Signalez les fichiers importants avant le diagnostic.|Tell us which files matter before diagnosis.|Indique qué archivos son importantes antes del diagnóstico.|Esan zein fitxategi diren garrantzitsuak diagnostikoa egin aurretik.",
      "Nous examinons le démarrage, le stockage et les logiciels concernés.|We check startup, storage and affected software.|Revisamos el arranque, el almacenamiento y los programas afectados.|Abioa, biltegiratzea eta programak aztertuko ditugu.",
      "Comparez les options de réparation, de récupération et de transfert.|Compare repair, recovery and transfer options.|Compare las opciones de reparación, recuperación y traslado de datos.|Alderatu konponketa eta datuak berreskuratzeko edo lekualdatzeko aukerak.",
    ],
    question:
      "Mes données sont-elles récupérables ?|Can you recover my files?|¿Se pueden recuperar mis archivos?|Fitxategiak berreskura daitezke?",
    answer:
      "Cela dépend de l’état du disque. Évitez de réinstaller le système avant de nous en parler.|It depends on the drive. Please speak to us before reinstalling the system.|Depende del disco. Consúltenos antes de reinstalar el sistema.|Diskoaren egoeraren arabera. Galdetu sistema berriz instalatu aurretik.",
  },
  {
    slug: "reparation-smartphone",
    name: "Réparation de téléphone|Phone repair|Reparación de móviles|Mugikorren konponketa",
    intro:
      "Écran fissuré, batterie fatiguée ou problème de charge ? La référence exacte du téléphone permet de vérifier les pièces compatibles.|Cracked glass, short battery life or trouble charging? We need the exact model to check parts.|¿Pantalla rota o problemas de carga? Necesitamos el modelo exacto para comprobar las piezas compatibles.|Pantaila hautsia edo kargatzeko arazoak? Eredu zehatza behar dugu pieza bateragarriak egiaztatzeko.",
    steps: [
      "Notez le modèle et sauvegardez vos photos si possible.|Note the model and back up your photos if possible.|Anote el modelo y guarde sus fotos si puede.|Idatzi modeloa eta egin argazkien kopia ahal bada.",
      "Décrivez le problème et précisez si le téléphone a subi un choc.|Describe the fault and any recent drop.|Describa el fallo y las posibles caídas.|Azaldu arazoa eta aipatu kolperik izan duen.",
      "Demandez quelles pièces sont disponibles et vérifiez les fonctions concernées au retrait.|Ask which parts are available and test the affected features at collection.|Pregunte por los repuestos y pruebe las funciones al recoger el móvil.|Galdetu ordezko piezez eta probatu funtzioak mugikorra hartzean.",
    ],
    question:
      "Faut-il apporter le câble ?|Should I bring the cable?|¿Traigo el cable?|Kablea ekarri behar dut?",
    answer:
      "Oui, pour une panne de charge, apportez le câble et l’adaptateur habituels.|For charging faults bring your usual cable and adapter.|Para problemas de carga, traiga el cable y el adaptador habituales.|Karga arazoetarako, ekarri ohiko kablea eta egokigailua.",
  },
  {
    slug: "internet-fibre",
    name: "Internet, fibre et Wi-Fi|Internet, fibre & Wi-Fi|Internet, fibra y wifi|Internet, zuntza eta wifia",
    intro:
      "Une connexion lente dans une seule pièce ? Un déménagement ? Nous distinguons le problème de ligne de la couverture Wi-Fi.|Slow in one room or moving house? We help distinguish a line issue from a Wi-Fi coverage problem.|¿Mala conexión en una habitación o cambio de domicilio? Diferenciamos los problemas de línea y de cobertura wifi.|Konexio motela gela batean edo etxe aldaketa? Linearen eta wifi estalduraren arazoak bereizten ditugu.",
    steps: [
      "Préparez votre adresse et la référence de votre box.|Bring your address and router model.|Indique la dirección y el modelo del rúter.|Ekarri helbidea eta bideratzailearen modeloa.",
      "Comparez les offres disponibles et les équipements nécessaires.|Compare available plans and equipment.|Compare las tarifas disponibles y los equipos necesarios.|Konparatu eskaintzak eta behar diren gailuak.",
      "Organisez l’installation et la connexion de vos appareils à domicile.|Arrange installation and device setup at home.|Organice la instalación y la conexión de sus equipos en casa.|Antolatu etxeko instalazioa eta gailuen konexioa.",
    ],
    question:
      "La fibre arrive-t-elle chez moi ?|Is fibre available at home?|¿Llega la fibra a mi domicilio?|Zuntza badut etxean?",
    answer:
      "La disponibilité se vérifie à l’adresse exacte, numéro et bâtiment compris.|We check your full address, including building and number.|Se comprueba con la dirección completa, incluido el edificio y número.|Helbide osoarekin egiaztatzen dugu, eraikina eta zenbakia barne.",
  },
  {
    slug: "telephonie",
    name: "Forfaits mobiles|Mobile plans|Tarifas móviles|Mugikorreko tarifak",
    intro:
      "Choisissez un forfait ou une carte prépayée selon vos appels, vos données et vos passages en Espagne.|Choose a plan or prepaid SIM based on calls, data and travel into Spain.|Elija contrato o prepago según llamadas, datos y viajes a Francia.|Hautatu tarifa edo aurreordainketa deien, datuen eta mugaz gaindiko bidaien arabera.",
    steps: [
      "Repérez votre consommation mensuelle sur la dernière facture.|Check monthly usage on your latest bill.|Consulte el consumo mensual en su factura.|Begiratu hileko kontsumoa azken fakturan.",
      "Comparez couverture, engagement, prix après promotion et itinérance.|Compare coverage, minimum term, regular price and roaming.|Compare cobertura, permanencia, precio final e itinerancia.|Alderatu estaldura, iraupena, ohiko prezioa eta ibiltaritza.",
      "Demandez de l’aide pour activer la carte et transférer vos contacts.|Ask for help activating the SIM and moving contacts.|Pida ayuda para activar la SIM y pasar sus contactos.|Eskatu laguntza SIM txartela aktibatzeko eta kontaktuak pasatzeko.",
    ],
    question:
      "Que prévoir pour un voyage ?|What about travel?|¿Y para viajar?|Zer behar dut bidaiatzeko?",
    answer:
      "Vérifiez les pays inclus, le volume de données à l’étranger et la durée de validité.|Check countries, roaming data and expiry dates.|Compruebe los países incluidos, los datos en el extranjero y la caducidad.|Begiratu herrialdeak, atzerriko datuak eta indarraldia.",
  },
  {
    slug: "maintenance-informatique",
    name: "Maintenance informatique|Business IT support|Mantenimiento informático|Mantentze informatikoa",
    intro:
      "Commerces, associations et collectivités, préparons ensemble le renouvellement ou le dépannage de vos postes.|We help businesses, associations and local authorities repair or replace workstations.|Ayudamos a comercios, asociaciones y administraciones a reparar o renovar sus equipos.|Denda, elkarte eta erakundeei lanpostuak konpontzen edo berritzen laguntzen diegu.",
    steps: [
      "Listez postes, logiciels métier et imprimantes.|List computers, business software and printers.|Enumere equipos, programas e impresoras.|Zerrendatu ordenagailuak, programak eta inprimagailuak.",
      "Identifions les tâches bloquées, les accès partagés et les sauvegardes disponibles.|Identify blocked tasks, shared access and available backups.|Identifiquemos las tareas bloqueadas, los accesos y las copias disponibles.|Zehaztu ezin diren lanak, sarbideak eta babeskopiak.",
      "Planifions les interventions sur site et la remise en service selon vos priorités.|Plan on-site work and recovery around your priorities.|Planifiquemos la intervención y la puesta en marcha por prioridad.|Antolatu tokiko lana eta berrabiaraztea lehentasunen arabera.",
    ],
    question:
      "Pouvez-vous intervenir sur place ?|Do you visit our premises?|¿Trabajan en nuestras instalaciones?|Bertara etortzen zarete?",
    answer:
      "Indiquez votre commune, les contraintes d’accès et les horaires possibles pour confirmer le déplacement.|Tell us the town, access requirements and possible times to confirm a visit.|Indique localidad, acceso y horarios para confirmar la visita.|Eman herria, sarbidea eta ordutegiak bisita baieztatzeko.",
  },
  {
    slug: "formation",
    name: "Formation informatique|Computer lessons|Formación informática|Informatika ikastaroak",
    intro:
      "Apprendre à classer ses photos, gérer ses e-mails ou préparer une feuille de calcul, sur ses propres exemples.|Learn to organise photos, manage email or build a spreadsheet with your own examples.|Aprenda a ordenar fotos, gestionar el correo o crear una hoja de cálculo con ejemplos propios.|Ikasi argazkiak antolatzen, posta kudeatzen edo kalkulu orri bat sortzen zure adibideekin.",
    steps: [
      "Choisissez un objectif concret à atteindre.|Pick one practical goal.|Elija un objetivo concreto.|Aukeratu helburu zehatza.",
      "Précisez le matériel utilisé et votre niveau actuel.|Tell us your device and experience level.|Indique el dispositivo y su nivel.|Adierazi gailua eta zure maila.",
      "Convenons du format et des exercices à pratiquer ensuite.|Agree on the format and exercises to practise afterwards.|Acordemos el formato y los ejercicios de práctica.|Adostu formatua eta ondoren egin beharreko ariketak.",
    ],
    question:
      "Puis-je venir avec mon ordinateur ?|Can I bring my laptop?|¿Puedo traer mi portátil?|Nire ordenagailua ekar dezaket?",
    answer:
      "Oui, précisez le modèle avant la séance et pensez au chargeur.|Yes. Mention the model in advance and bring the charger.|Sí, indique el modelo antes de la sesión y traiga el cargador.|Bai, aurretik aipatu modeloa eta ekarri kargagailua.",
  },
];
for (const service of services)
  titles["services/" + service.slug + "/"] = service.name;
export const routes = Object.keys(titles);
