import { useState } from "react";

// ── UNIVERSITIES DB ──────────────────────────────────────────
const UNIS_DB = {
  "UK":         [{n:"Oxford",a:"17%",t:"$35k/yr",r:"Top 5"},{n:"Manchester",a:"65%",t:"$25k/yr",r:"Top 30"},{n:"King's College London",a:"55%",t:"$27k/yr",r:"Top 40"}],
  "USA":        [{n:"MIT",a:"4%",t:"$55k/yr",r:"Top 3"},{n:"U of Michigan",a:"20%",t:"$47k/yr",r:"Top 25"},{n:"Arizona State U",a:"88%",t:"$30k/yr",r:"Top 150"}],
  "Canada":     [{n:"U of Toronto",a:"43%",t:"$35k/yr",r:"Top 20"},{n:"McGill U",a:"46%",t:"$25k/yr",r:"Top 30"},{n:"UBC",a:"52%",t:"$28k/yr",r:"Top 40"}],
  "Australia":  [{n:"U of Melbourne",a:"70%",t:"$30k/yr",r:"Top 35"},{n:"U of Sydney",a:"72%",t:"$32k/yr",r:"Top 40"},{n:"Monash U",a:"75%",t:"$28k/yr",r:"Top 60"}],
  "Germany":    [{n:"TU Munich",a:"30%",t:"~Free",r:"Top 50"},{n:"LMU Munich",a:"40%",t:"~Free",r:"Top 60"},{n:"Heidelberg U",a:"45%",t:"~Free",r:"Top 70"}],
  "France":     [{n:"Paris-Saclay",a:"50%",t:"$3k/yr",r:"Top 15"},{n:"Sorbonne",a:"55%",t:"$4k/yr",r:"Top 80"},{n:"Polytechnique",a:"10%",t:"$15k/yr",r:"Top 50"}],
  "Netherlands":[{n:"U of Amsterdam",a:"60%",t:"$10k/yr",r:"Top 55"},{n:"TU Delft",a:"55%",t:"$12k/yr",r:"Top 60"},{n:"Utrecht U",a:"65%",t:"$10k/yr",r:"Top 100"}],
  "Sweden":     [{n:"Lund U",a:"60%",t:"$15k/yr",r:"Top 90"},{n:"KTH Royal",a:"55%",t:"$14k/yr",r:"Top 100"},{n:"Stockholm U",a:"65%",t:"$12k/yr",r:"Top 150"}],
  "Switzerland":[{n:"ETH Zurich",a:"27%",t:"$1.5k/yr",r:"Top 9"},{n:"EPFL",a:"22%",t:"$1.5k/yr",r:"Top 14"},{n:"U of Zurich",a:"50%",t:"$1.5k/yr",r:"Top 80"}],
  "Norway":     [{n:"U of Oslo",a:"65%",t:"Free",r:"Top 150"},{n:"NTNU",a:"60%",t:"Free",r:"Top 200"},{n:"U of Bergen",a:"70%",t:"Free",r:"Top 300"}],
  "Denmark":    [{n:"U of Copenhagen",a:"55%",t:"Free (EU)",r:"Top 80"},{n:"DTU",a:"50%",t:"Free (EU)",r:"Top 150"},{n:"Aarhus U",a:"60%",t:"Free (EU)",r:"Top 150"}],
  "Finland":    [{n:"U of Helsinki",a:"60%",t:"$10k/yr",r:"Top 100"},{n:"Aalto U",a:"55%",t:"$12k/yr",r:"Top 150"},{n:"Tampere U",a:"65%",t:"$10k/yr",r:"Top 300"}],
  "Belgium":    [{n:"KU Leuven",a:"55%",t:"$5k/yr",r:"Top 50"},{n:"Ghent U",a:"60%",t:"$4k/yr",r:"Top 100"},{n:"ULB Brussels",a:"65%",t:"$5k/yr",r:"Top 150"}],
  "Austria":    [{n:"U of Vienna",a:"60%",t:"$1.5k/yr",r:"Top 150"},{n:"TU Wien",a:"55%",t:"$1.5k/yr",r:"Top 200"},{n:"Graz U",a:"65%",t:"$1.5k/yr",r:"Top 300"}],
  "Italy":      [{n:"Bologna U",a:"65%",t:"$3k/yr",r:"Top 150"},{n:"Politecnico Milano",a:"50%",t:"$4k/yr",r:"Top 140"},{n:"U of Milan",a:"60%",t:"$3k/yr",r:"Top 250"}],
  "Spain":      [{n:"U Complutense",a:"60%",t:"$2k/yr",r:"Top 200"},{n:"U of Barcelona",a:"65%",t:"$2.5k/yr",r:"Top 150"},{n:"IE University",a:"45%",t:"$25k/yr",r:"Top 500"}],
  "Portugal":   [{n:"U of Lisbon",a:"60%",t:"$2.5k/yr",r:"Top 300"},{n:"U of Porto",a:"65%",t:"$2k/yr",r:"Top 350"},{n:"Nova U Lisbon",a:"55%",t:"$3k/yr",r:"Top 400"}],
  "Ireland":    [{n:"Trinity College",a:"50%",t:"$18k/yr",r:"Top 100"},{n:"UCD Dublin",a:"55%",t:"$16k/yr",r:"Top 150"},{n:"UCC",a:"60%",t:"$14k/yr",r:"Top 300"}],
  "NewZealand": [{n:"U of Auckland",a:"65%",t:"$22k/yr",r:"Top 100"},{n:"Victoria U",a:"70%",t:"$20k/yr",r:"Top 250"},{n:"U of Otago",a:"72%",t:"$19k/yr",r:"Top 200"}],
  "Singapore":  [{n:"NUS",a:"25%",t:"$18k/yr",r:"Top 12"},{n:"NTU",a:"30%",t:"$17k/yr",r:"Top 20"},{n:"SMU",a:"35%",t:"$20k/yr",r:"Top 500"}],
  "Malaysia":   [{n:"Universiti Malaya",a:"55%",t:"$5k/yr",r:"Top 65"},{n:"UTM",a:"60%",t:"$4k/yr",r:"Top 200"},{n:"UPM",a:"65%",t:"$4k/yr",r:"Top 250"}],
  "Japan":      [{n:"U of Tokyo",a:"35%",t:"$5k/yr",r:"Top 25"},{n:"Kyoto U",a:"40%",t:"$5k/yr",r:"Top 35"},{n:"Osaka U",a:"50%",t:"$5k/yr",r:"Top 75"}],
  "SouthKorea": [{n:"Seoul National U",a:"25%",t:"$5k/yr",r:"Top 35"},{n:"KAIST",a:"30%",t:"$6k/yr",r:"Top 50"},{n:"Yonsei U",a:"40%",t:"$8k/yr",r:"Top 150"}],
  "China":      [{n:"Peking U",a:"20%",t:"$4k/yr",r:"Top 15"},{n:"Tsinghua U",a:"18%",t:"$4k/yr",r:"Top 15"},{n:"Fudan U",a:"30%",t:"$4k/yr",r:"Top 50"}],
  "Turkey":     [{n:"METU",a:"40%",t:"$500/yr",r:"Top 400"},{n:"Bogazici U",a:"35%",t:"$500/yr",r:"Top 500"},{n:"Istanbul Tech",a:"45%",t:"$500/yr",r:"Top 500"}],
  "Russia":     [{n:"Moscow State U",a:"40%",t:"$3k/yr",r:"Top 75"},{n:"St Petersburg U",a:"45%",t:"$3k/yr",r:"Top 200"},{n:"MIPT",a:"35%",t:"$4k/yr",r:"Top 250"}],
  "Poland":     [{n:"U of Warsaw",a:"60%",t:"$2k/yr",r:"Top 300"},{n:"Jagiellonian U",a:"55%",t:"$2k/yr",r:"Top 300"},{n:"Warsaw Tech",a:"60%",t:"$2k/yr",r:"Top 400"}],
  "Czech":      [{n:"Charles U Prague",a:"55%",t:"$2k/yr",r:"Top 200"},{n:"Czech Tech U",a:"60%",t:"$2k/yr",r:"Top 400"},{n:"Masaryk U",a:"65%",t:"$2k/yr",r:"Top 500"}],
  "Hungary":    [{n:"ELTE Budapest",a:"60%",t:"$3k/yr",r:"Top 400"},{n:"BME Budapest",a:"55%",t:"$3k/yr",r:"Top 500"},{n:"U of Debrecen",a:"65%",t:"$4k/yr",r:"Top 600"}],
  "Greece":     [{n:"U of Athens",a:"65%",t:"Free (EU)",r:"Top 500"},{n:"Aristotle U",a:"60%",t:"Free (EU)",r:"Top 500"},{n:"Athens Tech",a:"55%",t:"Free (EU)",r:"Top 600"}],
  "UAE":        [{n:"Khalifa U",a:"40%",t:"$10k/yr",r:"Top 300"},{n:"American U Sharjah",a:"55%",t:"$15k/yr",r:"Top 500"},{n:"UAE University",a:"60%",t:"$8k/yr",r:"Top 400"}],
  "Saudi":      [{n:"KAUST",a:"20%",t:"Free+Stipend",r:"Top 200"},{n:"King Saud U",a:"50%",t:"$3k/yr",r:"Top 400"},{n:"KFUPM",a:"35%",t:"Free",r:"Top 400"}],
  "Qatar":      [{n:"Qatar U",a:"55%",t:"$8k/yr",r:"Top 400"},{n:"Carnegie Mellon Qatar",a:"30%",t:"$50k/yr",r:"Top 100"},{n:"Georgetown Qatar",a:"25%",t:"$45k/yr",r:"Top 200"}],
  "Morocco":    [{n:"Mohammed V U",a:"70%",t:"$2k/yr",r:"Top 800"},{n:"Al Akhawayn U",a:"65%",t:"$8k/yr",r:"Top 1000"},{n:"ISCAE",a:"60%",t:"$4k/yr",r:"Top 1000"}],
  "SouthAfrica":[{n:"U of Cape Town",a:"35%",t:"$5k/yr",r:"Top 200"},{n:"Wits University",a:"40%",t:"$5k/yr",r:"Top 250"},{n:"Stellenbosch U",a:"45%",t:"$5k/yr",r:"Top 300"}],
  "Brazil":     [{n:"U of Sao Paulo",a:"25%",t:"Free",r:"Top 100"},{n:"UNICAMP",a:"30%",t:"Free",r:"Top 200"},{n:"FGV",a:"50%",t:"$10k/yr",r:"Top 500"}],
  "Mexico":     [{n:"UNAM",a:"30%",t:"Free",r:"Top 100"},{n:"Tec de Monterrey",a:"55%",t:"$10k/yr",r:"Top 400"},{n:"UAM",a:"60%",t:"Free",r:"Top 600"}],
  "Argentina":  [{n:"U of Buenos Aires",a:"Open",t:"Free",r:"Top 100"},{n:"U of Cordoba",a:"Open",t:"Free",r:"Top 400"},{n:"ITBA",a:"45%",t:"$5k/yr",r:"Top 600"}],
  "India":      [{n:"IIT Bombay",a:"2%",t:"$2k/yr",r:"Top 150"},{n:"IIT Delhi",a:"2%",t:"$2k/yr",r:"Top 150"},{n:"IISc Bangalore",a:"5%",t:"$2k/yr",r:"Top 200"}],
};

