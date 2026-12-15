(function(){
function go(){
 var h=null;
 document.querySelectorAll('h1,h2,h3,h4,div,span').forEach(function(e){
  if(e.children.length===0&&/^\s*truthless mark 1\s*$/i.test(e.textContent))h=e;
 });
 if(!h)return;
 var p=h.parentNode;
 for(var i=0;i<4&&p;i++){
  var kids=p.children;
  for(var k=0;k<kids.length;k++){
   var c=kids[k];
   if(c===h||c.contains(h)||c.dataset.tlG)continue;
   var r=c.getBoundingClientRect();
   if(r.width>300&&r.height>150&&!c.querySelector('button,select,input')){
    c.dataset.tlG='1';c.classList.add('tl-mark1-bg');return;
   }
  }
  p=p.parentNode;
 }
}
go();var n=setInterval(go,800);setTimeout(function(){clearInterval(n)},20000);
})();
