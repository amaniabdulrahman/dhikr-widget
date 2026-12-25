// ذِكر اليوم: adhkar of the morning, noon, evening, after prayer and before sleep, each with its color. Checked against Hisn al-Muslim and the Quran text. A button on the widget opens the choice of adhkar at any time.
// [when, times, source, text, evening text]. when: "b" both, "m" morning, "e" evening. "|" is a place where a page may end.
const BASMALA = "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ|";
const ADHKAR = [
  ["b", 1, "آية الكرسي", "﴿اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ|لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ|لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ|مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ|يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ|وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ|وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ|وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾"],
  ["b", 3, "سورة الإخلاص", BASMALA + "﴿قُلْ هُوَ اللَّهُ أَحَدٌ (1)|اللَّهُ الصَّمَدُ (2)|لَمْ يَلِدْ وَلَمْ يُولَدْ (3)|وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ (4)﴾"],
  ["b", 3, "سورة الفلق", BASMALA + "﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ (1)|مِنْ شَرِّ مَا خَلَقَ (2)|وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ (3)|وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ (4)|وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ (5)﴾"],
  ["b", 3, "سورة الناس", BASMALA + "﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ (1)|مَلِكِ النَّاسِ (2)|إِلَهِ النَّاسِ (3)|مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ (4)|الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ (5)|مِنَ الْجِنَّةِ وَالنَّاسِ (6)﴾"],
  ["b", 1, "رواه مسلم", "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ،|لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ،|لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ،|رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ،|وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ،|رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ،|رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
    "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ،|لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ،|لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ،|رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا،|وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا،|رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ،|رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ"],
  ["b", 1, "رواه الترمذي", "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا،|وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
    "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا،|وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ"],
  ["b", 1, "رواه البخاري", "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ،|خَلَقْتَنِي وَأَنَا عَبْدُكَ،|وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ،|أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ،|أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي|فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ"],
  ["b", 4, "رواه أبو داود", "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ،|وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ،|أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ|وَحْدَكَ لَا شَرِيكَ لَكَ،|وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",
    "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ،|وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ،|أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ|وَحْدَكَ لَا شَرِيكَ لَكَ،|وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ"],
  ["b", 1, "رواه أبو داود", "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ|فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ،|فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",
    "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ|فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ،|فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ"],
  ["b", 3, "رواه أبو داود", "اللَّهُمَّ عَافِنِي فِي بَدَنِي،|اللَّهُمَّ عَافِنِي فِي سَمْعِي،|اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ.|اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ،|وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ"],
  ["b", 7, "رواه أبو داود", "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ|عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ"],
  ["b", 1, "رواه أبو داود وابن ماجه", "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ،|اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ|فِي دِينِي وَدُنْيَايَ وَأَهْلِي، وَمَالِي،|اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي،|اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي،|وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي،|وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي"],
  ["b", 1, "رواه الترمذي وأبو داود", "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ|فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ،|أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ،|أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ،|وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ"],
  ["b", 3, "رواه أبو داود والترمذي", "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ|فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ"],
  ["b", 3, "رواه أبو داود والترمذي", "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا،|وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا"],
  ["b", 1, "رواه الحاكم", "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ|أَصْلِحْ لِي شَأْنِي كُلَّهُ|وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ"],
  ["b", 1, "رواه أبو داود", "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ،|اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ:|فَتْحَهُ، وَنَصْرَهُ، وَنُورَهُ، وَبَرَكَتَهُ، وَهُدَاهُ،|وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ",
    "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ،|اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ:|فَتْحَهَا، وَنَصْرَهَا، وَنُورَهَا، وَبَرَكَتَهَا، وَهُدَاهَا،|وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهَا وَشَرِّ مَا بَعْدَهَا"],
  ["b", 1, "رواه أحمد", "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ،|وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ،|وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ،|حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
    "أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ،|وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ،|وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ،|حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ"],
  ["b", 100, "رواه مسلم", "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ"],
  ["b", 100, "متفق عليه", "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ،|لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ"],
  ["m", 3, "رواه مسلم", "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ،|وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ"],
  ["m", 1, "رواه ابن ماجه", "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا،|وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا"],
  ["b", 100, "متفق عليه", "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ"],
  ["e", 3, "رواه أحمد", "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ"],
  ["b", 100, "الصلاة على النبي ﷺ", "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ"],
];
// The six texts for noon, and for the Lock Screen.
const NOON = [
  ["b", 1, "سورة الأحقاف، آية 15", "﴿رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَى وَالِدَيَّ|وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ|وَأَصْلِحْ لِي فِي ذُرِّيَّتِي|إِنِّي تُبْتُ إِلَيْكَ وَإِنِّي مِنَ الْمُسْلِمِينَ﴾"],
  ["b", 1, "رواه مسلم", "اللهم إني أعوذ بك من زوال نعمتك،|وتحوّل عافيتك، وفُجاءة نقمتك،|وجميع سخطك"],
  ["b", 1, "رواه أبو داود", "اللهم أعنّي على ذكرك وشكرك وحسن عبادتك"],
  ["b", 1, "متفق عليه", "سبحان الله وبحمده، سبحان الله العظيم"],
  ["b", 1, "رواه مسلم", "سبحان الله، والحمد لله،|ولا إله إلا الله، والله أكبر"],
  ["b", 1, "متفق عليه", "سبحان الله وبحمده"],
];
// After each prayer, and before sleep. A fifth value says after which prayers alone.
const [KURSI, IKHLAS, FALAQ, NAS] = ADHKAR.slice(0, 4).map(d => d[3]);
const PRAYER = [
  ["b", 3, "رواه مسلم", "أَسْتَغْفِرُ اللَّهَ"],
  ["b", 1, "رواه مسلم", "اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ،|تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ"],
  ["b", 1, "متفق عليه", "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ،|لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ،|اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ،|وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ"],
  ["b", 1, "رواه مسلم", "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ،|لَهُ الْمُلْكُ، وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.|لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ،|لَا إِلَهَ إِلَّا اللَّهُ، وَلَا نَعْبُدُ إِلَّا إِيَّاهُ،|لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ،|لَا إِلَهَ إِلَّا اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ|وَلَوْ كَرِهَ الْكَافِرُونَ"],
  ["b", 33, "رواه مسلم", "سُبْحَانَ اللَّهِ"],
  ["b", 33, "رواه مسلم", "الْحَمْدُ لِلَّهِ"],
  ["b", 33, "رواه مسلم", "اللَّهُ أَكْبَرُ"],
  ["b", 1, "رواه مسلم", "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ،|لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ"],
  ["b", 1, "آية الكرسي", KURSI],
  ["b", 1, "سورة الإخلاص", IKHLAS],
  ["b", 1, "سورة الفلق", FALAQ],
  ["b", 1, "سورة الناس", NAS],
  ["b", 1, "رواه أبو داود", "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ"],
  ["b", 10, "رواه الترمذي", "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ،|لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", "بعد الفجر والمغرب"],
  ["b", 1, "رواه ابن ماجه", "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا،|وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا", "بعد الفجر"],
];
const SLEEP = [
  ["b", 3, "سورة الإخلاص", IKHLAS],
  ["b", 3, "سورة الفلق", FALAQ],
  ["b", 3, "سورة الناس", NAS],
  ["b", 1, "آية الكرسي", KURSI],
  ["b", 1, "خواتيم البقرة", "﴿آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ|كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ|لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ|وَقَالُوا سَمِعْنَا وَأَطَعْنَا|غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ (285)|لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا|لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ|رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا|رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا|كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا|رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ|وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا|أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ (286)﴾"],
  ["b", 1, "متفق عليه", "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ،|فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا،|وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا،|بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ"],
  ["b", 1, "رواه مسلم", "اللَّهُمَّ إِنَّكَ خَلَقْتَ نَفْسِي وَأَنْتَ تَوَفَّاهَا،|لَكَ مَمَاتُهَا وَمَحْيَاهَا،|إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا،|وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا.|اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ"],
  ["b", 1, "رواه أبو داود", "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ"],
  ["b", 1, "رواه البخاري", "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا"],
  ["b", 33, "متفق عليه", "سُبْحَانَ اللَّهِ"],
  ["b", 33, "متفق عليه", "الْحَمْدُ لِلَّهِ"],
  ["b", 34, "متفق عليه", "اللَّهُ أَكْبَرُ"],
  ["b", 1, "رواه مسلم", "اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَرَبَّ الْأَرْضِ،|وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ،|فَالِقَ الْحَبِّ وَالنَّوَى،|وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ، وَالْفُرْقَانِ،|أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ.|اللَّهُمَّ أَنْتَ الْأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ،|وَأَنْتَ الْآخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ،|وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ،|وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَيْءٌ،|اقْضِ عَنَّا الدَّيْنَ وَأَغْنِنَا مِنَ الْفَقْرِ"],
  ["b", 1, "رواه مسلم", "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا، وَآوَانَا،|فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ"],
  ["b", 1, "رواه الترمذي وأبو داود", ADHKAR[12][3]],
  ["b", 1, "متفق عليه", "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ،|وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ،|رَغْبَةً وَرَهْبَةً إِلَيْكَ،|لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ،|آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ،|وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ"],
];
const listOf = rows => rows.map(d => ({ times: d[1], from: d[2], text: d[3], only: d[4] }));
// morning, noon, evening, sleep, after prayer
const LISTS = [
  listOf(ADHKAR.filter(d => d[0] !== "e").map(d => d.slice(0, 4))),
  listOf(NOON),
  listOf(ADHKAR.filter(d => d[0] !== "m").map(d => [d[0], d[1], d[2], d[4] ?? d[3]])),
  listOf(SLEEP),
  listOf(PRAYER),
];
const NAMES = ["أذكار الصباح", "ذِكر اليوم", "أذكار المساء", "أذكار النوم", "أذكار بعد الصلاة"];
const SHORT = ["الصباح", "الظهر", "المساء", "النوم", "بعد الصلاة"];
const GROUNDS = [["#A04456", "#925026"], ["#A83C5F", "#954275"], ["#4B2A5E", "#96475A"], ["#241631", "#452046"], ["#7E1F3C", "#4A1229"]];
// Copy this line, and read values only by it: ctx.settings can be missing.
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const CHOICES = ["تلقائي حسب الوقت", "أذكار الصباح", "أذكار المساء", "بعد الصلاة", "قبل النوم"];
const PARTS = [null, 0, 2, 4, 3];

