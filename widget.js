// ذِكر اليوم: morning adhkar, six texts at noon, evening adhkar. Checked against Hisn al-Muslim and the Quran text.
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
const LISTS = [
  ADHKAR.filter(d => d[0] !== "e").map(d => ({ times: d[1], from: d[2], text: d[3] })),
  NOON.map(d => ({ times: d[1], from: d[2], text: d[3] })),
  ADHKAR.filter(d => d[0] !== "m").map(d => ({ times: d[1], from: d[2], text: d[4] ?? d[3] })),
];
const NAMES = ["أذكار الصباح", "ذِكر اليوم", "أذكار المساء"];
// How often a text is said, in words.
const timesOf = n => (n === 1 ? "مرة واحدة" : n + (n > 10 ? " مرة" : " مرات"));
const LOCK = [NOON[2], NOON[3], NOON[5]];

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

const HOURS = [5, 12, 16];
// The part of the day as a whole number: morning from 5, noon from 12, evening from 16 (after Asr) until 5.
const slotOf = now => {
  const d = new Date(now - 5 * 3600000), h = new Date(now).getHours();
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) * 3 + (h >= 5 && h < 12 ? 0 : h >= 12 && h < 16 ? 1 : 2);
};
const current = ctx => {
  const slot = slotOf(ctx.now), s = ctx.state.session === slot ? ctx.state : { item: 0, pages: {}, counts: {} };
  const part = slot % 3, list = LISTS[part], item = Math.min(s.item, list.length - 1), d = list[item], pages = pagesOf(d.text, ctx.family);
  const count = i => s.counts[i] ?? 0, full = i => count(i) >= list[i].times, ready = list.filter((_, i) => full(i)).length;
  return { slot, part, list, item, d, pages, page: Math.min(s.pages[ctx.family] ?? 0, pages.length - 1), count: count(item), done: full(item), full, ready, all: ready === list.length && s.item >= list.length, pagesState: s.pages, counts: s.counts };
};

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
  return mainButton(t > 1 && !c.done && w > 100 ? "قرأته " + word : word, c.done ? "check" : null, "read", w, h, font, c.done ? "تمت القراءة" : t > 1 ? "قرأته " + c.count + " من " + t : "قرأته");
};
const nextButton = (w, h, font) => Button({ action: "next", label: "التالي" },
  HStack({ width: w, height: h, background: "#FFFFFF1C", clip: "capsule" },
    font ? Text("التالي", { font, weight: "regular", color: WHITE, lineLimit: 1 }) : Icon("caret-left", { font: 17, weight: "semibold", color: WHITE, label: "التالي" })));
// Placed by offsets, so that قرأته stands at the right whatever the direction of the app is.
const buttons = (c, total, h, nextWidth, font) => {
  const next = nextWidth ?? (total - 8) / 2, read = total - 8 - next;
  return ZStack({ width: total, height: h },
    VStack({ offset: { x: (total - read) / 2, y: 0 } }, readButton(c, read, h, font)),
    VStack({ offset: { x: (next - total) / 2, y: 0 } }, nextButton(next, h, nextWidth === 36 ? 0 : font)));
};

