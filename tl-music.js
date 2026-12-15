(function(){
function inCollection(){
 var hit=false;
 document.querySelectorAll('button,a').forEach(function(e){
  if(/back to collections/i.test(e.textContent)&&e.offsetParent!==null)hit=true;
 });
 return hit;
}
function tick(){
 var q=document.querySelector('.q');
 if(q&&q.parentNode)q.parentNode.classList.add('tl-qbox');
 document.body.classList.toggle('tl-nomusic',inCollection());
}
setInterval(tick,400);tick();
})();
