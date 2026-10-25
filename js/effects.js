(function(){if(!matchMedia('(hover:hover)').matches)return;
document.querySelectorAll('.more div,.hc').forEach(function(e){e.addEventListener('pointermove',function(ev){var r=e.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;e.style.transform='perspective(700px) rotateX('+(-y*7)+'deg) rotateY('+(x*9)+'deg) translateY(-4px)'});e.addEventListener('pointerleave',function(){e.style.transform=''})});
document.querySelectorAll('.more div').forEach(function(e,i){e.style.transitionDelay=(i%3)*90+'ms'})})();
