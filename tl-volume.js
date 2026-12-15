(function(){
var V=0.3;
var p=HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play=function(){try{this.volume=V}catch(e){}return p.apply(this,arguments)};
function fix(){document.querySelectorAll('audio,video').forEach(function(a){if(!a.dataset.tlVol){a.volume=V;a.dataset.tlVol='1'}})}
fix();
new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});
})();
