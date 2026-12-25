/* Umrah Guide — content.
 * Every recitation carries Arabic (ar), meaning (en) and its sources.
 * Grades: "sahih", "hasan", "athar" (a Companion's practice), "quran", "general".
 * Hadith numbers follow sunnah.com numbering.
 */

const S = (label, url, grade) => ({ label, url, grade });
const sun = (book, n) => `https://sunnah.com/${book}:${n}`;
const qur = (s, a) => `https://quran.com/${s}/${a}`;
const qr = (path) => `https://quran.com/${path}`;

/* Recitations used across screens */
const DUA = {
  travel: {
    title: "Dua for travel",
    ar: "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، ﴿سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ ۝ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ﴾، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ",
    en: "Allah is the Greatest (×3). Glory be to the One who has subjected this to us, and we could never have done it ourselves, and to our Lord we will surely return. O Allah, we ask You on this journey for righteousness and piety, and for deeds that please You. O Allah, make this journey easy for us and shorten its distance. O Allah, You are the Companion on the journey and the Guardian of the family. O Allah, I seek refuge in You from the hardship of travel, from distressing sights, and from an evil return to wealth and family.",
    src: [S("Ṣaḥīḥ Muslim 1342", sun("muslim", 1342), "sahih"), S("Qur'an 43:13–14", qr("43/13-14"), "quran")],
  },
  niyyah: {
    title: "Intention (niyyah) — said once at the miqat",
    ar: "لَبَّيْكَ عُمْرَةً",
    en: "Here I am (O Allah), for ʿUmrah.",
    src: [S("Ṣaḥīḥ Muslim 1232 (Anas: «لَبَّيْكَ عُمْرَةً وَحَجًّا»)", sun("muslim", 1232), "sahih"), S("Ṣaḥīḥ al-Bukhārī 1534 («وَقُلْ عُمْرَةً فِي حَجَّةٍ»)", sun("bukhari", 1534), "sahih")],
  },
  condition: {
    title: "Condition (only if you fear being prevented — illness, etc.)",
    ar: "اللَّهُمَّ مَحِلِّي حَيْثُ حَبَسْتَنِي",
    en: "O Allah, my place of leaving iḥrām is wherever You hold me back.",
    src: [S("Ṣaḥīḥ al-Bukhārī 5089", sun("bukhari", 5089), "sahih"), S("Ṣaḥīḥ Muslim 1207", sun("muslim", 1207), "sahih")],
  },
  talbiyah: {
    title: "Talbiyah",
    ar: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ",
    en: "Here I am, O Allah, here I am. Here I am — You have no partner — here I am. Indeed all praise, all blessings and all dominion belong to You. You have no partner.",
    src: [S("Ṣaḥīḥ al-Bukhārī 1549", sun("bukhari", 1549), "sahih"), S("Ṣaḥīḥ Muslim 1184", sun("muslim", 1184), "sahih")],
  },
  talbiyahExtra: {
    title: "Also reported from the Prophet ﷺ (optional)",
    ar: "لَبَّيْكَ إِلَهَ الْحَقِّ لَبَّيْكَ",
    en: "Here I am, O God of Truth, here I am.",
    src: [S("Sunan Ibn Mājah 2920", sun("ibnmajah", 2920), "sahih"), S("Sunan an-Nasā'ī 2752 (ṣaḥīḥ, al-Albānī)", sun("nasai", 2752), "sahih")],
  },
  enterMasjid1: {
    title: "On entering the masjid",
    ar: "أَعُوذُ بِاللَّهِ الْعَظِيمِ، وَبِوَجْهِهِ الْكَرِيمِ، وَسُلْطَانِهِ الْقَدِيمِ، مِنَ الشَّيْطَانِ الرَّجِيمِ",
    en: "I seek refuge in Allah the Almighty, in His Noble Face and His eternal authority, from Satan the outcast.",
    src: [S("Sunan Abī Dāwūd 466 — ṣaḥīḥ (al-Albānī)", sun("abudawud", 466), "sahih")],
  },
  enterMasjid2: {
    title: "Send peace and blessings on the Prophet ﷺ, then say",
    ar: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    en: "O Allah, open for me the gates of Your mercy.",
    src: [S("Ṣaḥīḥ Muslim 713", sun("muslim", 713), "sahih"), S("Sunan Abī Dāwūd 465 (first send peace on the Prophet ﷺ) — ṣaḥīḥ", sun("abudawud", 465), "sahih"), S("Sunan Ibn Mājah 772 — ṣaḥīḥ", sun("ibnmajah", 772), "sahih")],
  },
  blackStone: {
    title: "At the Black Stone (every round)",
    ar: "اللَّهُ أَكْبَرُ",
    en: "Allah is the Greatest.",
    src: [S("Ṣaḥīḥ al-Bukhārī 1613 — he ﷺ pointed to the Corner and said takbīr", sun("bukhari", 1613), "sahih")],
  },
  blackStoneBismillah: {
    title: "Ibn ʿUmar would say (optional)",
    ar: "بِسْمِ اللَّهِ، وَاللَّهُ أَكْبَرُ",
    en: "In the name of Allah, and Allah is the Greatest.",
    src: [S("Al-Bayhaqī, as-Sunan al-Kubrā 9342 — Ibn ʿUmar's practice; Ibn Ḥajar: chain ṣaḥīḥ", "https://hadithunlocked.com/bayhaqi:9342", "athar")],
  },
  rabbana: {
    title: "Between the Yemeni Corner and the Black Stone",
    ar: "﴿رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ﴾",
    en: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
    src: [S("Sunan Abī Dāwūd 1892 — ḥasan (al-Albānī)", sun("abudawud", 1892), "hasan"), S("Qur'an 2:201", qur(2, 201), "quran")],
  },
  generalDhikr: {
    title: "General dhikr — any time (not specific to ṭawāf)",
    ar: "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ",
    en: "Glory be to Allah, all praise is for Allah, there is no god but Allah, and Allah is the Greatest — the four phrases most beloved to Allah.",
    src: [S("Ṣaḥīḥ Muslim 2137", sun("muslim", 2137), "sahih")],
  },
  maqamVerse: {
    title: "Approaching Maqām Ibrāhīm",
    ar: "﴿وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى﴾",
    en: "And take the station of Ibrāhīm as a place of prayer.",
    src: [S("Qur'an 2:125", qur(2, 125), "quran"), S("Ṣaḥīḥ Muslim 1218 (Jābir's description of the Prophet's ﷺ pilgrimage)", sun("muslim", 1218), "sahih")],
  },
  fatihah: {
    title: "Sūrat al-Fātiḥah — in every rakʿah",
    ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾",
    en: "In the name of Allah, the Most Compassionate, the Most Merciful. All praise is for Allah, Lord of all worlds, the Most Compassionate, the Most Merciful, Master of the Day of Judgement. You alone we worship and You alone we ask for help. Guide us along the straight path — the path of those You have blessed, not those who earned Your anger, nor those who went astray.",
    src: [S("Qur'an 1:1–7", qr("1"), "quran")],
  },
  kafirun: {
    title: "1st rakʿah — after al-Fātiḥah: Sūrat al-Kāfirūn",
    ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ — قُلْ يَا أَيُّهَا الْكَافِرُونَ ﴿١﴾ لَا أَعْبُدُ مَا تَعْبُدُونَ ﴿٢﴾ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ﴿٣﴾ وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ ﴿٤﴾ وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ﴿٥﴾ لَكُمْ دِينُكُمْ وَلِيَ دِينِ ﴿٦﴾",
    en: "Say: O disbelievers, I do not worship what you worship, nor do you worship what I worship. I will never worship what you worship, nor will you ever worship what I worship. To you your religion, and to me mine.",
    src: [S("Qur'an 109", qr("109"), "quran"), S("Sunan an-Nasā'ī 2963 — al-Kāfirūn then al-Ikhlāṣ (ṣaḥīḥ)", sun("nasai", 2963), "sahih"), S("Ṣaḥīḥ Muslim 1218", sun("muslim", 1218), "sahih")],
  },
  ikhlas: {
    title: "2nd rakʿah — after al-Fātiḥah: Sūrat al-Ikhlāṣ",
    ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ — قُلْ هُوَ اللَّهُ أَحَدٌ ﴿١﴾ اللَّهُ الصَّمَدُ ﴿٢﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ﴿٤﴾",
    en: "Say: He is Allah, the One. Allah, the Self-Sufficient. He neither begets nor was He begotten, and there is none comparable to Him.",
    src: [S("Qur'an 112", qr("112"), "quran"), S("Sunan an-Nasā'ī 2963 (ṣaḥīḥ)", sun("nasai", 2963), "sahih"), S("Ṣaḥīḥ Muslim 1218", sun("muslim", 1218), "sahih")],
  },
  zamzam: {
    title: "The Prophet ﷺ said about Zamzam",
    ar: "«مَاءُ زَمْزَمَ لِمَا شُرِبَ لَهُ» — «إِنَّهَا مُبَارَكَةٌ، إِنَّهَا طَعَامُ طُعْمٍ»",
    en: "“Zamzam water is for whatever it is drunk for.” — “It is blessed; it is food that nourishes.”",
    src: [S("Sunan Ibn Mājah 3062 — ṣaḥīḥ (al-Albānī)", sun("ibnmajah", 3062), "sahih"), S("Ṣaḥīḥ Muslim 2473", sun("muslim", 2473), "sahih")],
  },
  safaVerse: {
    title: "Approaching Ṣafā (first time only)",
    ar: "﴿إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ﴾ — أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ",
    en: "“Indeed, Ṣafā and Marwah are among the symbols of Allah.” — I begin with what Allah began with.",
    src: [S("Qur'an 2:158", qur(2, 158), "quran"), S("Ṣaḥīḥ Muslim 1218", sun("muslim", 1218), "sahih")],
  },
  hillDhikr: {
    title: "On Ṣafā & Marwah — facing the Kaʿbah, hands raised",
    ar: "اللَّهُ أَكْبَرُ — لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، أَنْجَزَ وَعْدَهُ، وَنَصَرَ عَبْدَهُ، وَهَزَمَ الْأَحْزَابَ وَحْدَهُ",
    en: "Allah is the Greatest. — There is no god but Allah alone, without partner. His is the dominion and His is the praise, and He has power over all things. There is no god but Allah alone; He fulfilled His promise, gave victory to His servant, and alone defeated the confederates.",
    note: "Say this, then make your own du‘ā’; repeat — three times in all.",
    src: [S("Ṣaḥīḥ Muslim 1218 (the words, «ثَلَاثَ مَرَّاتٍ» and du‘ā’ in between)", sun("muslim", 1218), "sahih"), S("Ṣaḥīḥ Muslim 1780 (raising the hands on Ṣafā)", sun("muslim", 1780), "sahih")],
  },
  saiDua: {
    title: "Between the green lights — practice of Ibn Masʿūd (optional)",
    ar: "رَبِّ اغْفِرْ وَارْحَمْ، إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ",
    en: "My Lord, forgive and have mercy; You are the Most Mighty, the Most Generous.",
    src: [S("Ibn Abī Shaybah, al-Muṣannaf 16281 — Ibn Masʿūd (ṣaḥīḥ, mawqūf)", "https://en.tohed.com/hadith/musannaf-ibn-abi-shaybah/16281/", "athar")],
  },
  leaveMasjid: {
    title: "On leaving the masjid — left foot first, send peace on the Prophet ﷺ, then say",
    ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    en: "O Allah, I ask You of Your bounty.",
    src: [S("Ṣaḥīḥ Muslim 713", sun("muslim", 713), "sahih"), S("Sunan Abī Dāwūd 465 — ṣaḥīḥ", sun("abudawud", 465), "sahih"), S("Sunan Ibn Mājah 772 — ṣaḥīḥ", sun("ibnmajah", 772), "sahih")],
  },
  returnTravel: {
    title: "When returning home — add to the travel dua",
    ar: "آيِبُونَ، تَائِبُونَ، عَابِدُونَ، لِرَبِّنَا حَامِدُونَ",
    en: "We return, repenting, worshipping, and praising our Lord.",
    src: [S("Ṣaḥīḥ Muslim 1342", sun("muslim", 1342), "sahih")],
  },
};

