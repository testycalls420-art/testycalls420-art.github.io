(function(){
function go(){
 document.querySelectorAll('div,section').forEach(function(e){
  if(e.dataset.tlG)return;
  if(e.closest('#tl-pay'))return;
  if(!/coming soon/i.test(e.textContent))return;
  if(e.textContent.trim().length>40)return;
  var r=e.getBoundingClientRect();
  if(r.width<300||r.height<150)return;
  if(e.querySelector('button,select,input'))return;
  e.dataset.tlG='1';
  e.classList.add('tl-graf-box');
 });
}
go();setInterval(go,800);
})();
