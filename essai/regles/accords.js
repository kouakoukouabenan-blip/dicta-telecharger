// Règles d'accord : qui commande à qui dans la phrase.
(window.REGLES = window.REGLES || []).push(

{ id: 'sujet-verbe', cat: 'accords', titre: "L'accord du verbe avec son sujet",
  bref: "Le verbe s'accorde toujours avec son sujet. Pour trouver le sujet, pose la question « Qui est-ce qui ? » devant le verbe.",
  explication: [
    "Dans une phrase, le **verbe** dit ce qui se passe (manger, courir, être…). Le **sujet** dit **qui** fait l'action. Le sujet est le chef : c'est lui qui commande au verbe.",
    "Pour trouver le sujet, on pose la question **« Qui est-ce qui ? »** (ou « Qu'est-ce qui ? ») devant le verbe. Les enfants jouent. Qui est-ce qui joue ? **Les enfants**. C'est le sujet.",
    "Ensuite, on regarde si le sujet est au **singulier** (un seul) ou au **pluriel** (plusieurs), et à quelle **personne** il est (je, tu, il, nous, vous, ils).",
    "Si le sujet est au singulier, le verbe aussi : L'enfant **joue**. Si le sujet est au pluriel, le verbe aussi : Les enfants **jouent**. Avec ils ou elles, le verbe finit très souvent par **-nt**.",
    "Pour vérifier, remplace le sujet par un **pronom** : les enfants → **ils**, Awa → **elle**, Awa et moi → **nous**. Ils **jouent**. Elle **joue**. Nous **jouons**."
  ],
  truc: "Encadre le sujet avec « C'est… qui » : C'est les enfants qui jouent. Puis remplace-le par il, elle, ils ou elles.",
  attention: ["Le pronom **on** est toujours suivi d'un verbe au singulier, comme il : on **joue**, on **mange**.", "Ne te laisse pas tromper par un mot placé juste avant le verbe : Il **les** mange. Le sujet est il, pas les. On écrit **mange**."],
  exemples: ["Les élèves [[écoutent]] le maître. (ils écoutent)", "Ma sœur [[chante]]. (elle chante)", "Awa et moi [[partons]]. (nous partons)", "Je les [[regarde]]. (le sujet est je)"],
  retenir: "Qui est-ce qui ? → le sujet. Sujet pluriel → verbe pluriel.",
  q: [
    { q: "Les oiseaux ___ dans l'arbre.", o: ["chante", "chantent"], a: 1, e: "Qui est-ce qui chante ? Les oiseaux = ils : chantent." },
    { q: "Ma grand-mère ___ du foutou.", o: ["prépare", "préparent"], a: 0, e: "Ma grand-mère = elle : prépare." },
    { q: "Le maître les ___ souvent.", o: ["félicite", "félicitent"], a: 0, e: "Le sujet est le maître (il), pas « les » : félicite." },
    { q: "On ___ à la maison.", o: ["rentre", "rentrent"], a: 0, e: "On se conjugue comme il : rentre." },
    { q: "Toi et moi ___ amis.", o: ["sommes", "êtes", "sont"], a: 0, e: "Toi et moi = nous : sommes." }
  ] },

{ id: 'sujet-piege', cat: 'accords', titre: 'Le sujet piégé : éloigné, inversé ou « qui »',
  bref: "Le sujet n'est pas toujours juste avant le verbe. Il peut être loin, placé après le verbe, ou remplacé par « qui ».",
  explication: [
    "Parfois, le sujet se **cache**. Voici les trois pièges les plus fréquents en dictée.",
    "**Piège n°1 : le sujet est loin du verbe.** Les enfants **du voisin** jouent. Le mot juste avant le verbe est « voisin » (singulier), mais le sujet est **les enfants**. Qui est-ce qui joue ? Les enfants. On écrit **jouent**.",
    "**Piège n°2 : le sujet est après le verbe.** Dans la cour **jouent les enfants**. Sur la table **dort le chat**. Pose la question : qui est-ce qui joue ? Les enfants : **jouent**. Ce piège apparaît aussi dans les questions : Où vont **tes amis** ? (vont, car tes amis = ils).",
    "**Piège n°3 : le sujet est « qui ».** C'est moi **qui** ai gagné. Les filles **qui** chantent. Le mot « qui » remplace le mot juste avant lui. Pour accorder, regarde ce qu'il remplace : **les filles** qui chant**ent** (ils), c'est **moi** qui **ai** (je), c'est **toi** qui **as** (tu), c'est **nous** qui **avons**."
  ],
  truc: "Pose toujours la question « Qui est-ce qui ? » devant le verbe, même si la phrase semble évidente. Avec « qui », remonte au mot qu'il remplace.",
  attention: ["Dans les dictées du BEPC, ces pièges reviennent très souvent. Relis chaque verbe en cherchant son vrai sujet."],
  exemples: ["Les fruits du manguier [[tombent]]. (les fruits)", "Au loin [[chantent]] les coqs. (les coqs)", "C'est moi qui [[ai]] raison.", "Les nuages qui [[passent]] sont gris."],
  retenir: "Sujet loin, après le verbe ou « qui » : toujours chercher le vrai sujet.",
  q: [
    { q: "Les cahiers de mon frère ___ sur la table.", o: ["est", "sont"], a: 1, e: "Qui est-ce qui est sur la table ? Les cahiers (pluriel) : sont." },
    { q: "Dans la savane ___ les éléphants.", o: ["marche", "marchent"], a: 1, e: "Qui est-ce qui marche ? Les éléphants : marchent." },
    { q: "C'est moi qui ___ fini le premier.", o: ["ai", "a"], a: 0, e: "Qui remplace moi (je) : j'ai → ai." },
    { q: "Les mangues que vend ma mère ___ sucrées.", o: ["est", "sont"], a: 1, e: "Qui est-ce qui est sucré ? Les mangues : sont." },
    { q: "C'est toi qui ___ gagné.", o: ["as", "a"], a: 0, e: "Qui remplace toi (tu) : tu as." }
  ] },

{ id: 'sujets-multiples', cat: 'accords', titre: 'Plusieurs sujets pour un verbe',
  bref: "Quand il y a plusieurs sujets reliés par « et », le verbe se met au pluriel.",
  explication: [
    "Un verbe peut avoir **plusieurs sujets**. Awa **et** Koffi chantent. Le chat **et** le chien dorment. Deux personnes ou deux choses font l'action : le verbe est donc au **pluriel**.",
    "Pour trouver la bonne personne, remplace tous les sujets par **un seul pronom** :",
    "**Awa et Koffi** → **ils** : ils chant**ent**. **Toi et moi** → **nous** : nous chant**ons**. **Toi et Awa** → **vous** : vous chant**ez**. **Ma mère et moi** → **nous** : nous **partons**.",
    "Retiens l'ordre de priorité : s'il y a **moi** dans les sujets, c'est **nous**. S'il y a **toi** (et pas moi), c'est **vous**. Sinon, c'est **ils** ou **elles**."
  ],
  truc: "Remplace tous les sujets par un seul pronom : moi dans le groupe → nous ; toi → vous ; sinon → ils.",
  attention: ["Avec **ou** ou **ni**, ça dépend du sens, mais le plus souvent on met aussi le pluriel : Ni Awa ni Koffi ne **sont** venus."],
  exemples: ["Le riz et la sauce [[sont]] prêts. (ils)", "Ma sœur et moi [[allons]] à l'école. (nous)", "Toi et ton frère [[êtes]] en retard. (vous)"],
  retenir: "Plusieurs sujets = pluriel. Moi → nous, toi → vous, sinon ils/elles.",
  q: [
    { q: "Le lion et la lionne ___ sous l'arbre.", o: ["dort", "dorment"], a: 1, e: "Deux sujets = ils : dorment." },
    { q: "Mon père et moi ___ au marché.", o: ["allons", "vont", "allez"], a: 0, e: "Il y a moi : nous allons." },
    { q: "Toi et Koffi ___ très sages.", o: ["sont", "êtes", "sommes"], a: 1, e: "Il y a toi : vous êtes." },
    { q: "La pluie et le vent ___ les arbres.", o: ["secoue", "secouent"], a: 1, e: "Deux sujets = ils : secouent." },
    { q: "Awa et moi ___ la même classe.", o: ["avons", "ont"], a: 0, e: "Il y a moi : nous avons." }
  ] },

{ id: 'accord-gn', cat: 'accords', titre: "L'accord dans le groupe nominal",
  bref: "Dans un groupe nominal, le nom est le chef. Le déterminant et les adjectifs prennent le même genre et le même nombre que lui.",
  explication: [
    "Un **groupe nominal** est un groupe de mots construit autour d'un **nom** : **une belle robe rouge**. Le nom (robe) est le **chef**. Les autres mots l'accompagnent : le **déterminant** (une) et les **adjectifs** (belle, rouge).",
    "Le chef donne ses ordres : tous les mots qui l'accompagnent prennent **son genre** (masculin ou féminin) et **son nombre** (singulier ou pluriel).",
    "Un petit chat noir → une petit**e** chatte noir**e** (féminin) → des petit**s** chat**s** noir**s** (pluriel) → des petit**es** chatte**s** noir**es** (féminin pluriel).",
    "Pour bien accorder, fais toujours ces trois étapes : 1. Trouve le **nom**. 2. Demande-toi : masculin ou féminin ? singulier ou pluriel ? 3. Accorde **chaque** adjectif, même s'il est loin du nom.",
    "L'adjectif peut aussi être séparé du nom par le verbe être : Les fleurs sont **belles**. Ces adjectifs (qu'on appelle « attributs ») s'accordent aussi avec le sujet."
  ],
  truc: "Pour chaque adjectif, demande : « Qui est-ce qui est… ? ». Qui est-ce qui est rouge ? La robe → rouge (féminin singulier).",
  attention: ["Quand un adjectif accompagne un nom masculin et un nom féminin ensemble, il se met au **masculin pluriel** : un pantalon et une chemise **neufs**."],
  exemples: ["Des mangues [[mûres]] et [[sucrées]].", "Les élèves sont [[attentifs]].", "Une [[grande]] maison [[blanche]].", "Un garçon et une fille [[polis]]."],
  retenir: "Le nom est le chef : déterminant et adjectifs prennent son genre et son nombre.",
  q: [
    { q: "J'ai acheté des pagnes ___.", o: ["neuf", "neufs", "neuves"], a: 1, e: "Pagnes est masculin pluriel : neufs." },
    { q: "Les filles sont ___.", o: ["content", "contents", "contentes"], a: 2, e: "Filles est féminin pluriel : contentes." },
    { q: "Une ___ nouvelle !", o: ["bon", "bonne", "bonnes"], a: 1, e: "Nouvelle est féminin singulier : bonne." },
    { q: "Mon frère et ma sœur sont ___.", o: ["gentils", "gentilles"], a: 0, e: "Masculin + féminin : masculin pluriel, gentils." },
    { q: "Les rues ___ sont pleines de monde.", o: ["étroit", "étroits", "étroites"], a: 2, e: "Rues est féminin pluriel : étroites." }
  ] },

{ id: 'couleurs', cat: 'accords', titre: 'Les adjectifs de couleur',
  bref: "Un adjectif de couleur simple s'accorde (des robes vertes). Un nom utilisé comme couleur ou une couleur composée reste invariable (des robes orange, des yeux bleu clair).",
  explication: [
    "Les **adjectifs de couleur** simples s'accordent comme tous les adjectifs : des robes **vertes**, des chemises **blanches**, des pagnes **noirs**.",
    "Mais attention : beaucoup de couleurs sont en réalité des **noms** de choses (un fruit, une fleur, une pierre). Quand on utilise un nom comme couleur, il reste **invariable** : des robes **orange** (comme le fruit), des yeux **marron** (comme le fruit), des rubans **citron**.",
    "Exceptions à retenir : **rose**, **mauve**, **pourpre**, **fauve** et **écarlate** s'accordent quand même : des robes **roses**.",
    "Quand la couleur est faite de **plusieurs mots**, elle reste **invariable** : des yeux **bleu clair**, des pagnes **vert foncé**, des chemises **bleu ciel**.",
    "Quand il y a **deux couleurs** pour la même chose, chacune garde sa forme : des drapeaux **orange, blanc et vert**."
  ],
  truc: "Demande-toi : cette couleur est-elle aussi le nom d'une chose (fruit, fleur, pierre) ? Si oui : invariable (sauf rose, mauve, pourpre, fauve, écarlate).",
  attention: ["Le drapeau de la Côte d'Ivoire est **orange, blanc et vert**. Au pluriel : des drapeaux **orange, blanc et vert**."],
  exemples: ["Des chemises [[blanches]].", "Des pagnes [[orange]] (orange = un fruit).", "Des robes [[roses]] (exception).", "Des yeux [[bleu clair]]."],
  retenir: "Couleur simple : accord. Nom de chose ou couleur composée : invariable (sauf rose, mauve, pourpre, fauve, écarlate).",
  q: [
    { q: "Elle porte des sandales ___.", o: ["blanche", "blanches"], a: 1, e: "Blanc est un vrai adjectif de couleur : il s'accorde, blanches." },
    { q: "Il a des yeux ___.", o: ["marron", "marrons"], a: 0, e: "Marron est le nom d'un fruit : invariable." },
    { q: "Ma tante a acheté des pagnes ___.", o: ["orange", "oranges"], a: 0, e: "Orange est le nom d'un fruit : invariable." },
    { q: "Les fleurs ___ sont jolies.", o: ["rose", "roses"], a: 1, e: "Rose est une exception : elle s'accorde, roses." },
    { q: "Des chemises ___.", o: ["bleu clair", "bleues claires"], a: 0, e: "Couleur composée de deux mots : invariable." }
  ] },

{ id: 'pp-seul', cat: 'accords', titre: 'Le participe passé employé seul',
  bref: "Quand le participe passé est employé sans auxiliaire, il s'accorde comme un adjectif avec le nom qu'il accompagne.",
  explication: [
    "Le **participe passé** est la forme du verbe qu'on trouve dans « j'ai **mangé** », « il est **parti** », « elle a **pris** ».",
    "Parfois, il est **seul**, sans être ni avoir devant lui. Il se comporte alors exactement comme un **adjectif** : il s'accorde avec le **nom** qu'il accompagne.",
    "Une porte **fermée**. Des fenêtres **ouvertes**. Des mangues **cueillies** ce matin. Un travail **fini**. Des devoirs **finis**.",
    "Le test : demande « Qui est-ce qui est… ? ». Qui est-ce qui est cueilli ? Les mangues (féminin pluriel) → **cueillies**.",
    "On le trouve souvent en début de phrase : **Arrivée** devant la salle, elle a respiré. Qui est-ce qui est arrivé ? Elle (Aïcha) → **arrivée**."
  ],
  truc: "Pas d'auxiliaire ? Fais comme pour un adjectif : cherche le nom et accorde.",
  attention: ["Pour trouver la fin muette d'un participe, mets-le au féminin : pris → prise, écrit → écrite, mis → mise."],
  exemples: ["Des lettres [[écrites]] à la main.", "Un plat [[préparé]] par ma mère.", "[[Fatigués]], les enfants dorment.", "La porte [[fermée]] à clé."],
  retenir: "Participe passé seul = adjectif : il s'accorde avec le nom.",
  q: [
    { q: "Les fenêtres ___ laissent entrer l'air.", o: ["ouvert", "ouverts", "ouvertes"], a: 2, e: "Fenêtres est féminin pluriel : ouvertes." },
    { q: "___, la petite fille s'endort.", o: ["Fatigué", "Fatiguée"], a: 1, e: "Qui est fatigué ? La petite fille : fatiguée." },
    { q: "Voici les devoirs ___.", o: ["fini", "finis", "finies"], a: 1, e: "Devoirs est masculin pluriel : finis." },
    { q: "Une lettre ___ au crayon.", o: ["écrit", "écrite"], a: 1, e: "Lettre est féminin singulier : écrite." },
    { q: "Les fruits ___ ce matin sont frais.", o: ["cueilli", "cueillis"], a: 1, e: "Fruits est masculin pluriel : cueillis." }
  ] },

{ id: 'ppetre', cat: 'accords', titre: 'Le participe passé avec être',
  bref: "Avec l'auxiliaire être, le participe passé s'accorde avec le sujet, comme un adjectif.",
  explication: [
    "Certains verbes forment leurs temps composés avec l'auxiliaire **être** : je **suis** parti, elle **est** venue, ils **sont** arrivés. Ce sont surtout des verbes de **mouvement** (aller, venir, partir, arriver, entrer, sortir, monter, descendre, tomber, naître, mourir, rester…).",
    "La règle est simple : avec **être**, le participe passé s'accorde avec le **sujet**, en genre et en nombre. Exactement comme un adjectif.",
    "Pose la question **« Qui est-ce qui est… ? »** : Qui est-ce qui est parti ? **Elle** (féminin singulier) → elle est parti**e**. Qui est-ce qui est arrivé ? **Les enfants** (masculin pluriel) → ils sont arrivé**s**.",
    "Les quatre formes : il est parti (rien), elle est parti**e** (+ e), ils sont parti**s** (+ s), elles sont parti**es** (+ es).",
    "Avec **je**, **tu**, **nous**, **vous**, il faut savoir qui parle ! Si c'est une fille qui dit « je », elle écrit : je suis arrivé**e**. Si le maître parle à toute la classe : vous êtes arrivé**s**."
  ],
  truc: "Être = comme un adjectif. Demande « Qui est-ce qui est… ? » et accorde avec la réponse.",
  attention: ["Ne confonds pas avec le passif : La maison **a été** construite (été + participe → on accorde aussi avec le sujet : construit**e**)."],
  exemples: ["Elle est [[partie]] tôt.", "Les enfants sont [[arrivés]].", "Mes sœurs sont [[venues]].", "Aïcha, tu es [[rentrée]] ?"],
  retenir: "Avec être : le participe s'accorde avec le sujet.",
  q: [
    { q: "Les filles sont sort___.", o: ["i", "ie", "is", "ies"], a: 3, e: "Sujet féminin pluriel : sorties." },
    { q: "Mon père est rentr___ tard.", o: ["é", "ée", "és", "ées"], a: 0, e: "Sujet masculin singulier : rentré." },
    { q: "Ma grand-mère est n___ au village.", o: ["é", "ée", "és"], a: 1, e: "Ma grand-mère = féminin singulier : née." },
    { q: "Les élèves sont mont___ dans le car.", o: ["é", "és", "ées"], a: 1, e: "Les élèves (masculin pluriel par défaut) : montés." },
    { q: "Awa et Fatou sont tomb___.", o: ["é", "és", "ées"], a: 2, e: "Deux filles = féminin pluriel : tombées." }
  ] },

{ id: 'ppavoir', cat: 'accords', titre: 'Le participe passé avec avoir',
  bref: "Avec avoir, le participe passé ne s'accorde jamais avec le sujet. Il s'accorde avec le COD seulement si le COD est placé avant le verbe.",
  explication: [
    "C'est la règle la plus célèbre de la dictée ! On va la découper en petites étapes.",
    "**Étape 1 : avec avoir, on ne regarde JAMAIS le sujet.** Elle a mangé. Elles ont mangé. Le sujet change, mais **mangé** ne bouge pas.",
    "**Étape 2 : on cherche le COD.** Le COD (complément d'objet direct) répond à la question **« quoi ? »** ou **« qui ? »** posée après le verbe. Elle a mangé **quoi** ? **Les mangues**. « Les mangues » est le COD.",
    "**Étape 3 : on regarde où est le COD.** S'il est **après** le verbe, on n'accorde **pas** : Elle a mangé **les mangues** → **mangé**. S'il est **avant** le verbe, on accorde **avec lui** : Les mangues **qu'**elle a mangé**es** → elle a mangé quoi ? **qu'**, qui remplace « les mangues » (féminin pluriel), placé avant → mangé**es**.",
    "Le COD placé avant est presque toujours un de ces petits mots : **que (qu')**, **le, la, l', les**, **me, te, nous, vous**. Exemple : Ces règles, je **les** ai appris**es** (les = ces règles, féminin pluriel). La lettre **que** j'ai écrit**e** (que = la lettre)."
  ],
  truc: "Avec avoir, pose la question « quoi ? » après le participe. Pas de réponse avant le verbe ? On n'accorde pas. Réponse avant (que, les, la…) ? On accorde avec elle.",
  attention: ["S'il n'y a pas de COD du tout, on n'accorde jamais : Elles ont **dormi**. Ils ont **couru**.", "Le petit mot **en** ne fait pas accorder : Des mangues, j'en ai **mangé**."],
  exemples: ["Elle a [[mangé]] les mangues. (COD après)", "Les mangues qu'elle a [[mangées]]. (COD avant)", "Ces règles, je les ai [[apprises]].", "Elles ont [[dormi]]. (pas de COD)"],
  retenir: "Avoir : jamais d'accord avec le sujet. Accord avec le COD seulement s'il est placé avant.",
  q: [
    { q: "Les lettres que j'ai écrit___ sont parties.", o: ["(rien)", "e", "s", "es"], a: 3, e: "J'ai écrit quoi ? que = les lettres (féminin pluriel), placé avant : écrites." },
    { q: "Ma mère a prépar___ le repas.", o: ["é", "ée", "és", "ées"], a: 0, e: "COD « le repas » placé après : pas d'accord." },
    { q: "Ces chansons, je les ai entend___ hier.", o: ["u", "ue", "us", "ues"], a: 3, e: "COD « les » = ces chansons, placé avant : entendues." },
    { q: "Les filles ont chant___ toute la soirée.", o: ["é", "ées"], a: 0, e: "Avec avoir, on ne regarde pas le sujet. Pas de COD : chanté." },
    { q: "La robe que tu as choisi___ est belle.", o: ["(rien)", "e", "es"], a: 1, e: "Tu as choisi quoi ? que = la robe, placé avant : choisie." }
  ] },

{ id: 'pp-pronominaux', cat: 'accords', titre: 'Le participe passé des verbes pronominaux',
  bref: "Les verbes en « se » (se laver, se lever) prennent être, mais on les accorde comme avec avoir : avec le COD placé avant, souvent « se ».",
  explication: [
    "Un **verbe pronominal** se conjugue avec un pronom en plus : je **me** lave, il **se** lève, elles **se** sont promenées. Au passé composé, il prend toujours l'auxiliaire **être**.",
    "Dans la plupart des cas (et dans presque toutes les dictées), le participe s'accorde avec le **sujet** : Elle s'est lev**ée**. Ils se sont promen**és**. Aïcha s'est relu**e**.",
    "Pourquoi ? Parce que le pronom **se** est le COD et il représente le sujet lui-même : Elle a levé **qui** ? **Se**, c'est-à-dire elle-même. Le COD est placé avant, donc on accorde.",
    "**Le piège** : quand il y a un autre COD placé **après** le verbe, on n'accorde pas. Elle s'est lavé **les mains**. Elle a lavé quoi ? Les mains (placé après). Ici, « se » veut dire « à elle », ce n'est plus le COD. Donc : **lavé**, sans e.",
    "Compare : Elle s'est lavé**e** (elle a lavé elle-même). Elle s'est lavé **les mains** (elle a lavé les mains à elle)."
  ],
  truc: "Remplace être par avoir et pose la question « quoi ? ». Elle a lavé quoi ? Elle-même (se, avant) → lavée. Les mains (après) → lavé.",
  attention: ["Quelques verbes ne s'accordent jamais car « se » veut dire « à soi » : ils se sont **parlé**, elles se sont **souri**, ils se sont **téléphoné** (on parle À quelqu'un)."],
  exemples: ["Aïcha s'est [[levée]] tôt.", "Les enfants se sont [[amusés]].", "Elle s'est [[lavé]] les mains.", "Elles se sont [[parlé]] au téléphone."],
  retenir: "Pronominal : accord avec « se » s'il est COD (le plus souvent = accord avec le sujet). Pas d'accord si un COD suit le verbe.",
  q: [
    { q: "Ma sœur s'est réveill___ à six heures.", o: ["é", "ée"], a: 1, e: "Elle a réveillé qui ? Se = elle-même, avant : réveillée." },
    { q: "Les garçons se sont bien amus___.", o: ["é", "és"], a: 1, e: "Ils ont amusé qui ? Eux-mêmes : amusés." },
    { q: "Elle s'est lav___ les cheveux.", o: ["é", "ée"], a: 0, e: "Elle a lavé quoi ? Les cheveux, placé après : lavé." },
    { q: "Aïcha s'est relu___ trois fois.", o: ["(rien)", "e"], a: 1, e: "Elle a relu qui ? Elle-même : relue." },
    { q: "Elles se sont téléphon___ hier.", o: ["é", "ées"], a: 0, e: "On téléphone À quelqu'un : se n'est pas COD, pas d'accord." }
  ] },

{ id: 'tout', cat: 'accords', titre: 'tout, toute, tous, toutes',
  bref: "Devant un nom, tout s'accorde (tous les jours, toutes les filles). Devant un adjectif, il veut dire « tout à fait » et reste souvent invariable.",
  explication: [
    "**Devant un nom ou un déterminant**, tout s'accorde avec le nom : **tout** le village (masculin singulier), **toute** la classe (féminin singulier), **tous** les enfants (masculin pluriel), **toutes** les filles (féminin pluriel).",
    "**Tout seul**, comme pronom, il s'accorde aussi : Ils sont **tous** venus (on prononce le s : [tus]). Elles sont **toutes** là.",
    "**Devant un adjectif**, tout veut dire **tout à fait**, **complètement**. Il est alors **invariable** : Ils sont **tout** contents. Elle est **tout** étonnée.",
    "**Une seule exception** : devant un adjectif féminin qui commence par une **consonne** (ou un h aspiré), on l'accorde pour que ça sonne mieux : Elle est **toute** petite. Elles sont **toutes** contentes. Mais : elle est **tout** heureuse (h muet), **tout** émue (voyelle)."
  ],
  truc: "Devant un nom → accord. Devant un adjectif → « tout à fait », invariable, sauf devant un adjectif féminin qui commence par une consonne.",
  attention: ["**Tous** les jours (pas « tout les jours ») : jours est masculin pluriel."],
  exemples: ["[[Tous]] les élèves sont là.", "[[Toute]] la famille mange.", "Ils sont [[tout]] contents.", "Elle est [[toute]] petite."],
  retenir: "tout + nom = accord. tout + adjectif = invariable (sauf féminin + consonne).",
  q: [
    { q: "Je vais à l'école ___ les jours.", o: ["tout", "tous"], a: 1, e: "Jours est masculin pluriel : tous." },
    { q: "___ la classe applaudit.", o: ["Tout", "Toute"], a: 1, e: "Classe est féminin singulier : toute." },
    { q: "Les enfants sont ___ joyeux.", o: ["tout", "tous"], a: 0, e: "Devant un adjectif masculin : tout à fait joyeux, invariable." },
    { q: "Ma petite sœur est ___ petite.", o: ["tout", "toute"], a: 1, e: "Adjectif féminin commençant par une consonne : toute." },
    { q: "Les filles sont ___ venues.", o: ["tout", "toutes"], a: 1, e: "Pronom qui remplace les filles : toutes." }
  ] },

{ id: 'nombres', cat: 'accords', titre: 'Écrire les nombres : vingt, cent, mille',
  bref: "Mille ne prend jamais de s. Vingt et cent prennent un s quand ils sont multipliés et terminent le nombre.",
  explication: [
    "Les nombres en lettres sont presque tous **invariables** : deux, trois, quatre… ne changent jamais.",
    "**Mille** ne prend **jamais** de s : deux **mille**, trois **mille** élèves.",
    "**Vingt** et **cent** prennent un **s** quand deux conditions sont réunies : 1. ils sont **multipliés** (il y a un nombre devant eux) ; 2. ils sont à la **fin** du nombre.",
    "Exemples : quatre-**vingts** (4 × 20, à la fin) → s. Deux **cents** (2 × 100, à la fin) → s. Mais : quatre-**vingt**-deux (pas à la fin) → pas de s. Deux **cent** trois (pas à la fin) → pas de s. Cent (un seul cent, pas multiplié) → pas de s.",
    "**Les traits d'union** : depuis 1990, on peut relier tous les mots d'un nombre par des traits d'union : vingt-et-un, deux-cent-trois. L'ancienne façon (sans trait d'union autour de cent et mille, et « vingt et un ») est aussi acceptée."
  ],
  truc: "Vingt et cent : un s seulement s'ils sont multipliés ET à la fin. Mille : jamais.",
  attention: ["**Million** et **milliard** sont des noms : ils prennent un s. Deux **millions** d'habitants."],
  exemples: ["Quatre-[[vingts]] élèves.", "Quatre-[[vingt]]-dix ans.", "Trois [[cents]] francs.", "Trois [[cent]] cinquante francs.", "Deux [[mille]] personnes."],
  retenir: "mille : jamais de s. vingt, cent : s si multipliés et en fin de nombre.",
  q: [
    { q: "Mon grand-père a quatre-___ ans.", o: ["vingt", "vingts"], a: 1, e: "4 × 20, à la fin du nombre : vingts." },
    { q: "Ce livre coûte deux ___ francs.", o: ["mille", "milles"], a: 0, e: "Mille ne prend jamais de s." },
    { q: "Il y a trois ___ élèves dans l'école.", o: ["cent", "cents"], a: 1, e: "3 × 100, à la fin : cents." },
    { q: "Deux ___ vingt personnes sont venues.", o: ["cent", "cents"], a: 0, e: "Cent n'est pas à la fin du nombre : pas de s." },
    { q: "La Côte d'Ivoire compte des ___ d'habitants.", o: ["million", "millions"], a: 1, e: "Million est un nom : il prend un s au pluriel." }
  ] },

{ id: 'meme', cat: 'accords', titre: 'même ou mêmes',
  bref: "Devant ou après un nom, même s'accorde (les mêmes livres). Quand il veut dire « aussi » ou « y compris », il est invariable.",
  explication: [
    "**Même adjectif** : il signifie **pareil, identique** ou **en personne**. Il s'accorde avec le nom ou le pronom : Nous avons les **mêmes** chaussures. Ils sont venus eux-**mêmes**.",
    "**Même adverbe** : il signifie **aussi**, **y compris**, **jusqu'à**. Il est alors **invariable** : **Même** les enfants ont compris (aussi les enfants). Il travaille **même** le dimanche.",
    "Le test : remplace par **aussi** ou **y compris**. Si ça marche, même est invariable. Sinon, il s'accorde."
  ],
  truc: "aussi / y compris → même (invariable). pareil / en personne → même(s) accordé.",
  attention: ["Avec les pronoms : moi-**même**, toi-**même**, nous-**mêmes**, vous-**mêmes**, eux-**mêmes**, elles-**mêmes**."],
  exemples: ["Nous avons les [[mêmes]] idées.", "Ils l'ont fait eux-[[mêmes]].", "[[Même]] les plus forts se trompent."],
  retenir: "même = pareil → s'accorde. même = aussi → invariable.",
  q: [
    { q: "Nous portons les ___ uniformes.", o: ["même", "mêmes"], a: 1, e: "Uniformes pareils : mêmes, accordé." },
    { q: "___ les adultes ont eu peur.", o: ["Même", "Mêmes"], a: 0, e: "Aussi les adultes : même, invariable." },
    { q: "Elles ont réparé la porte elles-___.", o: ["même", "mêmes"], a: 1, e: "Elles en personne : elles-mêmes." },
    { q: "Il pleut ___ en saison sèche.", o: ["même", "mêmes"], a: 0, e: "Aussi en saison sèche : même." },
    { q: "Ces deux filles ont le ___ âge.", o: ["même", "mêmes"], a: 0, e: "Âge est singulier : le même âge." }
  ] },

{ id: 'demi-nu', cat: 'accords', titre: 'demi et nu',
  bref: "Avant le nom avec un trait d'union, demi et nu sont invariables (une demi-heure, nu-pieds). Après le nom, ils s'accordent (une heure et demie, pieds nus).",
  explication: [
    "**demi** et **nu** suivent la même logique : tout dépend de leur **place**.",
    "**Placés avant le nom**, reliés par un **trait d'union**, ils ne changent **jamais** : une **demi**-heure, deux **demi**-journées, marcher **nu**-pieds, **nu**-tête.",
    "**Placés après le nom**, ils s'accordent. **Nu** s'accorde en genre et en nombre : les pieds **nus**, la tête **nue**, les jambes **nues**. **Demi** s'accorde seulement en **genre** (jamais de s), car il veut dire « et la moitié d'un(e) » : une heure et **demie**, deux heures et **demie**, un kilo et **demi**."
  ],
  truc: "Avant + trait d'union : invariable. Après le nom : nu s'accorde comme un adjectif, demi s'accorde seulement au féminin.",
  attention: ["**À demi** et **à nu** restent invariables : une porte à **demi** ouverte."],
  exemples: ["Une [[demi]]-heure.", "Deux heures et [[demie]].", "Les enfants courent [[pieds nus]].", "Ils marchent [[nu]]-pieds."],
  retenir: "demi-, nu- : invariables. … et demie, … nus : accordés.",
  q: [
    { q: "Je t'attends depuis une ___-heure.", o: ["demi", "demie"], a: 0, e: "Avant le nom avec trait d'union : demi, invariable." },
    { q: "Il est trois heures et ___.", o: ["demi", "demie", "demies"], a: 1, e: "Après heure (féminin) : demie, jamais de s." },
    { q: "Les enfants courent pieds ___.", o: ["nu", "nus"], a: 1, e: "Après le nom pieds (masculin pluriel) : nus." },
    { q: "Il marche ___-pieds sur le sable.", o: ["nu", "nus"], a: 0, e: "Avant le nom avec trait d'union : nu, invariable." },
    { q: "Elle sort la tête ___.", o: ["nu", "nue"], a: 1, e: "Après tête (féminin) : nue." }
  ] },
{ id: "collectifs", cat: "accords", titre: "La plupart, beaucoup, un groupe de : accord avec un sujet collectif",
  bref: "Après la plupart, beaucoup, peu, combien, le verbe est au pluriel. Après un groupe de, une foule de, une bande de, on accorde avec le mot le plus important pour le sens.",
  explication: [
    "Certains sujets parlent d'une **quantité** de personnes ou de choses. Ils posent souvent problème pour l'accord du verbe.",
    "**Les adverbes de quantité** : **la plupart**, **beaucoup**, **peu**, **trop**, **assez**, **combien**, **tant**, **nombre de**. Le verbe s'accorde avec le **nom qui suit** (souvent pluriel) : **La plupart des élèves sont** présents. **Beaucoup de gens pensent** ainsi. Même sans nom : **La plupart sont** venus.",
    "**Les noms collectifs** : **un groupe de**, **une foule de**, **une bande de**, **un troupeau de**, **une dizaine de**, **une partie de**, **la moitié de**. On a le choix : on accorde avec le **collectif** (singulier) si on voit **l'ensemble**, ou avec le **complément** (pluriel) si on pense **aux individus**. **Une foule de supporters envahit** le stade (on voit la foule comme un tout). **Une dizaine d'élèves sont** absents (on pense aux élèves).",
    "**Plus d'un** est suivi du **singulier** : **Plus d'un** élève **a** réussi. **Moins de deux** est suivi du pluriel : Moins de deux élèves **ont** échoué.",
    "**L'un et l'autre** est suivi du **pluriel** ; **ni l'un ni l'autre** peut être au singulier ou au pluriel."
  ],
  truc: "Après la plupart et beaucoup de, mets toujours le pluriel. Après un groupe de, demande-toi : est-ce que je vois le groupe, ou chaque personne ?",
  attention: ["**Le peu de** : si le peu veut dire « le manque », le verbe est au singulier : **Le peu d'efforts** qu'il a fait **explique** son échec.", "Les participes et adjectifs suivent le même accord : La plupart des filles sont **parties**."],
  exemples: ["[[La plupart]] des pêcheurs [[sont]] rentrés.", "[[Beaucoup]] d'enfants [[aiment]] le football.", "Un troupeau de bœufs [[traverse]] la route.", "[[Plus d'un]] candidat [[a]] eu peur."],
  retenir: "La plupart, beaucoup, peu + verbe pluriel. Un groupe de : selon le sens. Plus d'un : singulier.",
  q: [
    { q: "La plupart des élèves ___ le BEPC.", o: ["prépare", "préparent"], a: 1, e: "Après la plupart : pluriel." },
    { q: "Beaucoup de femmes ___ au marché.", o: ["vend", "vendent"], a: 1, e: "Accord avec femmes : pluriel." },
    { q: "Plus d'un spectateur ___ applaudi.", o: ["a", "ont"], a: 0, e: "Plus d'un : singulier." },
    { q: "La plupart ___ partis tôt.", o: ["est", "sont"], a: 1, e: "La plupart (seul) : pluriel." },
    { q: "Peu de gens ___ la réponse.", o: ["connaît", "connaissent"], a: 1, e: "Peu de gens : pluriel." }
  ] },

{ id: "chaque-chacun", cat: "accords", titre: "chaque, chacun, aucun, nul, personne, rien",
  bref: "Chaque, chacun, aucun, nul, personne, rien sont toujours au singulier, et le verbe aussi : Chaque élève a son cahier. Aucun n'est venu.",
  explication: [
    "Certains mots parlent de **chaque élément un par un**, ou de **zéro élément**. Ils sont toujours au **singulier**.",
    "**Chaque** est un déterminant toujours **singulier** : **chaque** jour, **chaque** élève. Jamais « chaques ». Le verbe est au singulier : **Chaque** enfant **reçoit** un cadeau.",
    "**Chacun**, **chacune** est un pronom singulier : **Chacun fait** ce qu'il veut. **Chacune** des filles **a** son pagne.",
    "**Aucun**, **aucune**, **nul**, **nulle** (= pas un seul) sont au **singulier** : **Aucun** élève **n'est** absent. **Nulle** part. Exception : devant un nom qui n'existe qu'au pluriel : **aucuns** frais.",
    "**Personne** et **rien** (pronoms) : le verbe est au **singulier** et l'adjectif au **masculin** : **Personne n'est venu**. **Rien n'est** perdu.",
    "N'oublie pas le **ne** avec aucun, nul, personne, rien : Je **ne** vois **personne**. **Rien ne** bouge."
  ],
  truc: "Chaque = « un par un » : on regarde un seul élément à la fois, donc singulier.",
  attention: ["**Chacun** suivi de « son, sa, ses » ou de « leur, leurs » : Ils sont rentrés **chacun chez soi** / chacun chez eux (les deux se disent). Retiens surtout : **chacun** = singulier.", "« **Personne** » (le nom : une personne) est féminin ; « **personne** » pronom (= nul) est masculin : Personne n'est **venu**."],
  exemples: ["[[Chaque]] matin, il [[court]].", "[[Chacun]] de nous [[doit]] participer.", "[[Aucune]] fille n'[[est]] en retard.", "[[Rien]] n'est impossible."],
  retenir: "Chaque, chacun, aucun, nul, personne, rien → singulier.",
  q: [
    { q: "___ élève doit apporter un stylo.", o: ["Chaque", "Chaques"], a: 0, e: "Chaque est toujours singulier." },
    { q: "Chacun des joueurs ___ son maillot.", o: ["a", "ont"], a: 0, e: "Chacun : singulier." },
    { q: "Aucun de mes amis n'___ venu.", o: ["est", "sont"], a: 0, e: "Aucun : singulier." },
    { q: "Personne n'est ___.", o: ["venu", "venue", "venus"], a: 0, e: "Personne pronom : masculin singulier." },
    { q: "Je n'ai ___ problème.", o: ["aucun", "aucuns"], a: 0, e: "Aucun : singulier." }
  ] },

{ id: "pp-infinitif", cat: "accords", titre: "Le participe passé suivi d'un infinitif, et avec en",
  bref: "Avec avoir, quand un infinitif suit le participe, on accorde seulement si le COD placé avant fait l'action de l'infinitif. Fait suivi d'un infinitif ne s'accorde jamais. Avec en, pas d'accord.",
  explication: [
    "Tu connais la règle : avec **avoir**, le participe passé s'accorde avec le **COD placé avant**. Mais que faire quand le participe est suivi d'un **infinitif** ?",
    "**La question à poser** : est-ce que le COD (placé avant) **fait l'action** de l'infinitif ?",
    "**Oui** → on accorde. Les chanteuses que j'ai **entendues** chanter. (Ce sont les chanteuses **qui chantent** → accord.)",
    "**Non** → on n'accorde pas. Les chansons que j'ai **entendu** chanter. (Les chansons ne chantent pas : **quelqu'un chante les chansons** → pas d'accord.)",
    "**Fait** suivi d'un infinitif est **toujours invariable** : La maison qu'il a **fait** construire. Elle s'est **fait** couper les cheveux. **Laissé** suivi d'un infinitif peut aussi rester invariable (règle de 1990) : Elle s'est **laissé** convaincre.",
    "**Avec le pronom en** comme COD, le participe ne s'accorde **pas** : Des mangues ? J'en ai **mangé** trois. Des histoires, il en a **raconté**!"
  ],
  truc: "Remplace l'infinitif par « en train de… » : J'ai entendu les chanteuses en train de chanter → oui, elles font l'action → accord.",
  attention: ["Les participes **dû**, **pu**, **voulu** suivis d'un infinitif sous-entendu restent invariables : Il a fait tous les efforts qu'il a **pu** (faire).", "Les verbes impersonnels ne s'accordent jamais : Les fortes pluies qu'il y a **eu**. La chaleur qu'il a **fait**."],
  exemples: ["Les oiseaux que j'ai [[vus]] voler. (les oiseaux volent)", "Les arbres que j'ai [[vu]] abattre. (on abat les arbres)", "Les robes qu'elle a [[fait]] coudre.", "Des mangues, j'en ai [[cueilli]] dix."],
  retenir: "COD + infinitif : accord seulement si le COD fait l'action. Fait + infinitif : invariable. En : pas d'accord.",
  q: [
    { q: "Les enfants que j'ai ___ jouer.", o: ["regardé", "regardés"], a: 1, e: "Les enfants jouent eux-mêmes : accord." },
    { q: "La chanson que j'ai ___ chanter.", o: ["entendu", "entendue"], a: 0, e: "La chanson ne chante pas : pas d'accord." },
    { q: "La case qu'il a ___ construire est belle.", o: ["fait", "faite"], a: 0, e: "Fait + infinitif : toujours invariable." },
    { q: "Des livres ? J'en ai ___ beaucoup.", o: ["lu", "lus"], a: 0, e: "Avec en : pas d'accord." },
    { q: "Les fortes chaleurs qu'il a ___ ont tué les plantes.", o: ["fait", "faites"], a: 0, e: "Il a fait (impersonnel) : invariable." }
  ] },

{ id: "mots-pieges-accord", cat: "accords", titre: "Les mots qui s'accordent ou pas : possible, excepté, ci-joint, vu, compris",
  bref: "Placés devant le nom, excepté, vu, compris, ci-joint, étant donné restent invariables. Placés après, ils s'accordent. Possible reste invariable après « le plus », « le moins ».",
  explication: [
    "Quelques mots changent selon leur **place** dans la phrase. On les rencontre souvent au BEPC, dans les lettres et les textes administratifs.",
    "**Excepté**, **vu**, **compris** (y compris, non compris), **ci-joint**, **ci-inclus**, **étant donné**, **passé** : **devant le nom**, ils sont **invariables** (ils fonctionnent comme une préposition). **Après le nom**, ils **s'accordent** comme un adjectif.",
    "Excepté les filles, tous sont venus. / Les filles **exceptées**, tous sont venus.",
    "**Ci-joint** la photocopie. / La photocopie **ci-jointe**. Vous trouverez **ci-joint** les documents. / Les documents **ci-joints**.",
    "**Possible** est **invariable** après **le plus**, **le moins**, **le mieux** (il veut dire « qu'il est possible ») : Faites le moins de fautes **possible**. Il s'accorde quand il est un vrai adjectif : Tous les cas **possibles**.",
    "**Feu** (= mort) suit la même idée : **feu** la reine (devant le déterminant, invariable) / la **feue** reine."
  ],
  truc: "Le mot est-il au début, devant le nom ? → invariable. Est-il après le nom ? → accord.",
  attention: ["« **Demi** » et « **nu** » suivent la même idée : demi-heure / une heure et **demie** (revois la leçon demi et nu).", "**Haut** dans « **haut** les mains » est invariable."],
  exemples: ["[[Ci-joint]] les factures.", "Les factures [[ci-jointes]].", "[[Excepté]] Awa, tout le monde dort.", "Lisez le plus de livres [[possible]]."],
  retenir: "Devant le nom : excepté, vu, ci-joint → invariables. Après : accord. Le plus… possible : invariable.",
  q: [
    { q: "Vous trouverez ___ les pièces demandées.", o: ["ci-joint", "ci-jointes"], a: 0, e: "Devant le nom (avec les) : invariable." },
    { q: "Les pièces ___ sont importantes.", o: ["ci-joint", "ci-jointes"], a: 1, e: "Après le nom : accord, féminin pluriel." },
    { q: "Tous sont partis, ___ les plus jeunes.", o: ["excepté", "exceptés"], a: 0, e: "Devant le nom : invariable." },
    { q: "Fais le moins d'erreurs ___.", o: ["possible", "possibles"], a: 0, e: "Après le moins : possible invariable." },
    { q: "Nous avons étudié toutes les solutions ___.", o: ["possible", "possibles"], a: 1, e: "Vrai adjectif qui qualifie solutions : possibles." }
  ] }

);
