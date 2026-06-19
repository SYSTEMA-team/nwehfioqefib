/* =========================================================
   DATA + CONFIG  (would be served from the admin/back-office)
   ========================================================= */

const AGENCY = {
  name: "MAISON LUMIÈRE",
  short: "ML",
  tagline: "Эстетика. Безупречность. Конфиденциальность.",
  // ——— messenger config: toggled & edited from the admin panel ———
  contacts: {
    whatsapp: { enabled: true,  number: "79991234567" },
    telegram: { enabled: true,  username: "maison_lumiere" },
    viber:    { enabled: true,  number: "79991234567" },
    email:    { enabled: true,  address: "concierge@maison-lumiere.com" },
    phone:    { enabled: true,  display: "+7 999 123-45-67", number: "79991234567" },
  },
  // template with variables — also editable in admin
  template: "Здравствуйте! Интересует анкета {model_name} ({model_id}). Хотел(а) бы уточнить доступность и условия сопровождения.",
  templateGeneral: "Здравствуйте! Хотел(а) бы получить консультацию по подбору сопровождения.",
};

/* ——— Направления (the reworked tag set) ——— */
const CATEGORIES = [
  { id: "escort",   label: "Сопровождение",   icon: "ph-sparkle" },
  { id: "dinner",   label: "Ужин",            icon: "ph-wine" },
  { id: "lunch",    label: "Обед",            icon: "ph-fork-knife" },
  { id: "breakfast",label: "Завтрак",         icon: "ph-coffee" },
  { id: "travel",   label: "Путешествие",     icon: "ph-airplane-tilt" },
  { id: "event",    label: "Светский выход",  icon: "ph-confetti" },
  { id: "business", label: "Деловая встреча", icon: "ph-briefcase" },
  { id: "weekend",  label: "Уикенд",          icon: "ph-sailboat" },
  { id: "shopping", label: "Шопинг",          icon: "ph-shopping-bag" },
  { id: "culture",  label: "Театр и опера",   icon: "ph-mask-happy" },
];
const CAT_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

/* cities for the application form's searchable selector (free text also allowed) */
const CITIES = [
  "Москва", "Санкт-Петербург", "Сочи", "Дубай", "Казань", "Екатеринбург",
  "Новосибирск", "Краснодар", "Нижний Новгород", "Ростов-на-Дону", "Самара",
  "Уфа", "Тюмень", "Калининград", "Владивосток", "Минск", "Алматы",
];

/* ——— Attribute tags (curated vocabulary, used for filtering) ——— */
const ATTR_TAGS = [
  "Модельные параметры", "Высокая", "Миниатюрная", "Атлетичная",
  "Блондинка", "Брюнетка", "Шатенка",
  "Знает этикет", "Светский опыт", "English fluent", "Без татуировок",
];

const LEVELS = {
  vip:     { key: "vip",     label: "VIP" },
  premium: { key: "premium", label: "Premium" },
  new:     { key: "new",     label: "New face" },
};

