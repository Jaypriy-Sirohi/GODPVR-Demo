/* ============================================================
   GODPVR — Shared engine: shell, cart, helpers, animations
   ============================================================ */

/* ---------- product visual (real photo or SVG art) ---------- */
function prodArtSVG(p, idSuffix) {
  const a = p.art || { c1: "#1b3a4b", c2: "#3fa37c", glyph: "🌿", shape: "bottle" };
  const gid = "g_" + p.id.replace(/[^a-z0-9]/g, "") + (idSuffix || "");
  let shape = "";
  if (a.shape === "bottle") {
    shape = `
      <rect x="78" y="22" width="44" height="26" rx="6" fill="#0b1320"/>
      <rect x="74" y="44" width="52" height="10" rx="5" fill="url(#${gid})" opacity=".7"/>
      <path d="M80 54 C66 76 60 92 60 116 v44 a14 14 0 0 0 14 14 h52 a14 14 0 0 0 14-14 v-44 c0-24-6-40-20-62 z" fill="url(#${gid})"/>
      <rect x="68" y="104" width="64" height="48" rx="10" fill="rgba(255,255,255,.92)"/>
      <text x="100" y="124" text-anchor="middle" font-size="17">${a.glyph}</text>
      <text x="100" y="143" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0b1320" font-family="sans-serif">GODPVR</text>
      <ellipse cx="84" cy="78" rx="6" ry="16" fill="rgba(255,255,255,.35)" transform="rotate(-14 84 78)"/>`;
  } else if (a.shape === "jar") {
    shape = `
      <rect x="62" y="30" width="76" height="22" rx="8" fill="#0b1320"/>
      <rect x="58" y="50" width="84" height="118" rx="20" fill="url(#${gid})"/>
      <rect x="68" y="78" width="64" height="58" rx="10" fill="rgba(255,255,255,.92)"/>
      <text x="100" y="103" text-anchor="middle" font-size="19">${a.glyph}</text>
      <text x="100" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0b1320" font-family="sans-serif">GODPVR</text>
      <ellipse cx="74" cy="92" rx="5" ry="22" fill="rgba(255,255,255,.3)" transform="rotate(-10 74 92)"/>`;
  } else if (a.shape === "pouch") {
    shape = `
      <path d="M58 52 h84 l8 100 a16 16 0 0 1-16 18 H66 a16 16 0 0 1-16-18 z" fill="url(#${gid})"/>
      <rect x="58" y="40" width="84" height="16" rx="6" fill="#0b1320"/>
      <rect x="70" y="86" width="60" height="54" rx="10" fill="rgba(255,255,255,.92)"/>
      <text x="100" y="110" text-anchor="middle" font-size="18">${a.glyph}</text>
      <text x="100" y="129" text-anchor="middle" font-size="9" font-weight="700" fill="#0b1320" font-family="sans-serif">GODPVR</text>`;
  } else if (a.shape === "cloth") {
    shape = `
      <path d="M70 48 l30-14 30 14 22 18-14 18-10-8 v82 a10 10 0 0 1-10 10 H72 a10 10 0 0 1-10-10 V76 l-10 8-14-18 z" fill="url(#${gid})"/>
      <path d="M86 40 a14 12 0 0 0 28 0" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="4"/>
      <text x="100" y="118" text-anchor="middle" font-size="20">${a.glyph}</text>`;
  } else { /* box */
    shape = `
      <rect x="52" y="62" width="96" height="96" rx="16" fill="url(#${gid})"/>
      <rect x="52" y="62" width="96" height="30" rx="14" fill="rgba(0,0,0,.25)"/>
      <rect x="66" y="100" width="68" height="44" rx="9" fill="rgba(255,255,255,.92)"/>
      <text x="100" y="121" text-anchor="middle" font-size="16">${a.glyph}</text>
      <text x="100" y="137" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0b1320" font-family="sans-serif">GODPVR</text>`;
  }
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-label="${p.name}">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${a.c2}"/><stop offset="1" stop-color="${a.c1}"/>
    </linearGradient></defs>${shape}</svg>`;
}

function prodVisual(p, suffix) {
  const art = p.art || {};
  const bg = `style="--a1:${art.c1 || "#0c1622"};--a2:${(art.c2 || "#23445a") + "33"}"`;
  if (p.img) {
    return `<div class="vis artbg" ${bg}><img src="${p.img}" alt="${p.name}" loading="lazy"
      onerror="this.outerHTML=prodArtSVG(getProduct('${p.id}'),'${suffix || "f"}')"></div>`;
  }
  return `<div class="vis artbg" ${bg}>${prodArtSVG(p, suffix)}</div>`;
}