const getUnis = (countryKey) => {
  const data = UNIS_DB[countryKey];
  if (!data) return [{name:"Top National University",country:countryKey,acceptance:"50%",tuition:"$10k/yr",rank:"Top 200"},{name:"National Research University",country:countryKey,acceptance:"60%",tuition:"$8k/yr",rank:"Top 300"},{name:"International University",country:countryKey,acceptance:"65%",tuition:"$12k/yr",rank:"Top 400"}];
  return data.map(u=>({name:u.n, country:countryKey, acceptance:u.a, tuition:u.t, rank:u.r}));
};

// ── COUNTRIES with keys ──────────────────────────────────────
const COUNTRIES = [
  {key:"UK",        ar:"🇬🇧 المملكة المتحدة", fr:"🇬🇧 Royaume-Uni",    en:"🇬🇧 UK"},
  {key:"USA",       ar:"🇺🇸 أمريكا",           fr:"🇺🇸 États-Unis",     en:"🇺🇸 USA"},
  {key:"Canada",    ar:"🇨🇦 كندا",             fr:"🇨🇦 Canada",         en:"🇨🇦 Canada"},
  {key:"Australia", ar:"🇦🇺 أستراليا",         fr:"🇦🇺 Australie",      en:"🇦🇺 Australia"},
  {key:"Germany",   ar:"🇩🇪 ألمانيا",          fr:"🇩🇪 Allemagne",      en:"🇩🇪 Germany"},
  {key:"France",    ar:"🇫🇷 فرنسا",            fr:"🇫🇷 France",         en:"🇫🇷 France"},
  {key:"Netherlands",ar:"🇳🇱 هولندا",          fr:"🇳🇱 Pays-Bas",       en:"🇳🇱 Netherlands"},
  {key:"Sweden",    ar:"🇸🇪 السويد",           fr:"🇸🇪 Suède",          en:"🇸🇪 Sweden"},
  {key:"Norway",    ar:"🇳🇴 النرويج",          fr:"🇳🇴 Norvège",        en:"🇳🇴 Norway"},
  {key:"Denmark",   ar:"🇩🇰 الدنمارك",         fr:"🇩🇰 Danemark",       en:"🇩🇰 Denmark"},
  {key:"Finland",   ar:"🇫🇮 فنلندا",           fr:"🇫🇮 Finlande",       en:"🇫🇮 Finland"},
  {key:"Switzerland",ar:"🇨🇭 سويسرا",          fr:"🇨🇭 Suisse",         en:"🇨🇭 Switzerland"},
  {key:"Belgium",   ar:"🇧🇪 بلجيكا",           fr:"🇧🇪 Belgique",       en:"🇧🇪 Belgium"},
  {key:"Austria",   ar:"🇦🇹 النمسا",           fr:"🇦🇹 Autriche",       en:"🇦🇹 Austria"},
  {key:"Italy",     ar:"🇮🇹 إيطاليا",          fr:"🇮🇹 Italie",         en:"🇮🇹 Italy"},
  {key:"Spain",     ar:"🇪🇸 إسبانيا",          fr:"🇪🇸 Espagne",        en:"🇪🇸 Spain"},
  {key:"Portugal",  ar:"🇵🇹 البرتغال",         fr:"🇵🇹 Portugal",       en:"🇵🇹 Portugal"},
  {key:"Ireland",   ar:"🇮🇪 إيرلندا",          fr:"🇮🇪 Irlande",        en:"🇮🇪 Ireland"},
  {key:"Greece",    ar:"🇬🇷 اليونان",           fr:"🇬🇷 Grèce",          en:"🇬🇷 Greece"},
  {key:"Czech",     ar:"🇨🇿 التشيك",           fr:"🇨🇿 Rép. Tchèque",   en:"🇨🇿 Czech Rep."},
  {key:"Hungary",   ar:"🇭🇺 المجر",            fr:"🇭🇺 Hongrie",        en:"🇭🇺 Hungary"},
  {key:"Poland",    ar:"🇵🇱 بولندا",           fr:"🇵🇱 Pologne",        en:"🇵🇱 Poland"},
  {key:"Russia",    ar:"🇷🇺 روسيا",            fr:"🇷🇺 Russie",         en:"🇷🇺 Russia"},
  {key:"NewZealand",ar:"🇳🇿 نيوزيلندا",        fr:"🇳🇿 Nouvelle-Zélande",en:"🇳🇿 New Zealand"},
  {key:"Singapore", ar:"🇸🇬 سنغافورة",         fr:"🇸🇬 Singapour",      en:"🇸🇬 Singapore"},
  {key:"Malaysia",  ar:"🇲🇾 ماليزيا",          fr:"🇲🇾 Malaisie",       en:"🇲🇾 Malaysia"},
  {key:"Japan",     ar:"🇯🇵 اليابان",          fr:"🇯🇵 Japon",          en:"🇯🇵 Japan"},
  {key:"SouthKorea",ar:"🇰🇷 كوريا الجنوبية",   fr:"🇰🇷 Corée du Sud",   en:"🇰🇷 South Korea"},
  {key:"China",     ar:"🇨🇳 الصين",            fr:"🇨🇳 Chine",          en:"🇨🇳 China"},
  {key:"India",     ar:"🇮🇳 الهند",            fr:"🇮🇳 Inde",           en:"🇮🇳 India"},
  {key:"Turkey",    ar:"🇹🇷 تركيا",            fr:"🇹🇷 Turquie",        en:"🇹🇷 Turkey"},
  {key:"UAE",       ar:"🇦🇪 الإمارات",         fr:"🇦🇪 Émirats",        en:"🇦🇪 UAE"},
  {key:"Saudi",     ar:"🇸🇦 السعودية",         fr:"🇸🇦 Arabie Saoudite", en:"🇸🇦 Saudi Arabia"},
  {key:"Qatar",     ar:"🇶🇦 قطر",              fr:"🇶🇦 Qatar",          en:"🇶🇦 Qatar"},
  {key:"Morocco",   ar:"🇲🇦 المغرب",           fr:"🇲🇦 Maroc",          en:"🇲🇦 Morocco"},
  {key:"SouthAfrica",ar:"🇿🇦 جنوب أفريقيا",   fr:"🇿🇦 Afrique du Sud", en:"🇿🇦 South Africa"},
  {key:"Brazil",    ar:"🇧🇷 البرازيل",         fr:"🇧🇷 Brésil",         en:"🇧🇷 Brazil"},
  {key:"Mexico",    ar:"🇲🇽 المكسيك",          fr:"🇲🇽 Mexique",        en:"🇲🇽 Mexico"},
  {key:"Argentina", ar:"🇦🇷 الأرجنتين",        fr:"🇦🇷 Argentine",      en:"🇦🇷 Argentina"},
];

