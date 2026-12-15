(function(){
function killEft(){
 document.querySelectorAll('button,a,div').forEach(function(e){
  if(e.closest('#tl-pay'))return;
  if(e.children.length===0&&/^\s*pay by eft\s*$/i.test(e.textContent))e.remove();
 });
 ['tl-eft-btn','tl-eft'].forEach(function(id){var x=document.getElementById(id);if(x)x.remove()});
}
killEft();setInterval(killEft,400);
})();