// How often a text is said, in words.
const timesOf = n => (n === 1 ? "مرة واحدة" : n + (n > 10 ? " مرة" : " مرات"));
const LOCK = [NOON[2], NOON[3], NOON[5], SLEEP[8]];

// [letters up to, font] for each size. A text longer than the last one goes on over several pages.
const FONTS = {
  small: [[18, 17], [34, 15], [54, 13]],
  medium: [[18, 28], [44, 20], [84, 17], [112, 15]],
  large: [[20, 34], [100, 28], [170, 20], [270, 17]],
  extraLarge: [[60, 34], [200, 28], [420, 20]],
  extraWide: [[60, 34], [150, 28], [420, 20]],
};
const sizeOf = s => s.replace(/[\u064B-\u0652]/g, "").length;
const pagesOf = (text, family) => {
  const room = FONTS[family] ?? FONTS.medium, cap = room[room.length - 1][0], parts = text.split("|");
  if (sizeOf(parts.join(" ")) <= cap) return [parts.join(" ")];
  const size = sizeOf(parts.join(" ")), total = Math.ceil(size / cap), split = goal => parts.reduce((pages, p) => {
    const now = pages[pages.length - 1], next = now ? now + " " + p : p;
    return now && sizeOf(next) > goal ? [...pages, p] : [...pages.slice(0, -1), next];
  }, [""]);
  // The most even pages that need no more than the least number of them.
  let goal = Math.ceil(size / total);
  while (goal < cap && split(goal).length > total) goal += 3;
  return split(Math.min(goal, cap));
};