/* Block helpers */
const p = (text) => ({ t: "p", text });
const list = (items, title) => ({ t: "list", items, title });
const steps = (items, title) => ({ t: "steps", items, title });
const dua = (key) => ({ t: "dua", key });
const note = (kind, text, src) => ({ t: "note", kind, text, src });
const illus = (name, opts = {}) => ({ t: "illus", name, opts });
const who = (men, women) => ({ t: "who", men, women });
const refs = (items) => ({ t: "refs", items });
/* Where the four madhhabs differ: one line per ruling, an optional closing line, and sources. */
const madhhab = (items, tail, src) => ({ t: "madhhab", items, tail, src });

/* ---------- Screens ---------- */
const SCREENS = [];

SCREENS.push({
  id: "welcome",
  section: "Start",
  title: "Your ʿUmrah Guide",
  subtitle: "One screen per step — swipe to move on",
  hero: "kaaba",
  blocks: [
    p("This guide walks you through ʿUmrah in order: iḥrām, the miqāt, entering the Masjid al-Ḥarām, seven rounds of ṭawāf, prayer at Maqām Ibrāhīm, Zamzam, seven laps of saʿī, and finally shaving or trimming the hair."),
    steps([
      "Swipe left (or tap <b>Next</b>) to go forward, swipe right to go back.",
      "During ṭawāf and saʿī, every round has its own screen. Swipe once each time you finish a round, and the counter keeps your place.",
      "Your place is saved on this device. Tap <b>☰</b> to jump to any step.",
      "Turn on <b>Keep screen awake</b> in ⚙︎ so your phone doesn't lock mid-round.",
      "Every recitation is in Arabic, with its meaning. You can hide the meaning in ⚙︎.",
    ], "How to use"),
    note("info", "Only what is authentic is included: hadith graded <b>Ṣaḥīḥ</b> or <b>Ḥasan</b>, verses of the <b>Qur'an</b>, and the practice of the Companions (<b>Athar</b>). Tap <b>Source</b> under any recitation to see where it comes from."),
    note("warn", "This is a practical guide, not a fatwā. If you're unsure about something, ask a trusted scholar."),
  ],
});

