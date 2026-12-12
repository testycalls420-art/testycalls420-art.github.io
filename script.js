const phone = "27681931776";

const PF_ID = "20595377";
const PF_KEY = "ddd3aec0dac8d695572773ead6897d6a";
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

document.addEventListener('click', function (e) {
  var btn = e.target.closest ? e.target.closest('#mOrder') : null;
  if (!btn) { return; }
  e.preventDefault();
  var name = mName.textContent;
  var price = PRICES[name];
  if (!price) { return; }
  var item = name + ' - ' + mColour.textContent + ' - size ' + mSize.value;
  var f = document.createElement('form');
  f.method = 'POST';
  f.action = 'https://www.payfast.co.za/eng/process';
  var fields = {
    merchant_id: PF_ID,
    merchant_key: PF_KEY,
    return_url: PF_SITE,
    cancel_url: PF_SITE,
    m_payment_id: tlOrderNumber(),
    amount: price.toFixed(2),
    item_name: item
  };
  Object.keys(fields).forEach(function (k) {
    var i = document.createElement('input');
    i.type = 'hidden'; i.name = k; i.value = fields[k];
    f.appendChild(i);
  });
  document.body.appendChild(f);
  f.submit();
}, true);


(function () {
  if (!window.SC) { return; }
  var frame = document.getElementById('scPlayer');
  if (!frame) { return; }

  var SONGS = [
    { title: "Acid Tripping ft. At0m X", url: "https://soundcloud.com/toxic-spiter/acid-tripping-ft-at0m-x" }
  ];

  var css = document.createElement('style');
  css.textContent =
    '#musicBtn{display:none !important}' +
    '#tlLibBtn{position:fixed;bottom:18px;left:18px;z-index:40;width:48px;height:48px;border-radius:50%;background:#000;color:#fff;border:1px solid #555;font-size:1.3rem;cursor:pointer}' +
    '#tlLibBtn:hover{border-color:#fff}' +
    '#tlLib{position:fixed;bottom:78px;left:18px;z-index:40;width:260px;background:rgba(0,0,0,0.95);border:1px solid #555;padding:12px;text-align:left;display:none}' +
    '#tlLib.open{display:block}' +
    '#tlLibHead{display:flex;justify-content:space-between;letter-spacing:3px;text-transform:uppercase;font-size:0.7rem;color:#aaa;margin-bottom:8px}' +
    '#tlLibHead button{background:none;border:none;color:#fff;cursor:pointer;font-size:1rem}' +
    '#tlLibNow{font-size:0.85rem;margin-bottom:10px;min-height:1.2em}' +
    '#tlLibCtrl{display:flex;gap:8px;margin-bottom:10px}' +
    '#tlLibCtrl button{flex:1;padding:8px 0;background:#111;color:#fff;border:1px solid #555;cursor:pointer}' +
    '#tlLibList{list-style:none;margin:0;padding:0;max-height:160px;overflow-y:auto}' +
    '#tlLibList li{padding:7px 6px;font-size:0.8rem;color:#bbb;cursor:pointer;border-top:1px solid #222}' +
    '#tlLibList li:hover{color:#fff;background:#111}' +
    '#tlLibList li.on{color:#fff;background:#1a1a1a;border-left:2px solid #fff}';
  document.head.appendChild(css);

  var btn = document.createElement('button');
  btn.id = 'tlLibBtn';
  btn.type = 'button';
  btn.innerHTML = '&#9835;';

  var panel = document.createElement('div');
  panel.id = 'tlLib';
  panel.innerHTML =
    '<div id="tlLibHead"><span>Library</span><button id="tlLibClose" type="button">&times;</button></div>' +
    '<div id="tlLibNow">Pick a song</div>' +
    '<div id="tlLibCtrl"><button id="tlPrev" type="button">&#9198;</button><button id="tlPlay" type="button">&#9654;</button><button id="tlNext" type="button">&#9197;</button></div>' +
    '<ul id="tlLibList"></ul>';
  document.body.appendChild(btn);
  document.body.appendChild(panel);

  var list = panel.querySelector('#tlLibList');
  var now = panel.querySelector('#tlLibNow');
  var playBtn = panel.querySelector('#tlPlay');
  var w = SC.Widget(frame);
  var idx = 0, loaded = false, kickTimer = null;

  function kick() {
    var logo = document.querySelector('.wallscene .neonlogo');
    if (!logo) { return; }
    logo.classList.remove('tlKick');
    void logo.offsetWidth;
    logo.classList.add('tlKick');
  }
  function startKick() { if (!kickTimer) { kick(); kickTimer = setInterval(kick, 500); } }
  function stopKick() {
    if (kickTimer) { clearInterval(kickTimer); kickTimer = null; }
    var logo = document.querySelector('.wallscene .neonlogo');
    if (logo) { logo.classList.remove('tlKick'); }
  }

  SONGS.forEach(function (s, i) {
    var li = document.createElement('li');
    li.textContent = s.title;
    li.addEventListener('click', function () { playSong(i); });
    list.appendChild(li);
  });

  function mark() {
    Array.prototype.forEach.call(list.children, function (li, i) {
      li.className = (i === idx && loaded) ? 'on' : '';
    });
    now.textContent = loaded ? SONGS[idx].title : 'Pick a song';
  }

  function playSong(i) {
    idx = (i + SONGS.length) % SONGS.length;
    loaded = true;
    w.load(SONGS[idx].url, { auto_play: true, hide_related: true, show_comments: false, show_user: false, visual: false });
    mark();
  }

  w.bind(SC.Widget.Events.PLAY, function () { playBtn.innerHTML = '&#10074;&#10074;'; startKick(); });
  w.bind(SC.Widget.Events.PAUSE, function () { playBtn.innerHTML = '&#9654;'; stopKick(); });
  w.bind(SC.Widget.Events.FINISH, function () { stopKick(); playSong(idx + 1); });

  playBtn.addEventListener('click', function () { if (!loaded) { playSong(0); } else { w.toggle(); } });
  panel.querySelector('#tlNext').addEventListener('click', function () { playSong(idx + 1); });
  panel.querySelector('#tlPrev').addEventListener('click', function () { playSong(idx - 1); });
  btn.addEventListener('click', function () { panel.classList.toggle('open'); });
  panel.querySelector('#tlLibClose').addEventListener('click', function () { panel.classList.remove('open'); });
})();

