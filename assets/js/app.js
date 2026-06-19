/* =========================================================
   MAISON LUMIÈRE — simplified, contact-first prototype
   Landing = the model grid. Call / SMS sit on every card.
   ========================================================= */

const app = document.getElementById("app");

const state = {
  filters: { cat: "", city: "", q: "", sort: "featured" },
  favorites: new Set(),
  history: [],
  myApps: [],
  accountTab: "profile",
  apply: { step: 0, data: {}, photos: { face: false, full: false }, cats: new Set(), result: null },
};

const USER = { name: "Александр", email: "client@maison-lumiere.com", status: "Стандарт", balance: 2400, since: "март 2026" };

/* ---------- inline SVG (brand mark + channel icons) ---------- */
const MARK = `<svg class="mark" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="mk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9d7bff"/><stop offset="1" stop-color="#6d4aff"/></linearGradient></defs>
  <path d="M20 3 37 20 20 37 3 20Z" stroke="url(#mk)" stroke-width="1.3"/>
  <text x="20" y="25" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="700" fill="url(#mk)">ML</text>
</svg>`;

const SVG = {
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="var(--brand)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M4 4.8c0-.7.5-1.3 1.3-1.3h2.4c.6 0 1 .4 1.1.9l.9 3.4c.1.4-.1.9-.4 1.1L8.5 10c1 2.2 2.8 4 5 5l1.1-1.4c.2-.3.6-.4 1-.3l3.4.9c.5.1.8.5.8 1.1V18c0 .8-.6 1.3-1.3 1.3C10.6 19.5 4.5 13.4 4 4.8Z"/></svg>`,
  sms: `<svg viewBox="0 0 24 24" fill="none" stroke="var(--brand)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.3-.7L3 21l1.4-4.2A8.3 8.3 0 0 1 3.6 11.5 8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5Z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="var(--brand)" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>`,
  telegram: `<svg viewBox="0 0 24 24" fill="var(--brand)" xmlns="http://www.w3.org/2000/svg"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`,
  viber: `<svg viewBox="0 0 24 24" fill="var(--brand)" xmlns="http://www.w3.org/2000/svg"><path d="M11.4 0C9.473.028 5.333.344 3.02 2.467 1.302 4.187.696 6.7.633 9.82c-.063 3.11-.14 8.95 5.49 10.54v2.42s-.037.97.602 1.17c.79.25 1.244-.499 1.996-1.309l1.41-1.59c3.85.32 6.812-.42 7.15-.53.776-.252 5.176-.816 5.892-6.66.74-6.02-.36-9.83-2.34-11.55l-.007-.002c-.598-.55-3-2.3-8.37-2.323 0 0-.396-.025-1.057-.018zm.07 1.694c.563-.004.91.018.91.018 4.543.01 6.7 1.475 7.207 1.934 1.674 1.436 2.532 4.868 1.906 9.897h-.002c-.605 4.88-4.174 5.19-4.831 5.4-.28.09-2.882.738-6.153.524 0 0-2.438 2.94-3.2 3.705-.119.119-.259.167-.352.144-.131-.033-.167-.188-.166-.415l.02-4.024c-4.762-1.328-4.484-6.297-4.43-8.896.053-2.6.546-4.729 1.998-6.166 1.959-1.77 5.439-2.025 7.076-2.039zm.539 2.595a.214.214 0 0 0-.005.428c3.07.073 4.554 1.61 4.638 4.797a.214.214 0 1 0 .428-.012c-.092-3.428-1.79-5.135-5.056-5.213a.214.214 0 0 0-.005 0zm-3.41.737a.66.66 0 0 0-.41.106l-.013.01c-.32.187-.607.424-.852.715-.187.22-.288.443-.314.658a.997.997 0 0 0 .068.388l.018.01c.14.39.43.804.737 1.292.396.717.886 1.443 1.504 2.155.308.354.633.674.954.957l.038.027c.323.282.677.578 1.063.892.713.618 1.439 1.108 2.156 1.504.488.307.902.597 1.292.737l.01.018a.997.997 0 0 0 .388.068c.215-.026.438-.127.658-.314.29-.245.527-.532.714-.852l.01-.014a.66.66 0 0 0 .107-.41c-.022-.265-.181-.5-.49-.71l-.99-.679c-.323-.218-.598-.327-.855-.327a.66.66 0 0 0-.483.155l-.314.394c-.04.05-.094.124-.18.124a.27.27 0 0 1-.082-.016c-.79-.224-1.49-.658-2.107-1.296-.638-.617-1.072-1.317-1.296-2.107a.27.27 0 0 1-.016-.082c0-.086.073-.14.124-.18l.394-.314a.66.66 0 0 0 .155-.483c0-.257-.11-.532-.327-.855l-.679-.99c-.21-.31-.445-.468-.71-.49a.66.66 0 0 0-.062-.002zm3.471.652a.214.214 0 0 0-.02.427c2.024.15 2.978 1.135 3.143 3.242a.214.214 0 1 0 .427-.034c-.18-2.303-1.328-3.49-3.538-3.654a.214.214 0 0 0-.012 0zm.038 1.355a.214.214 0 0 0-.05.425c.997.176 1.4.6 1.546 1.612a.214.214 0 1 0 .424-.06c-.169-1.177-.737-1.797-1.896-2.002a.214.214 0 0 0-.024-.003z"/></svg>`,
  email: `<svg viewBox="0 0 24 24" fill="none" stroke="var(--brand)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3.5 6.5 8.5 6 8.5-6"/></svg>`,
};

/* ---------- contact links (template injects {model_name}/{model_id}) ---------- */
function fillTemplate(tpl, m) { return tpl.replace(/{model_name}/g, m ? m.name : "").replace(/{model_id}/g, m ? m.id : ""); }

function quickLinks(m) {
  const c = AGENCY.contacts;
  const text = m ? fillTemplate(AGENCY.template, m) : AGENCY.templateGeneral;
  return {
    call: `tel:+${c.phone.number}`,
    sms: `sms:+${c.phone.number}?body=${encodeURIComponent(text)}`,
    whatsapp: c.whatsapp.enabled ? `https://wa.me/${c.whatsapp.number}?text=${encodeURIComponent(text)}` : null,
  };
}
function msgLinks(m) {
  const c = AGENCY.contacts;
  const text = m ? fillTemplate(AGENCY.template, m) : AGENCY.templateGeneral, enc = encodeURIComponent(text);
  return {
    telegram: c.telegram.enabled ? `https://t.me/${c.telegram.username}?text=${enc}` : null,
    viber: c.viber.enabled ? `viber://chat?number=%2B${c.viber.number}` : null,
    email: c.email.enabled ? `mailto:${c.email.address}?subject=${encodeURIComponent("Запрос — " + (m ? m.name + " " + m.id : "консультация"))}&body=${enc}` : null,
  };
}

