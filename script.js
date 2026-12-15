const phone = "27681931776";

const PF_SITE = "https://testycalls420-art.github.io/";
const PRICES = {
  "Pullover Hoodie": 405, "Zip-Up Hoodie": 440, "Oversized Hoodie": 475,
  "Joggers": 305, "Straight Fit Pants": 305, "Wide Leg Pants": 325,
  "Relaxed Cargo": 370, "Slim Cargo": 370, "Baggy Cargo": 390,
  "Oversized Boxy Tee": 200, "Classic Crew Neck Tee": 170, "Long Sleeve Tee": 215
};

const colours = [
  { name: "Black", hex: "#111111", logo: "truthless-logo-white.png" },
  { name: "Dark Blue", hex: "#12203f", logo: "truthless-logo-white.png" },
  { name: "Dark Red", hex: "#5c0f16", logo: "truthless-logo-white.png" },
  { name: "Grey", hex: "#6e6e6e", logo: "truthless-logo-white.png" },
  { name: "Beige", hex: "#d8c8a8", logo: "truthless-logo-black.png" }
];

const categories = [
  { title: "Hoodies", styles: ["Pullover Hoodie", "Zip-Up Hoodie", "Oversized Hoodie"] },
  { title: "Pants", styles: ["Joggers", "Straight Fit Pants", "Wide Leg Pants"] },
  { title: "Cargo Pants", styles: ["Relaxed Cargo", "Slim Cargo", "Baggy Cargo"] },
  { title: "T-Shirts", styles: ["Oversized Boxy Tee", "Classic Crew Neck Tee", "Long Sleeve Tee"] }
];

const modal = document.getElementById("modal");
const mBox = document.getElementById("mBox");
const mName = document.getElementById("mName");
const mColour = document.getElementById("mColour");
const mDots = document.getElementById("mDots");
const mSize = document.getElementById("mSize");
const mOrder = document.getElementById("mOrder");
const mainGrid = document.getElementById("mainGrid");
const views = document.getElementById("views");
const marks = document.querySelectorAll("#shop .mark");

function hideAllViews() { document.querySelectorAll(".cat-view").forEach(v => v.style.display = "none"); }

const collectionsCard = document.createElement("div");
collectionsCard.className = "tab-card";
collectionsCard.innerHTML = '<div class="img"><img src="truthless-logo-white.png" alt=""></div><h3>Collections</h3><p class="view">View all &rarr;</p>';
mainGrid.appendChild(collectionsCard);

const typesView = document.createElement("div");
typesView.className = "cat-view";
typesView.innerHTML =
  '<button class="btn back">&larr; Back to Mark 1</button>' +
  '<h3 class="mark-title">TruthLess Mark 1 - Collections</h3>' +
  '<div class="grid" id="typesGrid"></div>';
views.appendChild(typesView);
const typesGrid = typesView.querySelector("#typesGrid");

collectionsCard.addEventListener("click", () => {
  marks.forEach(m => m.style.display = "none");
  typesView.style.display = "block";
  document.getElementById("shop").scrollIntoView();
});
typesView.querySelector(".back").addEventListener("click", () => {
  typesView.style.display = "none";
  marks.forEach(m => m.style.display = "");
  document.getElementById("shop").scrollIntoView();
});

categories.forEach(cat => {
  const tab = document.createElement("div");
  tab.className = "tab-card";
  tab.innerHTML = '<div class="img"><img src="' + ({"Hoodies":"images/clothing/hoodie.svg","Cargo Pants":"images/clothing/cargo.svg","T-Shirts":"images/clothing/tee.svg"}[cat.title] || "truthless-logo-white.png") + '" alt=""></div><h3>' + cat.title + '</h3><p class="view">View 3 styles &rarr;</p>';
  typesGrid.appendChild(tab);

  const view = document.createElement("div");
  view.className = "cat-view";
  view.innerHTML =
    '<button class="btn back">&larr; Back to Mark 1</button>' +
    '<h3 class="mark-title">TruthLess Mark 1 - ' + cat.title + '</h3>' +
    '<div class="grid">' +
    cat.styles.map(s => '<div class="card"><div class="img"><img src="images/clothing/' + s.toLowerCase().replace(/[^a-z0-9]+/g,'-') + '.svg" alt=""></div><h3>' + s + '</h3><div class="swatches"></div></div>').join("") +
    '</div>';
  views.appendChild(view);

  tab.addEventListener("click", () => {
    typesView.style.display = "none";
    view.style.display = "block";
    document.getElementById("shop").scrollIntoView();
  });
  view.querySelector(".back").textContent = "\u2190 Back to Collections";
  view.querySelector(".back").addEventListener("click", () => {
    view.style.display = "none";
    typesView.style.display = "block";
    document.getElementById("shop").scrollIntoView();
  });
});

