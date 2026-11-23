/* Fashion Function: shared header/footer, sizing engine, fit demo, pricing toggle, forms. */

/* ---------- Sizing engine (shared with the demo shop) ----------
   Three kinds of item:
   - run:  a size range (mall chains, some designers). We pick the user's size.
   - one-off: a single measured piece (vintage, second-hand).
   - mto: made to order from the user's measurements.
   No body size is left without an answer: if nothing fits, a tailor can alter or make it. */
window.FF = (function () {
  const SIZES = ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL"];
  const BODY = { chest: [74, 80, 86, 92, 100, 108, 116, 124, 132, 140], waist: [56, 62, 68, 74, 82, 90, 98, 106, 114, 122] };
  const TH = { chest: [4, 12, 18], waist: [2, 6, 10] };

  function judge(part, ease) {
    const [snug, good, roomy] = TH[part];
    if (ease < 0) return "small";
    if (ease < snug) return "snug";
    if (ease <= good) return "good";
    if (ease <= roomy) return "roomy";
    return "tailor";
  }

  // Fit of one specific size in a size range, judged against the cut the designer intended.
  function sizeFit(item, i, me) {
    const part = item.run, g = BODY[part][i] + item.ease, ease = g - me[part];
    const size = SIZES[i], d = Math.abs(ease);
    const off = ease - item.ease, band = part === "chest" ? 4 : 2;
    const key = ease < 0 ? "small" : off < -band ? "snug" : off <= band ? "good" : off <= band * 3 ? "roomy" : "tailor";
    const words = { good: "fits you", snug: "close fit", roomy: "relaxed fit", tailor: "runs large", small: "runs small" };
    const long = ease < 0
      ? `Size ${size} measures ${g} cm at the ${part}, so it’s cut smaller than your measurements. Try a bigger size, or have it made.`
      : `Size ${size} measures ${g} cm at the ${part}, ${d} cm more than you${key === "good" ? ", the way this piece is meant to fit" : ""}.`;
    return { key, size, i, g, text: `${size} ${words[key]}`, long };
  }

  function fit(item, me) {
    if (item.mto) return { key: "good", text: "Made for you", long: "Made to order from your measurements, so it fits whatever your size. Usually ready in 2 to 3 weeks." };
    if (item.run) {
      const i0 = SIZES.indexOf(item.from), i1 = SIZES.indexOf(item.to);
      let best = null;
      for (let i = i0; i <= i1; i++) {
        const f = sizeFit(item, i, me);
        const score = (f.key === "small" ? 1000 : 0) + Math.abs(f.g - me[item.run] - item.ease);
        if (!best || score < best.score) best = { ...f, score };
      }
      if (best.key === "small") return { ...best, key: "maker", text: "Tailor can make it", long: `This store makes it up to size ${item.to}, which is cut smaller than your measurements. One of our tailors can make it in your size.` };
      return { ...best, text: best.key === "good" ? `Your size: ${best.size}` : best.text };
    }
    const part = item.chest != null ? "chest" : item.waist != null ? "waist" : null;
    if (!part) return { key: "na", text: "One size", long: item.adjustable ? "Adjustable, so it fits everyone." : "One size, no fit to check." };
    const g = item[part], ease = g - me[part], d = Math.abs(ease), key = judge(part, ease);
    const base = `Label ${item.label}. It measures ${g} cm at the ${part}, `;
    switch (key) {
      case "small": return { key: "maker", text: "Tailor can make one", long: `Label ${item.label}. This one-of-a-kind piece is cut smaller than your measurements, but a tailor can make you one like it in your size.` };
      case "snug": return { key, text: "Close fit", long: base + `just ${d} cm more than you. Close-fitting.` };
      case "good": return { key, text: "Fits you", long: base + `${d} cm more than you. A comfortable fit.` };
      case "roomy": return { key, text: "Relaxed fit", long: base + `${d} cm more than you. Loose and relaxed.` };
      default: return { key: "tailor", text: "Fits with tailoring", long: base + `${d} cm more than you. A tailor can take it in to fit you.` };
    }
  }

  const me = () => {
    const get = (k, d) => { try { return Number(localStorage.getItem(k)) || d; } catch (e) { return d; } };
    return { chest: get("ff-chest", 96), waist: get("ff-waist", 80) };
  };
  const save = (k, v) => { try { localStorage.setItem(k, String(v)); } catch (e) {} };

  const logo = `<svg class="logo-svg" viewBox="15 0 180 120" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M26 110 C36 112 41 104 43 92 L55 30 C58 15 66 9 79 12"/><path d="M38 47 H67"/><path d="M100 12 C83 38 83 82 100 108"/><path d="M170 12 C187 38 187 82 170 108"/><path d="M113 24 L148 80"/><path d="M157 24 L122 80"/><circle cx="116.2" cy="89.3" r="11"/><circle cx="153.8" cy="89.3" r="11"/><circle cx="135" cy="59.2" r="4.6" class="logo-pivot" stroke="none"/></svg>`;

  return { SIZES, BODY, fit, sizeFit, me, save, logo };
})();