function starStr(r) {
  const full = Math.round(r);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

/* ---------- product card ---------- */
function productCard(p, delay) {
  return `
  <article class="pcard rv ${delay ? "d" + delay : ""}">
    <a href="product.html?id=${p.id}" aria-label="${p.name}">
      <span class="badge">${p.badge || ""}</span>
      <span class="off">-${discount(p)}%</span>
      ${prodVisual(p)}
    </a>
    <div class="body">
      <a href="product.html?id=${p.id}"><h3>${p.name}</h3></a>
      <div class="sub">${p.sub}</div>
      <div class="stars">${starStr(p.rating)} <b>${p.rating}</b></div>
      <div class="prow"><span class="pp">${fmt(p.price)}</span><span class="mm">${fmt(p.mrp)}</span></div>
      ${p.est ? `<div class="est-note">*Indicative price — confirmed on order</div>` : ""}
      <div class="acts">
        <button class="btn btn-pri btn-sm" onclick="Cart.add('${p.id}',1)">Add to Cart</button>
        <a class="btn btn-ghost btn-sm" href="product.html?id=${p.id}">View</a>
      </div>
    </div>
  </article>`;
}

/* ============================================================
   CART (localStorage)
   ============================================================ */
const Cart = {
  KEY: "godpvr_cart_v1",
  get() { try { return JSON.parse(localStorage.getItem(this.KEY)) || {}; } catch (e) { return {}; } },
  save(c) { localStorage.setItem(this.KEY, JSON.stringify(c)); this.renderBubble(); this.renderDrawer(); },
  add(id, n) {
    const c = this.get(); c[id] = (c[id] || 0) + (n || 1); this.save(c);
    const p = getProduct(id);
    toast(`<span class="tick">✓</span> <b>${p ? p.name : "Item"}</b>&nbsp;added to cart`);
    this.openDrawer();
  },
  set(id, n) { const c = this.get(); if (n <= 0) delete c[id]; else c[id] = n; this.save(c); },
  remove(id) { const c = this.get(); delete c[id]; this.save(c); },
  clear() { this.save({}); },
  count() { const c = this.get(); return Object.values(c).reduce((a, b) => a + b, 0); },
  total() {
    const c = this.get();
    return Object.entries(c).reduce((s, [id, n]) => { const p = getProduct(id); return p ? s + p.price * n : s; }, 0);
  },
  lines() {
    return Object.entries(this.get()).map(([id, n]) => ({ p: getProduct(id), n })).filter(l => l.p);
  },
  renderBubble() {
    document.querySelectorAll(".cart-bub").forEach(el => {
      const n = this.count();
      el.textContent = n; el.style.display = n ? "grid" : "none";
    });
  },
  openDrawer() {
    const d = document.getElementById("cart-drawer"), v = document.getElementById("drawer-veil");
    if (!d || !v) return;
    d.classList.add("open"); v.classList.add("open");
    document.body.style.overflow = "hidden";
  },
  closeDrawer() {
    const d = document.getElementById("cart-drawer"), v = document.getElementById("drawer-veil");
    if (!d || !v) return;
    d.classList.remove("open"); v.classList.remove("open");
    document.body.style.overflow = "";
  },
  renderDrawer() {
    const box = document.getElementById("cd-items"); if (!box) return;
    const lines = this.lines();
    if (!lines.length) {
      box.innerHTML = `<div class="cd-empty"><div class="big">🛒</div>Your cart is empty<br><a class="btn btn-pri btn-sm mt2" href="shop.html">Shop Now</a></div>`;
    } else {
      box.innerHTML = lines.map(({ p, n }) => `
        <div class="ci">
          <div class="th artbg" style="--a1:${p.art?.c1};--a2:${p.art?.c2}33">
            ${p.img ? `<img src="${p.img}" alt="" onerror="this.replaceWith(document.createTextNode('${p.art?.glyph || "🛍️"}'))">` : (p.art?.glyph || "🛍️")}
          </div>
          <div>
            <h4>${p.name}</h4>
            <div class="pr">${fmt(p.price)} × ${n} = <b>${fmt(p.price * n)}</b></div>
            <div class="rm" onclick="Cart.remove('${p.id}')">Remove</div>
          </div>
          <div class="qty">
            <button onclick="Cart.set('${p.id}',${n - 1})">−</button><span>${n}</span><button onclick="Cart.set('${p.id}',${n + 1})">+</button>
          </div>
        </div>`).join("");
    }
    const sub = this.total();
    const left = Math.max(0, CONFIG.freeShipMin - sub);
    const pct = Math.min(100, (sub / CONFIG.freeShipMin) * 100);
    const foot = document.getElementById("cd-foot");
    if (foot) foot.innerHTML = lines.length ? `
      <div class="free-bar"><i style="width:${pct}%"></i></div>
      <div class="free-note">${left > 0 ? `Add ${fmt(left)} more to unlock <b>FREE delivery</b> 🚚` : `🎉 FREE Home Delivery unlocked!`}</div>
      <div class="cd-row"><span>Subtotal</span><span>${fmt(sub)}</span></div>
      <div class="cd-row"><span>Delivery</span><span>${left > 0 ? "At checkout" : "FREE"}</span></div>
      <div class="cd-row total"><span>Total</span><b>${fmt(sub)}</b></div>
      <a class="btn btn-pri" href="cart.html">Checkout →</a>
      <button class="btn btn-wa" onclick="waOrder()">🟢 Order on WhatsApp</button>` : "";
  }
};

/* ---------- WhatsApp order ---------- */
function waText() {
  const lines = Cart.lines();
  let t = `🛍️ *GODPVR Order*%0A%0A`;
  lines.forEach(({ p, n }, i) => { t += `${i + 1}. ${encodeURIComponent(p.name)} × ${n} — ${encodeURIComponent(fmt(p.price * n))}%0A`; });
  t += `%0A*Total: ${encodeURIComponent(fmt(Cart.total()))}*%0A%0APlease confirm my order.`;
  return t;
}
function waOrder() {
  if (!Cart.count()) { toast("Your cart is empty — add some products first"); return; }
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${waText()}`, "_blank");
}
function waBuyNow(id) {
  const p = getProduct(id);
  const t = `🛍️ *GODPVR Order*%0A%0A${encodeURIComponent(p.name)} × 1 — ${encodeURIComponent(fmt(p.price))}%0A%0APlease confirm my order.`;
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${t}`, "_blank");
}

