// Grammaire : comment la phrase est construite. Les bases pour l'épreuve de français du BEPC.
(window.REGLES = window.REGLES || []).push(

{ id: "natures", cat: "grammaire", titre: "La nature des mots (les classes de mots)",
  bref: "Chaque mot a une nature, comme une carte d'identité : nom, verbe, adjectif, déterminant, pronom, adverbe, préposition ou conjonction. Elle ne change jamais.",
  explication: [
    "Tous les mots de la langue française appartiennent à une **famille**, qu'on appelle leur **nature** (ou leur **classe**). La nature d'un mot, c'est **ce qu'il est**, comme ta carte d'identité dit qui tu es. On la trouve dans le dictionnaire.",
    "Le **nom** désigne une personne, un animal, une chose ou une idée : Koffi, chèvre, table, courage. Le **déterminant** se place devant le nom : **le**, **la**, **un**, **des**, **mon**, **ce**, **trois**…",
    "L'**adjectif** donne une précision sur le nom : une case **neuve**, un **grand** arbre. Le **verbe** dit ce qui se passe, ce qu'on fait ou ce qu'on est : il **court**, elle **est** malade. Le verbe se conjugue : c'est le seul mot qui change avec le temps (hier, aujourd'hui, demain).",
    "Le **pronom** remplace un nom : **il**, **elle**, **nous**, **le**, **lui**, **qui**, **celui-ci**… L'**adverbe** précise un verbe, un adjectif ou un autre adverbe, et il ne change **jamais** : vite, très, bien, hier, souvent, lentement.",
    "La **préposition** relie un mot à un autre : **à**, **de**, **dans**, **par**, **pour**, **sans**, **sur**, **avec**, **chez**. La **conjonction de coordination** relie deux mots ou deux phrases de même valeur : **mais, ou, et, donc, or, ni, car**. La **conjonction de subordination** introduit une proposition : **que**, **quand**, **parce que**, **si**, **lorsque**, **bien que**.",
    "Attention : la **nature** d'un mot (ce qu'il est) et sa **fonction** (le rôle qu'il joue dans la phrase) sont deux choses différentes. « Koffi » est toujours un **nom**, mais il peut être **sujet** (Koffi mange) ou **COD** (J'appelle Koffi)."
  ],
  truc: "Pour te souvenir des conjonctions de coordination, apprends la phrase : « **Mais où est donc Ornicar ?** » (mais, ou, et, donc, or, ni, car).",
  attention: ["Un même mot écrit pareil peut avoir deux natures : « Le **dîner** est prêt » (nom, il y a un déterminant devant) / « Nous allons **dîner** » (verbe, on peut le conjuguer).", "**Le, la, les** sont des déterminants devant un nom (**le** livre) et des pronoms devant un verbe (je **le** lis)."],
  exemples: ["[[Le]] (déterminant) [[petit]] (adjectif) [[chat]] (nom) [[dort]] (verbe) [[tranquillement]] (adverbe).", "Awa [[et]] Koffi vont [[à]] l'école. (et : conjonction ; à : préposition)", "Je [[le]] vois. (le : pronom, il est devant un verbe)"],
  retenir: "Nature = ce que le mot est (dans le dictionnaire). Fonction = le rôle qu'il joue dans la phrase.",
  q: [
    { q: "Dans « Il marche lentement », « lentement » est ___.", o: ["un adjectif", "un adverbe", "un verbe"], a: 1, e: "Il précise le verbe marche et ne change jamais : adverbe." },
    { q: "Dans « Je le regarde », « le » est ___.", o: ["un déterminant", "un pronom"], a: 1, e: "Il est devant un verbe et remplace un nom : pronom." },
    { q: "Dans « une pluie fine », « fine » est ___.", o: ["un nom", "un adjectif", "un adverbe"], a: 1, e: "Il précise le nom pluie et s'accorde avec lui : adjectif." },
    { q: "« Mais, ou, et, donc, or, ni, car » sont des ___.", o: ["prépositions", "conjonctions de coordination", "adverbes"], a: 1, e: "Ce sont les sept conjonctions de coordination." },
    { q: "Dans « Il part sans son sac », « sans » est ___.", o: ["une préposition", "une conjonction", "un adverbe"], a: 0, e: "Sans relie partir à « son sac » : préposition." }
  ] },

{ id: "groupe-nominal", cat: "grammaire", titre: "Le groupe nominal et ses expansions",
  bref: "Le groupe nominal (GN) est formé d'un nom noyau et de son déterminant. On peut l'enrichir avec un adjectif, un complément du nom ou une proposition relative.",
  explication: [
    "Le **groupe nominal** (on dit **GN**) est un groupe de mots construit autour d'un **nom**. Ce nom est le **noyau** : c'est le mot le plus important, celui qui commande aux autres.",
    "Le GN le plus simple, c'est **déterminant + nom** : **le** marché, **une** pirogue, **mes** cahiers.",
    "On peut **ajouter** des mots au GN pour donner plus de précisions. Ces ajouts s'appellent des **expansions du nom**. Il en existe trois sortes.",
    "**1. L'adjectif épithète**, collé au nom : une pirogue **bleue**, un **vieux** pêcheur.",
    "**2. Le complément du nom**, introduit par une **préposition** (de, à, en, pour…) : une pirogue **de pêcheur**, une tasse **à café**, une montre **en or**.",
    "**3. La proposition subordonnée relative**, introduite par un **pronom relatif** (qui, que, dont, où) : la pirogue **qui rentre au port**, le pêcheur **que je connais**.",
    "Toutes les expansions peuvent être **supprimées** : la phrase reste juste, mais elle donne moins d'informations. La vieille pirogue de mon oncle qui rentre au port → **la pirogue**."
  ],
  truc: "Pour trouver le noyau, supprime tous les mots que tu peux enlever sans casser la phrase : il reste le déterminant et le nom noyau.",
  attention: ["Dans un GN, l'adjectif s'accorde avec le **nom noyau**, pas avec le complément du nom : une robe de **coton** **blanche** (c'est la robe qui est blanche).", "Le verbe s'accorde avec le **noyau** : Le panier **de mangues** **est** lourd (c'est le panier qui est lourd, pas les mangues)."],
  exemples: ["une [[pirogue]] bleue (noyau : pirogue ; épithète : bleue)", "le cahier [[de Fatou]] (complément du nom)", "la maison [[que mon père a construite]] (relative)", "Le bruit [[des voitures]] [[gêne]] les élèves. (le noyau est bruit, singulier)"],
  retenir: "GN = déterminant + nom noyau (+ adjectif, complément du nom, relative).",
  q: [
    { q: "Dans « la case de mon grand-père », le nom noyau est ___.", o: ["case", "grand-père"], a: 0, e: "De mon grand-père est un complément du nom case." },
    { q: "Dans « un pagne en coton », « en coton » est ___.", o: ["un adjectif épithète", "un complément du nom", "une relative"], a: 1, e: "Il est introduit par la préposition en : complément du nom." },
    { q: "Le sac de mangues ___ lourd.", o: ["est", "sont"], a: 0, e: "Le noyau est sac (singulier) : est." },
    { q: "Une chemise de soie ___.", o: ["blanc", "blanche", "blanches"], a: 1, e: "C'est la chemise qui est blanche : féminin singulier." },
    { q: "Dans « l'élève qui chante », « qui chante » est ___.", o: ["un complément du nom", "une proposition relative"], a: 1, e: "Elle commence par le pronom relatif qui : relative." }
  ] },

{ id: "pronoms-personnels", cat: "grammaire", titre: "Les pronoms personnels : je, me, le, lui, en, y…",
  bref: "Le pronom personnel remplace un nom pour éviter de le répéter. Sa forme change selon son rôle : il (sujet), le / la / les (COD), lui / leur (COI).",
  explication: [
    "Le **pronom** est un mot qui **remplace un nom**. Il évite de répéter : Koffi a un vélo. **Il** **le** prête à Awa. (il = Koffi, le = le vélo)",
    "Le pronom personnel change de forme selon son **rôle** dans la phrase.",
    "**Quand il est sujet** : je, tu, il, elle, on, nous, vous, ils, elles. **Il** mange.",
    "**Quand il remplace un COD** (on pose la question qui ? ou quoi ? après le verbe) : me, te, **le, la, les**, nous, vous. Je vois Awa → Je **la** vois. Je mange les mangues → Je **les** mange.",
    "**Quand il remplace un COI** introduit par **à** (à qui ?) : me, te, **lui, leur**, nous, vous. Je parle à Awa → Je **lui** parle. Je parle à mes parents → Je **leur** parle.",
    "Deux petits pronoms très utiles : **en** remplace un groupe introduit par **de** (Tu veux du riz ? J'**en** veux), et **y** remplace un lieu ou un groupe introduit par **à** (Tu vas à Bouaké ? J'**y** vais. Tu penses à l'examen ? J'**y** pense).",
    "Les pronoms compléments se placent **devant le verbe** : Je **le** vois, je ne **le** vois pas. Sauf à l'impératif affirmatif : Regarde-**le** ! Donne-**lui** de l'eau."
  ],
  truc: "Lui et leur répondent à « à qui ? ». Le, la, les répondent à « qui ? » ou « quoi ? ».",
  attention: ["**Leur** pronom (devant un verbe) ne prend **jamais** de s : je **leur** donne.", "**Lui** sert pour un garçon ou une fille : je parle à Awa → je **lui** parle (pas « je la parle »)."],
  exemples: ["J'aime ce livre : je [[le]] relis souvent.", "Où sont tes sœurs ? Je [[les]] attends.", "Le maître parle aux élèves : il [[leur]] parle.", "Tu vas au marché ? Oui, j'[[y]] vais.", "Des oranges ? J'[[en]] ai acheté trois."],
  retenir: "COD → le, la, les. COI (à qui ?) → lui, leur. de… → en. à… / lieu → y.",
  q: [
    { q: "Je téléphone à ma tante. Je ___ téléphone.", o: ["la", "lui", "leur"], a: 1, e: "Téléphoner à quelqu'un : à qui ? → lui." },
    { q: "J'aide mes frères. Je ___ aide.", o: ["leur", "les", "lui"], a: 1, e: "Aider quelqu'un (COD, sans à) : les." },
    { q: "Tu veux de l'attiéké ? Oui, j'___ veux.", o: ["y", "en", "le"], a: 1, e: "Vouloir de… → en." },
    { q: "Il pense à son examen. Il ___ pense.", o: ["y", "en", "lui"], a: 0, e: "Penser à quelque chose → y." },
    { q: "Je ___ donne leurs cahiers.", o: ["leur", "leurs"], a: 0, e: "Devant le verbe, leur est un pronom : jamais de s." }
  ] },

{ id: "pronoms-relatifs", cat: "grammaire", titre: "Les pronoms relatifs : qui, que, dont, où",
  bref: "Qui remplace le sujet, que remplace le COD, dont remplace un groupe avec « de », où remplace un lieu ou un moment.",
  explication: [
    "Le **pronom relatif** sert à **relier** deux phrases qui parlent de la même chose, pour en faire une seule. Le mot qu'il remplace s'appelle l'**antécédent** (il est juste devant).",
    "J'ai un ami. Cet ami habite à Korhogo. → J'ai un ami **qui** habite à Korhogo. (qui remplace « cet ami »)",
    "**Qui** remplace un mot qui est **sujet** du verbe suivant : l'élève **qui** chante (c'est l'élève qui chante). Après qui, il y a souvent **directement le verbe**.",
    "**Que** (ou **qu'**) remplace un mot qui est **COD** : l'élève **que** je félicite (je félicite l'élève). Après que, il y a souvent **un sujet**, puis le verbe.",
    "**Dont** remplace un groupe introduit par **de** : le livre **dont** je parle (je parle **du** livre), l'ami **dont** je suis fier (je suis fier **de** cet ami).",
    "**Où** remplace un **lieu** ou un **moment** : la ville **où** je suis né, le jour **où** il est arrivé.",
    "Il existe aussi des formes plus longues, après une préposition : **lequel, laquelle, lesquels, lesquelles**, **auquel**, **duquel** : la table **sur laquelle** je travaille."
  ],
  truc: "Refais les deux petites phrases. Je parle DE ce livre → dont. Je vois CE livre → que. CE livre est beau → qui. J'habite DANS cette ville → où.",
  attention: ["Le verbe après **qui** s'accorde avec l'**antécédent** : C'est moi qui **suis** venu. C'est nous qui **avons** gagné.", "« Dont » contient déjà « de » : on ne dit pas « le livre dont je t'en parle » ni « dont j'ai besoin de »."],
  exemples: ["Le pêcheur [[qui]] rentre est fatigué.", "Le poisson [[qu']]il a pris est énorme.", "Le village [[dont]] je viens est loin.", "La lagune [[où]] il pêche est calme."],
  retenir: "qui = sujet ; que = COD ; dont = de… ; où = lieu ou temps.",
  q: [
    { q: "La fille ___ chante est ma cousine.", o: ["qui", "que", "dont"], a: 0, e: "C'est la fille qui chante : sujet → qui." },
    { q: "Le film ___ tu regardes est drôle.", o: ["qui", "que", "dont"], a: 1, e: "Tu regardes le film : COD → que." },
    { q: "Voici l'outil ___ j'ai besoin.", o: ["que", "dont", "où"], a: 1, e: "Avoir besoin DE l'outil → dont." },
    { q: "La maison ___ j'ai grandi est à Daloa.", o: ["que", "dont", "où"], a: 2, e: "Un lieu → où." },
    { q: "C'est moi qui ___ fait ce dessin.", o: ["ai", "a"], a: 0, e: "Qui remplace moi : moi j'ai → ai." }
  ] },

{ id: "cod-coi", cat: "grammaire", titre: "Le COD, le COI et le COS",
  bref: "Le COD répond à « qui ? » ou « quoi ? » après le verbe, sans préposition. Le COI répond à « à qui ? », « à quoi ? », « de qui ? », « de quoi ? ».",
  explication: [
    "Certains verbes ont besoin d'un **complément** pour avoir du sens. « Koffi mange… » : mange quoi ? Ce complément s'appelle le **complément d'objet**. Il est **essentiel** : on ne peut pas toujours l'enlever.",
    "Le **COD** (complément d'objet **direct**) est attaché **directement** au verbe, **sans préposition**. On le trouve avec la question **qui ?** ou **quoi ?** posée après le verbe. Koffi mange **une mangue**. Il mange quoi ? une mangue → COD.",
    "Le **COI** (complément d'objet **indirect**) est relié au verbe par une **préposition**, le plus souvent **à** ou **de**. On le trouve avec **à qui ? à quoi ? de qui ? de quoi ?** Il parle **à son ami**. Il parle à qui ? → COI. Elle se souvient **de son enfance** → COI.",
    "Quand un verbe a **deux compléments d'objet**, le deuxième s'appelle le **COS** (complément d'objet **second**) : Awa donne **un livre** (COD) **à son frère** (COS).",
    "Ne confonds pas avec les **compléments circonstanciels** (où ? quand ? comment ?), qui donnent des informations en plus et qu'on peut déplacer ou supprimer : Koffi mange une mangue **dans la cour**.",
    "Le COD est très important pour l'**accord du participe passé avec avoir** : si le COD est placé **avant** le verbe, le participe s'accorde. Les mangues **que** j'ai mang**ées**."
  ],
  truc: "Le COD ne se déplace pas et ne se supprime pas facilement. Essaie : « Dans la cour, Koffi mange une mangue » (le complément de lieu bouge). « Une mangue, Koffi mange dans la cour » ne marche pas.",
  attention: ["Le COD n'est pas toujours un nom : ce peut être un pronom (Je **la** vois), un infinitif (J'aime **danser**) ou une proposition (Je crois **qu'il viendra**).", "Le verbe être n'a pas de COD : dans « Il est **médecin** », médecin est **attribut du sujet**."],
  exemples: ["Le pêcheur répare [[son filet]]. (COD)", "Elle obéit [[à ses parents]]. (COI)", "Il parle [[de son voyage]]. (COI)", "J'écris [[une lettre]] (COD) [[à ma grand-mère]] (COS)."],
  retenir: "COD : verbe + qui ? / quoi ? (sans préposition). COI : verbe + à / de qui ? quoi ?",
  q: [
    { q: "Dans « Fatou lave le linge », « le linge » est ___.", o: ["COD", "COI", "complément circonstanciel"], a: 0, e: "Fatou lave quoi ? le linge, sans préposition : COD." },
    { q: "Dans « Il ressemble à son père », « à son père » est ___.", o: ["COD", "COI"], a: 1, e: "Ressembler à qui ? : COI (préposition à)." },
    { q: "Dans « Il dort dans sa chambre », « dans sa chambre » est ___.", o: ["COI", "complément circonstanciel de lieu"], a: 1, e: "Il répond à « où ? » et peut se déplacer : CC de lieu." },
    { q: "Dans « J'envoie un message à Koffi », « à Koffi » est ___.", o: ["COD", "COS"], a: 1, e: "Il y a déjà un COD (un message) : à Koffi est le COS." },
    { q: "Dans « Il est professeur », « professeur » est ___.", o: ["COD", "attribut du sujet"], a: 1, e: "Après être, c'est un attribut du sujet, pas un COD." }
  ] },

{ id: "complements-circ", cat: "grammaire", titre: "Les compléments circonstanciels",
  bref: "Le complément circonstanciel (CC) précise les circonstances de l'action : où, quand, comment, pourquoi, dans quel but… On peut souvent le déplacer ou le supprimer.",
  explication: [
    "Le **complément circonstanciel** (on écrit **CC**) donne des informations **en plus** sur les **circonstances** de l'action : le lieu, le temps, la manière, la cause, le but…",
    "Il a deux particularités : on peut souvent le **déplacer** dans la phrase, et on peut souvent le **supprimer** sans que la phrase devienne fausse. Chaque matin, Awa va à l'école → Awa va à l'école chaque matin.",
    "**CC de lieu** : il répond à **où ?** → Il pêche **sur la lagune**.",
    "**CC de temps** : il répond à **quand ?** → **Hier soir**, il a plu.",
    "**CC de manière** : il répond à **comment ?** → Elle parle **doucement**. Il travaille **avec soin**.",
    "**CC de cause** : il répond à **pourquoi ?** (la raison) → Il est absent **à cause de la fièvre**. Il reste **parce qu'il pleut**.",
    "**CC de but** : il répond à **dans quel but ?** (ce qu'on veut obtenir) → Il travaille **pour réussir au BEPC**.",
    "Il existe aussi le CC de **moyen** (avec quoi ? : Il écrit **avec un stylo**), de **conséquence** (Il a tant couru **qu'il est épuisé**) et de **condition** (**Si tu viens**, je serai content)."
  ],
  truc: "Cause = ce qui s'est passé AVANT (pourquoi ?). But = ce qu'on veut obtenir APRÈS (pour quoi faire ?).",
  attention: ["Un CC placé en début de phrase est souvent suivi d'une **virgule** : **Le samedi**, nous allons au marché.", "Certains compléments de lieu sont **essentiels** et ne se suppriment pas : Je vais **à Abidjan**. Ils sont alors appelés compléments essentiels de lieu."],
  exemples: ["[[Au bord du fleuve]], les enfants jouent. (lieu)", "Nous partirons [[demain matin]]. (temps)", "Il marche [[à pas lents]]. (manière)", "Le match est annulé [[à cause de la pluie]]. (cause)", "Elle économise [[pour acheter un vélo]]. (but)"],
  retenir: "Où ? lieu. Quand ? temps. Comment ? manière. Pourquoi ? cause. Pour quoi faire ? but.",
  q: [
    { q: "« Pendant les vacances », nous allons au village. C'est un CC de ___.", o: ["lieu", "temps", "manière"], a: 1, e: "Quand ? pendant les vacances : temps." },
    { q: "Il chante « avec joie ». C'est un CC de ___.", o: ["manière", "cause", "but"], a: 0, e: "Comment chante-t-il ? avec joie : manière." },
    { q: "Il est tombé « parce que la route glissait ». C'est un CC de ___.", o: ["but", "cause"], a: 1, e: "Pourquoi est-il tombé ? la raison : cause." },
    { q: "Elle se lève tôt « pour aider sa mère ». C'est un CC de ___.", o: ["but", "cause"], a: 0, e: "Ce qu'elle veut faire : but." },
    { q: "Les pêcheurs partent « en pirogue ». C'est un CC de ___.", o: ["lieu", "moyen"], a: 1, e: "Avec quoi partent-ils ? : moyen." }
  ] },

{ id: "attribut", cat: "grammaire", titre: "L'attribut du sujet et l'adjectif épithète",
  bref: "L'attribut du sujet est relié au sujet par un verbe d'état (être, paraître, sembler, devenir, rester…). L'épithète est collée au nom. Les deux s'accordent.",
  explication: [
    "L'**adjectif** peut avoir plusieurs **fonctions**. Les deux plus fréquentes sont **épithète** et **attribut du sujet**.",
    "L'**épithète** est placée **directement à côté du nom**, sans verbe entre les deux : une **belle** robe, un garçon **courageux**.",
    "L'**attribut du sujet** est relié au sujet par un **verbe d'état**. Il dit **comment est** le sujet. Les verbes d'état sont : **être, paraître, sembler, devenir, demeurer, rester, avoir l'air, passer pour**. Pour t'en souvenir : « Être, paraître, sembler, devenir, demeurer, rester, avoir l'air ».",
    "La robe **est belle**. Le garçon **semble courageux**. Les enfants **sont devenus grands**.",
    "L'attribut du sujet peut aussi être un **nom** : Mon père **est** **médecin**. Elle **deviendra** **ministre**.",
    "Dans tous les cas, l'adjectif attribut **s'accorde avec le sujet** : Les filles sont **contentes**. Ma tante paraît **fatiguée**."
  ],
  truc: "Remplace le verbe par « est ». Si la phrase garde son sens (Il semble malade → Il est malade), c'est un verbe d'état, et le mot qui suit est attribut.",
  attention: ["Ne confonds pas attribut et COD : « Il **est** un bon élève » (attribut, verbe d'état) / « Il **a** un bon élève » (COD).", "N'oublie pas l'accord de l'attribut quand le sujet est loin : Les mangues de ce manguier sont **mûres**."],
  exemples: ["Une [[vieille]] case. (épithète)", "La case est [[vieille]]. (attribut)", "Ces élèves semblent [[attentifs]].", "Ma sœur est devenue [[infirmière]]."],
  retenir: "Épithète : collée au nom. Attribut : après être, sembler, paraître, devenir, rester… Les deux s'accordent.",
  q: [
    { q: "Dans « Le ciel devient gris », « gris » est ___.", o: ["épithète", "attribut du sujet", "COD"], a: 1, e: "Devenir est un verbe d'état : attribut." },
    { q: "Dans « un ciel gris », « gris » est ___.", o: ["épithète", "attribut du sujet"], a: 0, e: "Il est collé au nom, sans verbe : épithète." },
    { q: "Les fillettes paraissent ___.", o: ["heureux", "heureuse", "heureuses"], a: 2, e: "L'attribut s'accorde avec les fillettes : féminin pluriel." },
    { q: "Lequel de ces verbes est un verbe d'état ?", o: ["manger", "sembler", "courir"], a: 1, e: "Sembler fait partie des verbes d'état." },
    { q: "Dans « Mon oncle est chauffeur », « chauffeur » est ___.", o: ["COD", "attribut du sujet"], a: 1, e: "Après être, c'est un attribut du sujet." }
  ] },

{ id: "types-phrases", cat: "grammaire", titre: "Les types et les formes de phrases",
  bref: "Il y a quatre types de phrases : déclarative, interrogative, exclamative, impérative. Une phrase peut aussi être affirmative ou négative.",
  explication: [
    "Chaque phrase a un **type**, selon ce qu'elle sert à faire.",
    "La phrase **déclarative** raconte, explique ou donne une information. Elle finit par un **point** : Le bus part à huit heures**.**",
    "La phrase **interrogative** pose une **question**. Elle finit par un **point d'interrogation**. On peut la faire de trois façons : **avec l'intonation** (Tu viens ?), **avec « est-ce que »** (Est-ce que tu viens ?), **avec l'inversion du sujet** (Viens-tu ?).",
    "La phrase **exclamative** exprime un **sentiment fort** (joie, surprise, colère). Elle finit par un **point d'exclamation** : Comme il fait chaud **!** Quel beau pagne **!**",
    "La phrase **impérative** (ou injonctive) donne un **ordre** ou un **conseil**. Le verbe est souvent à l'**impératif**, sans sujet écrit : Ferme la porte. Ne cours pas !",
    "Chaque phrase a aussi une **forme** : **affirmative** (Il pleut) ou **négative** (Il **ne** pleut **pas**). La négation a **deux mots** qui entourent le verbe : **ne… pas, ne… plus, ne… jamais, ne… rien, ne… personne, ne… guère, ne… point**."
  ],
  truc: "À l'écrit, n'oublie jamais le **ne** de la négation, même si à l'oral on dit souvent « J'sais pas ». On écrit : Je **ne** sais **pas**.",
  attention: ["Avec l'inversion du sujet, mets un **trait d'union** : Viens-tu ? Sais-tu ? Et si le verbe finit par une voyelle, ajoute **-t-** : Parle-**t**-il ? A-**t**-elle fini ?", "Devant une voyelle ou un h muet, **ne** devient **n'** : Il **n'**aime pas. Il **n'**habite plus ici."],
  exemples: ["Le marché ouvre à six heures. (déclarative)", "[[Est-ce que]] tu as faim ? (interrogative)", "Que ce plat est bon [[!]] (exclamative)", "Range ta chambre. (impérative)", "Il [[n']]a [[jamais]] vu la mer. (négative)"],
  retenir: "Déclarative (.), interrogative (?), exclamative (!), impérative (ordre). Négation : ne… pas / plus / jamais / rien.",
  q: [
    { q: "« Quel beau temps ! » est une phrase ___.", o: ["déclarative", "exclamative", "impérative"], a: 1, e: "Elle exprime un sentiment fort : exclamative." },
    { q: "« Lave tes mains avant de manger. » est une phrase ___.", o: ["impérative", "interrogative"], a: 0, e: "Elle donne un ordre : impérative." },
    { q: "La forme négative de « On voit la mer » est : On ___ voit pas la mer.", o: ["(rien)", "ne", "n'"], a: 1, e: "Il faut toujours ne… pas à l'écrit." },
    { q: "___ elle fini ses devoirs ?", o: ["A-t-", "A-", "À-t-"], a: 0, e: "On ajoute -t- entre deux voyelles : A-t-elle." },
    { q: "Il ___ a rien compris.", o: ["ne", "n'", "(rien)"], a: 1, e: "Devant une voyelle, ne devient n'." }
  ] },

{ id: "phrase-complexe", cat: "grammaire", titre: "Phrase simple, phrase complexe : juxtaposition, coordination, subordination",
  bref: "Une proposition = un verbe conjugué. Une phrase complexe a plusieurs propositions, reliées par une virgule (juxtaposées), une conjonction de coordination (coordonnées) ou un mot subordonnant (subordonnées).",
  explication: [
    "Pour savoir combien une phrase a de **propositions**, compte ses **verbes conjugués**. Un verbe conjugué = une proposition.",
    "Une **phrase simple** n'a qu'**un seul** verbe conjugué : Le soleil se lève.",
    "Une **phrase complexe** a **plusieurs** verbes conjugués, donc plusieurs propositions. Il y a trois façons de les relier.",
    "**1. Juxtaposition** : les propositions sont séparées par une **virgule**, un **point-virgule** ou **deux-points**. Le soleil se lève**,** les oiseaux chantent.",
    "**2. Coordination** : elles sont reliées par une **conjonction de coordination** (mais, ou, et, donc, or, ni, car) ou un adverbe de liaison (puis, ensuite, alors). Le soleil se lève **et** les oiseaux chantent.",
    "**3. Subordination** : une proposition (la **subordonnée**) **dépend** d'une autre (la **principale**). Elle commence par un **mot subordonnant** : une conjonction (que, quand, parce que, si, bien que…) ou un pronom relatif (qui, que, dont, où). Les oiseaux chantent **quand le soleil se lève**.",
    "La principale peut souvent rester seule (Les oiseaux chantent). La subordonnée, elle, ne peut pas vivre seule (« quand le soleil se lève » tout seul n'est pas une phrase complète)."
  ],
  truc: "Souligne chaque verbe conjugué, puis regarde le mot qui relie les morceaux : virgule → juxtaposées ; et, mais, car… → coordonnées ; qui, que, quand, parce que… → subordonnée.",
  attention: ["Un **infinitif** ou un **participe** ne compte pas comme verbe conjugué : « Il veut partir » est une phrase simple.", "Il y a autant de propositions que de verbes conjugués, même si un verbe est à un temps composé : « Il **a mangé** » = un seul verbe (a mangé)."],
  exemples: ["Il pleut. (phrase simple)", "Il pleut[[,]] je reste à la maison. (juxtaposées)", "Il pleut [[donc]] je reste à la maison. (coordonnées)", "Je reste à la maison [[parce qu']]il pleut. (principale + subordonnée)"],
  retenir: "1 verbe conjugué = 1 proposition. Virgule = juxtaposition. Mais, ou, et, donc, or, ni, car = coordination. Que, qui, quand, parce que… = subordination.",
  q: [
    { q: "« Koffi court, il tombe, il se relève. » Les propositions sont ___.", o: ["juxtaposées", "coordonnées", "subordonnées"], a: 0, e: "Elles sont séparées par des virgules." },
    { q: "« Il est fatigué car il a beaucoup marché. » Les propositions sont ___.", o: ["juxtaposées", "coordonnées", "subordonnées"], a: 1, e: "Car est une conjonction de coordination." },
    { q: "« Je pense qu'il viendra. » « qu'il viendra » est une proposition ___.", o: ["principale", "subordonnée"], a: 1, e: "Elle commence par que et dépend de « je pense »." },
    { q: "Combien de propositions dans « Elle veut apprendre à nager » ?", o: ["une", "deux", "trois"], a: 0, e: "Un seul verbe conjugué (veut) : apprendre et nager sont à l'infinitif." },
    { q: "« Quand la nuit tombe, les lucioles brillent. » La principale est ___.", o: ["quand la nuit tombe", "les lucioles brillent"], a: 1, e: "« Les lucioles brillent » peut vivre seule : c'est la principale." }
  ] },

{ id: "subordonnees", cat: "grammaire", titre: "Les propositions subordonnées : relative, complétive, circonstancielle",
  bref: "La relative complète un nom (qui, que, dont, où). La complétive est COD d'un verbe (que). La circonstancielle donne une circonstance (quand, parce que, pour que, si…).",
  explication: [
    "Il existe **trois grandes familles** de propositions subordonnées. Pour les reconnaître, regarde le **mot qui les commence** et le **rôle** qu'elles jouent.",
    "**1. La subordonnée relative** commence par un **pronom relatif** (qui, que, dont, où, lequel…). Elle **complète un nom** (l'antécédent), comme un adjectif : J'ai lu le livre **que tu m'as prêté**.",
    "**2. La subordonnée complétive** (ou conjonctive) commence le plus souvent par **que**. Elle est **COD** d'un verbe comme dire, penser, croire, vouloir, savoir, espérer : Je sais **que tu travailles bien**. On peut la remplacer par « cela » : Je sais cela.",
    "**3. La subordonnée circonstancielle** commence par une **conjonction de subordination** et joue le rôle d'un **complément circonstanciel** :",
    "• **temps** : quand, lorsque, pendant que, avant que, après que, dès que → **Quand il pleut**, la route est boueuse.",
    "• **cause** : parce que, puisque, comme, étant donné que → Il est absent **parce qu'il est malade**.",
    "• **but** : pour que, afin que (+ subjonctif) → Je parle fort **pour que tu m'entendes**.",
    "• **conséquence** : si bien que, de sorte que, si… que, tellement… que → Il a couru **si vite qu'il est essoufflé**.",
    "• **opposition / concession** : bien que, quoique (+ subjonctif), alors que → **Bien qu'il soit malade**, il travaille.",
    "• **condition** : si → **Si tu étudies**, tu réussiras."
  ],
  truc: "Pour distinguer « que » relatif et « que » complétive : si devant « que » il y a un **nom** qu'il remplace, c'est une relative (le livre que…). Si devant il y a un **verbe**, c'est une complétive (je sais que…).",
  attention: ["Après **si** de condition, on n'emploie **jamais** le futur ni le conditionnel : **Si** tu **viens** (pas « si tu viendras »). **Si** j'**avais** de l'argent (pas « si j'aurais »).", "Après **bien que, pour que, afin que, avant que**, le verbe est au **subjonctif** : bien qu'il **soit**, pour que tu **puisses**, avant qu'il **fasse** nuit."],
  exemples: ["La pirogue [[qui arrive]] est pleine. (relative)", "Il dit [[qu'il viendra demain]]. (complétive)", "[[Lorsque la cloche sonne]], les élèves rentrent. (temps)", "Je me dépêche [[afin que nous ne soyons pas en retard]]. (but)"],
  retenir: "Relative : complète un nom. Complétive : COD d'un verbe (que). Circonstancielle : temps, cause, but, conséquence, opposition, condition.",
  q: [
    { q: "« Je crois que tu as raison. » La subordonnée est ___.", o: ["relative", "complétive", "circonstancielle"], a: 1, e: "Elle est COD de « crois » et commence par que : complétive." },
    { q: "« La robe que tu portes est jolie. » La subordonnée est ___.", o: ["relative", "complétive"], a: 0, e: "Que remplace « la robe » (un nom) : relative." },
    { q: "« Puisque tu es là, aide-moi. » La subordonnée exprime ___.", o: ["la cause", "le but", "le temps"], a: 0, e: "Puisque introduit une cause." },
    { q: "Si tu ___ plus tôt, tu aurais vu le match.", o: ["serais venu", "étais venu"], a: 1, e: "Jamais de conditionnel après si : étais venu." },
    { q: "Je t'explique pour que tu ___.", o: ["comprends", "comprennes"], a: 1, e: "Après pour que : subjonctif (que tu comprennes)." }
  ] },

{ id: "voix-passive", cat: "grammaire", titre: "La voix active et la voix passive",
  bref: "À la voix active, le sujet fait l'action. À la voix passive, le sujet subit l'action : être + participe passé, et le participe s'accorde avec le sujet.",
  explication: [
    "À la **voix active**, le **sujet fait l'action** : Le chat **mange** la souris. (c'est le chat qui agit)",
    "À la **voix passive**, le **sujet subit l'action** : La souris **est mangée** par le chat. (la souris ne fait rien, elle subit)",
    "Pour passer de l'active à la passive : **1.** le **COD** devient **sujet** ; **2.** le verbe devient **être + participe passé** ; **3.** l'ancien sujet devient **complément d'agent**, introduit par **par** (ou parfois **de**).",
    "Le verbe **être** se met **au même temps** que le verbe actif. Le maître **félicite** Awa (présent) → Awa **est** félicitée par le maître. Le maître **a félicité** Awa (passé composé) → Awa **a été** félicitée. Le maître **félicitera** Awa (futur) → Awa **sera** félicitée.",
    "Le **participe passé** s'accorde toujours avec le **sujet** (comme avec être) : Les maisons **ont été construites** par les maçons.",
    "Seuls les verbes qui ont un **COD** peuvent se mettre au passif. « Il dort » ne peut pas devenir passif."
  ],
  truc: "Pour trouver le temps d'un verbe passif, regarde seulement le verbe être : « est félicitée » = présent, « sera félicitée » = futur, « a été félicitée » = passé composé.",
  attention: ["« La porte **est fermée** » peut être un passif au **présent** (quelqu'un la ferme) : ce n'est pas un passé composé !", "Le complément d'agent est parfois absent : Le voleur **a été arrêté** (on ne dit pas par qui)."],
  exemples: ["Active : Le vent [[renverse]] l'arbre.", "Passive : L'arbre [[est renversé]] par le vent.", "Les récoltes [[ont été détruites]] par la pluie.", "Cette chanson [[est connue]] de tous."],
  retenir: "Passif = être (au temps de l'actif) + participe passé accordé avec le sujet + par…",
  q: [
    { q: "« Le policier arrête le voleur » au passif : Le voleur ___ par le policier.", o: ["est arrêté", "a arrêté", "arrête"], a: 0, e: "Présent actif → être au présent + participe : est arrêté." },
    { q: "« La pluie a inondé les rues » au passif : Les rues ___ par la pluie.", o: ["sont inondées", "ont été inondées", "seront inondées"], a: 1, e: "Passé composé → a été / ont été + participe accordé." },
    { q: "Les lettres ont été ___ par Fatou.", o: ["écrit", "écrits", "écrites"], a: 2, e: "Au passif, le participe s'accorde avec le sujet les lettres." },
    { q: "« La fête sera organisée par le club. » Le verbe est au ___.", o: ["présent", "futur", "passé composé"], a: 1, e: "Sera = être au futur : passif au futur." },
    { q: "Dans « Le repas est préparé par ma mère », « par ma mère » est ___.", o: ["COD", "complément d'agent"], a: 1, e: "Celui qui fait l'action au passif : complément d'agent." }
  ] },

{ id: "discours-rapporte", cat: "grammaire", titre: "Le discours direct et le discours indirect",
  bref: "Discours direct : on cite les paroles exactes, entre guillemets. Discours indirect : on les rapporte avec « que » ou « si », sans guillemets, en changeant les pronoms et souvent les temps.",
  explication: [
    "Pour rapporter les paroles de quelqu'un, on a deux façons.",
    "Au **discours direct**, on écrit les **paroles exactes**, après **deux-points** et entre **guillemets** : Awa dit **:** **«** Je suis fatiguée. **»**",
    "Au **discours indirect**, on **raconte** ce que la personne a dit, **sans guillemets**, dans une proposition introduite par **que**, **si**, ou un mot interrogatif (où, quand, comment, pourquoi…) : Awa dit **qu'elle est fatiguée**.",
    "**Ce qui change** : **1.** les **pronoms** (je → il / elle ; mon → son) ; **2.** les **mots de temps et de lieu** (aujourd'hui → ce jour-là ; demain → le lendemain ; hier → la veille ; ici → là) ; **3.** les **temps** si le verbe qui introduit est au passé.",
    "**La concordance des temps** quand le verbe introducteur est au **passé** (il a dit, il disait) : présent → **imparfait** ; passé composé → **plus-que-parfait** ; futur → **conditionnel présent**. Il a dit : « Je **suis** prêt. » → Il a dit qu'il **était** prêt. Il a dit : « Je **viendrai**. » → Il a dit qu'il **viendrait**.",
    "**Les questions** : « Est-ce que tu viens ? » → Il me demande **si** je viens. « Où vas-tu ? » → Il me demande **où** je vais. (Pas de point d'interrogation, pas d'inversion !)",
    "**Les ordres** : « Ferme la porte ! » → Il m'ordonne **de fermer** la porte."
  ],
  truc: "Au discours indirect, il n'y a plus de guillemets, plus de point d'interrogation, et on parle de la personne à la 3e personne.",
  attention: ["On n'écrit **jamais** « il demande est-ce que tu viens » : on écrit « il demande **si** tu viens ».", "« Que » devient « **qu'** » devant il, elle, on : Il dit **qu'**il pleut."],
  exemples: ["Direct : Koffi dit : « J'ai faim. »", "Indirect : Koffi dit [[qu'il a faim]].", "Elle a déclaré qu'elle [[partirait]] [[le lendemain]]. (« Je partirai demain. »)", "Il m'a demandé [[si]] j'avais fini. (« As-tu fini ? »)"],
  retenir: "Indirect : que / si / où…, pas de guillemets, je → il, et au passé : présent → imparfait, futur → conditionnel.",
  q: [
    { q: "« Je suis malade », dit Awa. → Awa dit qu'___ malade.", o: ["je suis", "elle est", "elle était"], a: 1, e: "Dit est au présent : on change seulement le pronom." },
    { q: "Il a dit : « Je viendrai. » → Il a dit qu'il ___.", o: ["viendra", "viendrait", "venait"], a: 1, e: "Verbe introducteur au passé : futur → conditionnel." },
    { q: "« Viens-tu ? » → Il me demande ___ je viens.", o: ["est-ce que", "si", "que"], a: 1, e: "Question totale → si." },
    { q: "« Je pars demain. » → Elle a dit qu'elle partait ___.", o: ["demain", "le lendemain", "hier"], a: 1, e: "Au passé, demain devient le lendemain." },
    { q: "« Range ta chambre ! » → Ma mère m'ordonne ___ ma chambre.", o: ["que je range", "de ranger", "range"], a: 1, e: "Un ordre devient de + infinitif." }
  ] },

{ id: "concordance", cat: "grammaire", titre: "La concordance des temps",
  bref: "Le temps du verbe de la subordonnée dépend du temps du verbe principal. Principale au présent → présent, passé ou futur. Principale au passé → imparfait, plus-que-parfait ou conditionnel.",
  explication: [
    "Dans une phrase complexe, le **verbe de la subordonnée** doit se mettre au **bon temps** par rapport au **verbe principal**. C'est la **concordance des temps**.",
    "**Si la principale est au présent** (ou au futur), on garde des temps « naturels » : Je sais qu'il **vient** (en même temps). Je sais qu'il **est venu** (avant). Je sais qu'il **viendra** (après).",
    "**Si la principale est au passé** (passé composé, imparfait, passé simple), on décale tout : Je savais qu'il **venait** (en même temps → **imparfait**). Je savais qu'il **était venu** (avant → **plus-que-parfait**). Je savais qu'il **viendrait** (après → **conditionnel présent**).",
    "C'est très fréquent dans les récits au passé et au discours indirect : Elle pensait que son père **reviendrait** de Man le soir.",
    "**Avec le subjonctif** (après il faut que, je veux que, bien que…), on emploie le **subjonctif présent**, que la principale soit au présent ou au passé : Il faut qu'il **vienne**. Il fallait qu'il **vienne**."
  ],
  truc: "Principale au passé ? Pense « tout recule d'une marche » : présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel.",
  attention: ["« Il a dit qu'il **viendra** » est une faute fréquente : on écrit « il a dit qu'il **viendrait** ».", "Ne confonds pas le conditionnel **viendrait** (après une principale au passé) avec le futur **viendra**."],
  exemples: ["Je crois qu'il [[pleuvra]]. → Je croyais qu'il [[pleuvrait]].", "Il dit qu'il [[a fini]]. → Il a dit qu'il [[avait fini]].", "Nous savons qu'elle [[est]] là. → Nous savions qu'elle [[était]] là."],
  retenir: "Principale au passé : imparfait (en même temps), plus-que-parfait (avant), conditionnel (après).",
  q: [
    { q: "Je pensais qu'il ___ demain.", o: ["arrivera", "arriverait"], a: 1, e: "Principale au passé, action après : conditionnel." },
    { q: "Elle savait que son frère ___ malade.", o: ["est", "était"], a: 1, e: "Principale au passé, même moment : imparfait." },
    { q: "Il a appris que l'école ___ fermé la veille.", o: ["a", "avait"], a: 1, e: "Action antérieure dans le passé : plus-que-parfait (avait fermé)." },
    { q: "Je sais qu'il ___ demain.", o: ["viendra", "viendrait"], a: 0, e: "Principale au présent, action future : futur." },
    { q: "Il fallait que nous ___ tôt.", o: ["partions", "partirions"], a: 0, e: "Après il fallait que : subjonctif présent (que nous partions)." }
  ] },

{ id: "mots-invariables-gram", cat: "grammaire", titre: "Les mots invariables : adverbes, prépositions, conjonctions",
  bref: "Les adverbes, les prépositions et les conjonctions ne s'accordent jamais : pas de s, pas de e. Il faut savoir les écrire par cœur.",
  explication: [
    "Certains mots ne changent **jamais** : ni au féminin, ni au pluriel. On les appelle des **mots invariables**. Ce sont les **adverbes**, les **prépositions**, les **conjonctions** et les **interjections**.",
    "**Adverbes** : très, trop, bien, mal, vite, toujours, jamais, souvent, beaucoup, longtemps, ensemble, maintenant, déjà, assez, parfois, autrefois, aujourd'hui, hier, demain, ailleurs, partout, dedans, dehors, plutôt, davantage, et tous ceux en **-ment** (doucement, rapidement).",
    "**Prépositions** : à, dans, par, pour, en, vers, avec, de, sans, sous, sur, chez, entre, parmi, pendant, depuis, malgré, selon, contre, devant, derrière, avant, après.",
    "**Conjonctions** : mais, ou, et, donc, or, ni, car ; que, quand, comme, si, lorsque, puisque, quoique.",
    "Ces mots reviennent **dans toutes les dictées**. Comme ils ne suivent pas de règle d'accord, il faut **les apprendre par cœur**, surtout ceux qui ont une lettre muette ou un piège.",
    "**Pièges à retenir** : **toujours** (avec un s), **jamais**, **longtemps** (avec mp et s), **beaucoup** (avec p final), **parmi** (sans s !), **malgré** (accent), **près**, **très**, **après** (accent grave), **déjà** (deux accents), **voici**, **voilà** (accent sur à), **dès que**, **plutôt**, **aussitôt**, **bientôt** (accent circonflexe), **hormis**, **volontiers**, **autrefois**, **ailleurs**."
  ],
  truc: "Fais une liste des mots invariables que tu rates, et relis-la chaque soir pendant une semaine. Écris-les en couleur.",
  attention: ["« Parmi » n'a **jamais** de s, même s'il y a beaucoup de choses autour.", "Un adjectif employé comme adverbe reste invariable : Ces fleurs sentent **bon**. Elles parlent **fort**. Ils coûtent **cher**."],
  exemples: ["Il pleut [[toujours]] en juin.", "Il y avait [[beaucoup]] de monde.", "[[Parmi]] les élèves, il y a Koffi.", "Elles chantent [[faux]]."],
  retenir: "Adverbes, prépositions, conjonctions : jamais d'accord. Toujours, longtemps, beaucoup, parmi, déjà, après : à savoir par cœur.",
  q: [
    { q: "Il viendra ___.", o: ["toujour", "toujours"], a: 1, e: "Toujours s'écrit toujours avec un s." },
    { q: "Nous avons marché ___.", o: ["longtemps", "longtemp", "lontemps"], a: 0, e: "Longtemps : long + temps." },
    { q: "___ les invités, il y avait le maire.", o: ["Parmis", "Parmi"], a: 1, e: "Parmi ne prend jamais de s." },
    { q: "Ces mangues coûtent ___.", o: ["cher", "chères"], a: 0, e: "Cher est ici un adverbe (il précise coûtent) : invariable." },
    { q: "Il est ___ parti.", o: ["déja", "déjà", "dèja"], a: 1, e: "Déjà : é puis à." }
  ] },

{ id: "fonctions-recap", cat: "grammaire", titre: "Trouver la fonction d'un mot : la méthode pas à pas",
  bref: "Pour trouver la fonction d'un mot, pars toujours du verbe conjugué et pose les bonnes questions : qui ? quoi ? à qui ? où ? quand ? comment ?",
  explication: [
    "À l'examen, on te demande souvent : « Donne la **fonction** du mot souligné ». La fonction, c'est le **rôle** que joue le mot dans la phrase. Voici une méthode en **5 étapes**.",
    "**Étape 1 : trouve le verbe conjugué** de la phrase (ou de la proposition). Tout part de lui.",
    "**Étape 2 : trouve le sujet** avec « Qui est-ce qui ? » devant le verbe. Le mot est-il le sujet ? → fonction : **sujet**.",
    "**Étape 3 : le verbe est-il un verbe d'état** (être, sembler, paraître, devenir, rester…) ? Le mot qui suit dit comment est le sujet → **attribut du sujet**.",
    "**Étape 4 : pose les questions après le verbe.** Qui ? Quoi ? (sans préposition) → **COD**. À qui ? À quoi ? De qui ? De quoi ? → **COI** (ou **COS** s'il y a déjà un COD).",
    "**Étape 5 : pose les questions de circonstance.** Où ? Quand ? Comment ? Pourquoi ? Dans quel but ? Avec quoi ? → **complément circonstanciel** de lieu, temps, manière, cause, but, moyen.",
    "Et si le mot est **dans un groupe nominal**, à côté d'un nom ? Adjectif collé au nom → **épithète**. Groupe avec préposition qui complète un nom → **complément du nom**. Nom placé entre virgules qui donne une précision sur un autre nom → **apposition** (Koffi, **mon voisin**, est pêcheur)."
  ],
  truc: "Écris au brouillon : verbe → sujet → verbe d'état ? → qui/quoi ? → à qui/de quoi ? → où/quand/comment ? Suis toujours cet ordre.",
  attention: ["Ne réponds jamais par la **nature** quand on te demande la **fonction** : « nom » est une nature, « sujet » est une fonction.", "Indique toujours **de quel mot** dépend la fonction : « COD du verbe **mange** », « épithète du nom **case** »."],
  exemples: ["[[Mon voisin]] répare sa moto. → sujet de « répare »", "Mon voisin répare [[sa moto]]. → COD de « répare »", "Mon voisin, [[mécanicien]], répare sa moto. → apposition à « mon voisin »", "Mon voisin répare sa moto [[le dimanche]]. → CC de temps"],
  retenir: "Verbe d'abord. Puis : sujet ? attribut ? COD ? COI ? CC ? Et dans le GN : épithète, complément du nom, apposition.",
  q: [
    { q: "« Le ciel est bleu. » La fonction de « bleu » est ___.", o: ["épithète", "attribut du sujet", "COD"], a: 1, e: "Après le verbe d'état est : attribut du sujet." },
    { q: "« Aïcha, ma cousine, vit à Man. » « ma cousine » est ___.", o: ["sujet", "apposition", "COD"], a: 1, e: "Entre virgules, précision sur Aïcha : apposition." },
    { q: "« Il offre des fleurs à sa mère. » « à sa mère » est ___.", o: ["COD", "COS", "CC de lieu"], a: 1, e: "Il y a déjà un COD (des fleurs) : COS." },
    { q: "« Les enfants du village dansent. » « du village » est ___.", o: ["complément du nom", "CC de lieu"], a: 0, e: "Il complète le nom enfants : complément du nom." },
    { q: "« Nom » est ___.", o: ["une nature", "une fonction"], a: 0, e: "Nom, verbe, adjectif sont des natures. Sujet, COD sont des fonctions." }
  ] }

);