const HOURS = [5, 12, 16, 22], HOUR = 3600000;
// The part of the day: morning from 5, noon from 12, evening from 16 (after Asr), sleep from 22 until 5.
const partAt = now => { const h = new Date(now).getHours(); return h >= 5 && h < 12 ? 0 : h >= 12 && h < 16 ? 1 : h >= 16 && h < 22 ? 2 : 3; };
const dayAfter = (now, hours) => { const d = new Date(now - hours * HOUR); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); };
const REST = HOUR; // the adhkar after prayer start again 1 hour after the last tap
// Each part keeps its own place and counts, so that 2 copies of the widget do not disturb each other.
// What the person picked on the widget itself wins over the clock, until 1 hour after the last tap. AUTO is "by the time".
const AUTO = -1, OPEN = 2 * 60000; // the menu closes by itself after 2 minutes
const viewOf = ctx => { const v = ctx.state.views?.[settingsOf(ctx).option]; return v && ctx.now - v.at < REST ? v : { part: null, at: 0, menu: 0 }; };
const setView = (ctx, v) => { ctx.state.views = { ...ctx.state.views, [settingsOf(ctx).option]: { ...viewOf(ctx), at: ctx.now, ...v } }; };
const chosen = ctx => viewOf(ctx).part ?? PARTS[CHOICES.indexOf(settingsOf(ctx).option)] ?? AUTO;
const menuOpen = ctx => ctx.family !== "small" && ctx.now - viewOf(ctx).menu < OPEN;
const current = ctx => {
  const pick = chosen(ctx), part = pick === AUTO ? partAt(ctx.now) : pick, kept = ctx.state.parts?.[part];
  const day = part === 4 ? 0 : dayAfter(ctx.now, part === 3 ? 12 : 5);
  const s = kept && kept.day === day && (part !== 4 || ctx.now - kept.at < REST) ? kept : { item: 0, pages: {}, counts: {} };
  const list = LISTS[part], item = Math.min(s.item, list.length - 1), d = list[item], pages = pagesOf(d.text, ctx.family);
  const count = i => s.counts[i] ?? 0, full = i => count(i) >= list[i].times, ready = list.filter((_, i) => full(i)).length;
  return { day, part, list, item, d, pages, page: Math.min(s.pages[ctx.family] ?? 0, pages.length - 1), count: count(item), done: full(item), full, all: ready === list.length && s.item >= list.length, pagesState: s.pages, counts: s.counts };
};
const keep = (ctx, c, item, pages, counts) => { ctx.state.parts = { ...ctx.state.parts, [c.part]: { day: c.day, at: ctx.now, item, pages, counts } }; setView(ctx, {}); };
// One tap stands for 10 of 100, 11 of 33, else for 1.
const stepOf = t => (t === 100 ? 10 : t >= 33 ? 11 : 1);