SCREENS.push({
  id: "travel",
  section: "Before you go",
  title: "Setting out",
  subtitle: "Sincerity, repentance and the travel dua",
  blocks: [
    list([
      "Renew your intention: this ʿUmrah is for Allah alone.",
      "Repent, settle your debts and ask forgiveness of anyone you have wronged.",
      "Learn the steps before you leave, especially ṭawāf and saʿī.",
      "Women in their period, or bleeding after childbirth, can still enter iḥrām. See the next screen.",
    ]),
    dua("travel"),
  ],
});

SCREENS.push({
  id: "ihram",
  section: "Iḥrām",
  title: "Preparing for iḥrām",
  subtitle: "Before you reach the miqāt",
  hero: "ihram",
  blocks: [
    steps([
      "<b>Ghusl</b> (full bath): the Prophet ﷺ removed his clothes and bathed for iḥrām.",
      "Trim nails, moustache and so on <i>before</i> iḥrām if needed. After iḥrām this is not allowed.",
      "<b>Men:</b> perfume the <i>body</i> (head and beard) only, not the iḥrām cloth.",
      "Put on the iḥrām clothing (below).",
    ]),
    who(
      "Two unstitched sheets: an <b>izār</b> wrapped around the waist and a <b>ridā'</b> over the shoulders. White is preferred. No shirts, trousers, turbans, hoods, socks or khuffs. Wear sandals that leave the ankles uncovered. Nothing may cover the head.",
      "Your normal modest clothing, in any colour. Do <b>not</b> wear a niqāb (face veil) or gloves while in iḥrām. Avoid perfume."
    ),
    note("info", "<b>Menstruation or post-natal bleeding:</b> take a ghusl, enter iḥrām, and say the talbiyah as usual. Do everything except ṭawāf until you are pure. The Prophet ﷺ told ʿĀ'ishah: <span class='ar-inline'>«افْعَلِي مَا يَفْعَلُ الْحَاجُّ غَيْرَ أَنْ لَا تَطُوفِي بِالْبَيْتِ حَتَّى تَطْهُرِي»</span>"),
    refs([
      S("Ghusl for iḥrām — Jāmiʿ at-Tirmidhī 830 (graded ḥasan)", sun("tirmidhi", 830), "hasan"),
      S("Perfume before iḥrām — Ṣaḥīḥ al-Bukhārī 1539", sun("bukhari", 1539), "sahih"),
      S("What the muḥrim may not wear — Ṣaḥīḥ al-Bukhārī 1542", sun("bukhari", 1542), "sahih"),
      S("No niqāb or gloves for women — Ṣaḥīḥ al-Bukhārī 1838", sun("bukhari", 1838), "sahih"),
      S("Wear white — Jāmiʿ at-Tirmidhī 994 (general)", sun("tirmidhi", 994), "sahih"),
      S("Menstruating pilgrim — Ṣaḥīḥ al-Bukhārī 305", sun("bukhari", 305), "sahih"),
    ]),
  ],
});

