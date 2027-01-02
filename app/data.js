// Contenus de Dicta. Pour ajouter une dictée : copier un bloc et découper le texte
// en groupes de mots (comme le fait le professeur). La ponctuation est dictée automatiquement.
window.DICTEES = [
  // Chaque dictée : des phrases, chaque phrase découpée en groupes de 2 à 4 mots.
  // Règles du découpage : on ne sépare jamais un auxiliaire de son participe, un déterminant de son nom, ni une liaison.
  // « tableau » : les mots difficiles affichés avant la dictée, comme le professeur les écrit au tableau.
  // « audio » (facultatif) : fichiers de voix enregistrée ou générée, voir README.
  { id: 'marche', titre: "Le marché d'Adjamé", niveau: 'Facile', tableau: ['Adjamé', 'gbakas'], phrases: [
    ["Chaque samedi matin,", "ma grand-mère m'emmène", "au grand marché", "d'Adjamé."],
    ["Les étals débordent", "de mangues mûres,", "d'ignames", "et de piments rouges", "que les vendeuses", "ont soigneusement rangés", "dès l'aube."],
    ["Les cris", "des marchands,", "les klaxons", "des gbakas", "et les rires", "des enfants", "se mêlent", "dans une joyeuse cacophonie."],
    ["Ma grand-mère, elle,", "ne se laisse", "jamais impressionner :", "elle discute", "chaque prix", "avec une patience", "que j'admire."],
    ["« Un bon marché,", "me répète-t-elle,", "c'est celui", "où l'on repart", "content. »"]
  ]},
  { id: 'pluies', titre: 'La saison des pluies', niveau: 'Moyen', tableau: [], phrases: [
    ["Lorsque la saison", "des pluies arrive,", "le ciel s'assombrit", "en quelques minutes."],
    ["De lourds nuages gris", "s'amoncellent", "au-dessus du village", "et le vent", "fait plier", "les cocotiers."],
    ["Soudain,", "de grosses gouttes", "tambourinent", "sur les toits", "de tôle."],
    ["Les femmes se hâtent", "de rentrer le linge", "qu'elles avaient étendu", "le matin,", "tandis que les enfants,", "pieds nus,", "courent dans les flaques", "en poussant", "des cris de joie."],
    ["Quand l'orage", "s'est enfin calmé,", "la terre rouge", "exhale une odeur", "que chacun reconnaît."],
    ["Les paysans sourient :", "les récoltes", "seront bonnes", "cette année."]
  ]},
  { id: 'examen', titre: "Le jour de l'examen", niveau: 'BEPC', tableau: ['Aïcha'], phrases: [
    ["Le matin de l'examen,", "Aïcha s'est levée", "avant le chant du coq."],
    ["Elle a relu", "une dernière fois", "les règles", "qu'elle avait apprises", "pendant toute l'année :", "l'accord", "du participe passé,", "le pluriel", "des noms composés", "et les homophones", "qui l'avaient tant fait hésiter."],
    ["Arrivée devant la salle,", "elle a pris", "une grande inspiration."],
    ["Quand le professeur", "a commencé", "à dicter le texte,", "ses mains", "ne tremblaient plus."],
    ["Elle a écrit", "chaque mot", "avec soin,", "sans se précipiter,", "puis elle s'est relue", "trois fois."],
    ["Ce jour-là,", "elle a compris", "que ses efforts", "n'avaient pas été vains."]
  ]},
  { id: 'rentree', titre: 'La rentrée des classes', niveau: 'Facile', tableau: [], phrases: [
    ["Le premier lundi", "de septembre,", "les élèves", "reprennent le chemin", "de l'école."],
    ["Ils portent", "des uniformes", "bien repassés", "et des sacs", "remplis de cahiers neufs."],
    ["Dans la cour,", "les amis", "se retrouvent", "et se racontent", "leurs vacances."],
    ["Quand la cloche sonne,", "tout le monde", "se range", "devant la classe", "en silence."],
    ["Le maître", "souhaite la bienvenue", "à ses nouveaux élèves."]
  ]},
  { id: 'dimanche', titre: 'Le repas du dimanche', niveau: 'Facile', tableau: ['kédjénou'], phrases: [
    ["Le dimanche,", "toute la famille", "se réunit", "chez mes grands-parents."],
    ["Ma tante prépare", "un délicieux kédjénou", "et mon oncle", "fait griller", "des bananes plantains."],
    ["Pendant que les adultes", "discutent", "sous le manguier,", "nous jouons", "au football", "dans la cour."],
    ["À midi,", "on nous appelle", "pour passer à table."],
    ["Personne", "ne se fait prier !"]
  ]},
  { id: 'chat', titre: 'Le petit chat de Koffi', niveau: 'Facile', tableau: ['Koffi'], phrases: [
    ["Koffi a trouvé", "un petit chat", "devant la porte", "de sa maison."],
    ["L'animal", "avait faim", "et miaulait", "doucement."],
    ["Le garçon", "lui a donné", "un bol de lait", "et un morceau", "de poisson."],
    ["Depuis ce jour,", "le chat", "suit son nouveau maître", "partout."],
    ["Il dort même", "au pied de son lit !"]
  ]},
  { id: 'lagune', titre: 'Sur la lagune', niveau: 'Moyen', tableau: ['Ébrié', 'Plateau'], phrases: [
    ["Samedi dernier,", "mon père", "nous a emmenés", "en pirogue", "sur la lagune Ébrié."],
    ["L'eau était calme", "et brillait", "sous le soleil", "du matin."],
    ["Au loin,", "nous apercevions", "les tours du Plateau", "qui se dressaient", "au-dessus des arbres."],
    ["Des pêcheurs", "lançaient leurs filets", "avec des gestes", "rapides et précis."],
    ["Ma petite sœur,", "émerveillée,", "ne voulait plus", "rentrer à la maison."]
  ]},
  { id: 'attieke', titre: "La vendeuse d'attiéké", niveau: 'Moyen', tableau: ['Mariam', 'attiéké'], phrases: [
    ["Tous les matins,", "Mariam", "installe son étal", "au coin de la rue."],
    ["Elle vend", "de l'attiéké", "qu'elle a préparé", "elle-même", "pendant la nuit."],
    ["Les travailleurs", "pressés", "s'arrêtent", "pour acheter", "leur petit-déjeuner."],
    ["Mariam", "les sert", "avec un sourire", "et connaît", "le prénom", "de chacun."],
    ["Grâce à son travail,", "elle paie", "les études", "de ses trois enfants."]
  ]},
  { id: 'harmattan', titre: "L'harmattan", niveau: 'Moyen', tableau: ['harmattan'], phrases: [
    ["En décembre,", "l'harmattan", "souffle", "sur le nord du pays."],
    ["Ce vent sec", "venu du désert", "apporte", "une fine poussière", "qui recouvre tout."],
    ["Le matin,", "il fait si frais", "que les enfants", "partent à l'école", "enveloppés", "dans des pagnes."],
    ["À midi,", "au contraire,", "la chaleur", "devient étouffante."],
    ["Les anciens disent", "que ce vent", "annonce", "la fin de l'année."]
  ]},
  { id: 'lettre', titre: 'Lettre à ma grand-mère', niveau: 'BEPC', tableau: ['Abidjan'], phrases: [
    ["Chère grand-mère,", "je t'écris", "depuis Abidjan,", "où je me suis", "bien installée."],
    ["Les premières semaines", "ont été difficiles :", "la ville", "est bruyante", "et les gens", "semblent toujours pressés."],
    ["Heureusement,", "les camarades", "que j'ai rencontrées", "au lycée", "m'ont aidée", "à m'habituer."],
    ["Je pense souvent", "aux soirées", "que nous passions", "ensemble", "autour du feu."],
    ["Quand viendront", "les vacances,", "je reviendrai", "au village", "et je te raconterai", "tout."]
  ]},
  { id: 'foret', titre: 'La forêt menacée', niveau: 'BEPC', tableau: [], phrases: [
    ["Il y a cinquante ans,", "la forêt", "couvrait", "une grande partie", "du pays."],
    ["Aujourd'hui,", "les arbres", "qu'on a abattus", "ne repoussent pas", "assez vite."],
    ["Les animaux", "qui vivaient", "dans ces bois", "ont dû fuir", "ou ont disparu."],
    ["Pourtant,", "des villageois", "se sont mobilisés :", "ils plantent", "de jeunes arbres", "et surveillent", "les parcelles protégées."],
    ["Leur combat", "nous rappelle", "que la nature", "n'est pas", "un bien inépuisable."]
  ]},
  { id: 'finale', titre: 'La finale', niveau: 'BEPC', tableau: [], phrases: [
    ["Le stade", "était plein", "à craquer", "bien avant", "le coup d'envoi."],
    ["Les supporters,", "vêtus d'orange,", "chantaient", "et agitaient", "des drapeaux."],
    ["À la dernière minute,", "notre attaquant", "a reçu le ballon,", "a dribblé", "deux défenseurs", "et a tiré", "de toutes ses forces."],
    ["Quelle joie", "quand nous avons vu", "le filet trembler !"],
    ["Ce soir-là,", "toute la ville", "a fêté la victoire", "jusqu'à l'aube."]
  ]}
];
// Compatibilité : la liste de tous les groupes, dans l'ordre.
window.DICTEES.forEach(d => { d.segs = d.phrases.flat(); });