widget = {
  layout: 2,
  initialState: { session: 0, item: 0, pages: {}, counts: {} },
  refreshMinutes: 360,
  actions: {
    // A text of 100 times goes up by 10 at each tap. A tap on a finished one takes it back.
    read(ctx) {
      const c = current(ctx), n = c.done ? 0 : Math.min(c.d.times, c.count + (c.d.times === 100 ? 10 : 1));
      Object.assign(ctx.state, { session: c.slot, item: c.item, pages: n > 0 && n < c.d.times ? {} : c.pagesState, counts: { ...c.counts, [c.item]: n } });
    },
    // The next page of a long text, then the next text that is not read yet. After the last one: the end.
    next(ctx) {
      const c = current(ctx), n = c.list.length;
      if (!c.done && c.page < c.pages.length - 1) return void Object.assign(ctx.state, { session: c.slot, item: c.item, counts: c.counts, pages: { ...c.pagesState, [ctx.family]: c.page + 1 } });
      const to = Array.from({ length: n }, (_, k) => (c.item + 1 + k) % n).find(i => !c.full(i));
      Object.assign(ctx.state, { session: c.slot, item: to ?? n, pages: {}, counts: c.counts });
    },
    restart(ctx) { Object.assign(ctx.state, { session: slotOf(ctx.now), item: 0, pages: {}, counts: {} }); },
  },
  timeline(ctx) {
    const d = new Date(ctx.now);
    return [0, 1, 2].flatMap(n => HOURS.map(h => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, h).getTime() + 1000))
      .filter(at => at > ctx.now).slice(0, 5).map(at => ({ at, state: {} }));
  },
  render(ctx) {
    const f = ctx.family, c = current(ctx), wide = ctx.width - 32, small = f === "small", big = f === "large" || f === "extraLarge";
    const root = { containerBackground: { linear: ["#4B2A5E", "#96475A"], from: "topLeading", to: "bottomTrailing" }, tint: WHITE, color: WHITE, padding: 4, spacing: 0, ...FULL };
    if (c.all) return VStack(root,
      VStack({ spacing: 6, ...FULL }, Icon("check-circle", { font: big || f === "extraWide" ? 48 : 34, color: WHITE, label: "تمت القراءة" }),
        Text(rtl("اكتملت " + (c.part === 1 ? "أذكارك" : NAMES[c.part])), { font: small ? 15 : big || f === "extraWide" ? 28 : 20, weight: "medium", color: WHITE, textAlign: "center", lineLimit: 2, minScale: 0.7, accentable: true })),
      VStack({ margin: { horizontal: -4, bottom: -4 } }, mainButton("من جديد", null, "restart", f === "extraWide" ? 200 : wide, big ? 44 : small ? 36 : 32, big ? 17 : small ? 13 : 15, "من جديد")));
    const place = c.item + 1 + " من " + c.list.length, part = c.pages.length > 1 ? "جزء " + (c.page + 1) + " من " + c.pages.length : "";
    if (f === "extraWide") {
      const side = 200, room = ctx.width - 40 - side - 32;
      return ZStack(root,
        VStack({ spacing: 12, width: room, maxHeight: "infinity", offset: { x: (side + 32) / 2, y: 0 } }, words(c.pages[c.page], f), line([c.d.from, timesOf(c.d.times), part].filter(Boolean).join(" · "), 17)),
        VStack({ spacing: 12, width: side, offset: { x: -(room + 32) / 2, y: 0 } }, line(NAMES[c.part], 20, { weight: "medium" }), line(place, 17), readButton(c, side, 44, 17), nextButton(side, 44, 17)));
    }
    // Every text says how often it is said.
    const times = timesOf(c.d.times);
    const meta = small ? (c.d.times > 1 && c.page === 0 ? times : part || c.d.from) : [c.d.from, times, part].filter(Boolean).join(" · ");
    return VStack(root,
      big ? line(NAMES[c.part] + " · " + place, 17, { weight: "medium", padding: { bottom: 8 } }) : null,
      words(c.pages[c.page], f),
      line(meta, big ? 17 : small || sizeOf(meta) > 38 ? 13 : 15, { padding: { top: big ? 8 : 6, bottom: big ? 16 : 8 } }),
      VStack({ margin: { horizontal: -4, bottom: -4 } }, buttons(c, wide, big ? 44 : small ? 36 : 32, small ? 36 : undefined, big ? 17 : small ? 13 : 15)));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => VStack({ spacing: 0 },
      Icon(current(ctx).all ? "check" : "book-open", { font: 20, label: current(ctx).all ? "تمت القراءة" : "لم يُقرأ بعد" }),
      Text("ذِكر", { font: 13, weight: "medium", lineLimit: 1 })),
    rectangular: ctx => VStack({ spacing: 0, ...FULL },
      Text(rtl(LOCK[slotOf(ctx.now) % 3][3]), { font: 15, weight: "medium", textAlign: "center", lineLimit: 2, minScale: 0.7, maxWidth: "infinity" }),
      Text(rtl(LOCK[slotOf(ctx.now) % 3][2]), { font: 13, color: "secondary", textAlign: "center", lineLimit: 1, maxWidth: "infinity" })),
    inline: () => Text("سبحان الله وبحمده"),
  },
};
