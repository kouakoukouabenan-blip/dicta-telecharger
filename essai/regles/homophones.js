// Homophones : des mots qui se prononcent pareil mais ne s'écrivent pas pareil.
(window.REGLES = window.REGLES || []).push(

{ id: 'a', cat: 'homophones', titre: 'a ou à',
  bref: "a (sans accent) est le verbe avoir : on peut dire « avait ». à (avec accent) est un petit mot qui ne se remplace pas.",
  explication: [
    "On entend la même chose, [a], mais il y a deux façons de l'écrire : **a** et **à**.",
    "**a** sans accent, c'est le verbe **avoir**. C'est le même verbe que dans « j'ai, tu as, il **a** ». Il a un sujet : il, elle, Koffi, mon frère… Exemple : Koffi **a** un vélo. Ma sœur **a** mangé.",
    "**à** avec un accent grave, c'est une **préposition** : un petit mot qui relie. Il indique souvent un lieu (je vais **à** l'école), un moment (**à** midi), une manière (une machine **à** coudre).",
    "Pour ne jamais te tromper, fais le **test du « avait »** : remplace le mot par **avait**. Si la phrase a encore du sens, c'est le verbe avoir, écris **a**. Si la phrase devient bizarre, écris **à**.",
    "Koffi **a** un vélo → Koffi **avait** un vélo. Ça marche : on écrit **a**. Je vais **à** l'école → Je vais **avait** l'école. Ça ne veut rien dire : on écrit **à**."
  ],
  truc: "Remplace par « avait ». Ça marche ? a. Ça ne marche pas ? à.",
  attention: ["Au début d'une phrase, le À majuscule garde son accent : **À** demain !", "« Il y **a** » contient le verbe avoir : il y **avait**."],
  exemples: ["Il [[a]] faim. (Il avait faim.)", "Je vais [[à]] Yamoussoukro.", "Elle [[a]] pensé [[à]] toi.", "Il y [[a]] du monde [[à]] la fête."],
  retenir: "a = avait. à = tout le reste.",
  q: [
    { q: "Mon frère ___ oublié son cahier.", o: ["a", "à"], a: 0, e: "Mon frère avait oublié : verbe avoir, a." },
    { q: "Nous allons ___ Yamoussoukro.", o: ["a", "à"], a: 1, e: "« Nous allons avait Yamoussoukro » ne veut rien dire : à." },
    { q: "C'est une machine ___ coudre.", o: ["a", "à"], a: 1, e: "« Une machine avait coudre » est impossible : à." },
    { q: "Il y ___ beaucoup d'élèves.", o: ["a", "à"], a: 0, e: "Il y avait beaucoup d'élèves : a." },
    { q: "Elle ___ donné son livre ___ sa voisine.", o: ["a … a", "a … à", "à … a"], a: 1, e: "Elle avait donné (a) son livre à sa voisine (à)." }
  ] },

{ id: 'et', cat: 'homophones', titre: 'et ou est',
  bref: "est est le verbe être : on peut dire « était ». et relie deux mots : on peut dire « et puis ».",
  explication: [
    "On entend [e] dans les deux cas, mais le sens est très différent.",
    "**est**, c'est le verbe **être**, comme dans « je suis, tu es, il **est** ». Il dit comment est quelqu'un ou quelque chose, ou ce qu'il fait : Le ciel **est** bleu. Papa **est** parti.",
    "**et**, c'est un petit mot qui **relie**, qui **ajoute** : du riz **et** du poisson, Awa **et** Koffi, il chante **et** il danse.",
    "Le test : remplace par **était**. Si ça marche, c'est le verbe être : **est**. Sinon, remplace par **et puis** : si ça marche, c'est **et**.",
    "Le ciel **est** bleu → Le ciel **était** bleu. Ça marche : **est**. Awa **et** Koffi → Awa **et puis** Koffi. Ça marche : **et**."
  ],
  truc: "était → est. et puis → et.",
  attention: ["**c'est** contient le verbe être : c'**était**. On l'écrit toujours c'est, jamais « c'et »."],
  exemples: ["La porte [[est]] ouverte. (était)", "Du pain [[et]] du beurre. (et puis)", "Il [[est]] grand [[et]] fort."],
  retenir: "est = était. et = et puis.",
  q: [
    { q: "La porte ___ ouverte.", o: ["et", "est"], a: 1, e: "La porte était ouverte : est." },
    { q: "Awa ___ Koffi jouent ensemble.", o: ["et", "est"], a: 0, e: "Awa et puis Koffi : et." },
    { q: "Il ___ tard, rentrons.", o: ["et", "est"], a: 1, e: "Il était tard : est." },
    { q: "J'achète des mangues ___ des bananes.", o: ["et", "est"], a: 0, e: "Des mangues et puis des bananes : et." },
    { q: "Mon père ___ content ___ fier.", o: ["et … est", "est … et", "est … est"], a: 1, e: "Mon père était (est) content et puis (et) fier." }
  ] },

{ id: 'ou', cat: 'homophones', titre: 'ou ou où',
  bref: "ou (sans accent) veut dire « ou bien », c'est un choix. où (avec accent) indique un lieu ou un moment.",
  explication: [
    "**ou** sans accent sert à **choisir** entre deux choses : du thé **ou** du café ? On peut toujours le remplacer par **ou bien** : du thé **ou bien** du café ?",
    "**où** avec un accent grave indique un **lieu** (un endroit) ou un **moment**. Il répond à la question « où ? » : **Où** vas-tu ? La ville **où** je suis né. Le jour **où** il a plu.",
    "Le test : remplace par **ou bien**. Si la phrase a du sens, écris **ou** sans accent. Si elle n'a plus de sens, écris **où** avec l'accent.",
    "Tu viens **ou** tu restes ? → Tu viens **ou bien** tu restes ? Ça marche : **ou**. La maison **où** j'habite → La maison **ou bien** j'habite. Ça ne marche pas : **où**."
  ],
  truc: "ou bien → ou. Sinon → où (l'accent, c'est comme une flèche qui montre l'endroit).",
  attention: ["Le mot **où** est le seul mot de la langue française qui a un accent grave sur le u. Ce ù n'existe que dans ce mot !"],
  exemples: ["Du riz [[ou]] de l'attiéké ?", "[[Où]] est mon sac ?", "Le village [[où]] vit ma grand-mère.", "Le jour [[où]] tu es né."],
  retenir: "ou = ou bien (choix). où = lieu ou moment.",
  q: [
    { q: "Tu viens ___ tu restes ?", o: ["ou", "où"], a: 0, e: "Tu viens ou bien tu restes : ou." },
    { q: "___ as-tu rangé mon livre ?", o: ["Ou", "Où"], a: 1, e: "On demande le lieu : où." },
    { q: "Le jour ___ il a plu, nous sommes restés.", o: ["ou", "où"], a: 1, e: "Où indique ici le moment." },
    { q: "Veux-tu de l'eau ___ du jus ?", o: ["ou", "où"], a: 0, e: "De l'eau ou bien du jus : ou." },
    { q: "Voici la ville ___ je suis né.", o: ["ou", "où"], a: 1, e: "On parle d'un lieu : où." }
  ] },

{ id: 'son', cat: 'homophones', titre: 'son ou sont',
  bref: "sont est le verbe être au pluriel : on peut dire « étaient ». son veut dire « le sien » : on peut dire « mon ».",
  explication: [
    "**sont**, c'est le verbe **être** avec un sujet au pluriel : ils **sont**, elles **sont**, les enfants **sont**. Exemple : Les élèves **sont** en classe.",
    "**son** est un **déterminant possessif** : il montre que quelque chose appartient à quelqu'un. Il prend **son** sac (le sac à lui). Elle aime **son** chien (le chien à elle).",
    "Test n°1 : remplace par **étaient**. Si ça marche : **sont**. Les élèves **sont** en classe → Les élèves **étaient** en classe. Ça marche !",
    "Test n°2 : remplace par **mon**. Si ça marche : **son**. Il prend **son** sac → Il prend **mon** sac. Ça marche !"
  ],
  truc: "étaient → sont. mon → son.",
  attention: ["Après **son**, il y a toujours un nom (son sac, son ami). Après **sont**, il y a souvent un adjectif ou un participe (sont contents, sont partis)."],
  exemples: ["Ils [[sont]] contents. (étaient)", "Il prend [[son]] sac. (mon sac)", "Ses amis [[sont]] chez [[son]] oncle."],
  retenir: "sont = étaient. son = mon.",
  q: [
    { q: "Les élèves ___ en classe.", o: ["son", "sont"], a: 1, e: "Les élèves étaient en classe : sont." },
    { q: "Elle a perdu ___ stylo.", o: ["son", "sont"], a: 0, e: "Elle a perdu mon stylo : son." },
    { q: "Où ___ mes chaussures ?", o: ["son", "sont"], a: 1, e: "Où étaient mes chaussures : sont." },
    { q: "Koffi range ___ cartable.", o: ["son", "sont"], a: 0, e: "Koffi range mon cartable : son." },
    { q: "Ses parents ___ partis au marché.", o: ["son", "sont"], a: 1, e: "Ses parents étaient partis : sont." }
  ] },

{ id: 'on-ont', cat: 'homophones', titre: 'on ou ont',
  bref: "ont est le verbe avoir au pluriel : on peut dire « avaient ». on est un pronom qui veut dire « quelqu'un » : on peut dire « il ».",
  explication: [
    "**ont**, c'est le verbe **avoir** avec un sujet au pluriel : ils **ont**, elles **ont**, mes amis **ont**. Exemple : Les enfants **ont** faim.",
    "**on** est un **pronom personnel** sujet. Il remplace « quelqu'un », « les gens » ou « nous ». Exemple : **On** frappe à la porte. **On** va à la plage.",
    "Test n°1 : remplace par **avaient**. Si ça marche : **ont**. Les enfants **ont** faim → Les enfants **avaient** faim. Ça marche !",
    "Test n°2 : remplace par **il**. Si ça marche : **on**. **On** frappe à la porte → **Il** frappe à la porte. Ça marche !"
  ],
  truc: "avaient → ont. il → on.",
  attention: ["Ne confonds pas avec « on n' » à la forme négative : voir la règle « on ou on n' »."],
  exemples: ["Ils [[ont]] gagné le match. (avaient)", "[[On]] mange à midi. (il mange)", "[[On]] dit qu'ils [[ont]] raison."],
  retenir: "ont = avaient. on = il.",
  q: [
    { q: "Mes cousins ___ un grand jardin.", o: ["on", "ont"], a: 1, e: "Mes cousins avaient un grand jardin : ont." },
    { q: "___ frappe à la porte.", o: ["On", "Ont"], a: 0, e: "Il frappe à la porte : on." },
    { q: "Les filles ___ fini leurs devoirs.", o: ["on", "ont"], a: 1, e: "Les filles avaient fini : ont." },
    { q: "Demain, ___ ira au marché.", o: ["on", "ont"], a: 0, e: "Demain, il ira au marché : on." },
    { q: "Ils ___ peur du noir.", o: ["on", "ont"], a: 1, e: "Ils avaient peur : ont." }
  ] },

{ id: 'on-on-n', cat: 'homophones', titre: "on ou on n' (la négation)",
  bref: "Dans une phrase négative, il faut deux mots : ne… pas. Avec on, le ne devient n' devant une voyelle : on n'a pas.",
  explication: [
    "Écoute : « on a faim » et « on n'a pas faim ». À l'oral, on entend presque la même chose, à cause de la liaison. Pourtant, la deuxième phrase est **négative** et il faut écrire **n'**.",
    "Une phrase négative a toujours **deux morceaux** : **ne** … **pas** (ou ne… plus, ne… jamais, ne… rien, ne… personne).",
    "Quand le verbe commence par une voyelle, **ne** devient **n'** : **on n'a** pas, **on n'aime** pas, **on n'entend** rien.",
    "Le test : remplace **on** par **il** (ou par **nous**). Tu entendras tout de suite le n' : **Il n'a** pas faim → **On n'a** pas faim. **Il a** faim → **On a** faim."
  ],
  truc: "Cherche le pas, plus, jamais, rien ou personne. S'il y en a un, il faut le n'. Remplace on par il pour l'entendre.",
  attention: ["Si le verbe commence par une consonne, on écrit **ne** en entier : **on ne** mange pas."],
  exemples: ["[[On n']]a pas école demain.", "[[On n']]entend rien. (Il n'entend rien.)", "[[On a]] gagné ! (pas de négation)"],
  retenir: "Phrase négative avec on : on n' + voyelle… pas.",
  q: [
    { q: "___ a jamais vu ça !", o: ["On", "On n'"], a: 1, e: "Il y a jamais : phrase négative. Il n'a jamais vu ça → on n'a jamais." },
    { q: "___ a gagné le match !", o: ["On", "On n'"], a: 0, e: "Pas de négation : il a gagné → on a." },
    { q: "___ entend rien avec ce bruit.", o: ["On", "On n'"], a: 1, e: "Il y a rien : il n'entend rien → on n'entend." },
    { q: "___ aime pas les épinards.", o: ["On", "On n'"], a: 1, e: "Il y a pas : on n'aime pas." },
    { q: "___ arrive bientôt.", o: ["On", "On n'"], a: 0, e: "Pas de négation : il arrive → on arrive." }
  ] },

{ id: 'ce-se', cat: 'homophones', titre: 'ce ou se',
  bref: "se va avec un verbe : on peut dire « me » (je me lave). ce montre une chose : on peut dire « cela » ou « ce… -là ».",
  explication: [
    "**se** est un **pronom** qui va toujours avec un **verbe** : il **se** lave, elle **se** lève, ils **se** parlent. Si on conjugue avec « je », il devient **me** : je **me** lave.",
    "**ce** est souvent un **déterminant démonstratif** : il montre quelque chose. Il est suivi d'un **nom** : **ce** livre, **ce** garçon. On peut ajouter « -là » : **ce** livre-là.",
    "**ce** peut aussi être un pronom qui veut dire **cela** : **ce** que tu dis, **ce** qui est bien, **c'**est.",
    "Le test : conjugue avec « je ». Si tu entends **me**, écris **se** (il **se** lave → je **me** lave). Sinon, remplace par **cela** ou ajoute **-là** : si ça marche, écris **ce**."
  ],
  truc: "Avant un verbe qui devient « je me… » : se. Avant un nom ou pour dire « cela » : ce.",
  attention: ["**s'** et **c'** suivent la même règle devant une voyelle : il **s'**appelle (je **m'**appelle) ; **c'**est (cela est)."],
  exemples: ["Il [[se]] lave les mains. (je me lave)", "[[Ce]] cahier est à moi. (ce cahier-là)", "Dis-moi [[ce]] que tu veux. (cela)"],
  retenir: "se + verbe (= me). ce + nom ou ce = cela.",
  q: [
    { q: "Le chat ___ cache sous la table.", o: ["ce", "se"], a: 1, e: "Je me cache : se." },
    { q: "___ garçon est mon voisin.", o: ["Ce", "Se"], a: 0, e: "Ce garçon-là : ce." },
    { q: "Elles ___ promènent au bord de la lagune.", o: ["ce", "se"], a: 1, e: "Je me promène : se." },
    { q: "Je ne comprends pas ___ que tu dis.", o: ["ce", "se"], a: 0, e: "Je ne comprends pas cela : ce." },
    { q: "Il ___ lève tôt chaque matin.", o: ["ce", "se"], a: 1, e: "Je me lève : se." }
  ] },

{ id: 'ces', cat: 'homophones', titre: "ces, ses, c'est, s'est, sait",
  bref: "ses = les siens. ces = ceux-là. c'est = cela est. s'est = verbe en « se ». sait = verbe savoir.",
  explication: [
    "Cinq façons d'écrire le même son [sɛ] ! Pas de panique : chacune a son test.",
    "**ses** veut dire **les siens, les siennes** (à lui, à elle). Il est suivi d'un nom au pluriel. Test : remplace par **mes**. Il range **ses** affaires → Il range **mes** affaires.",
    "**ces** **montre** des choses. Test : ajoute **-là** après le nom. Regarde **ces** nuages → Regarde **ces** nuages-**là**.",
    "**c'est** veut dire **cela est**. Test : remplace par **c'était**. **C'est** l'heure → **C'était** l'heure.",
    "**s'est** vient d'un verbe qui se conjugue avec « se » (se laver, se lever, s'endormir). Test : conjugue avec « je » et tu entendras **me suis**. Elle **s'est** endormie → Je **me suis** endormie.",
    "**sait** est le verbe **savoir**. Test : remplace par **savait**. Il **sait** nager → Il **savait** nager."
  ],
  truc: "mes → ses. -là → ces. c'était → c'est. je me suis → s'est. savait → sait.",
  attention: ["**sais** (avec s) va avec je et tu : je **sais**, tu **sais**. **sait** (avec t) va avec il, elle, on."],
  exemples: ["Il range [[ses]] affaires.", "Regarde [[ces]] mangues !", "[[C'est]] l'heure de la dictée.", "Elle [[s'est]] endormie.", "Il [[sait]] sa leçon."],
  retenir: "ses (mes), ces (-là), c'est (c'était), s'est (je me suis), sait (savait).",
  q: [
    { q: "Le garçon a oublié ___ clés.", o: ["ces", "ses", "c'est", "s'est"], a: 1, e: "Il a oublié mes clés → ses." },
    { q: "___ vraiment difficile.", o: ["Ces", "Ses", "C'est", "S'est"], a: 2, e: "C'était vraiment difficile → c'est." },
    { q: "Il ___ trompé de route.", o: ["ces", "ses", "c'est", "s'est"], a: 3, e: "Je me suis trompé → il s'est trompé." },
    { q: "Achète ___ mangues-là.", o: ["ces", "ses", "c'est", "s'est"], a: 0, e: "On montre les mangues : ces." },
    { q: "Ma petite sœur ___ déjà lire.", o: ["ses", "c'est", "sait", "s'est"], a: 2, e: "Elle savait déjà lire → sait." }
  ] },

{ id: 'leur', cat: 'homophones', titre: 'leur ou leurs',
  bref: "Devant un verbe, leur veut dire « à eux » et ne prend jamais de s. Devant un nom, leur prend un s si le nom est au pluriel.",
  explication: [
    "Le mot **leur** est un peu piégeux, car il peut jouer deux rôles différents.",
    "**Rôle n°1 : devant un verbe.** Il veut dire **à eux** ou **à elles**. C'est un pronom. Dans ce cas, il ne prend **jamais de s**. Exemple : Je **leur** parle (je parle à eux). Le maître **leur** donne des devoirs.",
    "Test : remplace par **lui** (« à lui »). Je **leur** parle → Je **lui** parle. Ça marche : **leur**, sans s.",
    "**Rôle n°2 : devant un nom.** Il veut dire **qui est à eux**. Il s'accorde avec le nom : **leur** maison (une seule maison), **leurs** enfants (plusieurs enfants).",
    "Test : remplace par **son** ou **ses**. **Leur** maison → **sa** maison (une seule) : **leur**. **Leurs** enfants → **ses** enfants (plusieurs) : **leurs**."
  ],
  truc: "Devant un verbe : leur ne bouge jamais. Devant un nom : un seul objet = leur, plusieurs = leurs.",
  attention: ["Ils ont garé **leur** voiture : chaque famille a une seule voiture, donc leur sans s."],
  exemples: ["Je [[leur]] parle. (je lui parle)", "Ils lavent [[leurs]] habits. (ses habits)", "Ils ont vendu [[leur]] maison."],
  retenir: "leur + verbe = jamais de s. leur(s) + nom = s'accorde.",
  q: [
    { q: "Le maître ___ a donné des devoirs.", o: ["leur", "leurs"], a: 0, e: "Devant le verbe a donné : à eux, jamais de s." },
    { q: "Les élèves ont rangé ___ cahiers.", o: ["leur", "leurs"], a: 1, e: "Devant un nom pluriel : leurs." },
    { q: "Ils ont garé ___ voiture.", o: ["leur", "leurs"], a: 0, e: "Une seule voiture : leur." },
    { q: "Je ___ téléphonerai demain.", o: ["leur", "leurs"], a: 0, e: "Devant le verbe : je lui téléphonerai → leur." },
    { q: "Les parents aiment ___ enfants.", o: ["leur", "leurs"], a: 1, e: "Plusieurs enfants : leurs." }
  ] },

{ id: 'quand', cat: 'homophones', titre: "quand, quant, qu'en",
  bref: "quand = lorsque (le moment). quant à = en ce qui concerne. qu'en = que + en.",
  explication: [
    "**quand** indique le **moment**. On peut le remplacer par **lorsque** ou poser la question « à quel moment ? ». **Quand** il pleut, je reste à la maison. **Quand** viens-tu ?",
    "**quant** est toujours suivi de **à, au ou aux**. **Quant à** veut dire **en ce qui concerne**. **Quant à** moi, je pars. **Quant aux** enfants, ils restent.",
    "**qu'en** est fait de deux mots : **que** + **en**. Test : remplace par **que… de cela**. **Qu'en** penses-tu ? → Que penses-tu **de cela** ?",
    "Résumé des tests : **lorsque** → quand. **en ce qui concerne** → quant à. **que… de cela** → qu'en."
  ],
  truc: "Si tu vois « à », « au » ou « aux » juste après : c'est presque toujours quant.",
  attention: ["Quand, avec un d, peut faire une liaison en [t] : quand il vient se dit [kɑ̃til]. Ne te laisse pas tromper : on écrit toujours **quand** avec un d."],
  exemples: ["[[Quand]] le soleil se lève, le coq chante.", "[[Quant]] à toi, tu restes ici.", "[[Qu'en]] dis-tu ?"],
  retenir: "quand = lorsque. quant à = en ce qui concerne. qu'en = que + en.",
  q: [
    { q: "___ le soleil se lève, le coq chante.", o: ["Quand", "Quant", "Qu'en"], a: 0, e: "Lorsque le soleil se lève : quand." },
    { q: "___ à ton frère, il viendra demain.", o: ["Quand", "Quant", "Qu'en"], a: 1, e: "En ce qui concerne ton frère : quant." },
    { q: "___ dis-tu ?", o: ["Quand", "Quant", "Qu'en"], a: 2, e: "Que dis-tu de cela : qu'en." },
    { q: "___ partez-vous en vacances ?", o: ["Quand", "Quant", "Qu'en"], a: 0, e: "À quel moment : quand." },
    { q: "___ aux résultats, nous les aurons lundi.", o: ["Quand", "Quant", "Qu'en"], a: 1, e: "Suivi de « aux » : quant." }
  ] },

{ id: 'la-la', cat: 'homophones', titre: "la, l'a, l'as, là",
  bref: "la = devant un nom (une). l'a = l'avait. l'as = l'avais. là = un lieu (ici).",
  explication: [
    "**la** est un **déterminant** devant un nom féminin : **la** maison, **la** table. On peut le remplacer par **une**. C'est aussi un pronom devant un verbe : je **la** vois.",
    "**l'a** est fait de **l'** + **a** (le verbe avoir). Test : remplace par **l'avait**. Il **l'a** vu → Il **l'avait** vu.",
    "**l'as** c'est la même chose, mais avec **tu** : Tu **l'as** vu → Tu **l'avais** vu.",
    "**là** avec un accent grave indique un **lieu**. Test : remplace par **ici**. Pose ton sac **là** → Pose ton sac **ici**. On le trouve aussi dans **là-bas**, **celui-là**, **ce jour-là**."
  ],
  truc: "une → la. l'avait → l'a. l'avais → l'as. ici → là.",
  attention: ["Avec un trait d'union, on garde l'accent : ce jour-**là**, celui-**là**, **là**-bas."],
  exemples: ["[[La]] maîtresse arrive.", "Il [[l'a]] trouvé. (l'avait)", "Tu [[l'as]] vu ? (l'avais)", "Assieds-toi [[là]]. (ici)"],
  retenir: "la (une), l'a (l'avait), l'as (l'avais), là (ici).",
  q: [
    { q: "Pose ton sac ___.", o: ["la", "l'a", "là"], a: 2, e: "Pose ton sac ici : là." },
    { q: "Mon père ___ réparé hier.", o: ["la", "l'a", "là"], a: 1, e: "Mon père l'avait réparé : l'a." },
    { q: "Tu ___ rencontré où ?", o: ["la", "l'as", "là"], a: 1, e: "Tu l'avais rencontré : l'as." },
    { q: "___ cour de l'école est grande.", o: ["La", "L'a", "Là"], a: 0, e: "Une cour : la." },
    { q: "Ce jour-___, il pleuvait.", o: ["la", "l'a", "là"], a: 2, e: "Ce jour-là garde l'accent." }
  ] },

{ id: 'peu', cat: 'homophones', titre: 'peu, peut, peux',
  bref: "peut et peux = verbe pouvoir (pouvait). peu = pas beaucoup.",
  explication: [
    "**peu** veut dire **pas beaucoup**, une **petite quantité**. Un **peu** de sel. Il mange **peu**. Test : remplace par **beaucoup** (le contraire). Il mange **beaucoup** : ça marche, c'est **peu**.",
    "**peut** et **peux** viennent du verbe **pouvoir**. Test : remplace par **pouvait** (ou **pouvais**). Il **peut** venir → Il **pouvait** venir.",
    "Comment choisir entre **peut** et **peux** ? Regarde le sujet. Avec **je** et **tu**, on écrit **peux** (avec x) : je **peux**, tu **peux**. Avec **il, elle, on** ou un nom, on écrit **peut** (avec t) : il **peut**, Awa **peut**."
  ],
  truc: "pouvait → peut / peux (je, tu : x ; il, elle : t). beaucoup → peu.",
  attention: ["**peut-être** (avec trait d'union) veut dire « probablement ». Il viendra **peut-être**."],
  exemples: ["Un [[peu]] de patience.", "Je [[peux]] t'aider.", "Elle [[peut]] venir.", "Il viendra [[peut-être]]."],
  retenir: "peux (je, tu), peut (il, elle) = pouvait. peu = pas beaucoup.",
  q: [
    { q: "Ajoute un ___ de sucre.", o: ["peu", "peut", "peux"], a: 0, e: "Pas beaucoup de sucre : peu." },
    { q: "Est-ce que je ___ sortir ?", o: ["peu", "peut", "peux"], a: 2, e: "Verbe pouvoir avec je : peux." },
    { q: "Mon frère ___ porter ce sac.", o: ["peu", "peut", "peux"], a: 1, e: "Verbe pouvoir avec il (mon frère) : peut." },
    { q: "Tu ___ m'aider ?", o: ["peu", "peut", "peux"], a: 2, e: "Avec tu : peux." },
    { q: "Il parle très ___.", o: ["peu", "peut", "peux"], a: 0, e: "Il parle très beaucoup… le contraire : peu." }
  ] },

{ id: 'mes-mais', cat: 'homophones', titre: 'mes, mais, met, mets',
  bref: "mes = les miens. mais = pourtant. met et mets = verbe mettre (mettait).",
  explication: [
    "**mes** est un **déterminant possessif** pluriel : **mes** livres (les livres à moi). Test : remplace par **tes** ou **ses**.",
    "**mais** marque une **opposition**. Test : remplace par **pourtant** ou **cependant**. Il est petit **mais** fort → Il est petit, **pourtant** il est fort.",
    "**met** et **mets** viennent du verbe **mettre**. Test : remplace par **mettait**. Je **mets** mon pagne. Elle **met** la table. Avec je et tu : **mets** (avec s). Avec il, elle, on : **met** (avec t).",
    "Le **mets** (nom) existe aussi : c'est un plat cuisiné. Un **mets** délicieux."
  ],
  truc: "tes → mes. pourtant → mais. mettait → met (il) ou mets (je, tu).",
  attention: ["Au début d'une phrase, **Mais** prend une majuscule mais reste le même mot."],
  exemples: ["Je range [[mes]] cahiers.", "Il pleut, [[mais]] je sors.", "Elle [[met]] son foulard.", "Tu [[mets]] le couvert."],
  retenir: "mes (tes), mais (pourtant), met/mets (mettait).",
  q: [
    { q: "J'ai oublié ___ clés.", o: ["mes", "mais", "met"], a: 0, e: "J'ai oublié tes clés → mes." },
    { q: "Il est fatigué, ___ il continue.", o: ["mes", "mais", "met"], a: 1, e: "Pourtant il continue : mais." },
    { q: "Maman ___ la table.", o: ["mes", "mets", "met"], a: 2, e: "Maman mettait la table, avec elle : met." },
    { q: "Je ___ mes chaussures.", o: ["mes", "mets", "met"], a: 1, e: "Verbe mettre avec je : mets." },
    { q: "C'est petit ___ joli.", o: ["mes", "mais", "met"], a: 1, e: "Petit, pourtant joli : mais." }
  ] },

{ id: 'ni-ny', cat: 'homophones', titre: "ni ou n'y",
  bref: "n'y = ne + y (on peut dire « y » sans la négation). ni sert à dire « et pas » deux fois.",
  explication: [
    "**ni** sert à dire **non** à plusieurs choses à la fois. Il va souvent par deux : Je n'aime **ni** le café **ni** le thé. Il n'est **ni** grand **ni** petit.",
    "**n'y** est fait de **ne** (la négation) + **y** (qui veut dire « à cet endroit » ou « à cela »). Je **n'y** vais pas. Il **n'y** pense jamais.",
    "Test : enlève la négation. Si tu peux dire la phrase avec **y**, c'est **n'y**. Je **n'y** vais pas → J'**y** vais. Ça marche !"
  ],
  truc: "Phrase affirmative avec « y » possible → n'y. Liste de choses refusées → ni… ni.",
  attention: ["**Il n'y a** pas : on écrit toujours n'y, car on peut dire « il y a »."],
  exemples: ["Je n'aime [[ni]] les épinards [[ni]] le gombo.", "Je [[n'y]] vais pas. (j'y vais)", "Il [[n'y]] a plus de pain."],
  retenir: "n'y = ne + y. ni… ni = ni l'un ni l'autre.",
  q: [
    { q: "Il ___ a personne dans la classe.", o: ["ni", "n'y"], a: 1, e: "On peut dire « il y a » : n'y." },
    { q: "Je ne veux ___ riz ___ pâtes.", o: ["ni … ni", "n'y … n'y"], a: 0, e: "On refuse deux choses : ni… ni." },
    { q: "Nous ___ allons jamais le dimanche.", o: ["ni", "n'y"], a: 1, e: "Nous y allons : n'y." },
    { q: "Elle n'est ___ triste ni joyeuse.", o: ["ni", "n'y"], a: 0, e: "Deux choses niées : ni… ni." },
    { q: "Je ___ comprends rien.", o: ["ni", "n'y"], a: 1, e: "J'y comprends quelque chose : n'y." }
  ] },

{ id: 'sans-sen', cat: 'homophones', titre: "sans, s'en, c'en",
  bref: "sans = le contraire de « avec ». s'en = se + en, avec un verbe (je m'en vais).",
  explication: [
    "**sans** est une **préposition** qui veut dire le **contraire de avec**. Un thé **sans** sucre (≠ avec sucre). Il part **sans** dire au revoir.",
    "**s'en** est fait de **se** + **en**. Il va avec un verbe pronominal : il **s'en** va, elle **s'en** souvient. Test : conjugue avec je → je **m'en** vais, je **m'en** souviens.",
    "**c'en** (plus rare) vient de **cela** + **en** : **C'en** est trop ! (cela en est trop)."
  ],
  truc: "avec → sans. je m'en… → s'en.",
  attention: [],
  exemples: ["Un café [[sans]] sucre.", "Il [[s'en]] va. (je m'en vais)", "[[C'en]] est fini !"],
  retenir: "sans (≠ avec), s'en (je m'en), c'en (cela en).",
  q: [
    { q: "Il est parti ___ son sac.", o: ["sans", "s'en", "c'en"], a: 0, e: "Le contraire de « avec son sac » : sans." },
    { q: "Elle ___ souvient très bien.", o: ["sans", "s'en", "c'en"], a: 1, e: "Je m'en souviens : s'en." },
    { q: "___ est trop, j'arrête !", o: ["Sans", "S'en", "C'en"], a: 2, e: "Cela en est trop : c'en." },
    { q: "Ils ___ vont à la plage.", o: ["sans", "s'en", "c'en"], a: 1, e: "Je m'en vais : s'en." },
    { q: "Je bois mon thé ___ lait.", o: ["sans", "s'en", "c'en"], a: 0, e: "Le contraire de « avec du lait » : sans." }
  ] },

{ id: 'dans-den', cat: 'homophones', titre: "dans ou d'en",
  bref: "dans = à l'intérieur de. d'en = de + en (on peut souvent dire « de cela »).",
  explication: [
    "**dans** indique qu'on est **à l'intérieur** de quelque chose, ou un moment. Le livre est **dans** le sac. Je pars **dans** une heure.",
    "**d'en** est fait de **de** + **en**. Il se trouve souvent devant un verbe à l'infinitif : Il vient **d'en** sortir. J'ai envie **d'en** manger. On peut aussi le trouver dans **d'en haut**, **d'en bas**, **d'en face**.",
    "Test : remplace par **à l'intérieur de**. Si ça marche, écris **dans**. Sinon, écris **d'en**."
  ],
  truc: "À l'intérieur → dans. Devant un verbe à l'infinitif, ou « d'en haut / d'en face » → d'en.",
  attention: [],
  exemples: ["Le poisson nage [[dans]] l'eau.", "Il vient [[d'en]] parler.", "La maison [[d'en]] face."],
  retenir: "dans = à l'intérieur. d'en = de + en.",
  q: [
    { q: "Les élèves sont ___ la classe.", o: ["dans", "d'en"], a: 0, e: "À l'intérieur de la classe : dans." },
    { q: "Ces mangues sont bonnes, j'ai envie ___ manger.", o: ["dans", "d'en"], a: 1, e: "Devant un infinitif : de + en, d'en." },
    { q: "Le voisin ___ face est gentil.", o: ["dans", "d'en"], a: 1, e: "On dit « d'en face »." },
    { q: "Nous partons ___ deux jours.", o: ["dans", "d'en"], a: 0, e: "Un moment à venir : dans." },
    { q: "Il vient ___ sortir.", o: ["dans", "d'en"], a: 1, e: "Devant l'infinitif sortir : d'en." }
  ] },

{ id: 'si-sy', cat: 'homophones', titre: "si ou s'y",
  bref: "s'y = se + y, avec un verbe (je m'y…). si = condition (« à condition que ») ou « tellement ».",
  explication: [
    "**si** a plusieurs sens. Il peut exprimer une **condition** : **Si** tu viens, je serai content. Il peut vouloir dire **tellement** : Il est **si** gentil ! Il peut aussi répondre oui à une question négative : Tu ne viens pas ? **Si** !",
    "**s'y** est fait de **se** + **y**. Il va avec un verbe pronominal : Il **s'y** promène. Elle **s'y** plaît. Test : conjugue avec je → je **m'y** promène."
  ],
  truc: "je m'y… → s'y. Sinon → si.",
  attention: [],
  exemples: ["[[Si]] tu travailles, tu réussiras.", "Elle est [[si]] belle !", "Ce village est calme, on [[s'y]] repose bien. (je m'y repose)"],
  retenir: "s'y = se + y (je m'y). si = condition ou tellement.",
  q: [
    { q: "___ tu étudies, tu réussiras.", o: ["Si", "S'y"], a: 0, e: "Une condition : si." },
    { q: "Ce parc est joli, il ___ promène souvent.", o: ["si", "s'y"], a: 1, e: "Je m'y promène : s'y." },
    { q: "Tu es ___ gentil !", o: ["si", "s'y"], a: 0, e: "Tellement gentil : si." },
    { q: "Elle aime cette école, elle ___ plaît.", o: ["si", "s'y"], a: 1, e: "Je m'y plais : s'y." },
    { q: "Il fait ___ chaud aujourd'hui !", o: ["si", "s'y"], a: 0, e: "Tellement chaud : si." }
  ] },

{ id: 'quel', cat: 'homophones', titre: "quel, quelle, qu'elle",
  bref: "quel(le)(s) s'accorde avec le nom. qu'elle = que + elle : on peut dire « qu'il ».",
  explication: [
    "**quel** sert à poser une question ou à s'exclamer. Il s'accorde avec le nom : **quel** garçon (masculin singulier), **quelle** fille (féminin singulier), **quels** garçons, **quelles** filles.",
    "**qu'elle** est fait de **que** + **elle**. Test : remplace par **qu'il**. Je sais **qu'elle** viendra → Je sais **qu'il** viendra. Ça marche !",
    "Donc : si tu peux dire **qu'il**, écris **qu'elle**. Sinon, c'est **quel** et tu l'accordes avec le nom."
  ],
  truc: "qu'il → qu'elle. Sinon → quel / quelle / quels / quelles (accordé avec le nom).",
  attention: ["**Quelle** heure est-il ? Heure est féminin : **quelle**."],
  exemples: ["[[Quelle]] belle robe !", "[[Quels]] livres préfères-tu ?", "Je pense [[qu'elle]] a raison. (qu'il a raison)"],
  retenir: "qu'elle = qu'il. quel(le)(s) = accordé avec le nom.",
  q: [
    { q: "___ heure est-il ?", o: ["Quel", "Quelle", "Qu'elle"], a: 1, e: "Heure est féminin singulier : quelle." },
    { q: "Je crois ___ est malade.", o: ["quel", "quelle", "qu'elle"], a: 2, e: "Je crois qu'il est malade : qu'elle." },
    { q: "___ cahiers as-tu achetés ?", o: ["Quel", "Quels", "Qu'elles"], a: 1, e: "Cahiers est masculin pluriel : quels." },
    { q: "___ joli pagne !", o: ["Quel", "Quelle", "Qu'elle"], a: 0, e: "Pagne est masculin singulier : quel." },
    { q: "Il faut ___ travaille.", o: ["quel", "quelle", "qu'elle"], a: 2, e: "Il faut qu'il travaille : qu'elle." }
  ] },

{ id: 'ma-ma', cat: 'homophones', titre: "ma ou m'a, ta ou t'a",
  bref: "m'a et t'a contiennent le verbe avoir : on peut dire « m'avait », « t'avait ». ma et ta sont devant un nom.",
  explication: [
    "**ma** et **ta** sont des déterminants possessifs devant un nom féminin : **ma** mère, **ta** robe. Test : remplace par **mon** ou **ton** en changeant le nom, ou par **la**.",
    "**m'a** est fait de **me** + **a** (le verbe avoir). Test : remplace par **m'avait**. Il **m'a** appelé → Il **m'avait** appelé.",
    "**t'a** est fait de **te** + **a**. Test : remplace par **t'avait**. Elle **t'a** vu → Elle **t'avait** vu."
  ],
  truc: "m'avait → m'a. t'avait → t'a. Devant un nom → ma, ta.",
  attention: [],
  exemples: ["[[Ma]] sœur [[m'a]] aidé. (m'avait aidé)", "[[Ta]] mère [[t'a]] appelé. (t'avait appelé)"],
  retenir: "m'a / t'a = m'avait / t'avait. ma / ta + nom.",
  q: [
    { q: "Le maître ___ félicité.", o: ["ma", "m'a"], a: 1, e: "Le maître m'avait félicité : m'a." },
    { q: "J'aime ___ nouvelle école.", o: ["ma", "m'a"], a: 0, e: "Devant le nom école : ma." },
    { q: "Qui ___ donné ce livre ?", o: ["ta", "t'a"], a: 1, e: "Qui t'avait donné : t'a." },
    { q: "Range ___ chambre.", o: ["ta", "t'a"], a: 0, e: "Devant le nom chambre : ta." },
    { q: "Elle ___ prêté sa gomme.", o: ["ma", "m'a"], a: 1, e: "Elle m'avait prêté : m'a." }
  ] },

{ id: 'pres-pret', cat: 'homophones', titre: 'près ou prêt',
  bref: "près = pas loin. prêt = préparé (prête au féminin, prêts au pluriel).",
  explication: [
    "**près** (accent grave, finit par s) veut dire **pas loin**. Il est souvent suivi de **de** : J'habite **près de** l'école. Viens **près** de moi. Le contraire, c'est **loin**.",
    "**prêt** (accent circonflexe, finit par t) veut dire **préparé**, **disposé à**. C'est un adjectif, il s'accorde : il est **prêt**, elle est **prête**, ils sont **prêts**, elles sont **prêtes**.",
    "Test : remplace par **loin**. Si ça marche, écris **près**. Remplace par **préparé** : si ça marche, écris **prêt** et accorde-le."
  ],
  truc: "loin → près. préparé → prêt (et on l'accorde).",
  attention: ["**Prêt à** + verbe : je suis **prêt à** partir. **Près de** + nom ou verbe : il était **près de** partir (= sur le point de)."],
  exemples: ["L'école est [[près]] de chez moi.", "Je suis [[prêt]] pour la dictée.", "Elles sont [[prêtes]] à partir."],
  retenir: "près = pas loin. prêt(e)(s) = préparé.",
  q: [
    { q: "Mon village est ___ de la mer.", o: ["près", "prêt"], a: 0, e: "Pas loin de la mer : près." },
    { q: "Es-tu ___ pour l'examen ?", o: ["près", "prêt"], a: 1, e: "Préparé pour l'examen : prêt." },
    { q: "Les filles sont ___ à partir.", o: ["prêt", "prêtes"], a: 1, e: "Préparées, féminin pluriel : prêtes." },
    { q: "Assieds-toi ___ de moi.", o: ["près", "prêt"], a: 0, e: "Pas loin de moi : près." },
    { q: "Le repas est ___.", o: ["près", "prêt"], a: 1, e: "Le repas est préparé : prêt." }
  ] },
{ id: "sa-ca", cat: "homophones", titre: "sa, ça ou çà",
  bref: "sa = la sienne (sa mère → ma mère). ça = cela (ça va → cela va). çà s'emploie seulement dans « çà et là ».",
  explication: [
    "**Sa** est un **déterminant possessif** : il se place devant un **nom féminin** et veut dire « la sienne ». **Sa** mère, **sa** maison, **sa** pirogue. On peut le remplacer par **ma** ou **ta** : **ma** mère.",
    "**Ça** est un **pronom démonstratif**, c'est la forme courte de **cela**. On peut le remplacer par **cela** : **Ça** me plaît → **Cela** me plaît. Donne-moi **ça** → Donne-moi **cela**.",
    "**Çà** (avec un accent) est un adverbe de lieu très rare : on le trouve presque uniquement dans l'expression **çà et là** (un peu partout) : Des papiers traînaient **çà et là**."
  ],
  truc: "Remplace par « cela ». Si ça marche, écris ça (avec cédille). Sinon, remplace par « ma » : si ça marche, écris sa.",
  attention: ["**Ça** prend toujours une **cédille**, mais **pas d'accent**.", "Devant un nom féminin qui commence par une voyelle, sa devient **son** : **son** amie, **son** école (et pas « sa amie »)."],
  exemples: ["Awa a perdu [[sa]] montre.", "[[Ça]] ne fait rien.", "Comment [[ça]] va ?", "Des mangues tombées [[çà]] et là."],
  retenir: "sa → ma (la sienne). ça → cela. çà → seulement dans « çà et là ».",
  q: [
    { q: "Il range ___ chambre.", o: ["sa", "ça"], a: 0, e: "On peut dire « ma chambre » : sa." },
    { q: "___ sent bon !", o: ["Sa", "Ça"], a: 1, e: "Cela sent bon : ça." },
    { q: "Je n'aime pas ___.", o: ["sa", "ça"], a: 1, e: "Je n'aime pas cela : ça." },
    { q: "Des feuilles étaient éparpillées ___ et là.", o: ["ça", "çà", "sa"], a: 1, e: "L'expression « çà et là » prend un accent." },
    { q: "Elle invite ___ amie.", o: ["sa", "son"], a: 1, e: "Devant une voyelle : son amie." }
  ] },

{ id: "tant-temps", cat: "homophones", titre: "tant, temps, t'en, tend, taon",
  bref: "temps = la durée ou la météo. tant = tellement. t'en = te + en (tu t'en vas). tend = verbe tendre.",
  explication: [
    "**Le temps** est un **nom** : il parle de la **durée** (je n'ai pas le **temps**) ou de la **météo** (il fait beau **temps**). Il a un déterminant devant : **le** temps, **du** temps.",
    "**Tant** est un **adverbe** qui veut dire **tellement**, **autant** : Il a **tant** travaillé ! **Tant** pis. **Tant** mieux. **Tant que** tu seras là…",
    "**T'en** = **te** + **en**. On le trouve avec un verbe : Tu **t'en** vas. Je **t'en** donne. Va-**t'en**. On peut le remplacer par « m'en » : je **m'en** vais.",
    "**Tend**, **tends** viennent du verbe **tendre** : Il **tend** la main. Je **tends** le bras.",
    "**Un taon** est une grosse mouche qui pique (rare en dictée)."
  ],
  truc: "Remplace par « tellement » → tant. Mets « le » devant → temps. Remplace par « m'en » → t'en.",
  attention: ["« **En même temps** » s'écrit avec temps (la durée).", "« **Tant que** » et « **tant de** » s'écrivent toujours avec **tant** : tant de gens, tant que je vivrai."],
  exemples: ["Il fait un [[temps]] magnifique.", "J'ai [[tant]] marché !", "Tu [[t'en]] souviens ?", "Elle [[tend]] la main au mendiant."],
  retenir: "temps = durée/météo. tant = tellement. t'en = te + en. tend = tendre.",
  q: [
    { q: "Je n'ai pas le ___ de jouer.", o: ["tant", "temps", "t'en"], a: 1, e: "Le temps (la durée) : nom." },
    { q: "Il a ___ de travail !", o: ["tant", "temps"], a: 0, e: "Il a tellement de travail : tant." },
    { q: "Tu ___ vas déjà ?", o: ["t'en", "tant", "temps"], a: 0, e: "Je m'en vais / tu t'en vas." },
    { q: "Le policier ___ la main.", o: ["tend", "temps", "tant"], a: 0, e: "Verbe tendre : il tend." },
    { q: "___ pis pour lui !", o: ["Temps", "Tant"], a: 1, e: "Expression : tant pis." }
  ] },

{ id: "quelque", cat: "homophones", titre: "quelque, quelques, quel que, quelle que",
  bref: "quelque(s) s'écrit en un mot devant un nom (quelques amis). quel que / quelle que s'écrit en deux mots devant le verbe être au subjonctif (quelle que soit ta réponse) et s'accorde avec le sujet.",
  explication: [
    "**Quelque** en **un mot** est un **déterminant** placé devant un **nom**. Il veut dire « un peu de », « plusieurs » ou « un certain ». Il s'accorde avec le nom : **quelque** temps, **quelques** amis, **quelques** mangues.",
    "**Quel que**, **quelle que**, **quels que**, **quelles que** en **deux mots** se trouvent devant le verbe **être** (ou pouvoir être, devoir être) au **subjonctif** : **soit**, **soient**. **Quel** s'accorde avec le **sujet** de être, placé après : **Quelle que** soit **ta décision**… (décision, féminin singulier). **Quels que** soient **tes efforts**… (masculin pluriel).",
    "**Quelque** devant un **nombre** veut dire « environ » et reste **invariable** : Il y a **quelque** cinquante ans. Devant un adjectif aussi : **quelque** grands qu'ils soient (= si grands).",
    "Attention aussi à **quelquefois** (parfois, un mot) et **quelques fois** (plusieurs fois, deux mots)."
  ],
  truc: "Devant « soit » ou « soient » → deux mots (quel que), accordé avec le nom qui suit le verbe. Devant un nom → un mot (quelque).",
  attention: ["**Quelqu'un**, **quelque chose**, **quelque part** : un seul quelque, sans s.", "Ne confonds pas avec **quel(le)** seul : Quelle belle journée ! Quel âge as-tu ?"],
  exemples: ["J'ai acheté [[quelques]] oranges.", "[[Quelle que]] soit la météo, nous partirons.", "[[Quels que]] soient les résultats, bravo.", "Il est venu [[quelquefois]]."],
  retenir: "quelque(s) + nom = un mot. quel(le)(s) que + soit/soient = deux mots, accord avec le sujet.",
  q: [
    { q: "Il a ___ problèmes.", o: ["quelque", "quelques", "quels que"], a: 1, e: "Devant un nom pluriel : quelques." },
    { q: "___ soit ton choix, je t'aiderai.", o: ["Quelque", "Quel que", "Quelle que"], a: 1, e: "Deux mots devant soit ; choix est masculin singulier : quel que." },
    { q: "___ soient tes raisons…", o: ["Quelles que", "Quelques"], a: 0, e: "Raisons, féminin pluriel : quelles que." },
    { q: "Il a perdu ___ chose.", o: ["quelque", "quelques"], a: 0, e: "Quelque chose : sans s." },
    { q: "Je vais ___ au cinéma.", o: ["quelquefois", "quelque fois"], a: 0, e: "Parfois = quelquefois, en un mot." }
  ] },

{ id: "plutot", cat: "homophones", titre: "plutôt ou plus tôt",
  bref: "plus tôt (en deux mots) est le contraire de plus tard. plutôt (en un mot) veut dire « de préférence » ou « assez ».",
  explication: [
    "**Plus tôt**, en **deux mots**, parle du **temps** : c'est le contraire de **plus tard**. Lève-toi **plus tôt** demain (= pas plus tard).",
    "**Plutôt**, en **un mot**, veut dire : **1. de préférence**, au lieu de : Prends **plutôt** du jus. Je préfère partir **plutôt que** rester. **2. assez**, un peu : Il est **plutôt** grand. C'est **plutôt** bien.",
    "Les deux portent un **accent circonflexe** sur le o."
  ],
  truc: "Remplace par « plus tard ». Si la phrase garde un sens (en sens contraire), écris plus tôt. Sinon, plutôt.",
  attention: ["« **Plutôt que** » (au lieu de) s'écrit en un mot : Joue **plutôt que** de te plaindre.", "On écrit aussi **aussitôt** et **bientôt** en un mot."],
  exemples: ["Viens [[plus tôt]] la prochaine fois.", "Je mangerais [[plutôt]] du garba.", "Ce devoir est [[plutôt]] facile.", "Il est arrivé une heure [[plus tôt]]."],
  retenir: "plus tôt ↔ plus tard. plutôt = de préférence / assez.",
  q: [
    { q: "Rentre ___ ce soir.", o: ["plutôt", "plus tôt"], a: 1, e: "Rentre plus tard ? le contraire existe : plus tôt." },
    { q: "Je préfère ___ le riz.", o: ["plutôt", "plus tôt"], a: 0, e: "De préférence : plutôt." },
    { q: "Il fait ___ chaud aujourd'hui.", o: ["plutôt", "plus tôt"], a: 0, e: "Assez chaud : plutôt." },
    { q: "Le car est parti ___ que prévu.", o: ["plutôt", "plus tôt"], a: 1, e: "Le contraire de plus tard : plus tôt." },
    { q: "Marche ___ que de courir.", o: ["plutôt", "plus tôt"], a: 0, e: "Au lieu de : plutôt que." }
  ] },

{ id: "sur-sur", cat: "homophones", titre: "sur ou sûr, du ou dû, mur ou mûr",
  bref: "sur = dessus ; sûr = certain. du = de le ; dû = participe de devoir. mur = paroi ; mûr = prêt à manger. L'accent circonflexe fait la différence.",
  explication: [
    "**Sur** (sans accent) est une **préposition** : elle indique la position **dessus**. Le livre est **sur** la table. On peut dire « dessus ».",
    "**Sûr**, **sûre**, **sûrs**, **sûres** (avec accent) est un **adjectif** qui veut dire **certain** ou **sans danger** : Je suis **sûr** de moi. Ce chemin est **sûr**. **Bien sûr** !",
    "**Du** (sans accent) est un **déterminant** (= de le) : Je bois **du** lait. Le chien **du** voisin. **Dû** (avec accent) est le **participe passé de devoir** : J'ai **dû** partir. L'accent disparaît au féminin et au pluriel : la somme **due**, les impôts **dus**.",
    "**Mur** (sans accent) est un **nom** : le **mur** de la maison. **Mûr**, **mûre** (avec accent) est un **adjectif** : un fruit **mûr**, une mangue **mûre**. Attention : **une mûre** est aussi un petit fruit noir.",
    "Autres couples avec accent circonflexe : **tache** (saleté) / **tâche** (travail à faire) ; **jeune** (pas vieux) / **jeûne** (ne pas manger) ; **cote** (note) / **côte** (bord de mer)."
  ],
  truc: "Remplace par « certain » : si ça marche, c'est sûr. Remplace par « devoir » au passé (j'ai dû = il a fallu) : c'est dû.",
  attention: ["**Bien sûr** et **sûrement** prennent toujours l'accent.", "**Dû** n'a d'accent qu'au masculin singulier : **due**, **dus**, **dues** n'en ont pas."],
  exemples: ["Pose le seau [[sur]] ta tête.", "Es-tu [[sûr]] de ta réponse ?", "Il a [[dû]] attendre longtemps.", "Ces bananes sont [[mûres]].", "J'ai une [[tâche]] difficile à finir."],
  retenir: "sûr = certain. dû = participe de devoir. mûr = prêt à manger. Sans accent : sur (dessus), du (de le), mur (paroi).",
  q: [
    { q: "Je suis ___ qu'il viendra.", o: ["sur", "sûr"], a: 1, e: "Certain : sûr." },
    { q: "Le chat dort ___ le lit.", o: ["sur", "sûr"], a: 0, e: "Dessus : sur." },
    { q: "Il a ___ rentrer à pied.", o: ["du", "dû"], a: 1, e: "Participe de devoir : dû." },
    { q: "Ces papayes ne sont pas encore ___.", o: ["mures", "mûres"], a: 1, e: "Prêtes à manger : mûres." },
    { q: "La somme ___ est payée.", o: ["dû", "due"], a: 1, e: "Au féminin, plus d'accent : due." }
  ] },

{ id: "notre-notre", cat: "homophones", titre: "notre ou nôtre, votre ou vôtre",
  bref: "notre / votre sans accent sont des déterminants devant un nom (notre école). le nôtre / le vôtre avec accent sont des pronoms, toujours précédés de le, la, les.",
  explication: [
    "**Notre** et **votre** (sans accent, son « o » ouvert) sont des **déterminants possessifs** : ils sont **toujours suivis d'un nom**. **Notre** école, **votre** maison. Au pluriel : **nos** cahiers, **vos** parents.",
    "**Le nôtre**, **la nôtre**, **les nôtres**, **le vôtre**, **la vôtre**, **les vôtres** (avec accent, son « ô » fermé) sont des **pronoms possessifs** : ils **remplacent** un nom. Ils sont **toujours précédés** de **le**, **la** ou **les**. Ta maison est grande ; **la nôtre** est petite.",
    "On écrit aussi avec accent dans l'expression « **les nôtres** » (notre famille, nos amis) : Il est des **nôtres**."
  ],
  truc: "Il y a un nom juste après ? → notre/votre (sans accent). Il y a le, la, les devant ? → le nôtre/le vôtre (avec accent).",
  attention: ["Après « à la », « de la » : à **la vôtre** ! (on boit à votre santé).", "Le même principe vaut pour **le mien**, **le tien**, **le sien** qui remplacent aussi un nom."],
  exemples: ["[[Notre]] professeur est gentil.", "Votre équipe a gagné, [[la nôtre]] a perdu.", "Ces sacs sont [[les vôtres]].", "Rangez [[vos]] affaires."],
  retenir: "notre/votre + nom. le/la/les + nôtre/vôtre.",
  q: [
    { q: "C'est ___ village.", o: ["notre", "nôtre"], a: 0, e: "Suivi du nom village : notre." },
    { q: "Ce champ est le ___.", o: ["votre", "vôtre"], a: 1, e: "Précédé de le, pas de nom après : le vôtre." },
    { q: "Leur voiture est rouge, la ___ est bleue.", o: ["notre", "nôtre"], a: 1, e: "La nôtre remplace « notre voiture »." },
    { q: "___ parents sont là.", o: ["Vos", "Vôtres"], a: 0, e: "Déterminant pluriel devant un nom : vos." },
    { q: "Merci pour ___ aide.", o: ["votre", "vôtre"], a: 0, e: "Devant le nom aide : votre." }
  ] },

{ id: "quoique", cat: "homophones", titre: "quoique ou quoi que, parce que ou par ce que",
  bref: "quoique (un mot) = bien que. quoi que (deux mots) = quelle que soit la chose que. parce que = pour la raison que ; par ce que = par la chose que.",
  explication: [
    "**Quoique**, en **un mot**, est une conjonction qui veut dire **bien que** : **Quoiqu'**il soit malade, il travaille (= bien qu'il soit malade).",
    "**Quoi que**, en **deux mots**, veut dire **quelle que soit la chose que** : **Quoi que** tu fasses, je t'aimerai (= peu importe ce que tu fais). On peut le remplacer par « quelle que soit la chose que ».",
    "Les deux sont suivis du **subjonctif**.",
    "**Parce que**, en deux mots, introduit une **cause** (pourquoi ?) : Il est absent **parce qu'**il est malade.",
    "**Par ce que** (en trois mots) est très rare : il veut dire « par la chose que » : Je suis surpris **par ce que** tu dis (= par les paroles que tu dis)."
  ],
  truc: "Remplace par « bien que ». Si ça marche → quoique. Sinon → quoi que.",
  attention: ["Quoique devient **quoiqu'** devant il, elle, on, un, une.", "« Quoi qu'il en soit » (de toute façon) s'écrit en deux mots."],
  exemples: ["[[Quoiqu']]il pleuve, nous sortirons.", "[[Quoi que]] tu dises, je reste.", "Il rit [[parce qu']]il est content.", "Je suis touché [[par ce que]] tu as fait."],
  retenir: "quoique = bien que. quoi que = peu importe ce que. parce que = cause.",
  q: [
    { q: "___ il soit fatigué, il continue.", o: ["Quoiqu'", "Quoi qu'"], a: 0, e: "Bien qu'il soit fatigué : quoiqu'." },
    { q: "___ il arrive, reste calme.", o: ["Quoiqu'", "Quoi qu'"], a: 1, e: "Peu importe ce qui arrive : quoi qu'." },
    { q: "___ tu fasses, fais-le bien.", o: ["Quoique", "Quoi que"], a: 1, e: "Peu importe ce que tu fais : quoi que." },
    { q: "Il pleure ___ il a mal.", o: ["parce qu'", "par ce qu'"], a: 0, e: "Cause : parce qu'." },
    { q: "___ il en soit, nous partons demain.", o: ["Quoiqu'", "Quoi qu'"], a: 1, e: "Expression figée : quoi qu'il en soit." }
  ] },

{ id: "soi-soit", cat: "homophones", titre: "soi, soit, soient, sois",
  bref: "soi = pronom (chacun pour soi). soit, sois, soient = verbe être au subjonctif (qu'il soit). soit… soit = ou bien… ou bien.",
  explication: [
    "**Soi** est un **pronom** qui renvoie à une personne pas précise (on, chacun, personne) : Chacun pour **soi**. On a souvent besoin d'un plus petit que **soi**. Avoir confiance en **soi**.",
    "**Soit**, **sois**, **soient** sont des formes du verbe **être** au **subjonctif présent** : que je **sois**, que tu **sois**, qu'il **soit**, qu'ils **soient**. On peut les remplacer par une autre forme d'être au subjonctif ou par « que je **fasse** » : Il faut qu'il **soit** là.",
    "À l'**impératif**, on écrit **sois** sage ! (tu), **soyons**, **soyez**.",
    "**Soit… soit…** veut dire **ou bien… ou bien** : Tu prends **soit** le riz, **soit** l'attiéké.",
    "**Soit** peut aussi vouloir dire « d'accord » ou « c'est-à-dire » : **Soit**, je viendrai. Trois mangues, **soit** une par personne."
  ],
  truc: "Peux-tu mettre « lui-même » ? → soi. Peux-tu mettre « qu'il soit » à une autre personne (que nous soyons) ? → soit.",
  attention: ["Que tu **sois** prend un **s** (tu), qu'il **soit** prend un **t** (il).", "Après « quel(le) que », on écrit **soit** ou **soient** selon le sujet : Quels que **soient** tes efforts."],
  exemples: ["Il faut avoir confiance en [[soi]].", "Il faut que tu [[sois]] courageux.", "Bien qu'il [[soit]] tard, il travaille.", "[[Soit]] tu viens, [[soit]] tu restes."],
  retenir: "soi = pronom (en soi, chez soi). soit/sois/soient = être au subjonctif. soit… soit = ou bien.",
  q: [
    { q: "Chacun rentre chez ___.", o: ["soi", "soit"], a: 0, e: "Pronom : chez soi." },
    { q: "Il faut qu'il ___ à l'heure.", o: ["soi", "soit"], a: 1, e: "Être au subjonctif : qu'il soit." },
    { q: "___ sage, mon fils !", o: ["Sois", "Soit", "Soi"], a: 0, e: "Impératif de être (tu) : sois." },
    { q: "Il faut que mes frères ___ prêts.", o: ["soit", "soient"], a: 1, e: "Sujet pluriel : qu'ils soient." },
    { q: "Viens ___ lundi, ___ mardi.", o: ["soi … soi", "soit … soit"], a: 1, e: "Ou bien… ou bien : soit… soit." }
  ] },

{ id: "davantage", cat: "homophones", titre: "davantage ou d'avantage, aussitôt ou aussi tôt",
  bref: "davantage (un mot) = plus. d'avantage(s) (deux mots) = de + le nom avantage (un bénéfice). aussitôt = immédiatement ; aussi tôt = aussi de bonne heure.",
  explication: [
    "**Davantage**, en **un mot**, est un **adverbe** qui veut dire **plus** : Travaille **davantage** (= travaille plus). Il en veut **davantage**.",
    "**D'avantage**, en **deux mots**, c'est **de** + le **nom avantage** (un bénéfice, un point positif) : Je ne vois pas **d'avantage** à partir. Ce métier offre beaucoup **d'avantages**.",
    "**Aussitôt**, en **un mot**, veut dire **immédiatement**, tout de suite : Il est parti **aussitôt**. **Aussitôt** arrivé, il s'est couché.",
    "**Aussi tôt**, en **deux mots**, est le contraire de **aussi tard** : Je ne pensais pas que tu viendrais **aussi tôt**."
  ],
  truc: "Remplace par « plus » → davantage. Si tu peux mettre « un avantage » au singulier ou au pluriel → d'avantage(s).",
  attention: ["**Bientôt**, **sitôt**, **tantôt** s'écrivent aussi en un mot.", "**Davantage** n'a **jamais** de s."],
  exemples: ["Il faut lire [[davantage]].", "Cette solution a beaucoup [[d'avantages]].", "Il a répondu [[aussitôt]].", "Pourquoi es-tu levé [[aussi tôt]] ?"],
  retenir: "davantage = plus. d'avantage = de + un avantage. aussitôt = tout de suite. aussi tôt ↔ aussi tard.",
  q: [
    { q: "Mange ___ si tu as faim.", o: ["davantage", "d'avantage"], a: 0, e: "Mange plus : davantage." },
    { q: "Ce travail présente beaucoup ___.", o: ["davantages", "d'avantages"], a: 1, e: "Beaucoup de bénéfices : d'avantages." },
    { q: "Dès qu'il m'a vu, il est venu ___.", o: ["aussitôt", "aussi tôt"], a: 0, e: "Immédiatement : aussitôt." },
    { q: "Je ne me lève jamais ___.", o: ["aussitôt", "aussi tôt"], a: 1, e: "Le contraire de aussi tard : aussi tôt." },
    { q: "Il faut travailler ___.", o: ["davantage", "davantages"], a: 0, e: "Adverbe : jamais de s." }
  ] },

{ id: "cest-sest", cat: "homophones", titre: "c'était ou s'était, ceux ou ceux-ci, c'en ou s'en",
  bref: "c' = cela (c'était beau = cela était beau). s' = se, devant un verbe pronominal (il s'était levé). c'en = cela en ; s'en = se + en (il s'en va).",
  explication: [
    "On connaît déjà « c'est / s'est ». La même règle marche pour **tous les temps** et pour **en**.",
    "**C'** = **ce** ou **cela**. On peut le remplacer par **cela** : **C'était** une belle fête → **Cela était** une belle fête.",
    "**S'** = **se**, le pronom des **verbes pronominaux** (se lever, se laver, se souvenir). Il est utilisé avec il, elle, on, ils, elles : Il **s'était** levé tôt (il se lève). Elle **s'est** blessée.",
    "**S'en** = **se** + **en** : Il **s'en** va. Elle **s'en** souvient. Ils **s'en** moquent.",
    "**C'en** = **cela en**, dans quelques expressions : **C'en** est fini ! **C'en** est trop !",
    "**Ceux** est un pronom démonstratif pluriel : **ceux** qui travaillent réussissent. Ne le confonds pas avec **ce** devant un nom."
  ],
  truc: "Conjugue avec « je » : il s'était levé → je m'étais levé. Si ça marche, c'est s'. Sinon, remplace par cela : c'.",
  attention: ["Avec **je**, **tu**, **nous**, **vous** on n'écrit jamais s' : je **m'**étais, tu **t'**étais, nous **nous** étions.", "**Ce** devient **c'** devant les formes d'être qui commencent par une voyelle : c'est, c'était, c'eût été ; mais ce sera, ce serait, ce fut."],
  exemples: ["[[C'était]] le jour du marché.", "Le chien [[s'était]] enfui.", "Elle [[s'en]] souviendra.", "[[C'en]] est trop !"],
  retenir: "c' = cela. s' = se (verbe pronominal). s'en = se + en.",
  q: [
    { q: "___ était une belle journée.", o: ["C'", "S'"], a: 0, e: "Cela était : c'." },
    { q: "Il ___ était trompé de chemin.", o: ["c'", "s'"], a: 1, e: "Se tromper : il s'était trompé." },
    { q: "Elle ___ va au marché.", o: ["s'en", "c'en"], a: 0, e: "S'en aller : elle s'en va." },
    { q: "___ est fini de rire !", o: ["S'en", "C'en"], a: 1, e: "Expression : c'en est fini." },
    { q: "___ sera une grande fête.", o: ["C'", "Ce"], a: 1, e: "Devant une consonne : ce sera." }
  ] }

);
