const phone = "27681931776";

const PF_SITE = "https://testycalls420-art.github.io/";
const PRICES = {
  "Pullover Hoodie": 600, "Zip-Up Hoodie": 650, "Oversized Hoodie": 700,
  "Joggers": 450, "Straight Fit Pants": 450, "Wide Leg Pants": 480,
  "Relaxed Cargo": 550, "Slim Cargo": 550, "Baggy Cargo": 580,
  "Oversized Boxy Tee": 300, "Classic Crew Neck Tee": 250, "Long Sleeve Tee": 320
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
  tab.innerHTML = '<div class="img"><img src="truthless-logo-white.png" alt=""></div><h3>' + cat.title + '</h3><p class="view">View 3 styles &rarr;</p>';
  typesGrid.appendChild(tab);

  const view = document.createElement("div");
  view.className = "cat-view";
  view.innerHTML =
    '<button class="btn back">&larr; Back to Mark 1</button>' +
    '<h3 class="mark-title">TruthLess Mark 1 - ' + cat.title + '</h3>' +
    '<div class="grid">' +
    cat.styles.map(s => '<div class="card"><div class="img"><img src="truthless-logo-white.png" alt=""></div><h3>' + s + '</h3><div class="swatches"></div></div>').join("") +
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

function paint(box, c) {
  box.style.background = c.hex;
  box.querySelector("img").src = c.logo;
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
/* TL-SPONSOR: sponsor slots open WhatsApp */
(function () {
  var link = 'https://wa.me/27681931776?text=' + encodeURIComponent('Hi truthless_rza, I want to put my logo or brand in a sponsor slot on TruthLess.');
  function go() { window.open(link, '_blank'); }
  var found = document.querySelectorAll('[class*="sponsor" i], [id*="sponsor" i]');
  if (!found.length) {
    found = [];
    document.querySelectorAll('div, span, a, li').forEach(function (el) {
      if (el.children.length === 0 && /sponsor/i.test(el.textContent)) { found.push(el); }
    });
  }
  Array.prototype.forEach.call(found, function (el) {
    el.style.cursor = 'pointer';
    el.setAttribute('role', 'link');
    el.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); go(); });
  });
})();