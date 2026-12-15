(function(){try{
const CFG={
 launch:'2027-06-01T00:00:00',
 dropTotal:50, dropLeft:50,
 signupUrl:'',
 secret:'The truth costs nothing. Lies cost everything.'
};
const w=document.createElement('div');w.id='tl-extras';
w.innerHTML=`
<section id="tl-story"><h2>What is TruthLess?</h2>
<p>Write your story here: what the name means, what the trident stands for, why you started.</p></section>
<section id="tl-drop"><h2>Mark 1 - Limited Drop</h2>
<div id="tl-count"></div>
<p><b id="tl-left">${CFG.dropLeft}</b> of ${CFG.dropTotal} pieces left</p>
<form id="tl-form"><input type="email" required placeholder="Email for drop alerts"><button>Notify me</button></form>
<p id="tl-msg"></p></section>
<section id="tl-process"><h2>Behind The Seams</h2>
<div class="tl-grid">
<div class="tl-card">Sketch<br><small>Add a sketch photo</small></div>
<div class="tl-card">Fabric<br><small>Add fabric swatches</small></div>
<div class="tl-card">Sewing<br><small>Add progress photos</small></div></div></section>`;
document.body.appendChild(w);

const cd=document.getElementById('tl-count');
function tick(){const d=new Date(CFG.launch)-new Date();
 if(d<=0){cd.textContent='LIVE NOW';return}
 const s=Math.floor(d/1000);
 cd.textContent=Math.floor(s/86400)+'d '+Math.floor(s%86400/3600)+'h '+Math.floor(s%3600/60)+'m '+s%60+'s'}
tick();setInterval(tick,1000);

document.getElementById('tl-form').addEventListener('submit',async e=>{
 e.preventDefault();const em=e.target.querySelector('input').value;
 const m=document.getElementById('tl-msg');
 try{
  if(CFG.signupUrl){await fetch(CFG.signupUrl,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:em})})}
  else{const l=JSON.parse(localStorage.getItem('tl-emails')||'[]');l.push(em);localStorage.setItem('tl-emails',JSON.stringify(l))}
  m.textContent='You are on the list.';e.target.reset();
 }catch(x){m.textContent='Something went wrong, try again.'}
});

const dot=document.createElement('div');dot.id='tl-dot';document.body.appendChild(dot);
document.addEventListener('mousemove',e=>{dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px'});
document.querySelectorAll('a,button,[class*="card"]').forEach(el=>{
 el.addEventListener('mouseenter',()=>{dot.style.width=dot.style.height='34px'});
 el.addEventListener('mouseleave',()=>{dot.style.width=dot.style.height='14px'});
});

const sec=document.createElement('div');sec.id='tl-secret';sec.textContent=CFG.secret;
sec.onclick=()=>sec.style.display='none';document.body.appendChild(sec);
let n=0;document.querySelectorAll('img[src*="logo"]').forEach(img=>{
 img.addEventListener('click',()=>{n++;if(n>=5){n=0;sec.style.display='flex'}});
});
}catch(err){console.warn('tl-extras skipped',err)}})();

