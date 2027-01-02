// Vocabulaire par thèmes.
// w : le mot ; n : nature (n. m., n. f., v., adj., adv., loc.) ; d : définition simple ; e : exemple ;
// s : synonymes ; c : contraires ; f : mots de la même famille. s, c et f sont facultatifs.
(window.THEMES = window.THEMES || []).push(

{ id: 'ecole', titre: "L'école et les études", desc: "Les mots pour parler du travail scolaire et des qualités d'un bon élève.", mots: [
  { w: 'assidu', n: 'adj.', d: "Qui est présent régulièrement et travaille avec constance.", e: "Awa est une élève assidue : elle ne manque jamais un cours.", s: 'régulier, appliqué', c: 'absent, irrégulier', f: 'assiduité, assidûment' },
  { w: 'studieux', n: 'adj.', d: "Qui aime étudier et travaille sérieusement.", e: "Pendant les vacances, mon frère reste studieux.", s: 'travailleur, appliqué', c: 'paresseux', f: 'étude, étudier, étudiant' },
  { w: 'ponctuel', n: 'adj.', d: "Qui arrive à l'heure, toujours au bon moment.", e: "Sois ponctuel : le car part à sept heures.", s: 'exact, à l\'heure', c: 'en retard', f: 'ponctualité, ponctuellement' },
  { w: 'persévérer', n: 'v.', d: "Continuer ses efforts sans abandonner, même quand c'est difficile.", e: "Il a échoué une fois, mais il a persévéré et il a réussi.", s: 'persister, s\'accrocher', c: 'abandonner, renoncer', f: 'persévérance, persévérant' },
  { w: 'réviser', n: 'v.', d: "Relire et revoir ce qu'on a appris pour bien le retenir.", e: "Je révise mes leçons avant l'examen.", s: 'revoir, repasser', f: 'révision' },
  { w: 'assimiler', n: 'v.', d: "Comprendre une leçon si bien qu'elle devient la sienne.", e: "Il faut du temps pour assimiler la règle du participe passé.", s: 'comprendre, intégrer', f: 'assimilation' },
  { w: 'approfondir', n: 'v.', d: "Étudier un sujet plus en détail, aller plus loin.", e: "Le professeur nous demande d'approfondir nos recherches.", s: 'creuser, développer', f: 'profond, profondeur, approfondissement' },
  { w: 'consigne', n: 'n. f.', d: "Ce qu'on demande de faire dans un exercice ou un devoir.", e: "Lis bien la consigne avant de répondre.", s: 'instruction, directive' },
  { w: 'brouillon', n: 'n. m.', d: "Feuille sur laquelle on écrit un premier essai avant de recopier au propre.", e: "Fais ta rédaction au brouillon d'abord.", c: 'copie au propre', f: 'brouiller' },
  { w: 'rédaction', n: 'n. f.', d: "Texte que l'on écrit soi-même sur un sujet donné.", e: "Le sujet de rédaction parlait des vacances.", s: 'composition, texte', f: 'rédiger, rédacteur' },
  { w: 'lacune', n: 'n. f.', d: "Ce qu'on ne sait pas ou qu'on a mal appris ; un trou dans ses connaissances.", e: "Elle travaille pour combler ses lacunes en conjugaison.", s: 'manque, faiblesse', c: 'acquis, point fort' },
  { w: 'redoubler', n: 'v.', d: "Refaire une année scolaire dans la même classe.", e: "Grâce à son travail, il n'a pas redoublé.", f: 'redoublement, redoublant, double' },
  { w: 'émulation', n: 'n. f.', d: "Envie de faire aussi bien ou mieux que les autres, qui pousse à progresser.", e: "Il règne une saine émulation dans notre classe.", s: 'compétition, rivalité positive' },
  { w: 'érudit', n: 'adj. / n. m.', d: "Qui a beaucoup appris et sait beaucoup de choses.", e: "Notre directeur est un homme érudit.", s: 'savant, cultivé', c: 'ignorant', f: 'érudition' },
  { w: 'discipliné', n: 'adj.', d: "Qui respecte les règles et obéit aux consignes.", e: "Les élèves disciplinés se mettent en rang sans bruit.", s: 'obéissant, sage', c: 'indiscipliné, turbulent', f: 'discipline, discipliner' }
]},

{ id: 'famille', titre: 'La famille et les relations', desc: "Les mots pour parler de la famille, de l'amitié et de la vie ensemble.", mots: [
  { w: 'aîné', n: 'adj. / n. m.', d: "L'enfant né le premier dans une famille ; le plus âgé.", e: "Mon frère aîné travaille à Abidjan.", c: 'cadet, benjamin', f: 'aînesse' },
  { w: 'cadet', n: 'n. m.', d: "Enfant né après l'aîné ; plus jeune qu'un autre.", e: "Ma sœur est ma cadette de deux ans.", c: 'aîné' },
  { w: 'benjamin', n: 'n. m.', d: "Le plus jeune enfant d'une famille ou d'un groupe.", e: "Koffi est le benjamin de la famille : il a cinq ans.", c: 'aîné' },
  { w: 'aïeul', n: 'n. m.', d: "Grand-père ; au pluriel « aïeux », les ancêtres.", e: "Nos aïeux cultivaient déjà cette terre.", s: 'ancêtre, grand-parent', c: 'descendant' },
  { w: 'descendant', n: 'n. m.', d: "Personne qui est née d'une autre (enfant, petit-enfant…).", e: "Il est le descendant d'un grand chef.", c: 'ancêtre', f: 'descendre, descendance' },
  { w: 'hospitalité', n: 'n. f.', d: "Fait d'accueillir chez soi avec gentillesse.", e: "Les villageois nous ont reçus avec beaucoup d'hospitalité.", s: 'accueil, bienveillance', f: 'hospitalier, hôte' },
  { w: 'solidarité', n: 'n. f.', d: "Fait de s'aider les uns les autres, de se sentir unis.", e: "Par solidarité, tout le quartier a aidé la famille sinistrée.", s: 'entraide, fraternité', c: 'égoïsme', f: 'solidaire, solide' },
  { w: 'entraide', n: 'n. f.', d: "Aide qu'on se donne les uns aux autres.", e: "L'entraide entre voisins est précieuse.", s: 'solidarité', f: 's\'entraider, aide, aider' },
  { w: 'complice', n: 'adj. / n.', d: "Qui s'entend très bien avec quelqu'un ; aussi, qui aide à faire une mauvaise action.", e: "Les deux sœurs sont très complices.", f: 'complicité' },
  { w: 'confident', n: 'n. m.', d: "Personne à qui l'on confie ses secrets.", e: "Mon cousin est mon confident.", f: 'confier, confidence, confidentiel' },
  { w: 'querelle', n: 'n. f.', d: "Dispute, désaccord avec des paroles vives.", e: "Une querelle a éclaté entre les deux voisins.", s: 'dispute, conflit', c: 'entente, réconciliation', f: 'se quereller, querelleur' },
  { w: 'se réconcilier', n: 'v.', d: "Redevenir amis après une dispute.", e: "Après la querelle, ils se sont réconciliés.", s: 'faire la paix', c: 'se fâcher, se brouiller', f: 'réconciliation' },
  { w: 'rivalité', n: 'n. f.', d: "Situation où deux personnes veulent la même chose et s'opposent.", e: "Une vieille rivalité oppose les deux équipes.", s: 'concurrence, compétition', c: 'entente', f: 'rival, rivaliser' },
  { w: 'déférence', n: 'n. f.', d: "Grand respect, surtout envers une personne âgée ou importante.", e: "On salue les anciens avec déférence.", s: 'respect, considération', c: 'insolence, irrespect' },
  { w: 'cohabiter', n: 'v.', d: "Vivre ensemble dans un même lieu.", e: "Trois générations cohabitent dans cette cour.", f: 'cohabitation, habiter, habitant' }
]},

{ id: 'sentiments', titre: 'Les sentiments et le caractère', desc: "Les mots pour décrire ce qu'on ressent et comment sont les personnes.", mots: [
  { w: 'allégresse', n: 'n. f.', d: "Très grande joie, qui se voit et s'entend.", e: "Les supporteurs ont accueilli la victoire avec allégresse.", s: 'joie, euphorie', c: 'tristesse, chagrin' },
  { w: 'mélancolie', n: 'n. f.', d: "Tristesse douce et vague, sans raison précise.", e: "En pensant à son village, il fut pris de mélancolie.", s: 'nostalgie, tristesse', c: 'gaieté', f: 'mélancolique' },
  { w: 'angoisse', n: 'n. f.', d: "Grande inquiétude qui serre le cœur.", e: "Avant les résultats, l'angoisse l'empêchait de dormir.", s: 'anxiété, peur', c: 'sérénité, calme', f: 'angoissé, angoisser' },
  { w: 'amertume', n: 'n. f.', d: "Tristesse mêlée de déception et de rancœur.", e: "Il a parlé de son échec avec amertume.", s: 'déception, aigreur', c: 'satisfaction', f: 'amer' },
  { w: 'enthousiasme', n: 'n. m.', d: "Grande joie et forte envie de faire quelque chose.", e: "Les élèves ont accueilli le projet avec enthousiasme.", s: 'entrain, ardeur', c: 'indifférence', f: 'enthousiaste, enthousiasmer' },
  { w: 'rancune', n: 'n. f.', d: "Souvenir d'une offense qu'on ne pardonne pas.", e: "Elle ne garde jamais de rancune.", s: 'ressentiment', c: 'pardon', f: 'rancunier' },
  { w: 'jalousie', n: 'n. f.', d: "Sentiment de celui qui veut ce que les autres ont.", e: "La jalousie l'a poussé à mentir.", s: 'envie', f: 'jaloux, jalouser' },
  { w: 'humble', n: 'adj.', d: "Qui ne se vante pas, qui reste simple malgré ses qualités.", e: "Malgré son succès, le champion est resté humble.", s: 'modeste', c: 'orgueilleux, vaniteux', f: 'humilité, humblement' },
  { w: 'orgueilleux', n: 'adj.', d: "Qui se croit supérieur aux autres.", e: "Le lièvre orgueilleux a perdu la course.", s: 'vaniteux, prétentieux', c: 'humble, modeste', f: 'orgueil' },
  { w: 'généreux', n: 'adj.', d: "Qui aime donner et partager.", e: "Ma tante est généreuse : elle partage tout.", s: 'large, bon', c: 'avare, égoïste', f: 'générosité, généreusement' },
  { w: 'avare', n: 'adj. / n.', d: "Qui garde son argent et n'aime pas dépenser ni donner.", e: "L'avare cache ses pièces sous son lit.", s: 'radin (familier)', c: 'généreux', f: 'avarice' },
  { w: 'timide', n: 'adj.', d: "Qui manque d'assurance et n'ose pas parler ou agir devant les autres.", e: "Trop timide, elle n'a pas levé la main.", s: 'réservé', c: 'audacieux, sûr de soi', f: 'timidité, timidement' },
  { w: 'téméraire', n: 'adj.', d: "Qui est courageux jusqu'à prendre des risques inutiles.", e: "Ce nageur téméraire a traversé la lagune.", s: 'imprudent, audacieux', c: 'prudent, craintif', f: 'témérité' },
  { w: 'susceptible', n: 'adj.', d: "Qui se vexe facilement.", e: "Ne te moque pas de lui, il est très susceptible.", s: 'sensible, ombrageux', f: 'susceptibilité' },
  { w: 'serein', n: 'adj.', d: "Calme, tranquille, sans inquiétude.", e: "Bien préparée, elle est arrivée sereine à l'examen.", s: 'calme, paisible', c: 'anxieux, agité', f: 'sérénité, sereinement' }
]},

{ id: 'sante', titre: 'Le corps et la santé', desc: "Les mots pour parler de la maladie, des soins et de l'hygiène.", mots: [
  { w: 'épidémie', n: 'n. f.', d: "Maladie qui touche en même temps beaucoup de personnes.", e: "Une épidémie de rougeole a frappé la région.", f: 'épidémique' },
  { w: 'vaccin', n: 'n. m.', d: "Produit qui protège contre une maladie.", e: "Le vaccin contre la fièvre jaune est obligatoire.", f: 'vacciner, vaccination' },
  { w: 'symptôme', n: 'n. m.', d: "Signe qui montre qu'on est malade (fièvre, toux…).", e: "La fièvre est un symptôme du paludisme.", s: 'signe' },
  { w: 'guérison', n: 'n. f.', d: "Retour à la santé après une maladie.", e: "Nous lui souhaitons une prompte guérison.", c: 'rechute', f: 'guérir, guérisseur' },
  { w: 'fébrile', n: 'adj.', d: "Qui a de la fièvre ; aussi, très agité, nerveux.", e: "L'enfant fébrile restait couché.", s: 'fiévreux, agité', c: 'calme', f: 'fièvre' },
  { w: 'contagieux', n: 'adj.', d: "Qui se transmet d'une personne à une autre.", e: "La grippe est une maladie contagieuse.", s: 'transmissible', f: 'contagion' },
  { w: 'hygiène', n: 'n. f.', d: "Ensemble des gestes de propreté qui protègent la santé.", e: "Se laver les mains est une règle d'hygiène.", s: 'propreté', f: 'hygiénique' },
  { w: 'carence', n: 'n. f.', d: "Manque d'un élément important pour le corps.", e: "Une carence en fer rend fatigué.", s: 'manque, insuffisance', c: 'excès' },
  { w: 'robuste', n: 'adj.', d: "Fort, solide, en bonne santé.", e: "Le pêcheur a des bras robustes.", s: 'vigoureux, costaud', c: 'chétif, fragile', f: 'robustesse' },
  { w: 'chétif', n: 'adj.', d: "Faible, maigre, de petite santé.", e: "Le chiot chétif ne pouvait pas courir.", s: 'malingre, fragile', c: 'robuste, vigoureux' },
  { w: 'convalescence', n: 'n. f.', d: "Période où l'on reprend des forces après une maladie.", e: "Pendant sa convalescence, il reste à la maison.", f: 'convalescent' },
  { w: 'diagnostic', n: 'n. m.', d: "Ce que le médecin découvre en examinant un malade : le nom de la maladie.", e: "Le médecin a posé son diagnostic.", f: 'diagnostiquer' },
  { w: 'paludisme', n: 'n. m.', d: "Maladie transmise par la piqûre de certains moustiques.", e: "La moustiquaire protège du paludisme.", s: 'malaria' },
  { w: 'malnutrition', n: 'n. f.', d: "Mauvaise alimentation : on ne mange pas assez ou pas assez varié.", e: "La malnutrition freine la croissance des enfants.", f: 'nutrition, nourrir' },
  { w: 'ordonnance', n: 'n. f.', d: "Papier sur lequel le médecin écrit les médicaments à prendre.", e: "Le pharmacien lit l'ordonnance.", f: 'ordonner' }
]}
);
