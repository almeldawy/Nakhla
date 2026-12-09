// Ṣarf — niveau 4 (كتاب الصرف، المستوى الرابع). Règles relevées dans le livre, dans l’ordre du livre.
(function(){
var CH="Choisissez la forme correcte",MS="Quel est le maṣdar de ce verbe ?";
var L=function(o){o.livre="s4";GL(o)};

L({id:"s4-1",num:1,ar:"الْوَصْفُ وَالْمَوْصُوفُ",fr:"Le nom figé (jâmid) et le nom dérivé (mushtaqq)",res:"Les noms de choses et les noms qui décrivent.",
r:[["الِاسْمُ الْجَامِدُ: هُوَ الِاسْمُ الَّذِي لَمْ يُؤْخَذْ مِنْ غَيْرِهِ، وَمِنْهُ اسْمُ الذَّاتِ، مِثْلُ: رَجُلٌ، شَجَرَةٌ، جَبَلٌ.","Le nom figé (jâmid) : un nom qui n’est pas tiré d’un autre ; c’est par exemple le nom d’un être ou d’une chose : « homme », « arbre », « montagne »."],
["الِاسْمُ الْمُشْتَقُّ: هُوَ اسْمٌ مَأْخُوذٌ مِنْ غَيْرِهِ، مِثْلُ: مَحْمُودٌ، وَعَالِمٌ، الْمَأْخُوذَيْنِ مِنْ: حَمِدَ، وَعَلِمَ. وَيَدُلُّ غَالِبًا عَلَى وَصْفٍ، وَمِنْهُ: اسْمُ الْفَاعِلِ، وَاسْمُ الْمَفْعُولِ، وَالصِّفَةُ الْمُشَبَّهَةُ، وَاسْمُ التَّفْضِيلِ، وَاسْمَا الزَّمَانِ وَالْمَكَانِ، وَاسْمُ الْآلَةِ.","Le nom dérivé (mushtaqq) : un nom tiré d’un autre, comme « loué » et « savant », tirés de « louer » et « savoir ». Il exprime souvent une qualité ; ce sont : le participe actif, le participe passif, l’adjectif assimilé, l’élatif, les noms de temps et de lieu, et le nom d’instrument."]],
x:[["كَانَ السَّلَفُ [[وَرِعِينَ]].","Les pieux prédécesseurs étaient scrupuleux. (nom dérivé)"]],
ex:[GQ("Le nom en couleur est-il figé ou dérivé ?","هَذَا [[جَبَلٌ]] عَالٍ.",["figé (jâmid)","dérivé (mushtaqq)"],"C’est une haute montagne."),
GQ("Le nom en couleur est-il figé ou dérivé ?","هَذَا رَجُلٌ [[عَالِمٌ]].",["dérivé (mushtaqq)","figé (jâmid)"],"C’est un homme savant."),
GQ("Le nom en couleur est-il figé ou dérivé ?","الْكِتَابُ [[مَفْتُوحٌ]].",["dérivé (mushtaqq)","figé (jâmid)"],"Le livre est ouvert."),
GQ("Le nom en couleur est-il figé ou dérivé ?","فِي الْحَدِيقَةِ [[شَجَرَةٌ]].",["figé (jâmid)","dérivé (mushtaqq)"],"Il y a un arbre dans le jardin."),
GQ("De quel verbe est tiré ce mot ?","مَحْمُودٌ",["حَمِدَ","حَمَّدَ","أَحْمَدَ"],""),
GQ("Lequel est un nom d’instrument (dérivé) ?","",["مِفْتَاحٌ","بَابٌ","حَجَرٌ","أَسَدٌ"],"","« Clé » vient du verbe « ouvrir ».")]});

L({id:"s4-2",num:2,ar:"مَصَادِرُ الْأَفْعَالِ الثُّلَاثِيَّةِ",fr:"Les maṣdar des verbes trilitères",res:"Surtout appris par l’usage ; quelques tendances.",
r:[["الْمَصْدَرُ: اسْمٌ يَدُلُّ عَلَى الْحَدَثِ مُجَرَّدًا مِنَ الزَّمَنِ، مِثْلُ: عَدْلٌ، فَهْمٌ.","Le maṣdar : un nom qui désigne l’action, sans idée de temps : « justice », « compréhension »."],
["مَصَادِرُ الثُّلَاثِيِّ أَكْثَرُهَا سَمَاعِيٌّ، يُعْرَفُ بِالرُّجُوعِ إِلَى الْمُعْجَمِ، وَمِنْ أَوْزَانِهَا الْغَالِبَةِ: فَعْلٌ لِلْمُتَعَدِّي، مِثْلُ: فَهْمٌ، ضَرْبٌ. فِعَالَةٌ لِلْحِرْفَةِ، مِثْلُ: تِجَارَةٌ، زِرَاعَةٌ. فَعَلَانٌ لِمَا دَلَّ عَلَى حَرَكَةٍ وَاضْطِرَابٍ، مِثْلُ: طَيَرَانٌ، غَلَيَانٌ. فُعَالٌ لِلْمَرَضِ وَالصَّوْتِ، مِثْلُ: سُعَالٌ، صُرَاخٌ. فَعِيلٌ لِلصَّوْتِ وَالسَّيْرِ، مِثْلُ: صَهِيلٌ، رَحِيلٌ. فُعُولٌ لِلَّازِمِ، مِثْلُ: جُلُوسٌ، خُرُوجٌ.","La plupart des maṣdar trilitères s’apprennent par l’usage (dictionnaire). Schèmes fréquents : faʿl pour le transitif (« compréhension », « coup ») ; fiʿâla pour un métier (« commerce », « agriculture ») ; faʿalân pour un mouvement agité (« vol », « ébullition ») ; fuʿâl pour une maladie ou un son (« toux », « cri ») ; faʿîl pour un son ou une marche (« hennissement », « départ ») ; fuʿûl pour l’intransitif (« fait de s’asseoir », « sortie »)."]],
x:[["[[عَدْلُ]] عُمَرَ مَشْهُورٌ.","La justice de ʿUmar est célèbre."]],
ex:[GQ(MS,"[[جَلَسَ]]",["جُلُوسٌ","جَلْسٌ","مَجْلِسٌ"],"S’asseoir."),
GQ(MS,"[[زَرَعَ]]",["زِرَاعَةٌ","زُرُوعٌ","مَزْرَعَةٌ"],"Cultiver (métier)."),
GQ(MS,"[[طَارَ]]",["طَيَرَانٌ","طَائِرٌ","مَطَارٌ"],"Voler."),
GQ(MS,"[[سَعَلَ]]",["سُعَالٌ","سَعْلٌ","سَعِيلٌ"],"Tousser."),
GQ(MS,"[[فَهِمَ]]",["فَهْمٌ","فُهُومٌ","فَاهِمٌ"],"Comprendre."),
GQ(MS,"[[رَحَلَ]]",["رَحِيلٌ","رَاحِلٌ","رَحْلَةٌ"],"Partir.","Le mot « voyage » existe aussi, mais c’est un autre mot."),
GQ("Comment connaître le maṣdar d’un trilitère ?","",["surtout par l’usage et le dictionnaire","par une règle unique","il est toujours sur faʿl"],"")]});

L({id:"s4-3",num:3,ar:"مَصَادِرُ الْأَفْعَالِ الرُّبَاعِيَّةِ",fr:"Les maṣdar des verbes de quatre lettres",res:"afʿala → ifʿâl ; faʿʿala → tafʿîl ; fâʿala → mufâʿala / fiʿâl.",
r:[["مَصَادِرُ الرُّبَاعِيِّ قِيَاسِيَّةٌ: «أَفْعَلَ» مَصْدَرُهُ «إِفْعَالٌ»، مِثْلُ: أَكْرَمَ إِكْرَامًا. وَإِنْ كَانَ أَجْوَفَ فَمَصْدَرُهُ «إِفَالَةٌ»، مِثْلُ: أَقَامَ إِقَامَةً.","Les maṣdar des verbes de quatre lettres suivent des règles : afʿala → ifʿâl (« honorer → fait d’honorer ») ; s’il est ajwaf → ifâla (« établir → établissement »)."],
["«فَعَّلَ» مَصْدَرُهُ «تَفْعِيلٌ»، مِثْلُ: عَلَّمَ تَعْلِيمًا، وَإِنْ كَانَ نَاقِصًا فَمَصْدَرُهُ «تَفْعِلَةٌ»، مِثْلُ: رَبَّى تَرْبِيَةً.","faʿʿala → tafʿîl (« enseigner → enseignement ») ; s’il est nâqiṣ → tafʿila (« éduquer → éducation »)."],
["«فَاعَلَ» مَصْدَرُهُ «مُفَاعَلَةٌ» وَ«فِعَالٌ»، مِثْلُ: جَاهَدَ مُجَاهَدَةً وَجِهَادًا. وَ«فَعْلَلَ» مَصْدَرُهُ «فَعْلَلَةٌ»، مِثْلُ: دَحْرَجَ دَحْرَجَةً.","fâʿala → mufâʿala et fiʿâl (« lutter → lutte », deux formes) ; faʿlala → faʿlala (« faire rouler → roulement »)."]],
x:[["عَمِلَ بِلَالٌ [[الْإِقَامَةَ]] فِي الصَّلَاةِ.","Bilâl fit l’iqâma de la prière."]],
ex:[GQ(MS,"[[أَخْرَجَ]]",["إِخْرَاجٌ","خُرُوجٌ","تَخْرِيجٌ"],"Faire sortir."),
GQ(MS,"[[أَقَامَ]]",["إِقَامَةٌ","إِقْوَامٌ","قِيَامٌ"],"Établir, faire l’iqâma."),
GQ(MS,"[[عَلَّمَ]]",["تَعْلِيمٌ","عِلْمٌ","إِعْلَامٌ"],"Enseigner."),
GQ(MS,"[[رَبَّى]]",["تَرْبِيَةٌ","تَرْبِيبٌ","رِبًا"],"Éduquer."),
GQ(MS,"[[جَاهَدَ]]",["جِهَادٌ / مُجَاهَدَةٌ","جُهْدٌ","تَجْهِيدٌ"],"Lutter."),
GQ(MS,"[[دَحْرَجَ]]",["دَحْرَجَةٌ","مُدَحْرَجٌ","تَدْحِيرٌ"],"Faire rouler."),
GQ(CH,"الدِّينُ يَدْعُو إِلَى ___ الْجَارِ.",["إِكْرَامِ","كَرَمِ","تَكْرِيمِ"],"La religion appelle à honorer le voisin.","« Honorer » donne le schème ifʿâl.")]});

L({id:"s4-4",num:4,ar:"مَصَادِرُ الْأَفْعَالِ الْخُمَاسِيَّةِ وَالسُّدَاسِيَّةِ",fr:"Les maṣdar des verbes de cinq et six lettres",res:"Hamza de liaison → kasra sur la 3e lettre et alif ; tâʾ initial → damma.",
r:[["إِذَا كَانَ الْفِعْلُ مَبْدُوءًا بِهَمْزَةِ وَصْلٍ فَمَصْدَرُهُ عَلَى وَزْنِ مَاضِيهِ مَعَ كَسْرِ الْحَرْفِ الثَّالِثِ وَزِيَادَةِ أَلِفٍ قَبْلَ الْآخِرِ، مِثْلُ: اِنْتَصَرَ اِنْتِصَارًا، اِسْتَغْفَرَ اِسْتِغْفَارًا.","Si le verbe commence par une hamza de liaison, son maṣdar suit son accompli avec une kasra sur la 3e lettre et un alif avant la dernière : « vaincre → victoire », « demander pardon → demande de pardon »."],
["إِذَا كَانَ مَبْدُوءًا بِتَاءٍ زَائِدَةٍ فَمَصْدَرُهُ عَلَى وَزْنِ مَاضِيهِ مَعَ ضَمِّ مَا قَبْلَ الْآخِرِ، مِثْلُ: تَقَدَّمَ تَقَدُّمًا، تَعَاوَنَ تَعَاوُنًا.","S’il commence par un tâʾ ajouté, son maṣdar suit son accompli avec une damma sur l’avant-dernière : « progresser → progrès », « s’entraider → entraide »."],
["إِذَا كَانَ الْمَاضِي مُعْتَلَّ الْعَيْنِ مِنَ «اسْتَفْعَلَ» حُذِفَتْ عَيْنُهُ وَعُوِّضَ عَنْهَا تَاءٌ، مِثْلُ: اسْتَقَامَ اسْتِقَامَةً. وَإِذَا كَانَ مُعْتَلَّ اللَّامِ مِنْ «تَفَعَّلَ» وَ«تَفَاعَلَ» كُسِرَ مَا قَبْلَ آخِرِهِ، مِثْلُ: تَمَنَّى تَمَنِّيًا.","Si le verbe istafʿala est ajwaf, sa 2e radicale tombe et est remplacée par un tâʾ (« être droit → droiture »). Si tafaʿʿala ou tafâʿala a une 3e radicale faible, l’avant-dernière prend une kasra (« souhaiter → souhait »)."]],
x:[["﴿وَ[[اسْتِغْفَارُ]] إِبْرَاهِيمَ لِأَبِيهِ…﴾","« Et la demande de pardon d’Abraham pour son père… » (at-Tawba, 9:114)"]],
ex:[GQ(MS,"[[انْتَصَرَ]]",["انْتِصَارٌ","نَصْرٌ","تَنَاصُرٌ"],"Vaincre."),
GQ(MS,"[[اسْتَغْفَرَ]]",["اسْتِغْفَارٌ","غُفْرَانٌ","تَغْفِيرٌ"],"Demander pardon."),
GQ(MS,"[[تَعَاوَنَ]]",["تَعَاوُنٌ","تَعْوِينٌ","مُعَاوَنَةٌ"],"S’entraider."),
GQ(MS,"[[تَقَدَّمَ]]",["تَقَدُّمٌ","تَقْدِيمٌ","قُدُومٌ"],"Progresser."),
GQ(MS,"[[اسْتَقَامَ]]",["اسْتِقَامَةٌ","اسْتِقْوَامٌ","قِيَامٌ"],"Être droit."),
GQ(MS,"[[تَمَنَّى]]",["تَمَنٍّ","تَمَنُّوٌ","مُنْيَةٌ"],"Souhaiter.","À l’accusatif, ce maṣdar se termine par -an."),
GQ(MS,"[[اجْتَمَعَ]]",["اجْتِمَاعٌ","جَمْعٌ","تَجَمُّعٌ"],"Se réunir.")]});

L({id:"s4-5",num:5,ar:"مَصْدَرُ الْمَرَّةِ وَمَصْدَرُ الْهَيْئَةِ",fr:"Le nom d’une fois et le nom de manière",res:"faʿla (une fois), fiʿla (une manière).",
r:[["مَصْدَرُ الْمَرَّةِ: مَصْدَرٌ يَدُلُّ عَلَى حُدُوثِ الْفِعْلِ مَرَّةً وَاحِدَةً، وَيُصَاغُ مِنَ الثُّلَاثِيِّ عَلَى وَزْنِ «فَعْلَةٍ»، مِثْلُ: جَلَسَ جَلْسَةً، وَمِنْ غَيْرِ الثُّلَاثِيِّ بِزِيَادَةِ تَاءٍ عَلَى مَصْدَرِهِ، مِثْلُ: انْطَلَقَ انْطِلَاقَةً.","Le nom d’une fois (maṣdar al-marra) : il indique que l’action a eu lieu une seule fois ; du trilitère sur faʿla (« s’asseoir → une séance »), des autres verbes en ajoutant un tâʾ à leur maṣdar (« s’élancer → un élan »)."],
["مَصْدَرُ الْهَيْئَةِ: مَصْدَرٌ يَدُلُّ عَلَى هَيْئَةِ حُدُوثِ الْفِعْلِ، وَيُصَاغُ مِنَ الثُّلَاثِيِّ عَلَى وَزْنِ «فِعْلَةٍ»، مِثْلُ: عَاشَ الْمُؤْمِنُ عِيشَةً طَيِّبَةً، جَلَسَ جِلْسَةَ الْمُتَأَدِّبِ.","Le nom de manière (maṣdar al-hayʾa) : il indique la manière dont l’action se fait ; du trilitère sur fiʿla : « le croyant a vécu une bonne vie », « il s’assit à la manière d’un homme bien élevé »."],
["إِذَا كَانَ الْمَصْدَرُ الْأَصْلِيُّ مَخْتُومًا بِتَاءٍ دَلَلْنَا عَلَى الْمَرَّةِ بِالْوَصْفِ، مِثْلُ: دَعْوَةٌ وَاحِدَةٌ.","Si le maṣdar d’origine finit déjà par un tâʾ, on indique « une fois » par un adjectif : « une seule invocation »."]],
x:[["دَعَا الْحَسَنُ الْبَصْرِيُّ [[دَعْوَةً]] وَاحِدَةً.","Al-Ḥasan al-Baṣrî fit une seule invocation."]],
ex:[GQ("Quel est le nom d’une fois de ce verbe ?","جَلَسَ",["جَلْسَةٌ","جِلْسَةٌ","جُلُوسٌ"],""),
GQ("Quel est le nom de manière de ce verbe ?","جَلَسَ",["جِلْسَةٌ","جَلْسَةٌ","مَجْلِسٌ"],""),
GQ("Quel est le nom d’une fois de ce verbe ?","انْطَلَقَ",["انْطِلَاقَةٌ","طَلْقَةٌ","انْطِلَاقٌ"],""),
GQ("Le mot en couleur exprime-t-il une fois ou une manière ?","عَاشَ الْمُؤْمِنُ [[عِيشَةً]] طَيِّبَةً.",["une manière","une fois"],"Le croyant a vécu une bonne vie."),
GQ("Le mot en couleur exprime-t-il une fois ou une manière ?","ضَرَبَ الْبَابَ [[ضَرْبَةً]].",["une fois","une manière"],"Il a frappé la porte une fois."),
GQ(CH,"مَشَى ___ الْمُتَكَبِّرِ.",["مِشْيَةَ","مَشْيَةَ","مَشْيًا"],"Il marcha à la manière de l’orgueilleux."),
GQ(CH,"قَامَ ___ وَاحِدَةً.",["قَوْمَةً","قِيمَةً","قِيَامًا"],"Il se leva d’un coup.","Nom d’une fois du verbe « se lever », sur le schème faʿla.")]});

L({id:"s4-6",num:6,ar:"الْمَصْدَرُ الْمِيمِيُّ",fr:"Le maṣdar en mîm",res:"mafʿal / mafʿil, et au-delà : forme du participe passif.",
r:[["الْمَصْدَرُ الْمِيمِيُّ: مَصْدَرٌ قِيَاسِيٌّ فِي أَوَّلِهِ مِيمٌ زَائِدَةٌ، مِثْلُ: مَصِيرٌ، مَوْعِدٌ، مَرْجِعٌ.","Le maṣdar en mîm : un maṣdar régulier qui commence par un mîm ajouté : « devenir, destinée », « rendez-vous, promesse », « retour »."],
["يُصَاغُ مِنَ الثُّلَاثِيِّ عَلَى وَزْنِ «مَفْعَلٍ»، مِثْلُ: نَصَرَ مَنْصَرًا، شَرِبَ مَشْرَبًا، وَعَلَى «مَفْعِلٍ» إِذَا كَانَ مِثَالًا وَاوِيًّا، مِثْلُ: وَعَدَ مَوْعِدًا. وَمِنْ غَيْرِ الثُّلَاثِيِّ عَلَى وَزْنِ اسْمِ الْمَفْعُولِ، مِثْلُ: أَكْرَمَ مُكْرَمًا، انْطَلَقَ مُنْطَلَقًا.","Du trilitère, on le forme sur mafʿal (« secours », « boisson »), et sur mafʿil si c’est un mithâl à wâw (« rendez-vous »). Des autres verbes, il a la forme du participe passif (« honorer », « s’élancer » : voir l’exemple arabe)."]],
x:[["﴿إِلَى اللهِ [[مَرْجِعُكُمْ]]﴾","« C’est vers Allah que sera votre retour. » (al-Mâʾida, 5:48)"]],
ex:[GQ("Quel est le maṣdar mîmî de ce verbe ?","رَجَعَ",["مَرْجِعٌ","رُجُوعٌ","مُرَاجَعَةٌ"],"","Exception courante : ce mot prend une kasra."),
GQ("Quel est le maṣdar mîmî de ce verbe ?","وَعَدَ",["مَوْعِدٌ","مَوْعَدٌ","وَعْدٌ"],""),
GQ("Quel est le maṣdar mîmî de ce verbe ?","دَخَلَ",["مَدْخَلٌ","دُخُولٌ","مُدْخَلٌ"],""),
GQ("Quel est le maṣdar mîmî de ce verbe ?","انْطَلَقَ",["مُنْطَلَقٌ","مَنْطِقٌ","انْطِلَاقٌ"],""),
GQ("Le mot en couleur est-il un maṣdar mîmî ?","هَذَا [[مَوْعِدُ]] اللِّقَاءِ.",["oui","non, c’est un participe actif"],"C’est l’heure du rendez-vous."),
GQ("Par quoi commence un maṣdar mîmî ?","",["un mîm ajouté","un tâʾ ajouté","une hamza"],"")]});

L({id:"s4-7",num:7,ar:"الْمَصْدَرُ الصِّنَاعِيُّ",fr:"Le maṣdar « fabriqué » (-iyya)",res:"Un nom + yâʾ redoublé + tâʾ marbûṭa.",
r:[["الْمَصْدَرُ الصِّنَاعِيُّ: مَصْدَرٌ قِيَاسِيٌّ فِي آخِرِهِ يَاءٌ مُشَدَّدَةٌ وَتَاءٌ مَرْبُوطَةٌ، مِثْلُ: مَسْؤُولِيَّةٌ، إِنْسَانِيَّةٌ، وَطَنِيَّةٌ، حُرِّيَّةٌ.","Le maṣdar « fabriqué » (ṣināʿî) : un maṣdar régulier qui se termine par un yâʾ redoublé et un tâʾ marbûṭa : « responsabilité », « humanité », « patriotisme », « liberté »."],
["يُصَاغُ بِزِيَادَةِ يَاءِ النَّسَبِ وَتَاءِ التَّأْنِيثِ عَلَى الِاسْمِ، وَيَدُلُّ عَلَى صِفَةٍ أَوْ مَعْنًى مُجَرَّدٍ.","On le forme en ajoutant au nom le yâʾ de relation et le tâʾ du féminin ; il exprime une qualité ou une notion abstraite."]],
x:[["الْإِسْلَامُ دِينُ [[الْإِنْسَانِيَّةِ]].","L’islam est la religion de l’humanité."]],
ex:[GQ("Quel est le maṣdar ṣināʿî tiré de ce mot ?","إِنْسَانٌ",["إِنْسَانِيَّةٌ","إِنْسَانَةٌ","أُنْسٌ"],""),
GQ("Quel est le maṣdar ṣināʿî tiré de ce mot (libre) ?","حُرٌّ",["حُرِّيَّةٌ","حَرَارَةٌ","تَحْرِيرٌ"],""),
GQ("Quel est le maṣdar ṣināʿî tiré de ce mot ?","مَسْؤُولٌ",["مَسْؤُولِيَّةٌ","سُؤَالٌ","مَسْأَلَةٌ"],""),
GQ("Lequel est un maṣdar ṣināʿî ?","",["عَالَمِيَّةٌ","عَالِمَةٌ","عُلَمَاءُ","مَعْلُومَةٌ"],""),
GQ(CH,"لِلْأَبِ ___ كَبِيرَةٌ فِي تَرْبِيَةِ أَوْلَادِهِ.",["مَسْؤُولِيَّةٌ","مَسْؤُولٌ","سُؤَالٌ"],"Le père a une grande responsabilité dans l’éducation de ses enfants.")]});

L({id:"s4-8",num:8,ar:"اسْمُ الْفَاعِلِ مِنَ الْفِعْلِ غَيْرِ الثُّلَاثِيِّ",fr:"Le participe actif des verbes non trilitères",res:"mu- + kasra sur l’avant-dernière.",
r:[["يُصَاغُ اسْمُ الْفَاعِلِ مِنَ الْفِعْلِ غَيْرِ الثُّلَاثِيِّ عَلَى وَزْنِ مُضَارِعِهِ، بِإِبْدَالِ حَرْفِ الْمُضَارَعَةِ مِيمًا مَضْمُومَةً وَكَسْرِ مَا قَبْلَ الْآخِرِ، مِثْلُ: أَسْلَمَ ← يُسْلِمُ ← مُسْلِمٌ، اسْتَغْفَرَ ← يَسْتَغْفِرُ ← مُسْتَغْفِرٌ.","On forme le participe actif d’un verbe non trilitère à partir de son inaccompli : on remplace le préfixe par un mîm avec damma et on met une kasra sur l’avant-dernière : « se soumettre → il se soumet → musulman » ; « demander pardon → il demande pardon → celui qui demande pardon »."]],
x:[["أَصْبَحَ أَبُو الدَّرْدَاءِ [[مُسْلِمًا]].","Abû d-Dardâʾ devint musulman."]],
ex:[GQ("Quel est le participe actif de ce verbe ?","أَسْلَمَ",["مُسْلِمٌ","مُسْلَمٌ","سَالِمٌ"],""),
GQ("Quel est le participe actif de ce verbe ?","اجْتَهَدَ",["مُجْتَهِدٌ","مُجْتَهَدٌ","جَاهِدٌ"],""),
GQ("Quel est le participe actif de ce verbe ?","اسْتَقْبَلَ",["مُسْتَقْبِلٌ","مُسْتَقْبَلٌ","قَابِلٌ"],""),
GQ("Quel est le participe actif de ce verbe ?","تَعَلَّمَ",["مُتَعَلِّمٌ","مُتَعَلَّمٌ","مُعَلِّمٌ"],""),
GQ("Quel est le participe actif de ce verbe (participer) ?","شَارَكَ",["مُشَارِكٌ","مُشَارَكٌ","شَارِكٌ"],""),
GQ(CH,"الطَّالِبُ ___ فِي دُرُوسِهِ.",["مُجْتَهِدٌ","مُجْتَهَدٌ","اجْتِهَادٌ"],"L’étudiant est appliqué dans ses études.")]});

L({id:"s4-9",num:9,ar:"اسْمُ الْمَفْعُولِ مِنَ الْفِعْلِ غَيْرِ الثُّلَاثِيِّ",fr:"Le participe passif des verbes non trilitères",res:"mu- + fatha sur l’avant-dernière.",
r:[["يُصَاغُ اسْمُ الْمَفْعُولِ مِنَ الْفِعْلِ غَيْرِ الثُّلَاثِيِّ عَلَى وَزْنِ مُضَارِعِهِ، بِإِبْدَالِ حَرْفِ الْمُضَارَعَةِ مِيمًا مَضْمُومَةً وَفَتْحِ مَا قَبْلَ الْآخِرِ، مِثْلُ: أَكْرَمَ ← مُكْرَمٌ، اسْتَخْرَجَ ← مُسْتَخْرَجٌ.","On forme le participe passif d’un verbe non trilitère comme le participe actif, mais avec une fatha sur l’avant-dernière : « honorer → honoré » ; « extraire → extrait »."],
["قَدْ يَتَّفِقُ اسْمُ الْفَاعِلِ وَاسْمُ الْمَفْعُولِ فِي اللَّفْظِ، وَيُفَرِّقُ بَيْنَهُمَا السِّيَاقُ، مِثْلُ: مُخْتَارٌ، مُحْتَاجٌ.","Le participe actif et le participe passif ont parfois la même forme ; c’est le contexte qui les distingue : « qui choisit / choisi », « qui a besoin / dont on a besoin »."]],
x:[["الْقِتَالُ [[مُحَرَّمٌ]] فِي الْبَيْتِ الْحَرَامِ.","Le combat est interdit dans la Maison sacrée. (« interdit » : participe passif du verbe « interdire »)"]],
ex:[GQ("Quel est le participe passif de ce verbe ?","أَكْرَمَ",["مُكْرَمٌ","مُكْرِمٌ","كَرِيمٌ"],""),
GQ("Quel est le participe passif de ce verbe ?","اسْتَخْرَجَ",["مُسْتَخْرَجٌ","مُسْتَخْرِجٌ","مَخْرُوجٌ"],""),
GQ("Quel est le participe passif de ce verbe ?","عَلَّمَ",["مُعَلَّمٌ","مُعَلِّمٌ","مَعْلُومٌ"],""),
GQ("Le mot en couleur est-il participe actif ou passif ?","الطَّالِبُ [[الْمُكْرَمُ]] نَشِيطٌ.",["participe passif","participe actif"],"L’étudiant honoré est actif."),
GQ("Le mot en couleur est-il participe actif ou passif ?","[[الْمُعَلِّمُ]] يَشْرَحُ الدَّرْسَ.",["participe actif","participe passif"],"L’enseignant explique la leçon."),
GQ(CH,"هَذَا الْبِتْرُولُ ___ مِنَ الْأَرْضِ.",["مُسْتَخْرَجٌ","مُسْتَخْرِجٌ","اسْتِخْرَاجٌ"],"Ce pétrole est extrait du sol.")]});

L({id:"s4-10",num:10,ar:"الصِّفَةُ الْمُشَبَّهَةُ بِاسْمِ الْفَاعِلِ (١)",fr:"L’adjectif assimilé (1)",res:"Une qualité stable, tirée d’un verbe intransitif.",
r:[["الصِّفَةُ الْمُشَبَّهَةُ بِاسْمِ الْفَاعِلِ: وَصْفٌ مُشْتَقٌّ مِنَ الْفِعْلِ اللَّازِمِ، يَدُلُّ عَلَى الْحَدَثِ وَعَلَى الشَّيْءِ أَوِ الشَّخْصِ الْمُتَّصِفِ بِهِ عَلَى وَجْهِ الثُّبُوتِ.","L’adjectif assimilé au participe actif : un qualificatif dérivé d’un verbe intransitif ; il exprime l’action et la personne ou la chose qui la porte, de façon stable."],
["تُصَاغُ مِنْ بَابِ «فَعِلَ» اللَّازِمِ: عَلَى «فَعْلَانَ / فَعْلَى» فِيمَا دَلَّ عَلَى خُلُوٍّ أَوِ امْتِلَاءٍ، مِثْلُ: عَطْشَانُ / عَطْشَى، رَيَّانُ / رَيَّا. وَعَلَى «أَفْعَلَ / فَعْلَاءَ» فِيمَا دَلَّ عَلَى لَوْنٍ أَوْ عَيْبٍ أَوْ حِلْيَةٍ، مِثْلُ: أَحْمَرُ / حَمْرَاءُ، أَعْمَى / عَمْيَاءُ. وَعَلَى «فَعِلٍ / فَعِلَةٍ» فِيمَا دَلَّ عَلَى فَرَحٍ أَوْ حُزْنٍ أَوْ عَنَاءٍ، مِثْلُ: فَرِحٌ، حَزِنٌ، تَعِبٌ.","Du schème faʿila intransitif, on la forme : sur faʿlân / faʿlâ pour le vide ou le plein (« assoiffé, assoiffée », « désaltéré, désaltérée ») ; sur afʿal / faʿlâʾ pour une couleur, un défaut ou un trait physique (« rouge », « aveugle », au masculin et au féminin) ; sur faʿil / faʿila pour la joie, la tristesse ou la peine (« joyeux », « triste », « fatigué »)."]],
x:[["كَانَ عَبْدُ الْقَيُّومِ [[عَطْشَانَ]].","ʿAbd al-Qayyûm avait soif."]],
ex:[GQ("Quel est l’adjectif assimilé de ce verbe (avoir soif) ?","عَطِشَ",["عَطْشَانُ","عَاطِشٌ","مَعْطُوشٌ"],""),
GQ("Quel est le féminin de ce mot ?","أَحْمَرُ",["حَمْرَاءُ","أَحْمَرَةٌ","حُمْرَى"],""),
GQ("Quel est le féminin de ce mot ?","عَطْشَانُ",["عَطْشَى","عَطْشَانَةٌ","عَطْشَاءُ"],""),
GQ("Quel est l’adjectif assimilé de ce verbe (se réjouir) ?","فَرِحَ",["فَرِحٌ","فَارِحٌ","أَفْرَحُ"],""),
GQ("Quelle qualité exprime le schème afʿal / faʿlâʾ ?","",["une couleur, un défaut ou un trait","le vide ou le plein","la joie ou la tristesse"],""),
GQ(CH,"الْوَرْدَةُ ___.",["حَمْرَاءُ","أَحْمَرُ","حَمْرَى"],"La rose est rouge.")]});

L({id:"s4-11",num:11,ar:"الصِّفَةُ الْمُشَبَّهَةُ بِاسْمِ الْفَاعِلِ (٢)",fr:"L’adjectif assimilé (2)",res:"Du schème faʿula : faʿîl, faʿl, fuʿâl…",
r:[["تُصَاغُ الصِّفَةُ الْمُشَبَّهَةُ مِنْ بَابِ «فَعُلَ» عَلَى أَوْزَانٍ مِنْهَا: فَعِيلٌ، مِثْلُ: كَرِيمٌ، شَرِيفٌ. فَعْلٌ، مِثْلُ: سَهْلٌ، صَعْبٌ. فَعَلٌ، مِثْلُ: حَسَنٌ. فُعَالٌ، مِثْلُ: شُجَاعٌ. فَعَالٌ، مِثْلُ: جَبَانٌ. فُعْلٌ، مِثْلُ: صُلْبٌ.","Du schème faʿula, l’adjectif assimilé prend plusieurs formes, dont : faʿîl (« généreux », « noble »), faʿl (« facile », « difficile »), faʿal (« beau »), fuʿâl (« courageux »), faʿâl (« lâche »), fuʿl (« dur »)."],
["وَتُصَاغُ أَحْيَانًا عَلَى وَزْنِ اسْمِ الْفَاعِلِ إِذَا دَلَّ عَلَى الثُّبُوتِ، مِثْلُ: طَاهِرُ الْقَلْبِ، مُعْتَدِلُ الْقَامَةِ.","Il prend parfois la forme du participe actif quand il exprime une qualité stable : « au cœur pur », « de taille moyenne »."]],
x:[["الْمُؤْمِنُ [[كَرِيمٌ]] [[شُجَاعٌ]].","Le croyant est généreux et courageux."]],
ex:[GQ("Quel est l’adjectif assimilé de ce verbe ?","كَرُمَ",["كَرِيمٌ","كَارِمٌ","مَكْرُومٌ"],""),
GQ("Quel est l’adjectif assimilé de ce verbe ?","شَجُعَ",["شُجَاعٌ","شَاجِعٌ","مَشْجُوعٌ"],""),
GQ("Quel est l’adjectif assimilé de ce verbe ?","صَعُبَ",["صَعْبٌ","صَاعِبٌ","صَعِيبٌ"],""),
GQ("Quel est l’adjectif assimilé de ce verbe ?","حَسُنَ",["حَسَنٌ","حَاسِنٌ","مَحْسُونٌ"],""),
GQ("Pourquoi cette expression est-elle un adjectif assimilé ?","طَاهِرُ الْقَلْبِ",["il exprime une qualité stable","il vient d’un verbe transitif","il est au pluriel"],"Au cœur pur."),
GQ(CH,"الطَّرِيقُ ___.",["سَهْلٌ","سَاهِلٌ","مَسْهُولٌ"],"Le chemin est facile.")]});

L({id:"s4-12",num:12,ar:"اسْمُ الزَّمَانِ وَاسْمُ الْمَكَانِ",fr:"Les noms de temps et de lieu",res:"mafʿal / mafʿil ; forme du participe passif au-delà.",
r:[["اسْمُ الزَّمَانِ وَاسْمُ الْمَكَانِ: اسْمَانِ مُشْتَقَّانِ يَدُلَّانِ عَلَى زَمَانِ الْفِعْلِ أَوْ مَكَانِهِ.","Les noms de temps et de lieu : deux noms dérivés qui indiquent le moment ou le lieu de l’action."],
["يُصَاغَانِ مِنَ الثُّلَاثِيِّ عَلَى وَزْنِ «مَفْعَلٍ» إِذَا كَانَ مُضَارِعُهُ مَضْمُومَ الْعَيْنِ أَوْ مَفْتُوحَهَا أَوْ كَانَ نَاقِصًا، مِثْلُ: مَكْتَبٌ، مَلْعَبٌ، مَرْمًى. وَعَلَى وَزْنِ «مَفْعِلٍ» إِذَا كَانَ مَكْسُورَ الْعَيْنِ أَوْ مِثَالًا، مِثْلُ: مَجْلِسٌ، مَوْعِدٌ.","Du trilitère, on les forme sur mafʿal si la ʿayn de l’inaccompli a une damma ou une fatha, ou si le verbe est nâqiṣ (« bureau », « terrain de jeu », « but ») ; et sur mafʿil si elle a une kasra ou si le verbe est mithâl (« lieu où l’on s’assoit », « rendez-vous »)."],
["وَمِنْ غَيْرِ الثُّلَاثِيِّ عَلَى وَزْنِ اسْمِ الْمَفْعُولِ، مِثْلُ: مُصَلًّى، مُسْتَشْفًى، مُلْتَقًى.","Des autres verbes, ils ont la forme du participe passif : « lieu de prière », « hôpital », « lieu de rencontre »."]],
x:[["الْكَعْبَةُ فِي [[الْمَسْجِدِ]] الْحَرَامِ.","La Kaʿba est dans la Mosquée sacrée."]],
ex:[GQ("Quel est le nom de lieu de ce verbe ?","لَعِبَ يَلْعَبُ",["مَلْعَبٌ","مَلْعِبٌ","لَاعِبٌ"],"Terrain de jeu."),
GQ("Quel est le nom de lieu de ce verbe ?","جَلَسَ يَجْلِسُ",["مَجْلِسٌ","مَجْلَسٌ","جَالِسٌ"],"Lieu où l’on s’assoit."),
GQ("Quel est le nom de lieu de ce verbe ?","نَزَلَ يَنْزِلُ",["مَنْزِلٌ","مَنْزَلٌ","نَازِلٌ"],"Lieu où l’on descend : demeure."),
GQ("Quel est le nom de lieu de ce verbe ?","صَلَّى",["مُصَلًّى","مَصْلًى","مُصَلٍّ"],"Lieu de prière."),
GQ("Quel est le nom de lieu de ce verbe ?","اسْتَشْفَى",["مُسْتَشْفًى","مُسْتَشْفٍ","مَشْفًى"],"Hôpital."),
GQ("Pourquoi dit-on ce mot avec une kasra ?","مَوْعِدٌ",["c’est un verbe mithâl","l’inaccompli a une fatha","c’est un verbe nâqiṣ"],"Rendez-vous.")]});

L({id:"s4-13",num:13,ar:"اسْمُ الْآلَةِ",fr:"Le nom d’instrument",res:"mifʿal, mifʿâl, mifʿala.",
r:[["اسْمُ الْآلَةِ: اسْمٌ مُشْتَقٌّ يَدُلُّ عَلَى الْأَدَاةِ الَّتِي يَحْدُثُ بِهَا الْفِعْلُ، وَيُصَاغُ مِنَ الثُّلَاثِيِّ عَلَى أَوْزَانٍ قِيَاسِيَّةٍ: مِفْعَلٌ، مِثْلُ: مِبْرَدٌ. مِفْعَالٌ، مِثْلُ: مِفْتَاحٌ، مِنْشَارٌ. مِفْعَلَةٌ، مِثْلُ: مِكْنَسَةٌ، مِطْرَقَةٌ.","Le nom d’instrument : un nom dérivé qui désigne l’outil avec lequel se fait l’action ; on le forme du trilitère sur des schèmes réguliers : mifʿal (« lime »), mifʿâl (« clé », « scie »), mifʿala (« balai », « marteau »)."],
["وَهُنَاكَ أَسْمَاءُ آلَةٍ جَامِدَةٌ غَيْرُ مُشْتَقَّةٍ، مِثْلُ: سِكِّينٌ، فَأْسٌ، قَلَمٌ. وَأَوْزَانٌ حَدِيثَةٌ، مِثْلُ: فَعَّالَةٌ: ثَلَّاجَةٌ، غَسَّالَةٌ.","Il y a aussi des noms d’instrument figés, non dérivés (« couteau », « hache », « stylo ») ; et des schèmes modernes comme faʿʿâla (« réfrigérateur », « machine à laver »)."]],
x:[["يَعْمَلُ النَّجَّارُ بِـ[[الْمِنْشَارِ]].","Le menuisier travaille avec la scie."]],
ex:[GQ("Quel est le nom d’instrument de ce verbe (ouvrir) ?","فَتَحَ",["مِفْتَاحٌ","مَفْتُوحٌ","فَاتِحٌ"],"Clé."),
GQ("Quel est le nom d’instrument de ce verbe (balayer) ?","كَنَسَ",["مِكْنَسَةٌ","مَكْنَسٌ","كَنَّاسٌ"],"Balai."),
GQ("Quel est le nom d’instrument de ce verbe (scier) ?","نَشَرَ",["مِنْشَارٌ","مَنْشُورٌ","نَاشِرٌ"],"Scie."),
GQ("Quel est le schème de ce mot (marteau) ?","مِطْرَقَةٌ",["مِفْعَلَةٌ","مِفْعَالٌ","مَفْعَلَةٌ"],""),
GQ("Lequel est un nom d’instrument figé (non dérivé) ?","",["سِكِّينٌ","مِبْرَدٌ","مِفْتَاحٌ","مِكْنَسَةٌ"],""),
GQ("Sur quel schème moderne est ce mot (machine à laver) ?","غَسَّالَةٌ",["فَعَّالَةٌ","مِفْعَالٌ","فَاعِلَةٌ"],"")]});

L({id:"s4-14",num:14,ar:"الِاسْمُ الْمَنْسُوبُ",fr:"Le nom de relation (nisba)",res:"-iyy : relier à un lieu, une personne, un domaine.",
r:[["الِاسْمُ الْمَنْسُوبُ: اسْمٌ لَحِقَتْ آخِرَهُ يَاءٌ مُشَدَّدَةٌ مَكْسُورٌ مَا قَبْلَهَا، لِلدَّلَالَةِ عَلَى نِسْبَةِ شَيْءٍ إِلَيْهِ، مِثْلُ: مِصْرُ ← مِصْرِيٌّ، عِلْمٌ ← عِلْمِيٌّ.","Le nom de relation (nisba) : un nom auquel on ajoute un yâʾ redoublé précédé d’une kasra, pour rattacher une chose à lui : « Égypte → égyptien », « science → scientifique »."],
["تُحْذَفُ عِنْدَ النَّسَبِ تَاءُ التَّأْنِيثِ، مِثْلُ: مَكَّةُ ← مَكِّيٌّ، وَ«ال»، مِثْلُ: الْمَدِينَةُ ← مَدَنِيٌّ. وَيُنْسَبُ إِلَى الْجَمْعِ بِرَدِّهِ إِلَى مُفْرَدِهِ غَالِبًا، مِثْلُ: الدُّوَلُ ← دَوْلِيٌّ.","Pour la nisba, on supprime le tâʾ du féminin (« La Mecque → mecquois ») et l’article (« Médine → médinois »). On rattache un pluriel le plus souvent par son singulier : « les États → international »."],
["الْأَلِفُ الثَّالِثَةُ تُقْلَبُ وَاوًا، مِثْلُ: عَصًا ← عَصَوِيٌّ، وَالْأَلِفُ الرَّابِعَةُ فَأَكْثَرُ تُحْذَفُ غَالِبًا، مِثْلُ: أَمْرِيكَا ← أَمْرِيكِيٌّ.","Un alif en 3e position devient wâw (« bâton → relatif au bâton ») ; un alif en 4e position ou au-delà tombe le plus souvent (« Amérique → américain »)."]],
x:[["﴿يُوقَدُ مِنْ شَجَرَةٍ مُبَارَكَةٍ زَيْتُونَةٍ لَا [[شَرْقِيَّةٍ]] وَلَا [[غَرْبِيَّةٍ]]﴾","« …allumée à un arbre béni, un olivier ni oriental ni occidental. » (an-Nûr, 24:35)"]],
ex:[GQ("Quelle est la nisba de ce nom ?","مَكَّةُ",["مَكِّيٌّ","مَكَّتِيٌّ","مَكَّاوِيٌّ"],""),
GQ("Quelle est la nisba de ce nom ?","الْمَدِينَةُ",["مَدَنِيٌّ","مَدِينَتِيٌّ","الْمَدِينِيُّ"],"","Forme consacrée : madaniyy (sourate médinoise)."),
GQ("Quelle est la nisba de ce nom ?","مِصْرُ",["مِصْرِيٌّ","مَصَارِيٌّ","مِصْرَوِيٌّ"],""),
GQ("Quelle est la nisba de ce mot ?","عِلْمٌ",["عِلْمِيٌّ","عَالِمِيٌّ","عُلُومِيٌّ"],""),
GQ("Quelle est la nisba de ce mot (les États) ?","الدُّوَلُ",["دَوْلِيٌّ","دُوَلِيٌّ","دَوْلَتِيٌّ"],"","On repasse par le singulier dawla."),
GQ("Quelle est la nisba de ce mot (bâton) ?","عَصًا",["عَصَوِيٌّ","عَصِيٌّ","عَصَائِيٌّ"],""),
GT("Touchez les noms de relation","السُّنَّةُ النَّبَوِيَّةُ أَصْلٌ تَشْرِيعِيٌّ",[1,3],"La Sunna prophétique est une source législative.")]});

L({id:"s4-15",num:15,ar:"كَيْفَ تُرَاجِعُ الْمُعْجَمَ",fr:"Comment consulter le dictionnaire",res:"Trouver la racine de n’importe quel mot.",
r:[["لِلْبَحْثِ عَنْ كَلِمَةٍ فِي الْمُعْجَمِ نُجَرِّدُهَا مِنَ الزَّوَائِدِ، فَنَحْذِفُ «ال»، وَحُرُوفَ الْمُضَارَعَةِ، وَالضَّمَائِرَ، وَعَلَامَاتِ التَّثْنِيَةِ وَالْجَمْعِ وَالتَّأْنِيثِ، وَحُرُوفَ الزِّيَادَةِ، حَتَّى نَصِلَ إِلَى الْأُصُولِ، مِثْلُ: الْمُسْتَشْفَيَاتُ ← (ش ف ي).","Pour chercher un mot dans le dictionnaire, on lui retire ce qui est ajouté : l’article, les préfixes du muḍâriʿ, les pronoms, les marques du duel, du pluriel et du féminin, et les lettres d’augmentation, jusqu’à la racine : « les hôpitaux » se cherche à la racine de « guérir »."],
["وَنَرُدُّ الْحَرْفَ الْمَحْذُوفَ أَوِ الْمُنْقَلِبَ إِلَى أَصْلِهِ، وَنَرُدُّ جَمْعَ التَّكْسِيرِ إِلَى مُفْرَدِهِ، مِثْلُ: مِيزَانٌ ← (و ز ن)، أَسَاتِذَةٌ ← أُسْتَاذٌ.","On rétablit la lettre tombée ou transformée (« balance » se cherche à la racine de « peser ») et on ramène le pluriel brisé à son singulier (« professeurs → professeur »)."]],
x:[["[[الْمُسْتَشْفَيَاتُ]] ← (ش ف ي)","Les hôpitaux → racine sh-f-y."]],
ex:[GQ("Quelle est la racine de ce mot ?","[[الْمُسْتَشْفَيَاتُ]]",["ش ف ي","س ت ش","ش ف ت"],"Les hôpitaux."),
GQ("Quelle est la racine de ce mot ?","[[مِيزَانٌ]]",["و ز ن","م ز ن","ي ز ن"],"Balance.","Le yâʾ vient d’un wâw : la racine est celle de « peser »."),
GQ("Quelle est la racine de ce mot ?","[[اسْتِقْبَالٌ]]",["ق ب ل","س ق ب","ق ب ا"],"Accueil."),
GQ("Quelle est la racine de ce mot ?","[[التَّوَكُّلُ]]",["و ك ل","ت و ك","ك ل ل"],"La confiance en Allah."),
GQ("Quelle est la racine de ce mot ?","[[مَقَالَاتٌ]]",["ق و ل","م ق ل","ق ل ت"],"Articles."),
GQ("Quelle est la racine de ce mot ?","[[يَتَعَلَّمُونَ]]",["ع ل م","ت ع ل","ي ع ل"],"Ils apprennent.")]});
})();