// Les règles sont dans le dossier regles/ (un fichier par catégorie).
window.CATEGORIES = [
  { id: 'orthographe', titre: 'Orthographe', couleur: 'light-dark(#1b3a8c,#9db8ff)', douce: 'light-dark(#e6ecfa,#1d2a52)',
    court: "Sons, accents, lettres muettes, pluriel et féminin.",
    desc: "Les sons, les lettres muettes, les accents, le pluriel et le féminin.",
    groupes: [
      { titre: 'Les sons et les lettres', ids: ['s-ss', 'c-cedille', 'g-ge-gu', 'm-mbp', 'doubles-consonnes', 'h-muet'] },
      { titre: 'Les accents et les signes', ids: ['accents', 'circonflexe', 'trait-union', 'majuscules'] },
      { titre: 'Les fins de mots', ids: ['muettes', 'noms-ee', 'noms-eur', 'ail-aille', 'tion-sion', 'finales-noms', 'adverbes-ment'] },
      { titre: 'Le pluriel et le féminin', ids: ['pluriel-noms', 'pluriel-al-ail', 'pluriel-composes', 'pluriel-adj', 'feminin'] }
    ] },
  { id: 'homophones', titre: 'Homophones', couleur: 'light-dark(#0b6e6e,#6fd8d0)', douce: 'light-dark(#e0f3f2,#14363a)',
    court: "Les mots qui se prononcent pareil.",
    desc: "Les mots qui se prononcent pareil mais ne s'écrivent pas pareil.",
    groupes: [
      { titre: 'Les indispensables', ids: ['a', 'et', 'ou', 'son', 'on-ont', 'on-on-n', 'ce-se', 'ces', 'cest-sest', 'la-la', 'ma-ma', 'sa-ca'] },
      { titre: 'Les fréquents', ids: ['leur', 'quand', 'peu', 'mes-mais', 'ni-ny', 'sans-sen', 'dans-den', 'si-sy', 'quel', 'pres-pret', 'tant-temps', 'sur-sur'] },
      { titre: 'Pour aller plus loin (BEPC)', ids: ['quelque', 'plutot', 'notre-notre', 'quoique', 'soi-soit', 'davantage'] }
    ] },
  { id: 'accords', titre: 'Accords', couleur: 'light-dark(#18794a,#6fd8a0)', douce: 'light-dark(#e3f4ea,#173528)',
    court: "Sujet et verbe, nom et adjectif, participes.",
    desc: "Qui commande à qui : sujet et verbe, nom et adjectif, participes passés.",
    groupes: [
      { titre: 'Le verbe et son sujet', ids: ['sujet-verbe', 'sujet-piege', 'sujets-multiples', 'collectifs', 'chaque-chacun'] },
      { titre: 'Dans le groupe nominal', ids: ['accord-gn', 'couleurs', 'tout', 'meme', 'demi-nu', 'nombres', 'mots-pieges-accord'] },
      { titre: 'Le participe passé', ids: ['pp-seul', 'ppetre', 'ppavoir', 'pp-pronominaux', 'pp-infinitif'] }
    ] },
  { id: 'conjugaison', titre: 'Conjugaison', couleur: 'light-dark(#b4500f,#ffb072)', douce: 'light-dark(#fdeee2,#3d2615)',
    court: "Les terminaisons des verbes à tous les temps.",
    desc: "Les terminaisons des verbes à tous les temps, et à quoi sert chaque temps.",
    groupes: [
      { titre: 'Les bases', ids: ['etre-avoir', 'present-1', 'present-23', 'cer-ger', 'eler-eter', 'verbes-irreguliers', 'er'] },
      { titre: 'Les temps du passé et du futur', ids: ['imparfait', 'passe-simple', 'e-ait', 'passe-compose', 'pqp', 'futur', 'temps-composes', 'valeurs-temps'] },
      { titre: 'Les autres modes', ids: ['conditionnel', 'futur-conditionnel', 'imperatif', 'subjonctif', 'subj-ou-ind', 'participe-present', 'pronominaux-conj'] }
    ] },
  { id: 'grammaire', titre: 'Grammaire', couleur: 'light-dark(#5b3cc4,#b9a6ff)', douce: 'light-dark(#eee9fc,#2a2150)',
    court: "Nature et fonction des mots, phrases, propositions.",
    desc: "Comment la phrase est construite : la nature et la fonction des mots, les compléments, les propositions, le discours rapporté.",
    groupes: [
      { titre: 'Les mots et leur nature', ids: ['natures', 'groupe-nominal', 'pronoms-personnels', 'pronoms-relatifs', 'mots-invariables-gram'] },
      { titre: 'Les fonctions dans la phrase', ids: ['cod-coi', 'complements-circ', 'attribut', 'fonctions-recap'] },
      { titre: 'La phrase et ses propositions', ids: ['types-phrases', 'phrase-complexe', 'subordonnees', 'voix-passive', 'discours-rapporte', 'concordance'] }
    ] },
  { id: 'ponctuation', titre: 'Ponctuation', couleur: 'light-dark(#c42a33,#ff8487)', douce: 'light-dark(#fde9ea,#3a1f2a)',
    court: "Points, virgule, guillemets, dialogue.",
    desc: "Les points, la virgule, les guillemets, le dialogue et les parenthèses." }
];

window.VOCAB_DEPART = [
  { w: 'étal', d: "Table où les marchands exposent leurs produits au marché.", e: "Les étals débordent de mangues." },
  { w: 'cacophonie', d: "Mélange de bruits désagréables qui ne vont pas ensemble.", e: "Une joyeuse cacophonie." },
  { w: 'gbaka', d: "Minibus de transport en commun, à Abidjan.", e: "Les klaxons des gbakas." },
  { w: "s'amonceler", d: "S'entasser, s'accumuler.", e: "Les nuages s'amoncellent." },
  { w: 'tambouriner', d: "Frapper à petits coups répétés, comme sur un tambour.", e: "La pluie tambourine sur la tôle." },
  { w: 'exhaler', d: "Répandre (une odeur, un parfum).", e: "La terre exhale une odeur." },
  { w: 'se hâter', d: "Se dépêcher.", e: "Les femmes se hâtent." },
  { w: 'vain', d: "Qui ne donne aucun résultat ; inutile.", e: "Ses efforts n'ont pas été vains." },
  { w: 'soigneusement', d: "Avec soin, avec beaucoup d'attention.", e: "Les fruits sont soigneusement rangés." }
];
