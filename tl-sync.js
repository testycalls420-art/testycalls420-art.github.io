(function(){
function wait(){
 if(!(window.firebase&&firebase.apps&&firebase.apps.length)){return setTimeout(wait,400)}
 var s=document.createElement('script');
 s.src='https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js';
 s.onload=start;document.head.appendChild(s);
}
function mine(uid){
 var o={};
 for(var i=0;i<localStorage.length;i++){
  var k=localStorage.key(i);
  if(k==='tlPic:'+uid||k==='tlNick:'+uid||/wish|fav|heart/i.test(k)){o[k]=localStorage.getItem(k)}
 }
 return o;
}
function start(){
 var db=firebase.firestore();
 firebase.auth().onAuthStateChanged(function(u){
  if(!u)return;
  var ref=db.collection('users').doc(u.uid);
  ref.get().then(function(d){
   var cloud={};
   try{cloud=d.exists?JSON.parse(d.data().data||'{}'):{}}catch(e){}
   var changed=false;
   Object.keys(cloud).forEach(function(k){
    if(localStorage.getItem(k)===null){localStorage.setItem(k,cloud[k]);changed=true}
   });
   var last=JSON.stringify(Object.assign({},cloud,mine(u.uid)));
   ref.set({data:last,email:u.email||'',updated:Date.now()},{merge:true});
   if(changed&&!sessionStorage.getItem('tlSynced')){sessionStorage.setItem('tlSynced','1');location.reload();return}
   setInterval(function(){
    var now=JSON.stringify(Object.assign({},JSON.parse(last),mine(u.uid)));
    if(now!==last){last=now;ref.set({data:now,updated:Date.now()},{merge:true})}
   },8000);
  }).catch(function(e){console.warn('tl-sync',e)});
 });
}
wait();
})();