function tlPaint(box, c) {
  const pic = box.querySelector("img");
  const src = pic ? (pic.getAttribute("src") || "") : "";
  if (src.indexOf("images/clothing/") !== 0) return false;
  const base = src.replace(/\.svg$/, "").split("--")[0];
  box.style.background = "#111";
  pic.src = base + "--" + c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".svg";
  return true;
}
function paint(box, c) { if (tlPaint(box, c)) return;
  box.style.background = c.hex;
  const pic = box.querySelector("img"); if (!(pic.getAttribute("src") || "").startsWith("images/clothing/")) pic.src = c.logo;
}

function makeDots(container, onPick) {
  colours.forEach(c => {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.title = c.name;
    dot.style.background = c.hex;
    dot.onclick = e => { e.stopPropagation(); onPick(c); };
    container.appendChild(dot);
  });
}

function updateOrder() {
  mOrder.removeAttribute("href");
  mOrder.removeAttribute("target");
  const price = PRICES[mName.textContent];
  mOrder.textContent = price ? "Pay R" + price : "Coming soon";
  mOrder.classList.toggle("disabled", !price);
}

function openModal(card) {
  mName.textContent = card.querySelector("h3").textContent;
  mDots.innerHTML = "";
  const start = colours.find(c => c.name === card.dataset.colour) || colours[0];
  mColour.textContent = start.name;
  paint(mBox, start);
  makeDots(mDots, c => {
    paint(mBox, c);
    paint(card.querySelector(".img"), c);
    card.dataset.colour = c.name;
    mColour.textContent = c.name;
    updateOrder();
  });
  updateOrder();
  modal.classList.add("open");
}

document.querySelectorAll(".card").forEach(card => {
  const box = card.querySelector(".img");
  const swatches = card.querySelector(".swatches");
  card.dataset.colour = "Black";
  makeDots(swatches, c => { paint(box, c); card.dataset.colour = c.name; });
  paint(box, colours[0]);
  card.addEventListener("click", () => openModal(card));
});

mSize.addEventListener("change", updateOrder);
document.getElementById("mClose").onclick = () => modal.classList.remove("open");
modal.addEventListener("click", e => { if (e.target === modal) modal.classList.remove("open"); });
updateOrder();

function tlOrderNumber() {
  var d = new Date();
  var ds = d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2);
  return 'TL-' + ds + '-' + Math.floor(1000 + Math.random() * 9000);
}

const WORKER = "https://fancy-darkness-cb50.testycalls420.workers.dev";
document.addEventListener('click', async function (e) {
  var btn = e.target.closest ? e.target.closest('#mOrder') : null;
  if (!btn) { return; }
  e.preventDefault();
  if (!PRICES[mName.textContent]) { return; }
  var res = await fetch(WORKER, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: mName.textContent, colour: mColour.textContent, size: mSize.value })
  });
  if (!res.ok) { alert('Could not start payment'); return; }
  var fields = await res.json();
  var f = document.createElement('form');
  f.method = 'POST';
  f.action = 'https://www.payfast.co.za/eng/process';
  Object.keys(fields).forEach(function (k) {
    var i = document.createElement('input');
    i.type = 'hidden'; i.name = k; i.value = fields[k];
    f.appendChild(i);
  });
  document.body.appendChild(f);
  f.submit();
}, true);

