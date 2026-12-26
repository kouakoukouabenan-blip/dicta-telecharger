// Ponctuation : les petits signes qui donnent du sens à la phrase.
(window.REGLES = window.REGLES || []).push(

{ id: 'points', cat: 'ponctuation', titre: 'Le point, le point d\'interrogation et le point d\'exclamation',
  bref: "Toute phrase finit par un point : . pour raconter, ? pour poser une question, ! pour s'exclamer. Après, on met une majuscule.",
  explication: [
    "Une **phrase** commence par une **majuscule** et se termine par un **point**. Il existe trois sortes de points.",
    "Le **point** (.) termine une phrase qui raconte ou qui explique : Il pleut sur Abidjan**.**",
    "Le **point d'interrogation** (?) termine une **question** : Où vas-tu**?** Est-ce que tu viens**?**",
    "Le **point d'exclamation** (!) termine une phrase qui exprime un **sentiment fort** : la joie, la surprise, la colère, la peur, ou un ordre : Quelle belle journée**!** Attention**!**",
    "En dictée, le professeur dit le nom du point : « point », « point d'interrogation », « point d'exclamation ». Après chacun, la phrase suivante commence par une **majuscule**. À la fin du texte, il dit « **point final** »."
  ],
  truc: "Lis la phrase à voix haute : ta voix monte ? C'est une question (?). Ta voix est forte et pleine d'émotion ? Exclamation (!). Sinon, un point.",
  attention: ["En français, on met une petite espace avant ? et ! (Où vas-tu ?). À la main, laisse juste un petit blanc.", "Les points de suspension (…) sont toujours trois. Ils montrent qu'une phrase n'est pas finie."],
  exemples: ["Le soleil se couche[[.]]", "As-tu fini tes devoirs[[?]]", "Quel beau but[[!]]"],
  retenir: "Phrase = majuscule … point (. ? !).",
  q: [
    { q: "Comment t'appelles-tu ___", o: [".", "?", "!"], a: 1, e: "C'est une question : point d'interrogation." },
    { q: "Quelle chaleur ___", o: [".", "?", "!"], a: 2, e: "Sentiment fort : point d'exclamation." },
    { q: "Mon frère va à l'école à pied ___", o: [".", "?", "!"], a: 0, e: "La phrase raconte : point." },
    { q: "Après un point, le mot suivant commence par…", o: ["une minuscule", "une majuscule"], a: 1, e: "Nouvelle phrase, nouvelle majuscule." },
    { q: "Est-ce que tu viens demain ___", o: [".", "?", "!"], a: 1, e: "« Est-ce que » annonce une question : ?" }
  ] },

{ id: 'virgule', cat: 'ponctuation', titre: 'La virgule et le point-virgule',
  bref: "La virgule marque une petite pause : elle sépare les éléments d'une liste, et isole un mot ou un groupe déplacé. Le point-virgule marque une pause plus longue.",
  explication: [
    "La **virgule** (,) est une **petite pause** dans la phrase, comme une petite respiration.",
    "**1. Dans une énumération (une liste)** : Au marché, on trouve des mangues**,** des ignames**,** des piments **et** des bananes. Attention : pas de virgule devant le dernier **et**.",
    "**2. Après un groupe placé en début de phrase** : Chaque samedi matin**,** ma grand-mère va au marché. Soudain**,** il se mit à pleuvoir.",
    "**3. Pour isoler un mot ou un groupe qui ajoute une précision** : Ma grand-mère**,** elle**,** ne se laisse jamais impressionner. Aïcha**,** pieds nus**,** court dans la cour.",
    "**4. Quand on parle à quelqu'un** : Koffi**,** viens ici !",
    "Le **point-virgule** (;) marque une pause **plus longue** que la virgule mais **moins forte** que le point. Il sépare deux parties de phrase qui sont liées : Il pleuvait fort**;** les enfants restaient à l'intérieur. Après le point-virgule, pas de majuscule."
  ],
  truc: "Lis la phrase à voix haute : là où tu fais une petite pause naturelle, il y a souvent une virgule.",
  attention: ["On ne met **jamais** de virgule entre le sujet et son verbe : « Les enfants, jouent » est faux.", "En dictée, le professeur dit « virgule » : écris-la tout de suite, collée au mot qui précède."],
  exemples: ["Des mangues[[,]] des papayes et des ananas.", "Le matin[[,]] il fait frais.", "Awa[[,]] ferme la porte !", "Il a plu[[;]] la route est boueuse."],
  retenir: "Virgule : liste, groupe en début de phrase, précision, appel. Jamais entre sujet et verbe.",
  q: [
    { q: "J'ai acheté du riz___ de l'huile et du sel.", o: [",", ";", "(rien)"], a: 0, e: "Énumération : virgule entre les éléments." },
    { q: "Mangues, papayes ___ ananas.", o: [", et", "et"], a: 1, e: "Pas de virgule devant le dernier « et »." },
    { q: "Soudain___ le tonnerre gronda.", o: [",", "(rien)"], a: 0, e: "Un mot placé en début de phrase est suivi d'une virgule." },
    { q: "Les élèves___ écoutent le maître.", o: [",", "(rien)"], a: 1, e: "Jamais de virgule entre le sujet et le verbe." },
    { q: "Koffi___ viens m'aider !", o: [",", "(rien)"], a: 0, e: "On appelle quelqu'un : virgule après son nom." }
  ] },

{ id: 'dialogue', cat: 'ponctuation', titre: 'Les deux-points, les guillemets et le tiret',
  bref: "Les deux-points annoncent une explication, une liste ou des paroles. Les guillemets « » entourent les paroles de quelqu'un. Le tiret marque le changement de personne qui parle.",
  explication: [
    "Les **deux-points** (:) **annoncent** quelque chose : une **explication** (Les paysans sourient **:** les récoltes seront bonnes), une **liste** (Il faut trois choses **:** un cahier, un stylo et une règle), ou des **paroles** (Il dit **:** « Bonjour. »).",
    "Les **guillemets** (« ») servent à **encadrer les paroles** de quelqu'un, ou une phrase qu'on cite. On les **ouvre** au début des paroles et on les **ferme** à la fin : Ma mère me dit **:** **«** Range ta chambre. **»**",
    "Dans un **dialogue**, quand une autre personne prend la parole, on va à la ligne et on met un **tiret** (—) : **«** Tu viens ? demanda Awa. **—** Oui, j'arrive ! répondit Koffi. **»**",
    "En dictée, le professeur dit : « deux-points », « ouvrez les guillemets », « fermez les guillemets », « à la ligne, tiret ». Écoute bien et écris le bon signe au bon endroit."
  ],
  truc: "Ouvrir les guillemets = « (les pointes vers la gauche, comme pour accueillir les paroles). Fermer = ».",
  attention: ["Après les deux-points, pas de majuscule, sauf si on ouvre des guillemets pour faire parler quelqu'un.", "Quand on ajoute « dit-il », « demanda-t-elle » au milieu des paroles, on ne ferme pas les guillemets : « Un bon marché, me répète-t-elle, c'est celui où l'on repart content. »"],
  exemples: ["Il a crié [[:]] [[«]] Attention ! [[»]]", "J'ai trois amis [[:]] Awa, Koffi et Fatou.", "[[«]] Où vas-tu ? [[—]] À l'école. [[»]]"],
  retenir: "deux-points = j'annonce. « » = paroles. — = quelqu'un d'autre parle.",
  q: [
    { q: "Il m'a dit ___ « Viens vite ! »", o: [":", ",", ";"], a: 0, e: "Les deux-points annoncent les paroles." },
    { q: "Pour ouvrir les guillemets, on écrit…", o: ["«", "»"], a: 0, e: "On ouvre avec « et on ferme avec »." },
    { q: "Dans un dialogue, quand une autre personne parle, on met…", o: ["un tiret", "une virgule"], a: 0, e: "Le tiret marque le changement d'interlocuteur." },
    { q: "Les paysans sourient ___ les récoltes seront bonnes.", o: [":", ",", "!"], a: 0, e: "Les deux-points annoncent une explication." },
    { q: "Après les deux-points, on met en général…", o: ["une minuscule", "une majuscule"], a: 0, e: "Pas de majuscule après deux-points, sauf pour des paroles entre guillemets." }
  ] },
{ id: "parentheses", cat: "ponctuation", titre: "Les points de suspension, les parenthèses et les crochets",
  bref: "Les points de suspension (…) montrent qu'une phrase est inachevée ou qu'on hésite. Les parenthèses ( ) ajoutent une précision qu'on pourrait enlever.",
  explication: [
    "Les **points de suspension** (…) sont **toujours trois**. Ils servent à :",
    "• montrer qu'une **phrase n'est pas finie** ou qu'on **hésite** : Je… je ne sais pas.",
    "• montrer qu'une **liste pourrait continuer** : On vend des mangues, des oranges, des bananes… (on n'écrit pas « etc. » après des points de suspension).",
    "• créer du **suspense** ou de l'émotion : Il ouvrit la porte… et vit une ombre.",
    "Les **parenthèses** ( ) entourent une **précision**, une **explication** ou une **remarque**, qu'on pourrait supprimer sans changer le sens de la phrase : Koffi (mon cousin) est arrivé hier. Yamoussoukro (la capitale politique) est au centre du pays.",
    "Les **crochets** [ ] servent surtout à signaler qu'on a **coupé un texte** quand on cite : « Le soleil se levait […] sur la lagune. »",
    "Le **tiret** peut aussi encadrer une précision, comme les parenthèses : Mon oncle — un grand pêcheur — rentre ce soir."
  ],
  truc: "Les parenthèses vont toujours par deux : si tu en ouvres une, n'oublie pas de la fermer.",
  attention: ["Après des points de suspension qui terminent la phrase, on met une **majuscule** au mot suivant.", "Le point final se place **après** la parenthèse fermante si la parenthèse est à l'intérieur de la phrase : Il est venu (enfin)."],
  exemples: ["Je voulais te dire[[…]] rien.", "Le baobab [[(]]un arbre géant[[)]] pousse au nord.", "Il y avait des poules, des chèvres, des moutons[[…]]"],
  retenir: "… = phrase inachevée, hésitation, liste qui continue. ( ) = précision qu'on peut enlever.",
  q: [
    { q: "Je… je ne sais pas ___ peut-être.", o: ["…", "( )"], a: 0, e: "Hésitation : points de suspension." },
    { q: "Combien de points dans des points de suspension ?", o: ["deux", "trois", "quatre"], a: 1, e: "Toujours trois." },
    { q: "Bouaké ___ la deuxième ville du pays ___ est au centre.", o: ["( … )", "… … …"], a: 0, e: "Une précision qu'on peut enlever : parenthèses." },
    { q: "On peut écrire « etc. » juste après des points de suspension.", o: ["vrai", "faux"], a: 1, e: "Faux : les deux veulent dire la même chose, on n'en met qu'un." },
    { q: "Le crochet [...] dans une citation signale ___.", o: ["une coupure du texte", "une question"], a: 0, e: "On a enlevé une partie du texte cité." }
  ] }

);
