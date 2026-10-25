(function(){var dm=document.getElementById('dm'),dv=document.getElementById('dv'),dt=document.getElementById('dmt'),last=null;
function open(k,t,b){last=b;dt.textContent=t+' — demo';dm.hidden=false;document.body.style.overflow='hidden';dv.src='assets/videos/'+k+'-demo.mp4';var p=dv.play();if(p&&p.catch)p.catch(function(){});document.getElementById('dmx').focus()}
function close(){if(dm.hidden)return;dv.pause();dv.removeAttribute('src');dv.load();dm.hidden=true;document.body.style.overflow='';if(last)last.focus()}
document.querySelectorAll('.demo').forEach(function(b){b.addEventListener('click',function(){open(b.dataset.demo,b.dataset.title,b)})});
document.getElementById('dmx').addEventListener('click',close);dm.addEventListener('click',function(e){if(e.target===dm)close()});addEventListener('keydown',function(e){if(e.key==='Escape')close()});})();
