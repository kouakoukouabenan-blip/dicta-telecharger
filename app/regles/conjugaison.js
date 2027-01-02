// Conjugaison : bien écrire les terminaisons des verbes.
(window.REGLES = window.REGLES || []).push(

{ id: 'er', cat: 'conjugaison', titre: '-er, -é ou -ez',
  bref: "Pour choisir entre -er (infinitif) et -é (participe passé), remplace le verbe par « vendre » ou « vendu ». -ez va avec vous.",
  explication: [
    "Les verbes du 1er groupe (chanter, manger, parler…) se terminent souvent par le son [e]. Mais ce son peut s'écrire **-er**, **-é** ou **-ez**. C'est une des fautes les plus fréquentes en dictée !",
    "**-er**, c'est l'**infinitif** : le verbe « pas conjugué », celui du dictionnaire. On le trouve après un autre verbe (je vais **manger**, il faut **travailler**), après une préposition (pour **gagner**, sans **parler**, à **coudre**).",
    "**-é**, c'est le **participe passé** : on le trouve après **avoir** ou **être** (j'ai **mangé**, il est **tombé**), ou seul comme un adjectif (un plat **préparé**).",
    "Le super test : remplace le verbe par un verbe du 3e groupe comme **vendre** ou **prendre**. Si tu dis **vendre** (ou prendre), écris **-er**. Si tu dis **vendu** (ou pris), écris **-é**. Je vais **manger** → je vais **vendre** : -er. J'ai **mangé** → j'ai **vendu** : -é.",
    "**-ez** va toujours avec **vous** : vous **mangez**, vous **chantez**. Si le sujet est vous et que le verbe est conjugué, écris -ez."
  ],
  truc: "vendre → -er. vendu → -é (et accorde-le si besoin). vous → -ez.",
  attention: ["Après **vous**, attention : vous allez **manger** (vendre → -er), vous avez **mangé** (vendu → -é), vous **mangez** (verbe conjugué → -ez).", "Le participe en -é s'accorde parfois : elles sont **arrivées**. Voir les règles d'accord du participe passé."],
  exemples: ["Il faut [[travailler]]. (il faut vendre)", "Nous avons [[travaillé]]. (nous avons vendu)", "Vous [[travaillez]] bien.", "Je vais [[chercher]] le livre [[oublié]]."],
  retenir: "vendre → -er ; vendu → -é ; vous → -ez.",
  q: [
    { q: "Il faut travaill___ chaque jour.", o: ["er", "é", "ez"], a: 0, e: "Il faut vendre : infinitif, -er." },
    { q: "Nous avons beaucoup travaill___.", o: ["er", "é", "ez"], a: 1, e: "Nous avons vendu : participe passé, -é." },
    { q: "Vous chant___ très bien.", o: ["er", "é", "ez"], a: 2, e: "Verbe conjugué avec vous : -ez." },
    { q: "Elle aime dans___ le soir.", o: ["er", "é", "ez"], a: 0, e: "Elle aime vendre : infinitif, -er." },
    { q: "Le repas prépar___ par ma mère est délicieux.", o: ["er", "é", "ez"], a: 1, e: "Le repas vendu par ma mère : participe, -é." }
  ] },

{ id: 'e-ait', cat: 'conjugaison', titre: '-é ou -ait (passé composé ou imparfait)',
  bref: "Avec avoir ou être devant, c'est le participe passé : -é. Sans auxiliaire, avec il ou elle au passé, c'est l'imparfait : -ait.",
  explication: [
    "Écoute : « il a mangé » et « il mangeait ». La fin se ressemble à l'oreille, mais il y a deux temps différents.",
    "**Passé composé** : il y a toujours un **auxiliaire** (avoir ou être) devant le verbe : il **a** mang**é**, elle **est** tomb**ée**. La fin est **-é**.",
    "**Imparfait** : il n'y a **pas d'auxiliaire**. Le verbe est tout seul et se termine par **-ais**, **-ait** ou **-aient** : je mang**eais**, il mang**eait**, ils mang**eaient**.",
    "Le test : mets la phrase avec **nous**. Passé composé : nous **avons** mangé. Imparfait : nous mang**ions**. Tu entends tout de suite la différence !"
  ],
  truc: "Un auxiliaire devant (a, est, ont, sont…) → -é. Pas d'auxiliaire → -ait (il, elle), -ais (je, tu), -aient (ils, elles).",
  attention: [],
  exemples: ["Hier, il a [[chanté]]. (nous avons chanté)", "Autrefois, il [[chantait]]. (nous chantions)", "Je [[jouais]] quand tu es [[arrivé]]."],
  retenir: "Auxiliaire + -é. Sans auxiliaire : -ais, -ait, -aient.",
  q: [
    { q: "Quand j'étais petit, je jou___ au ballon.", o: ["é", "ais", "ait"], a: 1, e: "Pas d'auxiliaire, sujet je : imparfait -ais." },
    { q: "Hier, il a jou___ au ballon.", o: ["é", "ais", "ait"], a: 0, e: "Auxiliaire a : participe passé -é." },
    { q: "Ma mère cuisin___ tous les soirs.", o: ["é", "ait", "ais"], a: 1, e: "Pas d'auxiliaire, sujet elle : -ait." },
    { q: "Ils parl___ fort pendant la récréation.", o: ["é", "ait", "aient"], a: 2, e: "Pas d'auxiliaire, sujet ils : -aient." },
    { q: "Elle est tomb___ dans la cour.", o: ["ée", "ait"], a: 0, e: "Auxiliaire être : participe accordé, tombée." }
  ] },

{ id: 'present-1', cat: 'conjugaison', titre: 'Le présent des verbes en -er',
  bref: "Les verbes du 1er groupe (en -er) ont toujours les mêmes terminaisons au présent : -e, -es, -e, -ons, -ez, -ent.",
  explication: [
    "Le **présent** dit ce qui se passe **maintenant** : je chante, tu manges.",
    "Les verbes du **1er groupe** se terminent par **-er** à l'infinitif (sauf aller) : chanter, manger, parler, danser… Il y en a des milliers, et ils fonctionnent tous de la même façon !",
    "On enlève **-er** pour trouver le **radical** (chant-), puis on ajoute les terminaisons : je chant**e**, tu chant**es**, il chant**e**, nous chant**ons**, vous chant**ez**, ils chant**ent**.",
    "Attention aux lettres qu'on n'entend pas ! **tu** chant**es** (le s est muet), **ils** chant**ent** (le -ent est muet). À l'oral, je chante, tu chantes, il chante et ils chantent se disent pareil. C'est le sujet qui te dit quelle terminaison écrire.",
    "Pour les verbes comme **crier**, **jouer**, **remercier**, on entend juste la voyelle, mais il faut quand même écrire la terminaison : je **crie**, tu **joues**, ils **remercient**."
  ],
  truc: "Avec tu : toujours un s. Avec ils ou elles : toujours -ent. Retrouve le sujet avant d'écrire.",
  attention: ["**aller** n'est pas du 1er groupe : je **vais**, tu **vas**, il **va**, nous **allons**, vous **allez**, ils **vont**."],
  exemples: ["Tu [[chantes]] bien.", "Ils [[jouent]] au football.", "Nous [[parlons]] français.", "Elle [[crie]] de joie."],
  retenir: "Présent 1er groupe : e, es, e, ons, ez, ent.",
  q: [
    { q: "Tu ___ ta leçon.", o: ["récite", "récites", "récitent"], a: 1, e: "Avec tu : -es." },
    { q: "Les enfants ___ dans la cour.", o: ["joue", "joues", "jouent"], a: 2, e: "Les enfants = ils : -ent." },
    { q: "Nous ___ le maître.", o: ["écoutons", "écoutont", "écoutez"], a: 0, e: "Avec nous : -ons." },
    { q: "Il ___ son ami.", o: ["remercie", "remercies", "remercit"], a: 0, e: "Avec il : -e." },
    { q: "Vous ___ trop vite.", o: ["parlez", "parler", "parlé"], a: 0, e: "Avec vous, verbe conjugué : -ez." }
  ] },

{ id: 'present-23', cat: 'conjugaison', titre: 'Le présent des autres verbes (2e et 3e groupes)',
  bref: "La plupart des autres verbes se terminent par -s, -s, -t au singulier. Les verbes en -dre gardent le d : il prend, il répond.",
  explication: [
    "Le **2e groupe**, ce sont les verbes en **-ir** qui font **-issons** avec nous : finir (nous fin**issons**), grandir, choisir, réussir. Au présent : je fin**is**, tu fin**is**, il fin**it**, nous fin**issons**, vous fin**issez**, ils fin**issent**.",
    "Le **3e groupe**, ce sont tous les autres verbes (venir, prendre, voir, faire, partir…). Ils sont plus capricieux, mais la plupart suivent ce modèle au singulier : **-s, -s, -t**. Je par**s**, tu par**s**, il par**t**. Je vien**s**, tu vien**s**, il vien**t**.",
    "**Les verbes en -dre** (prendre, répondre, entendre, vendre, attendre) gardent le **d** : je pren**ds**, tu pren**ds**, il pren**d** (pas de t !). J'enten**ds**, il enten**d**.",
    "**Pouvoir, vouloir, valoir** prennent un **x** avec je et tu : je **peux**, tu **veux**, il **peut**, il **veut**.",
    "Au pluriel, c'est presque toujours **-ons, -ez, -ent** : nous partons, vous partez, ils partent."
  ],
  truc: "Je et tu : -s (ou -x pour peux, veux). Il : -t (ou -d pour les verbes en -dre).",
  attention: ["Quatre verbes très irréguliers à connaître par cœur : **être** (je suis, il est, ils sont), **avoir** (j'ai, il a, ils ont), **aller** (je vais, il va, ils vont), **faire** (je fais, il fait, vous faites, ils font).", "**Dire** fait vous **dites** (pas « disez »)."],
  exemples: ["Je [[finis]] mes devoirs.", "Il [[part]] tôt.", "Elle [[prend]] le car.", "Tu [[peux]] venir.", "Vous [[faites]] du bruit."],
  retenir: "Singulier : -s, -s, -t ; -dre : -ds, -ds, -d ; pouvoir, vouloir : -x, -x, -t.",
  q: [
    { q: "Il ___ le car chaque matin.", o: ["prend", "prent", "prends"], a: 0, e: "Verbe en -dre, avec il : il prend (avec d)." },
    { q: "Je ___ toujours mes devoirs à l'heure.", o: ["finis", "finit", "fini"], a: 0, e: "2e groupe avec je : -is." },
    { q: "Tu ___ m'aider ?", o: ["peus", "peux", "peut"], a: 1, e: "Pouvoir avec tu : peux." },
    { q: "Elle ___ à la question.", o: ["répond", "répont", "réponds"], a: 0, e: "Verbe en -dre avec elle : répond." },
    { q: "Vous ___ des efforts.", o: ["faisez", "faites", "fait"], a: 1, e: "Faire est irrégulier : vous faites." }
  ] },

{ id: 'cer-ger', cat: 'conjugaison', titre: 'Les verbes en -cer et -ger',
  bref: "Les verbes en -cer prennent ç devant a et o (nous commençons). Les verbes en -ger prennent ge devant a et o (nous mangeons).",
  explication: [
    "Les verbes comme **commencer**, **lancer**, **avancer** ont un **c** qui fait [s]. Les verbes comme **manger**, **nager**, **ranger** ont un **g** qui fait [ʒ].",
    "Quand la terminaison commence par **a** ou **o**, le c et le g risquent de changer de son (c devant a fait [k], g devant o fait [g]). Pour garder le bon son :",
    "**-cer** : on met une **cédille** devant a et o. Nous commen**ç**ons, je commen**ç**ais, il commen**ç**a.",
    "**-ger** : on ajoute un **e** devant a et o. Nous man**ge**ons, je man**ge**ais, il man**ge**a.",
    "Devant **e** et **i**, rien ne change : je commen**ce**, nous commen**ci**ons ; je man**ge**, nous man**gi**ons."
  ],
  truc: "Regarde la lettre qui suit. a ou o → ç ou ge. e ou i → c ou g normal.",
  attention: ["L'imparfait et le passé simple sont les temps les plus piégeux : il **lançait**, il **nageait**, il **commença**, il **rangea**."],
  exemples: ["Nous [[commençons]] la dictée.", "Il [[nageait]] dans la lagune.", "Elle [[avança]] doucement.", "Nous [[rangeons]] la classe."],
  retenir: "-cer : ç devant a, o. -ger : ge devant a, o.",
  q: [
    { q: "Nous ___ la leçon.", o: ["commencons", "commençons"], a: 1, e: "Devant o, -cer prend ç : commençons." },
    { q: "Je ___ dans la rivière.", o: ["nageais", "nagais"], a: 0, e: "Devant a, -ger prend ge : nageais." },
    { q: "Nous ___ du riz.", o: ["mangons", "mangeons"], a: 1, e: "Devant o, -ger prend ge : mangeons." },
    { q: "Il ___ le ballon très loin.", o: ["lança", "lanca"], a: 0, e: "Devant a, -cer prend ç : lança." },
    { q: "Vous ___ vite.", o: ["avancez", "avançez"], a: 0, e: "Devant e, pas de cédille : avancez." }
  ] },

{ id: 'eler-eter', cat: 'conjugaison', titre: 'Les verbes en -eler, -eter et -yer',
  bref: "Appeler et jeter doublent la consonne devant un e muet (j'appelle, je jette). Acheter et geler prennent un accent (j'achète). Les verbes en -yer changent y en i (je paie, j'essuie).",
  explication: [
    "Ces verbes changent un peu quand la terminaison est un **e muet** (avec je, tu, il, ils au présent, et à tous les futurs).",
    "**Appeler, jeter** et la plupart des verbes en -eler et -eter **doublent la consonne** : j'appe**ll**e, tu appe**ll**es, ils appe**ll**ent ; je je**tt**e, il je**tt**e. Mais avec nous et vous : nous appe**l**ons, vous je**t**ez (le e n'est plus muet).",
    "Quelques verbes prennent plutôt un **accent grave** : **acheter** (j'ach**è**te), **geler** (il g**è**le), **peler**, **modeler**, **haleter**. Depuis la réforme de 1990, on peut écrire tous les verbes en -eler et -eter avec l'accent grave, sauf **appeler**, **jeter** et leur famille.",
    "**Les verbes en -oyer et -uyer** changent le **y** en **i** devant un e muet : j'envo**i**e, tu nettoi**e**s, il essu**i**e. Avec nous et vous, le y revient : nous envo**y**ons.",
    "**Les verbes en -ayer** (payer, essayer) peuvent garder le y ou prendre un i : je pa**i**e ou je pa**y**e. Les deux sont justes."
  ],
  truc: "Devant un e muet : appeler et jeter doublent (ll, tt) ; acheter prend un accent (è) ; -oyer et -uyer prennent un i.",
  attention: ["Au futur aussi : j'appe**ll**erai, j'ach**è**terai, j'envo**i**erai… mais attention : envoyer fait j'**enverrai** au futur."],
  exemples: ["Je t'[[appelle]] ce soir.", "Il [[jette]] les papiers.", "Maman [[achète]] du pain.", "Il [[nettoie]] la cour."],
  retenir: "appeler → appelle ; jeter → jette ; acheter → achète ; nettoyer → nettoie.",
  q: [
    { q: "Je t'___ demain.", o: ["appele", "appelle", "appèle"], a: 1, e: "Appeler double le l devant un e muet : appelle." },
    { q: "Nous ___ notre chien.", o: ["appelons", "appellons"], a: 0, e: "Avec nous, le e n'est pas muet : on ne double pas." },
    { q: "Ma tante ___ des légumes.", o: ["achete", "achette", "achète"], a: 2, e: "Acheter prend un accent grave : achète." },
    { q: "Il ___ ses chaussures.", o: ["nettoye", "nettoie"], a: 1, e: "-oyer : y devient i devant e muet, nettoie." },
    { q: "Ne ___ pas tes papiers par terre !", o: ["jette", "jète", "jete"], a: 0, e: "Jeter double le t : jette." }
  ] },

{ id: 'imparfait', cat: 'conjugaison', titre: "L'imparfait",
  bref: "L'imparfait raconte ce qui durait ou se répétait dans le passé. Ses terminaisons sont les mêmes pour tous les verbes : -ais, -ais, -ait, -ions, -iez, -aient.",
  explication: [
    "L'**imparfait** est un temps du **passé**. On l'utilise pour décrire comment c'était (le décor), ou pour parler d'une action qui **durait** ou qui se **répétait** : Quand j'étais petit, je **jouais** au ballon tous les jours.",
    "Bonne nouvelle : à l'imparfait, **tous les verbes** ont les mêmes terminaisons ! **-ais, -ais, -ait, -ions, -iez, -aient**.",
    "Pour trouver le radical, prends le verbe au présent avec **nous** et enlève **-ons** : nous chant**ons** → chant- → je chant**ais**. Nous fin**issons** → finiss- → je finiss**ais**. Nous pren**ons** → pren- → je pren**ais**.",
    "Seule exception : **être** → j'**étais**, tu étais, il était, nous étions, vous étiez, ils étaient.",
    "Attention aux lettres muettes : je chant**ais** (s), il chant**ait** (t), ils chant**aient** (aient). Le son est pareil, mais l'écriture change selon le sujet."
  ],
  truc: "Pars de « nous » au présent, enlève -ons, ajoute ais, ais, ait, ions, iez, aient.",
  attention: ["Les verbes en **-ier**, **-yer**, **-iller** gardent leurs deux i ou leur y + i avec nous et vous : nous cri**ions**, vous oubli**iez**, nous pa**yions**, nous travai**llions**.", "Les verbes en -cer et -ger : je commen**ç**ais, il man**ge**ait."],
  exemples: ["Autrefois, je [[marchais]] jusqu'à l'école.", "Il [[pleuvait]] fort.", "Nous [[criions]] de joie.", "Les enfants [[couraient]] dans les flaques."],
  retenir: "Imparfait : -ais, -ais, -ait, -ions, -iez, -aient (radical de « nous »).",
  q: [
    { q: "Quand j'étais petit, je ___ au village.", o: ["vivais", "vivait", "vivai"], a: 0, e: "Avec je : -ais." },
    { q: "Les femmes ___ le linge.", o: ["étendait", "étendaient", "étendais"], a: 1, e: "Avec elles (les femmes) : -aient." },
    { q: "Il ___ très chaud.", o: ["faisait", "faisais", "fesait"], a: 0, e: "Avec il : -ait, et on écrit faisait." },
    { q: "Nous ___ fort.", o: ["criions", "crions"], a: 0, e: "Imparfait de crier avec nous : cri + ions, deux i." },
    { q: "Vous ___ souvent en retard.", o: ["étiez", "étaient", "été"], a: 0, e: "Être à l'imparfait avec vous : étiez." }
  ] },

{ id: 'passe-simple', cat: 'conjugaison', titre: 'Le passé simple',
  bref: "Le passé simple raconte les actions courtes et terminées d'un récit. Verbes en -er : -ai, -as, -a, -âmes, -âtes, -èrent. Les autres : -is ou -us.",
  explication: [
    "Le **passé simple** est le temps des **récits** et des **contes** : Il était une fois un roi qui **partit** en voyage. On le trouve souvent dans les dictées du BEPC. Il raconte des actions **courtes** et **terminées**, qui se suivent : Il **ouvrit** la porte, **entra** et **s'assit**.",
    "**Verbes du 1er groupe (-er)** : -**ai**, -**as**, -**a**, -**âmes**, -**âtes**, -**èrent**. Je chant**ai**, tu chant**as**, il chant**a**, nous chant**âmes**, vous chant**âtes**, ils chant**èrent**. Attention : avec il, **pas de t** ! Il chant**a**.",
    "**Verbes du 2e groupe et beaucoup du 3e** : -**is**, -**is**, -**it**, -**îmes**, -**îtes**, -**irent**. Je fin**is**, il fin**it**, ils fin**irent**. Il **prit**, il **fit**, il **dit**, il **partit**, il **vit**.",
    "**D'autres verbes du 3e groupe** : -**us**, -**us**, -**ut**, -**ûmes**, -**ûtes**, -**urent**. Il **courut**, il **voulut**, il **put**, il **sut**, il **lut**. Et **être** : il **fut**, ils **furent** ; **avoir** : il **eut**, ils **eurent**.",
    "**Venir et tenir** : il **vint**, ils **vinrent** ; il **tint**, ils **tinrent**.",
    "Avec **nous** et **vous**, il y a toujours un **accent circonflexe** : nous chant**â**mes, vous f**î**tes, nous f**û**mes."
  ],
  truc: "Avec il ou elle : -a pour les verbes en -er (il chanta), -it ou -ut pour les autres (il prit, il courut).",
  attention: ["Ne confonds pas « il chanta » (passé simple, pas de t) et « il chantait » (imparfait).", "Je chant**ai** (passé simple) / je chant**ais** (imparfait) : pense à nous chantâmes / nous chantions."],
  exemples: ["Soudain, il [[cria]].", "Elle [[prit]] son sac et [[partit]].", "Ils [[coururent]] vers la maison.", "Nous [[fûmes]] surpris."],
  retenir: "-er : ai, as, a, âmes, âtes, èrent. Autres : is… ou us… ; être : fus ; avoir : eus.",
  q: [
    { q: "Le lion ___ un grand cri.", o: ["poussa", "poussat", "poussait"], a: 0, e: "Passé simple d'un verbe en -er avec il : -a, sans t." },
    { q: "Elle ___ son cahier et sortit.", o: ["prit", "prie", "pris"], a: 0, e: "Prendre au passé simple avec elle : prit." },
    { q: "Les soldats ___ vers la ville.", o: ["marchèrent", "marchairent", "marchaient"], a: 0, e: "Verbe en -er, sujet pluriel : -èrent." },
    { q: "Nous ___ très contents.", o: ["fûmes", "fumes", "fûrent"], a: 0, e: "Être au passé simple avec nous : fûmes (accent circonflexe)." },
    { q: "Il ___ vers la porte.", o: ["courit", "courut", "courra"], a: 1, e: "Courir fait il courut." }
  ] },

{ id: 'futur', cat: 'conjugaison', titre: 'Le futur simple',
  bref: "Le futur dit ce qui arrivera. On garde en général l'infinitif et on ajoute -ai, -as, -a, -ons, -ez, -ont.",
  explication: [
    "Le **futur simple** dit ce qui **va se passer** plus tard : Demain, je **partirai**.",
    "Pour la plupart des verbes, c'est facile : on prend **l'infinitif** et on ajoute les terminaisons **-ai, -as, -a, -ons, -ez, -ont**. Ces terminaisons ressemblent au verbe avoir au présent (j'ai, tu as, il a…) !",
    "Chanter → je chanter**ai**, tu chanter**as**, il chanter**a**, nous chanter**ons**, vous chanter**ez**, ils chanter**ont**. Finir → je finir**ai**.",
    "**Les verbes en -re** perdent leur e : prendre → je **prendr**ai, dire → je **dir**ai.",
    "**N'oublie pas le e des verbes en -ier, -uer, -ouer** même si on ne l'entend pas : crier → je cri**e**rai, jouer → je jou**e**rai, remercier → je remerci**e**rai.",
    "Des verbes très irréguliers à connaître : être → je **serai** ; avoir → j'**aurai** ; aller → j'**irai** ; faire → je **ferai** ; venir → je **viendrai** ; voir → je **verrai** ; pouvoir → je **pourrai** ; vouloir → je **voudrai** ; savoir → je **saurai** ; courir → je **courrai** ; envoyer → j'**enverrai**."
  ],
  truc: "On entend toujours [r] avant la terminaison du futur : je chante-R-ai, je fini-R-ai, j'i-R-ai.",
  attention: ["Ne confonds pas le futur (je chanterai) et le conditionnel (je chanterais) : voir la règle suivante."],
  exemples: ["Demain, il [[pleuvra]].", "Nous [[jouerons]] au ballon.", "Tu [[seras]] prêt.", "Ils [[viendront]] samedi."],
  retenir: "Futur : infinitif + ai, as, a, ons, ez, ont (attention aux irréguliers).",
  q: [
    { q: "Demain, nous ___ au marché.", o: ["irons", "allerons", "irions"], a: 0, e: "Aller au futur : nous irons." },
    { q: "Je te ___ pour ton cadeau.", o: ["remercirai", "remercierai"], a: 1, e: "On garde le e muet : remercierai." },
    { q: "Elles ___ le car à sept heures.", o: ["prendront", "prenderont", "prendrons"], a: 0, e: "Prendre perd son e, sujet elles : prendront." },
    { q: "Tu ___ grand comme ton père.", o: ["seras", "sera", "serais"], a: 0, e: "Être au futur avec tu : seras." },
    { q: "Il ___ son devoir ce soir.", o: ["fera", "faira", "fairas"], a: 0, e: "Faire au futur : il fera." }
  ] },

{ id: 'futur-conditionnel', cat: 'conjugaison', titre: 'Futur (-rai) ou conditionnel (-rais)',
  bref: "Avec je, le futur finit par -rai et le conditionnel par -rais. Pour choisir, remplace je par nous : -rons (futur) ou -rions (conditionnel).",
  explication: [
    "Le **conditionnel** sert à dire ce qui **pourrait** arriver, à certaines conditions, ou à demander **poliment** : Si j'étais riche, j'**achèterais** une maison. Je **voudrais** de l'eau, s'il te plaît.",
    "Il se forme avec le radical du futur + les terminaisons de l'imparfait : **-rais, -rais, -rait, -rions, -riez, -raient**. Je chanter**ais**, il chanter**ait**, ils chanter**aient**.",
    "**Le grand piège** : avec **je**, le futur (je chanter**ai**) et le conditionnel (je chanter**ais**) se prononcent presque pareil.",
    "**Le test** : remplace **je** par **nous**. Si tu dis nous chanter**ons**, c'est le **futur** : écris **-rai**. Si tu dis nous chanter**ions**, c'est le **conditionnel** : écris **-rais**.",
    "Autre indice : après **si** + imparfait, on met le conditionnel. Si j'avais le temps, je **viendrais**. Mais avec **si** + présent, on met le futur : Si j'ai le temps, je **viendrai**."
  ],
  truc: "Je → nous. -rons ? futur, -rai. -rions ? conditionnel, -rais.",
  attention: ["Avec il, la différence s'entend bien : il chantera (futur) / il chanterait (conditionnel)."],
  exemples: ["Demain, je [[partirai]]. (nous partirons)", "Si je pouvais, je [[partirais]]. (nous partirions)", "Je [[voudrais]] un verre d'eau."],
  retenir: "Futur : je …rai (nous …rons). Conditionnel : je …rais (nous …rions).",
  q: [
    { q: "Demain, je vous ___ ma réponse.", o: ["donnerai", "donnerais"], a: 0, e: "Nous vous donnerons demain : futur, -rai." },
    { q: "Si j'étais riche, j'___ une voiture.", o: ["achèterai", "achèterais"], a: 1, e: "Si + imparfait, nous achèterions : conditionnel, -rais." },
    { q: "Je ___ un jus de mangue, s'il vous plaît.", o: ["voudrai", "voudrais"], a: 1, e: "Demande polie : conditionnel, voudrais." },
    { q: "Si j'ai le temps, je ___ te voir.", o: ["viendrai", "viendrais"], a: 0, e: "Si + présent : futur, viendrai." },
    { q: "L'année prochaine, je ___ au collège.", o: ["serai", "serais"], a: 0, e: "Nous serons : futur, serai." }
  ] },

{ id: 'passe-compose', cat: 'conjugaison', titre: 'Le passé composé : être ou avoir ?',
  bref: "Le passé composé = auxiliaire (avoir ou être) au présent + participe passé. La plupart des verbes prennent avoir ; les verbes de mouvement et les verbes en « se » prennent être.",
  explication: [
    "Le **passé composé** raconte une action **terminée**. Il est fait de **deux mots** : un **auxiliaire** conjugué au présent + le **participe passé** du verbe. J'**ai mangé**. Elle **est partie**.",
    "**La plupart des verbes** se conjuguent avec **avoir** : j'ai mangé, tu as fini, il a pris, nous avons vu.",
    "**Certains verbes** prennent **être**. Ce sont surtout des verbes de **mouvement** ou de **changement d'état**. Retiens-les avec cette histoire : « Il est **né**, il est **venu**, il est **arrivé**, il est **entré**, il est **monté**, il est **resté**, il est **tombé**, il est **descendu**, il est **sorti**, il est **parti**, il est **allé**, il est **retourné**, il est **mort**. »",
    "**Tous les verbes en « se »** (pronominaux) prennent aussi **être** : je me **suis** levé, elle s'**est** lavée.",
    "Le participe passé : **-é** pour les verbes en -er (chanté), **-i** pour le 2e groupe (fini), et pour le 3e groupe, différentes fins : pris, mis, dit, fait, venu, vu, ouvert… Pour trouver la lettre muette, mets-le au féminin : pris → pris**e**, fait → fait**e**."
  ],
  truc: "Pour le participe, pense au féminin : une lettre écrite (écrit), une porte ouverte (ouvert), une chose prise (pris).",
  attention: ["Avec être, le participe s'accorde avec le sujet. Avec avoir, il s'accorde seulement avec un COD placé avant. Voir les règles d'accord."],
  exemples: ["J'[[ai]] [[pris]] le car.", "Elle [[est]] [[venue]] à pied.", "Nous [[avons]] [[fini]] nos devoirs.", "Ils se [[sont]] [[levés]] tôt."],
  retenir: "Passé composé = avoir ou être au présent + participe passé.",
  q: [
    { q: "Mes cousins ___ arrivés hier.", o: ["ont", "sont"], a: 1, e: "Arriver est un verbe de mouvement : être, sont arrivés." },
    { q: "Nous ___ mangé du garba.", o: ["avons", "sommes"], a: 0, e: "Manger prend avoir : avons mangé." },
    { q: "Il a ___ la fenêtre.", o: ["ouvri", "ouvert", "ouvré"], a: 1, e: "Une fenêtre ouverte : ouvert." },
    { q: "Elle a ___ une lettre.", o: ["écri", "écrit", "écrie"], a: 1, e: "Une lettre écrite : écrit (avec t)." },
    { q: "Je me ___ couché tard.", o: ["suis", "ai"], a: 0, e: "Verbe pronominal (se coucher) : être." }
  ] },

{ id: 'pqp', cat: 'conjugaison', titre: 'Le plus-que-parfait',
  bref: "Le plus-que-parfait = auxiliaire avoir ou être à l'imparfait + participe passé. Il raconte une action passée qui s'est produite avant une autre.",
  explication: [
    "Le **plus-que-parfait** est un temps composé du passé. Il sert à dire qu'une action s'est passée **avant** une autre action passée : Quand je suis arrivé, le car **était parti** (le car est parti d'abord, je suis arrivé après).",
    "On le forme comme le passé composé, mais avec l'auxiliaire à l'**imparfait** : j'**avais** mangé, tu **avais** fini, elle **était** partie, nous **avions** vu, ils **étaient** venus.",
    "Les mêmes règles d'accord du participe passé s'appliquent : avec **être**, on accorde avec le sujet (elles **étaient** parti**es**) ; avec **avoir**, avec le COD placé avant (les règles **qu'**elle **avait** appris**es**)."
  ],
  truc: "Plus-que-parfait = avait / était + participe passé.",
  attention: ["Dans la dictée « Le jour de l'examen » : les règles qu'elle **avait apprises** (COD « qu' » placé avant)."],
  exemples: ["Il [[avait]] [[plu]] toute la nuit.", "Elle [[était]] déjà [[partie]].", "Les fruits qu'il [[avait]] [[cueillis]] étaient mûrs."],
  retenir: "Plus-que-parfait : avoir ou être à l'imparfait + participe passé.",
  q: [
    { q: "Quand je suis arrivé, le film ___ commencé.", o: ["avait", "était"], a: 0, e: "Commencer prend avoir : avait commencé." },
    { q: "Elle ___ partie avant nous.", o: ["avait", "était"], a: 1, e: "Partir prend être : était partie." },
    { q: "Les mangues qu'il avait cueill___ étaient mûres.", o: ["i", "ies", "is"], a: 1, e: "COD « qu' » = les mangues, placé avant : cueillies." },
    { q: "Nous ___ fini avant midi.", o: ["avions", "étions"], a: 0, e: "Finir prend avoir : avions fini." },
    { q: "Ils étaient ven___ à pied.", o: ["u", "us"], a: 1, e: "Avec être, accord avec ils : venus." }
  ] },

{ id: 'imperatif', cat: 'conjugaison', titre: "L'impératif",
  bref: "L'impératif sert à donner un ordre ou un conseil, sans sujet. Les verbes en -er n'ont pas de s à la 2e personne : mange, chante, va.",
  explication: [
    "L'**impératif** sert à **donner un ordre**, un **conseil** ou une **consigne** : **Ferme** la porte ! **Écoutez** bien. **Partons** !",
    "Il n'a que **trois personnes**, et **pas de sujet** écrit : tu, nous, vous. **Range** ta chambre (tu). **Rangeons** la classe (nous). **Rangez** vos affaires (vous).",
    "**Le piège** : pour les verbes en **-er** (et aller, cueillir, ouvrir, offrir), la 2e personne du singulier n'a **pas de s** : **mange**, **chante**, **va**, **ouvre**, **cueille**. Alors qu'au présent, on écrit tu manges.",
    "Les autres verbes gardent leur s : **finis**, **prends**, **viens**, **fais**, **dis**.",
    "**Petite exception musicale** : devant **en** et **y**, on remet le s pour que ça sonne bien, avec un trait d'union : **manges-en**, **vas-y**, **penses-y**."
  ],
  truc: "Verbe en -er à l'impératif : comme avec « il » au présent (il mange → mange !).",
  attention: ["Être et avoir sont irréguliers : **sois** sage, **soyons**, **soyez** ; **aie** confiance, **ayons**, **ayez**.", "Avec un pronom, on met un trait d'union : **Lève-toi**, **dis-moi**, **donne-le-lui**."],
  exemples: ["[[Écoute]] bien la dictée.", "[[Prends]] ton cahier.", "[[Vas-y]] !", "[[Soyez]] attentifs."],
  retenir: "Impératif : pas de sujet ; verbes en -er sans s (mange), sauf devant en et y (manges-en, vas-y).",
  q: [
    { q: "___ la porte, s'il te plaît.", o: ["Ferme", "Fermes"], a: 0, e: "Verbe en -er à l'impératif : pas de s." },
    { q: "___ tes devoirs avant de jouer.", o: ["Fini", "Finis", "Finit"], a: 1, e: "2e groupe : on garde le s, finis." },
    { q: "___ chercher du pain.", o: ["Va", "Vas"], a: 0, e: "Aller à l'impératif : va (sans s)." },
    { q: "Il reste des mangues, ___-en une.", o: ["mange", "manges"], a: 1, e: "Devant en, on remet le s : manges-en." },
    { q: "___ sages pendant la dictée.", o: ["Soyez", "Soyiez", "Êtes"], a: 0, e: "Être à l'impératif avec vous : soyez." }
  ] },

{ id: 'subjonctif', cat: 'conjugaison', titre: 'Le subjonctif présent',
  bref: "Le subjonctif s'emploie après « il faut que », « je veux que », « pour que »… Terminaisons : -e, -es, -e, -ions, -iez, -ent.",
  explication: [
    "Le **subjonctif** exprime un **souhait**, une **obligation**, un **doute** ou un **sentiment**. Il arrive presque toujours après **que** : **Il faut que** tu **viennes**. **Je veux que** tu **réussisses**. **Pour que** tout le monde **entende**.",
    "Les terminaisons sont les mêmes pour presque tous les verbes : **-e, -es, -e, -ions, -iez, -ent**. Que je chant**e**, que tu chant**es**, qu'il chant**e**, que nous chant**ions**, que vous chant**iez**, qu'ils chant**ent**.",
    "Pour trouver le radical, pars de **ils** au présent : ils finiss**ent** → que je finiss**e** ; ils pren**nent** → que je prenn**e** ; ils viennent → que je vienn**e**.",
    "Des verbes irréguliers à connaître : **être** → que je **sois**, qu'il **soit**, que nous **soyons** ; **avoir** → que j'**aie**, qu'il **ait**, que nous **ayons** ; **faire** → que je **fasse** ; **aller** → que j'**aille** ; **pouvoir** → que je **puisse** ; **savoir** → que je **sache** ; **vouloir** → que je **veuille**."
  ],
  truc: "Après « il faut que », dis la phrase avec « faire » : il faut que je fasse. Si ça sonne juste, tu es au subjonctif.",
  attention: ["Après **après que**, on met l'indicatif (après qu'il **est** parti). Après **avant que**, le subjonctif (avant qu'il **parte**).", "Avec nous et vous, le subjonctif ressemble à l'imparfait : que nous chantions."],
  exemples: ["Il faut que tu [[apprennes]] ta leçon.", "Je veux qu'il [[soit]] à l'heure.", "Parle fort pour qu'on t'[[entende]].", "Il faut que nous [[fassions]] attention."],
  retenir: "Après « que » de volonté ou d'obligation : subjonctif, -e, -es, -e, -ions, -iez, -ent.",
  q: [
    { q: "Il faut que tu ___ ton cahier.", o: ["prends", "prennes", "prenne"], a: 1, e: "Subjonctif après il faut que, avec tu : prennes." },
    { q: "Je veux qu'il ___ sage.", o: ["est", "soit", "sois"], a: 1, e: "Être au subjonctif avec il : soit." },
    { q: "Il faut que nous ___ attention.", o: ["faisons", "fassions", "fassons"], a: 1, e: "Faire au subjonctif avec nous : fassions." },
    { q: "Pourvu qu'elle ___ raison !", o: ["a", "ait", "aie"], a: 1, e: "Avoir au subjonctif avec elle : ait." },
    { q: "Il faut que j'___ au marché.", o: ["aille", "aie", "vais"], a: 0, e: "Aller au subjonctif : que j'aille." }
  ] },
{ id: "etre-avoir", cat: "conjugaison", titre: "Être et avoir à tous les temps",
  bref: "Être et avoir sont les deux verbes les plus importants : ils servent à former tous les temps composés. Il faut les connaître par cœur à tous les temps.",
  explication: [
    "**Être** et **avoir** sont appelés des **auxiliaires**, c'est-à-dire des verbes « aides ». Ils aident les autres verbes à former les **temps composés** : j'**ai** mangé, je **suis** parti, j'**avais** fini, je **serai** arrivé.",
    "Si tu ne connais pas parfaitement être et avoir, tu feras des fautes dans presque toutes les phrases. Apprends-les **une ligne par jour**.",
    "**Présent** : je suis, tu es, il est, nous sommes, vous êtes, ils sont · j'ai, tu as, il a, nous avons, vous avez, ils ont.",
    "**Imparfait** : j'étais, tu étais, il était, nous étions, vous étiez, ils étaient · j'avais, tu avais, il avait, nous avions, vous aviez, ils avaient.",
    "**Passé simple** : je fus, tu fus, il fut, nous fûmes, vous fûtes, ils furent · j'eus, tu eus, il eut, nous eûmes, vous eûtes, ils eurent.",
    "**Futur** : je serai, tu seras, il sera, nous serons, vous serez, ils seront · j'aurai, tu auras, il aura, nous aurons, vous aurez, ils auront.",
    "**Conditionnel présent** : je serais, tu serais, il serait, nous serions, vous seriez, ils seraient · j'aurais, tu aurais, il aurait, nous aurions, vous auriez, ils auraient.",
    "**Subjonctif présent** : que je sois, que tu sois, qu'il soit, que nous soyons, que vous soyez, qu'ils soient · que j'aie, que tu aies, qu'il ait, que nous ayons, que vous ayez, qu'ils aient.",
    "**Impératif** : sois, soyons, soyez · aie, ayons, ayez."
  ],
  truc: "Au passé simple, il y a un accent circonflexe seulement avec nous et vous : nous fûmes, vous fûtes, nous eûmes, vous eûtes.",
  attention: ["Subjonctif : **que nous soyons, que vous soyez** s'écrivent **sans i** après le y (pas « soyions »). De même : que nous **ayons**, que vous **ayez**.", "Que j'**aie** (subjonctif, avec e) n'est pas j'**ai** (présent) : Il faut que j'**aie** du courage."],
  exemples: ["Nous [[sommes]] en classe.", "Hier, ils [[étaient]] malades.", "Il faut que vous [[soyez]] à l'heure.", "Ils [[eurent]] très peur.", "Demain, nous [[aurons]] congé."],
  retenir: "Être et avoir = les auxiliaires. À savoir par cœur à tous les temps : c'est la base de toute la conjugaison.",
  q: [
    { q: "Il faut que tu ___ patient.", o: ["sois", "soit", "es"], a: 0, e: "Subjonctif d'être avec tu : que tu sois." },
    { q: "Nous ___ partis tôt ce matin-là. (passé simple)", o: ["fumes", "fûmes", "fûment"], a: 1, e: "Passé simple d'être, nous : fûmes (accent circonflexe)." },
    { q: "Il faut que vous ___ du courage.", o: ["ayez", "ayiez", "avez"], a: 0, e: "Subjonctif d'avoir, vous : que vous ayez (sans i)." },
    { q: "Si j'avais le temps, je ___ content.", o: ["serai", "serais"], a: 1, e: "Conditionnel présent : je serais." },
    { q: "Ils ___ faim depuis le matin. (imparfait)", o: ["avaient", "avait", "avais"], a: 0, e: "Imparfait d'avoir, ils : avaient." }
  ] },

{ id: "verbes-irreguliers", cat: "conjugaison", titre: "Les verbes irréguliers fréquents : aller, faire, dire, venir, prendre, pouvoir, vouloir, voir",
  bref: "Les verbes du 3e groupe les plus utilisés changent beaucoup. Il faut retenir leurs formes au présent, au passé simple, au futur et au subjonctif.",
  explication: [
    "Certains verbes ne suivent pas de modèle simple : on dit qu'ils sont **irréguliers**. Ce sont souvent les verbes les **plus utilisés**, donc ceux qu'on rencontre **dans toutes les dictées**.",
    "**Aller** : je vais, nous allons, ils **vont** · futur j'**irai** · passé simple il **alla** · subjonctif que j'**aille**, que nous allions.",
    "**Faire** : je fais, vous **faites**, ils **font** · futur je **ferai** · passé simple il **fit** · subjonctif que je **fasse**.",
    "**Dire** : je dis, vous **dites**, ils disent · futur je dirai · passé simple il **dit** · subjonctif que je dise. (Attention : vous dites, pas « vous disez ».)",
    "**Venir** : je viens, nous venons, ils **viennent** · futur je **viendrai** · passé simple il **vint**, ils **vinrent** · subjonctif que je **vienne**. (Même modèle : tenir, devenir, revenir, se souvenir.)",
    "**Prendre** : je prends, il **prend** (avec d), nous prenons, ils **prennent** · futur je prendrai · passé simple il **prit** · subjonctif que je **prenne**. (Même modèle : apprendre, comprendre, surprendre.)",
    "**Pouvoir** : je **peux**, il **peut**, ils **peuvent** · futur je **pourrai** (deux r) · passé simple il **put** · subjonctif que je **puisse**.",
    "**Vouloir** : je **veux**, il **veut**, ils **veulent** · futur je **voudrai** · passé simple il **voulut** · subjonctif que je **veuille**.",
    "**Voir** : je vois, nous voyons, ils voient · futur je **verrai** (deux r) · passé simple il **vit** · subjonctif que je **voie**."
  ],
  truc: "Pouvoir, voir, courir, mourir, envoyer ont **deux r** au futur et au conditionnel : je pourrai, je verrai, je courrai, il mourra, j'enverrai.",
  attention: ["Je **peux**, tu **peux** (avec x), il **peut** (avec t). Même chose pour vouloir : je veux, tu veux, il veut.", "Les verbes en **-dre** gardent le **d** au présent avec il : il prend, il apprend, il répond, il entend. Mais les verbes en **-indre** et **-soudre** le perdent : il **peint**, il **craint**, il **résout**."],
  exemples: ["Vous [[faites]] du bon travail.", "Ils [[viennent]] du village.", "Demain, nous [[irons]] à la plage.", "Il [[prend]] le car de six heures.", "Je [[pourrai]] t'aider samedi."],
  retenir: "Vous faites, vous dites. Ils vont, ils font, ils viennent, ils prennent. Je pourrai, je verrai (deux r).",
  q: [
    { q: "Vous ___ toujours la vérité.", o: ["disez", "dites", "dîtes"], a: 1, e: "Dire, vous : vous dites." },
    { q: "Demain, je ___ te voir.", o: ["pourai", "pourrai", "pourais"], a: 1, e: "Pouvoir au futur : deux r." },
    { q: "Ils ___ au marché chaque samedi.", o: ["allent", "vont", "vonts"], a: 1, e: "Aller, ils : vont." },
    { q: "Il ___ son temps.", o: ["prend", "prent", "prends"], a: 0, e: "Les verbes en -dre gardent le d : il prend." },
    { q: "Il faut que je ___ mes devoirs.", o: ["fais", "fasse", "ferai"], a: 1, e: "Subjonctif de faire : que je fasse." }
  ] },

{ id: "conditionnel", cat: "conjugaison", titre: "Le conditionnel présent et passé",
  bref: "Le conditionnel exprime un souhait, une demande polie, une action soumise à une condition ou un futur dans le passé. Terminaisons : -rais, -rais, -rait, -rions, -riez, -raient.",
  explication: [
    "Le **conditionnel** sert à parler de ce qui **pourrait** arriver, de ce qu'on **souhaite**, ou à demander quelque chose **poliment**.",
    "**Formation du présent** : on prend le **radical du futur** et on ajoute les **terminaisons de l'imparfait** : -ais, -ais, -ait, -ions, -iez, -aient. Donc : je chante**rais**, tu chante**rais**, il chante**rait**, nous chante**rions**, vous chante**riez**, ils chante**raient**.",
    "Le radical est le même qu'au futur : je **fer**ais (faire), j'**ir**ais (aller), je **viendr**ais (venir), je **pourr**ais (pouvoir), je **ser**ais, j'**aur**ais.",
    "**Les emplois** : **1. la condition** : Si j'avais de l'argent, j'**achèterais** un vélo. **2. le souhait** : J'**aimerais** devenir médecin. **3. la politesse** : **Pourriez**-vous m'aider ? **4. le futur dans le passé** : Il disait qu'il **viendrait**. **5. l'information pas sûre** : Le ministre **serait** à Yamoussoukro.",
    "**Le conditionnel passé** = auxiliaire **être** ou **avoir** au conditionnel présent + **participe passé** : j'**aurais aimé**, nous **serions partis**. Il exprime un **regret** ou une condition qui n'a pas été réalisée : Si tu étais venu, tu **aurais vu** le match."
  ],
  truc: "Pour savoir si c'est le futur (-rai) ou le conditionnel (-rais), remplace « je » par « nous » : nous chanterons (futur → -rai) / nous chanterions (conditionnel → -rais).",
  attention: ["Ne mets **jamais** le conditionnel juste après **si** : Si j'**avais** (pas « si j'aurais »), je **serais** content.", "N'oublie pas le **e** muet des verbes en -er : je cri**e**rais, je jou**e**rais, il remerci**e**rait."],
  exemples: ["Si je gagnais, je [[serais]] fier.", "[[Voudrais]]-tu m'aider ?", "Il a promis qu'il [[reviendrait]].", "Si tu avais travaillé, tu [[aurais réussi]]."],
  retenir: "Conditionnel = radical du futur + -ais, -ais, -ait, -ions, -iez, -aient. Jamais après si.",
  q: [
    { q: "Si j'étais riche, j'___ une maison.", o: ["achèterai", "achèterais"], a: 1, e: "Condition avec si + imparfait → conditionnel : achèterais." },
    { q: "Nous ___ partir plus tôt. (souhait)", o: ["voudrions", "voudrons"], a: 0, e: "Souhait poli : conditionnel, voudrions." },
    { q: "Si tu ___ plus tôt, tu aurais vu le début.", o: ["serais arrivé", "étais arrivé"], a: 1, e: "Jamais de conditionnel après si : étais arrivé." },
    { q: "Il pensait qu'elle ___ à l'heure.", o: ["arrivera", "arriverait"], a: 1, e: "Futur dans le passé : conditionnel." },
    { q: "Je ___ volontiers ce plat. (essayer)", o: ["essaierais", "essairais"], a: 0, e: "On garde le e : j'essaierais." }
  ] },

{ id: "temps-composes", cat: "conjugaison", titre: "Les temps composés : futur antérieur, passé antérieur et les autres",
  bref: "Un temps composé = auxiliaire être ou avoir conjugué + participe passé. Chaque temps simple a son temps composé.",
  explication: [
    "Un **temps composé** est formé de **deux mots** : l'**auxiliaire** (être ou avoir) conjugué, et le **participe passé** du verbe. Il exprime une action **terminée avant** une autre.",
    "Chaque temps simple a son « jumeau » composé. Il suffit de conjuguer l'auxiliaire au temps simple :",
    "**Présent** → **passé composé** : j'ai fini, je suis parti.",
    "**Imparfait** → **plus-que-parfait** : j'avais fini, j'étais parti.",
    "**Passé simple** → **passé antérieur** : j'**eus** fini, je **fus** parti. On le trouve dans les récits, souvent après **quand, lorsque, dès que, après que** : Dès qu'il **eut fini** son repas, il sortit.",
    "**Futur** → **futur antérieur** : j'**aurai** fini, je **serai** parti. Il exprime une action qui sera terminée avant une autre action future : Quand tu **auras fini**, tu pourras jouer.",
    "**Conditionnel présent** → **conditionnel passé** : j'aurais fini, je serais parti.",
    "**Subjonctif présent** → **subjonctif passé** : que j'aie fini, que je sois parti.",
    "Les règles d'**accord du participe passé** s'appliquent à tous ces temps : avec être, accord avec le sujet ; avec avoir, accord avec le COD placé avant."
  ],
  truc: "Pour nommer un temps composé, cache le participe passé et nomme le temps de l'auxiliaire : « eut fini » → eut = passé simple → passé antérieur.",
  attention: ["Futur antérieur (j'**aurai** fini, sans s) et conditionnel passé (j'**aurais** fini, avec s) se ressemblent : remplace par nous (nous aurons / nous aurions).", "Au passé antérieur, il n'y a **pas d'accent** à la 3e personne : il **eut**, il **fut** (l'accent, c'est pour le subjonctif : qu'il eût, qu'il fût)."],
  exemples: ["Quand tu [[auras terminé]], appelle-moi. (futur antérieur)", "Dès qu'il [[eut fini]], il partit. (passé antérieur)", "Elles [[seront arrivées]] avant la nuit.", "Lorsque le soleil [[fut couché]], les pêcheurs rentrèrent."],
  retenir: "Temps composé = auxiliaire au temps simple + participe passé. eut fini = passé antérieur ; aura fini = futur antérieur.",
  q: [
    { q: "« Il eut mangé » est au ___.", o: ["passé composé", "passé antérieur", "plus-que-parfait"], a: 1, e: "Eut = passé simple → passé antérieur." },
    { q: "« Nous aurons fini » est au ___.", o: ["futur antérieur", "conditionnel passé"], a: 0, e: "Aurons = futur → futur antérieur." },
    { q: "Quand tu ___ tes devoirs, tu pourras sortir.", o: ["auras fini", "aurais fini"], a: 0, e: "Action finie avant une autre au futur : futur antérieur." },
    { q: "Dès qu'elles ___ arrivées, la fête commença.", o: ["furent", "fûrent", "fut"], a: 0, e: "Passé antérieur avec être : elles furent arrivées." },
    { q: "« J'avais compris » est au ___.", o: ["plus-que-parfait", "passé antérieur"], a: 0, e: "Avais = imparfait → plus-que-parfait." }
  ] },

{ id: "valeurs-temps", cat: "conjugaison", titre: "Les valeurs des temps dans un récit",
  bref: "Dans un récit au passé, l'imparfait décrit le décor et les habitudes, le passé simple raconte les actions principales. Le présent peut aussi dire une vérité générale.",
  explication: [
    "À l'examen, on te demande souvent : « Donne la **valeur** du temps employé ». La valeur, c'est **à quoi sert** le temps dans la phrase.",
    "**L'imparfait** sert à : **1. décrire** (le décor, les personnages) : Le ciel **était** gris, la lagune **dormait**. **2. dire une habitude** : Chaque matin, il **allait** au champ. **3. une action en train de se passer** (action d'arrière-plan) : Il **dormait** quand le téléphone sonna.",
    "**Le passé simple** sert à raconter les **actions principales**, **courtes** et **terminées**, qui font **avancer l'histoire** : Soudain, il **se leva**, **ouvrit** la porte et **sortit**.",
    "Ensemble : l'imparfait = **le décor** (arrière-plan) ; le passé simple = **l'action** (premier plan). Il **pleuvait** (décor) quand l'orage **éclata** (action).",
    "**Le présent** a plusieurs valeurs : **1. présent d'énonciation** : ce qui se passe au moment où l'on parle (Je **lis** en ce moment). **2. vérité générale** : ce qui est toujours vrai (La Terre **tourne** autour du Soleil. Qui **vole** un œuf **vole** un bœuf). **3. présent d'habitude** : Je **me lève** à six heures. **4. présent de narration** : on raconte au présent une histoire passée pour la rendre vivante.",
    "**Le futur** exprime une action à venir, mais aussi un **ordre** atténué : Tu **feras** tes devoirs avant de sortir."
  ],
  truc: "Pose-toi la question : est-ce que l'histoire avance ? Oui → passé simple. Non, on décrit ou c'est une habitude → imparfait.",
  attention: ["Les mots « soudain », « tout à coup », « un jour », « alors » annoncent souvent un **passé simple**.", "Les mots « chaque jour », « tous les matins », « d'habitude », « souvent » annoncent souvent un **imparfait** dans un récit au passé."],
  exemples: ["La nuit [[tombait]] doucement. (description)", "Tous les dimanches, nous [[allions]] à l'église. (habitude)", "Tout à coup, un cri [[retentit]]. (action principale)", "L'eau [[bout]] à cent degrés. (vérité générale)"],
  retenir: "Imparfait : décor, description, habitude. Passé simple : action brève qui fait avancer l'histoire. Présent : maintenant, vérité générale, habitude.",
  q: [
    { q: "« Le soleil brillait sur le village. » Valeur de l'imparfait : ___.", o: ["description", "action principale"], a: 0, e: "On décrit le décor : description." },
    { q: "« Soudain, la pirogue chavira. » Le passé simple exprime ___.", o: ["une habitude", "une action principale et brève"], a: 1, e: "Action courte qui fait avancer l'histoire." },
    { q: "« Le travail paie toujours. » Valeur du présent : ___.", o: ["vérité générale", "présent d'énonciation"], a: 0, e: "C'est toujours vrai : vérité générale." },
    { q: "Chaque soir, grand-père nous ___ des contes.", o: ["raconta", "racontait"], a: 1, e: "Habitude dans le passé : imparfait." },
    { q: "Il lisait quand on ___ à la porte.", o: ["frappait", "frappa"], a: 1, e: "Action brève qui interrompt : passé simple." }
  ] },

{ id: "subj-ou-ind", cat: "conjugaison", titre: "Subjonctif ou indicatif ?",
  bref: "Après un verbe de volonté, de sentiment, de doute, ou après bien que, pour que, avant que, il faut le subjonctif. Après après que, parce que, je pense que, l'indicatif.",
  explication: [
    "L'**indicatif** (présent, passé, futur…) présente une action comme **réelle**, **certaine**. Le **subjonctif** présente une action comme **souhaitée**, **possible**, **pas encore réalisée** ou **jugée**.",
    "**On met le subjonctif** après :",
    "• les verbes de **volonté**, d'**ordre**, de **souhait** : vouloir que, souhaiter que, exiger que, il faut que → Je veux que tu **viennes**.",
    "• les verbes de **sentiment** : être content que, avoir peur que, regretter que → Je suis heureux que tu **sois** là.",
    "• le **doute** : douter que, ne pas penser que → Je doute qu'il **puisse** venir.",
    "• les conjonctions : **pour que, afin que, avant que, bien que, quoique, sans que, jusqu'à ce que, à condition que** → Il travaille pour que ses enfants **aillent** à l'école.",
    "**On met l'indicatif** après : **je pense que, je crois que, je sais que, je suis sûr que, il est certain que**, et après **parce que, puisque, pendant que, quand, lorsque, dès que, après que**.",
    "Le piège le plus fréquent : **après que** est suivi de l'**indicatif** (l'action est déjà faite) : Après qu'il **est parti**, nous avons mangé. Mais **avant que** est suivi du **subjonctif** : Avant qu'il **parte**, nous mangerons."
  ],
  truc: "Pour savoir si un verbe est au subjonctif, remplace-le par « faire » ou « venir » : que je fasse / que je vienne → subjonctif ; que je fais / que je viens → indicatif.",
  attention: ["Beaucoup de verbes en -er ont la même forme au présent de l'indicatif et du subjonctif (que je chante). Vérifie avec nous : que nous chant**ions** (subjonctif) / nous chant**ons** (indicatif).", "Je pense qu'il **viendra** (indicatif) / Je ne pense pas qu'il **vienne** (subjonctif : doute)."],
  exemples: ["Il faut que tu [[fasses]] attention.", "Bien qu'il [[soit]] fatigué, il continue.", "Je crois qu'il [[a]] raison.", "Après qu'elle [[a fini]], elle est sortie."],
  retenir: "Volonté, sentiment, doute, pour que, avant que, bien que → subjonctif. Je pense que, parce que, après que → indicatif.",
  q: [
    { q: "Je veux que tu ___ la vérité.", o: ["dis", "dises"], a: 1, e: "Volonté → subjonctif : que tu dises." },
    { q: "Je sais que tu ___ raison.", o: ["as", "aies"], a: 0, e: "Certitude → indicatif : tu as." },
    { q: "Rentre avant qu'il ___ nuit.", o: ["fait", "fasse"], a: 1, e: "Avant que + subjonctif : fasse." },
    { q: "Après qu'il ___ parti, la maison était calme.", o: ["est", "soit"], a: 0, e: "Après que + indicatif." },
    { q: "Bien qu'elle ___ malade, elle est venue.", o: ["est", "soit"], a: 1, e: "Bien que + subjonctif : soit." }
  ] },

{ id: "participe-present", cat: "conjugaison", titre: "Participe présent, gérondif et adjectif verbal (-ant)",
  bref: "Le participe présent (-ant) est invariable. L'adjectif verbal s'accorde comme un adjectif. Certains changent d'orthographe : fatiguant / fatigant, convainquant / convaincant.",
  explication: [
    "Le **participe présent** se forme avec le radical de « nous » au présent + **-ant** : nous chant-ons → **chantant** ; nous finiss-ons → **finissant**. Il est **invariable** : il ne prend ni e ni s. Les élèves, **sortant** de classe, couraient.",
    "Le **gérondif**, c'est **en + participe présent** : Il chante **en marchant**. Il indique une action faite en même temps qu'une autre.",
    "L'**adjectif verbal** a la même forme, mais c'est un **adjectif** : il décrit le nom et il **s'accorde** : des enfants **obéissants**, une histoire **amusante**.",
    "**Comment les distinguer ?** Le participe présent est souvent suivi d'un **complément** ou d'un **adverbe**, et on peut le remplacer par « qui + verbe » : des enfants **obéissant à leurs parents** (= qui obéissent). L'adjectif verbal peut être remplacé par un autre adjectif et on peut mettre **très** devant : des enfants **(très) obéissants**.",
    "**Le piège** : certains adjectifs verbaux s'écrivent **autrement** que le participe présent. Participe : fatigu**ant**, convainqu**ant**, provoqu**ant**, néglige**ant**, précéd**ant**, différ**ant**. Adjectif : fatig**ant**, convainc**ant**, provoc**ant**, néglig**ent**, précéd**ent**, différ**ent**.",
    "Exemples : En **fatiguant** ses joueurs, l'entraîneur… (participe) / Une journée **fatigante** (adjectif). Les avis **différant** des nôtres (participe) / des avis **différents** (adjectif)."
  ],
  truc: "Mets le mot au féminin. Si ça marche (une marche fatigante), c'est un adjectif : il s'accorde. Si ça ne marche pas, c'est un participe : invariable.",
  attention: ["Les noms et adjectifs en **-ent** sont nombreux : excellent, négligent, différent, équivalent, précédent, influent, adolescent.", "Le gérondif « en + -ant » doit avoir le même sujet que le verbe principal : « En sortant de l'école, j'ai vu Koffi » (c'est moi qui sors)."],
  exemples: ["Des filles [[souriantes]]. (adjectif)", "Des filles [[souriant]] à leur mère. (participe présent)", "Un travail [[fatigant]]. / En [[fatiguant]] son frère…", "Il révise [[en écoutant]] de la musique. (gérondif)"],
  retenir: "Participe présent : invariable (-ant). Adjectif verbal : s'accorde, et parfois -ent ou -cant / -gant.",
  q: [
    { q: "Ces exercices sont ___.", o: ["fatiguants", "fatigants"], a: 1, e: "C'est un adjectif : fatigant(s), sans u." },
    { q: "Les élèves, ___ la cloche, rangèrent leurs affaires.", o: ["entendant", "entendants"], a: 0, e: "Participe présent suivi d'un complément : invariable." },
    { q: "Elle a des arguments ___.", o: ["convainquants", "convaincants"], a: 1, e: "Adjectif verbal : convaincants." },
    { q: "Ce sont des élèves ___.", o: ["négligeants", "négligents"], a: 1, e: "L'adjectif s'écrit avec -ent : négligents." },
    { q: "Il est tombé ___ du car.", o: ["en descendant", "en descendent"], a: 0, e: "Gérondif : en + participe présent en -ant." }
  ] },

{ id: "pronominaux-conj", cat: "conjugaison", titre: "Les verbes pronominaux : se laver, s'en aller, se souvenir",
  bref: "Un verbe pronominal se conjugue avec un pronom de la même personne que le sujet (je me, tu te, il se, nous nous, vous vous, ils se) et toujours avec être aux temps composés.",
  explication: [
    "Un **verbe pronominal** est un verbe qui s'emploie avec un **pronom réfléchi** : se laver, se lever, se souvenir, s'en aller, se promener.",
    "Le pronom change avec le sujet : je **me** lave, tu **te** laves, il **se** lave, nous **nous** lavons, vous **vous** lavez, ils **se** lavent.",
    "Aux **temps composés**, il se conjugue **toujours avec être** : je **me suis** lavé, elle **s'est** levée, nous **nous sommes** promenés.",
    "À l'**impératif** affirmatif, le pronom passe **après** le verbe avec un trait d'union, et **te** devient **toi** : Lève-**toi** ! Levons-**nous** ! Levez-**vous** ! À la forme négative, il reste devant : Ne **te** lève pas.",
    "**S'en aller** : je m'en vais, tu t'en vas, il s'en va, nous nous en allons, ils s'en vont. Au passé composé : je m'en **suis** allé (et non « je me suis en allé »). À l'impératif : **Va-t'en** ! Allons-**nous-en** ! Allez-**vous-en** !",
    "Quand le sujet est **je**, **tu**, **nous**, **vous**, ne mets pas « se » : « nous **se** lavons » est faux, on écrit « nous **nous** lavons »."
  ],
  truc: "Vérifie que le pronom et le sujet sont de la même personne : je/me, tu/te, il/se, nous/nous, vous/vous, ils/se.",
  attention: ["**Va-t'en** s'écrit avec une **apostrophe** (t' = toi), pas avec un trait d'union.", "Pour l'accord du participe des verbes pronominaux, revois la leçon « Le participe passé des verbes pronominaux »."],
  exemples: ["Nous [[nous]] levons à six heures.", "Elles [[se sont]] reposées.", "[[Dépêche-toi]] !", "[[Va-t'en]] !", "Ils [[s'en sont]] allés."],
  retenir: "je me, tu te, il se, nous nous, vous vous, ils se. Temps composés : toujours être. Impératif : lève-toi, va-t'en.",
  q: [
    { q: "Nous ___ promenons au bord de la lagune.", o: ["se", "nous"], a: 1, e: "Avec nous, le pronom est nous." },
    { q: "Ils se ___ couchés tard.", o: ["sont", "ont"], a: 0, e: "Verbe pronominal : auxiliaire être." },
    { q: "___ ! (s'en aller, tu)", o: ["Va-t-en", "Va-t'en", "Vas-t'en"], a: 1, e: "Va-t'en : apostrophe car t' remplace toi." },
    { q: "Ne ___ lève pas trop tard.", o: ["te", "toi"], a: 0, e: "À l'impératif négatif, le pronom reste devant : ne te lève pas." },
    { q: "Ils s'en ___ hier.", o: ["sont allés", "sont en allés"], a: 0, e: "On écrit : ils s'en sont allés." }
  ] }

);