const WHITE = "#FFFFFF", SOFT = "#FFFFFFE6";
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
// Invisible direction marks keep the brackets and commas on their right-to-left side on any iPhone.
const rtl = s => "\u200F" + s.replace(/،/g, "،\u200F") + "\u200F";
const line = (s, font, o = {}) => Text(rtl(s), { font, color: SOFT, textAlign: "center", lineLimit: 1, minScale: 0.8, maxWidth: "infinity", ...o });
const words = (s, family, o = {}) => {
  const n = sizeOf(s), font = (FONTS[family].find(([max]) => n <= max) ?? FONTS[family][FONTS[family].length - 1])[1];
  return Text(rtl(s), { font, weight: "medium", color: WHITE, textAlign: "center", lineGap: font > 17 && family !== "medium" ? 4 : 0, lineLimit: 14, minScale: 0.6, accentable: true, ...FULL, ...o });
};
// No dark word on a solid white shape: the clear Home Screen paints both white, and the word would vanish.
const mainButton = (word, icon, action, w, h, font, label) => Button({ action, label },
  HStack({ spacing: w < 100 ? 4 : 6, width: w, height: h, background: "#FFFFFF24", clip: "capsule", border: { color: WHITE, width: 2 } },
    icon ? Icon(icon, { font: w < 100 ? 13 : 17, weight: "bold", color: WHITE, effect: { value: word } }) : null,
    Text(rtl(word), { font, weight: "medium", color: WHITE, lineLimit: 1, minScale: 0.8 })));
const readButton = (c, w, h, font) => {
  const t = c.d.times, word = t === 1 || c.done ? "قرأته" : c.count + " من " + t;
  return mainButton(t > 1 && !c.done && w > 120 ? "قرأته " + word : word, c.done ? "check" : null, "read", w, h, font, c.done ? "تمت القراءة" : t > 1 ? "قرأته " + c.count + " من " + t : "قرأته");
};
const nextButton = (w, h, font) => Button({ action: "next", label: "التالي" },
  HStack({ width: w, height: h, background: "#FFFFFF1C", clip: "capsule" },
    font ? Text("التالي", { font, weight: "regular", color: WHITE, lineLimit: 1 }) : Icon("caret-left", { font: 17, weight: "semibold", color: WHITE, label: "التالي" })));