/* TL-FLOATERS: small trident logos drifting in the background, sized to the screen */
(function () {
  var box = document.getElementById('tlFloaters');
  if (!box) { return; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function build() {
    box.innerHTML = '';
    var w = window.innerWidth, h = window.innerHeight;
    var count = Math.max(8, Math.min(30, Math.round((w * h) / 55000)));
    var big = Math.max(34, Math.min(80, w / 14));
    for (var i = 0; i < count; i++) {
      var img = document.createElement('img');
      img.src = 'truthless-logo-white.png';
      img.alt = '';
      img.style.width = rnd(big * 0.5, big) + 'px';
      img.style.left = rnd(0, 95) + '%';
      img.style.top = rnd(0, 95) + '%';
      img.style.animationDuration = rnd(14, 30) + 's, ' + rnd(20, 50) + 's';
      img.style.animationDelay = '-' + rnd(0, 20) + 's, -' + rnd(0, 30) + 's';
      box.appendChild(img);
    }
  }
  var timer = null;
  window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(build, 250); });
  window.addEventListener('orientationchange', function () { setTimeout(build, 300); });
  build();
})();
/* TL-BLINK: the hooded figure blinks 10 seconds after load, then at random times */
(function () {
  var svg = document.querySelector('.wallscene svg');
  if (!svg) { return; }
  var NS = 'http://www.w3.org/2000/svg';
  var lids = [238, 282].map(function (x) {
    var e = document.createElementNS(NS, 'ellipse');
    e.setAttribute('cx', x);
    e.setAttribute('cy', 134);
    e.setAttribute('rx', 24);
    e.setAttribute('ry', 20);
    e.setAttribute('fill', '#0e0e12');
    e.style.transformBox = 'fill-box';
    e.style.transformOrigin = '50% 0%';
    e.style.transform = 'scaleY(0)';
    e.setAttribute('stroke-width', '0');
    e.style.pointerEvents = 'none';
    svg.appendChild(e);
    return e;
  });
  function blink() {
    lids.forEach(function (l) { l.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)', offset: 0.35 }, { transform: 'scaleY(1)', offset: 0.6 }, { transform: 'scaleY(0)' }], { duration: 320, easing: 'ease-in-out' }); });
    /* lids reopen by themselves when the animation ends */
  }
  function later() {
    blink();
    setTimeout(later, 6000 + Math.random() * 8000);
  }
  setTimeout(later, 10000);
})();

/* TL-SHOP: wishlist, cart, pre-purchase */
(function () {
  function load(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } }
  function store(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (text) { e.textContent = text; } return e; }
  var wish = load('tlWish'), cart = load('tlCart'), mode = 'cart';

  var icons = el('div'); icons.id = 'tlIcons';
  icons.innerHTML = '<button id="tlWishBtn" type="button" title="Wishlist">&#9825; <span id="tlWishN">0</span></button><button id="tlCartBtn" type="button" title="Cart">&#128722; <span id="tlCartN">0</span></button>';
  (document.querySelector('nav') || document.body).appendChild(icons);

  var panel = el('div'); panel.id = 'tlShop';
  panel.innerHTML = '<div id="tlShopBox"><button id="tlShopX" type="button">&times;</button><h3 id="tlShopTitle"></h3><div id="tlShopList"></div><div id="tlShopFoot"></div></div>';
  document.body.appendChild(panel);
  var list = panel.querySelector('#tlShopList'), title = panel.querySelector('#tlShopTitle'), foot = panel.querySelector('#tlShopFoot');

  function counts() {
    document.getElementById('tlWishN').textContent = wish.length;
    document.getElementById('tlCartN').textContent = cart.length;
    document.querySelectorAll('.tlHeart').forEach(function (h) {
      var on = wish.indexOf(h.dataset.name) > -1;
      h.classList.toggle('on', on);
      h.innerHTML = on ? '&#9829;' : '&#9825;';
    });
  }
  function toggleWish(name) {
    var i = wish.indexOf(name);
    if (i > -1) { wish.splice(i, 1); } else { wish.push(name); }
    store('tlWish', wish); counts();
    if (panel.classList.contains('open') && mode === 'wish') { render(); }
  }
  function openByName(name) {
    var cards = document.querySelectorAll('.card');
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].querySelector('h3').textContent === name) { cards[i].click(); return; }
    }
  }
  async function pay(it) {
    var res = await fetch(WORKER, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: it.name, colour: it.colour, size: it.size }) });
    if (!res.ok) { alert('Could not start payment'); return; }
    var fields = await res.json();
    var f = document.createElement('form'); f.method = 'POST'; f.action = 'https://www.payfast.co.za/eng/process';
    Object.keys(fields).forEach(function (k) {
      var i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = fields[k]; f.appendChild(i);
    });
    document.body.appendChild(f); f.submit();
  }
  function render() {
    list.innerHTML = ''; foot.innerHTML = '';
    if (mode === 'wish') {
      title.textContent = 'Wishlist';
      if (!wish.length) { list.appendChild(el('p', '', 'Nothing here yet. Tap a heart on any item.')); }
      wish.forEach(function (name) {
        var row = el('div', 'tlRow'); row.appendChild(el('span', '', name));
        var v = el('button', 'btn', 'View'); v.type = 'button';
        v.onclick = function () { panel.classList.remove('open'); openByName(name); };
        var r = el('button', 'btn', 'Remove'); r.type = 'button';
        r.onclick = function () { toggleWish(name); };
        row.appendChild(v); row.appendChild(r); list.appendChild(row);
      });
    } else {
      title.textContent = 'Pre-purchase';
      var total = 0;
      if (!cart.length) { list.appendChild(el('p', '', 'Your cart is empty.')); }
      cart.forEach(function (it, i) {
        total += it.price;
        var row = el('div', 'tlRow'); row.appendChild(el('span', '', it.name + ' - ' + it.colour + ' - ' + it.size + ' - R' + it.price));
        var p = el('button', 'btn', 'Pay'); p.type = 'button';
        p.onclick = function () { pay(it); };
        var r = el('button', 'btn', 'Remove'); r.type = 'button';
        r.onclick = function () { cart.splice(i, 1); store('tlCart', cart); counts(); render(); };
        row.appendChild(p); row.appendChild(r); list.appendChild(row);
      });
      if (cart.length) { foot.textContent = 'Total: R' + total; }
    }
  }

  document.querySelectorAll('.card').forEach(function (c) {
    var h = el('span', 'tlHeart'); h.dataset.name = c.querySelector('h3').textContent;
    h.onclick = function (e) { e.stopPropagation(); toggleWish(h.dataset.name); };
    c.querySelector('.img').appendChild(h);
  });

  var add = el('button', 'btn', 'Add to cart'); add.type = 'button';
  var wb = el('button', 'btn', 'Wishlist'); wb.type = 'button';
  mOrder.insertAdjacentElement('afterend', wb);
  mOrder.insertAdjacentElement('afterend', add);
  add.onclick = function () {
    var name = mName.textContent, price = PRICES[name];
    if (!price) { return; }
    cart.push({ name: name, colour: mColour.textContent, size: mSize.value, price: price });
    store('tlCart', cart); counts();
    add.textContent = 'Added!'; setTimeout(function () { add.textContent = 'Add to cart'; }, 1200);
  };
  wb.onclick = function () { toggleWish(mName.textContent); };

  document.getElementById('tlWishBtn').onclick = function () { mode = 'wish'; render(); panel.classList.add('open'); };
  document.getElementById('tlCartBtn').onclick = function () { mode = 'cart'; render(); panel.classList.add('open'); };
  panel.querySelector('#tlShopX').onclick = function () { panel.classList.remove('open'); };
  panel.addEventListener('click', function (e) { if (e.target === panel) { panel.classList.remove('open'); } });
  counts();
})();

