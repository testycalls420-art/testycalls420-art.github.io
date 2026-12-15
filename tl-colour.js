(function(){
var HEX={black:'#111111','dark-blue':'#12203f','dark-red':'#5c0f16',grey:'#6e6e6e',beige:'#d8c8a8'};
var cache={};
function fix(img){
 var m=(img.getAttribute('src')||'').match(/images\/clothing\/(.+)--([a-z-]+)\.svg/);
 if(!m||img.dataset.tlDone===img.getAttribute('src'))return;
 var src=img.getAttribute('src'),col=HEX[m[2]]||'#111111';
 img.dataset.tlDone=src;
 fetch(src).then(function(r){return r.text()}).then(function(t){
  t=t.replace(/<g fill="#0d0d0d"/,'<g fill="'+col+'"');
  t=t.replace(/translate\(205,235\)/,'translate(300,235)');
  var light=(col==='#d8c8a8');
  if(light)t=t.replace(/#f2f2f2/g,'#111111');
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(t);
  img.dataset.tlDone=src;
 }).catch(function(){});
}
function scan(){document.querySelectorAll('img').forEach(function(i){if((i.getAttribute('src')||'').indexOf('images/clothing/')===0)fix(i)})}
setInterval(scan,500);
})();