/* tone = [deep, accent] colors for the elegant portrait placeholders */
const MODELS = [
  {
    id: "ML-027", name: "Алиса", age: 24, city: "Москва", country: "Россия",
    height: 178, bust: 88, waist: 60, hips: 90, dress: "S (42)", shoe: 38,
    hair: "Светлые", hairLen: "Длинные", eyes: "Голубые", skin: "Светлый", tattoo: "Нет",
    languages: ["Русский", "English", "Français"], level: "vip",
    categories: ["escort", "dinner", "travel", "event"],
    tags: ["Модельные параметры", "Высокая", "Блондинка", "Знает этикет", "English fluent"],
    about: "Выпускница школы этикета, опыт светских мероприятий и деловых ужинов. Свободно держится в любой обстановке — от закрытого приёма до длительной поездки.",
    availability: "Доступна · Москва, Дубай (до 28 июня)", featured: true, verified: true,
    tone: ["#1d1407", "#caa24a"],
  },
  {
    id: "ML-031", name: "Виктория", age: 26, city: "Санкт-Петербург", country: "Россия",
    height: 175, bust: 90, waist: 62, hips: 92, dress: "M (44)", shoe: 39,
    hair: "Тёмные", hairLen: "Средние", eyes: "Карие", skin: "Светлый", tattoo: "Нет",
    languages: ["Русский", "English", "Italiano"], level: "vip",
    categories: ["escort", "event", "culture", "business"],
    tags: ["Светский опыт", "Брюнетка", "Знает этикет", "English fluent"],
    about: "Искусствовед по образованию. Идеальное сопровождение для театра, оперы и закрытых вернисажей. Тактична и наблюдательна.",
    availability: "Доступна · Санкт-Петербург", featured: true, verified: true,
    tone: ["#15110b", "#b98f3e"],
  },
  {
    id: "ML-019", name: "София", age: 22, city: "Москва", country: "Россия",
    height: 172, bust: 86, waist: 59, hips: 88, dress: "S (42)", shoe: 38,
    hair: "Русые", hairLen: "Длинные", eyes: "Зелёные", skin: "Светлый", tattoo: "Нет",
    languages: ["Русский", "English"], level: "premium",
    categories: ["dinner", "lunch", "shopping", "escort"],
    tags: ["Модельные параметры", "Шатенка", "English fluent"],
    about: "Лёгкая в общении, отлично чувствует настроение вечера. Сопровождение на ужин, обед, дневной шопинг.",
    availability: "Доступна · Москва", featured: true, verified: true,
    tone: ["#1a130a", "#d2ab52"],
  },
  {
    id: "ML-042", name: "Камилла", age: 27, city: "Дубай", country: "ОАЭ",
    height: 180, bust: 89, waist: 61, hips: 91, dress: "S (42)", shoe: 40,
    hair: "Тёмные", hairLen: "Длинные", eyes: "Карие", skin: "Смуглый", tattoo: "Нет",
    languages: ["Русский", "English", "العربية"], level: "vip",
    categories: ["travel", "escort", "event", "weekend"],
    tags: ["Высокая", "Модельные параметры", "Брюнетка", "Светский опыт", "English fluent"],
    about: "Базируется в Дубае, готова к международным поездкам. Опыт сопровождения на яхтенных уикендах и закрытых мероприятиях.",
    availability: "Доступна · Дубай, Европа", featured: true, verified: true,
    tone: ["#181009", "#c89a44"],
  },
  {
    id: "ML-008", name: "Ева", age: 23, city: "Сочи", country: "Россия",
    height: 170, bust: 87, waist: 60, hips: 89, dress: "S (42)", shoe: 37,
    hair: "Рыжие", hairLen: "Средние", eyes: "Зелёные", skin: "Светлый", tattoo: "Маленькая",
    languages: ["Русский", "English"], level: "premium",
    categories: ["weekend", "travel", "breakfast", "escort"],
    tags: ["Атлетичная", "Знает этикет"],
    about: "Спортивная, энергичная. Отлично подойдёт для активного уикенда у моря и утренних встреч.",
    availability: "Доступна · Сочи, Краснодарский край", featured: false, verified: true,
    tone: ["#170f0a", "#c69a48"],
  },
  {
    id: "ML-036", name: "Дарья", age: 25, city: "Москва", country: "Россия",
    height: 176, bust: 88, waist: 61, hips: 90, dress: "M (44)", shoe: 39,
    hair: "Светлые", hairLen: "Длинные", eyes: "Серые", skin: "Светлый", tattoo: "Нет",
    languages: ["Русский", "Deutsch", "English"], level: "premium",
    categories: ["business", "dinner", "escort", "culture"],
    tags: ["Блондинка", "Знает этикет", "Светский опыт"],
    about: "Опыт сопровождения на деловых ужинах и переговорах. Сдержанна, пунктуальна, говорит на немецком.",
    availability: "Доступна · Москва", featured: false, verified: true,
    tone: ["#191108", "#cca44e"],
  },
  {
    id: "ML-051", name: "Милана", age: 21, city: "Санкт-Петербург", country: "Россия",
    height: 168, bust: 84, waist: 58, hips: 86, dress: "XS (40)", shoe: 36,
    hair: "Тёмные", hairLen: "Длинные", eyes: "Карие", skin: "Светлый", tattoo: "Нет",
    languages: ["Русский", "English"], level: "new",
    categories: ["lunch", "shopping", "breakfast", "escort"],
    tags: ["Миниатюрная", "Брюнетка"],
    about: "Новое лицо агентства. Обаятельная, непосредственная — для лёгких дневных форматов.",
    availability: "Доступна · Санкт-Петербург", featured: false, verified: false,
    tone: ["#150f0a", "#bf9540"],
  },
  {
    id: "ML-045", name: "Анна", age: 28, city: "Москва", country: "Россия",
    height: 174, bust: 90, waist: 63, hips: 93, dress: "M (44)", shoe: 39,
    hair: "Шатен", hairLen: "Средние", eyes: "Карие", skin: "Светлый", tattoo: "Нет",
    languages: ["Русский", "Español", "English"], level: "vip",
    categories: ["travel", "event", "escort", "dinner"],
    tags: ["Светский опыт", "Шатенка", "Знает этикет", "English fluent"],
    about: "Многолетний опыт сопровождения в международных поездках. Безупречные манеры, говорит на испанском.",
    availability: "Доступна · по запросу (тур: Милан, Париж)", featured: true, verified: true,
    tone: ["#1b1209", "#d0a64c"],
  },
  {
    id: "ML-013", name: "Лея", age: 24, city: "Дубай", country: "ОАЭ",
    height: 177, bust: 87, waist: 60, hips: 89, dress: "S (42)", shoe: 39,
    hair: "Светлые", hairLen: "Длинные", eyes: "Голубые", skin: "Загар", tattoo: "Нет",
    languages: ["Русский", "English"], level: "premium",
    categories: ["weekend", "travel", "breakfast", "escort"],
    tags: ["Высокая", "Блондинка", "Атлетичная", "English fluent"],
    about: "Сопровождение на отдыхе и в путешествиях. Лёгкий характер, отличная физическая форма.",
    availability: "Доступна · Дубай", featured: false, verified: true,
    tone: ["#171009", "#c99c46"],
  },
  {
    id: "ML-061", name: "Кристина", age: 26, city: "Москва", country: "Россия",
    height: 179, bust: 88, waist: 60, hips: 90, dress: "S (42)", shoe: 40,
    hair: "Тёмные", hairLen: "Длинные", eyes: "Карие", skin: "Светлый", tattoo: "Нет",
    languages: ["Русский", "Français", "English"], level: "vip",
    categories: ["event", "culture", "dinner", "escort"],
    tags: ["Высокая", "Модельные параметры", "Брюнетка", "Светский опыт"],
    about: "Высокая, фотогеничная, с опытом подиума. Эффектное сопровождение для светских выходов и приёмов.",
    availability: "Доступна · Москва, Париж", featured: true, verified: true,
    tone: ["#1a1208", "#cba348"],
  },
  {
    id: "ML-024", name: "Полина", age: 23, city: "Санкт-Петербург", country: "Россия",
    height: 173, bust: 86, waist: 60, hips: 88, dress: "S (42)", shoe: 38,
    hair: "Русые", hairLen: "Средние", eyes: "Серо-зелёные", skin: "Светлый", tattoo: "Нет",
    languages: ["Русский", "English"], level: "premium",
    categories: ["lunch", "dinner", "shopping", "escort"],
    tags: ["Шатенка", "Знает этикет"],
    about: "Спокойная, утончённая. Подойдёт для делового обеда, ужина и культурной программы.",
    availability: "Доступна · Санкт-Петербург", featured: false, verified: true,
    tone: ["#160f0a", "#c49843"],
  },
  {
    id: "ML-038", name: "Николь", age: 25, city: "Москва", country: "Россия",
    height: 181, bust: 89, waist: 61, hips: 91, dress: "M (44)", shoe: 41,
    hair: "Светлые", hairLen: "Длинные", eyes: "Голубые", skin: "Светлый", tattoo: "Нет",
    languages: ["Русский", "English", "Italiano"], level: "vip",
    categories: ["travel", "event", "escort", "business"],
    tags: ["Высокая", "Модельные параметры", "Блондинка", "Светский опыт", "English fluent"],
    about: "Топ-уровень агентства. Высокая, статная, с опытом международного сопровождения и съёмок.",
    availability: "Доступна · по запросу", featured: true, verified: true,
    tone: ["#1c1309", "#d2aa4e"],
  },
];