SCREENS.push({
  id: "prohibitions",
  section: "Iḥrām",
  title: "What becomes forbidden",
  subtitle: "From the moment you make the intention until you cut your hair",
  blocks: [
    list([
      "<b>Men:</b> stitched or fitted clothing, and covering the head.",
      "<b>Women:</b> niqāb and gloves.",
      "<b>Everyone:</b> applying perfume, to the body, clothes or food.",
      "Removing hair, and clipping nails.",
      "Hunting land animals.",
      "Contracting a marriage, or proposing.",
      "Sexual intercourse and foreplay.",
    ], "Prohibited while in iḥrām"),
    list([
      "Showering, and changing or washing your iḥrām clothes.",
      "Wearing a watch, glasses, a belt or a money pouch.",
      "Shade from buildings, tents and vehicles.",
      "Unscented soap. Scratching gently if something falls out unintentionally.",
    ], "Permitted"),
    note("warn", "If you do one of these, even by mistake, ask a scholar what to do."),
    refs([
      S("Clothing and perfume — Ṣaḥīḥ al-Bukhārī 1542", sun("bukhari", 1542), "sahih"),
      S("Niqāb and gloves — Ṣaḥīḥ al-Bukhārī 1838", sun("bukhari", 1838), "sahih"),
      S("Hair — Qur'an 2:196", qur(2, 196), "quran"),
      S("Intimacy — Qur'an 2:197", qur(2, 197), "quran"),
      S("Hunting — Qur'an 5:95", qur(5, 95), "quran"),
      S("Marriage — Ṣaḥīḥ Muslim 1409", sun("muslim", 1409), "sahih"),
    ]),
  ],
});

SCREENS.push({
  id: "miqat",
  section: "Miqāt",
  title: "At the miqāt",
  subtitle: "Make the intention and enter iḥrām",
  hero: "miqat",
  blocks: [
    p("The miqāt is the boundary that you may not cross toward Makkah, intending ʿUmrah, without being in iḥrām. If you fly, the crew usually announces it. Change before boarding and make the intention when the plane is level with the miqāt."),
    who(
      "Iḥrām clothing on. No head covering from this point.",
      "Normal modest clothing. Face and hands uncovered."
    ),
    dua("niyyah"),
    dua("condition"),
    note("info", "<b>Pray first:</b> the Prophet ﷺ entered iḥrām after praying ẓuhr at Dhul-Ḥulayfah, and he was told: <span class='ar-inline'>«صَلِّ فِي هَذَا الْوَادِي الْمُبَارَكِ»</span>. Pray, then make your intention."),
    note("info", "The intention is in the heart. Declare it by saying <span class='ar-inline'>لَبَّيْكَ عُمْرَةً</span>, then begin the talbiyah."),
    note("warn", "<b>From this moment you are in iḥrām</b> until you cut your hair. No perfume, no cutting hair or nails, no intimacy, no hunting, and no marriage contract. Men: no stitched clothing and no head covering. Women: no niqāb and no gloves. <a href='#prohibitions'>See the full list</a>."),
    madhhab([
      "<b>Talbiyah</b>: Ḥanafī: required to enter iḥrām, together with the intention. Mālikī: obligatory (wājib). Shāfiʿī and Ḥanbalī: Sunnah; the intention alone enters iḥrām.",
    ], "Making the intention and then saying the talbiyah, as above, is valid in all four.", [
      S("Rulings on the talbiyah — Dār al-Iftāʾ al-Miṣriyyah", "https://www.dar-alifta.org/ar/fatwa/details/23922", "general"),
    ]),
    refs([
      S("The miqāts — Ṣaḥīḥ al-Bukhārī 1524", sun("bukhari", 1524), "sahih"),
      S("Dhāt ʿIrq set by ʿUmar — Ṣaḥīḥ al-Bukhārī 1531", sun("bukhari", 1531), "sahih"),
      S("Praying in the blessed valley — Ṣaḥīḥ al-Bukhārī 1534", sun("bukhari", 1534), "sahih"),
      S("Iḥrām after ẓuhr — Ṣaḥīḥ Muslim 1243", sun("muslim", 1243), "sahih"),
    ]),
  ],
});

