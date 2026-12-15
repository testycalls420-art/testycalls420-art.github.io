(function(){
function init(){
 var frame=document.getElementById('plFrame'),disc=document.getElementById('plDisc');
 if(!frame||!disc||!window.SC||document.getElementById('tl-ctl'))return false;
 var w=SC.Widget(frame),playing=false,vol=40;
 var bar=document.createElement('div');bar.id='tl-ctl';
 bar.innerHTML='<button id="tl-pp" type="button">&#9658;</button><input id="tl-vol" type="range" min="0" max="100" value="40">';
 document.body.appendChild(bar);
 var pp=document.getElementById('tl-pp'),sl=document.getElementById('tl-vol');
 pp.onclick=function(){w.toggle()};
 sl.oninput=function(){vol=+sl.value;w.setVolume(vol)};
 w.bind(SC.Widget.Events.PLAY,function(){playing=true;pp.innerHTML='&#10074;&#10074;';w.setVolume(vol)});
 w.bind(SC.Widget.Events.PAUSE,function(){playing=false;pp.innerHTML='&#9658;'});
 w.bind(SC.Widget.Events.READY,function(){w.pause()});
 return true;
}
var n=setInterval(function(){if(init())clearInterval(n)},400);
setTimeout(function(){clearInterval(n)},20000);
})();