// ── TRANSLATIONS ─────────────────────────────────────────────
const T = {
  ar: {
    dir:"rtl",
    title:"🎓 EduPath AI",
    sub:"مستشارك الأكاديمي الذكي للدراسة بالخارج",
    tabs:["🏠 الرئيسية","🔍 مقارنة","📅 جدول","📝 SOP","💬 شات"],
    steps:["ملفك","أهدافك","نتائجك"],
    s0_title:"أخبرنا عنك 👋", s0_sub:"سنقدم توصيات دقيقة بناءً على ملفك",
    s1_title:"وجهتك وأهدافك 🎯", s1_sub:"اختر ما يناسب طموحاتك",
    age:"عمرك", age_ph:"مثال: 20",
    level_lbl:"المستوى الدراسي", levels:["🏫 ثانوي","🎓 بكالوريوس","📖 ماجستير","🔬 دكتوراه"],
    eng_lbl:"مستوى الإنجليزية", eng:["مبتدئ","متوسط","جيد","ممتاز"],
    country_lbl:"الدولة المفضلة",
    field_lbl:"التخصص المرغوب", fields:["🔬 هندسة","💊 طب وصحة","💻 علوم الحاسوب والذكاء الاصطناعي","📊 إدارة أعمال","⚖️ قانون","🔭 علوم","📚 آداب وإنسانيات","🎨 تصميم وفنون"],
    budget_lbl:"الميزانية السنوية", budgets:["أقل من $10k","$10k-$20k","$20k-$35k","أكثر من $35k"],
    next:"التالي →", back:"← رجوع", generate:"🚀 احصل على تقريرك", loading:"⏳ جاري التحليل...",
    restart:"🔄 ابدأ من جديد", result_title:"تقريرك جاهز! 🎉",
    advice:"💡 نصيحة شخصية", unis:"🏛️ أفضل الجامعات", schs:"🏆 المنح المتاحة",
    visa:"📋 خطوات الفيزا", jobs:"💼 فرص العمل",
    acceptance:"قبول:", tuition:"الرسوم:",
    cmp_title:"🔍 مقارنة الجامعات", cmp_sub:"اختر جامعتين للمقارنة",
    tl_title:"📅 جدول التقديم", tl_sub:"خارطة طريقك من الآن حتى السفر",
    sop_title:"📝 مساعد كتابة SOP", sop_sub:"خطاب نية احترافي في دقائق",
    sop_q1:"ما هدفك من الدراسة بالخارج؟", sop_q2:"ما إنجازاتك الأكاديمية؟", sop_q3:"ما خططك المستقبلية؟",
    sop_btn:"✍️ اكتب SOP لي", sop_loading:"⏳ جاري الكتابة...", sop_again:"✏️ اكتب مجدداً",
    chat_title:"💬 شات مع AI", chat_ph:"اسألني أي سؤال عن الدراسة بالخارج...",
    chat_send:"إرسال", chat_welcome:"مرحباً! أنا مستشارك الأكاديمي. اسألني أي شيء عن الدراسة بالخارج 🎓",
    err:"حدث خطأ، جرب مجدداً",
    tl_steps:[
      {m:"الشهر 1-2",icon:"📚",title:"تحضير الملف",tasks:["تحسين مستوى الإنجليزية IELTS/TOEFL","تحديث السيرة الذاتية","طلب خطابات التوصية"]},
      {m:"الشهر 3-4",icon:"🎓",title:"التقديم للجامعات",tasks:["اختيار 5-8 جامعات مناسبة","كتابة خطاب النية SOP","إرسال طلبات القبول"]},
      {m:"الشهر 5-6",icon:"💰",title:"المنح والتمويل",tasks:["التقديم على المنح الدراسية","تجهيز الوثائق المالية","البحث عن تمويل إضافي"]},
      {m:"الشهر 7-8",icon:"✈️",title:"الفيزا والسفر",tasks:["تقديم طلب الفيزا أونلاين","حجز السكن الطلابي","الاستعداد للسفر"]},
    ],
    chat_answers:{
      scholarship:"🏆 أشهر المنح للطلاب العرب:\n• Chevening (بريطانيا) - تمويل كامل\n• Erasmus+ (أوروبا)\n• DAAD (ألمانيا) - تمويل كامل\n• Commonwealth Scholarship\n\nابدأ التقديم قبل 8-10 أشهر!",
      visa:"📋 خطوات الفيزا الطلابية:\n1️⃣ احصل على قبول جامعي\n2️⃣ جهز الوثائق المالية\n3️⃣ قدم الطلب أونلاين\n4️⃣ احجز موعد البصمة\n5️⃣ انتظر القرار 2-8 أسابيع",
      ielts:"📚 نصائح تحسين الإنجليزية:\n• هدف IELTS 6.5+ لمعظم الجامعات\n• تدرب يومياً مع تطبيق British Council\n• شاهد قناة English with Lucy\n• خذ اختباراً تجريبياً كل أسبوعين",
      default:"🎓 للدراسة بالخارج تحتاج:\n• مستوى IELTS 6.0-7.0\n• SOP قوي (خطاب نية)\n• خطابات توصية\n• وثائق مالية كافية\n\nاستخدم أدوات المنصة للتوصيات المخصصة! 🚀"
    },
  },
  fr: {
    dir:"ltr",
    title:"🎓 EduPath AI",
    sub:"Votre conseiller académique intelligent pour étudier à l'étranger",
    tabs:["🏠 Accueil","🔍 Comparer","📅 Planning","📝 SOP","💬 Chat"],
    steps:["Profil","Objectifs","Résultats"],
    s0_title:"Parlez-nous de vous 👋", s0_sub:"Pour des recommandations précises et personnalisées",
    s1_title:"Votre destination 🎯", s1_sub:"Choisissez selon vos ambitions",
    age:"Votre âge", age_ph:"Ex: 20",
    level_lbl:"Niveau d'études", levels:["🏫 Lycée","🎓 Licence","📖 Master","🔬 Doctorat"],
    eng_lbl:"Niveau d'anglais", eng:["Débutant","Intermédiaire","Bon","Excellent"],
    country_lbl:"Pays préféré",
    field_lbl:"Domaine d'études", fields:["🔬 Ingénierie","💊 Médecine","💻 Informatique & IA","📊 Gestion","⚖️ Droit","🔭 Sciences","📚 Lettres","🎨 Design & Arts"],
    budget_lbl:"Budget annuel", budgets:["< $10k","$10k-$20k","$20k-$35k","> $35k"],
    next:"Suivant →", back:"← Retour", generate:"🚀 Obtenir mon rapport", loading:"⏳ Analyse...",
    restart:"🔄 Recommencer", result_title:"Votre rapport est prêt! 🎉",
    advice:"💡 Conseil personnalisé", unis:"🏛️ Meilleures universités", schs:"🏆 Bourses disponibles",
    visa:"📋 Étapes du visa", jobs:"💼 Opportunités d'emploi",
    acceptance:"Admission:", tuition:"Frais:",
    cmp_title:"🔍 Comparer des universités", cmp_sub:"Sélectionnez deux universités",
    tl_title:"📅 Planning de candidature", tl_sub:"Votre feuille de route jusqu'au départ",
    sop_title:"📝 Assistant SOP", sop_sub:"Lettre de motivation professionnelle en minutes",
    sop_q1:"Quel est votre objectif?", sop_q2:"Quelles sont vos réalisations académiques?", sop_q3:"Quels sont vos projets futurs?",
    sop_btn:"✍️ Écrire mon SOP", sop_loading:"⏳ Rédaction...", sop_again:"✏️ Réécrire",
    chat_title:"💬 Chat IA", chat_ph:"Posez n'importe quelle question sur les études à l'étranger...",
    chat_send:"Envoyer", chat_welcome:"Bonjour! Je suis votre conseiller académique. Posez-moi vos questions 🎓",
    err:"Une erreur s'est produite, réessayez",
    tl_steps:[
      {m:"Mois 1-2",icon:"📚",title:"Préparer le dossier",tasks:["Améliorer l'IELTS/TOEFL","Mettre à jour le CV","Demander les lettres de recommandation"]},
      {m:"Mois 3-4",icon:"🎓",title:"Candidatures",tasks:["Choisir 5-8 universités","Écrire la lettre de motivation","Envoyer les candidatures"]},
      {m:"Mois 5-6",icon:"💰",title:"Bourses et financement",tasks:["Postuler aux bourses","Préparer documents financiers","Chercher financements supplémentaires"]},
      {m:"Mois 7-8",icon:"✈️",title:"Visa et départ",tasks:["Soumettre la demande de visa","Réserver le logement","Se préparer au départ"]},
    ],
    chat_answers:{
      scholarship:"🏆 Principales bourses:\n• Chevening (UK) - financement total\n• Erasmus+ (Europe)\n• DAAD (Allemagne) - financement total\n• Bourse du Commonwealth\n\nPostulez 8-10 mois à l'avance!",
      visa:"📋 Étapes du visa étudiant:\n1️⃣ Obtenir l'acceptation universitaire\n2️⃣ Préparer les documents financiers\n3️⃣ Soumettre la demande en ligne\n4️⃣ Réserver le rendez-vous biométrique\n5️⃣ Attendre la décision (2-8 semaines)",
      ielts:"📚 Conseils pour l'anglais:\n• Viser IELTS 6.5+ pour la plupart des universités\n• Pratiquer chaque jour avec British Council\n• Regarder des chaînes YouTube en anglais\n• Faire un test blanc toutes les 2 semaines",
      default:"🎓 Pour étudier à l'étranger vous avez besoin:\n• IELTS 6.0-7.0\n• Lettre de motivation solide\n• Lettres de recommandation\n• Preuves financières\n\nUtilisez les outils de la plateforme! 🚀"
    },
  },
  en: {
    dir:"ltr",
    title:"🎓 EduPath AI",
    sub:"Your intelligent academic advisor for studying abroad",
    tabs:["🏠 Home","🔍 Compare","📅 Timeline","📝 SOP","💬 Chat"],
    steps:["Profile","Goals","Results"],
    s0_title:"Tell us about you 👋", s0_sub:"So we can give you accurate recommendations",
    s1_title:"Your destination 🎯", s1_sub:"Choose what matches your ambitions",
    age:"Your age", age_ph:"e.g. 20",
    level_lbl:"Study level", levels:["🏫 High School","🎓 Bachelor's","📖 Master's","🔬 PhD"],
    eng_lbl:"English level", eng:["Beginner","Intermediate","Good","Excellent"],
    country_lbl:"Preferred country",
    field_lbl:"Field of study", fields:["🔬 Engineering","💊 Medicine","💻 CS & AI","📊 Business","⚖️ Law","🔭 Sciences","📚 Humanities","🎨 Design & Arts"],
    budget_lbl:"Annual budget", budgets:["< $10k/yr","$10k-$20k","$20k-$35k","> $35k/yr"],
    next:"Next →", back:"← Back", generate:"🚀 Get My Report", loading:"⏳ Analyzing...",
    restart:"🔄 Start Over", result_title:"Your Report is Ready! 🎉",
    advice:"💡 Personal Advice", unis:"🏛️ Best Universities", schs:"🏆 Scholarships",
    visa:"📋 Visa Steps", jobs:"💼 Job Opportunities",
    acceptance:"Acceptance:", tuition:"Tuition:",
    cmp_title:"🔍 Compare Universities", cmp_sub:"Select two universities to compare",
    tl_title:"📅 Application Timeline", tl_sub:"Your roadmap from now until departure",
    sop_title:"📝 SOP Assistant", sop_sub:"Professional statement of purpose in minutes",
    sop_q1:"What is your goal for studying abroad?", sop_q2:"What are your academic achievements?", sop_q3:"What are your future career plans?",
    sop_btn:"✍️ Write My SOP", sop_loading:"⏳ Writing...", sop_again:"✏️ Write Again",
    chat_title:"💬 AI Chat", chat_ph:"Ask anything about studying abroad...",
    chat_send:"Send", chat_welcome:"Hello! I'm your academic advisor. Ask me anything about studying abroad 🎓",
    err:"An error occurred, please try again",
    tl_steps:[
      {m:"Month 1-2",icon:"📚",title:"Prepare Your File",tasks:["Improve IELTS/TOEFL score","Update your CV","Request recommendation letters"]},
      {m:"Month 3-4",icon:"🎓",title:"Apply to Universities",tasks:["Choose 5-8 universities","Write your SOP","Submit applications"]},
      {m:"Month 5-6",icon:"💰",title:"Scholarships & Funding",tasks:["Apply for scholarships","Prepare financial documents","Look for additional grants"]},
      {m:"Month 7-8",icon:"✈️",title:"Visa & Travel",tasks:["Submit visa application","Book accommodation","Prepare for departure"]},
    ],
    chat_answers:{
      scholarship:"🏆 Top scholarships:\n• Chevening (UK) - fully funded\n• Erasmus+ (Europe)\n• DAAD (Germany) - fully funded\n• Commonwealth Scholarship\n\nApply 8-10 months before start!",
      visa:"📋 Student visa steps:\n1️⃣ Get university acceptance\n2️⃣ Prepare financial documents\n3️⃣ Apply online\n4️⃣ Book biometric appointment\n5️⃣ Wait 2-8 weeks for decision",
      ielts:"📚 English improvement tips:\n• Target IELTS 6.5+ for most universities\n• Practice daily with British Council app\n• Watch English with Lucy on YouTube\n• Take a mock test every 2 weeks",
      default:"🎓 To study abroad you need:\n• IELTS 6.0-7.0\n• Strong SOP letter\n• Recommendation letters\n• Financial proof\n\nUse the platform tools for personalized advice! 🚀"
    },
  }
};

