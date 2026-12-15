(function(){
function go(){
 var hit=null;
 document.querySelectorAll('button,a,div,span').forEach(function(e){
  if(e.children.length===0&&/coming soon/i.test(e.textContent)&&!e.closest('.tl-graf'))hit=e;
 });
 if(!hit)return false;
 var w=document.createElement('div');w.className='tl-graf';
 var t=''; for(var i=0;i<60;i++){t+='TRUTHLESS '}
 w.innerHTML='<div class="tl-graf-bg">'+t+'</div>';
 hit.parentNode.insertBefore(w,hit);
 w.appendChild(hit);
 return true;
}
if(!go()){var n=setInterval(function(){if(go())clearInterval(n)},500);setTimeout(function(){clearInterval(n)},15000)}
})();
