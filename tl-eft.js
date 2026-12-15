(function(){
const BANK={name:'TruthLess, JKS',bank:'Absa',type:'Cheque',acct:'4104208885',branch:'632005',proof:'truthlessRZA@gmail.com or WhatsApp 068 193 1776'};
const b=document.createElement('button');b.id='tl-eft-btn';b.textContent='Pay by EFT';document.body.appendChild(b);
const m=document.createElement('div');m.id='tl-eft';document.body.appendChild(m);
function open(){
 const ref='TL-'+Math.floor(10000+Math.random()*90000);
 m.innerHTML='<div class="box"><h3>Pay by EFT</h3><p>Account name: <b>'+BANK.name+'</b></p><p>Bank: <b>'+BANK.bank+' '+BANK.type+'</b></p><p>Account number: <b>'+BANK.acct+'</b></p><p>Branch code: <b>'+BANK.branch+'</b></p><p>Reference: <b>'+ref+'</b></p><p>Send proof of payment to '+BANK.proof+' with your reference. Your order ships once the money clears.</p><button id="tl-eft-x">Close</button></div>';
 m.style.display='flex';
 document.getElementById('tl-eft-x').onclick=function(){m.style.display='none'};
}
b.onclick=open;
/*tlEftHook*/document.addEventListener('click',function(e){var x=e.target.closest('button,a');if(!x||x.id==='tl-eft-btn'||x.id==='tl-eft-x')return;if(/checkout|buy now|buy|pay|purchase/i.test(x.textContent)&&!/pay by eft/i.test(x.textContent)&&x.closest('#tl-eft')===null){e.preventDefault();e.stopImmediatePropagation();open()}},true);
})();