(function () {
  const page = document.body.dataset.page || "";

  const nav = [
    ["catalog.html", "Shop", "shop"],
    ["how-it-works.html", "How it works", "how"],
    ["shoppers.html", "For shoppers", "shoppers"],
    ["businesses.html", "For businesses", "businesses"],
    ["pricing.html", "Pricing", "pricing"],
  ];

  const header = document.querySelector("[data-header]");
  if (header) {
    header.outerHTML = `
      <a class="skip" href="#main">Skip to content</a>
      <header class="site-header">
        <div class="wrap">
          <a class="logo" href="index.html" aria-label="Fashion Function home">${FF.logo}<span>Fashion Function</span></a>
          <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
          <nav class="nav" id="site-nav" aria-label="Main">
            ${nav.map(([href, label, key]) => `<a href="${href}"${key === page ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
            <a class="btn" href="index.html#download">Get the app</a>
          </nav>
        </div>
      </header>`;
    const toggle = document.querySelector(".nav-toggle");
    const navEl = document.getElementById("site-nav");
    toggle.addEventListener("click", () => {
      const open = navEl.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    });
  }

  const footer = document.querySelector("[data-footer]");
  if (footer) {
    footer.outerHTML = `
      <footer class="site-footer">
        <div class="wrap">
          <div class="footer-grid">
            <div>
              <a class="logo" href="index.html">${FF.logo}<span>Fashion Function</span></a>
              <p>One app for every store, every size, every style. Launching first in Yerevan, Gyumri and Vanadzor.</p>
            </div>
            <div>
              <h3>Product</h3>
              <ul>
                <li><a href="catalog.html">Demo shop</a></li>
                <li><a href="how-it-works.html">How it works</a></li>
                <li><a href="shoppers.html">For shoppers</a></li>
                <li><a href="services.html">Services</a></li>
                <li><a href="pricing.html">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h3>Business</h3>
              <ul>
                <li><a href="businesses.html">For businesses</a></li>
                <li><a href="businesses.html#apply">Become a partner</a></li>
              </ul>
            </div>
            <div>
              <h3>Company</h3>
              <ul>
                <li><a href="about.html">About us</a></li>
                <li><a href="faq.html">FAQ</a></li>
                <li><a href="contact.html">Contact</a></li>
                <li><a href="legal.html">Privacy, terms &amp; cookies</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-base">
            <span>© 2026 Fashion Function. University project. BAB 101, American University of Armenia</span>
          </div>
        </div>
      </footer>`;
  }

  /* ---------- Homepage fit demo ---------- */
  const tape = document.getElementById("chest");
  if (tape) {
    const readout = document.getElementById("chest-readout");
    const tags = document.querySelectorAll(".tag");
    tape.value = FF.me().chest;
    const update = () => {
      const chest = Number(tape.value);
      readout.textContent = `${chest} cm`;
      tape.setAttribute("aria-valuetext", `${chest} centimetres`);
      tags.forEach((tag) => {
        const d = tag.dataset;
        const item = d.mto != null ? { mto: true }
          : d.run ? { run: "chest", from: d.from, to: d.to, ease: Number(d.run) }
          : { chest: Number(d.chest), label: d.label };
        const f = FF.fit(item, { chest, waist: 80 });
        const el = tag.querySelector(".verdict");
        el.dataset.fit = f.key;
        el.textContent = f.text;
      });
    };
    tape.addEventListener("input", () => { update(); FF.save("ff-chest", tape.value); });
    update();
  }

  /* ---------- Pricing toggle ---------- */
  const billing = document.querySelectorAll("[data-billing]");
  if (billing.length) {
    const price = document.getElementById("premium-price");
    const note = document.getElementById("premium-note");
    billing.forEach((btn) =>
      btn.addEventListener("click", () => {
        billing.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        if (btn.dataset.billing === "year") {
          price.innerHTML = "$99<small> / year</small>";
          note.textContent = "That’s $8.25 a month, about 2 months free.";
        } else {
          price.innerHTML = "$9.99<small> / month</small>";
          note.textContent = "Cancel any time in the app.";
        }
      })
    );
  }

  /* ---------- Partner form ---------- */
  document.querySelectorAll("[data-partner-form]").forEach((slot) => {
    slot.innerHTML = `
      <form class="form" novalidate data-form="partner">
        <div class="field">
          <label for="p-business">Business name</label>
          <input id="p-business" name="business" type="text" autocomplete="organization" required>
        </div>
        <div class="field">
          <label for="p-name">Your name</label>
          <input id="p-name" name="name" type="text" autocomplete="name" required>
        </div>
        <div class="field">
          <label for="p-email">Email</label>
          <input id="p-email" name="email" type="email" autocomplete="email" required>
        </div>
        <div class="field">
          <label for="p-phone">Phone <span class="hint">(optional)</span></label>
          <input id="p-phone" name="phone" type="tel" autocomplete="tel">
        </div>
        <fieldset class="field full">
          <legend>What kind of business are you?</legend>
          <div class="chips">
            ${["Mall store", "Vintage or second-hand", "Jeweler", "Designer", "Stylist", "Tailor"].map((t) => `<label><input type="radio" name="type" value="${t}" required> ${t}</label>`).join("")}
          </div>
        </fieldset>
        <div class="field">
          <label for="p-city">City</label>
          <select id="p-city" name="city" required>
            <option value="">Choose a city</option>
            <option>Yerevan</option><option>Gyumri</option><option>Vanadzor</option><option>Other</option>
          </select>
        </div>
        <div class="field">
          <label for="p-plan">Plan you’re interested in</label>
          <select id="p-plan" name="plan">
            <option>Not sure yet</option>
            <option>Standard, $99/month</option>
            <option>Pro, $149/month</option>
            <option>Commission only (stylists, tailors, designers)</option>
          </select>
        </div>
        <div class="field full">
          <label for="p-link">Website or Instagram <span class="hint">(optional)</span></label>
          <input id="p-link" name="link" type="text" placeholder="instagram.com/yourstore">
        </div>
        <div class="field full">
          <label for="p-msg">Tell us about your business</label>
          <textarea id="p-msg" name="message" placeholder="What you sell, roughly how many items, and how you manage stock today."></textarea>
        </div>
        <label class="check full"><input type="checkbox" name="consent" required> I agree that Fashion Function can contact me about partnering, as described in the <a href="legal.html#privacy">privacy policy</a>.</label>
        <div class="full"><button class="btn btn-tape" type="submit">Send application</button></div>
      </form>`;
  });

  /* ---------- Form handling (no backend: prototype) ---------- */
  document.querySelectorAll("form[data-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.querySelectorAll(".field-error").forEach((n) => n.remove());
      let firstBad = null;
      form.querySelectorAll("[required]").forEach((input) => {
        if (input.type === "radio") {
          const group = form.querySelectorAll(`input[name="${input.name}"]`);
          if ([...group].some((r) => r.checked) || input !== group[0]) return;
          input.closest("fieldset").insertAdjacentHTML("beforeend", `<span class="field-error">Choose one option.</span>`);
          firstBad = firstBad || input;
          return;
        }
        const ok = input.type === "checkbox" ? input.checked : input.checkValidity() && input.value.trim() !== "";
        if (!ok) {
          const msg = input.type === "checkbox" ? "Tick this box so we can reply to you." : input.type === "email" && input.value ? "Enter an email like name@example.com." : "Fill in this field.";
          (input.closest(".field") || input.closest(".check")).insertAdjacentHTML("beforeend", `<span class="field-error">${msg}</span>`);
          firstBad = firstBad || input;
        }
      });
      if (firstBad) { firstBad.focus(); return; }
      const done = document.createElement("div");
      done.className = "form-done";
      done.setAttribute("role", "status");
      done.tabIndex = -1;
      done.innerHTML = form.dataset.form === "partner"
        ? `<h3>Application sent</h3><p>Thanks. Our partner team will email you within 3 working days to set up your storefront.</p>`
        : `<h3>Message sent</h3><p>Thanks for writing. We reply within 2 working days.</p>`;
      form.replaceWith(done);
      done.focus();
    });
  });
})();

/* ---------- AI stylist (demo: pre-written answers, no real AI) ---------- */
(function () {
  const amd = (n) => n.toLocaleString("en-US") + " ֏";
  const look = (items, note) => `
    <ul class="ai-look">${items.map(([name, store, price, tag]) => `<li><span><b>${name}</b>${store}${tag ? `, ${tag}` : ""}</span><span>${amd(price)}</span></li>`).join("")}</ul>
    <p class="ai-total"><span>Total</span><b>${amd(items.reduce((s, i) => s + i[2], 0))}</b></p>
    ${note ? `<p>${note}</p>` : ""}
    <a class="ai-link" href="catalog.html">See these in the demo shop</a>`;
  const swatches = (list) => `<div class="ai-swatches">${list.map(([hex, name]) => `<span><i style="background:${hex}"></i>${name}</span>`).join("")}</div>`;

  const ANSWERS = [
    {
      q: "Outfit for a wedding in Yerevan",
      a: "Here’s a look from three different stores, all in your size:" + look([
        ["Embroidered folk dress", "Studio Tsiran", 52000, "made for you"],
        ["Pomegranate silver earrings", "Silver Lane", 19000],
        ["Beaded evening bag", "Kentron Closet", 8000, "grade A"],
      ], "Pick up the earrings in store with a QR code and save 5%."),
    },
    {
      q: "Casual look under 30,000 ֏",
      a: "Easy, comfortable and under budget:" + look([
        ["Cotton tee", "Urban Thread", 6900, "your size"],
        ["Linen drawstring trousers", "Linea", 15900, "your size"],
        ["Canvas shopper bag", "Urban Thread", 5900],
      ], "With QR discounts at Urban Thread, it comes to about 24,500 ֏ at pickup."),
    },
    {
      q: "What goes with my wool coat?",
      a: "From your wardrobe, your black jeans and white shirt already work with it. To finish the look, I’d add one piece:" + look([
        ["Chunky roll-neck", "Second Act Vintage", 16000, "grade A"],
      ], "You already own 2 of the 3 pieces, so there’s no need to buy a whole new outfit."),
    },
    {
      q: "Which colours suit me?",
      a: () => {
        const pal = FF.palette(FF.profile());
        if (!pal) return "<p>I can tell you once I know your colouring. Add your skin tone, eye and hair colour and I’ll pick your best shades.</p><button type=\"button\" class=\"btn btn-tape ai-cta\" data-open-profile>Set up my style profile</button>";
        return `<p>Based on your profile (${pal.summary}), these colours look best near your face:</p>` + swatches(pal.sw.map(([h, n]) => [h, n])) +
          `<p>${pal.contrast}${pal.avoid ? ` Keep ${pal.avoid} for trousers, skirts or shoes, further from your face.` : ""}</p><button type="button" class="link-btn" data-open-profile>Edit my profile</button>`;
      },
    },
  ];
  const FALLBACK = "Good idea. In the app, I’d search every partner store for that and only show what fits you. This demo only has a few answers written in advance, so try one of the suggestions below.";

  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.className = "ai-fab";
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-controls", "ai-panel");
  launcher.innerHTML = `<span class="ai-spark" aria-hidden="true"></span>AI stylist`;

  const panel = document.createElement("section");
  panel.className = "ai-panel";
  panel.id = "ai-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "ai-title");
  panel.innerHTML = `
    <header class="ai-head">
      <div>
        <h2 id="ai-title">AI stylist <span class="ai-badge">Premium</span></h2>
        <p>Builds outfits from every partner store, in your size.</p>
      </div>
      <button type="button" class="ai-close" aria-label="Close stylist">×</button>
    </header>
    <div class="ai-log" aria-live="polite">
      <div class="ai-msg ai-bot"><p>Hi! I’m your stylist. Tell me where you’re going, your budget or a piece you already own, and I’ll put a look together for you.</p><p>For better suggestions, <button type="button" class="link-btn" data-open-profile>add your skin tone, eye and hair colour</button>.</p></div>
    </div>
    <div class="ai-chips">${ANSWERS.map((x, i) => `<button type="button" data-ai="${i}">${x.q}</button>`).join("")}</div>
    <form class="ai-input">
      <label for="ai-text" class="visually-hidden">Message the stylist</label>
      <input id="ai-text" type="text" placeholder="Ask for an outfit…" autocomplete="off">
      <button type="submit" class="btn btn-tape">Send</button>
    </form>
    <p class="ai-note">Demo preview: answers are written in advance.</p>`;
  document.body.append(launcher, panel);

  const log = panel.querySelector(".ai-log");
  const input = panel.querySelector("#ai-text");
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let busy = false;

  function open(state) {
    panel.hidden = !state;
    launcher.setAttribute("aria-expanded", String(state));
    launcher.hidden = state;
    if (state) input.focus(); else launcher.focus();
  }
  function say(question, answer) {
    if (busy) return;
    busy = true;
    log.insertAdjacentHTML("beforeend", `<div class="ai-msg ai-me"><p>${esc(question)}</p></div>`);
    const typing = document.createElement("div");
    typing.className = "ai-msg ai-bot ai-typing";
    typing.innerHTML = "<span></span><span></span><span></span>";
    typing.setAttribute("aria-label", "Stylist is typing");
    log.append(typing);
    log.scrollTop = log.scrollHeight;
    setTimeout(() => {
      typing.outerHTML = `<div class="ai-msg ai-bot">${answer.startsWith("<") ? answer : `<p>${answer.replace(/(<ul|<div)/, "</p>$1")}`}</div>`;
      log.scrollTop = log.scrollHeight;
      busy = false;
    }, 900);
  }

  launcher.addEventListener("click", () => open(true));
  panel.querySelector(".ai-close").addEventListener("click", () => open(false));
  panel.addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });
  const answer = (x) => (typeof x.a === "function" ? x.a() : x.a);
  panel.querySelectorAll("[data-ai]").forEach((b) => b.addEventListener("click", () => { const x = ANSWERS[b.dataset.ai]; say(x.q, answer(x)); }));
  panel.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    const hit = ANSWERS.find((x) => x.q.toLowerCase() === text.toLowerCase());
    say(text, hit ? answer(hit) : FALLBACK);
  });
  document.querySelectorAll("[data-open-stylist]").forEach((b) => b.addEventListener("click", () => open(true)));
})();

/* ---------- Style profile: skin tone, undertone, eyes, hair -> best colours ---------- */
(function () {
  const OPTS = {
    skin: [["very-fair", "Very fair", "#f6e1d3"], ["fair", "Fair", "#eccbb4"], ["light", "Light", "#dfb393"], ["medium", "Medium", "#c18b62"], ["tan", "Tan", "#9c6a43"], ["deep", "Deep", "#5e3b26"]],
    undertone: [["warm", "Warm", "Veins look greenish, gold jewellery suits you"], ["cool", "Cool", "Veins look blue or purple, silver suits you"], ["neutral", "Neutral", "A mix of both"], ["unsure", "Not sure", "We’ll keep it balanced"]],
    eyes: [["brown", "Brown", "#5a3a22"], ["hazel", "Hazel", "#8a6a35"], ["green", "Green", "#5f7d4a"], ["blue", "Blue", "#5b84b1"], ["grey", "Grey", "#8e969c"], ["black", "Black", "#1f1b18"]],
    hair: [["black", "Black", "#1f1b18"], ["dark-brown", "Dark brown", "#3b2a20"], ["light-brown", "Light brown", "#8a6342"], ["blonde", "Blonde", "#d8b77a"], ["red", "Red or auburn", "#9a4a2c"], ["grey", "Grey or white", "#c9c6c0"], ["other", "Dyed or other", "linear-gradient(135deg,#ce8490,#5b84b1,#c9b26b)"]],
  };
  const PALETTES = {
    warm: { words: ["camel", "brown", "mustard", "yellow", "olive", "khaki", "orange", "rust", "cream", "beige", "gold", "sand"], sw: [["#b98b5e", "Camel"], ["#d27d54", "Rust"], ["#6b7a4f", "Olive"], ["#f0e6d6", "Cream"], ["#c9b26b", "Mustard"], ["#d4af37", "Gold"]], avoid: [["icy blue", "blue"], ["pure black", "black"], ["silver", "silver"]] },
    cool: { words: ["navy", "blue", "grey", "charcoal", "black", "white", "pink", "purple", "silver", "burgundy", "rose", "blush"], sw: [["#2f4a6b", "Navy"], ["#bc6266", "Rose"], ["#4a4f5c", "Charcoal"], ["#b8b8bc", "Silver"], ["#5b4a6b", "Plum"], ["#a9c0d6", "Ice blue"]], avoid: [["orange", "orange"], ["mustard", "mustard"], ["camel", "camel"]] },
    neutral: { words: ["sage", "blush", "navy", "cream", "denim", "burgundy", "rose", "beige", "sand", "olive", "camel", "grey", "white"], sw: [["#b9c4b0", "Sage"], ["#e7b9ab", "Blush"], ["#2f4a6b", "Navy"], ["#f0e6d6", "Cream"], ["#5b7896", "Denim"], ["#8c3b4a", "Burgundy"]], avoid: [["very neon brights", "neon"]] },
  };
  const EYE_ACCENT = { green: ["burgundy", "#8c3b4a", "Burgundy"], blue: ["navy", "#2f4a6b", "Navy"], brown: ["olive", "#6b7a4f", "Olive"], black: ["olive", "#6b7a4f", "Olive"], hazel: ["purple", "#5b4a6b", "Plum"], grey: ["charcoal", "#4a4f5c", "Charcoal"] };
  const label = (group, v) => (OPTS[group].find((o) => o[0] === v) || [, v])[1];

  function get() { try { return JSON.parse(localStorage.getItem("ff-profile")) || null; } catch (e) { return null; } }
  function set(p) { try { localStorage.setItem("ff-profile", JSON.stringify(p)); } catch (e) {} document.dispatchEvent(new CustomEvent("ff-profile", { detail: p })); }

  function palette(p) {
    if (!p) return null;
    const tone = p.undertone === "warm" || p.undertone === "cool" ? p.undertone : "neutral";
    const base = PALETTES[tone];
    const words = new Set(base.words);
    const why = { };
    base.words.forEach((w) => (why[w] = `your ${tone === "neutral" ? "balanced" : tone} undertone`));
    const accent = EYE_ACCENT[p.eyes];
    if (accent) { words.add(accent[0]); why[accent[0]] = `your ${label("eyes", p.eyes).toLowerCase()} eyes`; }
    const darkHair = ["black", "dark-brown"].includes(p.hair);
    const lightSkin = ["very-fair", "fair", "light"].includes(p.skin);
    const deepSkin = ["tan", "deep"].includes(p.skin);
    let contrast = "";
    if (darkHair && lightSkin) { ["black", "white"].forEach((w) => { words.add(w); why[w] = "the contrast between your hair and skin"; }); contrast = "Your dark hair and light skin give high contrast, so crisp black and white work well too."; }
    else if (deepSkin) { ["white", "gold", "orange", "purple"].forEach((w) => { words.add(w); why[w] = "your deeper skin tone"; }); contrast = "Rich, bright colours and clean white glow against your skin tone."; }
    else if (p.hair === "grey") { ["grey", "silver", "navy", "pink"].forEach((w) => { words.add(w); why[w] = "your grey hair"; }); contrast = "Soft cool shades echo your grey hair beautifully."; }
    else if (["blonde", "light-brown", "red"].includes(p.hair)) { contrast = "Softer, mid-depth shades flatter your lighter hair more than stark black."; }
    const sw = accent && !base.sw.some((s) => s[0] === accent[1]) ? [...base.sw.slice(0, 5), [accent[1], accent[2]]] : base.sw;
    const summary = `${label("skin", p.skin)} skin, ${tone === "neutral" ? "neutral" : tone} undertone, ${label("eyes", p.eyes).toLowerCase()} eyes, ${label("hair", p.hair).toLowerCase()} hair`;
    const av = base.avoid.filter(([, w]) => !words.has(w)).map(([t]) => t);
    const avoid = av.length > 1 ? av.slice(0, -1).join(", ") + " and " + av[av.length - 1] : av[0] || "";
    return { tone, words, why, sw, summary, contrast, avoid };
  }
  function suits(colorName, p) {
    const pal = palette(p);
    if (!pal) return null;
    const hit = colorName.toLowerCase().split(/\s+/).find((w) => pal.words.has(w));
    return hit ? pal.why[hit] : false;
  }
  const swatchRow = (sw) => `<div class="ai-swatches">${sw.map(([hex, n]) => `<span><i style="background:${hex}"></i>${n}</span>`).join("")}</div>`;

  /* ---------- Form ---------- */
  let dlg;
  function open() {
    if (!dlg) { dlg = document.createElement("dialog"); dlg.className = "sheet sheet-bag"; dlg.id = "ff-profile-dlg"; dlg.setAttribute("aria-labelledby", "pf-title"); document.body.append(dlg);
      dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); }
    const p = get() || {};
    const group = (name, legend, hint, kind) => `
      <fieldset class="pf-group">
        <legend>${legend}</legend>${hint ? `<p class="filter-hint">${hint}</p>` : ""}
        <div class="${kind === "swatch" ? "pf-swatches" : "pf-options"}">
          ${OPTS[name].map(([v, l, x]) => kind === "swatch"
            ? `<label class="pf-swatch"><input type="radio" name="${name}" value="${v}"${p[name] === v ? " checked" : ""}><i style="background:${x}"></i><span>${l}</span></label>`
            : `<label class="option pf-option"><input type="radio" name="${name}" value="${v}"${p[name] === v ? " checked" : ""}><span><b>${l}</b>${x}</span></label>`).join("")}
        </div>
      </fieldset>`;
    dlg.innerHTML = `
      <form class="sheet-inner profile-sheet" novalidate>
        <button type="button" class="sheet-close" data-close aria-label="Close">×</button>
        <h2 id="pf-title">Your style profile</h2>
        <p class="lede">Tell us about your colouring and we’ll suggest the colours that suit you best.</p>
        ${group("skin", "Skin tone", "", "swatch")}
        ${group("undertone", "Undertone", "Look at the veins on your wrist in daylight.", "option")}
        ${group("eyes", "Eye colour", "", "swatch")}
        ${group("hair", "Hair colour", "", "swatch")}
        <p class="filter-hint">In the app, skin tone and undertone are read from your body scan. In this demo, your answers stay in this browser only.</p>
        <button type="submit" class="btn btn-tape">Save my profile</button>
      </form>`;
    const form = dlg.querySelector("form");
    form.querySelector("[data-close]").addEventListener("click", () => dlg.close());
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      form.querySelectorAll(".field-error").forEach((n) => n.remove());
      const out = {}; let first = null;
      ["skin", "undertone", "eyes", "hair"].forEach((k) => {
        const v = form.querySelector(`input[name="${k}"]:checked`);
        if (v) out[k] = v.value;
        else { const fs = form.querySelector(`input[name="${k}"]`).closest("fieldset"); fs.insertAdjacentHTML("beforeend", `<span class="field-error">Choose one option.</span>`); first = first || fs.querySelector("input"); }
      });
      if (first) { first.focus(); return; }
      set(out);
      const pal = palette(out);
      form.innerHTML = `
        <button type="button" class="sheet-close" data-close aria-label="Close">×</button>
        <h2 id="pf-title">Profile saved</h2>
        <p>${pal.summary}. Your best colours:</p>
        ${swatchRow(pal.sw)}
        <p>${pal.contrast}</p>
        <p class="filter-hint">The shop and the AI stylist now use these colours in their suggestions.</p>
        <button type="button" class="btn" data-close>Done</button>`;
      form.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => dlg.close()));
    });
    dlg.showModal();
  }
  document.addEventListener("click", (e) => { if (e.target.closest("[data-open-profile]")) open(); });

  Object.assign(window.FF, { profile: get, openProfile: open, palette, suits, swatchRow });
})();