const menuButton = (w, h, font) => Button({ action: "menu", label: "اختيار الأذكار" },
  HStack({ width: w, height: h, background: "#FFFFFF1C", clip: "capsule" }, Text("الأذكار", { font, weight: "regular", color: WHITE, lineLimit: 1 })));
// Placed by offsets, so that the first one stands at the right whatever the direction of the app is.
const row = (total, h, ...parts) => {
  let right = total / 2;
  return ZStack({ width: total, height: h }, ...parts.map(([w, node]) => { const x = right - w / 2; right -= w + 8; return VStack({ offset: { x, y: 0 } }, node); }));
};
const buttons = (c, total, h, font) => {
  if (total < 200) return row(total, h, [total - 44, readButton(c, total - 44, h, font)], [36, nextButton(36, h, 0)]);
  const side = h > 40 ? 92 : 80, read = total - 16 - 2 * side;
  return row(total, h, [read, readButton(c, read, h, font)], [side, nextButton(side, h, font)], [side, menuButton(side, h, font)]);
};
// The choice of adhkar: one tap opens them. The one that shows now has the white border and the check.
const MENU = [[0, "الصباح"], [1, "الظهر"], [2, "المساء"], [4, "بعد الصلاة"], [3, "قبل النوم"], [AUTO, "تلقائي"]];
const menu = (ctx, root) => {
  const cols = ctx.family === "medium" || ctx.family === "extraWide" ? 3 : 1, rows = 6 / cols, total = ctx.width - 32, now = chosen(ctx);
  const w = (total - 8 * (cols - 1)) / cols, h = Math.min(72, Math.floor((ctx.height - 32 - 8 * (rows - 1)) / rows)), font = cols === 3 && ctx.width < 400 ? 15 : 20;
  const tile = ([part, name]) => [w, Button({ action: "pick", args: { part }, label: part === now ? name + "، المختار الآن" : name },
    (cols === 3 ? VStack : HStack)({ spacing: cols === 3 ? 2 : 6, width: w, height: h, background: part === now ? "#FFFFFF24" : "#FFFFFF1C", cornerRadius: 20, ...(part === now ? { border: { color: WHITE, width: 2 } } : {}) },
      part === now ? Icon("check", { font: 17, weight: "bold", color: WHITE }) : null,
      Text(rtl(name), { font, weight: "medium", color: WHITE, lineLimit: 1, minScale: 0.8 })))];
  return VStack({ ...root, padding: 0 }, VStack({ spacing: 8, margin: -4 }, ...Array.from({ length: rows }, (_, i) => row(total, h, ...MENU.slice(i * cols, i * cols + cols).map(tile)))));
};