/* ---------- helpers ---------- */
function hexShade(hex, amt) {
  let h = hex.replace("#", ""); if (h.length === 3) h = h.split("").map(c => c + c).join("");
  const n = parseInt(h, 16), cl = v => Math.max(0, Math.min(255, v));
  const r = cl((n >> 16) + amt), g = cl(((n >> 8) & 255) + amt), b = cl((n & 255) + amt);
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
function toast(msg) {
  let t = document.getElementById("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
  t.textContent = msg;
  t.style.cssText = "position:fixed;left:50%;bottom:30px;transform:translateX(-50%);z-index:200;background:rgba(20,18,15,.96);border:1px solid var(--line-gold);color:var(--gold-bright);padding:12px 20px;border-radius:999px;font-size:13.5px;box-shadow:var(--shadow);opacity:0;transition:opacity .25s,transform .25s;";
  requestAnimationFrame(() => { t.style.opacity = "1"; t.style.transform = "translateX(-50%) translateY(-4px)"; });
  clearTimeout(t._t); t._t = setTimeout(() => { t.style.opacity = "0"; }, 2400);
}
const go = h => { location.hash = h; };
const catTags = (ids, n) => ids.slice(0, n || ids.length).map(c => `<span class="tag"><i class="ph-light ${CAT_MAP[c].icon}"></i>${CAT_MAP[c].label}</span>`).join("");
const fmtPrice = n => n.toLocaleString("ru-RU").replace(/ /g, " ").replace(/,/g, " ") + " ₽";

function galleryTones(m) {
  const n = m.photoCount || 5, out = [m.tone];
  for (let i = 1; i < n; i++) out.push([hexShade(m.tone[0], (i % 2 ? 7 : -5) * i), hexShade(m.tone[1], i * 10 - 22)]);
  return out;
}
/* local photos from assets/photos/<n>.jpg (monogram shows if a file is missing) */
const photoUrl = n => `assets/photos/${n}.jpg`;
function galleryPhotos(m) {
  // one photo per profile for now; add 1b/1c files + extend this to expand the carousel
  return [photoUrl(m.photoNo)];
}
function photoTile(initial, tone, url) {
  return `<div class="phototile">${portrait(initial, tone)}<img class="real-photo" src="${url}" alt="" loading="lazy" onerror="this.remove()"></div>`;
}
function accordion(title, content, open) {
  return `<div class="acc${open ? " open" : ""}">
    <button class="acc-head" type="button"><span>${title}</span><i class="ph-bold ph-caret-up acc-caret"></i></button>
    <div class="acc-body"><div class="acc-inner">${content}</div></div>
  </div>`;
}
function reviewsHtml(m) {
  if (!m.reviews || !m.reviews.length) return `<p class="muted">Пока нет отзывов.</p>`;
  return `<div class="reviews">${m.reviews.map(r => `<div class="review">
    <div class="review-top"><b>${r.author}</b><span class="stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</span></div>
    <div class="review-date">${r.date}</div><p>${r.text}</p></div>`).join("")}
    <button class="btn btn-ghost btn-sm" id="add-review" style="margin-top:4px"><i class="ph-light ph-pencil-simple"></i> Оставить отзыв</button></div>`;
}
function trackHistory(id) { state.history = [id, ...state.history.filter(x => x !== id)].slice(0, 12); }

/* custom styled dropdown (replaces native <select>) */
function dropdown(key, current, options, opts) {
  opts = opts || {};
  const cur = options.find(o => o.value === current) || options[0];
  return `<div class="dd${opts.right ? " right" : ""}" data-dd="${key}">
    <button class="dd-toggle" type="button" aria-haspopup="listbox" aria-expanded="false">
      ${opts.icon ? `<i class="ph-light ${opts.icon}"></i>` : ""}
      <span class="dd-val">${cur.label}</span>
      <i class="ph-light ph-caret-down dd-caret"></i>
    </button>
    <div class="dd-menu" role="listbox">
      ${options.map(o => `<button class="dd-opt ${o.value === current ? "active" : ""}" data-val="${o.value}" role="option"><span>${o.label}</span><i class="ph-bold ph-check check"></i></button>`).join("")}
    </div>
  </div>`;
}
function closeDropdowns() {
  document.querySelectorAll(".dd.open").forEach(d => { d.classList.remove("open"); const t = d.querySelector(".dd-toggle"); if (t) t.setAttribute("aria-expanded", "false"); });
}

/* form combobox — styled, optionally searchable (city) or with a suffix (рост) */
const AGE_OPTS = Array.from({ length: 33 }, (_, i) => 18 + i);     // 18–50
const HEIGHT_OPTS = Array.from({ length: 46 }, (_, i) => 150 + i); // 150–195

function combo(key, value, options, opts) {
  opts = opts || {};
  const ph = opts.placeholder || "";
  const suf = opts.suffix ? " " + opts.suffix : "";
  const disp = (value || value === 0) && value !== "" ? value + suf : ph;
  return `<div class="combo${opts.search ? " search" : ""}" data-combo="${key}" data-suffix="${opts.suffix || ""}" data-ph="${ph}"${opts.custom ? ' data-custom="1"' : ""}>
    <button type="button" class="combo-toggle ${value ? "has" : ""}">
      ${opts.icon ? `<i class="ph-light ${opts.icon}"></i>` : ""}
      <span class="combo-val">${disp}</span>
      <i class="ph-light ph-caret-down combo-caret"></i>
    </button>
    <div class="combo-pop">
      ${opts.search ? `<div class="combo-search"><i class="ph-light ph-magnifying-glass"></i><input class="combo-input" placeholder="${opts.searchPh || "Поиск…"}"></div>` : ""}
      <div class="combo-list">
        ${options.map(o => `<button type="button" class="combo-opt ${String(o) === String(value) ? "active" : ""}" data-val="${o}"><span>${o}${suf}</span><i class="ph-bold ph-check check"></i></button>`).join("")}
        <div class="combo-empty" style="display:none">Ничего не найдено</div>
      </div>
    </div>
  </div>`;
}
function closeCombos() { document.querySelectorAll(".combo.open").forEach(c => c.classList.remove("open")); }

function bindCombos() {
  document.querySelectorAll(".combo").forEach(cm => {
    const key = cm.dataset.combo, suffix = cm.dataset.suffix;
    const toggle = cm.querySelector(".combo-toggle"), valEl = cm.querySelector(".combo-val");
    const search = cm.querySelector(".combo-input"), empty = cm.querySelector(".combo-empty");
    const setVal = v => { state.apply.data[key] = v; valEl.textContent = v ? v + (suffix ? " " + suffix : "") : cm.dataset.ph; toggle.classList.toggle("has", !!v); };
    toggle.onclick = e => {
      e.stopPropagation();
      const open = cm.classList.contains("open"); closeCombos(); closeDropdowns();
      if (!open) { cm.classList.add("open"); if (search) { search.value = ""; cm.querySelectorAll(".combo-opt").forEach(o => o.style.display = ""); if (empty) empty.style.display = "none"; setTimeout(() => search.focus(), 20); } }
    };
    if (search) {
      search.onclick = e => e.stopPropagation();
      search.oninput = () => {
        const q = search.value.trim().toLowerCase(); let shown = 0;
        cm.querySelectorAll(".combo-opt").forEach(o => { const m = o.dataset.val.toLowerCase().includes(q); o.style.display = m ? "" : "none"; if (m) shown++; });
        if (empty) empty.style.display = shown ? "none" : "block";
        if (cm.dataset.custom) setVal(search.value.trim()); // free text allowed for city
      };
    }
    cm.querySelectorAll(".combo-opt").forEach(opt => opt.onclick = e => {
      e.stopPropagation();
      cm.querySelectorAll(".combo-opt").forEach(o => o.classList.remove("active")); opt.classList.add("active");
      setVal(opt.dataset.val); closeCombos();
    });
  });
}

/* Russian phone mask: always renders as +7 (XXX) XXX-XX-XX */
function formatRuPhone(raw) {
  let d = (raw || "").replace(/\D/g, "");
  if (d[0] === "8" || d[0] === "7") d = d.slice(1);
  d = d.slice(0, 10);
  let r = "+7";
  if (d.length) r += " (" + d.slice(0, 3);
  if (d.length >= 3) r += ")";
  if (d.length > 3) r += " " + d.slice(3, 6);
  if (d.length > 6) r += "-" + d.slice(6, 8);
  if (d.length > 8) r += "-" + d.slice(8, 10);
  return r;
}

/* =========================================================
   CARD — the contact-first unit
   ========================================================= */
function card(m) {
  const fav = state.favorites.has(m.id);
  const revs = m.reviews ? m.reviews.length : 0;
  const rate = revs ? (m.reviews.reduce((s, r) => s + r.rating, 0) / revs).toFixed(1) : null;
  return `<article class="card" data-id="${m.id}">
    <div class="card-photo">
      ${photoTile(m.name[0], m.tone, photoUrl(m.photoNo))}
      <div class="overlay"></div>
      <div class="card-badges">
        <span class="badge badge-level">${LEVELS[m.level].label}</span>
        ${m.verified ? `<span class="badge badge-verified"><i class="ph-fill ph-seal-check"></i> Проверена</span>` : ""}
      </div>
      <span class="card-city"><i class="ph-fill ph-map-pin"></i>${m.city}</span>
      <button class="card-fav ${fav ? "on" : ""}" data-fav="${m.id}" aria-label="В избранное"><i class="ph-${fav ? "fill" : "light"} ph-heart"></i></button>
    </div>
    <div class="card-body">
      <div class="card-rate">${rate ? `<i class="ph-fill ph-star"></i>${rate}<span class="rev">· ${revs} отз.</span>` : `<span class="rev">Новая анкета</span>`}</div>
      <h3 class="card-name">${m.name}, ${m.age}</h3>
      <div class="card-price-row"><b>${fmtPrice(m.priceHour)}</b><span>/час</span></div>
      <button class="cbtn cbtn-gold btn-block card-cta"><i class="ph-light ph-address-book"></i><span class="cbtn-full">Посмотреть контакты</span><span class="cbtn-short">Контакты</span></button>
    </div>
  </article>`;
}

/* =========================================================
   BROWSE  (the landing — no hero)
   ========================================================= */
function filtered() {
  const f = state.filters;
  let list = MODELS.filter(m => {
    if (f.cat && !m.categories.includes(f.cat)) return false;
    if (f.city && m.city !== f.city) return false;
    if (f.q) { const q = f.q.toLowerCase(); if (!(m.name + " " + m.id + " " + m.city + " " + m.tags.join(" ")).toLowerCase().includes(q)) return false; }
    return true;
  });
  const order = { vip: 0, premium: 1, new: 2 };
  if (f.sort === "featured") list.sort((a, b) => (b.featured - a.featured) || (order[a.level] - order[b.level]));
  else if (f.sort === "price") list.sort((a, b) => a.priceHour - b.priceHour);
  else if (f.sort === "height") list.sort((a, b) => b.height - a.height);
  else if (f.sort === "age") list.sort((a, b) => a.age - b.age);
  else if (f.sort === "new") list.sort((a, b) => b.id.localeCompare(a.id));
  return list;
}

function viewBrowse() {
  const cities = [...new Set(MODELS.map(m => m.city))];
  const f = state.filters;
  return `<div class="view">
    <div class="filterbar">
      <div class="container">
        <div class="fb-row">
          <div class="fb-search"><i class="ph-light ph-magnifying-glass"></i><input id="f-q" placeholder="Поиск по имени или №…" value="${f.q}"></div>
          ${dropdown("sort", f.sort, [{ value: "featured", label: "Рекомендуемые" }, { value: "price", label: "Сначала дешевле" }, { value: "height", label: "Рост ↓" }, { value: "age", label: "Возраст ↑" }, { value: "new", label: "Новые" }], { icon: "ph-arrows-down-up", right: true })}
        </div>
        <div class="cat-row" id="f-cats">
          <button class="chip ${!f.cat ? "active" : ""}" data-cat="">Все</button>
          ${CATEGORIES.map(c => `<button class="chip ${f.cat === c.id ? "active" : ""}" data-cat="${c.id}"><i class="ph-light ${c.icon}"></i>${c.label}</button>`).join("")}
        </div>
      </div>
    </div>
    <div class="section container">
      <div class="page-head">
        <div>
          <h1>Анкеты моделей</h1>
          <div class="sub">Звонок или SMS — и консьерж подберёт. Контакты моделей не разглашаются.</div>
        </div>
        <span class="count-pill"><b id="c-count">0</b> анкет</span>
      </div>
      <div class="grid-models" id="grid"></div>
    </div>
  </div>`;
}

function renderGrid(animate) {
  const list = filtered(), grid = document.getElementById("grid"), count = document.getElementById("c-count");
  if (count) count.textContent = list.length;
  if (grid) {
    grid.classList.toggle("anim", !!animate); // staggered entrance only on filter/category change
    grid.innerHTML = list.length ? list.map(card).join("")
      : `<div class="empty"><i class="ph-light ph-magnifying-glass"></i><p style="margin-top:12px;font-size:17px">Ничего не найдено</p><p>Смягчите фильтры.</p></div>`;
    bindCards(); // re-attach open/favorite handlers to the freshly rendered cards
  }
}

function bindBrowse() {
  const f = state.filters;
  document.querySelectorAll("#f-cats .chip").forEach(b => b.onclick = () => {
    f.cat = b.dataset.cat;
    document.querySelectorAll("#f-cats .chip").forEach(x => x.classList.remove("active"));
    b.classList.add("active"); renderGrid(true);
  });
  document.querySelectorAll(".filterbar .dd").forEach(dd => {
    const toggle = dd.querySelector(".dd-toggle");
    toggle.onclick = e => { e.stopPropagation(); const open = dd.classList.contains("open"); closeDropdowns(); if (!open) { dd.classList.add("open"); toggle.setAttribute("aria-expanded", "true"); } };
    dd.querySelectorAll(".dd-opt").forEach(opt => opt.onclick = e => {
      e.stopPropagation();
      f[dd.dataset.dd] = opt.dataset.val;
      dd.querySelector(".dd-val").textContent = opt.querySelector("span").textContent;
      dd.querySelectorAll(".dd-opt").forEach(o => o.classList.remove("active"));
      opt.classList.add("active");
      closeDropdowns(); renderGrid(true);
    });
  });
  const q = document.getElementById("f-q"); if (q) q.oninput = () => { f.q = q.value; renderGrid(false); };
  renderGrid(true);
}

/* =========================================================
   MODEL DETAIL
   ========================================================= */
let _galPhotos = [], _galInitial = "", _galTone = ["#181009", "#c89a44"], _galIdx = 0;

function viewModel(id) {
  const m = MODELS.find(x => x.id === id);
  if (!m) { go("#/"); return "<div class='view'></div>"; }
  trackHistory(id);
  const photos = galleryPhotos(m);
  const multi = photos.length > 1;
  _galPhotos = photos; _galInitial = m.name[0]; _galTone = m.tone; _galIdx = 0;
  const similar = MODELS.filter(x => x.id !== m.id && x.categories.some(c => m.categories.includes(c))).slice(0, 4);
  const q = quickLinks(m), msg = msgLinks(m);
  const params = [
    ["Номер анкеты", "№" + m.num], ["Возраст", m.age + " лет"], ["Грудь", m.breast + " размер"], ["Вес", m.weight + " кг"],
    ["Рост", m.height + " см"], ["Телосложение", m.body], ["Канал связи", m.channels.join(", ")], ["Интимная стрижка", m.intimate],
    ["Цвет волос", m.hair], ["Внешность", m.appearance], ["Национальность", m.nationality], ["Город", m.city],
    ["Метро", m.metro], ["Район", m.district], ["Дата обновления", m.updated],
  ];
  return `<div class="view section container" style="padding-top:22px">
    <a class="btn btn-ghost btn-sm" href="#/" style="margin-bottom:18px"><i class="ph-light ph-arrow-left"></i> К анкетам</a>
    <div class="detail-grid">
      <div>
        <div class="gallery${multi ? "" : " single"}">
          <div class="gallery-main" id="gmain">${photoTile(m.name[0], m.tone, photos[0])}</div>
          ${multi ? `<button class="gal-arrow prev" id="gprev" aria-label="Назад"><i class="ph-bold ph-caret-left"></i></button>
          <button class="gal-arrow next" id="gnext" aria-label="Вперёд"><i class="ph-bold ph-caret-right"></i></button>
          <div class="gal-counter"><span id="gnum">1</span> / ${photos.length}</div>` : ""}
          <div class="gal-actions">
            <button class="gal-act" id="gfav" aria-label="В избранное"><i class="ph-${state.favorites.has(m.id) ? "fill" : "light"} ph-heart"></i></button>
            <button class="gal-act" id="gshare" aria-label="Поделиться"><i class="ph-light ph-share-network"></i></button>
            <button class="gal-act danger" id="greport" aria-label="Пожаловаться"><i class="ph-light ph-warning-octagon"></i></button>
          </div>
        </div>
        ${multi ? `<div class="gallery-thumbs" id="gthumbs">${photos.map((url, i) => `<div class="thumb ${i === 0 ? "active" : ""}" data-i="${i}">${photoTile(m.name[0], m.tone, url)}</div>`).join("")}</div>` : ""}
      </div>
      <div>
        <div class="detail-head">
          <span class="badge badge-level" style="margin-bottom:10px;display:inline-block">${LEVELS[m.level].label}${m.verified ? " · проверена" : ""}</span>
          <h1>${m.name}, ${m.age}</h1>
          <div class="sub"><span class="id">№${m.num}</span><span><i class="ph-light ph-map-pin"></i> ${m.city}, м. ${m.metro}</span></div>
        </div>
        <div class="price-card">
          <div class="price-row"><span>1 час</span><b>${fmtPrice(m.priceHour)}</b></div>
          <div class="price-row"><span>2 часа</span><b>${fmtPrice(m.price2h)}</b></div>
          <div class="price-row"><span>Ночь</span><b>${fmtPrice(m.priceNight)}</b></div>
        </div>
        <div class="contact-card">
          <p class="note"><i class="ph-light ph-lock-key"></i> Запрос идёт агентству. Контакты модели не публикуются напрямую.</p>
          <button class="btn btn-gold btn-block" id="reveal-contacts"><i class="ph-light ph-address-book"></i> Посмотреть контакты</button>
          <div class="contacts-box" id="contacts-box" hidden>
            <div class="big-actions">
              <a class="cbtn cbtn-gold" href="${q.call}">${SVG.phone} Позвонить</a>
              <a class="cbtn" href="${q.sms}">${SVG.sms} SMS</a>
              ${q.whatsapp ? `<a class="cbtn wa" href="${q.whatsapp}" target="_blank" rel="noopener">${SVG.whatsapp} WhatsApp</a>` : ""}
            </div>
            <div class="more-channels">
              ${msg.telegram ? `<a class="mc tg" href="${msg.telegram}" target="_blank" rel="noopener">${SVG.telegram} Telegram</a>` : ""}
              ${msg.viber ? `<a class="mc vb" href="${msg.viber}">${SVG.viber} Viber</a>` : ""}
              ${msg.email ? `<a class="mc em" href="${msg.email}">${SVG.email} E-mail</a>` : ""}
            </div>
          </div>
        </div>
        <div class="avail-pill" style="margin-top:14px"><span class="dot"></span> ${m.availability}</div>
      </div>
    </div>

    <div class="acc-wrap">
      ${accordion("Параметры", `<div class="params-grid big">${params.map(p => `<div class="param"><span class="k">${p[0]}</span><span class="v">${p[1]}</span></div>`).join("")}</div>`, true)}
      ${accordion("Описание", `<div class="desc">${m.about}<br><br>Направления: ${m.categories.map(c => CAT_MAP[c].label).join(", ")}.</div>`, true)}
      ${accordion("Отзывы", reviewsHtml(m), true)}
    </div>

    ${similar.length ? `<div class="section" style="padding-bottom:0"><div class="page-head"><h1 style="font-size:22px">Похожие анкеты</h1></div><div class="grid-models">${similar.map(card).join("")}</div></div>` : ""}
  </div>`;
}

function bindModel() {
  const main = document.getElementById("gmain"), thumbs = document.getElementById("gthumbs"), numEl = document.getElementById("gnum");
  if (!main) return;
  const total = _galPhotos.length;
  const show = i => {
    _galIdx = (i + total) % total;
    main.innerHTML = photoTile(_galInitial, _galTone, _galPhotos[_galIdx]);
    if (numEl) numEl.textContent = _galIdx + 1;
    if (thumbs) { thumbs.querySelectorAll(".thumb").forEach((t, k) => t.classList.toggle("active", k === _galIdx)); const a = thumbs.querySelector(".thumb.active"); if (a) a.scrollIntoView({ inline: "center", block: "nearest" }); }
  };
  const prev = document.getElementById("gprev"); if (prev) prev.onclick = () => show(_galIdx - 1);
  const next = document.getElementById("gnext"); if (next) next.onclick = () => show(_galIdx + 1);
  if (thumbs) thumbs.querySelectorAll(".thumb").forEach(t => t.onclick = () => show(+t.dataset.i));

  document.querySelectorAll(".acc-head").forEach(h => h.onclick = () => h.closest(".acc").classList.toggle("open"));

  const rc = document.getElementById("reveal-contacts");
  if (rc) rc.onclick = () => { const box = document.getElementById("contacts-box"); if (box) box.hidden = false; rc.style.display = "none"; };

  const id = location.hash.split("/")[2];
  const gf = document.getElementById("gfav"); if (gf) gf.onclick = () => { const on = state.favorites.has(id); on ? state.favorites.delete(id) : state.favorites.add(id); gf.querySelector("i").className = `ph-${!on ? "fill" : "light"} ph-heart`; toast(!on ? "В избранном" : "Убрано из избранного"); };
  const gs = document.getElementById("gshare"); if (gs) gs.onclick = () => { try { navigator.clipboard.writeText(location.href); } catch (e) {} toast("Ссылка скопирована"); };
  const gr = document.getElementById("greport"); if (gr) gr.onclick = () => toast("Жалоба отправлена на модерацию");
  const ar = document.getElementById("add-review"); if (ar) ar.onclick = () => toast("Спасибо! Отзыв отправлен на модерацию");
}

/* =========================================================
   APPLY — slim 3-step funnel
   ========================================================= */
const APPLY_STEPS = ["Анкета", "Направления", "Согласия"];

function viewApply() {
  if (state.apply.result) return applyResult();
  const s = state.apply.step, d = state.apply.data;
  const stepper = `<div class="stepper">${APPLY_STEPS.map((t, i) => `<div class="step-dot ${i < s ? "done" : ""} ${i === s ? "active" : ""}"><div class="bar"><i></i></div><div class="lbl">${i + 1}. ${t}</div></div>`).join("")}</div>`;
  let body = "";
  if (s === 0) body = `
    <h2>Расскажите о себе</h2><p class="step-sub">Базовые данные и параметры. Все анкеты проходят модерацию.</p>
    <div class="field-grid">
      <div class="input-wrap"><label>Имя / псевдоним <span class="req">*</span></label><input class="input" id="a-name" value="${d.name || ""}" placeholder="Алиса"></div>
      <div class="input-wrap"><label>Возраст <span class="req">*</span></label>${combo("age", d.age, AGE_OPTS, { icon: "ph-cake", placeholder: "Выберите" })}</div>
      <div class="input-wrap"><label>Город <span class="req">*</span></label>${combo("city", d.city, CITIES, { icon: "ph-map-pin", placeholder: "Выберите город", search: true, custom: true, searchPh: "Начните вводить…" })}</div>
      <div class="input-wrap"><label>Рост <span class="req">*</span></label>${combo("height", d.height, HEIGHT_OPTS, { icon: "ph-ruler", placeholder: "Выберите", suffix: "см" })}</div>
      <div class="input-wrap"><label>Параметры (Г/Т/Б)</label><input class="input" id="a-meas" value="${d.meas || ""}" placeholder="88/60/90"></div>
      <div class="input-wrap"><label>Телефон для связи <span class="req">*</span></label><input class="input" id="a-phone" type="tel" inputmode="tel" value="${d.phone || ""}" placeholder="+7 (___) ___-__-__"></div>
    </div>`;
  else if (s === 1) body = `
    <h2>Направления и фото</h2><p class="step-sub">Выберите форматы и добавьте два снимка.</p>
    <div class="pick-grid">${CATEGORIES.map(c => `<div class="pick ${state.apply.cats.has(c.id) ? "on" : ""}" data-pick="${c.id}"><i class="ph-light ${c.icon}"></i><span>${c.label}</span><i class="ph-fill ph-check-circle check"></i></div>`).join("")}</div>
    <div class="upload-grid">
      <div class="upload" id="up-face"><i class="ph-light ph-${state.apply.photos.face ? "check-circle" : "user-focus"}"></i><p>${state.apply.photos.face ? "Портрет добавлен" : "Портрет анфас"}</p><small>демо — нажмите</small></div>
      <div class="upload" id="up-full"><i class="ph-light ph-${state.apply.photos.full ? "check-circle" : "person"}"></i><p>${state.apply.photos.full ? "Снимок добавлен" : "В полный рост"}</p><small>демо — нажмите</small></div>
    </div>`;
  else body = `
    <h2>Согласия</h2><p class="step-sub">Последний шаг перед отправкой на модерацию.</p>
    <label class="consent"><input type="checkbox" id="c-age" ${d.cAge ? "checked" : ""}><span>Мне исполнилось 18 лет, данные достоверны.</span></label>
    <label class="consent"><input type="checkbox" id="c-data" ${d.cData ? "checked" : ""}><span>Согласен(на) на обработку персональных данных.</span></label>
    <label class="consent"><input type="checkbox" id="c-photo" ${d.cPhoto ? "checked" : ""}><span>Подтверждаю права на фото и согласие на публикацию в витрине.</span></label>`;
  return `<div class="view section container">
    <div class="form-shell">
      <div class="page-head" style="justify-content:center;text-align:center;display:block;margin-bottom:24px"><span class="eyebrow">Стать моделью</span><h1 style="font-size:26px;margin-top:6px">Подача анкеты</h1></div>
      ${stepper}
      <div class="form-card">
        ${body}
        <div class="form-actions">
          <button class="btn btn-ghost" id="a-prev" ${s === 0 ? "style='visibility:hidden'" : ""}><i class="ph-light ph-arrow-left"></i> Назад</button>
          <button class="btn btn-gold" id="a-next">${s === APPLY_STEPS.length - 1 ? "Отправить" : "Далее"} <i class="ph-light ph-arrow-right"></i></button>
        </div>
      </div>
    </div>
  </div>`;
}
function saveApplyStep() {
  const s = state.apply.step, d = state.apply.data, g = id => { const e = document.getElementById(id); return e ? e.value.trim() : undefined; };
  if (s === 0) { d.name = g("a-name"); d.meas = g("a-meas"); d.phone = g("a-phone"); } // age/city/height come from comboboxes
  else if (s === 2) { d.cAge = document.getElementById("c-age").checked; d.cData = document.getElementById("c-data").checked; d.cPhoto = document.getElementById("c-photo").checked; }
}
function bindApply() {
  if (state.apply.result) {
    const r = document.getElementById("r-restart"); if (r) r.onclick = () => { state.apply = { step: 0, data: {}, photos: { face: false, full: false }, cats: new Set(), result: null }; render(); };
    const c = document.getElementById("r-browse"); if (c) c.onclick = () => go("#/");
    const a = document.getElementById("r-admin"); if (a) a.onclick = () => { state.apply = { step: 0, data: {}, photos: { face: false, full: false }, cats: new Set(), result: null }; go("#/admin"); };
    return;
  }
  bindCombos();
  const phone = document.getElementById("a-phone");
  if (phone) {
    phone.onfocus = () => { if (!phone.value) phone.value = "+7 "; };
    phone.oninput = () => { phone.value = formatRuPhone(phone.value); };
    phone.onblur = () => { if (phone.value === "+7 " || phone.value === "+7") phone.value = ""; };
  }
  document.querySelectorAll("[data-pick]").forEach(p => p.onclick = () => { const id = p.dataset.pick; state.apply.cats.has(id) ? state.apply.cats.delete(id) : state.apply.cats.add(id); p.classList.toggle("on"); });
  const uf = document.getElementById("up-face"); if (uf) uf.onclick = () => { state.apply.photos.face = true; render(); toast("Фото добавлено (демо)"); };
  const ul = document.getElementById("up-full"); if (ul) ul.onclick = () => { state.apply.photos.full = true; render(); toast("Фото добавлено (демо)"); };
  const prev = document.getElementById("a-prev"); if (prev) prev.onclick = () => { saveApplyStep(); state.apply.step--; render(); };
  const next = document.getElementById("a-next"); if (next) next.onclick = () => {
    saveApplyStep(); const s = state.apply.step, d = state.apply.data;
    if (s === 0) {
      if (!d.name || !d.age || !d.city || !d.height) return toast("Заполните обязательные поля.");
      if (((d.phone || "").replace(/\D/g, "")).length < 11) return toast("Введите номер телефона.");
      if (+d.age < 18) { state.apply.result = { hard: true }; return render(); }
    }
    if (s === 1 && state.apply.cats.size === 0) return toast("Выберите хотя бы одно направление.");
    if (s === APPLY_STEPS.length - 1) return submitApply();
    state.apply.step++; render();
  };
}
function submitApply() {
  const d = state.apply.data, issues = [];
  if (+d.age < 18) { state.apply.result = { hard: true }; return render(); }
  if (!state.apply.photos.face) issues.push("добавьте портрет анфас");
  if (!state.apply.photos.full) issues.push("добавьте снимок в полный рост");
  if (!d.cAge || !d.cData || !d.cPhoto) issues.push("подтвердите все согласия");
  if (issues.length) { state.apply.result = { issues }; return render(); }
  // passed auto-precheck → push into the live moderation queue + user's cabinet
  const application = createApplication(d);
  APPLICATIONS.unshift(application);
  state.myApps.unshift(application);
  state.apply.result = { ok: true, app: application };
  render();
}
function createApplication(d) {
  const nums = APPLICATIONS.map(a => parseInt(a.id.split("-")[1], 10)).filter(n => !isNaN(n));
  const id = "A-" + ((nums.length ? Math.max(...nums) : 1042) + 1);
  const cats = [...state.apply.cats];
  const h = +d.height;
  let score = 70 + Math.min(cats.length * 3, 12) + (d.meas ? 6 : 0) + (h >= 174 ? 8 : h >= 168 ? 4 : 0) + 8;
  score = Math.max(60, Math.min(99, score));
  const flag = h < 165 ? "border" : "auto";
  const tones = [["#1a1208", "#cca74e"], ["#160f0a", "#bf9540"], ["#171009", "#c99c46"], ["#1b1209", "#d0a64c"], ["#15110b", "#b98f3e"]];
  return {
    id, name: d.name, age: +d.age, city: d.city, height: h, score, flag,
    photos: flag === "border" ? "Рост ниже порога" : "OK",
    cats: cats.length ? cats : ["escort"], tone: tones[APPLICATIONS.length % tones.length], fresh: true,
  };
}
function applyResult() {
  const r = state.apply.result;
  if (r.hard) return `<div class="view section container"><div class="form-shell"><div class="form-card result">
    <div class="seal" style="background:linear-gradient(135deg,#7a2424,#d99)"><i class="ph-light ph-prohibit"></i></div>
    <h2>Регистрация недоступна</h2><p class="muted" style="max-width:28em;margin:10px auto 0">Анкеты принимаются только от лиц старше 18 лет.</p>
    <div class="form-actions" style="justify-content:center"><button class="btn btn-ghost" id="r-restart">Начать заново</button></div></div></div></div>`;
  if (!r.ok) return `<div class="view section container"><div class="form-shell"><div class="form-card result">
    <div class="seal" style="background:var(--gold-grad)"><i class="ph-light ph-pencil-simple"></i></div>
    <h2>Нужны правки</h2><p class="muted" style="max-width:30em;margin:10px auto 0">Автопроверка нашла моменты — поправьте и отправьте снова:</p>
    <ul style="list-style:none;max-width:26em;margin:18px auto 0;text-align:left">${r.issues.map(i => `<li style="display:flex;gap:9px;padding:7px 0;color:var(--text-soft)"><i class="ph-light ph-warning-circle" style="color:var(--gold-soft)"></i> ${i[0].toUpperCase() + i.slice(1)}</li>`).join("")}</ul>
    <div class="form-actions" style="justify-content:center"><button class="btn btn-gold" id="r-restart"><i class="ph-light ph-arrow-left"></i> К анкете</button></div></div></div></div>`;
  const flow = [["ph-tray", "Новая", "ok"], ["ph-shield-check", "Автопроверка", "ok"], ["ph-user-focus", "Модерация", "cur"], ["ph-confetti", "Публикация", ""]];
  const app = r.app;
  return `<div class="view section container"><div class="form-shell"><div class="form-card result">
    <div class="seal"><i class="ph-light ph-check"></i></div>
    <h2>Анкета принята</h2>
    <p class="muted" style="max-width:32em;margin:10px auto 0">Вы прошли автопредпроверку. Анкете присвоен номер <b style="color:var(--gold-bright)">${app ? app.id : ""}</b> — она уже в очереди модерации. Обычно проверка занимает 1–2 дня.</p>
    <div class="status-flow">${flow.map((n, i) => `${i ? `<div class="link ${flow[i - 1][2] === "ok" ? "ok" : ""}"></div>` : ""}<div class="node ${n[2]}"><div class="ring"><i class="ph-light ${n[0]}"></i></div><small>${n[1]}</small></div>`).join("")}</div>
    <div class="form-actions" style="justify-content:center;gap:10px;flex-wrap:wrap"><button class="btn btn-ghost" id="r-restart">Подать ещё</button><button class="btn btn-gold" id="r-admin"><i class="ph-light ph-arrow-right"></i> Посмотреть в модерации</button></div></div></div></div>`;
}

/* =========================================================
   CONTACTS
   ========================================================= */
function viewContacts() {
  const q = quickLinks(null), msg = msgLinks(null);
  return `<div class="view section container"><div class="form-shell">
    <div class="page-head" style="display:block;text-align:center;margin-bottom:22px"><span class="eyebrow">Контакты</span><h1 style="font-size:26px;margin-top:6px">Консьерж-служба</h1><div class="sub" style="margin-top:6px">Звоните или пишите — ответим за 15 минут (10:00–24:00).</div></div>
    <div class="contact-card">
      <div class="big-actions">
        <a class="cbtn cbtn-gold" href="${q.call}">${SVG.phone} ${AGENCY.contacts.phone.display}</a>
        <a class="cbtn" href="${q.sms}">${SVG.sms} SMS</a>
      </div>
      <div class="msg-grid" style="margin-top:14px">
        ${q.whatsapp ? `<a class="msg-btn wa" href="${q.whatsapp}" target="_blank" rel="noopener">${SVG.whatsapp}<span>WhatsApp<small>Быстрый ответ</small></span></a>` : ""}
        ${msg.telegram ? `<a class="msg-btn tg" href="${msg.telegram}" target="_blank" rel="noopener">${SVG.telegram}<span>Telegram<small>@${AGENCY.contacts.telegram.username}</small></span></a>` : ""}
        ${msg.viber ? `<a class="msg-btn vb" href="${msg.viber}">${SVG.viber}<span>Viber<small>Звонок и чат</small></span></a>` : ""}
        ${msg.email ? `<a class="msg-btn em" href="${msg.email}">${SVG.email}<span>E-mail<small>${AGENCY.contacts.email.address}</small></span></a>` : ""}
      </div>
    </div>
    <p class="hint" style="text-align:center;margin-top:16px"><i class="ph-light ph-lock-key"></i> Конфиденциальность гарантирована. Контакты моделей не разглашаются.</p>
  </div></div>`;
}

/* =========================================================
   ADMIN (moderation demo)
   ========================================================= */
function viewAdmin() {
  const stats = [
    ["ph-tray", APPLICATIONS.length, "Новые анкеты"],
    ["ph-user-focus", APPLICATIONS.filter(a => a.flag === "auto").length, "Готовы к модерации"],
    ["ph-flag-banner", APPLICATIONS.filter(a => a.flag === "border").length, "Пограничные"],
    ["ph-users-three", MODELS.length, "Опубликовано"],
  ];
  return `<div class="view section container">
    <div class="page-head" style="display:block"><span class="eyebrow">Демо · служебная панель</span><h1 style="margin-top:6px">Модерация анкет</h1><div class="sub">Жёсткие критерии отсекают автоматически, скоринг приоритизирует. Решение — за модератором.</div></div>
    <div class="admin-grid">${stats.map(s => `<div class="stat-card"><div class="ico"><i class="ph-light ${s[0]}"></i></div><div class="n">${s[1]}</div><div class="t">${s[2]}</div></div>`).join("")}</div>
    <div class="queue" id="queue">
      ${APPLICATIONS.map(a => `<div class="q-row${a.fresh ? " fresh" : ""}" data-app="${a.id}">
        <div class="qp">${portrait(a.name[0], a.tone)}</div>
        <div><div class="q-name">${a.name}${a.fresh ? `<span class="fresh-tag">новая</span>` : ""}<small>${a.id} · ${a.age} лет · ${a.city} · ${a.height} см</small></div><div class="card-tags" style="margin-top:7px">${catTags(a.cats, 3)}</div></div>
        <div class="q-info">${a.flag === "auto" ? `<span class="flag auto"><i class="ph-fill ph-check"></i> авто-проверка</span>` : `<span class="flag border"><i class="ph-fill ph-warning"></i> ${a.photos}</span>`}</div>
        <div class="score"><div class="bar"><i style="width:${a.score}%"></i></div><small>скоринг ${a.score}/100</small></div>
        <div class="q-actions"><button class="icon-btn ok" data-act="ok" title="Одобрить"><i class="ph-light ph-check"></i></button><button class="icon-btn edit" data-act="edit" title="Правки"><i class="ph-light ph-pencil-simple"></i></button><button class="icon-btn no" data-act="no" title="Отклонить"><i class="ph-light ph-x"></i></button></div>
      </div>`).join("")}
    </div>
  </div>`;
}
function bindAdmin() {
  document.querySelectorAll("#queue .q-row").forEach(row => row.querySelectorAll("[data-act]").forEach(btn => btn.onclick = () => {
    const map = { ok: "Анкета одобрена и отправлена в публикацию", edit: "Запрошены правки — модель получит уведомление", no: "Анкета отклонена" };
    toast(map[btn.dataset.act]);
    const idx = APPLICATIONS.findIndex(a => a.id === row.dataset.app);
    if (idx > -1) APPLICATIONS.splice(idx, 1); // persist the decision
    row.style.transition = "opacity .4s, transform .4s";
    setTimeout(() => { row.style.opacity = "0"; row.style.transform = "translateX(16px)"; setTimeout(() => { row.remove(); const st = document.querySelector(".admin-grid .stat-card .n"); if (st) st.textContent = APPLICATIONS.length; }, 380); }, 200);
  }));
}

/* =========================================================
   PERSONAL CABINET (личный кабинет)
   ========================================================= */
const ACCOUNT_TABS = [
  ["profile", "Профиль", "ph-user"], ["favs", "Избранное", "ph-heart"],
  ["history", "История", "ph-clock-counter-clockwise"], ["mine", "Моя анкета", "ph-identification-card"],
  ["settings", "Настройки", "ph-gear"],
];
function viewAccount() {
  const tab = state.accountTab || "profile";
  const content = tab === "favs" ? accFavs() : tab === "history" ? accHistory() : tab === "mine" ? accMine() : tab === "settings" ? accSettings() : accProfile();
  return `<div class="view section container">
    <div class="page-head"><div><h1>Личный кабинет</h1><div class="sub">${USER.name} · ${USER.email}</div></div></div>
    <div class="account">
      <aside class="acc-nav">
        ${ACCOUNT_TABS.map(t => `<button class="acc-tab ${tab === t[0] ? "active" : ""}" data-tab="${t[0]}"><i class="ph-light ${t[2]}"></i> ${t[1]}</button>`).join("")}
        <button class="acc-tab logout" data-logout="1"><i class="ph-light ph-sign-out"></i> Выйти</button>
      </aside>
      <div class="acc-content">${content}</div>
    </div>
  </div>`;
}
function accProfile() {
  return `<div class="profile-head">
    <div class="profile-ava">${USER.name[0]}</div>
    <div><div class="profile-name">${USER.name}</div><div class="muted" style="font-size:13.5px">${USER.email} · с ${USER.since}</div>
    <span class="badge badge-verified" style="margin-top:8px;display:inline-flex">${USER.status}</span></div>
  </div>
  <div class="stat-row">
    <div class="mini-stat"><div class="n">${fmtPrice(USER.balance)}</div><div class="t">Баланс</div></div>
    <div class="mini-stat"><div class="n">${state.favorites.size}</div><div class="t">В избранном</div></div>
    <div class="mini-stat"><div class="n">${state.history.length}</div><div class="t">Просмотрено</div></div>
    <div class="mini-stat"><div class="n">${state.myApps.length}</div><div class="t">Мои анкеты</div></div>
  </div>
  <div class="panel">
    <h4>Быстрые действия</h4>
    <div class="quick-actions">
      <button class="qa" data-tab="favs"><i class="ph-light ph-heart"></i> Избранное</button>
      <button class="qa" data-go="#/apply"><i class="ph-light ph-plus-circle"></i> Создать анкету</button>
      <button class="qa" data-go="#/"><i class="ph-light ph-magnifying-glass"></i> К витрине</button>
      <button class="qa" data-tab="settings"><i class="ph-light ph-gear"></i> Настройки</button>
    </div>
  </div>`;
}
function accFavs() {
  const list = MODELS.filter(m => state.favorites.has(m.id));
  if (!list.length) return `<div class="panel"><div class="empty"><i class="ph-light ph-heart"></i><p style="margin-top:10px;font-size:16px">В избранном пока пусто</p><p class="muted">Добавляйте анкеты кнопкой ♥ на карточке.</p><a class="btn btn-gold btn-sm" href="#/" style="margin-top:14px">К витрине</a></div></div>`;
  return `<div class="panel"><h4>Избранные анкеты · ${list.length}</h4><div class="grid-models">${list.map(card).join("")}</div></div>`;
}
function accHistory() {
  const list = state.history.map(id => MODELS.find(m => m.id === id)).filter(Boolean);
  if (!list.length) return `<div class="panel"><div class="empty"><i class="ph-light ph-clock-counter-clockwise"></i><p style="margin-top:10px;font-size:16px">История пуста</p><p class="muted">Открытые анкеты появятся здесь.</p></div></div>`;
  return `<div class="panel"><h4>Недавно просмотрено</h4><div class="hist-list">${list.map(m => `<a class="hist-row" href="#/model/${m.id}"><div class="hist-ava">${photoTile(m.name[0], m.tone, photoUrl(m.photoNo))}</div><div class="hist-info"><b>${m.name}, ${m.age}</b><span>${m.city} · №${m.num} · ${fmtPrice(m.priceHour)}/час</span></div><i class="ph-light ph-caret-right"></i></a>`).join("")}</div></div>`;
}
function accMine() {
  const mine = state.myApps;
  return `<div class="panel">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><h4 style="margin:0">Мои анкеты</h4>
      <button class="btn btn-gold btn-sm" data-go="#/apply"><i class="ph-light ph-plus-circle"></i> Создать анкету</button></div>
    ${mine.length ? `<div class="hist-list" style="margin-top:16px">${mine.map(a => `<div class="hist-row" style="cursor:default"><div class="hist-ava">${portrait(a.name[0], a.tone)}</div><div class="hist-info"><b>${a.name}, ${a.age}</b><span>${a.id} · ${a.city} · ${a.height} см</span></div><span class="flag border"><i class="ph-fill ph-clock"></i> на модерации</span></div>`).join("")}</div>`
      : `<div class="empty" style="padding:40px 0"><i class="ph-light ph-identification-card"></i><p style="margin-top:10px;font-size:16px">У вас ещё нет анкет</p><p class="muted">Создайте анкету — после модерации она появится в витрине.</p></div>`}
  </div>`;
}
function accSettings() {
  const sw = (id, label, on) => `<label class="set-row"><span>${label}</span><span class="switch ${on ? "on" : ""}" data-sw="${id}"><i></i></span></label>`;
  return `<div class="panel"><h4>Уведомления</h4>
    ${sw("n1", "Новые анкеты по моим фильтрам", true)}
    ${sw("n2", "Ответы агентства", true)}
    ${sw("n3", "Акции и предложения", false)}
  </div>
  <div class="panel"><h4>Приватность</h4>
    ${sw("p1", "Скрывать историю просмотров", false)}
    ${sw("p2", "Безопасный режим (размытие фото)", false)}
  </div>
  <div class="panel"><h4>Аккаунт</h4>
    <div class="quick-actions">
      <button class="qa"><i class="ph-light ph-key"></i> Сменить пароль</button>
      <button class="qa" data-logout="1"><i class="ph-light ph-sign-out"></i> Выйти</button>
    </div>
  </div>`;
}
function bindAccount() {
  document.querySelectorAll(".acc-tab[data-tab], .qa[data-tab]").forEach(b => b.onclick = () => { state.accountTab = b.dataset.tab; render(); });
  document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
  document.querySelectorAll("[data-logout]").forEach(b => b.onclick = () => toast("Демо: выход из аккаунта"));
  document.querySelectorAll(".switch[data-sw]").forEach(s => s.onclick = () => s.classList.toggle("on"));
}

/* =========================================================
   ROUTER + shell
   ========================================================= */
function render() {
  const hash = location.hash || "#/";
  let html;
  if (hash.startsWith("#/model/")) html = viewModel(hash.split("/")[2]);
  else if (hash.startsWith("#/apply")) html = viewApply();
  else if (hash.startsWith("#/contacts")) html = viewContacts();
  else if (hash.startsWith("#/admin")) html = viewAdmin();
  else if (hash.startsWith("#/account")) html = viewAccount();
  else html = viewBrowse();
  app.innerHTML = html;
  window.scrollTo(0, 0);
  if (hash === "#/" || hash === "" || hash.startsWith("#/catalog")) bindBrowse();
  if (hash.startsWith("#/model/")) bindModel();
  if (hash.startsWith("#/apply")) bindApply();
  if (hash.startsWith("#/admin")) bindAdmin();
  if (hash.startsWith("#/account")) bindAccount();
  bindCards();
  setActiveNav(hash);
}
function bindCards() {
  document.querySelectorAll(".card[data-id]").forEach(c => c.onclick = e => {
    if (e.target.closest("a") || e.target.closest("[data-fav]")) return;
    go("#/model/" + c.dataset.id);
  });
  document.querySelectorAll("[data-fav]").forEach(b => b.onclick = e => {
    e.stopPropagation(); const id = b.dataset.fav, on = state.favorites.has(id);
    on ? state.favorites.delete(id) : state.favorites.add(id);
    b.classList.toggle("on", !on); b.querySelector("i").className = `ph-${!on ? "fill" : "light"} ph-heart`;
    toast(!on ? "В избранном" : "Убрано из избранного");
  });
}
function setActiveNav(hash) {
  document.querySelectorAll(".nav a, .drawer a").forEach(a => {
    const h = a.getAttribute("href");
    a.classList.toggle("active", h === "#/" ? (hash === "#/" || hash === "") : hash.startsWith(h));
  });
}
function buildShell() {
  document.getElementById("brand-mark").innerHTML = MARK;
  document.getElementById("drawer-mark").innerHTML = MARK;
  const fm = document.getElementById("footer-mark"); if (fm) fm.innerHTML = MARK;

  // header call button
  const q = quickLinks(null);
  const cta = document.getElementById("cta-call"); if (cta) cta.href = q.call;

  // header city selector (Yandex-style)
  const cityWrap = document.getElementById("city-pick");
  if (cityWrap) {
    const opts = [{ value: "", label: "Все города" }].concat(CITIES.map(c => ({ value: c, label: c })));
    cityWrap.innerHTML = dropdown("citytop", state.filters.city, opts, { icon: "ph-map-pin" });
    const dd = cityWrap.querySelector(".dd");
    dd.querySelector(".dd-toggle").onclick = e => { e.stopPropagation(); const open = dd.classList.contains("open"); closeDropdowns(); if (!open) dd.classList.add("open"); };
    dd.querySelectorAll(".dd-opt").forEach(o => o.onclick = e => {
      e.stopPropagation();
      state.filters.city = o.dataset.val;
      dd.querySelector(".dd-val").textContent = o.querySelector("span").textContent;
      dd.querySelectorAll(".dd-opt").forEach(x => x.classList.remove("active")); o.classList.add("active");
      closeDropdowns();
      const h = location.hash;
      if (h === "#/" || h === "" || h.startsWith("#/catalog")) renderGrid(true); else go("#/");
    });
  }

  // floating widget: call / sms / whatsapp / telegram
  const msg = msgLinks(null);
  const items = [
    ["Позвонить", q.call, SVG.phone, "var(--gold)"],
    ["SMS", q.sms, SVG.sms, "var(--gold)"],
    q.whatsapp ? ["WhatsApp", q.whatsapp, SVG.whatsapp, "#25d366"] : null,
    msg.telegram ? ["Telegram", msg.telegram, SVG.telegram, "#2aabee"] : null,
  ].filter(Boolean);
  document.getElementById("fab-menu").innerHTML = items.map(it =>
    `<a class="fab-item" href="${it[1]}" target="_blank" rel="noopener" style="--brand:${it[3]}">${it[0]} ${it[2]}</a>`).join("");

  const fab = document.getElementById("fab-wrap");
  document.getElementById("fab-main").onclick = () => fab.classList.toggle("open");
  document.addEventListener("click", e => { if (!e.target.closest("#fab-wrap")) fab.classList.remove("open"); });

  // close custom dropdowns / comboboxes on outside click / Escape
  document.addEventListener("click", e => { if (!e.target.closest(".dd")) closeDropdowns(); if (!e.target.closest(".combo")) closeCombos(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeDropdowns(); closeCombos(); } });

  const drawer = document.getElementById("drawer");
  document.getElementById("burger").onclick = () => drawer.classList.add("open");
  document.getElementById("drawer-close").onclick = () => drawer.classList.remove("open");
  drawer.querySelectorAll("a").forEach(a => a.onclick = () => drawer.classList.remove("open"));
}
window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", () => { buildShell(); render(); });
