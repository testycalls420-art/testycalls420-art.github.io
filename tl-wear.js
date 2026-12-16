(function(){
var KEY={'black':'black','dark blue':'dark-blue','dark red':'dark-red','grey':'grey','beige':'beige','white':'white'};
function slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function setPic(box,name,col){
 var img=box.querySelector('img');if(!img||!name)return;
 var url='images/wear/'+slug(name)+'--'+(KEY[(col||'black').toLowerCase()]||'black')+'.svg';
 if(img.dataset.tlurl===url)return;if(img.getAttribute('src')!==url)img.setAttribute('src',url);
}
function all(){
 var n=document.getElementById('mName'),c=document.getElementById('mColour'),b=document.getElementById('mBox');
 if(n&&c&&b&&n.textContent.trim())setPic(b,n.textContent.trim(),c.textContent.trim());
 document.querySelectorAll('.card').forEach(function(card){
  var h=card.querySelector('h3'),box=card.querySelector('.img');
  if(h&&box)setPic(box,h.textContent.trim(),card.dataset.colour||'Black');
 });
}
new MutationObserver(all).observe(document.documentElement,{subtree:true,childList:true,characterData:true});
document.addEventListener('click',function(){setTimeout(all,80)},true);
all();setInterval(all,700);
})();
