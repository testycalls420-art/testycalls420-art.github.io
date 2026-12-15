(function(){
var HEX={'black':'#1a1a1a','dark-blue':'#1d3a78','dark-red':'#8a1620','grey':'#8a8a8a','beige':'#d8c8a8'};
var LOGO={'black':'#f2f2f2','dark-blue':'#f2f2f2','dark-red':'#f2f2f2','grey':'#111','beige':'#111'};
function fix(img){
 var m=(img.getAttribute('src')||'').match(/images\/clothing\/.+?--([a-z-]+)\.svg/);
 if(!m||img.dataset.tlDone===m[1])return;
 var key=m[1];if(!HEX[key])return;
 img.dataset.tlDone=key;
 fetch(img.getAttribute('src')).then(function(r){return r.text()}).then(function(t){
  t=t.replace(/<rect width="600" height="600" fill="#[0-9a-f]+"\/>/i,'<rect width="600" height="600" fill="#2a2a2a"/>');
  t=t.replace(/<g fill="#0d0d0d"/,'<g fill="'+HEX[key]+'"');
  t=t.replace(/translate\(\s*\d+\s*,\s*\d+\s*\)/,'translate(330,235)');
  t=t.replace(/stroke="#f2f2f2"/g,'stroke="'+LOGO[key]+'"');
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(t);
  img.dataset.tlDone=key;
 }).catch(function(){});
}
function scan(){document.querySelectorAll('img').forEach(fix)}
new MutationObserver(scan).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
scan();
})();