SCREENS.push({
  id: "talbiyah",
  section: "Miqāt",
  title: "Talbiyah",
  subtitle: "Say it often, all the way to Makkah",
  blocks: [
    dua("talbiyah"),
    who(
      "Raise your voice. Jibrīl told the Prophet ﷺ to command his Companions to raise their voices with the talbiyah.",
      "Say it quietly."
    ),
    dua("talbiyahExtra"),
    note("info", "<b>When to stop:</b> when you begin ṭawāf at the Black Stone. Ibn ʿAbbās said: <span class='ar-inline'>«يُلَبِّي الْمُعْتَمِرُ حَتَّى يَسْتَلِمَ الْحَجَرَ»</span> (the person doing ʿUmrah says the talbiyah until he reaches the Black Stone)."),
    refs([
      S("Raising the voice — Sunan Abī Dāwūd 1814 (ṣaḥīḥ)", sun("abudawud", 1814), "sahih"),
      S("Jāmiʿ at-Tirmidhī 829 (ḥasan ṣaḥīḥ)", sun("tirmidhi", 829), "sahih"),
      S("When to stop — Ibn ʿAbbās, Sunan Abī Dāwūd 1817", sun("abudawud", 1817), "athar"),
    ]),
  ],
});

SCREENS.push({
  id: "makkah",
  section: "Makkah",
  title: "Arriving in Makkah",
  subtitle: "Settle in, then head to the Ḥaram",
  blocks: [
    list([
      "Keep saying the talbiyah.",
      "If it is easy, take a ghusl before entering Makkah. Ibn ʿUmar did so, and said the Prophet ﷺ used to do it.",
      "Drop your luggage at the hotel, then make wuḍū' there. Wuḍū' is required for ṭawāf, and the masjid's facilities are crowded.",
      "Agree on a meeting point with your group (a gate number) in case you get separated.",
    ]),
    note("info", "Gates are numbered. Note the gate you enter by, for example <b>King Abdulaziz Gate (1)</b> or <b>King Fahd Gate (79)</b>. Large signs point to the <b>Maṭāf</b> (the ṭawāf area) and to the <b>Masʿā</b> (the saʿī corridor)."),
    refs([
      S("Ghusl on entering Makkah — Ṣaḥīḥ al-Bukhārī 1573", sun("bukhari", 1573), "sahih"),
      S("Ṣaḥīḥ Muslim 1259", sun("muslim", 1259), "sahih"),
    ]),
  ],
});

SCREENS.push({
  id: "masjid",
  section: "Masjid al-Ḥarām",
  title: "Entering Masjid al-Ḥarām",
  subtitle: "Right foot first",
  hero: "door",
  blocks: [
    steps([
      "Step in with your <b>right foot</b>.",
      "Say the duas below.",
      "Head toward the Maṭāf. You don't need to pray taḥiyyat al-masjid first, because ṭawāf takes its place. The Prophet ﷺ began with ṭawāf straight away.",
    ]),
    dua("enterMasjid1"),
    dua("enterMasjid2"),
    note("info", "If the iqāmah is called, or an obligatory prayer is due, pray it first, then begin ṭawāf."),
    refs([
      S("Right foot first — Ibn ʿUmar's practice, al-Bukhārī, Book of Prayer, chapter «التيمن في دخول المسجد»", "https://sunnah.com/bukhari/8", "athar"),
      S("Began with ṭawāf on arrival — Ṣaḥīḥ al-Bukhārī 1614", sun("bukhari", 1614), "sahih"),
    ]),
  ],
});

SCREENS.push({
  id: "kaaba",
  section: "Masjid al-Ḥarām",
  title: "Seeing the Kaʿbah",
  subtitle: "Make heartfelt du‘ā’ in your own words",
  hero: "kaaba",
  blocks: [
    p("There is no special dua for this moment. Take a moment before you join the ṭawāf, and make du‘ā' in this order:"),
    steps([
      "<b>Praise Allah</b> and thank Him.",
      "<b>Send ṣalawāt</b> on the Prophet ﷺ.",
      "<b>Ask</b> for whatever you wish, in any language.",
    ]),
    refs([
      S("Order of du‘ā' — Sunan Abī Dāwūd 1481", sun("abudawud", 1481), "sahih"),
      S("Jāmiʿ at-Tirmidhī 3477", sun("tirmidhi", 3477), "sahih"),
    ]),
  ],
});