/* ——— Enrich models with extended params, prices, reviews (arbitrary demo values) ——— */
(function enrichModels() {
  const body = ["Стройная", "Спортивная", "Модельная", "Изящная"];
  const intim = ["Полная депиляция", "Частичная", "Натуральная"];
  const appear = ["Славянская", "Европейская", "Восточная"];
  const nation = ["Русская", "Европейка"];
  const metroMap = {
    "Москва": ["ЦСКА", "Арбатская", "Маяковская", "Деловой центр", "Кутузовская"],
    "Санкт-Петербург": ["Невский проспект", "Адмиралтейская", "Площадь Восстания", "Василеостровская"],
    "Сочи": ["Центр", "Светлана", "Ривьера"], "Дубай": ["Marina", "Downtown", "JBR", "Business Bay"],
  };
  const distMap = {
    "Москва": ["Хорошёвский", "Пресненский", "Арбат", "Тверской"],
    "Санкт-Петербург": ["Центральный", "Адмиралтейский", "Петроградский"],
    "Сочи": ["Центральный", "Хостинский"], "Дубай": ["Marina", "Downtown", "JLT"],
  };
  const upd = ["22.05.2026", "19.05.2026", "25.05.2026", "14.05.2026", "28.05.2026", "10.05.2026", "21.05.2026", "30.05.2026", "16.05.2026", "24.05.2026", "12.05.2026", "27.05.2026"];
  const rAuthors = ["Сергей", "Андрей", "Гость", "Михаил", "Дмитрий", "Sirius", "Алексей", "Игорь", "Roman"];
  const rTexts = [
    "Всё прошло на высшем уровне — девушка точь-в-точь как на фото, очень приятная в общении.",
    "Прекрасный вечер, пунктуальна и обходительна. Однозначно рекомендую.",
    "Фото полностью соответствуют, атмосфера тёплая. Обязательно вернусь.",
    "Милая и воспитанная, время пролетело незаметно.",
    "Внимательная, без спешки. Остались только положительные впечатления.",
  ];
  const rDates = ["18.05.2026", "02.05.2026", "27.04.2026", "15.05.2026", "09.05.2026", "11.05.2026"];
  MODELS.forEach((m, i) => {
    m.num = 24097 + i * 157;
    m.photoNo = i + 1;   // → assets/photos/1.jpg … 12.jpg (1:1 by model order)
    m.breast = 2 + (i % 4);
    m.weight = 52 + (i % 8);
    m.body = body[i % body.length];
    m.intimate = intim[i % intim.length];
    m.appearance = appear[i % appear.length];
    m.nationality = nation[i % nation.length];
    m.metro = (metroMap[m.city] || ["Центр"])[i % (metroMap[m.city] || ["Центр"]).length];
    m.district = (distMap[m.city] || ["Центральный"])[i % (distMap[m.city] || ["Центральный"]).length];
    m.updated = upd[i % upd.length];
    m.channels = ["Звонки", "Telegram", "SMS", "WhatsApp"];
    m.priceHour = (12 + (i % 8)) * 1000;
    m.price2h = m.priceHour * 2 - 4000;
    m.priceNight = m.priceHour * 5;
    m.photoCount = 5 + (i % 4);
    const rn = 1 + (i % 3);
    m.reviews = Array.from({ length: rn }, (_, k) => ({
      author: rAuthors[(i + k) % rAuthors.length] + "_" + (m.num + k),
      date: rDates[(i + k) % rDates.length],
      rating: 5 - ((i + k) % 2),
      text: rTexts[(i + k) % rTexts.length],
    }));
  });
})();

