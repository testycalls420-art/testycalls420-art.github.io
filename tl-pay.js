(function(){
var SHAP='0783919313',WA='27681931776',NAME='TruthLess';
function fmt(d){return d.toLocaleDateString('en-ZA',{day:'numeric',month:'long',year:'numeric'})}
function show(html){
 var m=document.getElementById('tl-pay');
 if(!m){m=document.createElement('div');m.id='tl-pay';document.body.appendChild(m)}
 m.innerHTML='<div class="box">'+html+'</div>';m.style.display='flex';
 var x=m.querySelector('.tl-x');if(x)x.onclick=function(){m.style.display='none'};
}
function hideOld(){
 var b=document.getElementById('tl-eft-btn');if(b)b.style.display='none';
 var o=document.getElementById('tl-eft');if(o)o.style.display='none';
}
hideOld();setInterval(hideOld,500);
function pay(item,size,price){
 var ref='TL-'+Math.floor(10000+Math.random()*90000);
 var line=item+(size?' (size '+size+')':'')+(price?' - '+price:'');
 var qr='https://api.qrserver.com/v1/create-qr-code/?size=180x180&data='+encodeURIComponent(SHAP);
 show('<h3>Pay with PayShap</h3><p><b>'+line+'</b></p><img src="'+qr+'" width="180" height="180" alt="QR"><p>Open your banking app, choose PayShap, and send the exact amount to:<br>ShapID: <b>'+SHAP+'</b><br>Name: <b>'+NAME+'</b><br>Reference: <b>'+ref+'</b></p><button id="tl-copy">Copy ShapID</button> <button id="tl-paid">I have paid</button> <button class="tl-x">Close</button>');
 document.getElementById('tl-copy').onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(SHAP);this.textContent='Copied'};
 document.getElementById('tl-paid').onclick=function(){
  var f=new Date(),t=new Date();f.setDate(f.getDate()+7);t.setDate(t.getDate()+12);
  var inv='INVOICE '+ref+'\nItem: '+line+'\nDelivery: 7 to 12 days ('+fmt(f)+' to '+fmt(t)+')\nPaid via PayShap to '+SHAP;
  var msg='Hi TruthLess, I have paid for my order.\n\n'+inv+'\n\nPlease confirm my payment and process my order. I will send my proof of payment here. Thank you.';
  var wa='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
  show('<h3>Invoice '+ref+'</h3><p>'+line+'</p><p>Estimated delivery: <b>7 to 12 days</b><br>('+fmt(f)+' to '+fmt(t)+')</p><p>Tap below to message us on WhatsApp and send your proof of payment. We will check your payment and process your order.</p><a class="tl-a" href="'+wa+'" target="_blank">Send proof on WhatsApp</a> <button class="tl-x">Close</button>');
  setTimeout(function(){window.open(wa,'_blank')},600);
 };
}
document.addEventListener('click',function(e){
 var b=e.target.closest('button,a');
 if(!b||b.closest('#tl-pay'))return;
 var txt=b.textContent;
 var isPay=/^\s*pay\s*r\s*\d+/i.test(txt);
 var isCheckout=/checkout|buy now|purchase|^\s*pay\b/i.test(txt)&&!/add to|wishlist|cart\s*$/i.test(txt);
 if(!isPay&&!isCheckout)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(isPay){
  var root=b.parentNode;
  for(var i=0;i<8&&root&&!root.querySelector('h1,h2,h3');i++)root=root.parentNode;
  var h=root&&root.querySelector('h1,h2,h3');
  var sel=b.parentNode.querySelector('select');
  pay(h?h.textContent.trim():'Item',sel?sel.value:'',txt.replace(/pay/i,'').trim());
 }else{
  var panel=b.closest('[id*=cart],[class*=cart],[id*=wish],[class*=wish]')||document;
  var names=[];
  panel.querySelectorAll('h1,h2,h3,h4,.name,.title').forEach(function(n){var s=n.textContent.trim();if(s&&names.indexOf(s)<0)names.push(s)});
  pay(names.length?names.join(', '):'Cart order','','');
 }
},true);
})();