SCREENS.push({
  id: "tawaf-start",
  section: "Ṭawāf",
  title: "Ṭawāf — orientation",
  subtitle: "Where to start, which way to walk",
  hero: "mataf",
  heroOpts: { mode: "start" },
  blocks: [
    steps([
      "<b>Be in wuḍū'.</b>",
      "<b>Men — iḍṭibāʿ:</b> pass the middle of the ridā' under your <i>right</i> arm and throw its end over your <i>left</i> shoulder, leaving the right shoulder bare. Keep it this way for the whole ṭawāf, and only for ṭawāf.",
      "<b>Stop the talbiyah.</b>",
      "<b>Find the Black Stone corner.</b> It is the corner with the silver frame. On the masjid wall opposite it, and on the upper floors, a <b>green light</b> marks the line where every round starts and ends.",
      "<b>Stand on that line, facing the Black Stone</b>, with the Kaʿbah ahead of you.",
      "<b>Begin:</b> touch or point to the Stone (see below) and say <span class='ar-inline'>اللَّهُ أَكْبَرُ</span>.",
      "<b>Turn so the Kaʿbah is on your LEFT</b> and walk counter-clockwise.",
      "<b>Stay outside the Ḥijr Ismāʿīl</b> (the low semicircular wall). It is part of the House, and walking through it invalidates the round.",
    ]),
    { t: "istilam" },
    note("warn", "Don't push or hurt anyone to reach the Black Stone. Pointing from a distance is Sunnah: the Prophet ﷺ himself pointed. He ﷺ touched only the Black Stone and the Yemeni Corner, not the walls, the kiswah or the Maqām."),
    madhhab([
      "<b>Wuḍū'</b>: Ḥanafī: obligatory but not a condition; a ṭawāf without it still counts, but should be repeated while you are in Makkah, or made up with a sacrifice. Others: a condition; without it the ṭawāf doesn't count.",
      "<b>Touching the opposite sex</b>: Shāfiʿī: any skin contact with a non-maḥram breaks wuḍū'. Mālikī and Ḥanbalī: only with desire. Ḥanafī: it doesn't break wuḍū'. Because ṭawāf is so crowded, many scholars, Shāfiʿī ones among them, allow a Shāfiʿī to follow another madhhab on this during ṭawāf.",
      "<b>If your wuḍū' breaks during ṭawāf</b>: Ḥanafī and Shāfiʿī: renew it and continue from where you stopped. Mālikī and Ḥanbalī: renew it and start the ṭawāf again.",
    ], "", [
      S("Wuḍū' breaking during ṭawāf — Dār al-Iftāʾ al-Miṣriyyah", "https://www.dar-alifta.org/ar/FatwaResearch/details/185", "general"),
      S("Touching someone in the ṭawāf crowd — Ibn Bāz", "https://binbaz.org.sa/fatwas/15704/%D8%AD%D9%83%D9%85-%D8%B7%D9%88%D8%A7%D9%81-%D9%85%D9%86-%D9%84%D8%A7%D9%85%D8%B3-%D8%A7%D9%85%D8%B1%D8%A7%D8%A9-%D8%A7%D8%AC%D9%86%D8%A8%D9%8A%D8%A9", "general"),
    ]),
    refs([
      S("Wuḍū' then ṭawāf — Ṣaḥīḥ al-Bukhārī 1614", sun("bukhari", 1614), "sahih"),
      S("Iḍṭibāʿ — Sunan Abī Dāwūd 1883 / Jāmiʿ at-Tirmidhī 859", sun("tirmidhi", 859), "hasan"),
      S("Kissing the Stone (ʿUmar) — Ṣaḥīḥ al-Bukhārī 1597", sun("bukhari", 1597), "sahih"),
      S("Touching it and kissing the hand — Ṣaḥīḥ Muslim 1268", sun("muslim", "1268b"), "sahih"),
      S("Pointing and takbīr — Ṣaḥīḥ al-Bukhārī 1613", sun("bukhari", 1613), "sahih"),
      S("Only the two Yemeni corners touched — Ṣaḥīḥ al-Bukhārī 1609", sun("bukhari", 1609), "sahih"),
      S("Ḥijr is part of the House — Ṣaḥīḥ al-Bukhārī 1584", sun("bukhari", 1584), "sahih"),
      S("Official ṭawāf guidance — haj.gov.sa", "https://haj.gov.sa/en/Hajj/Tawaf", "general"),
    ]),
  ],
});

for (let r = 1; r <= 7; r++) {
  const blocks = [];
  if (r <= 3) {
    blocks.push(note("info", "<b>Men — brisk walk (raml):</b> in rounds 1–3, walk quickly with short steps, like a light jog, all the way round. Do it only if the crowd allows. Women walk normally."));
  } else {
    blocks.push(note("info", "Walk at a normal pace for rounds 4–7. <b>Men</b> keep the right shoulder uncovered until ṭawāf ends."));
  }
  blocks.push(steps([
    r === 1
      ? "<b>Start:</b> stand on the green-light line, facing the Black Stone. Raise your right hand toward it, say <span class='ar-inline'>اللَّهُ أَكْبَرُ</span>, then turn so the Kaʿbah is on your left and start walking."
      : "<b>Start:</b> you're already on the green-light line. The end of the last round is the start of this one, so there's nothing extra to do here. Keep walking with the Kaʿbah on your left.",
    "Walk past the Kaʿbah's door and Maqām Ibrāhīm, then go around the <b>outside</b> of the low curved wall (Ḥijr Ismāʿīl).",
    "<b>Yemeni Corner</b> (the last corner before the Black Stone): it's usually too crowded to touch, so just keep walking. Don't point or say takbīr here.",
    "<b>From the Yemeni Corner to the Black Stone</b>, recite <span class='ar-inline'>رَبَّنَا آتِنَا…</span> (full text below).",
    r < 7
      ? `<b>Back at the green-light line, round ${r} is done.</b> Face the Black Stone, raise your right hand, say <span class='ar-inline'>اللَّهُ أَكْبَرُ</span>, and swipe to round ${r + 1}.`
      : "<b>Back at the green-light line, ṭawāf is complete!</b> Swipe to continue.",
  ], `On this round`));
  blocks.push(dua("rabbana"));
  blocks.push(dua("generalDhikr"));
  if (r === 4) {
    blocks.push(note("info", "<b>Lost count?</b> Go with the smaller number you are sure of, and continue from there, as the Prophet ﷺ taught for doubt in prayer.", [S("Ṣaḥīḥ Muslim 571", sun("muslim", 571), "sahih")]));
  }
  if (r === 5) {
    blocks.push(note("info", "<b>Iqāmah called mid-round?</b> Join the prayer, then carry on from where you stopped."));
  }
  SCREENS.push({
    id: `tawaf-${r}`,
    section: "Ṭawāf",
    title: `Ṭawāf — round ${r}`,
    subtitle: r <= 3 ? "Men walk briskly (raml)" : "Normal pace",
    counter: { kind: "tawaf", n: r },
    hero: "mataf",
    heroOpts: { mode: "round", n: r },
    nextLabel: r < 7 ? `Round ${r} done ✓` : "Ṭawāf complete ✓",
    blocks,
    refsAfter: r === 1 ? [
      S("Raml in the first three rounds — Ṣaḥīḥ al-Bukhārī 1604", sun("bukhari", 1604), "sahih"),
      S("From Stone to Stone — Ṣaḥīḥ Muslim 1263", sun("muslim", 1263), "sahih"),
    ] : null,
  });
}

