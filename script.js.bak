const phone = "27681931776";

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

// Build each collection: one card on Mark 1 and one page of 3 styles
// One Collections card on Mark 1 that opens the clothing types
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

function hideAllViews() { document.querySelectorAll(".cat-view").forEach(v => v.style.display = "none"); }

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

// Everything is coming soon, so the order button is switched off
function updateOrder() {
  mOrder.removeAttribute("href");
  mOrder.removeAttribute("target");
  mOrder.textContent = "Coming soon";
  mOrder.classList.add("disabled");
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

/* TL_ORDERS: order number, WhatsApp message, optional email */
var TL_ORDERS_OPEN = false;
var TL_WA = '27681931776';
var TL_FORM = '';
function tlOrderNumber() {
  var d = new Date();
  var ds = d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2);
  return 'TL-' + ds + '-' + Math.floor(1000 + Math.random() * 9000);
}
document.addEventListener('click', function (e) {
  var btn = e.target.closest ? e.target.closest('#mOrder') : null;
  if (!btn || !TL_ORDERS_OPEN) { return; }
  e.preventDefault();
  var name = (document.getElementById('mName') || {}).textContent || '';
  var colour = (document.getElementById('mColour') || {}).textContent || '';
  var size = (document.getElementById('mSize') || {}).value || '';
  var num = tlOrderNumber();
  var text = 'New order ' + num + ': ' + name + ', ' + colour + ', size ' + size;
  document.getElementById('orderNum').textContent = 'Order number: ' + num;
  var wa = document.getElementById('mWhats');
  wa.href = 'https://wa.me/' + TL_WA + '?text=' + encodeURIComponent(text);
  document.getElementById('orderBox').style.display = 'block';
  if (TL_FORM) {
    fetch(TL_FORM, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify({ order: num, item: name, colour: colour, size: size }) });
  }
});
/* TL_MUSIC: background song, starts on first click */
(function () {
  var btn = document.getElementById('musicBtn');
  var frame = document.getElementById('scPlayer');
  if (!btn || !frame || !window.SC) { return; }
  var widget = SC.Widget(frame);
  var playing = false, started = false;
  widget.bind(SC.Widget.Events.READY, function () { widget.setVolume(40); });
  widget.bind(SC.Widget.Events.PLAY, function () { playing = true; btn.innerHTML = '&#9835; Pause'; });
  widget.bind(SC.Widget.Events.PAUSE, function () { playing = false; btn.innerHTML = '&#9835; Play'; });
  widget.bind(SC.Widget.Events.FINISH, function () { widget.seekTo(0); widget.play(); });
  function firstClick(e) {
    document.removeEventListener('click', firstClick);
    if (started || e.target === btn) { return; }
    started = true;
    widget.play();
  }
  document.addEventListener('click', firstClick);
  btn.addEventListener('click', function () {
    started = true;
    if (playing) { widget.pause(); } else { widget.play(); }
  });
})();