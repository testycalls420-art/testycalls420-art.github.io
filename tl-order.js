(function(){
function fix(){
 document.querySelectorAll('.card').forEach(function(c){
  var btns=c.querySelectorAll('.btn');
  if(!btns.length||c.dataset.tlOrdered)return;
  var last=btns[btns.length-1];
  var heart=c.querySelector('.tlHeart');
  var badge=c.querySelector('.tl-stock');
  var anchor=last;
  if(heart){anchor.insertAdjacentElement('afterend',heart);anchor=heart}
  if(badge){anchor.insertAdjacentElement('afterend',badge)}
  c.dataset.tlOrdered='1';
 });
}
fix();
new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});
})();