SCREENS.push({
  id: "maqam",
  section: "After ṭawāf",
  title: "Two rakʿahs at Maqām Ibrāhīm",
  subtitle: "Cover your shoulder first",
  hero: "maqam",
  blocks: [
    steps([
      "<b>Men:</b> cover your right shoulder again. Iḍṭibāʿ is only for ṭawāf, and the shoulders should be covered in prayer.",
      "Walk toward Maqām Ibrāhīm (the golden-and-glass enclosure opposite the Kaʿbah's door) and recite the verse below.",
      "Pray two short rakʿahs, with the Maqām between you and the Kaʿbah if you can. If it's crowded, pray <b>anywhere in the masjid</b>. That is valid, and better than obstructing people doing ṭawāf.",
    ]),
    dua("maqamVerse"),
    dua("fatihah"),
    dua("kafirun"),
    dua("ikhlas"),
    madhhab([
      "<b>The two rakʿahs</b>: Ḥanafī, and Mālikī after an obligatory ṭawāf like this one: obligatory (wājib). Shāfiʿī and Ḥanbalī: a strongly recommended Sunnah.",
    ], "Either way, pray them.", [
      S("Ruling on the two rakʿahs of ṭawāf — Dār al-Iftāʾ al-Miṣriyyah", "https://www.dar-alifta.org/ar/fatwa/details/18702", "general"),
    ]),
    refs([
      S("Ṣaḥīḥ Muslim 1218 (Jābir: the verse, the two sūrahs, the Maqām between him and the House)", sun("muslim", 1218), "sahih"),
      S("Order of the sūrahs — Sunan an-Nasā'ī 2963 (ṣaḥīḥ)", sun("nasai", 2963), "sahih"),
      S("Shoulders covered in prayer — Ṣaḥīḥ al-Bukhārī 359", sun("bukhari", 359), "sahih"),
    ]),
  ],
});

SCREENS.push({
  id: "zamzam",
  section: "After ṭawāf",
  title: "Drink Zamzam",
  subtitle: "Sunnah, with any du‘ā’ you wish",
  hero: "zamzam",
  blocks: [
    p("Zamzam coolers are placed all around the Maṭāf and the masjid. The well itself is underground and not accessible. Drink, say <span class='ar-inline'>بِسْمِ اللَّهِ</span>, and ask Allah for whatever you need, in this world and the next."),
    dua("zamzam"),
    note("info", "The Prophet ﷺ drank Zamzam standing (al-Bukhārī 1637). Drinking it sitting is also fine."),
    refs([S("Drinking standing — Ṣaḥīḥ al-Bukhārī 1637", sun("bukhari", 1637), "sahih")]),
  ],
});

SCREENS.push({
  id: "return-stone",
  section: "After ṭawāf",
  title: "Back to the Black Stone (optional)",
  subtitle: "Then head to Ṣafā",
  blocks: [
    p("After the two rakʿahs, the Prophet ﷺ returned to the Black Stone and touched it, then went out to Ṣafā. Do this only if it is easy. When it's crowded, simply go to saʿī."),
    note("info", "Follow the green signs for <b>Al-Masʿā / Ṣafā</b>. Ṣafā is near the Black Stone side of the Maṭāf. You can do saʿī on the ground floor or on any upper level."),
    refs([S("Ṣaḥīḥ Muslim 1218", sun("muslim", 1218), "sahih")]),
  ],
});

SCREENS.push({
  id: "sai-start",
  section: "Saʿī",
  title: "Saʿī — orientation at Ṣafā",
  subtitle: "Seven laps: begin at Ṣafā, finish at Marwah",
  hero: "sai",
  heroOpts: { mode: "start" },
  blocks: [
    steps([
      "As you approach Ṣafā for the <b>first time only</b>, recite the verse and the words below.",
      "Climb Ṣafā (the rocks are under the dome) until you can see the Kaʿbah, or face its direction.",
      "<b>Face the Qiblah, raise your hands</b> as in du‘ā', and say the dhikr. Then make your own du‘ā'. Do this <b>three times</b>.",
      "Walk toward Marwah. That is lap 1.",
    ]),
    dua("safaVerse"),
    dua("hillDhikr"),
    note("info", "<b>Counting:</b> Ṣafā → Marwah = 1, Marwah → Ṣafā = 2 … the <b>7th lap ends at Marwah</b>. "),
    refs([
      S("Ṣaḥīḥ Muslim 1218", sun("muslim", 1218), "sahih"),
      S("Ṣaḥīḥ Muslim 1780 (raising hands on Ṣafā)", sun("muslim", 1780), "sahih"),
      S("Official saʿī guidance — haj.gov.sa", "https://haj.gov.sa/en/Hajj/saai", "general"),
    ]),
  ],
});