/* TL-AUTH: Google sign-in */
(function () {
  var cfg = { apiKey: "AIzaSyAQnlk77D_xzGLa66voOpy_Mn78Ok8f1vw", authDomain: "truthless-8cce3.firebaseapp.com", projectId: "truthless-8cce3", appId: "1:87935425779:web:88eb027cb721922590eb86" };
  function loadJs(src, cb) { var s = document.createElement('script'); s.src = src; s.onload = cb; document.head.appendChild(s); }
  var base = 'https://www.gstatic.com/firebasejs/10.12.2/';
  var box = document.createElement('div'); box.id = 'tlAuth';
  box.innerHTML = '<button id="tlSignIn" type="button">Sign in with Google</button><div id="tlUser" style="display:none"><img id="tlPic" alt=""><span id="tlName"></span><button id="tlOut" type="button">Sign out</button></div>';
  (document.querySelector('nav') || document.body).appendChild(box);
  loadJs(base + 'firebase-app-compat.js', function () {
    loadJs(base + 'firebase-auth-compat.js', function () {
      firebase.initializeApp(cfg);
      var auth = firebase.auth();
      document.getElementById('tlSignIn').onclick = function () {
        auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(function (e) { alert('Sign-in failed: ' + e.message); });
      };
      document.getElementById('tlOut').onclick = function () { auth.signOut(); };
      auth.onAuthStateChanged(function (u) {
        document.getElementById('tlSignIn').style.display = u ? 'none' : '';
        document.getElementById('tlUser').style.display = u ? 'flex' : 'none';
        if (u) {
          document.getElementById('tlName').textContent = u.displayName || u.email;
          document.getElementById('tlPic').src = u.photoURL || '';
        }
        window.tlUser = u;
      });
    });
  });
})();