/* ——— Moderation queue (admin demo) ——— */
const APPLICATIONS = [
  { id: "A-1042", name: "Маргарита", age: 23, city: "Москва",  height: 176, score: 92, flag: "auto",   photos: "OK",        cats: ["escort","dinner","event"], tone: ["#1a1208", "#cca74e"] },
  { id: "A-1041", name: "Эльвира",   age: 27, city: "Казань",  height: 170, score: 74, flag: "border", photos: "Нет фото в полный рост", cats: ["lunch","shopping"], tone: ["#160f0a", "#bf9540"] },
  { id: "A-1040", name: "Таисия",    age: 24, city: "Сочи",    height: 174, score: 88, flag: "auto",   photos: "OK",        cats: ["weekend","travel","escort"], tone: ["#171009", "#c99c46"] },
  { id: "A-1039", name: "Юлия",      age: 22, city: "Москва",  height: 168, score: 61, flag: "border", photos: "Низкое качество digitals", cats: ["dinner","escort"], tone: ["#150f0a", "#b98f3e"] },
  { id: "A-1038", name: "Арина",     age: 25, city: "Дубай",   height: 179, score: 95, flag: "auto",   photos: "OK",        cats: ["travel","event","escort","business"], tone: ["#1b1209", "#d0a64c"] },
];