(function () {
  var scene = document.querySelector('.wallscene');
  if (!scene) { return; }
  var pupils = scene.querySelectorAll('svg circle');
  function look(x, y) {
    var r = scene.getBoundingClientRect();
    var dx = x - (r.left + r.width / 2);
    var dy = y - (r.top + r.height * 0.45);
    var d = Math.sqrt(dx * dx + dy * dy) || 1;
    var m = Math.min(5, d / 40);
    var t = 'translate(' + ((dx / d) * m) + ' ' + ((dy / d) * m) + ')';
    Array.prototype.forEach.call(pupils, function (c) { c.setAttribute('transform', t); });
  }
  document.addEventListener('mousemove', function (e) { look(e.clientX, e.clientY); });
  document.addEventListener('touchmove', function (e) {
    if (e.touches && e.touches[0]) { look(e.touches[0].clientX, e.touches[0].clientY); }
  });
})();
(function () {
  var box = document.getElementById('tlFloaters');
  if (!box) {
    box = document.createElement('div');
    box.id = 'tlFloaters';
    document.body.insertBefore(box, document.body.firstChild);
  }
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
      var size = rnd(big * 0.45, big);
      img.style.width = size + 'px';
      img.style.left = rnd(0, 100) + '%';
      img.style.top = rnd(0, 100) + '%';
      img.style.animationDuration = rnd(14, 30) + 's, ' + rnd(18, 50) + 's';
      img.style.animationDelay = '-' + rnd(0, 20) + 's, -' + rnd(0, 30) + 's';
      box.appendChild(img);
    }
  }
  var timer = null;
  window.addEventListener('resize', function () {
    clearTimeout(timer);
    timer = setTimeout(build, 250);
  });
  window.addEventListener('orientationchange', function () { setTimeout(build, 300); });
  build();
})();