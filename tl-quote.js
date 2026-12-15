(function(){
function put(){
 if(document.getElementById('tl-quote'))return true;
 var all=document.querySelectorAll('h1,h2,h3,h4,p,div,span');
 var hit=null;
 all.forEach(function(e){
  if(e.children.length===0&&/wear it your way/i.test(e.textContent)&&/trust no one/i.test(e.textContent))hit=e;
 });
 if(!hit)return false;
 var q=document.createElement('div');q.id='tl-quote';
 q.innerHTML='<p>Some people are meant to cross your path, not to walk it with you.</p>';
 hit.insertAdjacentElement('afterend',q);
 return true;
}
if(!put()){var t=setInterval(function(){if(put())clearInterval(t)},500);setTimeout(function(){clearInterval(t)},15000)}
})();
