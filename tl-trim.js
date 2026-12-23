(function () {
  var PAL = ['#1a1a1a', '#1b2a4a', '#5a1218', '#777777', '#f2f2f2'];
  var BODY = { 'black': PAL[0], 'dark-blue': PAL[1], 'dark-red': PAL[2], 'grey': PAL[3], 'white': PAL[4] };
  var mode = 'random';
  var row = document.createElement('div'); row.id = 'tlTrimRow';
  row.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:8px;margin:8px 0';
  var lab = document.createElement('span'); lab.textContent = 'Trim'; lab.style.cssText = 'font-size:.7rem;letter-spacing:2px;text-transform:uppercase;opacity:.7';
  row.appendChild(lab);
  function reset() {
    var img = document.getElementById('mImg'); if (!img || !img.dataset.tlbase) return;
    img.removeAttribute('data-tlurl'); img.setAttribute('src', img.dataset.tlbase);
  }
  var dice = document.createElement('button'); dice.type = 'button'; dice.innerHTML = '&#127922;'; dice.title = 'Random trim';
  dice.style.cssText = 'width:28px;height:28px;border-radius:50%;border:2px solid #fff;background:#000;cursor:pointer;font-size:14px;padding:0';
  dice.onclick = function (e) { e.stopPropagation(); mode = 'random'; reset(); };
  row.appendChild(dice);
  PAL.forEach(function (c) {
    var b = document.createElement('button'); b.type = 'button'; b.title = 'Trim colour';
    b.style.cssText = 'width:26px;height:26px;border-radius:50%;border:2px solid #888;cursor:pointer;padding:0;background:' + c;
    b.onclick = function (e) { e.stopPropagation(); mode = c; reset(); };
    row.appendChild(b);
  });
  function mount() {
    var d = document.getElementById('mDots');
    if (d && !document.getElementById('tlTrimRow')) d.parentNode.insertBefore(row, d.nextSibling);
  }
  function bodyOf(src) { var m = src.match(/--([a-z-]+)\.svg/); return m && BODY[m[1]] ? BODY[m[1]] : PAL[0]; }
  function pick(src) {
    var b = bodyOf(src);
    var strict = /(pants|cargo)/.test(src) && !/joggers/.test(src);
    function ok(c) {
      if (c === b) return false;
      if (strict && ((b === PAL[2] && c === PAL[4]) || (b === PAL[4] && c === PAL[2]))) return false;
      return true;
    }
    if (mode !== 'random' && ok(mode)) return mode;
    var o = PAL.filter(ok); if (/(pants|cargo|joggers)/.test(src) && mode === 'random') { o = o.filter(function (c) { return c !== PAL[2]; }); }
    return o[Math.floor(Math.random() * o.length)];
  }
  function apply(img) {
    var src = img.getAttribute('src') || '';
    if (src.indexOf('data:') === 0) return;
    var base = src.split('?')[0];
    if (!/^images\/(wear|clothing)\/.+\.svg$/.test(base)) return;
    var c = pick(base);
    img.dataset.tlbase = base;
    fetch(base + '?v=63').then(function (r) { return r.text(); }).then(function (t) {
      if ((img.getAttribute('src') || '').split('?')[0] !== base) return;
      var n = t.replace(/(<[a-z]+ class="tl-trim"[^>]*? fill=")#[0-9a-fA-F]{6}/g, '$1' + c)
               .replace(/(<path class="tl-trims"[^>]*? stroke=")#[0-9a-fA-F]{6}/g, '$1' + c);
      img.dataset.tlurl = base;
      img.setAttribute('src', 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(n));
    }).catch(function () {});
  }
  setInterval(function () {
    mount();
    var img = document.getElementById('mImg'); if (img) apply(img);
  }, 400);
})();




