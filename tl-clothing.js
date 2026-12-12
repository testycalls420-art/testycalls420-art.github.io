(function () {
  var base = 'images/clothing/';
  function pick(t) {
    t = t.toLowerCase();
    if (t.indexOf('cargo') > -1) return 'cargo.svg';
    if (t.indexOf('hoodie') > -1) return 'hoodie.svg';
    if (t.indexOf('shirt') > -1 || t.indexOf('tee') > -1) return 'tee.svg';
    return null;
  }
  function run() {
    var all = document.querySelectorAll('body *');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.children.length || !/coming soon/i.test(el.textContent)) continue;
      var box = el;
      while (box && box !== document.body && getComputedStyle(box).borderTopStyle !== 'dashed') box = box.parentElement;
      if (!box || box === document.body) box = el.parentElement;
      if (!box || box.dataset.tlDone) continue;
      var host = box.parentElement;
      var f = host ? pick(host.textContent) : null;
      if (!f) continue;
      box.textContent = '';
      box.style.backgroundImage = 'url(' + base + f + ')';
      box.style.backgroundSize = 'contain';
      box.style.backgroundRepeat = 'no-repeat';
      box.style.backgroundPosition = 'center';
      box.dataset.tlDone = '1';
    }
  }
  document.addEventListener('DOMContentLoaded', run);
  new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true });
})();