widget = {
  layout: 2,
  settings: { option: { title: "الأذكار", type: "list", choices: CHOICES, default: CHOICES[0] } },
  initialState: { parts: {}, views: {} },
  leftOut: { small: ["menu", "pick"] },
  refreshMinutes: 360,
  actions: {
    // A tap on a finished text takes it back.
    read(ctx) {
      const c = current(ctx), t = c.d.times, step = stepOf(t), up = c.count + step, n = c.done ? 0 : t - up < step / 2 ? t : up;
      keep(ctx, c, c.item, n > 0 && n < t ? {} : c.pagesState, { ...c.counts, [c.item]: n });
    },
    // The next page of a long text, then the next text that is not read yet. After the last one: the end.
    next(ctx) {
      const c = current(ctx), n = c.list.length;
      if (!c.done && c.page < c.pages.length - 1) return keep(ctx, c, c.item, { ...c.pagesState, [ctx.family]: c.page + 1 }, c.counts);
      const to = Array.from({ length: n }, (_, k) => (c.item + 1 + k) % n).find(i => !c.full(i));
      keep(ctx, c, to ?? n, {}, c.counts);
    },
    menu(ctx) { setView(ctx, { menu: ctx.now }); },
    pick(ctx, args) { setView(ctx, { part: args.part, menu: 0 }); },
    restart(ctx) { keep(ctx, current(ctx), 0, {}, {}); },
  },
  timeline(ctx) {
    const d = new Date(ctx.now), rest = (ctx.state.parts?.[4]?.at ?? 0) + REST + 1000;
    const views = Object.values(ctx.state.views ?? {}).flatMap(v => [v.at + REST + 1000, (v.menu ?? 0) + OPEN + 1000]);
    return [rest, ...views, ...[0, 1].flatMap(n => HOURS.map(h => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, h).getTime() + 1000))]
      .filter(at => at > ctx.now).sort((a, b) => a - b).slice(0, 8).map(at => ({ at, state: {} }));
  },
  render(ctx) {
    const f = ctx.family, c = current(ctx), wide = ctx.width - 32, small = f === "small", big = f === "large" || f === "extraLarge";
    const root = { containerBackground: { linear: GROUNDS[c.part], from: "topLeading", to: "bottomTrailing" }, tint: WHITE, color: WHITE, padding: 4, spacing: 0, ...FULL };
    if (menuOpen(ctx)) return menu(ctx, root);
    if (c.all) return VStack(root,
      VStack({ spacing: 6, ...FULL }, Icon("check-circle", { font: big || f === "extraWide" ? 48 : 34, color: WHITE, label: "تمت القراءة" }),
        Text(rtl("اكتملت " + (c.part === 1 ? "الأذكار" : NAMES[c.part])), { font: small ? 15 : big || f === "extraWide" ? 28 : 20, weight: "medium", color: WHITE, textAlign: "center", lineLimit: 2, minScale: 0.7, accentable: true })),
      VStack({ margin: { horizontal: -4, bottom: -4 } }, small ? mainButton("من جديد", null, "restart", wide, 36, 13, "من جديد")
        : row(310, big ? 44 : 32, [151, mainButton("من جديد", null, "restart", 151, big ? 44 : 32, big ? 17 : 15, "من جديد")], [151, menuButton(151, big ? 44 : 32, big ? 17 : 15)])));
    const place = c.item + 1 + " من " + c.list.length, part = c.pages.length > 1 ? "جزء " + (c.page + 1) + " من " + c.pages.length : "";
    if (f === "extraWide") {
      const side = 200, room = ctx.width - 40 - side - 32;
      return ZStack(root,
        VStack({ spacing: 12, width: room, maxHeight: "infinity", offset: { x: (side + 32) / 2, y: 0 } }, words(c.pages[c.page], f), line([c.d.only, c.d.from, timesOf(c.d.times), part].filter(Boolean).join(" · "), 17)),
        VStack({ spacing: 12, width: side, offset: { x: -(room + 32) / 2, y: 0 } }, line(NAMES[c.part], 20, { weight: "medium" }), line(place, 17), readButton(c, side, 44, 17), row(side, 44, [96, nextButton(96, 44, 17)], [96, menuButton(96, 44, 17)])));
    }
    // Every text says how often it is said.
    const times = timesOf(c.d.times);
    const meta = small ? (c.d.times > 1 && c.page === 0 ? times : part || c.d.only || c.d.from) : big ? [c.d.only, c.d.from, times, part].filter(Boolean).join(" · ")
      : [c.d.only ?? SHORT[c.part], c.d.from, times, c.pages.length > 1 ? c.page + 1 + "/" + c.pages.length : ""].filter(Boolean).join(" · ");
    return VStack(root,
      big ? line(NAMES[c.part] + " · " + place, 17, { weight: "medium", padding: { bottom: 8 } }) : null,
      words(c.pages[c.page], f),
      line(meta, big ? 17 : small || sizeOf(meta) > 38 ? 13 : 15, { padding: { top: big ? 8 : 6, bottom: big ? 16 : 8 } }),
      VStack({ margin: { horizontal: -4, bottom: -4 } }, buttons(c, wide, big ? 44 : small ? 36 : 32, big ? 17 : small ? 13 : 15)));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => VStack({ spacing: 0 },
      Icon(current(ctx).all ? "check" : "book-open", { font: 20, label: current(ctx).all ? "تمت القراءة" : "لم يُقرأ بعد" }),
      Text("ذِكر", { font: 13, weight: "medium", lineLimit: 1 })),
    rectangular: ctx => VStack({ spacing: 0, ...FULL },
      Text(rtl(LOCK[partAt(ctx.now)][3]), { font: 15, weight: "medium", textAlign: "center", lineLimit: 2, minScale: 0.7, maxWidth: "infinity" }),
      Text(rtl(LOCK[partAt(ctx.now)][2]), { font: 13, color: "secondary", textAlign: "center", lineLimit: 1, maxWidth: "infinity" })),
    inline: () => Text("سبحان الله وبحمده"),
  },
};
