// Parcours de grammaire — d’après « سلسلة تعليم اللغة العربية » (Université Imam Muhammad ibn Saoud).
// Chaque leçon suit le livre : texte, analyse, règle (texte arabe du livre), puis exercices tirés des exercices du livre.
// t : type d’un mot (i = اسم, f = فعل, h = حرف)
var GRAMMAIRE = {
 livres: [
  { id: "n1", ar: "التَّرَاكِيبُ", fr: "Structures", niveau: 1, struct: true },
  { id: "c1", ar: "تَكْمِلَةٌ", fr: "Compléments", niveau: 1 },
  { id: "n2", ar: "النَّحْوُ", fr: "Naḥw", niveau: 2 },
  { id: "s2", ar: "الصَّرْفُ", fr: "Ṣarf", niveau: 2 },
  { id: "c2", ar: "تَكْمِلَةٌ", fr: "Compléments", niveau: 2 },
  { id: "n3", ar: "النَّحْوُ", fr: "Naḥw", niveau: 3 },
  { id: "s3", ar: "الصَّرْفُ", fr: "Ṣarf", niveau: 3 },
  { id: "c3", ar: "تَكْمِلَةٌ", fr: "Compléments", niveau: 3 },
  { id: "n4", ar: "النَّحْوُ", fr: "Naḥw", niveau: 4 },
  { id: "s4", ar: "الصَّرْفُ", fr: "Ṣarf", niveau: 4 },
  { id: "c4", ar: "تَكْمِلَةٌ", fr: "Compléments", niveau: 4 }
 ],
 lecons: [
  {
   id: "n2-1", livre: "n2", unite: 1, num: 1,
   ar: "الْكَلِمَةُ وَأَنْوَاعُهَا",
   fr: "Le mot et ses trois types",
   resume: "Nom, verbe ou particule : savoir reconnaître la nature de chaque mot arabe.",
   texte: {
    titre: "عَامٌ جَدِيدٌ",
    ar: "خَرَجَ سَعِيدٌ فِي الصَّبَاحِ مِنْ بَيْتِهِ، وَذَهَبَ إِلَى مَعْهَدِهِ. وَهُوَ مَعْهَدٌ كَبِيرٌ حَوْلَهُ حَدِيقَةٌ وَاسِعَةٌ، فِيهَا أَشْجَارٌ كَثِيرَةٌ، وَأَنْهَارٌ جَمِيلَةٌ. وَفِي الْمَعْهَدِ كَثِيرٌ مِنَ الطَّلَبَةِ الَّذِينَ يَتَعَلَّمُونَ اللُّغَةَ الْعَرَبِيَّةَ. وَحِينَمَا قَابَلَ سَعِيدٌ زُمَلَاءَهُ صَافَحَهُمْ وَاحِدًا وَاحِدًا، وَقَالَ لَهُمْ: كُلُّ عَامٍ وَأَنْتُمْ بِخَيْرٍ.",
    fr: "Saïd est sorti de chez lui le matin et il est allé à son institut. C’est un grand institut entouré d’un vaste jardin, où il y a beaucoup d’arbres et de beaux cours d’eau. Dans l’institut, il y a beaucoup d’étudiants qui apprennent la langue arabe. Quand Saïd a rencontré ses camarades, il leur a serré la main un par un et leur a dit : « Bonne année à vous ! »",
    note: "Texte de la leçon, légèrement abrégé."
   },
   analyse: [
    { mot: "خَرَجَ", t: "f", ar: "لِأَنَّهَا كَلِمَةٌ تَدُلُّ عَلَى عَمَلٍ حَدَثَ فِي الزَّمَنِ الْمَاضِي", fr: "Car c’est un mot qui indique une action faite dans le passé." },
    { mot: "سَعِيدٌ", t: "i", ar: "لِأَنَّهَا كَلِمَةٌ سُمِّيَ بِهَا شَخْصٌ", fr: "Car c’est un mot par lequel on nomme une personne." },
    { mot: "فِي", t: "h", ar: "لِأَنَّهَا كَلِمَةٌ لَا يَظْهَرُ مَعْنَاهَا إِلَّا إِذَا كَانَتْ مَعَ غَيْرِهَا", fr: "Car c’est un mot dont le sens n’apparaît qu’avec d’autres mots." }
   ],
   regles: [
    { ar: "الْكَلِمَةُ لَفْظٌ يَتَأَلَّفُ مِنْ بَعْضِ حُرُوفِ الْهِجَاءِ، مِثْلُ: خَرَجَ - سَعِيدٌ - فِي؛ وَأَحْيَانًا تَكُونُ الْكَلِمَةُ حَرْفًا وَاحِدًا، مِثْلُ: الْوَاوِ.",
      fr: "Le mot (kalima) est un énoncé formé de quelques lettres de l’alphabet, comme : « il est sorti », « Saïd », « dans ». Parfois, le mot n’est qu’une seule lettre, comme le wāw (« et »)." },
    { ar: "الْكَلِمَةُ ثَلَاثَةُ أَنْوَاعٍ: اسْمٌ، وَفِعْلٌ، وَحَرْفٌ.",
      fr: "Il y a trois types de mots : le nom (ism), le verbe (fiʿl) et la particule (ḥarf)." },
    { ar: "الِاسْمُ كَلِمَةٌ يُسَمَّى بِهَا شَخْصٌ أَوْ شَيْءٌ آخَرُ، مِثْلُ: سَعِيدٌ - بَيْتٌ - حَدِيقَةٌ.",
      fr: "Le nom (ism) est un mot par lequel on nomme une personne ou une autre chose, comme : « Saïd », « une maison », « un jardin »." },
    { ar: "الْفِعْلُ كَلِمَةٌ تَدُلُّ عَلَى عَمَلٍ حَدَثَ فِي الزَّمَنِ الْمَاضِي أَوِ الْحَاضِرِ أَوِ الْمُسْتَقْبَلِ، مِثْلُ: خَرَجَ - ذَهَبَ - يَتَعَلَّمُ.",
      fr: "Le verbe (fiʿl) est un mot qui indique une action faite dans le passé, le présent ou le futur, comme : « il est sorti », « il est allé », « il apprend »." },
    { ar: "الْحَرْفُ كَلِمَةٌ يَظْهَرُ مَعْنَاهَا مَعَ غَيْرِهَا مِنَ الْكَلِمَاتِ، مِثْلُ: إِلَى - وَ - فِي.",
      fr: "La particule (ḥarf) est un mot dont le sens n’apparaît qu’avec d’autres mots, comme : « vers », « et », « dans »." }
   ],
   pieges: [
    "Les adjectifs sont des noms : en grammaire arabe, « grand » (كَبِيرٌ) ou « belle » (جَمِيلَةٌ) sont des ism, pas une catégorie à part comme en français.",
    "Certains mots arabes s’écrivent collés : dans وَذَهَبَ (« et il est allé »), il y a deux mots, la particule وَ puis le verbe ذَهَبَ."
   ],
   // Exercices
   classer: [
    { p: "خَرَجَ سَعِيدٌ فِي الصَّبَاحِ", k: 0, t: "f", fr: "Saïd est sorti le matin." },
    { p: "خَرَجَ سَعِيدٌ فِي الصَّبَاحِ", k: 1, t: "i", fr: "Saïd est sorti le matin." },
    { p: "خَرَجَ سَعِيدٌ فِي الصَّبَاحِ", k: 2, t: "h", fr: "Saïd est sorti le matin." },
    { p: "خَرَجَ سَعِيدٌ فِي الصَّبَاحِ", k: 3, t: "i", fr: "Saïd est sorti le matin." },
    { p: "ذَهَبَ سَعِيدٌ إِلَى الْمَعْهَدِ", k: 0, t: "f", fr: "Saïd est allé à l’institut." },
    { p: "ذَهَبَ سَعِيدٌ إِلَى الْمَعْهَدِ", k: 2, t: "h", fr: "Saïd est allé à l’institut." },
    { p: "الْمَعْهَدُ كَبِيرٌ", k: 1, t: "i", fr: "L’institut est grand.", why: "Un adjectif est un ism en arabe." },
    { p: "الْأَنْهَارُ جَمِيلَةٌ", k: 1, t: "i", fr: "Les cours d’eau sont beaux.", why: "Un adjectif est un ism en arabe." },
    { p: "يَتَعَلَّمُ الطَّلَبَةُ اللُّغَةَ الْعَرَبِيَّةَ", k: 0, t: "f", fr: "Les étudiants apprennent la langue arabe.", why: "Verbe au présent : il indique une action qui a lieu maintenant." },
    { p: "يَتَعَلَّمُ الطَّلَبَةُ اللُّغَةَ الْعَرَبِيَّةَ", k: 1, t: "i", fr: "Les étudiants apprennent la langue arabe." },
    { p: "قَابَلَ سَعِيدٌ الزُّمَلَاءَ", k: 0, t: "f", fr: "Saïd a rencontré les camarades." },
    { p: "تَقَعُ الْمَمْلَكَةُ الْعَرَبِيَّةُ السُّعُودِيَّةُ فِي آسْيَا", k: 0, t: "f", fr: "Le royaume d’Arabie saoudite se trouve en Asie." },
    { p: "تَقَعُ الْمَمْلَكَةُ الْعَرَبِيَّةُ السُّعُودِيَّةُ فِي آسْيَا", k: 4, t: "h", fr: "Le royaume d’Arabie saoudite se trouve en Asie." },
    { p: "تَقَعُ الْمَمْلَكَةُ الْعَرَبِيَّةُ السُّعُودِيَّةُ فِي آسْيَا", k: 5, t: "i", fr: "Le royaume d’Arabie saoudite se trouve en Asie." },
    { p: "عَادَ إِسْمَاعِيلُ مِنْ بَاكِسْتَانَ", k: 2, t: "h", fr: "Ismaïl est revenu du Pakistan." },
    { p: "حَجَّ صَالِحٌ وَ إِبْرَاهِيمُ", k: 2, t: "h", fr: "Sālih et Ibrahim ont fait le pèlerinage.", why: "Le wāw est un mot d’une seule lettre : une particule." },
    { p: "سَيُسَافِرُ خَالِدٌ غَدًا", k: 0, t: "f", fr: "Khalid partira en voyage demain.", why: "Verbe au futur : une action qui aura lieu plus tard." }
   ],
   toucher: [
    { p: ["خَرَجَ", "سَعِيدٌ", "فِي", "الصَّبَاحِ", "مِنْ", "الْبَيْتِ"], t: ["f", "i", "h", "i", "h", "i"], fr: "Saïd est sorti de la maison le matin." },
    { p: ["ذَهَبَ", "الْمُمَرِّضُ", "إِلَى", "الْبَيْتِ"], t: ["f", "i", "h", "i"], fr: "L’infirmier est allé à la maison." },
    { p: ["يُصَلِّي", "الْمُسْلِمُونَ", "فِي", "الْمَسَاجِدِ"], t: ["f", "i", "h", "i"], fr: "Les musulmans prient dans les mosquées." },
    { p: ["تَوَضَّأَ", "هِشَامٌ", "ثُمَّ", "صَلَّى"], t: ["f", "i", "h", "f"], fr: "Hichām a fait ses ablutions, puis il a prié." },
    { p: ["نَظَرَ", "الْوَالِدُ", "إِلَى", "الصُّورَةِ"], t: ["f", "i", "h", "i"], fr: "Le père a regardé l’image." }
   ],
   completer: [
    { q: "___ عَلِيٌّ بِالطَّائِرَةِ", o: ["سَافَرَ", "كَتَبَ", "نَظَرَ"], c: 0, t: "f", fr: "Ali a voyagé en avion." },
    { q: "نَحْنُ ___ فِي الْحَدِيقَةِ", o: ["تَخْرُجُ", "نَجْلِسُ", "تَرْكَبُ"], c: 1, t: "f", fr: "Nous nous asseyons dans le jardin." },
    { q: "___ الطِّفْلُ الْحَلِيبَ", o: ["أَكَلَ", "قَامَ", "شَرِبَ"], c: 2, t: "f", fr: "L’enfant a bu le lait." },
    { q: "___ إِبْرَاهِيمُ رِسَالَةً", o: ["يَكْتُبُ", "يَأْكُلُ", "يَلْعَبُ"], c: 0, t: "f", fr: "Ibrahim écrit une lettre." },
    { q: "أَنْتَ ___ الْقُرْآنَ الْكَرِيمَ", o: ["تَذْهَبُ", "تُسَافِرُ", "تَحْفَظُ"], c: 2, t: "f", fr: "Tu apprends par cœur le Noble Coran." },
    { q: "___ الْمُسْلِمُ صَدِيقَهُ", o: ["يَتَنَاوَلُ", "يَنْصَحُ", "يَشْرَبُ"], c: 1, t: "f", fr: "Le musulman conseille son ami." },
    { q: "أَنَا ___ عَلَى السَّرِيرِ", o: ["أَنَامُ", "أَتَحَدَّثُ", "أُذَاكِرُ"], c: 0, t: "f", fr: "Je dors sur le lit." },
    { q: "___ الطَّبِيبُ الْمَرِيضَ", o: ["يَقْرَأُ", "يَلْبَسُ", "يَفْحَصُ"], c: 2, t: "f", fr: "Le médecin examine le malade." },
    { q: "___ سَعِيدٌ زُمَلَاءَهُ", o: ["سَافَرَ", "حَضَرَ", "صَافَحَ"], c: 2, t: "f", fr: "Saïd a serré la main à ses camarades." },
    { q: "___ الْمُسْلِمُونَ اللُّغَةَ الْعَرَبِيَّةَ", o: ["يَتَعَلَّمُ", "يَلْعَبُ", "يَمْشِي"], c: 0, t: "f", fr: "Les musulmans apprennent la langue arabe." },
    { q: "الْغُرْفَةُ ___", o: ["صَغِيرٌ", "كَبِيرٌ", "وَاسِعَةٌ"], c: 2, t: "i", fr: "La pièce est spacieuse.", why: "« La pièce » est féminin : seul وَاسِعَةٌ, au féminin, convient." },
    { q: "الْقِطَارُ ___", o: ["مُفِيدَةٌ", "سَرِيعٌ", "طَوِيلَةٌ"], c: 1, t: "i", fr: "Le train est rapide.", why: "« Le train » est masculin : seul سَرِيعٌ convient." },
    { q: "السَّيَّارَةُ ___", o: ["جَالِسَةٌ", "جَدِيدَةٌ", "وَاقِفٌ"], c: 1, t: "i", fr: "La voiture est neuve." },
    { q: "___ جَدِيدٌ", o: ["السَّاعَةُ", "الْمَنْزِلُ", "الْقَهْوَةُ"], c: 1, t: "i", fr: "La maison est neuve.", why: "جَدِيدٌ est au masculin : il faut un nom masculin." },
    { q: "___ غَالِيَةٌ", o: ["الْبَقَّالُ", "الْعَامِلُ", "السَّيَّارَةُ"], c: 2, t: "i", fr: "La voiture est chère.", why: "غَالِيَةٌ est au féminin : il faut un nom féminin." },
    { q: "الشَّارِعُ ___", o: ["وَاسِعٌ", "نَظِيفَةٌ", "سَرِيعَةٌ"], c: 0, t: "i", fr: "La rue est large." },
    { q: "جَلَسْتُ ___ الْكُرْسِيِّ", o: ["مِنْ", "عَلَى", "فِي"], c: 1, t: "h", fr: "Je me suis assis sur la chaise." },
    { q: "نَظَرَ الْوَالِدُ ___ الصُّورَةِ", o: ["إِلَى", "بِـ", "عَلَى"], c: 0, t: "h", fr: "Le père a regardé l’image." },
    { q: "عَادَ إِسْمَاعِيلُ ___ بَاكِسْتَانَ", o: ["ثُمَّ", "فِي", "مِنْ"], c: 2, t: "h", fr: "Ismaïl est revenu du Pakistan." },
    { q: "تَوَضَّأَ هِشَامٌ ___ صَلَّى", o: ["فِي", "لِـ", "ثُمَّ"], c: 2, t: "h", fr: "Hichām a fait ses ablutions, puis il a prié." },
    { q: "خَرَجَ الطَّبِيبُ ___ الْمُسْتَشْفَى", o: ["فِي", "بِـ", "مِنَ"], c: 2, t: "h", fr: "Le médecin est sorti de l’hôpital." },
    { q: "يُصَلِّي الْمُسْلِمُونَ ___ الْمَسَاجِدِ", o: ["فِي", "إِلَى", "عَنْ"], c: 0, t: "h", fr: "Les musulmans prient dans les mosquées." },
    { q: "يَتَّجِهُ الْمُسْلِمُ ___ الْكَعْبَةِ", o: ["إِلَى", "عَنْ", "فِي"], c: 0, t: "h", fr: "Le musulman se tourne vers la Kaaba." }
   ],
   definir: [
    { q: "كَلِمَةٌ يُسَمَّى بِهَا شَخْصٌ أَوْ شَيْءٌ آخَرُ", fr: "Un mot par lequel on nomme une personne ou une autre chose", t: "i" },
    { q: "كَلِمَةٌ تَدُلُّ عَلَى عَمَلٍ حَدَثَ فِي الزَّمَنِ الْمَاضِي أَوِ الْحَاضِرِ أَوِ الْمُسْتَقْبَلِ", fr: "Un mot qui indique une action faite dans le passé, le présent ou le futur", t: "f" },
    { q: "كَلِمَةٌ يَظْهَرُ مَعْنَاهَا مَعَ غَيْرِهَا مِنَ الْكَلِمَاتِ", fr: "Un mot dont le sens n’apparaît qu’avec d’autres mots", t: "h" }
   ]
  }
 ],
};
/* Aides pour les fichiers de leçons (data/gram/*.js).
   GQ : question à choix — o[0] est la bonne réponse (l’ordre est mélangé à l’affichage).
        Dans q : [[mot]] = mot mis en couleur, ___ = mot à trouver.
   GT : toucher les mots — a = positions (à partir de 0) des mots à toucher. */
function GQ(h,q,o,fr,w){return{k:"q",h:h,q:q,o:o,fr:fr,w:w}}
function GT(h,p,a,fr,w){return{k:"t",h:h,p:p,a:a,fr:fr,w:w}}
function GL(l){l.regles=l.regles||(l.r||[]).map(function(x){return{ar:x[0],fr:x[1]}});GRAMMAIRE.lecons.push(l)}
