// Niveau 1 — Structures (التَّرَاكِيبُ النَّحْوِيَّةُ وَالصَّرْفِيَّةُ) du livre d’expression (كتاب التعبير، المستوى الأول).
// Le niveau 1 n’a pas de livre de grammaire : chaque leçon du livre d’expression présente ses structures dans un encadré.
// Les structures et leurs exemples viennent du livre ; l’explication est rédigée par Nakhla, simple, pour préparer le naḥw et le ṣarf du niveau 2.
(function(){
var CH="Choisissez le mot qui complète la phrase";
var L=function(o){o.livre="n1";GL(o)};

L({id:"n1-1",unite:1,num:1,ar:"أَنْتُمَا تَسَلَّمْتُمَا التَّذَاكِرَ",fr:"Les pronoms et le verbe accompli",res:"Le verbe change selon la personne : -tu, -ta, -tumâ, -û…",
r:[["الْفِعْلُ الْمَاضِي يَتَغَيَّرُ آخِرُهُ بِحَسَبِ الضَّمِيرِ: أَنَا تَسَلَّمْتُ، أَنْتَ تَسَلَّمْتَ، أَنْتُمَا تَسَلَّمْتُمَا، أَنْتُمْ تَسَلَّمْتُمْ، أَنْتُنَّ تَسَلَّمْتُنَّ، هُوَ تَسَلَّمَ، هُمَا تَسَلَّمَا، هُمْ تَسَلَّمُوا، هُنَّ تَسَلَّمْنَ.","La fin du verbe accompli change selon le pronom. Dans l’ordre de l’exemple arabe : « j’ai reçu, tu as reçu, vous deux avez reçu, vous avez reçu (hommes), vous avez reçu (femmes), il a reçu, eux deux ont reçu, ils ont reçu, elles ont reçu »."],
["يَتَّصِلُ بِالْفِعْلِ ضَمِيرُ الْمَفْعُولِ، مِثْلُ: نَعَمْ، تَسَلَّمْتُهَا (= تَسَلَّمْتُ التَّذَاكِرَ).","Le complément peut être un pronom attaché à la fin du verbe : « Oui, je les ai reçus » (les billets)."],
["«لَمْ» + الْمُضَارِعِ = نَفْيُ الْمَاضِي: مَحْمُودٌ لَمْ يَتَسَلَّمِ التَّذَاكِرَ.","lam + inaccompli = négation du passé : « Maḥmûd n’a pas reçu les billets »."]],
x:[["[[أَنْتُمَا]] [[تَسَلَّمْتُمَا]] تَذَاكِرَ السَّفَرِ.","Vous deux avez reçu les billets de voyage."],["نَعَمْ، [[تَسَلَّمْتُهَا]].","Oui, je les ai reçus."],["مَحْمُودٌ [[لَمْ يَتَسَلَّمِ]] التَّذَاكِرَ.","Maḥmûd n’a pas reçu les billets."],["نَعَمْ، حَجَزْتُ [[لَهُ]].","Oui, j’ai réservé pour lui."]],
p:[{t:"L’arabe a des pronoms pour « vous deux » et « eux deux » : ils n’existent pas en français.",x:[["أَنْتُمَا", "vous deux"], ["هُمَا", "eux deux (ou elles deux)"]]}],
ex:[GQ(CH,"أَنْتُمَا ___ التَّذَاكِرَ.",["تَسَلَّمْتُمَا","تَسَلَّمْتُمْ","تَسَلَّمَا"],"Vous deux avez reçu les billets."),
GQ(CH,"هُمْ ___ جَوَازَاتِ السَّفَرِ.",["تَسَلَّمُوا","تَسَلَّمْنَ","تَسَلَّمَا"],"Ils ont reçu les passeports."),
GQ(CH,"هُنَّ ___ التَّأْشِيرَةَ.",["اسْتَخْرَجْنَ","اسْتَخْرَجُوا","اسْتَخْرَجَتَا"],"Elles ont obtenu le visa."),
GQ(CH,"أَنَا ___ لِأَخِي.",["حَجَزْتُ","حَجَزَ","حَجَزْنَا"],"J’ai réservé pour mon frère."),
GQ("Que signifie le mot en couleur ?","نَعَمْ، [[تَسَلَّمْتُهَا]].",["je l’ai reçue / je les ai reçus","elle a reçu","tu l’as reçue"],"Oui, je les ai reçus."),
GQ(CH,"مَحْمُودٌ لَمْ ___ التَّذَاكِرَ.",["يَتَسَلَّمِ","تَسَلَّمَ","يَتَسَلَّمُونَ"],"Maḥmûd n’a pas reçu les billets."),
GQ(CH,"___ تَسَلَّمْتُنَّ التَّذَاكِرَ.",["أَنْتُنَّ","أَنْتُمْ","هُنَّ"],"Vous (femmes) avez reçu les billets.")]});

L({id:"n1-2",unite:1,num:2,ar:"تَسَلَّمَ - أَكْمَلَ - اسْتَخْرَجَ",fr:"Verbes de 4, 5 et 6 lettres",res:"Accompli, inaccompli et impératif de verbes plus longs.",
r:[["مِنَ الْأَفْعَالِ مَا يَتَكَوَّنُ مَاضِيهِ مِنْ أَرْبَعَةِ أَحْرُفٍ (رُبَاعِيٌّ)، مِثْلُ: أَكْمَلَ / يُكْمِلُ / أَكْمِلْ، أَوْ مِنْ خَمْسَةٍ (خُمَاسِيٌّ)، مِثْلُ: تَسَلَّمَ / يَتَسَلَّمُ، أَوْ مِنْ سِتَّةٍ (سُدَاسِيٌّ)، مِثْلُ: اسْتَخْرَجَ / يَسْتَخْرِجُ / اسْتَخْرِجْ.","Certains verbes ont un accompli de quatre lettres (rubâʿî), comme « terminer » ; de cinq (khumâsî), comme « recevoir » ; ou de six (sudâsî), comme « faire établir (un document) ». L’exemple arabe donne pour chacun l’accompli, l’inaccompli et l’impératif."],
["لِلسُّؤَالِ عَنِ الْوَقْتِ نَقُولُ: مَتَى + الْفِعْلِ، مِثْلُ: مَتَى تُقْلِعُ الطَّائِرَةُ؟","Pour demander le moment : matâ + verbe : « Quand l’avion décolle-t-il ? »"]],
x:[["[[مَتَى]] تُقْلِعُ الطَّائِرَةُ؟","Quand l’avion décolle-t-il ?"],["[[أَكْمِلْ]] إِجْرَاءَاتِ السَّفَرِ.","Termine les formalités du voyage."],["[[اسْتَخْرِجْ]] جَوَازَ السَّفَرِ.","Fais établir ton passeport."]],
p:["Bonne nouvelle : ces verbes longs sont très réguliers. Au niveau 2 (ṣarf), on apprend exactement comment former leur inaccompli et leur impératif."],
ex:[GQ("Combien de lettres a l’accompli de ce verbe ?","[[أَكْمَلَ]]",["quatre","cinq","six"],"Il a terminé."),
GQ("Combien de lettres a l’accompli de ce verbe ?","[[اسْتَخْرَجَ]]",["six","cinq","quatre"],"Il a obtenu (un document)."),
GQ("Quel est l’inaccompli de ce verbe ?","أَكْمَلَ",["يُكْمِلُ","يَكْمُلُ","يَتَكَمَّلُ"],""),
GQ("Quel est l’inaccompli de ce verbe ?","تَسَلَّمَ",["يَتَسَلَّمُ","يُسَلِّمُ","يَسْلَمُ"],""),
GQ("Quel est l’impératif de ce verbe ?","اسْتَخْرَجَ",["اسْتَخْرِجْ","يَسْتَخْرِجُ","اخْرُجْ"],""),
GQ(CH,"___ تُقْلِعُ الطَّائِرَةُ؟ – بَعْدَ سَاعَةٍ.",["مَتَى","أَيْنَ","كَمْ"],"Quand l’avion décolle-t-il ? – Dans une heure."),
GQ(CH,"يَا خَالِدُ، ___ إِجْرَاءَاتِ السَّفَرِ.",["أَكْمِلْ","أَكْمَلَ","يُكْمِلُ"],"Khâlid, termine les formalités du voyage.")]});

L({id:"n1-3",unite:1,num:3,ar:"مَعِي حَقَائِبُ - ذَهَبَ / ذَاهِبٌ",fr:"« J’ai », le nombre, et celui qui fait l’action",res:"maʿî, un nombre + nom, et fâʿil (dhâhib).",
r:[["لِلتَّعْبِيرِ عَنِ الْمِلْكِ أَوِ الْمُصَاحَبَةِ نَقُولُ: مَعِي، مَعَكَ، مَعَهُ…، مِثْلُ: مَعِي حَقَائِبُ.","Pour dire « j’ai (avec moi) », « tu as », « il a »…, on emploie « avec » suivi d’un pronom : « J’ai des valises »."],
["بَعْدَ الْعَدَدِ يَأْتِي الْمَعْدُودُ، مِثْلُ: ادْفَعْ خَمْسِينَ دُولَارًا.","Après un nombre vient l’objet compté : « Paie cinquante dollars »."],
["مِنَ الْفِعْلِ «ذَهَبَ» نَأْخُذُ «ذَاهِبٌ»: اسْمٌ يَدُلُّ عَلَى مَنْ يَقُومُ بِالْفِعْلِ.","Du verbe « aller », on tire un nom qui désigne celui qui fait l’action : « celui qui va »."]],
x:[["[[مَعِي]] حَقَائِبُ.","J’ai des valises."],["ادْفَعْ [[خَمْسِينَ]] دُولَارًا.","Paie cinquante dollars."],["أَنَا [[ذَاهِبٌ]] إِلَى الْمَطَارِ.","Je vais à l’aéroport."]],
p:[{t:"Ce nom est un participe : « je suis allant » se traduit en français par un présent, « je vais » ou « je suis en route ».",x:[["أَنَا ذَاهِبٌ.", "Je vais (litt. « je suis allant »)."]]}],
ex:[GQ(CH,"___ حَقَائِبُ كَثِيرَةٌ.",["مَعِي","أَنَا","فِي"],"J’ai beaucoup de valises."),
GQ(CH,"هَلْ ___ جَوَازُ السَّفَرِ يَا أَحْمَدُ؟",["مَعَكَ","مَعِي","مَعَهُ"],"As-tu ton passeport, Aḥmad ?"),
GQ(CH,"أَنَا ___ إِلَى الْمَطَارِ.",["ذَاهِبٌ","ذَهَبَ","اذْهَبْ"],"Je vais à l’aéroport."),
GQ(CH,"ادْفَعْ خَمْسِينَ ___.",["دُولَارًا","دُولَارٌ","دُولَارَاتٍ"],"Paie cinquante dollars."),
GQ("« Aller » donne « celui qui va ». Que donne ce verbe (« écrire ») ?","كَتَبَ",["كَاتِبٌ","مَكْتُوبٌ","كِتَابٌ"],"Celui qui écrit."),
GQ("Que veut dire cette phrase ?","مَعَهُ حَقِيبَةٌ.",["il a une valise","j’ai une valise","avec une valise"],"")]});

L({id:"n1-4",unite:2,num:4,ar:"مِنْ أَيْنَ؟ إِلَى أَيْنَ؟ - يُمْكِنُكَ أَنْ…",fr:"D’où ? Où ? – Tu peux…",res:"Demander la provenance et la destination ; exprimer la possibilité.",
r:[["لِلسُّؤَالِ عَنِ الْمَكَانِ الَّذِي جَاءَ مِنْهُ الشَّخْصُ: مِنْ أَيْنَ؟ وَلِلسُّؤَالِ عَنِ الْمَكَانِ الَّذِي يَذْهَبُ إِلَيْهِ: إِلَى أَيْنَ؟","Pour demander d’où vient quelqu’un : « d’où ? » ; pour demander où il va : « vers où ? »."],
["«يُمْكِنُكَ أَنْ تَخْرُجَ» = «يُمْكِنُكَ الْخُرُوجُ»: بَعْدَ «يُمْكِنُ» يَأْتِي «أَنْ» + الْفِعْلِ، أَوِ الْمَصْدَرُ.","Les deux phrases de l’exemple veulent dire « tu peux sortir » : après « il t’est possible », on met an + verbe, ou le nom d’action (maṣdar)."],
["مِنَ الْفِعْلِ «يَتَّجِهُ» نَأْخُذُ «مُتَّجِهٌ».","Du verbe « se diriger », on tire un nom : « qui se dirige »."]],
x:[["[[مِنْ أَيْنَ]] أَنْتَ قَادِمٌ؟","D’où viens-tu ?"],["[[إِلَى أَيْنَ]] هُوَ مُسَافِرٌ؟","Où part-il en voyage ?"],["[[يُمْكِنُكَ]] أَنْ تَخْرُجَ.","Tu peux sortir."]],
ex:[GQ(CH,"___ أَنْتَ قَادِمٌ؟ – مِنْ جِدَّةَ.",["مِنْ أَيْنَ","إِلَى أَيْنَ","مَتَى"],"D’où viens-tu ? – De Djeddah."),
GQ(CH,"___ أَنْتَ مُسَافِرٌ؟ – إِلَى الرِّيَاضِ.",["إِلَى أَيْنَ","مِنْ أَيْنَ","كَيْفَ"],"Où pars-tu ? – À Riyad."),
GQ(CH,"يُمْكِنُكَ أَنْ ___ الْآنَ.",["تَخْرُجَ","الْخُرُوجُ","خَرَجْتَ"],"Tu peux sortir maintenant."),
GQ(CH,"يُمْكِنُكَ ___ الْآنَ.",["الْخُرُوجُ","تَخْرُجُ","خَرَجَ"],"Tu peux sortir maintenant.","Sans « an », on met le nom d’action (maṣdar)."),
GQ(CH,"الْمُسَافِرُ ___ إِلَى الْجَمَارِكِ.",["مُتَّجِهٌ","اتِّجَاهٌ","اتَّجِهْ"],"Le voyageur se dirige vers la douane."),
GQ("Quelle phrase a le même sens ?","يُمْكِنُكَ الدُّخُولُ.",["يُمْكِنُكَ أَنْ تَدْخُلَ","يُمْكِنُكَ أَنْ تَخْرُجَ","دَخَلْتَ"],"Tu peux entrer.")]});

L({id:"n1-5",unite:2,num:5,ar:"أَيُّ مَطْعَمٍ تُرِيدُ؟ - كَمْ تُكَلِّفُ؟",fr:"Lequel ? Combien ?",res:"ayy + nom ; kam pour le prix.",
r:[["لِلسُّؤَالِ عَنْ وَاحِدٍ مِنْ مَجْمُوعَةٍ نَقُولُ: أَيُّ + اسْمٍ مَجْرُورٍ، مِثْلُ: أَيُّ مَطْعَمٍ تُرِيدُ؟","Pour demander lequel parmi plusieurs : ayyu + nom au génitif : « Quel restaurant veux-tu ? »"],
["لِلسُّؤَالِ عَنِ الثَّمَنِ أَوِ الْعَدَدِ نَقُولُ: كَمْ؟ مِثْلُ: كَمْ تُكَلِّفُ الرِّحْلَةُ؟","Pour demander un prix ou un nombre : kam : « Combien coûte le trajet ? »"]],
x:[["[[أَيُّ]] مَطْعَمٍ تُرِيدُ؟","Quel restaurant veux-tu ?"],["[[كَمْ]] تُكَلِّفُ الرِّحْلَةُ؟","Combien coûte le trajet ?"]],
ex:[GQ(CH,"___ مَطْعَمٍ تُرِيدُ؟",["أَيُّ","كَمْ","مَنْ"],"Quel restaurant veux-tu ?"),
GQ(CH,"___ تُكَلِّفُ الرِّحْلَةُ؟ – عِشْرِينَ رِيَالًا.",["كَمْ","أَيُّ","أَيْنَ"],"Combien coûte le trajet ? – Vingt riyals."),
GQ(CH,"أَيُّ ___ تَسْكُنُ؟",["فُنْدُقٍ","فُنْدُقٌ","الْفُنْدُقُ"],"Dans quel hôtel loges-tu ?","Après ayyu, le nom est au génitif, sans article."),
GQ(CH,"___ سَيَّارَةٍ تَرْكَبُ؟ – سَيَّارَةَ الْأُجْرَةِ.",["أَيَّ","كَمْ","مَتَى"],"Quelle voiture prends-tu ? – Le taxi."),
GQ("Quelle question pose-t-on au chauffeur de taxi pour le prix ?","",["كَمْ تُكَلِّفُ الرِّحْلَةُ؟","أَيْنَ الرِّحْلَةُ؟","مَتَى الرِّحْلَةُ؟"],"")]});

L({id:"n1-6",unite:3,num:6,ar:"لِمَاذَا؟ - لِأَنَّنِي… - لَا أَحْضُرُ",fr:"Pourquoi ? – Parce que… – Je ne viens pas",res:"Cause, et négation du présent avec lâ.",
r:[["لِلسُّؤَالِ عَنِ السَّبَبِ نَقُولُ: لِمَاذَا؟ وَنُجِيبُ بِـ«لِأَنَّ»، مِثْلُ: لِمَاذَا تَذْهَبُ إِلَى الْمَكْتَبَةِ؟ لِأَنَّنِي أُرِيدُ أَنْ أَقْرَأَ.","Pour demander la cause, on dit « pourquoi ? » ; on répond par « parce que » : « Pourquoi vas-tu à la bibliothèque ? – Parce que je veux lire. »"],
["«أُرِيدُ أَنْ» + الْفِعْلِ الْمُضَارِعِ، مِثْلُ: أُرِيدُ أَنْ أَقْرَأَ.","« Je veux » + an + inaccompli : « Je veux lire »."],
["«لَا» + الْمُضَارِعِ = نَفْيُ الْحَاضِرِ، مِثْلُ: لَا أَحْضُرُ إِلَى الْمَكْتَبَةِ.","lâ + inaccompli = négation du présent : « Je ne viens pas à la bibliothèque »."]],
x:[["[[لِمَاذَا]] تَذْهَبُ إِلَى الْمَكْتَبَةِ؟","Pourquoi vas-tu à la bibliothèque ?"],["[[لِأَنَّنِي]] أُرِيدُ أَنْ أَقْرَأَ.","Parce que je veux lire."],["[[لَا]] أَحْضُرُ إِلَى الْمَكْتَبَةِ.","Je ne viens pas à la bibliothèque."]],
ex:[GQ(CH,"___ تَذْهَبُ إِلَى الْمَكْتَبَةِ؟",["لِمَاذَا","لِأَنَّنِي","أَيْنَ"],"Pourquoi vas-tu à la bibliothèque ?"),
GQ(CH,"___ أُرِيدُ أَنْ أَقْرَأَ.",["لِأَنَّنِي","لِمَاذَا","لَا"],"Parce que je veux lire."),
GQ(CH,"أُرِيدُ أَنْ ___ كِتَابًا.",["أَقْرَأَ","قَرَأْتُ","قِرَاءَةٌ"],"Je veux lire un livre."),
GQ(CH,"أَنَا ___ أَحْضُرُ الْيَوْمَ.",["لَا","لَمْ","لِأَنَّ"],"Je ne viens pas aujourd’hui."),
GQ("Que signifie cette phrase ?","لَا أَذْهَبُ",["je ne vais pas","je ne suis pas allé","ne va pas !"],""),
GQ(CH,"لِمَاذَا تَرْكَبُ الدَّرَّاجَةَ؟ – ___ الشَّوَارِعَ مُزْدَحِمَةٌ.",["لِأَنَّ","لِمَاذَا","لَا"],"Pourquoi prends-tu le vélo ? – Parce que les rues sont encombrées.")]});

L({id:"n1-7",unite:3,num:7,ar:"هَلْ تُفَضِّلُ…أَوْ…؟ - شَاهَدَ / شَاهَدَتْ",fr:"Préférer l’un ou l’autre ; le verbe au féminin",res:"hal… aw… ? ; le tâʾ du féminin.",
r:[["لِلسُّؤَالِ عَنْ أَمْرَيْنِ نَقُولُ: هَلْ… أَوْ…؟ مِثْلُ: هَلْ تُفَضِّلُ الطَّائِرَةَ أَوِ الْقِطَارَ؟","Pour proposer deux choses : hal… aw… ? : « Préfères-tu l’avion ou le train ? »"],
["الْمُضَارِعُ لِلْحَاضِرِ: أُشَاهِدُ، وَالْمَاضِي لِمَا انْتَهَى: شَاهَدْتُ.","L’inaccompli pour le présent : « je regarde » ; l’accompli pour ce qui est fini : « j’ai regardé »."],
["تُزَادُ تَاءٌ سَاكِنَةٌ فِي آخِرِ الْمَاضِي إِذَا كَانَ الْفَاعِلُ مُؤَنَّثًا، مِثْلُ: شَاهَدَ الْوَلَدُ الْمَنَاظِرَ - شَاهَدَتِ الْبِنْتُ الْمَنَاظِرَ.","On ajoute un tâʾ à la fin de l’accompli quand le sujet est féminin : « Le garçon a regardé les paysages » – « La fille a regardé les paysages »."]],
x:[["هَلْ تُفَضِّلُ الطَّائِرَةَ [[أَوِ]] الْقِطَارَ؟","Préfères-tu l’avion ou le train ?"],["[[شَاهَدَتِ]] الْبِنْتُ الْمَنَاظِرَ.","La fille a regardé les paysages."]],
ex:[GQ(CH,"___ الْبِنْتُ الْمَنَاظِرَ.",["شَاهَدَتِ","شَاهَدَ","شَاهَدْتُ"],"La fille a regardé les paysages.","Sujet féminin : le verbe prend le tâʾ."),
GQ(CH,"___ الْوَلَدُ الْمَنَاظِرَ.",["شَاهَدَ","شَاهَدَتِ","شَاهَدْنَا"],"Le garçon a regardé les paysages."),
GQ(CH,"أَنَا ___ الْمَنَاظِرَ الْآنَ.",["أُشَاهِدُ","شَاهَدْتُ","شَاهَدَ"],"Je regarde les paysages maintenant."),
GQ(CH,"أَمْسِ ___ الْمَنَاظِرَ.",["شَاهَدْتُ","أُشَاهِدُ","شَاهِدْ"],"Hier, j’ai regardé les paysages."),
GQ(CH,"هَلْ تُفَضِّلُ الشَّايَ ___ الْقَهْوَةَ؟",["أَوِ","لِأَنَّ","مِنْ"],"Préfères-tu le thé ou le café ?"),
GQ(CH,"___ فَاطِمَةُ بِالْقِطَارِ.",["سَافَرَتْ","سَافَرَ","سَافَرُوا"],"Fâṭima a voyagé en train.")]});

L({id:"n1-8",unite:3,num:8,ar:"أَكْبَرُ مِنْ - مَا أَبْدَعَ!",fr:"Plus grand que… ; Que c’est beau !",res:"Comparer avec afʿal min ; s’exclamer avec mâ afʿala.",
r:[["لِلْمُقَارَنَةِ نَسْتَعْمِلُ «أَفْعَلُ» + «مِنْ»، مِثْلُ: السَّفِينَةُ أَكْبَرُ مِنَ النَّاقِلَةِ. وَمِنْ أَمْثِلَتِهِ: أَكْبَرُ، أَصْغَرُ، أَبْعَدُ، أَقْرَبُ، أَطْوَلُ، أَقْصَرُ، أَسْرَعُ.","Pour comparer, on emploie le schème afʿalu + min : « Le navire est plus grand que le pétrolier ». Les mots de l’exemple arabe signifient : plus grand, plus petit, plus loin, plus près, plus long, plus court, plus rapide."],
["«مِنْ أَكْبَرِ» = مِنْ بَيْنِ الْأَكْبَرِ، مِثْلُ: هَذَا الْمِينَاءُ مِنْ أَكْبَرِ الْمَوَانِئِ.","« min » + ce schème veut dire « parmi les plus… » : « Ce port est l’un des plus grands ports »."],
["لِلتَّعَجُّبِ نَقُولُ: مَا أَفْعَلَ…! مِثْلُ: مَا أَبْدَعَ الْمَلَاعِبَ!","Pour s’exclamer : mâ afʿala… ! : « Que les stades sont magnifiques ! »"],
["مُفْرَدٌ وَجَمْعٌ: مَلْعَبٌ ← مَلَاعِبُ.","Singulier et pluriel : « stade → stades »."]],
x:[["السَّفِينَةُ [[أَكْبَرُ مِنَ]] النَّاقِلَةِ.","Le navire est plus grand que le pétrolier."],["[[مَا أَبْدَعَ]] الْمَلَاعِبَ!","Que les stades sont magnifiques !"]],
p:[{t:"Comme en français « plus… que » : un seul mot sur le schème afʿal suivi de min = « plus grand que ».",x:[["الْبَيْتُ أَكْبَرُ مِنَ الْمَسْجِدِ.", "La maison est plus grande que la mosquée."]]}],
ex:[GQ(CH,"الْقِطَارُ ___ مِنَ السَّيَّارَةِ.",["أَسْرَعُ","سَرِيعٌ","سُرْعَةٌ"],"Le train est plus rapide que la voiture."),
GQ(CH,"الرِّيَاضُ أَكْبَرُ ___ الطَّائِفِ.",["مِنَ","إِلَى","فِي"],"Riyad est plus grande que Ṭâʾif."),
GQ(CH,"مَا ___ الْبَحْرَ!",["أَجْمَلَ","جَمِيلٌ","أَجْمَلُ مِنْ"],"Que la mer est belle !"),
GQ("Quel est le contraire de ce mot ?","أَكْبَرُ",["أَصْغَرُ","أَقْصَرُ","أَقْرَبُ"],"Plus petit."),
GQ("Quel est le pluriel de ce mot ?","مَلْعَبٌ",["مَلَاعِبُ","مَلْعَبَاتٌ","لَاعِبُونَ"],"Stades."),
GQ("Que signifie cette phrase ?","هُوَ مِنْ أَكْبَرِ الْمَوَانِئِ.",["c’est l’un des plus grands ports","c’est plus grand que le port","c’est le port le plus petit"],"")]});

L({id:"n1-9",unite:4,num:9,ar:"أُرِيدُ أَنْ أُرْسِلَ - أُرِيدُ إِرْسَالَهَا",fr:"Je veux envoyer…",res:"an + verbe, ou nom d’action ; ladayya.",
r:[["بَعْدَ «أُرِيدُ» نَسْتَعْمِلُ «أَنْ» + الْمُضَارِعِ، مِثْلُ: أَنَا أُرِيدُ أَنْ أُرْسِلَ بَرْقِيَّةً، أَوِ الْمَصْدَرَ، مِثْلُ: أُرِيدُ إِرْسَالَهَا.","Après « je veux », on emploie an + inaccompli : « Je veux envoyer un télégramme », ou le nom d’action : « Je veux son envoi », c’est-à-dire « je veux l’envoyer »."],
["«لَدَيَّ» = «عِنْدِي»، مِثْلُ: لَدَيَّ رِسَالَةٌ.","Les deux mots de l’exemple veulent dire « j’ai » : « J’ai une lettre »."]],
x:[["أَنَا أُرِيدُ [[أَنْ أُرْسِلَ]] بَرْقِيَّةً.","Je veux envoyer un télégramme."],["[[لَدَيَّ]] رِسَالَةٌ أُرِيدُ [[إِرْسَالَهَا]].","J’ai une lettre que je veux envoyer."]],
ex:[GQ(CH,"أُرِيدُ أَنْ ___ بَرْقِيَّةً.",["أُرْسِلَ","أَرْسَلْتُ","إِرْسَالٌ"],"Je veux envoyer un télégramme."),
GQ(CH,"لَدَيَّ رِسَالَةٌ أُرِيدُ ___.",["إِرْسَالَهَا","أُرْسِلُهَا","أَرْسَلَهَا"],"J’ai une lettre que je veux envoyer."),
GQ("Quel mot a le même sens que ce mot ?","لَدَيَّ",["عِنْدِي","إِلَيَّ","عَلَيَّ"],"J’ai."),
GQ("Quelle phrase a le même sens ?","أُرِيدُ أَنْ أَشْتَرِيَ طَوَابِعَ.",["أُرِيدُ شِرَاءَ طَوَابِعَ","أُرِيدُ طَوَابِعَ أَمْسِ","اشْتَرَيْتُ طَوَابِعَ"],"Je veux acheter des timbres."),
GQ(CH,"هَلْ ___ ظَرْفٌ؟",["لَدَيْكَ","لَدَيَّ أَنْ","إِرْسَالٌ"],"As-tu une enveloppe ?")]});

L({id:"n1-10",unite:4,num:10,ar:"الْمَلْعَبُ يَسَارَ الْمَكْتَبَةِ",fr:"Situer : à gauche de, à droite de, devant…",res:"yasâra, yamîna, amâma, khalfa, fawqa, taḥta + nom.",
r:[["لِتَحْدِيدِ الْمَكَانِ نَسْتَعْمِلُ: يَسَارَ، يَمِينَ، أَمَامَ، خَلْفَ، فَوْقَ، تَحْتَ + اسْمٍ مَجْرُورٍ، مِثْلُ: الْمَلْعَبُ يَسَارَ الْمَكْتَبَةِ - الْمَكْتَبَةُ يَمِينَ الْمَلْعَبِ.","Pour situer un lieu, on emploie « à gauche de, à droite de, devant, derrière, au-dessus de, sous » + nom au génitif : « Le terrain est à gauche de la bibliothèque » – « La bibliothèque est à droite du terrain »."]],
x:[["الْمَلْعَبُ [[يَسَارَ]] الْمَكْتَبَةِ.","Le terrain est à gauche de la bibliothèque."],["الْمَكْتَبَةُ [[يَمِينَ]] الْمَلْعَبِ.","La bibliothèque est à droite du terrain."]],
ex:[GQ(CH,"الْمَلْعَبُ يَسَارَ الْمَكْتَبَةِ، إِذَنِ الْمَكْتَبَةُ ___ الْمَلْعَبِ.",["يَمِينَ","يَسَارَ","تَحْتَ"],"Le terrain est à gauche de la bibliothèque, donc la bibliothèque est à droite du terrain."),
GQ(CH,"الْكِتَابُ ___ الْمَكْتَبِ.",["فَوْقَ","كَيْفَ","مِنْ أَيْنَ"],"Le livre est sur le bureau."),
GQ(CH,"السَّيَّارَةُ أَمَامَ ___.",["الْبَيْتِ","الْبَيْتُ","الْبَيْتَ"],"La voiture est devant la maison.","Après ces mots, le nom est au génitif."),
GQ("Quel est le contraire de ce mot (« devant ») ?","أَمَامَ",["خَلْفَ","فَوْقَ","يَمِينَ"],""),
GQ("Quel est le contraire de ce mot (au-dessus) ?","فَوْقَ",["تَحْتَ","خَلْفَ","يَسَارَ"],"")]});

L({id:"n1-11",unite:5,num:11,ar:"كَانَ مَحْمُودٌ يَجْلِسُ / جَالِسًا",fr:"Kâna : décrire le passé",res:"kâna + inaccompli, ou kâna + nom à l’accusatif.",
r:[["نَسْتَعْمِلُ «كَانَ» لِلْحَدِيثِ عَنِ الْمَاضِي: كَانَ + الْمُضَارِعِ، مِثْلُ: كَانَ مَحْمُودٌ يَجْلِسُ مَعَنَا، أَوْ كَانَ + اسْمٍ مَنْصُوبٍ، مِثْلُ: كَانَ مَحْمُودٌ جَالِسًا.","On emploie kâna pour parler du passé : kâna + inaccompli (« Maḥmûd était assis avec nous ») ou kâna + nom à l’accusatif (« Maḥmûd était assis »)."]],
x:[["[[كَانَ]] مَحْمُودٌ يَجْلِسُ مَعَنَا.","Maḥmûd était assis avec nous."],["كَانَ مَحْمُودٌ [[جَالِسًا]].","Maḥmûd était assis."]],
p:[{t:"Au niveau 2 (naḥw), vous verrez que kâna met l’attribut à l’accusatif : c’est pour cela que le mot « assis » se termine ici par -an.",x:[["كَانَ مَحْمُودٌ جَالِسًا.", "Maḥmûd était assis."]]}],
ex:[GQ(CH,"كَانَ مَحْمُودٌ ___.",["جَالِسًا","جَالِسٌ","جَلَسَ"],"Maḥmûd était assis."),
GQ(CH,"كَانَ عُمَرُ ___ فِي الْبَيْتِ.",["يَجْلِسُ","جَالِسٌ","اجْلِسْ"],"ʿUmar était assis à la maison."),
GQ(CH,"كَانَ الطِّفْلُ ___.",["مَرِيضًا","مَرِيضٌ","مَرَضٌ"],"L’enfant était malade."),
GQ(CH,"___ عُمَرُ مَرِيضًا أَمْسِ.",["كَانَ","يَكُونُ","كُنْ"],"ʿUmar était malade hier."),
GQ("Quelle phrase a le même sens ?","كَانَ خَالِدٌ نَائِمًا.",["كَانَ خَالِدٌ يَنَامُ","خَالِدٌ نَائِمٌ الْآنَ","نَامَ خَالِدٌ غَدًا"],"Khâlid dormait.")]});

L({id:"n1-12",unite:5,num:12,ar:"فَحَصَ - يَفْحَصُ - سَيَفْحَصُ",fr:"Passé, présent, futur",res:"Accompli ; inaccompli ; sa- + inaccompli.",
r:[["الْمَاضِي لِمَا حَدَثَ، مِثْلُ: فَحَصَ الطَّبِيبُ عُمَرَ أَمْسِ. وَالْمُضَارِعُ لِلْحَاضِرِ، مِثْلُ: يَفْحَصُ الطَّبِيبُ الْمَرِيضَ الْيَوْمَ. وَ«سَـ» + الْمُضَارِعِ لِلْمُسْتَقْبَلِ، مِثْلُ: سَيَفْحَصُ الطَّبِيبُ الْمَرِيضَ غَدًا.","L’accompli pour ce qui s’est passé : « Le médecin a examiné ʿUmar hier ». L’inaccompli pour le présent : « Le médecin examine le malade aujourd’hui ». La lettre sa- + inaccompli pour le futur : « Le médecin examinera le malade demain »."]],
x:[["[[فَحَصَ]] الطَّبِيبُ عُمَرَ أَمْسِ.","Le médecin a examiné ʿUmar hier."],["[[يَفْحَصُ]] الطَّبِيبُ الْمَرِيضَ الْيَوْمَ.","Le médecin examine le malade aujourd’hui."],["[[سَيَفْحَصُ]] الطَّبِيبُ الْمَرِيضَ غَدًا.","Le médecin examinera le malade demain."]],
ex:[GQ(CH,"___ الطَّبِيبُ الْمَرِيضَ أَمْسِ.",["فَحَصَ","يَفْحَصُ","سَيَفْحَصُ"],"Le médecin a examiné le malade hier."),
GQ(CH,"___ الطَّبِيبُ الْمَرِيضَ غَدًا.",["سَيَفْحَصُ","فَحَصَ","يَفْحَصُ"],"Le médecin examinera le malade demain."),
GQ(CH,"___ الطَّبِيبُ الْمَرِيضَ الْيَوْمَ.",["يَفْحَصُ","فَحَصَ","سَفَحَصَ"],"Le médecin examine le malade aujourd’hui."),
GQ(CH,"سَأَزُورُ عُمَرَ ___.",["غَدًا","أَمْسِ","أَمْسِ الْأَوَّلَ"],"Je rendrai visite à ʿUmar demain."),
GQ("Que signifie la lettre « sa- » au début de ce verbe ?","سَيَزُورُ",["le futur","le passé","la négation"],""),
GQ(CH,"زَارَ مَحْمُودٌ صَدِيقَهُ ___.",["أَمْسِ","غَدًا","بَعْدَ غَدٍ"],"Maḥmûd a rendu visite à son ami hier.")]});

L({id:"n1-13",unite:5,num:13,ar:"حَبَّتَيْنِ - حَقِيبَتَانِ - صَفْحَةٌ / صَفَحَاتٌ",fr:"Le duel et le pluriel en -ât",res:"-âni / -ayni pour deux ; -ât pour le pluriel féminin.",
r:[["لِلدَّلَالَةِ عَلَى اثْنَيْنِ نَزِيدُ عَلَى الْمُفْرَدِ «انِ» أَوْ «يْنِ»، مِثْلُ: مَعَ مَحْمُودٍ حَقِيبَتَانِ - يَتَنَاوَلُ عُمَرُ حَبَّتَيْنِ.","Pour désigner deux, on ajoute au singulier -âni ou -ayni : « Maḥmûd a deux valises » – « ʿUmar prend deux comprimés »."],
["وَمِنَ الْجَمْعِ مَا يُجْمَعُ بِزِيَادَةِ «ات» بَعْدَ حَذْفِ التَّاءِ الْمَرْبُوطَةِ، مِثْلُ: صَفْحَةٌ ← صَفَحَاتٌ.","Certains pluriels se forment en ajoutant -ât après avoir supprimé le tâʾ marbûṭa : « page → pages »."]],
x:[["يَتَنَاوَلُ عُمَرُ [[حَبَّتَيْنِ]].","ʿUmar prend deux comprimés."],["مَعَ مَحْمُودٍ [[حَقِيبَتَانِ]].","Maḥmûd a deux valises."],["قَرَأْتُ عَشْرَ [[صَفَحَاتٍ]].","J’ai lu dix pages."]],
p:[{t:"Le tâʾ marbûṭa redevient un tâʾ ordinaire devant la terminaison du duel : « une valise → deux valises ».",x:[["حَقِيبَةٌ ← حَقِيبَتَانِ", "une valise → deux valises"]]}],
ex:[GQ(CH,"مَعَ مَحْمُودٍ ___.",["حَقِيبَتَانِ","حَقِيبَةٌ اثْنَانِ","حَقَائِبُ"],"Maḥmûd a deux valises."),
GQ(CH,"يَتَنَاوَلُ عُمَرُ ___ كُلَّ يَوْمٍ.",["حَبَّتَيْنِ","حَبَّتَانِ","حَبَّاتٍ اثْنَتَيْنِ"],"ʿUmar prend deux comprimés chaque jour.","Complément d’objet : -ayni."),
GQ("Quel est le pluriel de ce mot ?","صَفْحَةٌ",["صَفَحَاتٌ","صُفُوحٌ","صَفْحَتَانِ"],"Pages."),
GQ("Quel est le duel de ce mot (chambre) ?","غُرْفَةٌ",["غُرْفَتَانِ","غُرَفٌ","غُرْفَاتٌ"],""),
GQ("Combien désigne le mot en couleur ?","فِي الْمُسْتَشْفَى [[طَبِيبَانِ]].",["deux","un","plus de deux"],"À l’hôpital, il y a deux médecins.")]});

L({id:"n1-14",unite:6,num:14,ar:"الَّذِي - الَّتِي",fr:"Qui / que : alladhî, allatî",res:"Relier une précision à un nom défini.",
r:[["نَسْتَعْمِلُ «الَّذِي» بَعْدَ اسْمٍ مُذَكَّرٍ، وَ«الَّتِي» بَعْدَ اسْمٍ مُؤَنَّثٍ، لِنَصِلَهُ بِجُمْلَةٍ تُوَضِّحُهُ، مِثْلُ: نَزَلَ سَلِيمٌ فِي الْفُنْدُقِ الَّذِي بِجِوَارِ الْمَطَارِ - دَخَلَ مَحْمُودٌ الْحُجْرَةَ الَّتِي بِالطَّابِقِ الرَّابِعِ.","On emploie alladhî après un nom masculin et allatî après un nom féminin, pour le relier à une phrase qui le précise : « Salîm est descendu à l’hôtel qui est près de l’aéroport » – « Maḥmûd est entré dans la chambre qui est au quatrième étage »."]],
x:[["نَزَلَ سَلِيمٌ فِي الْفُنْدُقِ [[الَّذِي]] بِجِوَارِ الْمَطَارِ.","Salîm est descendu à l’hôtel qui est près de l’aéroport."],["دَخَلَ مَحْمُودٌ الْحُجْرَةَ [[الَّتِي]] بِالطَّابِقِ الرَّابِعِ.","Maḥmûd est entré dans la chambre qui est au quatrième étage."]],
p:[{t:"Le relatif s’accorde avec le nom : alladhî pour le masculin, allatî pour le féminin. Au niveau 2, vous verrez aussi les formes du duel et du pluriel.",x:[["الطَّالِبُ الَّذِي نَجَحَ", "l’étudiant qui a réussi"], ["الطَّالِبَةُ الَّتِي نَجَحَتْ", "l’étudiante qui a réussi"]]}],
ex:[GQ(CH,"نَزَلْتُ فِي الْفُنْدُقِ ___ بِجِوَارِ الْمَطَارِ.",["الَّذِي","الَّتِي"],"Je suis descendu à l’hôtel qui est près de l’aéroport."),
GQ(CH,"دَخَلْتُ الْحُجْرَةَ ___ بِالطَّابِقِ الرَّابِعِ.",["الَّتِي","الَّذِي"],"Je suis entré dans la chambre qui est au quatrième étage."),
GQ(CH,"هَذِهِ هِيَ الْخَرِيطَةُ ___ اشْتَرَيْتُهَا.",["الَّتِي","الَّذِي"],"Voici la carte que j’ai achetée."),
GQ(CH,"أَيْنَ الْكِتَابُ ___ كَانَ هُنَا؟",["الَّذِي","الَّتِي"],"Où est le livre qui était ici ?"),
GQ(CH,"شَكَرْتُ الْمُوَظَّفَةَ ___ سَاعَدَتْنِي.",["الَّتِي","الَّذِي"],"J’ai remercié l’employée qui m’a aidé.")]});

L({id:"n1-15",unite:6,num:15,ar:"أَرْبَعُ مِئَةٍ - وَاحِدٌ وَعِشْرُونَ - أَرْبَعَةُ أَيَّامٍ",fr:"Les nombres",res:"Dire un prix, un numéro, une durée.",
r:[["بَعْدَ الْأَعْدَادِ مِنْ ثَلَاثَةٍ إِلَى عَشَرَةٍ يَأْتِي جَمْعٌ مَجْرُورٌ، وَيُخَالِفُ الْعَدَدُ الْمَعْدُودَ فِي التَّذْكِيرِ وَالتَّأْنِيثِ، مِثْلُ: سَأُقِيمُ أَرْبَعَةَ أَيَّامٍ - فِي الْحُجْرَةِ أَرْبَعُ نَوَافِذَ.","Après les nombres de 3 à 10 vient un pluriel au génitif, et le nombre prend le genre opposé à l’objet compté : « Je resterai quatre jours » (« jour » est masculin en arabe) – « La chambre a quatre fenêtres » (« fenêtre » est féminin)."],
["بَعْدَ «مِئَة» يَأْتِي مُفْرَدٌ مَجْرُورٌ، مِثْلُ: هَذِهِ أَرْبَعُ مِئَةِ رِيَالٍ. وَنَقُولُ: رَقْمُ غُرْفَتِكَ وَاحِدٌ وَعِشْرُونَ.","Après « cent » vient un singulier au génitif : « Voici quatre cents riyals ». Et l’on dit : « Le numéro de ta chambre est vingt et un »."]],
x:[["سَأُقِيمُ [[أَرْبَعَةَ]] أَيَّامٍ.","Je resterai quatre jours."],["فِي الْحُجْرَةِ [[أَرْبَعُ]] نَوَافِذَ.","La chambre a quatre fenêtres."],["هَذِهِ أَرْبَعُ [[مِئَةِ]] رِيَالٍ.","Voici quatre cents riyals."]],
p:[{t:"Le genre « à l’envers » est une particularité arabe : pour « trois jours », le nombre prend la forme féminine alors que « jour » est masculin.",x:[["ثَلَاثَةُ أَيَّامٍ", "trois jours"]]}],
ex:[GQ(CH,"سَأُقِيمُ ___ أَيَّامٍ.",["أَرْبَعَةَ","أَرْبَعَ"],"Je resterai quatre jours.","« Jour » est masculin en arabe : le nombre prend la forme féminine."),
GQ(CH,"فِي الْحُجْرَةِ ___ نَوَافِذَ.",["أَرْبَعُ","أَرْبَعَةُ"],"La chambre a quatre fenêtres.","« Fenêtre » est féminin en arabe : le nombre prend la forme masculine."),
GQ(CH,"هَذِهِ أَرْبَعُ مِئَةِ ___.",["رِيَالٍ","رِيَالَاتٍ","رِيَالًا"],"Voici quatre cents riyals."),
GQ(CH,"رَقْمُ غُرْفَتِكَ ___ وَعِشْرُونَ.",["وَاحِدٌ","أَوَّلُ","وَاحِدَةٌ"],"Le numéro de ta chambre est vingt et un."),
GQ(CH,"فِي الْفُنْدُقِ ثَلَاثَةُ ___.",["مَطَاعِمَ","مَطْعَمٍ","مَطْعَمَانِ"],"Il y a trois restaurants dans l’hôtel."),
GQ(CH,"عِنْدِي ___ حَقَائِبَ.",["خَمْسُ","خَمْسَةُ"],"J’ai cinq valises.","« Valise » est féminin en arabe.")]});

L({id:"n1-16",unite:7,num:16,ar:"أَنَا صَلَّيْتُ فِي الْمَسْجِدِ",fr:"Le verbe dont la dernière lettre est faible",res:"ṣallâ → ṣallaytu ; daʿâ → daʿawtu.",
r:[["الْفِعْلُ الَّذِي آخِرُهُ أَلِفٌ تَرْجِعُ أَلِفُهُ يَاءً أَوْ وَاوًا مَعَ «تُ» وَ«نَا»، مِثْلُ: صَلَّى ← أَنَا صَلَّيْتُ فِي الْمَسْجِدِ، دَعَا ← دَعَوْتُ.","Le verbe qui se termine par un alif retrouve un yâʾ ou un wâw devant les terminaisons « je » et « nous » : « il a prié → j’ai prié à la mosquée » ; « il a invoqué → j’ai invoqué »."],
["«لَا» النَّاهِيَةُ + الْمُضَارِعِ لِلنَّهْيِ، مِثْلُ: لَا تَتَأَخَّرْ.","Le lâ d’interdiction + inaccompli pour défendre : « Ne sois pas en retard ! »"]],
x:[["أَنَا [[صَلَّيْتُ]] فِي الْمَسْجِدِ.","J’ai prié à la mosquée."],["[[دَعَوْتُ]] اللهَ.","J’ai invoqué Allah."]],
ex:[GQ(CH,"أَنَا ___ فِي الْمَسْجِدِ.",["صَلَّيْتُ","صَلَّاتُ","صَلَّى"],"J’ai prié à la mosquée."),
GQ(CH,"نَحْنُ ___ الظُّهْرَ جَمَاعَةً.",["صَلَّيْنَا","صَلَّانَا","صَلَّوْا"],"Nous avons prié le ẓuhr en groupe."),
GQ(CH,"أَنَا ___ اللهَ.",["دَعَوْتُ","دَعَاتُ","دَعَيْتُ"],"J’ai invoqué Allah."),
GQ(CH,"هُوَ ___ فِي الْمَسْجِدِ.",["صَلَّى","صَلَّيْتُ","صَلَّيْنَا"],"Il a prié à la mosquée."),
GQ("Que signifient les mots en couleur ?","[[لَا تَتَكَلَّمْ]] فِي الصَّلَاةِ.",["ne parle pas !","il ne parle pas","tu n’as pas parlé"],"Ne parle pas pendant la prière.")]});

L({id:"n1-17",unite:8,num:17,ar:"الصَّائِمُونَ يَتَنَاوَلُونَ الْإِفْطَارَ",fr:"Le pluriel en -ûna et son verbe",res:"Un sujet au pluriel, un verbe au pluriel.",
r:[["بَعْضُ أَسْمَاءِ الْمُذَكَّرِ تُجْمَعُ بِزِيَادَةِ «ونَ»، مِثْلُ: صَائِمٌ ← صَائِمُونَ. وَإِذَا تَقَدَّمَ الِاسْمُ الْجَمْعُ عَلَى الْفِعْلِ جَاءَ الْفِعْلُ بِوَاوِ الْجَمَاعَةِ، مِثْلُ: الصَّائِمُونَ يَتَنَاوَلُونَ الْإِفْطَارَ.","Certains noms masculins forment leur pluriel en ajoutant -ûna : « jeûneur → jeûneurs ». Quand ce nom au pluriel est placé avant le verbe, le verbe prend la marque du pluriel : « Les jeûneurs prennent le repas de rupture »."]],
x:[["[[الصَّائِمُونَ]] [[يَتَنَاوَلُونَ]] الْإِفْطَارَ.","Les jeûneurs prennent le repas de rupture."]],
p:[{t:"Au niveau 2, vous verrez que si le verbe vient en premier, il reste au singulier, même avec un sujet au pluriel.",x:[["كَتَبَ الطُّلَّابُ.", "Les étudiants ont écrit."]]}],
ex:[GQ(CH,"الصَّائِمُونَ ___ الْإِفْطَارَ.",["يَتَنَاوَلُونَ","يَتَنَاوَلُ","تَتَنَاوَلُ"],"Les jeûneurs prennent le repas de rupture."),
GQ(CH,"الْمُصَلُّونَ ___ فِي الصَّفِّ.",["يَقِفُونَ","يَقِفُ","تَقِفُ"],"Les fidèles se tiennent en rang."),
GQ("Quel est le pluriel de ce mot ?","صَائِمٌ",["صَائِمُونَ","صَائِمَاتٌ","صِيَامٌ"],"Les jeûneurs."),
GQ("Quel est le pluriel de ce mot (« enseignant ») ?","مُعَلِّمٌ",["مُعَلِّمُونَ","مُعَلِّمَانِ","تَعْلِيمٌ"],""),
GQ(CH,"___ يَدْرُسُونَ فِي الْمَعْهَدِ.",["الطُّلَّابُ","الطَّالِبُ","الطَّالِبَةُ"],"Les étudiants étudient à l’institut.")]});

L({id:"n1-18",unite:8,num:18,ar:"حِينَ يُنَادِي الْمُؤَذِّنُ - فَلْنُسْرِعْ كَيْ نَصِلَ",fr:"Quand… ; Dépêchons-nous pour arriver…",res:"ḥîna ; fal- + verbe ; kay + verbe.",
r:[["«حِينَ» + فِعْلٍ = فِي الْوَقْتِ الَّذِي…، مِثْلُ: حِينَ يُنَادِي الْمُؤَذِّنُ.","ḥîna + verbe = « au moment où… » : « Quand le muezzin appelle »."],
["«فَلْنُسْرِعْ» = هَيَّا نُسْرِعُ: لَامُ الْأَمْرِ مَعَ «نَحْنُ».","Le lâm de l’ordre avec « nous » : « Dépêchons-nous ! »"],
["«كَيْ» + الْمُضَارِعِ لِلتَّعْلِيلِ، مِثْلُ: كَيْ نَصِلَ مُبَكِّرِينَ.","kay + inaccompli pour le but : « pour arriver tôt »."]],
x:[["[[حِينَ]] يُنَادِي الْمُؤَذِّنُ.","Quand le muezzin appelle."],["[[فَلْنُسْرِعْ]] [[كَيْ]] نَصِلَ مُبَكِّرِينَ.","Dépêchons-nous pour arriver tôt."]],
ex:[GQ(CH,"فَلْنُسْرِعْ ___ نَصِلَ مُبَكِّرِينَ.",["كَيْ","حِينَ","لَا"],"Dépêchons-nous pour arriver tôt."),
GQ(CH,"نَذْهَبُ إِلَى الْمَسْجِدِ ___ يُنَادِي الْمُؤَذِّنُ.",["حِينَ","كَيْ","لِمَاذَا"],"Nous allons à la mosquée quand le muezzin appelle."),
GQ(CH,"___ إِلَى صَلَاةِ الْجُمُعَةِ.",["فَلْنَذْهَبْ","لِمَاذَا","حِينَ"],"Allons à la prière du vendredi !"),
GQ("Que signifie cette particule ?","كَيْ",["pour que, afin de","quand","pourquoi"],""),
GQ(CH,"اغْتَسَلْتُ ___ أَذْهَبَ إِلَى الْجُمُعَةِ.",["كَيْ","حِينَ","لِأَنَّ"],"Je me suis lavé pour aller à la prière du vendredi.")]});

L({id:"n1-19",unite:9,num:19,ar:"لَنْ يُسَافِرَ سَلِيمٌ",fr:"Lan : la négation du futur",res:"lan + inaccompli = ne… pas (à l’avenir).",
r:[["«لَنْ» + الْمُضَارِعِ = نَفْيُ الْمُسْتَقْبَلِ، مِثْلُ: لَا، لَنْ يُسَافِرَ سَلِيمٌ إِلَى بَلَدِهِ.","lan + inaccompli = négation du futur : « Non, Salîm ne partira pas dans son pays »."]],
x:[["لَا، [[لَنْ يُسَافِرَ]] سَلِيمٌ إِلَى بَلَدِهِ.","Non, Salîm ne partira pas dans son pays."]],
p:[{t:"Après lan, l’inaccompli se termine par une fatha au lieu d’une damma. Le niveau 3 (naḥw) explique ce changement.",x:[["يَذْهَبُ", "il va"], ["لَنْ يَذْهَبَ", "il n’ira pas"]]}],
ex:[GQ(CH,"لَنْ ___ سَلِيمٌ إِلَى بَلَدِهِ.",["يُسَافِرَ","سَافَرَ","يُسَافِرُونَ"],"Salîm ne partira pas dans son pays."),
GQ(CH,"___ أَتَأَخَّرَ عَنِ الصَّلَاةِ.",["لَنْ","لَمْ","مَا"],"Je ne serai pas en retard à la prière."),
GQ("Quelle négation pour le futur ?","",["لَنْ","لَمْ","مَا"],""),
GQ("Que signifie cette phrase ?","لَنْ أُفْطِرَ فِي رَمَضَانَ.",["je ne romprai pas le jeûne pendant le Ramadan","je n’ai pas rompu le jeûne","ne romps pas le jeûne"],""),
GQ(CH,"هَلْ سَتُسَافِرُ غَدًا؟ – لَا، ___ غَدًا.",["لَنْ أُسَافِرَ","لَمْ أُسَافِرْ","مَا سَافَرْتُ"],"Partiras-tu demain ? – Non, je ne partirai pas demain.")]});

L({id:"n1-20",unite:10,num:20,ar:"أَبِالْحَافِلَةِ ذَهَبْتَ أَمْ بِسَيَّارَةِ الْأُجْرَةِ؟",fr:"L’un ou l’autre ? (a… am…)",res:"La hamza interrogative et am.",
r:[["لِلسُّؤَالِ عَنْ أَحَدِ أَمْرَيْنِ نَسْتَعْمِلُ الْهَمْزَةَ (أَ) وَ«أَمْ»، وَيَكُونُ الْجَوَابُ بِتَعْيِينِ أَحَدِهِمَا، لَا بِـ«نَعَمْ» أَوْ «لَا»، مِثْلُ: أَبِالْحَافِلَةِ ذَهَبْتَ أَمْ بِسَيَّارَةِ الْأُجْرَةِ؟ – بِالْحَافِلَةِ.","Pour demander laquelle de deux choses, on emploie la hamza interrogative et am ; on répond en choisissant l’une d’elles, et non par oui ou non : « Es-tu allé en bus ou en taxi ? – En bus. »"]],
x:[["[[أَ]]بِالْحَافِلَةِ ذَهَبْتَ [[أَمْ]] بِسَيَّارَةِ الْأُجْرَةِ؟","Es-tu allé en bus ou en taxi ?"]],
p:[{t:"Avec « hal… aw… ? » on propose (« veux-tu du thé ou du café ? ») ; avec « a… am… ? » on demande laquelle des deux est vraie.",x:[["هَلْ تُرِيدُ شَايًا أَوْ قَهْوَةً؟", "Veux-tu du thé ou du café ? (on propose)"], ["أَتُرِيدُ شَايًا أَمْ قَهْوَةً؟", "Est-ce du thé ou du café que tu veux ? (on demande lequel des deux)"]]}],
ex:[GQ(CH,"أَبِالْحَافِلَةِ ذَهَبْتَ ___ بِسَيَّارَةِ الْأُجْرَةِ؟",["أَمْ","أَوْ","ثُمَّ"],"Es-tu allé en bus ou en taxi ?"),
GQ("Quelle est la bonne réponse ?","أَبِالْحَافِلَةِ ذَهَبْتَ أَمْ بِسَيَّارَةِ الْأُجْرَةِ؟",["بِسَيَّارَةِ الْأُجْرَةِ","نَعَمْ","لَا"],"Es-tu allé en bus ou en taxi ?","Avec a… am…, on choisit l’une des deux réponses."),
GQ(CH,"___ أَمْ أَفْطَرْتَ؟",["أَصُمْتَ","كَمْ صُمْتَ","لَمْ تَصُمْ"],"As-tu jeûné ou rompu le jeûne ?"),
GQ(CH,"أَفِي مَكَّةَ اعْتَمَرْتَ ___ فِي الْمَدِينَةِ؟",["أَمْ","أَوْ","لَمْ"],"Est-ce à La Mecque que tu as fait la ʿumra, ou à Médine ?"),
GQ("Par quoi commence la question « a… am… » ?","",["la hamza interrogative","hal","man"],"")]});
})();