// ── STYLES ───────────────────────────────────────────────────
const P="#6366f1", G="#34d399", BG="#080b14";
const cardStyle={background:"rgba(255,255,255,0.04)",borderRadius:14,padding:14,border:"1px solid rgba(255,255,255,0.08)"};

function Chip({label,active,onClick}){
  return <button onClick={onClick} style={{padding:"7px 13px",borderRadius:20,border:`1px solid ${active?P:"rgba(255,255,255,0.08)"}`,background:active?"rgba(99,102,241,0.2)":"transparent",color:active?"#818cf8":"#64748b",fontSize:12,cursor:"pointer",fontFamily:"inherit",margin:"3px"}}>{label}</button>;
}

async function callAI(messages, system){
  const body = {model:"claude-sonnet-4-20250514",max_tokens:800,messages};
  if(system) body.system = system;
  const r = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify(body)});
  if(!r.ok) throw new Error("api");
  const d = await r.json();
  return d.content.map(i=>i.text||"").join("");
}

// ── MAIN ─────────────────────────────────────────────────────
export default function App(){
  const [lang,setLang]=useState("ar");
  const [tab,setTab]=useState(0);
  const [step,setStep]=useState(0);
  const [form,setForm]=useState({age:"",level:"",eng:"",countryKey:"",field:"",budget:""});
  const [result,setResult]=useState(null);
  const [loading,setLoading]=useState(false);
  const t=T[lang];
  const up=(k,v)=>setForm(f=>({...f,[k]:v}));
  const canNext=step===0?(form.age&&form.level&&form.eng):(form.countryKey&&form.field&&form.budget);
  const countryLabel = form.countryKey ? (COUNTRIES.find(c=>c.key===form.countryKey)||{})[lang]||form.countryKey : "";

  const getReport=async()=>{
    setLoading(true);
    await new Promise(r=>setTimeout(r,800));
    const unis = getUnis(form.countryKey);
    try{
      const prompt = `Academic advisor. Student: age ${form.age}, level ${form.level}, english ${form.eng}, country ${countryLabel}, field ${form.field}, budget ${form.budget}. Language: ${lang==="ar"?"Arabic":lang==="fr"?"French":"English"}. Reply ONLY JSON: {"advice":"2 sentences personal advice","scholarships":[{"name":"...","value":"...","deadline":"..."},{"name":"...","value":"...","deadline":"..."}],"visa_steps":["...","...","...","..."],"jobs":"1-2 sentences job outlook"}`;
      const txt = await callAI([{role:"user",content:prompt}]);
      const m = txt.match(/\{[\s\S]*\}/);
      const d = JSON.parse(m[0]);
      setResult({...d, universities:unis});
    }catch{
      setResult({
        universities:unis,
        advice: lang==="ar" ? `ملفك واعد جداً للدراسة في ${countryLabel}! ابدأ بتحسين مستوى الإنجليزية وتجهيز وثائقك مبكراً.` : lang==="fr" ? `Votre profil est prometteur pour ${countryLabel}! Commencez tôt à préparer vos documents.` : `Your profile looks great for ${countryLabel}! Start preparing your documents early.`,
        scholarships:[{name:"Chevening Scholarship",value:"Full funding",deadline:"Nov 2025"},{name:"Commonwealth Scholarship",value:"$15k/yr",deadline:"Dec 2025"}],
        visa_steps: lang==="ar" ? ["تجهيز جواز السفر والوثائق الرسمية","الحصول على خطاب قبول جامعي","تقديم طلب الفيزا أونلاين ودفع الرسوم","حجز موعد البصمة والانتظار"] : lang==="fr" ? ["Préparer passeport et documents","Obtenir l'acceptation universitaire","Soumettre la demande de visa en ligne","Réserver le rendez-vous biométrique"] : ["Prepare passport and documents","Get university acceptance letter","Apply for visa online","Book biometric appointment"],
        jobs: lang==="ar" ? `خريجو ${form.field} في ${countryLabel} لديهم فرص عمل ممتازة براتب $45k-$70k سنوياً.` : lang==="fr" ? `Les diplômés en ${form.field} à ${countryLabel} ont d'excellentes perspectives salariales.` : `${form.field} graduates in ${countryLabel} have excellent job prospects with avg $45k-$70k/yr.`
      });
    }
    setStep(2); setLoading(false);
  };

  const restart=()=>{setStep(0);setForm({age:"",level:"",eng:"",countryKey:"",field:"",budget:""});setResult(null);setTab(0);};

  return(
    <div style={{minHeight:"100vh",background:BG,color:"#fff",fontFamily:"'Segoe UI',sans-serif",direction:t.dir}}>
      {/* Header */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 16px",borderBottom:"1px solid rgba(255,255,255,0.07)"}}>
        <span style={{fontWeight:900,fontSize:18,background:`linear-gradient(135deg,#818cf8,${G})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{t.title}</span>
        <div style={{display:"flex",gap:5}}>
          {["ar","fr","en"].map(l=>(
            <button key={l} onClick={()=>setLang(l)} style={{padding:"5px 10px",borderRadius:16,border:`1px solid ${lang===l?P:"rgba(255,255,255,0.08)"}`,background:lang===l?"rgba(99,102,241,0.2)":"transparent",color:lang===l?"#818cf8":"#64748b",fontSize:11,cursor:"pointer",fontFamily:"inherit"}}>
              {l==="ar"?"🇸🇦 عر":l==="fr"?"🇫🇷 Fr":"🇬🇧 En"}
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",overflowX:"auto",gap:6,padding:"12px 16px",borderBottom:"1px solid rgba(255,255,255,0.07)"}}>
        {t.tabs.map((n,i)=>(
          <button key={i} onClick={()=>setTab(i)} style={{padding:"7px 14px",borderRadius:20,border:`1px solid ${tab===i?P:"rgba(255,255,255,0.08)"}`,background:tab===i?"rgba(99,102,241,0.2)":"transparent",color:tab===i?"#818cf8":"#64748b",fontSize:12,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap",flexShrink:0}}>{n}</button>
        ))}
      </div>

      <div style={{maxWidth:520,margin:"0 auto",padding:"16px 16px 60px"}}>

        {/* HOME */}
        {tab===0&&<div>
          <p style={{color:"#475569",fontSize:13,textAlign:"center",margin:"0 0 16px"}}>{t.sub}</p>

          {step<2&&<div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:6,marginBottom:18}}>
            {t.steps.map((s,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:6}}>
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                  <div style={{width:28,height:28,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,background:i<step?G:i===step?`linear-gradient(135deg,${P},#818cf8)`:"rgba(255,255,255,0.05)",color:i<=step?"#fff":"#475569"}}>{i<step?"✓":i+1}</div>
                  <span style={{fontSize:10,color:i===step?"#818cf8":"#475569"}}>{s}</span>
                </div>
                {i<2&&<div style={{width:28,height:1,background:i<step?G:"rgba(255,255,255,0.08)",marginBottom:14}}/>}
              </div>
            ))}
          </div>}

          <div style={{...cardStyle,boxShadow:"0 16px 32px rgba(0,0,0,0.4)"}}>

            {/* STEP 0 */}
            {step===0&&<div>
              <h2 style={{fontSize:17,fontWeight:800,marginBottom:4}}>{t.s0_title}</h2>
              <p style={{color:"#64748b",fontSize:12,marginBottom:18}}>{t.s0_sub}</p>
              <label style={{fontSize:12,color:"#64748b",display:"block",marginBottom:6}}>{t.age}</label>
              <input type="number" placeholder={t.age_ph} value={form.age} onChange={e=>up("age",e.target.value)} style={{width:"100%",padding:"10px 14px",borderRadius:10,border:"1px solid rgba(255,255,255,0.08)",background:"rgba(255,255,255,0.05)",color:"#fff",fontSize:14,marginBottom:16,boxSizing:"border-box",outline:"none"}}/>
              <label style={{fontSize:12,color:"#64748b",display:"block",marginBottom:8}}>{t.level_lbl}</label>
              <div style={{marginBottom:16}}>{t.levels.map(l=><Chip key={l} label={l} active={form.level===l} onClick={()=>up("level",l)}/>)}</div>
              <label style={{fontSize:12,color:"#64748b",display:"block",marginBottom:8}}>{t.eng_lbl}</label>
              <div>{t.eng.map(l=><Chip key={l} label={l} active={form.eng===l} onClick={()=>up("eng",l)}/>)}</div>
            </div>}

            {/* STEP 1 */}
            {step===1&&<div>
              <h2 style={{fontSize:17,fontWeight:800,marginBottom:4}}>{t.s1_title}</h2>
              <p style={{color:"#64748b",fontSize:12,marginBottom:18}}>{t.s1_sub}</p>
              <label style={{fontSize:12,color:"#64748b",display:"block",marginBottom:8}}>{t.country_lbl}</label>
              <div style={{maxHeight:170,overflowY:"auto",marginBottom:16,paddingRight:2}}>
                {COUNTRIES.map(c=><Chip key={c.key} label={c[lang]} active={form.countryKey===c.key} onClick={()=>up("countryKey",c.key)}/>)}
              </div>
              <label style={{fontSize:12,color:"#64748b",display:"block",marginBottom:8}}>{t.field_lbl}</label>
              <div style={{marginBottom:16}}>{t.fields.map(f=><Chip key={f} label={f} active={form.field===f} onClick={()=>up("field",f)}/>)}</div>
              <label style={{fontSize:12,color:"#64748b",display:"block",marginBottom:8}}>{t.budget_lbl}</label>
              <div>{t.budgets.map(b=><Chip key={b} label={b} active={form.budget===b} onClick={()=>up("budget",b)}/>)}</div>
            </div>}

            {/* STEP 2 - RESULTS */}
            {step===2&&result&&<div>
              <div style={{textAlign:"center",marginBottom:18}}>
                <div style={{fontSize:36}}>🎓</div>
                <h2 style={{fontSize:17,fontWeight:800,margin:"6px 0 0",background:`linear-gradient(135deg,#818cf8,${G})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{t.result_title}</h2>
              </div>
              <div style={{background:"rgba(99,102,241,0.1)",border:"1px solid rgba(99,102,241,0.2)",borderRadius:12,padding:14,marginBottom:14}}>
                <div style={{fontSize:11,color:"#818cf8",fontWeight:700,marginBottom:5}}>{t.advice}</div>
                <p style={{margin:0,fontSize:13,lineHeight:1.7,color:"#cbd5e1"}}>{result.advice}</p>
              </div>
              <div style={{fontSize:12,fontWeight:700,color:"#818cf8",marginBottom:8}}>{t.unis}</div>
              {result.universities?.map((u,i)=>(
                <div key={i} style={{...cardStyle,marginBottom:8}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                    <span style={{fontWeight:700,fontSize:13}}>{u.name}</span>
                    <span style={{fontSize:10,background:"rgba(99,102,241,0.2)",color:"#818cf8",padding:"2px 8px",borderRadius:20}}>{u.rank}</span>
                  </div>
                  <div style={{fontSize:11,color:"#64748b",display:"flex",gap:10}}>
                    <span>{t.acceptance} {u.acceptance}</span><span>{t.tuition} {u.tuition}</span>
                  </div>
                </div>
              ))}
              <div style={{fontSize:12,fontWeight:700,color:"#818cf8",margin:"12px 0 8px"}}>{t.schs}</div>
              {result.scholarships?.map((s,i)=>(
                <div key={i} style={{...cardStyle,marginBottom:8,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div><div style={{fontWeight:600,fontSize:13}}>{s.name}</div><div style={{fontSize:11,color:"#64748b",marginTop:2}}>{s.deadline}</div></div>
                  <span style={{color:G,fontWeight:800,fontSize:12}}>{s.value}</span>
                </div>
              ))}
              <div style={{fontSize:12,fontWeight:700,color:"#818cf8",margin:"12px 0 8px"}}>{t.visa}</div>
              {result.visa_steps?.map((s,i)=>(
                <div key={i} style={{display:"flex",gap:10,marginBottom:9,alignItems:"flex-start"}}>
                  <div style={{width:20,height:20,borderRadius:"50%",background:`linear-gradient(135deg,${P},#818cf8)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,flexShrink:0}}>{i+1}</div>
                  <span style={{fontSize:12,color:"#cbd5e1",lineHeight:1.6,paddingTop:2}}>{s}</span>
                </div>
              ))}
              <div style={{background:"rgba(52,211,153,0.07)",border:"1px solid rgba(52,211,153,0.15)",borderRadius:12,padding:14,margin:"12px 0"}}>
                <div style={{fontSize:11,color:G,fontWeight:700,marginBottom:5}}>{t.jobs}</div>
                <p style={{margin:0,fontSize:12,lineHeight:1.7,color:"#cbd5e1"}}>{result.jobs}</p>
              </div>
              <button onClick={restart} style={{width:"100%",padding:12,borderRadius:12,border:"1px solid rgba(255,255,255,0.08)",background:"transparent",color:"#64748b",fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>{t.restart}</button>
            </div>}

            {step<2&&<div style={{marginTop:18,display:"flex",gap:8}}>
              {step>0&&<button onClick={()=>setStep(s=>s-1)} style={{flex:1,padding:12,borderRadius:12,border:"1px solid rgba(255,255,255,0.08)",background:"rgba(255,255,255,0.03)",color:"#64748b",fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>{t.back}</button>}
              <button onClick={step===1?getReport:()=>setStep(s=>s+1)} disabled={!canNext||loading}
                style={{flex:2,padding:12,borderRadius:12,border:"none",fontSize:13,fontWeight:700,cursor:canNext&&!loading?"pointer":"not-allowed",fontFamily:"inherit",background:canNext&&!loading?`linear-gradient(135deg,${P},#818cf8)`:"rgba(255,255,255,0.05)",color:canNext&&!loading?"#fff":"#475569",boxShadow:canNext&&!loading?"0 6px 16px rgba(99,102,241,0.3)":"none"}}>
                {loading?t.loading:step===1?t.generate:t.next}
              </button>
            </div>}
          </div>
        </div>}

        {/* COMPARE */}
        {tab===1&&<CompareTab t={t} result={result}/>}

        {/* TIMELINE */}
        {tab===2&&<TimelineTab t={t}/>}

        {/* SOP */}
        {tab===3&&<SOPTab t={t} form={form} countryLabel={countryLabel}/>}

        {/* CHAT */}
        {tab===4&&<ChatTab t={t} lang={lang}/>}
      </div>
    </div>
  );
}

function CompareTab({t,result}){
  const unis=result?.universities||getUnis("UK");
  const [a,setA]=useState(0);
  const [b,setB]=useState(Math.min(1,unis.length-1));
  return(
    <div>
      <h2 style={{fontSize:17,fontWeight:800,marginBottom:4}}>{t.cmp_title}</h2>
      <p style={{color:"#64748b",fontSize:12,marginBottom:14}}>{t.cmp_sub}</p>
      <div style={{display:"flex",gap:10,marginBottom:16}}>
        {[{v:a,s:setA},{v:b,s:setB}].map((sel,idx)=>(
          <select key={idx} value={sel.v} onChange={e=>sel.s(Number(e.target.value))} style={{flex:1,padding:"9px 12px",borderRadius:10,border:"1px solid rgba(255,255,255,0.08)",background:"rgba(255,255,255,0.05)",color:"#fff",fontSize:12,outline:"none",fontFamily:"inherit"}}>
            {unis.map((u,i)=><option key={i} value={i} style={{background:"#1e1e2e"}}>{u.name}</option>)}
          </select>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        {[unis[a],unis[b]].map((u,i)=>(
          <div key={i} style={{background:"rgba(255,255,255,0.03)",borderRadius:12,padding:14,border:`1px solid ${i===0?"rgba(99,102,241,0.3)":"rgba(52,211,153,0.3)"}`}}>
            <div style={{fontWeight:800,fontSize:12,marginBottom:12,color:i===0?"#818cf8":"#34d399"}}>{u?.name}</div>
            {[["📍",u?.country],[t.acceptance,u?.acceptance],[t.tuition,u?.tuition],["🏆",u?.rank]].map(([l,v],j)=>(
              <div key={j} style={{marginBottom:8}}>
                <div style={{fontSize:10,color:"#475569",marginBottom:1}}>{l}</div>
                <div style={{fontSize:12,fontWeight:600}}>{v}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function TimelineTab({t}){
  return(
    <div>
      <h2 style={{fontSize:17,fontWeight:800,marginBottom:4}}>{t.tl_title}</h2>
      <p style={{color:"#64748b",fontSize:12,marginBottom:18}}>{t.tl_sub}</p>
      {t.tl_steps.map((s,i)=>(
        <div key={i} style={{display:"flex",gap:12,marginBottom:18}}>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
            <div style={{width:38,height:38,borderRadius:"50%",background:`linear-gradient(135deg,${P},#818cf8)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{s.icon}</div>
            {i<t.tl_steps.length-1&&<div style={{width:2,flex:1,minHeight:16,background:"rgba(99,102,241,0.2)",margin:"5px 0"}}/>}
          </div>
          <div style={{flex:1,paddingBottom:6}}>
            <div style={{fontSize:11,color:"#818cf8",fontWeight:700,marginBottom:2}}>{s.m}</div>
            <div style={{fontWeight:700,fontSize:13,marginBottom:7}}>{s.title}</div>
            {s.tasks.map((task,j)=>(
              <div key={j} style={{display:"flex",gap:8,alignItems:"center",marginBottom:5}}>
                <div style={{width:5,height:5,borderRadius:"50%",background:G,flexShrink:0}}/>
                <span style={{fontSize:12,color:"#94a3b8"}}>{task}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function SOPTab({t,form,countryLabel}){
  const [goal,setGoal]=useState("");
  const [ach,setAch]=useState("");
  const [plans,setPlans]=useState("");
  const [sop,setSop]=useState("");
  const [loading,setLoading]=useState(false);
  const gen=async()=>{
    setLoading(true);
    try{
      const txt=await callAI([{role:"user",content:`Write a professional Statement of Purpose (2-3 paragraphs) for a student applying to study ${form.field||"their field"} in ${countryLabel||"abroad"}. Goal: ${goal||"advance academically"}. Achievements: ${ach||"strong academic record"}. Future plans: ${plans||"contribute to their field"}. Write in ${t.dir==="rtl"?"Arabic":"French"==="fr"?"French":"English"} with professional and personal tone.`}]);
      setSop(txt);
    }catch{
      setSop(t.dir==="rtl"
        ?`أنا طالب متحمس أسعى للدراسة في مجال ${form.field||"تخصصي"} في ${countryLabel||"الخارج"}. هدفي ${goal||"تطوير مهاراتي والمساهمة في مجالي"}.\n\n${ach||"خلال مسيرتي الأكاديمية، حققت نتائج متميزة وطورت مهارات عملية متعددة"}. هذه التجارب عززت شغفي ودفعتني للتطلع نحو مستوى أعلى من التعليم الدولي.\n\n${plans||"بعد التخرج، أطمح للعمل في مجالي والمساهمة في تطوير مجتمعي مستفيداً من التجربة الدولية"}.`
        :`I am a passionate student seeking to pursue ${form.field||"my field"} in ${countryLabel||"abroad"}. My goal is ${goal||"to advance my skills and contribute meaningfully"}.\n\n${ach||"Throughout my academic journey, I have consistently excelled and developed strong practical skills"}. These experiences have reinforced my passion for international education.\n\n${plans||"After graduation, I plan to apply my knowledge and global perspective to make a meaningful contribution to my field and community"}.`
      );
    }
    setLoading(false);
  };
  return(
    <div>
      <h2 style={{fontSize:17,fontWeight:800,marginBottom:4}}>{t.sop_title}</h2>
      <p style={{color:"#64748b",fontSize:12,marginBottom:18}}>{t.sop_sub}</p>
      {!sop?<div>
        {[[t.sop_q1,goal,setGoal],[t.sop_q2,ach,setAch],[t.sop_q3,plans,setPlans]].map(([q,v,s],i)=>(
          <div key={i} style={{marginBottom:14}}>
            <label style={{fontSize:12,color:"#64748b",display:"block",marginBottom:5}}>{q}</label>
            <textarea value={v} onChange={e=>s(e.target.value)} rows={3} style={{width:"100%",padding:"10px 14px",borderRadius:10,border:"1px solid rgba(255,255,255,0.08)",background:"rgba(255,255,255,0.05)",color:"#fff",fontSize:12,resize:"vertical",boxSizing:"border-box",outline:"none",fontFamily:"inherit",lineHeight:1.6}}/>
          </div>
        ))}
        <button onClick={gen} style={{width:"100%",padding:12,borderRadius:12,border:"none",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit",background:`linear-gradient(135deg,${P},#818cf8)`,color:"#fff",boxShadow:"0 6px 16px rgba(99,102,241,0.3)"}}>
          {loading?t.sop_loading:t.sop_btn}
        </button>
      </div>:<div>
        <div style={{background:"rgba(255,255,255,0.03)",borderRadius:12,padding:16,border:"1px solid rgba(255,255,255,0.08)",lineHeight:1.9,fontSize:13,color:"#cbd5e1",whiteSpace:"pre-wrap",marginBottom:12}}>{sop}</div>
        <button onClick={()=>setSop("")} style={{width:"100%",padding:11,borderRadius:12,border:"1px solid rgba(255,255,255,0.08)",background:"transparent",color:"#64748b",fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>{t.sop_again}</button>
      </div>}
    </div>
  );
}

function ChatTab({t,lang}){
  const [msgs,setMsgs]=useState([{r:"ai",text:t.chat_welcome}]);
  const [input,setInput]=useState("");
  const [loading,setLoading]=useState(false);
  const send=async()=>{
    if(!input.trim()) return;
    const msg=input.trim(); setInput("");
    setMsgs(m=>[...m,{r:"user",text:msg}]);
    setLoading(true);
    try{
      const history=msgs.slice(1).map(m=>({role:m.r==="ai"?"assistant":"user",content:m.text}));
      const sys=lang==="ar"?"أنت مستشار أكاديمي متخصص في الدراسة بالخارج. أجب بالعربية بشكل مختصر ومفيد.":lang==="fr"?"Tu es conseiller académique spécialisé. Réponds en français de façon concise.":"You are an academic advisor specialized in studying abroad. Be concise and helpful.";
      const txt=await callAI([...history,{role:"user",content:msg}],sys);
      setMsgs(m=>[...m,{r:"ai",text:txt}]);
    }catch{
      const q=msg.toLowerCase();
      const ans=t.chat_answers;
      const reply=q.includes("منح")||q.includes("scholarship")||q.includes("bourse")?ans.scholarship:q.includes("visa")||q.includes("فيزا")?ans.visa:q.includes("ielts")||q.includes("english")||q.includes("إنجليز")||q.includes("anglais")?ans.ielts:ans.default;
      setMsgs(m=>[...m,{r:"ai",text:reply}]);
    }
    setLoading(false);
  };
  return(
    <div style={{display:"flex",flexDirection:"column",height:"calc(100vh - 200px)"}}>
      <h2 style={{fontSize:17,fontWeight:800,marginBottom:14}}>{t.chat_title}</h2>
      <div style={{flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:10,marginBottom:12}}>
        {msgs.map((m,i)=>(
          <div key={i} style={{display:"flex",justifyContent:m.r==="user"?"flex-end":"flex-start"}}>
            <div style={{maxWidth:"80%",padding:"10px 14px",borderRadius:m.r==="user"?"16px 16px 4px 16px":"16px 16px 16px 4px",background:m.r==="user"?`linear-gradient(135deg,${P},#818cf8)`:"rgba(255,255,255,0.06)",fontSize:13,lineHeight:1.7,color:"#fff",whiteSpace:"pre-wrap"}}>{m.text}</div>
          </div>
        ))}
        {loading&&<div style={{color:"#475569",fontSize:12,padding:"4px 8px"}}>⏳ ...</div>}
      </div>
      <div style={{display:"flex",gap:8}}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder={t.chat_ph} style={{flex:1,padding:"10px 14px",borderRadius:22,border:"1px solid rgba(255,255,255,0.08)",background:"rgba(255,255,255,0.05)",color:"#fff",fontSize:12,outline:"none",fontFamily:"inherit"}}/>
        <button onClick={send} style={{padding:"0 16px",borderRadius:22,border:"none",background:`linear-gradient(135deg,${P},#818cf8)`,color:"#fff",fontWeight:700,cursor:"pointer",fontFamily:"inherit",fontSize:12}}>{t.chat_send}</button>
      </div>
    </div>
  );
}
