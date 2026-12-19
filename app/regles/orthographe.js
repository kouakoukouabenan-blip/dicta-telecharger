// Règles d'orthographe : les sons, les lettres, le pluriel et le féminin.
// Mise en forme : **gras** ; [[mot]] = surligné en jaune.
// Exercices : q (phrase avec ___), o (choix), a (index de la bonne réponse), e (explication).
(window.REGLES = window.REGLES || []).push(

{ id: 's-ss', cat: 'orthographe', titre: 's ou ss',
  bref: "Entre deux voyelles, un seul s chante [z] comme une abeille. Pour entendre [s] comme un serpent, il faut écrire ss.",
  explication: [
    "La lettre **s** ne fait pas toujours le même bruit. Au début d'un mot, elle fait [s], comme dans **soleil** ou **sac**. Ça, c'est facile.",
    "Mais quand la lettre s est **toute seule entre deux voyelles** (a, e, i, o, u, y), elle change de bruit : elle fait [z], comme le bourdonnement d'une abeille. Écoute : une **rose**, une **maison**, un **oiseau**. On entend [z] alors qu'on écrit un seul s.",
    "Alors comment faire pour entendre [s] entre deux voyelles ? On **double le s** : on écrit **ss**. Écoute : un **poisson**, une **tasse**, la **classe**. Là, on entend bien [s].",
    "Retiens donc : entre deux voyelles, **un s = [z]**, **deux s = [s]**. Si tu te trompes, tu changes le mot ! Le **poison** (qui rend malade) n'est pas le **poisson** (qui nage). Le **désert** (plein de sable) n'est pas le **dessert** (qu'on mange à la fin du repas)."
  ],
  truc: "Lis le mot à voix haute en faisant bien sonner la lettre. Si tu entends l'abeille [zzz], un seul s. Si tu entends le serpent [sss] entre deux voyelles, deux s.",
  attention: [
    "Après une consonne, un seul s suffit pour faire [s] : **penser**, **valse**, **course**. On ne double pas.",
    "Le son [s] entre deux voyelles peut aussi s'écrire avec **c** ou **ç** : **glace**, **leçon**. Il faut alors connaître le mot."
  ],
  exemples: ["Une [[rose]] rouge (un s, on entend [z]).", "Un gros [[poisson]] (deux s, on entend [s]).", "Le [[désert]] est chaud, mais le [[dessert]] est sucré.", "Il est [[assis]] sur la [[chaise]]."],
  retenir: "Entre deux voyelles : s = [z], ss = [s].",
  q: [
    { q: "Ma grand-mère prépare du ___ avec le riz.", o: ["poison", "poisson"], a: 1, e: "On entend [s] entre deux voyelles : deux s, poisson." },
    { q: "Nous habitons une grande mai___on.", o: ["s", "ss"], a: 0, e: "On entend [z] : un seul s, maison." },
    { q: "Après le repas, on mange le ___.", o: ["désert", "dessert"], a: 1, e: "Le gâteau qu'on mange à la fin se dit [desɛr] avec [s] : dessert." },
    { q: "Le maître range sa ta___e de café.", o: ["s", "ss"], a: 1, e: "On entend [s] entre a et e : tasse." },
    { q: "Elle pen___e à ses vacances.", o: ["s", "ss"], a: 0, e: "Après la consonne n, un seul s fait déjà [s] : pense." }
  ] },

{ id: 'c-cedille', cat: 'orthographe', titre: 'c ou ç (la cédille)',
  bref: "Devant a, o, u, la lettre c fait [k]. Pour faire [s] devant a, o, u, on ajoute une petite queue : la cédille, ç.",
  explication: [
    "La lettre **c** a deux bruits. Devant **e, i, y**, elle fait [s] : **ceci**, **merci**, **cygne**. Devant **a, o, u**, elle fait [k] : **carte**, **col**, **cube**.",
    "Mais parfois, on veut entendre [s] juste devant **a, o ou u**. Par exemple, dans le mot garçon. Si on écrit « garcon », on lirait [garkon] ! Pour éviter ça, on met une **cédille** sous le c : **ç**. La cédille, c'est comme une petite queue qui dit au c : « Ici, tu fais [s] ».",
    "On écrit donc : un **garçon**, une **leçon**, j'ai **reçu**, nous **commençons**, il **lançait**.",
    "On ne met **jamais** de cédille devant e, i ou y, parce que le c fait déjà [s] tout seul. On écrit **ceci**, **commencer**, **merci**, sans cédille."
  ],
  truc: "Regarde la lettre qui suit le c. Si c'est a, o ou u et que tu entends [s], mets la cédille. Si c'est e, i ou y, jamais de cédille.",
  attention: [
    "Avec les verbes en -cer, la cédille apparaît selon la lettre qui suit : je **commence** (e), mais nous **commençons** (o) et il **commençait** (a).",
    "On ne met pas de cédille sous un C majuscule par paresse : on écrit **Ça va** avec la cédille, même en majuscule."
  ],
  exemples: ["Le [[garçon]] apprend sa [[leçon]].", "J'ai [[reçu]] une lettre.", "Nous [[avançons]] vers l'école, mais j'[[avance]] seul.", "[[Merci]] pour [[ceci]] (pas de cédille devant e et i)."],
  retenir: "ç seulement devant a, o, u, pour faire [s].",
  q: [
    { q: "Le gar___on court vite.", o: ["c", "ç"], a: 1, e: "Devant o, pour entendre [s], il faut la cédille : garçon." },
    { q: "Nous commen___ons la dictée.", o: ["c", "ç"], a: 1, e: "Devant o, il faut ç : commençons." },
    { q: "Il commen___e à pleuvoir.", o: ["c", "ç"], a: 0, e: "Devant e, le c fait déjà [s] : pas de cédille." },
    { q: "J'ai re___u un cadeau.", o: ["c", "ç"], a: 1, e: "Devant u, pour entendre [s], il faut ç : reçu." },
    { q: "Mer___i beaucoup !", o: ["c", "ç"], a: 0, e: "Devant i, jamais de cédille : merci." }
  ] },

{ id: 'g-ge-gu', cat: 'orthographe', titre: 'g, ge ou gu',
  bref: "Le g est dur [g] devant a, o, u et doux [ʒ] devant e, i, y. On ajoute un e pour l'adoucir, ou un u pour le durcir.",
  explication: [
    "La lettre **g** a deux bruits, un peu comme le c. Devant **a, o, u**, elle fait un bruit dur : [g], comme dans **gare**, **gomme**, **figure**.",
    "Devant **e, i, y**, elle fait un bruit doux : [ʒ], comme le j de **jour** : **genou**, **girafe**, **gymnase**.",
    "Problème n°1 : je veux le bruit doux [ʒ] devant a ou o. Je glisse un **e** entre les deux : **ge**. Exemple : un **pigeon**, une **orangeade**, nous **mangeons**, il **nageait**. Le e ne se prononce pas : il sert juste à adoucir le g.",
    "Problème n°2 : je veux le bruit dur [g] devant e ou i. Je glisse un **u** : **gu**. Exemple : une **guitare**, la **guerre**, une **bague**, la **langue**. Le u ne se prononce pas : il sert juste à durcir le g."
  ],
  truc: "Dis le mot à voix haute. Bruit doux [ʒ] devant a ou o : écris ge. Bruit dur [g] devant e ou i : écris gu.",
  attention: [
    "Avec les verbes en -ger, n'oublie pas le e devant a et o : nous **mangeons**, je **nageais**, il **rangea**.",
    "Dans **aiguille** ou **linguistique**, on prononce le u. Ce sont des mots à apprendre par cœur."
  ],
  exemples: ["Un [[pigeon]] gris (ge devant o).", "Elle joue de la [[guitare]] (gu devant i).", "Nous [[mangeons]] du foutou.", "Il porte une [[bague]] en or."],
  retenir: "ge = [ʒ] devant a et o ; gu = [g] devant e et i.",
  q: [
    { q: "Nous man___ons de l'attiéké.", o: ["g", "ge"], a: 1, e: "Bruit doux [ʒ] devant o : il faut ge, mangeons." },
    { q: "Le soldat part à la ___erre.", o: ["g", "gu"], a: 1, e: "Bruit dur [g] devant e : il faut gu, guerre." },
    { q: "Un pi___on se pose sur le toit.", o: ["g", "ge"], a: 1, e: "Bruit doux [ʒ] devant o : pigeon." },
    { q: "Il joue de la ___itare.", o: ["g", "gu"], a: 1, e: "Bruit dur [g] devant i : guitare." },
    { q: "La ___irafe a un long cou.", o: ["g", "gu"], a: 0, e: "Devant i, le g est déjà doux [ʒ] : girafe." }
  ] },

{ id: 'm-mbp', cat: 'orthographe', titre: 'm devant m, b, p',
  bref: "Devant les lettres m, b et p, on écrit m à la place de n.",
  explication: [
    "Les sons [ɑ̃] (an, en), [ɔ̃] (on), [ɛ̃] (in, ain, ein) s'écrivent d'habitude avec un **n** : **maman**, **monde**, **lapin**.",
    "Mais il existe une règle très simple : devant les lettres **m**, **b** et **p**, le n se transforme en **m**. On écrit donc **am, em, om, im** au lieu de an, en, on, in.",
    "Exemples : une **ombre** (devant b), une **lampe** (devant p), le **temps** (devant p), **emmener** (devant m), **impossible** (devant p), une **chambre** (devant b).",
    "Pourquoi ? Parce que pour dire m, b et p, on ferme les lèvres. Le m aussi se dit lèvres fermées. Les lettres sont copines : elles vont bien ensemble."
  ],
  truc: "Pense au mot « MBP » : devant M, B, P, je mets M.",
  attention: [
    "Il y a trois exceptions à connaître : un **bonbon**, une **bonbonnière** et l'**embonpoint**. On y écrit n devant b et p.",
    "Devant les autres lettres, on garde n : **enfant**, **ronde**, **lundi**."
  ],
  exemples: ["Il fait [[sombre]] dans la [[chambre]].", "La [[lampe]] est [[importante]].", "J'ai le [[temps]] d'[[emmener]] mon frère.", "Exception : un [[bonbon]]."],
  retenir: "Devant m, b, p : on écrit m (sauf bonbon, bonbonnière, embonpoint).",
  q: [
    { q: "Il fait très so___bre ce soir.", o: ["n", "m"], a: 1, e: "Devant b, on écrit m : sombre." },
    { q: "Allume la la___pe.", o: ["n", "m"], a: 1, e: "Devant p, on écrit m : lampe." },
    { q: "Ma maman m'a acheté un bo___bon.", o: ["n", "m"], a: 0, e: "Bonbon est une exception : n devant b." },
    { q: "Les e___fants jouent dans la cour.", o: ["n", "m"], a: 0, e: "Devant f, on garde n : enfants." },
    { q: "C'est i___possible !", o: ["n", "m"], a: 1, e: "Devant p, on écrit m : impossible." }
  ] },

{ id: 'accents', cat: 'orthographe', titre: 'Les accents : é, è, ê',
  bref: "L'accent change le son du e. é se dit [e], è et ê se disent [ɛ]. Mais on ne met pas d'accent sur un e suivi de deux consonnes.",
  explication: [
    "Un **e sans accent** se dit souvent [ə], comme dans **le**, **petit**, **cheval**. Parfois on ne l'entend presque pas.",
    "L'**accent aigu** (é) monte vers la droite. Il fait le son [e], bouche souriante : **été**, **école**, **bébé**, **café**.",
    "L'**accent grave** (è) descend vers la droite. Il fait le son [ɛ], bouche plus ouverte : **père**, **mère**, **élève**, **lumière**. On le trouve souvent quand la syllabe suivante finit par un e muet : **pè-re**, **é-lè-ve**.",
    "L'**accent circonflexe** (ê), c'est un petit chapeau. Il fait aussi [ɛ] : **fête**, **tête**, **forêt**. Souvent, ce chapeau remplace un ancien s qui a disparu. On retrouve ce s dans un mot de la même famille : forêt → **forestier**, fête → **festival**, hôpital → **hospitalier**.",
    "Règle très importante : **pas d'accent** sur un e qui est suivi de **deux consonnes** ou d'un **x**. Le e fait déjà [ɛ] tout seul : **terre**, **belle**, **verte**, **exemple**, **mer**."
  ],
  truc: "Coupe le mot en syllabes. Si le e termine sa syllabe, il prend un accent (é-cole, é-lè-ve). Si une consonne le suit dans la même syllabe (ter-re, mer), pas d'accent.",
  attention: [
    "Les petits mots **à**, **là**, **où**, **déjà** prennent un accent grave pour ne pas être confondus avec a, la, ou.",
    "On écrit **les**, **mes**, **des**, **nez**, **chez** sans accent, même si on entend [e]."
  ],
  exemples: ["Mon [[père]] et ma [[mère]] sont à la [[fête]].", "L'[[été]], l'[[école]] est fermée.", "La [[terre]] est [[belle]] (pas d'accent devant deux consonnes).", "La [[forêt]] (on pense à « forestier »)."],
  retenir: "é = [e] ; è et ê = [ɛ] ; pas d'accent devant deux consonnes ou x.",
  q: [
    { q: "Mon p___re est enseignant.", o: ["e", "é", "è"], a: 2, e: "On entend [ɛ] et la syllabe suivante a un e muet : père." },
    { q: "La t___rre tourne autour du soleil.", o: ["e", "é", "è"], a: 0, e: "Le e est suivi de deux consonnes (rr) : pas d'accent." },
    { q: "Nous allons à l'___cole.", o: ["e", "é", "è"], a: 1, e: "On entend [e] et le e termine la syllabe : école." },
    { q: "Les animaux vivent dans la for___t.", o: ["è", "ê", "é"], a: 1, e: "On pense à « forestier » : le s disparu devient un accent circonflexe, forêt." },
    { q: "Voici un ___xemple.", o: ["e", "é", "è"], a: 0, e: "Devant x, jamais d'accent : exemple." }
  ] },

{ id: 'muettes', cat: 'orthographe', titre: 'Les lettres muettes en fin de mot',
  bref: "Beaucoup de mots finissent par une lettre qu'on n'entend pas. Pour la trouver, cherche un mot de la même famille.",
  explication: [
    "En français, beaucoup de mots se terminent par une **lettre muette** : une lettre qu'on écrit mais qu'on n'entend pas. Par exemple : **grand**, **chat**, **tapis**, **long**, **bord**.",
    "Comment savoir quelle lettre écrire ? Il existe un super truc : on cherche un **mot de la même famille**, ou on met le mot **au féminin**. Alors la lettre cachée se réveille et on l'entend !",
    "Exemples : grand → grande, grandir : on entend **d**, donc on écrit **grand**. Un chat → une chatte : on entend **t**, donc **chat**. Un tapis → tapisser : on entend **s**, donc **tapis**. Le lait → le laitier : on entend **t**, donc **lait**.",
    "Encore : long → longue (g), le bord → border (d), le galop → galoper (p), le sport → sportif (t), le bras → brassard (s), le sirop → siroter (p)."
  ],
  truc: "Fais « réveiller » la lettre : mets le mot au féminin (petit → petite) ou cherche un mot de sa famille (dent → dentiste).",
  attention: [
    "Quelques mots trompent : l'**abri** n'a pas de t, même si on dit abriter. Le **tabac** finit par c, même si on dit tabatière. Il faut les apprendre par cœur.",
    "Certains mots n'ont pas de famille utile : **beaucoup**, **toujours**, **longtemps**. Apprends-les par cœur."
  ],
  exemples: ["Un [[grand]] arbre (grande).", "Un [[tapis]] (tapisser).", "Le [[lait]] (laitier).", "Un [[sport]] (sportif)."],
  retenir: "Pour trouver la lettre muette : féminin ou mot de la même famille.",
  q: [
    { q: "Mon frère est très gran___.", o: ["d", "t", "s"], a: 0, e: "Au féminin on dit grande : on écrit grand." },
    { q: "Le chocolat au lai___ est bon.", o: ["s", "t", "d"], a: 1, e: "On dit laitier, laitage : on écrit lait." },
    { q: "Assieds-toi sur le tapi___.", o: ["s", "t", "d"], a: 0, e: "On dit tapisser : on écrit tapis." },
    { q: "Le football est un spor___ d'équipe.", o: ["t", "d", "s"], a: 0, e: "On dit sportif : on écrit sport." },
    { q: "Le cheval part au galo___.", o: ["t", "p", "s"], a: 1, e: "On dit galoper : on écrit galop." }
  ] },

{ id: 'noms-ee', cat: 'orthographe', titre: 'Les noms féminins en -é ou -ée',
  bref: "Les noms féminins qui finissent par le son [e] s'écrivent -ée, sauf ceux en -té et -tié qui s'écrivent -é.",
  explication: [
    "Écoute ces noms féminins : une **allée**, une **année**, une **poupée**, une **idée**, une **arrivée**. Ils finissent tous par le son [e], et ils s'écrivent tous avec **-ée**. C'est la règle générale.",
    "Mais il y a un groupe spécial : les noms féminins qui finissent par **-té** ou **-tié**. Eux s'écrivent **sans e** à la fin : la **beauté**, la **liberté**, la **santé**, la **société**, l'**amitié**, la **moitié**, la **pitié**.",
    "Donc, pour un nom féminin en [e] : si tu entends [te] ou [tje] à la fin, écris **-té** ou **-tié**. Sinon, écris **-ée**.",
    "Il y a quelques exceptions en -tée qu'il faut connaître. La plus importante pour toi : la **dictée** ! Et aussi : la **montée**, la **portée**, la **jetée**, la **pâtée**, la **butée**, et les noms de contenu comme une **assiettée**, une **pelletée**."
  ],
  truc: "Féminin en [e] : -ée. Mais -té et -tié : sans e (beauté, amitié). Exception à connaître par cœur : la dictée.",
  attention: [
    "Cette règle concerne les **noms féminins**. Les noms masculins en [e] s'écrivent autrement : le **café**, le **lycée**, le **musée**, le **pied**, le **nez**.",
    "Ne confonds pas avec le participe passé (elle est arrivée), qui suit les règles d'accord."
  ],
  exemples: ["Une [[année]], une [[idée]], une [[poupée]].", "La [[liberté]], la [[santé]], l'[[amitié]].", "Exception : la [[dictée]], la [[montée]]."],
  retenir: "Nom féminin en [e] : -ée, sauf -té et -tié (sauf dictée, montée, portée, jetée, pâtée).",
  q: [
    { q: "Bonne ann___ à tous !", o: ["é", "ée"], a: 1, e: "Nom féminin en [e], pas en -té : année." },
    { q: "La liber___ est précieuse.", o: ["té", "tée"], a: 0, e: "Nom féminin en -té : pas de e, liberté." },
    { q: "Nous faisons une dict___ chaque matin.", o: ["é", "ée"], a: 1, e: "Dictée est une exception à connaître : -tée." },
    { q: "Il a mangé la moi___ du gâteau.", o: ["tié", "tiée"], a: 0, e: "Nom féminin en -tié : pas de e, moitié." },
    { q: "J'ai une bonne id___.", o: ["é", "ée"], a: 1, e: "Nom féminin en [e] : idée." }
  ] },

{ id: 'noms-eur', cat: 'orthographe', titre: 'Les noms en -eur',
  bref: "Les noms qui finissent par le son [œr] s'écrivent -eur, sans e, qu'ils soient masculins ou féminins.",
  explication: [
    "Écoute : la **peur**, la **couleur**, la **chaleur**, le **bonheur**, un **chanteur**, une **fleur**. Tous ces noms finissent par le son [œr].",
    "Bonne nouvelle : ils s'écrivent presque tous **-eur**, sans e à la fin. Même les noms **féminins** : la peur, la fleur, la sœur, la couleur, la douleur.",
    "Il y a seulement quatre exceptions qui prennent un e : l'**heure**, la **demeure**, le **beurre** et le **leurre**. Apprends-les comme une petite chanson : « À l'heure du beurre, dans ma demeure ».",
    "Attention à ne pas confondre avec les **adjectifs** au féminin : un garçon **meilleur**, une fille **meilleure**. Là, c'est l'accord de l'adjectif qui ajoute le e."
  ],
  truc: "Nom en [œr] : -eur. Les seuls avec un e : heure, demeure, beurre, leurre.",
  attention: ["Les adjectifs s'accordent : **supérieur**, **supérieure** ; **meilleur**, **meilleure**. Ce ne sont pas des noms."],
  exemples: ["La [[couleur]] de la [[fleur]].", "J'ai [[peur]] du noir.", "Exceptions : l'[[heure]], le [[beurre]], la [[demeure]]."],
  retenir: "Noms en [œr] : -eur, sauf heure, demeure, beurre, leurre.",
  q: [
    { q: "Il fait une grande chal___ aujourd'hui.", o: ["eur", "eure"], a: 0, e: "Nom en [œr] : -eur, même au féminin. Chaleur." },
    { q: "Quelle h___ est-il ?", o: ["eur", "eure"], a: 1, e: "Heure est une des quatre exceptions : -eure." },
    { q: "Elle cueille une fl___.", o: ["eur", "eure"], a: 0, e: "Nom en [œr] : fleur." },
    { q: "Je mets du b___ sur mon pain.", o: ["eur", "eurre"], a: 1, e: "Beurre est une exception : -eurre." },
    { q: "Ma s___ est plus âgée que moi.", o: ["œur", "œure"], a: 0, e: "Nom en [œr] : sœur, sans e." }
  ] },

{ id: 'ail-aille', cat: 'orthographe', titre: '-ail ou -aille, -eil ou -eille',
  bref: "Les noms masculins finissent par -ail, -eil, -euil. Les noms féminins finissent par -aille, -eille, -euille.",
  explication: [
    "Écoute la fin de ces mots : **travail**, **paille**, **soleil**, **oreille**. Le son est presque le même, mais l'écriture change. Comment choisir ?",
    "Regarde si le nom est **masculin** (un, le) ou **féminin** (une, la).",
    "Un nom **masculin** finit par **-il** : le **travail**, l'**éventail**, le **soleil**, le **réveil**, le **fauteuil**, l'**écureuil**.",
    "Un nom **féminin** finit par **-ille** : la **paille**, la **bataille**, l'**oreille**, l'**abeille**, la **feuille**, la **grenouille**."
  ],
  truc: "Mets « un » ou « une » devant le nom. Un → -il. Une → -ille.",
  attention: ["Les mots formés avec **feuille** gardent -euille même au masculin : un **portefeuille**, un **chèvrefeuille**."],
  exemples: ["Le [[soleil]] brille sur l'[[abeille]].", "Un [[fauteuil]] et une [[feuille]].", "Le [[travail]] et la [[bataille]]."],
  retenir: "Masculin : -ail, -eil, -euil. Féminin : -aille, -eille, -euille.",
  q: [
    { q: "Le sol___ se lève à l'est.", o: ["eil", "eille"], a: 0, e: "Le soleil : nom masculin, -eil." },
    { q: "Une ab___ fait du miel.", o: ["eil", "eille"], a: 1, e: "Une abeille : nom féminin, -eille." },
    { q: "Mon père rentre du trav___.", o: ["ail", "aille"], a: 0, e: "Le travail : masculin, -ail." },
    { q: "La f___ tombe de l'arbre.", o: ["euil", "euille"], a: 1, e: "La feuille : féminin, -euille." },
    { q: "Il s'assoit dans le faut___.", o: ["euil", "euille"], a: 0, e: "Le fauteuil : masculin, -euil." }
  ] },

{ id: 'majuscules', cat: 'orthographe', titre: 'Les majuscules',
  bref: "On met une majuscule au début de chaque phrase et au début des noms propres : personnes, villes, pays, habitants.",
  explication: [
    "La **majuscule**, c'est la grande lettre : A, B, C… On l'utilise dans deux grands cas.",
    "**Cas n°1 : au début d'une phrase.** Chaque phrase commence par une majuscule, et finit par un point (. ! ou ?). Après un point, nouvelle phrase, nouvelle majuscule.",
    "**Cas n°2 : au début d'un nom propre.** Un nom propre, c'est le nom d'une personne, d'un animal, d'une ville, d'un pays, d'un fleuve, d'une montagne : **Aïcha**, **Koffi**, **Abidjan**, **la Côte d'Ivoire**, **le Bandama**, **le mont Nimba**.",
    "**Les habitants** prennent aussi une majuscule : **un Ivoirien**, **les Abidjanais**, **une Sénégalaise**. Mais attention ! Quand le même mot est un **adjectif** ou le nom d'une **langue**, il s'écrit en minuscule : le peuple **ivoirien**, je parle **français**."
  ],
  truc: "Pose-toi la question : est-ce une personne qui habite là ? Majuscule (les Ivoiriens). Est-ce un adjectif ou une langue ? Minuscule (la cuisine ivoirienne, parler français).",
  attention: ["Les jours et les mois s'écrivent en minuscule : **lundi**, **janvier**.", "Après deux-points (:), pas de majuscule, sauf si on ouvre des guillemets pour faire parler quelqu'un."],
  exemples: ["[[Koffi]] habite à [[Bouaké]].", "Les [[Ivoiriens]] aiment le foot.", "La cuisine [[ivoirienne]] est délicieuse.", "Nous sommes [[lundi]] 3 [[mars]]."],
  retenir: "Majuscule : début de phrase, noms propres, habitants. Minuscule : adjectifs, langues, jours, mois.",
  q: [
    { q: "Mon oncle habite à ___.", o: ["abidjan", "Abidjan"], a: 1, e: "Nom de ville : majuscule." },
    { q: "Les ___ aiment l'attiéké.", o: ["ivoiriens", "Ivoiriens"], a: 1, e: "Ce sont les habitants : majuscule." },
    { q: "J'apprends le ___ et l'anglais.", o: ["français", "Français"], a: 0, e: "C'est une langue : minuscule." },
    { q: "L'école reprend ___ prochain.", o: ["lundi", "Lundi"], a: 0, e: "Les jours de la semaine s'écrivent en minuscule." },
    { q: "La musique ___ est connue partout.", o: ["ivoirienne", "Ivoirienne"], a: 0, e: "Ici c'est un adjectif (quelle musique ?) : minuscule." }
  ] },

{ id: 'pluriel-noms', cat: 'orthographe', titre: 'Le pluriel des noms',
  bref: "Au pluriel, on ajoute un s. Les noms en -eau, -au, -eu prennent un x. Sept noms en -ou prennent aussi un x.",
  explication: [
    "Quand il y a **plusieurs** choses, le nom est au **pluriel**. En général, on ajoute simplement un **s** : un livre → des **livres**, une table → des **tables**. On n'entend pas ce s, mais il faut l'écrire !",
    "Les noms qui finissent déjà par **s, x ou z** ne changent pas : un bras → des **bras**, une voix → des **voix**, un nez → des **nez**.",
    "Les noms en **-eau, -au, -eu** prennent un **x** : un gâteau → des **gâteaux**, un tuyau → des **tuyaux**, un jeu → des **jeux**, un cheveu → des **cheveux**. Quelques exceptions prennent un s : des **pneus**, des **bleus**, des **landaus**.",
    "Les noms en **-ou** prennent un **s** : des **trous**, des **clous**, des **fous**. Sauf **sept** noms qui prennent un **x**. Apprends-les comme une comptine : **bijou, caillou, chou, genou, hibou, joujou, pou**. Viens mon **chou**, mon **bijou**, sur mes **genoux**, et jette des **cailloux** à ce **hibou** plein de **poux** !"
  ],
  truc: "Pour savoir si un nom est au pluriel, regarde le petit mot devant : les, des, mes, ces, deux, plusieurs…",
  attention: ["Certains noms changent beaucoup : un œil → des **yeux**, le ciel → les **cieux**, monsieur → **messieurs**, madame → **mesdames**."],
  exemples: ["Des [[livres]] et des [[cahiers]].", "Des [[gâteaux]] et des [[jeux]].", "Des [[trous]], mais des [[cailloux]].", "Des [[pneus]] (exception)."],
  retenir: "Pluriel : + s ; -eau, -au, -eu : + x ; -ou : + s, sauf les 7 en -oux.",
  q: [
    { q: "Maman a préparé des gât___.", o: ["eaus", "eaux"], a: 1, e: "Noms en -eau : x au pluriel, gâteaux." },
    { q: "Le bébé marche à quatre pattes sur ses gen___.", o: ["ous", "oux"], a: 1, e: "Genou fait partie des sept : genoux." },
    { q: "Il y a des tr___ dans la route.", o: ["ous", "oux"], a: 0, e: "Trou n'est pas dans la liste des sept : trous." },
    { q: "Le mécanicien change les pn___.", o: ["eus", "eux"], a: 0, e: "Pneu est une exception : pneus." },
    { q: "Elle a de longs chev___.", o: ["eus", "eux"], a: 1, e: "Noms en -eu : x au pluriel, cheveux." }
  ] },

{ id: 'pluriel-al-ail', cat: 'orthographe', titre: 'Le pluriel des noms en -al et -ail',
  bref: "Les noms en -al font -aux au pluriel (sauf six). Les noms en -ail font -ails (sauf sept qui font -aux).",
  explication: [
    "Les noms qui finissent par **-al** changent leur fin au pluriel : ils deviennent **-aux**. Un cheval → des **chevaux**, un journal → des **journaux**, un animal → des **animaux**, un hôpital → des **hôpitaux**.",
    "Six noms font exception et prennent juste un s : **bal, carnaval, chacal, festival, récital, régal**. Des **bals**, des **carnavals**, des **festivals**.",
    "Les noms en **-ail**, eux, prennent un **s** : des **éventails**, des **détails**, des **rails**, des **portails**.",
    "Mais sept noms en -ail font **-aux** : **bail, corail, émail, soupirail, travail, vantail, vitrail**. Des **travaux**, des **coraux**, des **vitraux**."
  ],
  truc: "Pense à l'animal : un cheval → des chevaux. Puis apprends les petites listes d'exceptions par cœur.",
  attention: ["Ne mélange pas : un **travail** → des **travaux** (exception en -ail), mais un **détail** → des **détails**."],
  exemples: ["Des [[chevaux]] et des [[animaux]].", "Des [[festivals]] et des [[bals]] (exceptions).", "Des [[détails]], mais des [[travaux]]."],
  retenir: "-al → -aux (sauf bal, carnaval, chacal, festival, récital, régal). -ail → -ails (sauf bail, corail, émail, soupirail, travail, vantail, vitrail).",
  q: [
    { q: "Les chev___ galopent dans la savane.", o: ["als", "aux"], a: 1, e: "Cheval fait chevaux au pluriel." },
    { q: "Abidjan organise plusieurs festiv___ de musique.", o: ["als", "aux"], a: 0, e: "Festival est une exception : festivals." },
    { q: "Les trav___ de la route sont finis.", o: ["ails", "aux"], a: 1, e: "Travail fait partie des sept : travaux." },
    { q: "Raconte-moi tous les dét___.", o: ["ails", "aux"], a: 0, e: "Détail suit la règle : détails." },
    { q: "Mon père lit les journ___.", o: ["als", "aux"], a: 1, e: "Journal fait journaux." }
  ] },

{ id: 'pluriel-composes', cat: 'orthographe', titre: 'Le pluriel des noms composés',
  bref: "Dans un nom composé, seuls les noms et les adjectifs peuvent se mettre au pluriel. Les verbes et les petits mots restent invariables.",
  explication: [
    "Un **nom composé** est fait de plusieurs mots collés par des traits d'union : un **grand-père**, un **chou-fleur**, un **tire-bouchon**, un **arc-en-ciel**.",
    "Pour le mettre au pluriel, il faut regarder **chaque mot** et se demander : est-ce un nom, un adjectif, un verbe ou un petit mot (préposition, adverbe) ?",
    "Les **noms** et les **adjectifs** peuvent prendre la marque du pluriel : un grand-père → des **grands-pères** (adjectif + nom), un chou-fleur → des **choux-fleurs** (nom + nom).",
    "Les **verbes** et les **petits mots** (sous, sur, en, de, à, contre, avant…) ne changent **jamais** : un tire-bouchon → des **tire-bouchons** (tire est un verbe), un sous-marin → des **sous-marins** (sous est un petit mot), un arc-en-ciel → des **arcs-en-ciel** (il y a plusieurs arcs, mais un seul ciel).",
    "Pour le dernier mot, réfléchis au sens : des **arcs-en-ciel** (un seul ciel), des **timbres-poste** (des timbres pour la poste)."
  ],
  truc: "Démonte le nom : souligne les noms et les adjectifs (ils peuvent varier), barre les verbes et les petits mots (ils ne bougent pas).",
  attention: ["Depuis la réforme de 1990, on peut aussi écrire des **porte-monnaies**, des **sèche-cheveux** : le dernier mot prend la marque du pluriel. Les deux façons sont acceptées."],
  exemples: ["Des [[grands-mères]] (adjectif + nom).", "Des [[choux-fleurs]] (nom + nom).", "Des [[tire-bouchons]] (verbe + nom).", "Des [[arcs-en-ciel]] (un seul ciel)."],
  retenir: "Noms et adjectifs : pluriel. Verbes et petits mots : jamais.",
  q: [
    { q: "Mes deux ___ sont venues me voir.", o: ["grand-mères", "grands-mères"], a: 1, e: "Grand est un adjectif et mère un nom : les deux prennent la marque du pluriel." },
    { q: "Le cuisinier coupe des ___.", o: ["chou-fleurs", "choux-fleurs"], a: 1, e: "Chou et fleur sont deux noms : choux-fleurs." },
    { q: "Les ___ plongent sous la mer.", o: ["sous-marins", "sous-marin"], a: 0, e: "Sous est un petit mot invariable, marin prend un s : sous-marins." },
    { q: "Après la pluie, on voit deux ___.", o: ["arcs-en-ciel", "arcs-en-ciels"], a: 0, e: "Il y a plusieurs arcs, mais un seul ciel : arcs-en-ciel." },
    { q: "Range les ___ dans le tiroir.", o: ["tires-bouchons", "tire-bouchons"], a: 1, e: "Tire est un verbe, il ne change pas : tire-bouchons." }
  ] },

{ id: 'feminin', cat: 'orthographe', titre: 'Le féminin des noms et des adjectifs',
  bref: "En général, on ajoute un e pour former le féminin. Mais certaines fins de mots changent : -er → -ère, -eux → -euse, -f → -ve, -on → -onne…",
  explication: [
    "Pour passer au **féminin**, la règle générale est simple : on **ajoute un e**. Un ami → une **amie**, grand → **grande**, joli → **jolie**. Parfois ce e fait entendre la lettre muette : petit → **petite**.",
    "Si le mot finit déjà par un **e**, il ne change pas : un élève → une **élève**, rapide → **rapide**, jeune → **jeune**.",
    "Certaines fins de mots changent davantage. Voici les principales :",
    "**-er → -ère** : boulanger → **boulangère**, premier → **première**, cher → **chère**. **-eux → -euse** : heureux → **heureuse**, joyeux → **joyeuse**. **-f → -ve** : neuf → **neuve**, sportif → **sportive**, veuf → **veuve**.",
    "**On double la consonne** pour certaines fins : -on → **-onne** (bon → bonne, lion → lionne), -ien → **-ienne** (ivoirien → ivoirienne), -el → **-elle** (cruel → cruelle), -et → **-ette** (muet → muette), gentil → **gentille**, gros → **grosse**.",
    "**-eur** devient **-euse** ou **-rice** : un chanteur → une **chanteuse**, un acteur → une **actrice**, un directeur → une **directrice**."
  ],
  truc: "Dis le mot au féminin à voix haute : on entend souvent la nouvelle fin (heureuse, sportive, chanteuse). Fie-toi à ton oreille, puis vérifie la règle.",
  attention: ["Quelques féminins sont très différents : un homme → une **femme**, un roi → une **reine**, un coq → une **poule**, vieux → **vieille**, beau → **belle**, blanc → **blanche**, doux → **douce**.", "Certains mots en -et font -ète : complet → **complète**, inquiet → **inquiète**, secret → **secrète**."],
  exemples: ["Une [[boulangère]] [[heureuse]].", "Une robe [[neuve]], une fille [[sportive]].", "Une [[bonne]] [[chanteuse]] [[ivoirienne]].", "Une [[actrice]] [[gentille]]."],
  retenir: "Féminin : + e, avec des fins qui changent : -ère, -euse, -ve, -onne, -ienne, -elle, -ette, -rice.",
  q: [
    { q: "Ma tante est boulang___.", o: ["ère", "ere", "eure"], a: 0, e: "-er devient -ère : boulangère." },
    { q: "Elle est très heur___.", o: ["eux", "euse", "eure"], a: 1, e: "-eux devient -euse : heureuse." },
    { q: "Awa porte une robe neu___.", o: ["f", "fe", "ve"], a: 2, e: "-f devient -ve : neuve." },
    { q: "C'est une bo___ idée.", o: ["ne", "nne"], a: 1, e: "-on double le n : bonne." },
    { q: "Cette act___ joue dans un film.", o: ["euse", "rice", "eure"], a: 1, e: "Acteur fait actrice." }
  ] },

{ id: 'pluriel-adj', cat: 'orthographe', titre: 'Le pluriel des adjectifs',
  bref: "L'adjectif prend un s au pluriel. Les adjectifs en -eau prennent un x, ceux en -al font -aux (sauf quelques-uns).",
  explication: [
    "L'**adjectif** est le mot qui dit comment est le nom : un chat **noir**, une maison **neuve**. Quand le nom est au pluriel, l'adjectif aussi se met au pluriel.",
    "En général, on ajoute un **s** : des chats **noirs**, des maisons **neuves**, des élèves **sages**.",
    "Si l'adjectif finit déjà par **s** ou **x**, il ne change pas : des pagnes **gris**, des enfants **heureux**.",
    "Les adjectifs en **-eau** prennent un **x** : **beau** → **beaux**, **nouveau** → **nouveaux**.",
    "Les adjectifs en **-al** font **-aux** : un ami **loyal** → des amis **loyaux**, un repas **national** → des repas **nationaux**. Quelques-uns prennent juste un s : **banal, fatal, natal, naval** → des problèmes **banals**, des chantiers **navals**."
  ],
  truc: "Trouve d'abord le nom que l'adjectif accompagne. S'il est au pluriel, l'adjectif aussi.",
  attention: ["Les adjectifs de couleur ont des règles spéciales : voir la règle « Les adjectifs de couleur »."],
  exemples: ["Des pagnes [[colorés]].", "De [[beaux]] [[nouveaux]] cahiers.", "Des chants [[nationaux]].", "Des enfants [[heureux]] (pas de changement)."],
  retenir: "Adjectif pluriel : + s ; -eau → -eaux ; -al → -aux (sauf banal, fatal, natal, naval).",
  q: [
    { q: "Ce sont de be___ fleurs.", o: ["lles", "aux"], a: 0, e: "Fleurs est féminin pluriel : belles." },
    { q: "J'ai de nouv___ cahiers.", o: ["eaus", "eaux"], a: 1, e: "Nouveau fait nouveaux." },
    { q: "Les hymnes nation___ sont chantés.", o: ["als", "aux"], a: 1, e: "National fait nationaux." },
    { q: "Les enfants sont heur___.", o: ["eux", "euxs"], a: 0, e: "Heureux finit déjà par x : il ne change pas." },
    { q: "Ce sont des problèmes ban___.", o: ["als", "aux"], a: 0, e: "Banal est une exception : banals." }
  ] },
{ id: "adverbes-ment", cat: "orthographe", titre: "Les adverbes en -ment : -amment, -emment",
  bref: "On forme l'adverbe avec l'adjectif au féminin + -ment. Les adjectifs en -ant donnent -amment, ceux en -ent donnent -emment (prononcé « amment »).",
  explication: [
    "Beaucoup d'**adverbes** finissent par **-ment**. Ils disent **comment** se fait l'action : il marche **lentement**.",
    "**Règle générale** : on prend l'**adjectif au féminin** et on ajoute **-ment** : lent → lente → **lentement** ; doux → douce → **doucement** ; heureux → heureuse → **heureusement** ; fier → fière → **fièrement**.",
    "**Si l'adjectif finit par une voyelle** au masculin (-i, -é, -u), on ajoute -ment au **masculin** : vrai → **vraiment**, poli → **poliment**, aisé → **aisément**, absolu → **absolument**. Exception : gai → gaiement.",
    "**Si l'adjectif finit par -ant**, l'adverbe finit par **-amment** : courant → **couramment**, savant → **savamment**, bruyant → **bruyamment**, méchant → méchamment.",
    "**Si l'adjectif finit par -ent**, l'adverbe finit par **-emment** (mais on prononce « a ») : prudent → **prudemment**, évident → **évidemment**, récent → **récemment**, patient → **patiemment**, intelligent → **intelligemment**.",
    "Les adverbes sont **invariables** : ils ne prennent jamais de s."
  ],
  truc: "Regarde la lettre de l'adjectif : -**a**nt → -**a**mment ; -**e**nt → -**e**mment. La voyelle reste la même !",
  attention: ["Exceptions à retenir : **lentement** et **présentement** (pas « lemment »).", "Certains adverbes prennent un accent : énormément, précisément, profondément, aveuglément, confusément."],
  exemples: ["Il parle anglais [[couramment]]. (courant)", "Conduis [[prudemment]] ! (prudent)", "Il est [[récemment]] arrivé. (récent)", "Elle répond [[poliment]]. (poli)"],
  retenir: "-ant → -amment. -ent → -emment. Sinon : féminin + -ment.",
  q: [
    { q: "Il attend ___.", o: ["patiemment", "patiamment"], a: 0, e: "Patient (-ent) → patiemment." },
    { q: "Les enfants jouent ___.", o: ["bruyemment", "bruyamment"], a: 1, e: "Bruyant (-ant) → bruyamment." },
    { q: "Il a ___ raison.", o: ["évidamment", "évidemment"], a: 1, e: "Évident (-ent) → évidemment." },
    { q: "Elle avance ___.", o: ["doucement", "doussement"], a: 0, e: "Douce + ment = doucement." },
    { q: "C'est ___ vrai.", o: ["absolument", "absoluement"], a: 0, e: "Absolu finit par une voyelle : absolument." }
  ] },

{ id: "doubles-consonnes", cat: "orthographe", titre: "Les doubles consonnes : ap-, ac-, af-, ill-, imm-…",
  bref: "Beaucoup de mots qui commencent par ac-, af-, ap-, at-, ef-, of-, il-, im-, ir- doublent la consonne. Il faut connaître les règles et les exceptions.",
  explication: [
    "Une **double consonne** (ll, mm, nn, pp, rr, ss, tt, ff, cc) ne s'entend presque pas. C'est une source de fautes très fréquente. Voici les règles qui aident le plus.",
    "**Les mots en ac-, af-, ap-, at-** doublent souvent la consonne : a**cc**ord, a**cc**ueil, a**ff**aire, a**ff**reux, a**pp**eler, a**pp**orter, a**pp**rendre, a**tt**endre, a**tt**ention. Exceptions fréquentes (une seule consonne) : **a**cajou, **a**cacia, **a**fin, **a**fricain, **a**percevoir, **a**paiser, **a**telier, **a**tome.",
    "**Les mots en ef-, of-, dif-, suf-** prennent **ff** : e**ff**ort, e**ff**acer, o**ff**rir, o**ff**icier, di**ff**icile, su**ff**ire.",
    "**Les mots en il-, im-, ir-** (préfixe de contraire) doublent quand le mot de base commence par l, m ou r : **il**légal (légal), **im**mobile (mobile), **ir**régulier (régulier), **im**mangeable.",
    "**Les verbes en -eler et -eter** doublent souvent la consonne devant un e muet : j'appe**ll**e, je je**tt**e (revoir la leçon sur -eler / -eter).",
    "**Les mots de la même famille** gardent souvent la double consonne : **terre** → **terr**ain, **terr**asse ; **honneur** → **honn**ête. Mais attention : honn**eur** / hon**orer**, char**r**ette / cha**r**iot."
  ],
  truc: "Quand tu hésites, pense à un mot de la même famille que tu connais bien : sonner → sonnerie ; appel → appeler.",
  attention: ["Après **é** ou **è**, la consonne est rarement double à l'écrit : **é**lever, **é**tonner (mais pas « éttonner »).", "Mots pièges : a**gr**andir (un seul g), a**l**ors, a**m**itié, a**p**ercevoir, a**t**elier, o**c**casion (deux c, un s), co**mm**ission, ra**t**ure."],
  exemples: ["Fais [[attention]] !", "C'est un exercice [[difficile]].", "Un nombre [[irrégulier]].", "J'[[apprends]] mes leçons."],
  retenir: "ac-, af-, ap-, at-, ef-, of- : souvent double. il-, im-, ir- devant l, m, r : double. Pense à la famille du mot.",
  q: [
    { q: "Il faut faire un ___.", o: ["éffort", "effort", "efort"], a: 1, e: "Ef- : ff, sans accent : effort." },
    { q: "Il m'a ___ un cadeau.", o: ["offert", "ofert"], a: 0, e: "Of- prend deux f : offert." },
    { q: "Ce comportement est ___.", o: ["ilégal", "illégal"], a: 1, e: "Il- devant légal (l) : illégal." },
    { q: "Nous habitons un ___.", o: ["apartement", "appartement"], a: 1, e: "Appartement : deux p." },
    { q: "Il travaille dans un ___ de couture.", o: ["atelier", "attelier"], a: 0, e: "Atelier est une exception : un seul t." }
  ] },

{ id: "h-muet", cat: "orthographe", titre: "Le h muet et le h aspiré",
  bref: "Le h ne se prononce jamais. Devant un h muet, on fait l'élision et la liaison (l'homme, les‿hommes). Devant un h aspiré, on ne les fait pas (le héros, les / haricots).",
  explication: [
    "La lettre **h** ne se prononce pas en français. Mais elle a deux comportements différents.",
    "**Le h muet** se comporte **comme une voyelle** : on fait l'**élision** (le → l', la → l') et la **liaison**. On dit **l'**homme, **l'**heure, **l'**hôpital, **l'**habitude, les‿hommes (on entend « lé-z-omme »).",
    "**Le h aspiré** se comporte **comme une consonne** : **pas d'élision**, **pas de liaison**. On dit **le** héros, **la** honte, **le** haricot, **la** hache, **le** hibou, les / haricots (sans « z »).",
    "Les mots à h aspiré sont souvent marqués d'un astérisque (*) dans le dictionnaire. Les plus fréquents : la hache, la haie, la haine, le hall, le hamac, le hameau, la hanche, le handicap, le hangar, le hareng, le haricot, le hasard, la hâte, la hausse, le haut, le héros, le hibou, la hiérarchie, la Hollande, la honte, le hors-d'œuvre, la housse, le hublot, la hutte.",
    "Les mots à h muet sont plus nombreux : l'habit, l'habitant, l'herbe, l'heure, l'hirondelle, l'histoire, l'hiver, l'homme, l'honneur, l'hôpital, l'horizon, l'hôtel, l'huile, l'humeur.",
    "Beaucoup de mots ont un **h en début de mot** qu'on oublie souvent : **h**abiter, **h**abitude, **h**eureux, **h**ier, **h**istoire, **h**iver, **h**onnête, **h**ôpital, **h**orrible, **h**uile, **h**umide. Et à l'intérieur : t**h**é, ry**th**me, c**h**orale, cat**h**olique, sou**h**ait, de**h**ors, en**h**ardir."
  ],
  truc: "Pour savoir si un h est aspiré, dis le mot avec « le » : si « l' » sonne mal (l'héros ? non), c'est un h aspiré.",
  attention: ["**Héros** a un h aspiré (le héros), mais **héroïne** et **héroïque** ont un h muet (l'héroïne).", "Devant un h aspiré, on écrit « **de** haricots », « **ce** héros », « **le** haut » sans apostrophe."],
  exemples: ["[[L']]hiver est doux à Abidjan.", "[[Le]] héros du conte est un lièvre.", "Une salade de [[haricots]].", "Il est [[heureux]] d'être [[ici]]."],
  retenir: "h muet : l'homme, les‿hommes. h aspiré : le héros, la honte, les haricots (pas de liaison).",
  q: [
    { q: "___ hôpital est loin.", o: ["Le", "L'"], a: 1, e: "Hôpital a un h muet : l'hôpital." },
    { q: "___ hibou chante la nuit.", o: ["Le", "L'"], a: 0, e: "Hibou a un h aspiré : le hibou." },
    { q: "Il a eu ___ honte.", o: ["l'", "la"], a: 1, e: "Honte a un h aspiré : la honte." },
    { q: "Cet homme est très ___.", o: ["onnête", "honnête", "honête"], a: 1, e: "Honnête : h au début et deux n." },
    { q: "Elle est arrivée ___.", o: ["ier", "hier"], a: 1, e: "Hier commence par un h." }
  ] },

{ id: "tion-sion", cat: "orthographe", titre: "-tion, -sion, -ssion, -xion",
  bref: "Le son [sjɔ̃] à la fin des noms s'écrit le plus souvent -tion. Après l ou r, souvent -sion. Pour les verbes en -mettre ou -céder, -ssion.",
  explication: [
    "Les noms qui finissent par le son « **sion** » peuvent s'écrire de quatre façons. Ce sont presque toujours des **noms féminins**.",
    "**-tion** est de loin le plus fréquent : la récréa**tion**, l'éduca**tion**, la na**tion**, l'atten**tion**, la direc**tion**, la composi**tion**, la répéti**tion**.",
    "**-sion** se trouve surtout **après l ou r** : l'expul**sion**, la conver**sion**, la ver**sion**, la diver**sion**, et après **n** : la ten**sion**, la pen**sion**, l'exten**sion**. On l'entend parfois comme « zion » : la déci**sion**, la télévi**sion**, l'occa**sion**.",
    "**-ssion** se trouve souvent dans les noms de la famille de **-mettre**, **-céder**, **-primer**, **-cuter** : per**mission** (permettre), ad**mission**, la succe**ssion** (succéder), l'impre**ssion**, la discu**ssion**, la pa**ssion**, la mi**ssion**.",
    "**-xion** est rare : la réfle**xion**, la conne**xion**, la fle**xion**.",
    "**Le truc de la famille** : regarde le verbe ou l'adjectif d'où vient le nom. Inventer → inven**tion** (on entend t dans « inventeur »). Discuter → discu**ssion**. Décider → déci**sion**. Réfléchir → réfle**xion**."
  ],
  truc: "Si un mot de la même famille finit par **-t** ou **-teur** (inventeur, directeur, éducateur), le nom prend souvent **-tion**.",
  attention: ["Après **-s** dans le mot de famille (expulser, convertir/conversion), on trouve souvent -sion.", "Il y a quelques noms en -tion qui sont prononcés « tion » à la fin d'un verbe : nous **portions**, nous **inventions** (imparfait). Ne les confonds pas avec les noms."],
  exemples: ["La [[récréation]] commence.", "Il a pris une bonne [[décision]].", "J'ai la [[permission]] de sortir.", "Après [[réflexion]], il accepta."],
  retenir: "Surtout -tion. Après l, r, n : -sion. Famille de mettre, céder, discuter : -ssion. Réflexion, connexion : -xion.",
  q: [
    { q: "La ___ des élèves est bonne.", o: ["participassion", "participation"], a: 1, e: "Participer → participation : -tion." },
    { q: "Nous regardons la ___.", o: ["télévition", "télévision"], a: 1, e: "Télévision : -sion (son « zion »)." },
    { q: "Il a eu l'___ de sortir.", o: ["autorisassion", "autorisation"], a: 1, e: "Autoriser → autorisation." },
    { q: "Il demande la ___.", o: ["permition", "permission"], a: 1, e: "Famille de permettre : -ssion." },
    { q: "Merci pour ta ___.", o: ["réflection", "réflexion"], a: 1, e: "Réflexion : -xion." }
  ] },

{ id: "circonflexe", cat: "orthographe", titre: "L'accent circonflexe : â, ê, î, ô, û",
  bref: "L'accent circonflexe remplace souvent un s ancien : forêt (forestier), hôpital (hospitalier), fête (festival). Il distingue aussi certains mots : sur / sûr, du / dû.",
  explication: [
    "L'**accent circonflexe** (^) se met sur les voyelles **a, e, i, o, u**. Souvent, il marque la place d'un **s** qui existait autrefois et qu'on ne prononce plus.",
    "Pour le retrouver, cherche un **mot de la même famille** qui a gardé le s : la for**ê**t → for**es**tier ; la f**ê**te → f**es**tival ; l'h**ô**pital → h**os**pitalier ; la t**ê**te → t**es**tament (vieux mot) ; la b**ê**te → b**es**tiole ; l'**î**le → **is**olé, **î**lot ; le ma**î**tre → ma**gis**tral (ancien).",
    "Mots fréquents à connaître : â : **âge**, **âme**, **bâton**, **château**, **gâteau**, **pâte**, **théâtre**. ê : **être**, **même**, **fenêtre**, **fête**, **forêt**, **tête**, **tempête**, **prêt**, **arrêt**. î : **île**, **dîner**, **maître**, **connaître** (devant t). ô : **côte**, **hôpital**, **hôtel**, **tôt**, **bientôt**, **plutôt**, **contrôle**, **le nôtre**. û : **sûr**, **mûr**, **dû**, **flûte**, **goût**, **coût**, **août**.",
    "**En conjugaison** : passé simple avec nous et vous (nous chant**â**mes, vous f**î**tes, nous e**û**mes), subjonctif imparfait (qu'il f**û**t, qu'il e**û**t).",
    "L'accent circonflexe **distingue** des homophones : **sur** (dessus) / **sûr** (certain) ; **du** (de le) / **dû** (devoir) ; **mur** / **mûr** ; **jeune** / **jeûne** ; **tache** / **tâche** (travail)."
  ],
  truc: "Ajoute un s au mot sans accent, et cherche s'il existe un mot de la famille : hôpital → hospitalier, forêt → forestier. Si oui, mets l'accent.",
  attention: ["La règle de 1990 permet d'écrire **i** et **u** sans accent (connaitre, maitre, flute), sauf dans les terminaisons de conjugaison et pour sûr, dû, mûr, jeûne. Les deux orthographes sont acceptées, mais reste toujours constant.", "**Cote** (note, niveau) / **côte** (bord de mer, os) / **cotte** (vêtement) : trois mots différents."],
  exemples: ["Le [[château]] est sur la [[côte]].", "Ce fruit est [[mûr]].", "Il est [[sûr]] de lui.", "Nous [[fûmes]] surpris."],
  retenir: "^ = un s disparu : forêt/forestier, fête/festival, hôpital/hospitalier. sûr, mûr, dû : à retenir.",
  q: [
    { q: "Nous sommes allés à la ___.", o: ["foret", "forêt", "forèt"], a: 1, e: "Forêt (forestier) : ê." },
    { q: "Je suis ___ de gagner.", o: ["sur", "sûr"], a: 1, e: "Sûr = certain : accent circonflexe." },
    { q: "Les mangues sont ___.", o: ["mures", "mûres"], a: 1, e: "Mûr = prêt à manger : û (mur = paroi)." },
    { q: "Le ___ de l'hôtel arrive.", o: ["maitre", "maître", "maîttre"], a: 1, e: "Maître : î (maitre est aussi toléré depuis 1990)." },
    { q: "Il est ___ à cause de sa ___.", o: ["agé … tête", "âgé … tête", "âgé … tete"], a: 1, e: "Âge et tête prennent un accent circonflexe." }
  ] },

{ id: "trait-union", cat: "orthographe", titre: "Le trait d'union : -t-, -ci, -là, les nombres, l'impératif",
  bref: "On met un trait d'union entre le verbe et le pronom inversé (viens-tu ?), dans -ci / -là, dans l'impératif (dis-le), et dans les nombres composés.",
  explication: [
    "Le **trait d'union** (-) est un petit tiret qui **relie** des mots. On l'utilise dans cinq cas principaux.",
    "**1. Le sujet inversé** dans une question : Viens**-**tu ? Sait**-**il ? Pouvez**-**vous ? Si le verbe finit par **e** ou **a**, on ajoute **-t-** pour la prononciation : Parle**-t-**il ? Va**-t-**elle ? A**-t-**on fini ?",
    "**2. -ci et -là** : celui**-ci**, celle**-là**, ce jour**-là**, cette femme**-ci**, là**-bas**, là**-haut**, ci**-dessous**.",
    "**3. L'impératif suivi d'un pronom** : Dis**-le**. Donne**-moi** de l'eau. Prends**-en**. Vas**-y**. Allez**-vous-en**.",
    "**4. Les nombres composés** : vingt**-deux**, trente**-cinq**, quatre**-vingt-dix**. Depuis 1990, on peut mettre des traits d'union partout : deux**-cents**, mille**-trois-cents**. Sans « et » : vingt **et** un (pas de trait d'union avec et dans l'ancienne règle).",
    "**5. Les noms composés et les pronoms** : arc-en-ciel, grand-mère, porte-monnaie, moi**-même**, eux**-mêmes**, nous**-mêmes**."
  ],
  truc: "Le -t- sert seulement à éviter que deux voyelles se touchent : « parle-il » serait difficile à dire. Si le verbe finit déjà par t ou d (sait-il, prend-il), pas besoin de -t- !",
  attention: ["Va-**t'**en, et non va-t-en : ici t' est le pronom **toi** (avec une apostrophe).", "À l'impératif, les verbes en -er reprennent un **s** devant **en** et **y** : Mange**s**-en ! Va**s**-y ! Pense**s**-y !"],
  exemples: ["[[A-t-il]] compris la leçon ?", "Ce livre-[[ci]] est à moi.", "[[Donne-moi]] ton cahier.", "Il a [[quarante-deux]] ans.", "Elles l'ont fait [[elles-mêmes]]."],
  retenir: "Viens-tu ? Parle-t-il ? Celui-ci, ce jour-là. Dis-le, vas-y. Vingt-deux, moi-même.",
  q: [
    { q: "___ il fini ?", o: ["A-t-", "A-t'", "A t"], a: 0, e: "A + il : on ajoute -t- avec deux traits d'union." },
    { q: "___ elle à l'école ?", o: ["Va-t-", "Vat-", "Va-"], a: 0, e: "Va finit par a : on ajoute -t-." },
    { q: "___ il venir ?", o: ["Peut-t-", "Peut-"], a: 1, e: "Peut finit déjà par t : Peut-il, sans -t- de plus." },
    { q: "Des bonbons ? ___ !", o: ["Prend-en", "Prends-en"], a: 1, e: "Impératif de prendre : prends, + trait d'union." },
    { q: "Il a ___ ans.", o: ["trente deux", "trente-deux"], a: 1, e: "Nombre composé : trait d'union." }
  ] },

{ id: "finales-noms", cat: "orthographe", titre: "Les fins de noms : -ance / -ence, -oir / -oire, -ure, -té",
  bref: "Pour les fins de noms difficiles, la famille du mot aide beaucoup : patience (patient), élégance (élégant). Les noms masculins en -oir finissent sans e, sauf quelques-uns.",
  explication: [
    "Certaines fins de noms se prononcent de la même façon mais s'écrivent différemment. Voici les plus fréquentes en dictée.",
    "**-ance ou -ence ?** Regarde l'**adjectif** de la même famille : il garde la même voyelle. Patient → pati**ence** ; prudent → prud**ence** ; absent → abs**ence** ; élégant → élég**ance** ; important → import**ance** ; vaillant → vaill**ance**. Sans famille, il faut retenir : la confi**ance**, la chance, les vac**ances** / l'expéri**ence**, la sci**ence**, la viol**ence**, le sil**ence**.",
    "**-oir ou -oire ?** Les noms **masculins** en « oir » s'écrivent le plus souvent **-oir** : un mouch**oir**, un tir**oir**, un couloir, un miroir, un trottoir, le soir, l'espoir, le devoir. Exceptions masculines en **-oire** : un territ**oire**, un laborat**oire**, un auditoire, un interrogatoire, un répertoire, un pourboire, un conservatoire. Les noms **féminins** s'écrivent **-oire** : une hist**oire**, une vict**oire**, la mémoire, la gloire, une baignoire, une armoire, une nageoire.",
    "**-ure** : les noms féminins en « ure » s'écrivent **-ure** : la voit**ure**, la nature, la peinture, la blessure. Les noms masculins s'écrivent souvent **-ur** : un m**ur**, le fut**ur**, l'az**ur**.",
    "**-té** : les noms féminins en « té » s'écrivent **-té** sans e : la liber**té**, la beau**té**, la santé, la société, l'unité. Exceptions : la dic**tée**, la mon**tée**, la por**tée**, la pâ**tée**, la jetée, la butée, et les noms de contenu : une assie**ttée**, une pellet**ée**."
  ],
  truc: "Pour -ance / -ence, cherche l'adjectif en -ant ou -ent. Pour -oir / -oire, demande-toi si le nom est féminin (une) : alors -oire.",
  attention: ["**La dictée** prend -ée : c'est une exception célèbre à la règle des noms en -té !", "Le **silence** est masculin mais finit par -ence ; **la connaissance** (connaissant) prend -ance."],
  exemples: ["Il faut de la [[patience]]. (patient)", "Quelle [[élégance]] ! (élégant)", "Range-le dans le [[tiroir]].", "Raconte-moi une [[histoire]].", "Vive la [[liberté]] !"],
  retenir: "-ance/-ence : comme l'adjectif (-ant/-ent). Masculin -oir (sauf territoire, laboratoire…), féminin -oire. -té sans e (sauf dictée, montée, portée…).",
  q: [
    { q: "Il a montré beaucoup de ___.", o: ["prudance", "prudence"], a: 1, e: "Prudent → prudence." },
    { q: "Il a parlé avec ___.", o: ["assurance", "assurence"], a: 0, e: "Assurant → assurance." },
    { q: "Il marche sur le ___.", o: ["trottoir", "trottoire"], a: 0, e: "Nom masculin : -oir." },
    { q: "L'équipe a remporté la ___.", o: ["victoir", "victoire"], a: 1, e: "Nom féminin : -oire." },
    { q: "Il travaille au ___.", o: ["laboratoir", "laboratoire"], a: 1, e: "Exception masculine : un laboratoire." }
  ] }

);