/* ---------- toast ---------- */
let toastTimer;
function toast(html) {
  let t = document.getElementById("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
  t.innerHTML = html;
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ============================================================
   SHELL (header / footer / drawer) — injected on every page
   ============================================================ */
function buildShell(active) {
  const header = `
  <div class="wrap nav">
    <a class="logo" href="index.html">
      <span class="mark">G</span>
      <span>GODPVR<small>NUTRITION & WELLNESS</small></span>
    </a>
    <nav class="links" id="navlinks">
      ${[
      ["index.html", "Home"], ["shop.html", "Shop"], ["services.html", "Services"],
      ["offers.html", "Offers"], ["about.html", "About"], ["contact.html", "Contact"]
    ].map(([h, l]) => `<a href="${h}" class="${active === h ? "on" : ""}">${l}</a>`).join("")}
    </nav>
    <div class="nav-acts">
      <button class="icon-btn" onclick="Cart.openDrawer()" aria-label="Cart">🛒<span class="bub cart-bub" style="display:none">0</span></button>
      <button class="icon-btn burger" id="burger" aria-label="Menu">☰</button>
    </div>
  </div>`;

  const footer = `
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <a class="logo" href="index.html"><span class="mark">G</span><span>GODPVR<small>NUTRITION & WELLNESS</small></span></a>
        <p>${CONFIG.company} — premium natural supplements, wellness products and multi-category essentials. Good health starts from within.</p>
        <div class="socials">
          <a href="${CONFIG.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">f</a>
          <a href="${CONFIG.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">◎</a>
          <a href="${CONFIG.social.youtube}" target="_blank" rel="noopener" aria-label="YouTube">▶</a>
        </div>
      </div>
      <div>
        <h4>Shop</h4>
        <a href="shop.html?cat=juices">Juices</a>
        <a href="shop.html?cat=capsules">Capsules</a>
        <a href="shop.html?cat=wellness">My Energy Prash</a>
        <a href="shop.html?cat=grocery">Grocery</a>
        <a href="shop.html?cat=food">Vegan Food</a>
        <a href="shop.html?cat=cloths">Cloths</a>
      </div>
      <div>
        <h4>Company</h4>
        <a href="about.html">About Us</a>
        <a href="services.html">Our Services</a>
        <a href="services.html#plans">Distributorship</a>
        <a href="offers.html">Announcements</a>
        <a href="contact.html">Contact Us</a>
      </div>
      <div>
        <h4>Stay Updated</h4>
        <p class="muted" style="font-size:.88rem">Subscribe for offers and new-launch updates.</p>
        <form class="newsletter" onsubmit="event.preventDefault();toast('<span class=tick>✓</span> Subscribed! Thank you 🌿');this.reset()">
          <input type="email" required placeholder="Email address">
          <button class="btn btn-pri btn-sm" type="submit">Join</button>
        </form>
        <p class="dim" style="font-size:.82rem;margin-top:16px">📍 ${CONFIG.address}<br>✉️ ${CONFIG.email}</p>
      </div>
    </div>
    <div class="foot-bottom">
      <span>© 2024–${new Date().getFullYear()} ${CONFIG.brand} • ${CONFIG.company}</span>
      <span><a href="policies.html">Disclaimer</a> · <a href="policies.html#terms">Terms & Conditions</a> · <a href="policies.html#refund">Return & Refund</a> · <a href="policies.html#privacy">Privacy Policy</a></span>
    </div>
  </div>`;

  const drawer = `
  <div id="drawer-veil" onclick="Cart.closeDrawer()"></div>
  <aside id="cart-drawer" aria-label="Shopping cart">
    <div class="cd-head"><h3>🛒 Your Cart</h3><button class="icon-btn" onclick="Cart.closeDrawer()">✕</button></div>
    <div class="cd-items" id="cd-items"></div>
    <div class="cd-foot" id="cd-foot"></div>
  </aside>
  <a class="wa-float" href="https://wa.me/${CONFIG.whatsapp}?text=Hi%20GODPVR!%20I%20would%20like%20to%20know%20more%20about%20your%20products." target="_blank" rel="noopener" aria-label="WhatsApp">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="#063b1c"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.4 14.1c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.2-3.4-.7-2.8-1.2-4.7-4-4.8-4.2-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.4.7-.4h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.6c-.1.2-.2.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.2.4-.3.7-.2l2 1c.3.1.5.2.5.4.1.1.1.6-.2 1.2z"/></svg>
  </a>`;

  const h = document.querySelector("header.site"); if (h) h.innerHTML = header;
  const f = document.querySelector("footer.site"); if (f) f.innerHTML = footer;
  document.body.insertAdjacentHTML("beforeend", drawer);

  /* burger */
  const bg = document.getElementById("burger");
  if (bg) bg.onclick = () => document.getElementById("navlinks").classList.toggle("open");

  /* solid header on scroll */
  const onScroll = () => h && h.classList.toggle("solid", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  Cart.renderBubble(); Cart.renderDrawer();
}

/* ---------- reveal on scroll ---------- */
function initReveals() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".rv").forEach(el => io.observe(el));
}

/* ---------- custom cursor ---------- */
function initCursor() {
  if (matchMedia("(pointer:coarse)").matches) return;
  const dot = document.createElement("div"); dot.className = "cursor-dot";
  const ring = document.createElement("div"); ring.className = "cursor-ring";
  document.body.append(dot, ring);
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
  addEventListener("mousemove", e => {
    x = e.clientX; y = e.clientY;
    dot.style.left = x + "px"; dot.style.top = y + "px";
    const t = e.target.closest("a,button,.chip,.pcard,summary,input,select,textarea,.payopt");
    ring.classList.toggle("hov", !!t);
  });
  (function loop() {
    rx += (x - rx) * .16; ry += (y - ry) * .16;
    ring.style.left = rx + "px"; ring.style.top = ry + "px";
    requestAnimationFrame(loop);
  })();
}

/* ---------- preloader ---------- */
function initLoader() {
  const l = document.getElementById("loader"); if (!l) return;
  const bar = l.querySelector(".l-bar i"), pct = l.querySelector(".l-pct");
  let p = 0;
  const iv = setInterval(() => {
    p = Math.min(100, p + Math.random() * 17 + 5);
    bar.style.width = p + "%"; pct.textContent = Math.floor(p) + "%";
    if (p >= 100) { clearInterval(iv); setTimeout(() => l.classList.add("done"), 250); }
  }, 110);
}

/* ---------- boot ---------- */
function boot(active) {
  buildShell(active);
  initLoader();
  initCursor();
  requestAnimationFrame(() => requestAnimationFrame(initReveals));
}