/* ——— Elegant SVG portrait placeholder (no external images needed) ——— */
let _portraitSeq = 0;
function portrait(initial, tone, sub) {
  const uid = "pg" + (_portraitSeq++);
  const [deep, accent] = tone || ["#181009", "#c89a44"];
  sub = sub || AGENCY.name;
  return `<svg class="portrait" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${initial}">
    <defs>
      <linearGradient id="${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${deep}"/>
        <stop offset="0.55" stop-color="#0c0906"/>
        <stop offset="1" stop-color="#060504"/>
      </linearGradient>
      <radialGradient id="${uid}g" cx="0.5" cy="0.32" r="0.7">
        <stop offset="0" stop-color="${accent}" stop-opacity="0.5"/>
        <stop offset="0.5" stop-color="${accent}" stop-opacity="0.12"/>
        <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${uid}t" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${accent}" stop-opacity="0.9"/>
        <stop offset="1" stop-color="#fff5d6" stop-opacity="0.5"/>
      </linearGradient>
    </defs>
    <rect width="300" height="400" fill="url(#${uid})"/>
    <ellipse cx="150" cy="150" rx="170" ry="200" fill="url(#${uid}g)"/>
    <g opacity="0.16" stroke="${accent}" stroke-width="1.1" fill="none">
      <path d="M150 96 C123 96 104 117 104 145 C104 168 117 185 121 199 C100 208 78 226 68 256 C61 277 60 300 60 320 L240 320 C240 300 239 277 232 256 C222 226 200 208 179 199 C183 185 196 168 196 145 C196 117 177 96 150 96 Z"/>
    </g>
    <text x="150" y="232" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="150" font-weight="500" fill="url(#${uid}t)" opacity="0.92">${initial}</text>
    <rect x="14" y="14" width="272" height="372" fill="none" stroke="${accent}" stroke-opacity="0.28" rx="10"/>
    <text x="150" y="366" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" fill="${accent}" opacity="0.6">${sub}</text>
  </svg>`;
}
