/* Fashion Function demo shop. All stores, tailors and products are fictional. */
(function () {
  const STORES = {
    "Second Act Vintage": { type: "Vintage", where: "Kentron, Yerevan" },
    "Kentron Closet": { type: "Second-hand", where: "Kentron, Yerevan" },
    "Linea": { type: "Mall chain", where: "Yerevan Mall area" },
    "Urban Thread": { type: "Mall chain", where: "Arabkir, Yerevan" },
    "Studio Tsiran": { type: "Designer", where: "Cascade, Yerevan" },
    "Silver Lane": { type: "Jeweler", where: "Gyumri" },
  };
  const TAILORS = [
    { name: "Atelier Kentron", where: "Kentron, Yerevan", from: 25000, note: "Coats, suits and tailored trousers" },
    { name: "Needle & Thread Studio", where: "Arabkir, Yerevan", from: 15000, note: "Dresses, skirts and everyday pieces" },
    { name: "Gyumri Tailor House", where: "Gyumri", from: 12000, note: "Traditional and embroidered pieces" },
  ];

  /* Fit spec per item:
     run: "chest"|"waist" + from/to + ease  -> size range, we pick the user's size
     chest|waist + label                     -> one-off measured piece
     mto: true                               -> made to the user's measurements
     (nothing)                               -> one-size accessory */
  const R = (run, from, to, ease) => ({ run, from, to, ease });
  const ITEMS = [
    // Outerwear
    { id: 1, name: "1980s wool coat", store: "Second Act Vintage", cat: "Outerwear", shape: "coat", color: "#b98b5e", colorName: "camel brown", price: 38000, cond: "A", deal: 10, label: "IT 50", chest: 104 },
    { id: 2, name: "Hooded raincoat", store: "Linea", cat: "Outerwear", shape: "coat", color: "#c9b26b", colorName: "yellow mustard", price: 34900, cond: "New", deal: 0, ...R("chest", "XXS", "5XL", 14) },
    { id: 3, name: "90s denim jacket", store: "Kentron Closet", cat: "Outerwear", shape: "jacket", color: "#5b7896", colorName: "blue denim", price: 18000, cond: "B", deal: 10, label: "L", chest: 112 },
    { id: 4, name: "Cropped blazer", store: "Studio Tsiran", cat: "Outerwear", shape: "jacket", color: "#e7b9ab", colorName: "pink blush", price: 45000, cond: "New", deal: 0, mto: true },
    { id: 5, name: "Puffer jacket", store: "Urban Thread", cat: "Outerwear", shape: "jacket", color: "#33312e", colorName: "black", price: 39900, cond: "New", deal: 15, ...R("chest", "XXS", "5XL", 16) },
    { id: 6, name: "Oversized trench coat", store: "Kentron Closet", cat: "Outerwear", shape: "coat", color: "#cbb08a", colorName: "beige", price: 22000, cond: "A", deal: 0, label: "XL", chest: 128 },
    { id: 7, name: "Charcoal overcoat", store: "Second Act Vintage", cat: "Outerwear", shape: "coat", color: "#4a4f5c", colorName: "grey charcoal", price: 31000, cond: "B", deal: 0, label: "IT 58", chest: 136 },
    { id: 8, name: "Utility jacket", store: "Linea", cat: "Outerwear", shape: "jacket", color: "#6b7a4f", colorName: "green olive khaki", price: 27900, cond: "New", deal: 10, ...R("chest", "S", "5XL", 12) },
    // Tops
    { id: 9, name: "Linen shirt", store: "Linea", cat: "Tops", shape: "shirt", color: "#ede6d8", colorName: "white", price: 14900, cond: "New", deal: 15, ...R("chest", "XXS", "5XL", 10) },
    { id: 10, name: "Cotton tee", store: "Urban Thread", cat: "Tops", shape: "shirt", color: "#2f4a6b", colorName: "navy blue", price: 6900, cond: "New", deal: 20, ...R("chest", "XXS", "5XL", 8) },
    { id: 11, name: "Embroidered blouse", store: "Studio Tsiran", cat: "Tops", shape: "shirt", color: "#f6efe6", colorName: "white", price: 28000, cond: "New", deal: 0, mto: true },
    { id: 12, name: "Satin shirt", store: "Second Act Vintage", cat: "Tops", shape: "shirt", color: "#8c3b4a", colorName: "red burgundy", price: 13000, cond: "C", note: "Small mark on the left cuff, shown in photos.", deal: 0, label: "L", chest: 110 },
    { id: 13, name: "Oxford shirt", store: "Linea", cat: "Tops", shape: "shirt", color: "#a9c0d6", colorName: "light blue", price: 12900, cond: "New", deal: 0, ...R("chest", "XXS", "4XL", 10) },
    { id: 14, name: "Band tee", store: "Kentron Closet", cat: "Tops", shape: "shirt", color: "#e3d5b8", colorName: "beige cream", price: 4500, cond: "A", deal: 0, label: "2XL", chest: 124 },
    { id: 15, name: "Flannel overshirt", store: "Second Act Vintage", cat: "Tops", shape: "shirt", color: "#9a4a3c", colorName: "red check", price: 11000, cond: "A", deal: 0, label: "XL", chest: 132 },
    { id: 16, name: "Piqué polo", store: "Urban Thread", cat: "Tops", shape: "shirt", color: "#6b7a4f", colorName: "green olive", price: 9900, cond: "New", deal: 10, ...R("chest", "S", "5XL", 8) },
    // Knitwear
    { id: 17, name: "Hand-knit top", store: "Studio Tsiran", cat: "Knitwear", shape: "knit", color: "#ce8490", colorName: "pink", price: 32000, cond: "New", deal: 0, mto: true },
    { id: 18, name: "Merino cardigan", store: "Linea", cat: "Knitwear", shape: "knit", color: "#8a6f5a", colorName: "brown", price: 24900, cond: "New", deal: 10, ...R("chest", "XXS", "4XL", 10) },
    { id: 19, name: "Cable-knit vest", store: "Kentron Closet", cat: "Knitwear", shape: "vest", color: "#6b7a4f", colorName: "green olive", price: 7500, cond: "A", deal: 0, label: "M", chest: 100 },
    { id: 20, name: "Chunky roll-neck", store: "Second Act Vintage", cat: "Knitwear", shape: "knit", color: "#f0e6d6", colorName: "white cream", price: 16000, cond: "A", deal: 10, label: "XL", chest: 126 },
    { id: 21, name: "Cotton sweatshirt", store: "Urban Thread", cat: "Knitwear", shape: "knit", color: "#b9c4b0", colorName: "green sage", price: 11900, cond: "New", deal: 15, ...R("chest", "XXS", "5XL", 12) },
    { id: 22, name: "Mohair cardigan", store: "Studio Tsiran", cat: "Knitwear", shape: "knit", color: "#d27d54", colorName: "orange", price: 38000, cond: "New", deal: 0, mto: true },
    { id: 23, name: "Argyle sweater vest", store: "Linea", cat: "Knitwear", shape: "vest", color: "#5b4a6b", colorName: "purple", price: 13900, cond: "New", deal: 0, ...R("chest", "S", "4XL", 8) },
    // Dresses
    { id: 24, name: "Silk slip dress", store: "Second Act Vintage", cat: "Dresses", shape: "dress", color: "#bc6266", colorName: "red rose", price: 26000, cond: "A", deal: 0, label: "S", chest: 88 },
    { id: 25, name: "Floral wrap dress", store: "Kentron Closet", cat: "Dresses", shape: "dress", color: "#d27d54", colorName: "orange floral", price: 12000, cond: "A", deal: 15, label: "M", chest: 96 },
    { id: 26, name: "Linen midi dress", store: "Linea", cat: "Dresses", shape: "dress", color: "#d3c4b3", colorName: "beige sand", price: 22900, cond: "New", deal: 10, ...R("chest", "XXS", "5XL", 10) },
    { id: 27, name: "Jersey maxi dress", store: "Urban Thread", cat: "Dresses", shape: "dress", color: "#33312e", colorName: "black", price: 17900, cond: "New", deal: 0, ...R("chest", "XXS", "5XL", 8) },
    { id: 28, name: "Embroidered folk dress", store: "Studio Tsiran", cat: "Dresses", shape: "dress", color: "#8c3b4a", colorName: "red burgundy", price: 52000, cond: "New", deal: 0, mto: true },
    { id: 29, name: "Velvet party dress", store: "Kentron Closet", cat: "Dresses", shape: "dress", color: "#2f4a6b", colorName: "navy blue", price: 14000, cond: "A", deal: 0, label: "XL", chest: 120 },
    { id: 30, name: "Shirt dress", store: "Linea", cat: "Dresses", shape: "dress", color: "#a9c0d6", colorName: "light blue", price: 19900, cond: "New", deal: 0, ...R("chest", "XXS", "4XL", 10) },
    // Trousers
    { id: 31, name: "Wide-leg trousers", store: "Urban Thread", cat: "Trousers", shape: "trousers", color: "#33312e", colorName: "black", price: 21900, cond: "New", deal: 10, ...R("waist", "XXS", "5XL", 4) },
    { id: 32, name: "Corduroy trousers", store: "Second Act Vintage", cat: "Trousers", shape: "trousers", color: "#9c6b3c", colorName: "brown", price: 15000, cond: "B", deal: 0, label: "W30", waist: 78 },
    { id: 33, name: "High-waist jeans", store: "Urban Thread", cat: "Trousers", shape: "trousers", color: "#4a6383", colorName: "blue denim", price: 19900, cond: "New", deal: 10, ...R("waist", "XXS", "4XL", 3) },
    { id: 34, name: "Linen drawstring trousers", store: "Linea", cat: "Trousers", shape: "trousers", color: "#ede6d8", colorName: "white", price: 15900, cond: "New", deal: 0, ...R("waist", "XXS", "5XL", 4) },
    { id: 35, name: "Tailored trousers", store: "Studio Tsiran", cat: "Trousers", shape: "trousers", color: "#4a4f5c", colorName: "grey charcoal", price: 36000, cond: "New", deal: 0, mto: true },
    { id: 36, name: "Carpenter jeans", store: "Kentron Closet", cat: "Trousers", shape: "trousers", color: "#5b7896", colorName: "blue denim", price: 9000, cond: "B", deal: 10, label: "W40", waist: 104 },
    { id: 37, name: "Pleated chinos", store: "Second Act Vintage", cat: "Trousers", shape: "trousers", color: "#c9b26b", colorName: "beige", price: 11000, cond: "A", deal: 0, label: "W36", waist: 94 },
    // Skirts
    { id: 38, name: "Pleated midi skirt", store: "Kentron Closet", cat: "Skirts", shape: "skirt", color: "#d3c4b3", colorName: "beige sand", price: 9500, cond: "A", deal: 0, label: "M", waist: 74 },
    { id: 39, name: "Denim mini skirt", store: "Urban Thread", cat: "Skirts", shape: "skirt", color: "#5b7896", colorName: "blue denim", price: 9900, cond: "New", deal: 15, ...R("waist", "XXS", "4XL", 3) },
    { id: 40, name: "Satin slip skirt", store: "Linea", cat: "Skirts", shape: "skirt", color: "#e7b9ab", colorName: "pink blush", price: 14900, cond: "New", deal: 0, ...R("waist", "XXS", "5XL", 4) },
    { id: 41, name: "Wool A-line skirt", store: "Second Act Vintage", cat: "Skirts", shape: "skirt", color: "#6b4a3a", colorName: "brown", price: 12000, cond: "A", deal: 0, label: "L", waist: 88 },
    { id: 42, name: "Hand-pleated maxi skirt", store: "Studio Tsiran", cat: "Skirts", shape: "skirt", color: "#bc6266", colorName: "red rose", price: 34000, cond: "New", deal: 0, mto: true },
    { id: 43, name: "Tiered cotton skirt", store: "Kentron Closet", cat: "Skirts", shape: "skirt", color: "#f0e6d6", colorName: "white cream", price: 7000, cond: "A", deal: 10, label: "2XL", waist: 108 },
    // Accessories
    { id: 44, name: "Pomegranate silver earrings", store: "Silver Lane", cat: "Accessories", shape: "earrings", color: "#b8b8bc", colorName: "silver", price: 19000, cond: "New", deal: 5 },
    { id: 45, name: "Leather tote bag", store: "Second Act Vintage", cat: "Accessories", shape: "bag", color: "#7a4a33", colorName: "brown leather", price: 29000, cond: "B", deal: 0 },
    { id: 46, name: "Silver cuff bracelet", store: "Silver Lane", cat: "Accessories", shape: "cuff", color: "#b8b8bc", colorName: "silver", price: 24000, cond: "New", deal: 0, adjustable: true },
    { id: 47, name: "Canvas shopper bag", store: "Urban Thread", cat: "Accessories", shape: "bag", color: "#d3c4b3", colorName: "beige", price: 5900, cond: "New", deal: 20 },
    { id: 48, name: "Gold hoop earrings", store: "Silver Lane", cat: "Accessories", shape: "earrings", color: "#d4af37", colorName: "gold", price: 15000, cond: "New", deal: 0 },
    { id: 49, name: "Beaded evening bag", store: "Kentron Closet", cat: "Accessories", shape: "bag", color: "#8c3b4a", colorName: "red burgundy", price: 8000, cond: "A", deal: 0 },
    { id: 50, name: "Stacking rings", store: "Silver Lane", cat: "Accessories", shape: "cuff", color: "#b8b8bc", colorName: "silver", price: 12000, cond: "New", deal: 10, adjustable: true },
  ];

  const COURIER = 1500, TAILOR = 3000;
  const COND = {
    New: "New with tags",
    A: "Grade A: like new, no visible wear",
    B: "Grade B: light signs of wear",
    C: "Grade C: visible wear, described below",
  };
  const amd = (n) => n.toLocaleString("en-US") + " ֏";
  const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  /* ---------- Garment drawings ---------- */
  const SHAPES = {
    shirt: '<path d="M32 16 L43 11 Q50 19 57 11 L68 16 L86 32 L77 42 L69 35 L69 88 L31 88 L31 35 L23 42 L14 32 Z"/><path d="M50 19 V88" class="detail"/>',
    knit: '<path d="M35 15 Q50 23 65 15 L82 24 L90 78 L79 80 L71 40 L71 86 L29 86 L29 40 L21 80 L10 78 L18 24 Z"/><path d="M29 80 H71 M21 74 L10 72 M79 74 L90 72" class="detail"/>',
    vest: '<path d="M36 12 L44 12 Q50 32 56 12 L64 12 Q66 28 74 34 L74 88 L26 88 L26 34 Q34 28 36 12 Z"/><path d="M26 81 H74" class="detail"/>',
    coat: '<path d="M33 12 L44 9 L50 22 L56 9 L67 12 L84 28 L82 70 L73 70 L73 93 L27 93 L27 70 L18 70 L16 28 Z"/><path d="M50 22 V93 M44 9 L41 30 L50 22 M56 9 L59 30 L50 22" class="detail"/>',
    jacket: '<path d="M33 14 L44 11 L50 22 L56 11 L67 14 L84 30 L82 66 L73 66 L73 78 L27 78 L27 66 L18 66 L16 30 Z"/><path d="M50 22 V78 M44 11 L41 30 L50 22 M56 11 L59 30 L50 22" class="detail"/>',
    dress: '<path d="M40 9 L45 9 Q50 16 55 9 L60 9 L62 30 Q64 38 60 42 L80 91 L20 91 L40 42 Q36 38 38 30 Z"/><path d="M40 42 H60" class="detail"/>',
    skirt: '<path d="M34 18 L66 18 L82 86 L18 86 Z"/><path d="M34 24 H66 M42 24 L36 86 M50 24 V86 M58 24 L64 86" class="detail"/>',
    trousers: '<path d="M30 9 L70 9 L77 93 L57 93 L50 35 L43 93 L23 93 Z"/><path d="M30 16 H70" class="detail"/>',
    bag: '<path d="M36 40 Q36 16 50 16 Q64 16 64 40" fill="none"/><path d="M22 40 L78 40 L82 88 L18 88 Z"/>',
    earrings: '<path d="M34 16 V30 M66 16 V30" fill="none"/><circle cx="34" cy="48" r="15"/><circle cx="66" cy="48" r="15"/><path d="M34 33 L30 28 L34 30 L38 28 Z M66 33 L62 28 L66 30 L70 28 Z" class="detail"/>',
    cuff: '<path d="M18 50 Q18 26 50 26 Q82 26 82 50 Q82 74 50 74 Q18 74 18 50 Z M28 50 Q28 36 50 36 Q72 36 72 50 Q72 64 50 64 Q28 64 28 50 Z" fill-rule="evenodd"/>',
    needle: '<path d="M22 84 L74 20" fill="none"/><ellipse cx="76" cy="18" rx="4" ry="7" transform="rotate(40 76 18)"/><path d="M76 18 C92 30 70 52 50 54 C30 56 22 70 34 80" fill="none" class="detail"/>',
  };
  const drawing = (it) => `<svg viewBox="0 0 100 100" aria-hidden="true" class="garment" style="--g:${it.color}">${SHAPES[it.shape]}</svg>`;

  /* ---------- Fit ---------- */
  const me = FF.me();
  const fit = (it) => FF.fit(it, me);
  const fitRank = { good: 0, snug: 1, roomy: 1, na: 2, tailor: 3, maker: 4 };
  const sizeInfo = (it) =>
    it.mto ? "Made to your measurements"
    : it.run ? `Sizes ${it.from}–${it.to}`
    : it.chest != null || it.waist != null ? `One of a kind, size ${it.label}`
    : it.adjustable ? "Adjustable" : "One size";

  const lower = (t) => t[0].toLowerCase() + t.slice(1);

  /* ---------- Filters ---------- */
  const state = { q: "", stores: new Set(), cats: new Set(), onlyFit: false, onlyDeal: false, onlyColour: false, sort: "rec" };
  let prof = FF.profile();
  const colourFor = (it) => (prof ? FF.suits(it.colorName, prof) : null);
  function renderColouring() {
    const box = document.getElementById("colouring");
    const pal = FF.palette(prof);
    box.innerHTML = pal
      ? `<p class="filter-hint">${pal.summary}.</p>${FF.swatchRow(pal.sw)}<button type="button" class="link-btn" data-open-profile>Edit profile</button>`
      : `<p class="filter-hint">Add your skin tone, eye and hair colour to see which colours suit you.</p><button type="button" class="btn btn-ghost btn-small" data-open-profile>Set up profile</button>`;
    document.getElementById("nudge").hidden = !!prof;
    const oc = document.getElementById("only-colour");
    oc.disabled = !prof;
    if (!prof) { oc.checked = false; state.onlyColour = false; }
  }
  document.addEventListener("ff-profile", (e) => { prof = e.detail; renderColouring(); render(); });
  const storeTypes = [...new Set(Object.values(STORES).map((s) => s.type))];
  const cats = [...new Set(ITEMS.map((i) => i.cat))];
  const chipHTML = (name, values) => values.map((v) => `<label><input type="checkbox" name="${name}" value="${v}"> ${v}</label>`).join("");
  document.getElementById("f-store").innerHTML = chipHTML("store", storeTypes);
  document.getElementById("f-cat").innerHTML = chipHTML("cat", cats);

  const STOP = new Set("a an the for me i im want need something some with and or to in of show find looking my under below less than max dram amd ֏ cheap".split(" "));
  function parseQuery(q) {
    q = q.toLowerCase().replace(/,/g, "");
    let max = null;
    const m = q.match(/(?:under|below|less than|max)\s*(\d+)/);
    if (m) { max = Number(m[1]); q = q.replace(m[0], " "); }
    const words = q.split(/[^a-z0-9-]+/).filter((w) => w && !STOP.has(w));
    return { max, words };
  }
  const hay = (it) => [it.name, it.cat, it.colorName, it.store, STORES[it.store].type, it.shape, it.cond === "New" ? "new" : "second-hand secondhand used pre-loved", it.deal ? "discount deal" : "", it.mto ? "made to order custom" : "", it.run ? "plus size big large " + it.to : ""].join(" ").toLowerCase();
  const matchWord = (h, w) => h.includes(w) || (w.endsWith("s") && h.includes(w.slice(0, -1)));

  function visible() {
    const { max, words } = parseQuery(state.q);
    const list = ITEMS.filter((it) => {
      if (max != null && it.price > max) return false;
      const h = hay(it);
      if (!words.every((w) => matchWord(h, w))) return false;
      if (state.stores.size && !state.stores.has(STORES[it.store].type)) return false;
      if (state.cats.size && !state.cats.has(it.cat)) return false;
      if (state.onlyDeal && !it.deal) return false;
      if (state.onlyFit && ["tailor", "maker"].includes(fit(it).key)) return false;
      if (state.onlyColour && it.colorName && !colourFor(it)) return false;
      return true;
    });
    if (state.sort === "low") list.sort((a, b) => a.price - b.price);
    else if (state.sort === "high") list.sort((a, b) => b.price - a.price);
    else {
      const score = (it) => fitRank[fit(it).key] * 2 + (colourFor(it) === false ? 1 : 0);
      list.sort((a, b) => score(a) - score(b) || a.id - b.id);
    }
    return list;
  }

  const grid = document.getElementById("grid");
  const empty = document.getElementById("empty");
  function render() {
    const list = visible();
    document.getElementById("count").textContent = `${list.length} ${list.length === 1 ? "item" : "items"}`;
    empty.hidden = list.length > 0;
    if (!list.length) {
      document.getElementById("empty-q").textContent = state.q.trim() ? `Nothing in the shop matches “${state.q.trim()}” right now.` : "Nothing matches these filters right now.";
    }
    const cards = list.map((it) => {
      const f = fit(it);
      return `<button type="button" class="product" data-id="${it.id}">
        <span class="product-img">${drawing(it)}${it.deal ? `<span class="deal">−${it.deal}% in store</span>` : ""}</span>
        <span class="product-info">
          <span class="product-store">${it.store}</span>
          <span class="product-name">${it.name}</span>
          ${colourFor(it) ? `<span class="product-colour"><i style="background:${it.color}"></i>Your colour</span>` : ""}
          <span class="product-row"><b>${amd(it.price)}</b><span class="verdict" data-fit="${f.key}">${f.text}</span></span>
          <span class="product-cond">${it.cond === "New" ? "New" : "Grade " + it.cond}, ${lower(sizeInfo(it))}</span>
        </span>
      </button>`;
    });
    if (list.length && state.q.trim()) {
      cards.push(`<button type="button" class="product product-make" data-make>
        <span class="product-img">${drawing({ shape: "needle", color: "#e7b9ab" })}</span>
        <span class="product-info"><span class="product-name">Not quite it?</span><span class="product-cond">Have a tailor make exactly what you want.</span></span>
      </button>`);
    }
    grid.innerHTML = cards.join("");
  }

  /* ---------- Controls ---------- */
  const qInput = document.getElementById("q");
  document.querySelector("[data-search]").addEventListener("submit", (e) => { e.preventDefault(); state.q = qInput.value; render(); });
  qInput.addEventListener("input", () => { state.q = qInput.value; render(); });
  document.querySelectorAll("[data-try]").forEach((b) => b.addEventListener("click", () => { qInput.value = b.dataset.try; state.q = b.dataset.try; render(); }));
  document.querySelectorAll('input[name="store"], input[name="cat"]').forEach((c) =>
    c.addEventListener("change", () => {
      const set = c.name === "store" ? state.stores : state.cats;
      c.checked ? set.add(c.value) : set.delete(c.value);
      render();
    })
  );
  document.getElementById("only-fit").addEventListener("change", (e) => { state.onlyFit = e.target.checked; render(); });
  document.getElementById("only-deal").addEventListener("change", (e) => { state.onlyDeal = e.target.checked; render(); });
  document.getElementById("only-colour").addEventListener("change", (e) => { state.onlyColour = e.target.checked; render(); });
  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  ["chest", "waist"].forEach((part) => {
    const input = document.getElementById("m-" + part);
    const out = document.getElementById(`m-${part}-out`);
    input.value = me[part];
    out.textContent = me[part] + " cm";
    input.addEventListener("input", () => {
      me[part] = Number(input.value);
      out.textContent = me[part] + " cm";
      FF.save("ff-" + part, me[part]);
      render();
    });
  });
  function resetAll() {
    state.q = ""; qInput.value = "";
    state.stores.clear(); state.cats.clear();
    state.onlyFit = state.onlyDeal = state.onlyColour = false;
    document.querySelectorAll(".filters input[type=checkbox]").forEach((c) => (c.checked = false));
    render();
  }
  document.getElementById("reset").addEventListener("click", resetAll);
  document.getElementById("empty-reset").addEventListener("click", resetAll);
  document.getElementById("empty-make").addEventListener("click", () => openMake(state.q.trim()));
  if (window.matchMedia("(max-width: 860px)").matches) document.querySelector(".filter-panel").open = false;

  /* ---------- Fake QR ---------- */
  function qr(seed) {
    const n = 21; let cells = ""; let x = seed * 9301 + 49297;
    const finder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      let on;
      if (finder(r, c)) {
        const R = r < 7 ? r : r - (n - 7), C = c < 7 ? c : c - (n - 7);
        on = R === 0 || R === 6 || C === 0 || C === 6 || (R >= 2 && R <= 4 && C >= 2 && C <= 4);
      } else { x = (x * 9301 + 49297) % 233280; on = x / 233280 > 0.52; }
      if (on) cells += `<rect x="${c}" y="${r}" width="1" height="1"/>`;
    }
    return `<svg viewBox="-1 -1 ${n + 2} ${n + 2}" class="qr" aria-hidden="true"><rect x="-1" y="-1" width="${n + 2}" height="${n + 2}" fill="#fff"/>${cells}</svg>`;
  }

  /* ---------- Product sheet ---------- */
  const pd = document.getElementById("product");
  const cap = (t) => t[0].toUpperCase() + t.slice(1);
  function colourText(it) {
    const c = colourFor(it);
    if (c == null) return `${cap(it.colorName)}. <button type="button" class="link-btn" data-open-profile>Add your colouring</button> to see if it suits you.`;
    if (c) return `${cap(it.colorName)}. A great match for ${c}.`;
    return `${cap(it.colorName)}. Not one of your strongest colours near the face, so it works best as trousers, a skirt or an accessory, or paired with one of your colours on top.`;
  }
  function fitBlock(it, f) {
    return `<h3>Fit <span class="verdict" data-fit="${f.key}">${f.text}</span></h3><p>${f.long}</p>`;
  }
  function openProduct(id) {
    const it = ITEMS.find((i) => i.id === id);
    const f = fit(it);
    const s = STORES[it.store];
    const wearable = !!(it.run || it.chest != null || it.waist != null);
    const canMake = f.key === "maker";
    let sizeChips = "";
    if (it.run) {
      const i0 = FF.SIZES.indexOf(it.from), i1 = FF.SIZES.indexOf(it.to);
      const rec = f.i != null ? f.i : i1;
      sizeChips = `<fieldset class="pd-block"><legend><h3>Size</h3></legend><div class="size-chips">${FF.SIZES.slice(i0, i1 + 1).map((sz, k) => {
        const i = i0 + k;
        return `<label><input type="radio" name="size" value="${i}"${i === rec ? " checked" : ""}><span>${sz}${i === rec && !canMake ? '<small>yours</small>' : ""}</span></label>`;
      }).join("")}</div></fieldset>`;
    }
    pd.innerHTML = `
      <form method="dialog" class="sheet-inner product-sheet">
        <button class="sheet-close" value="cancel" aria-label="Close">×</button>
        <div class="pd-img">${drawing(it)}</div>
        <div class="pd-body">
          <p class="product-store">${it.store}, ${s.type.toLowerCase()} in ${s.where}</p>
          <h2 id="pd-name">${it.name}</h2>
          <p class="pd-price">${amd(it.price)}</p>

          ${sizeChips}
          <div class="pd-block" id="pd-fit">${fitBlock(it, f)}</div>

          <div class="pd-block">
            <h3>Colour</h3>
            <p>${colourText(it)}</p>
          </div>

          <div class="pd-block">
            <h3>Condition</h3>
            <p>${COND[it.cond]}.${it.cond !== "New" ? " Cleaning confirmed by the store before listing." : ""}${it.note ? " " + it.note : ""}</p>
          </div>

          ${canMake ? `<div class="pd-block pd-make">
            <p>This piece isn’t available in your measurements, but a local tailor can make one like it, cut to fit you.</p>
            <button type="button" class="btn btn-tape" id="pd-make">Have one made like this</button>
          </div>` : `
          <fieldset class="pd-block">
            <legend><h3>Get it</h3></legend>
            <label class="option"><input type="radio" name="get" value="pickup" checked> <span><b>Pick up in store</b> Free. Pay online or at the store.</span></label>
            <label class="option"><input type="radio" name="get" value="courier"> <span><b>Courier delivery</b> ${amd(COURIER)}, usually same or next day in Yerevan.</span></label>
          </fieldset>

          ${wearable && !it.mto ? `<div class="pd-block">
            <label class="option"><input type="checkbox" name="tailor"${f.key === "tailor" ? " checked" : ""}> <span><b>Add tailoring</b> ${amd(TAILOR)}. A local tailor adjusts it to your measurements. Adds 2 to 4 days.</span></label>
          </div>` : ""}

          ${it.deal ? `<div class="pd-block pd-deal">
            ${qr(it.id)}
            <div><h3>${it.deal}% off in store</h3><p>Show this code at the till when you pick up. Valid for 48 hours.</p></div>
          </div>` : ""}

          <div class="pd-total"><span>Total</span><b id="pd-total"></b></div>
          <button type="button" class="btn btn-tape pd-add" id="pd-add">Add to bag</button>`}
        </div>
      </form>`;
    const form = pd.querySelector("form");
    if (canMake) {
      document.getElementById("pd-make").addEventListener("click", () => { pd.close(); openMake(`Something like the ${it.name.toLowerCase()} from ${it.store}, in my size`); });
    } else {
      const total = () => { document.getElementById("pd-total").textContent = amd(lineTotal(it, getOpts(form))); };
      form.addEventListener("change", (e) => {
        if (e.target.name === "size") document.getElementById("pd-fit").innerHTML = fitBlock(it, FF.sizeFit(it, Number(e.target.value), me));
        total();
      });
      total();
      document.getElementById("pd-add").addEventListener("click", () => {
        addToBag(it, getOpts(form));
        pd.close();
        openBag();
      });
    }
    pd.showModal();
  }
  const getOpts = (form) => ({
    get: form.get ? form.get.value : "pickup",
    tailor: !!(form.tailor && form.tailor.checked),
    size: form.size ? FF.SIZES[Number(form.size.value)] : null,
  });
  const discountFor = (it, opt) => (opt.get === "pickup" && it.deal ? Math.round((it.price * it.deal) / 100) : 0);
  const lineTotal = (it, opt) => it.price + (opt.tailor ? TAILOR : 0) - discountFor(it, opt);
  grid.addEventListener("click", (e) => {
    if (e.target.closest("[data-make]")) return openMake(state.q.trim());
    const card = e.target.closest(".product");
    if (card) openProduct(Number(card.dataset.id));
  });

  /* ---------- Tailor-made request ---------- */
  const mk = document.getElementById("make");
  function openMake(idea) {
    mk.innerHTML = `
      <form class="sheet-inner make-sheet" novalidate>
        <button type="button" class="sheet-close" data-close aria-label="Close">×</button>
        <h2 id="make-title">Have it made</h2>
        <p class="lede">Didn’t find your piece? No problem. Our tailors will help you create whatever is on your mind.</p>
        <div class="field">
          <label for="mk-idea">What would you like?</label>
          <textarea id="mk-idea" required placeholder="For example: a long linen dress in dark green with pockets">${idea ? idea.replace(/</g, "&lt;") : ""}</textarea>
        </div>
        <div class="field">
          <label for="mk-budget">Budget</label>
          <select id="mk-budget"><option>Up to 20,000 ֏</option><option selected>20,000 to 40,000 ֏</option><option>40,000 to 70,000 ֏</option><option>Over 70,000 ֏</option></select>
        </div>
        <fieldset class="field">
          <legend>Choose a tailor</legend>
          ${TAILORS.map((t, i) => `<label class="option tailor-option"><input type="radio" name="tailor" value="${i}"${i === 0 ? " checked" : ""}><span><b>${t.name}</b>${t.where}. ${t.note}. From ${amd(t.from)}.</span></label>`).join("")}
        </fieldset>
        <p class="filter-hint">We’ll send your measurements (chest ${me.chest} cm, waist ${me.waist} cm)${prof ? " and your colour profile" : ""}. The tailor replies with a quote, usually within a day.</p>
        <button type="submit" class="btn btn-tape">Send request</button>
      </form>`;
    const form = mk.querySelector("form");
    form.querySelector("[data-close]").addEventListener("click", () => mk.close());
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const idea = document.getElementById("mk-idea");
      form.querySelectorAll(".field-error").forEach((n) => n.remove());
      if (!idea.value.trim()) {
        idea.closest(".field").insertAdjacentHTML("beforeend", `<span class="field-error">Describe the piece so the tailor can quote it.</span>`);
        idea.focus();
        return;
      }
      const t = TAILORS[Number(form.tailor.value)];
      form.innerHTML = `
        <button type="button" class="sheet-close" data-close aria-label="Close">×</button>
        <h2 id="make-title">Request sent</h2>
        <p>${t.name} has your idea and measurements. You’ll get a quote in the app, usually within a day. Nothing is charged until you accept it.</p>
        <button type="button" class="btn" data-close>Back to the shop</button>`;
      form.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => mk.close()));
    });
    if (!mk.open) mk.showModal();
  }

  [pd, document.getElementById("bag"), mk].forEach((d) =>
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); })
  );

  /* ---------- Bag ---------- */
  let bag = load("ff-bag", []);
  const bagDlg = document.getElementById("bag");
  const saveBag = () => { keep("ff-bag", bag); document.getElementById("bag-count").textContent = bag.length; };
  function addToBag(it, opt) { bag.push({ id: it.id, ...opt }); saveBag(); }

  function openBag() {
    const lines = bag.map((b, i) => ({ ...b, i, it: ITEMS.find((x) => x.id === b.id) })).filter((l) => l.it);
    const anyCourier = lines.some((l) => l.get === "courier");
    const allPickup = lines.length && !anyCourier;
    const sub = lines.reduce((s, l) => s + l.it.price, 0);
    const tailoring = lines.filter((l) => l.tailor).length * TAILOR;
    const disc = lines.reduce((s, l) => s + discountFor(l.it, l), 0);
    const delivery = anyCourier ? COURIER : 0;
    const total = sub + tailoring + delivery - disc;
    bagDlg.innerHTML = `
      <form method="dialog" class="sheet-inner bag-sheet">
        <button class="sheet-close" value="cancel" aria-label="Close">×</button>
        <h2 id="bag-title">Your bag</h2>
        ${lines.length === 0 ? `<p>Your bag is empty. Pick something from the shop to see how checkout works.</p><button class="btn" value="cancel">Back to the shop</button>` : `
        <ul class="bag-lines">
          ${lines.map((l) => `<li>
            <span class="bag-thumb">${drawing(l.it)}</span>
            <span class="bag-text"><b>${l.it.name}</b><span>${l.size ? "Size " + l.size + ". " : ""}${l.get === "pickup" ? "Pick up in store" : "Courier delivery"}${l.tailor ? ", with tailoring" : ""}</span></span>
            <span class="bag-price">${amd(l.it.price)}<button type="button" class="link-btn" data-remove="${l.i}">Remove</button></span>
          </li>`).join("")}
        </ul>
        <dl class="bag-sum">
          <div><dt>Items</dt><dd>${amd(sub)}</dd></div>
          ${tailoring ? `<div><dt>Tailoring</dt><dd>${amd(tailoring)}</dd></div>` : ""}
          ${delivery ? `<div><dt>Courier delivery</dt><dd>${amd(delivery)}</dd></div>` : ""}
          ${disc ? `<div><dt>QR store discount</dt><dd>−${amd(disc)}</dd></div>` : ""}
          <div class="bag-total"><dt>Total</dt><dd>${amd(total)}</dd></div>
        </dl>
        <label class="field">Pay with
          <select id="pay">
            <option>Bank card</option><option>Apple Pay</option><option>Google Pay</option><option>PayPal</option>
            ${allPickup ? "<option>Cash at pickup</option>" : ""}
          </select>
        </label>
        <button type="button" class="btn btn-tape" id="place">Place demo order</button>
        <p class="filter-hint">This is a demo. No payment is taken.</p>`}
      </form>`;
    bagDlg.querySelectorAll("[data-remove]").forEach((b) =>
      b.addEventListener("click", () => { bag.splice(Number(b.dataset.remove), 1); saveBag(); openBag(); })
    );
    const place = document.getElementById("place");
    if (place) place.addEventListener("click", () => {
      const pay = document.getElementById("pay").value;
      const num = "FF-" + String(Date.now()).slice(-6);
      bagDlg.querySelector(".sheet-inner").innerHTML = `
        <button class="sheet-close" value="cancel" aria-label="Close">×</button>
        <h2 id="bag-title">Order placed</h2>
        <p>Demo order ${num}, ${amd(total)}, paid with ${pay.toLowerCase()}.</p>
        <ol class="track">
          <li class="done">Order confirmed</li>
          <li>${allPickup ? "Store sets it aside for you" : "Store packs your order"}</li>
          ${tailoring ? "<li>Tailor adjusts your items</li>" : ""}
          <li>${allPickup ? "Ready to collect, show your QR code" : "Courier delivers to your door"}</li>
        </ol>
        <p>In the app you’d follow each step live.</p>
        <button class="btn" value="cancel">Keep browsing</button>`;
      bag = []; saveBag();
    });
    if (!bagDlg.open) bagDlg.showModal();
  }
  document.getElementById("bag-open").addEventListener("click", openBag);

  saveBag();
  renderColouring();
  render();
})();