for (let l = 1; l <= 7; l++) {
  const fromSafa = l % 2 === 1;
  const from = fromSafa ? "Ṣafā" : "Marwah";
  const to = fromSafa ? "Marwah" : "Ṣafā";
  const blocks = [];
  blocks.push(steps([
    `Walk from <b>${from}</b> toward <b>${to}</b>.`,
    "<b>Men:</b> run (jog) between the two <b>green-lit markers</b>, the bed of the valley where Hājar ran. Women walk normally all the way.",
    "Make any du‘ā', dhikr or Qur'an you like.",
    l < 7
      ? `<b>On reaching ${to}:</b> climb a little, face the Kaʿbah, raise your hands and repeat the dhikr below (×3, with du‘ā' in between), but <i>not</i> the verse. Then swipe to lap ${l + 1}.`
      : "<b>On reaching Marwah, your saʿī is complete!</b> Swipe to continue.",
  ], "On this lap"));
  blocks.push(dua("saiDua"));
  if (l < 7) blocks.push(dua("hillDhikr"));
  if (l === 1) {
    blocks.push(note("info", "<b>Tired?</b> You may rest, or use a wheelchair or scooter. The saʿī corridor has dedicated lanes for them. Short breaks don't break the saʿī."));
  }
  if (l === 1) {
    blocks.push(refs([
      S("Running in the valley — Ṣaḥīḥ Muslim 1218", sun("muslim", 1218), "sahih"),
    ]));
  }
  SCREENS.push({
    id: `sai-${l}`,
    section: "Saʿī",
    title: `Saʿī — lap ${l}`,
    subtitle: `${from} → ${to}`,
    counter: { kind: "sai", n: l },
    hero: "sai",
    heroOpts: { mode: "lap", n: l },
    nextLabel: l < 7 ? `Lap ${l} done ✓` : "Saʿī complete ✓",
    blocks,
  });
}

SCREENS.push({
  id: "halq",
  section: "Completion",
  title: "Shave or trim",
  subtitle: "The final rite of ʿUmrah",
  hero: "halq",
  blocks: [
    who(
      "<b>Shaving the whole head is best.</b> The Prophet ﷺ prayed three times for those who shave, then for those who trim. Or trim the hair short evenly all over the head.",
      "<b>Trim only, never shave:</b> gather the hair and cut about a fingertip's length from the ends."
    ),
    note("info", "Barbers are available around the Ḥaram, near Marwah. Women can trim privately at the hotel, by themselves or with a maḥram's help."),
    note("info", "Doing Ḥajj soon after this ʿUmrah? <b>Trim</b> now, so there is hair left to shave on the day of Eid."),
    madhhab([
      "<b>Its status</b>: Shāfiʿī: a pillar (rukn); your ʿUmrah isn't complete without it. Ḥanafī, Mālikī and Ḥanbalī: obligatory (wājib).",
      "<b>The least a man may cut</b>: Ḥanafī: a quarter of the head. Shāfiʿī: three hairs. Mālikī and Ḥanbalī: the whole head.",
    ], "Shaving or trimming the whole head, as above, is valid in all four.", [
      S("How much to shave or trim — ad-Durar as-Saniyyah", "https://dorar.net/feqhia/3076", "general"),
    ]),
    refs([
      S("Dua for those who shave, three times — Ṣaḥīḥ al-Bukhārī 1728", sun("bukhari", 1728), "sahih"),
      S("Ṣaḥīḥ Muslim 1302", sun("muslim", 1302), "sahih"),
      S("“Women do not shave, only trim” — Sunan Abī Dāwūd 1985 (ṣaḥīḥ)", sun("abudawud", 1985), "sahih"),
    ]),
  ],
});

SCREENS.push({
  id: "complete",
  section: "Completion",
  title: "ʿUmrah complete",
  subtitle: "تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ",
  hero: "kaaba",
  blocks: [
    p("Alḥamdulillāh! Your ʿUmrah is complete, and all the iḥrām restrictions are now lifted. You may change into normal clothes."),
    list([
      "Make plenty of du‘ā' for yourself, your family and the Ummah.",
      "Pray in the Masjid al-Ḥarām as much as you can. A prayer there is worth 100,000 prayers elsewhere (Ibn Mājah 1406, ṣaḥīḥ).",
      "Do extra (nafl) ṭawāf in normal clothes whenever you like.",
    ]),
    dua("leaveMasjid"),
    dua("returnTravel"),
    refs([S("Virtue of prayer in al-Masjid al-Ḥarām — Sunan Ibn Mājah 1406", sun("ibnmajah", 1406), "sahih")]),
    { t: "restart" },
  ],
});

SCREENS.push({
  id: "sources",
  section: "Reference",
  title: "Sources & notes",
  subtitle: "How the content was checked",
  blocks: [{ t: "sources" }],
});
