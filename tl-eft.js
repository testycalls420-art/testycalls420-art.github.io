(function(){
const BANK={name:'TruthLess, Jeraldo Keithen Smith',bank:'Absa',type:'Cheque',acct:'4104208885',branch:'632005',proof:'truthlessRZA@gmail.com or WhatsApp 068 193 1776'};
const b=document.createElement('button');b.id='tl-eft-btn';b.textContent='Pay by EFT';document.body.appendChild(b);
const m=document.createElement('div');m.id='tl-eft';document.body.appendChild(m);
b.onclick=function(){
 const ref='TL-'+Math.floor(10000+Math.random()*90000);
 m.innerHTML='<div class="box"><h3>Pay by EFT</h3><p>Account name: <b>'+BANK.name+'</b></p><p>Bank: <b>'+BANK.bank+' '+BANK.type+'</b></p><p>Account number: <b>'+BANK.acct+'</b></p><p>Branch code: <b>'+BANK.branch+'</b></p><p>Reference: <b>'+ref+'</b></p><p>Send proof of payment to '+BANK.proof+' with your reference. Your order ships once the money clears.</p><button id="tl-eft-x">Close</button></div>';
 m.style.display='flex';
 document.getElementById('tl-eft-x').onclick=function(){m.style.display='none'};
};
})();
