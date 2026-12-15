(function(){
const TOTAL=9;
function add(){
 document.querySelectorAll('.card').forEach(function(c){
  if(c.querySelector('.tl-stock')) return; if(c.closest('#mainGrid')) return;
  if(/collections/i.test(c.textContent)) return;
  const b=document.createElement('span');
  b.className='tl-stock';
  b.textContent=TOTAL+' of '+TOTAL+' left';
  c.appendChild(b);
 });
}
add();
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});
})();


