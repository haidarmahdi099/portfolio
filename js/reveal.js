(function(){
var q=function(s){return [].slice.call(document.querySelectorAll(s))};
var rv=q('h2,.proj,.more div,.about>div,.edu>div,.facts li,.cinfo,.cform');rv.forEach(function(e){e.classList.add('rv')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;io.unobserve(t);
if(t.id==='table')t.classList.add('go');else if(t.dataset.n)cnt(t);else t.classList.add('in')})},{threshold:.15});
rv.concat(q('#table'),q('[data-n]')).forEach(function(e){io.observe(e)});
function cnt(el){var n=+el.dataset.n,s=performance.now();(function f(now){var p=Math.min((now-s)/1400,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(s)}
var pg=document.getElementById('pg');addEventListener('scroll',function(){var m=document.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+(m>0?scrollY/m:0)+')'},{passive:true});
var f=document.getElementById('cf'),msg=document.getElementById('ce');
function data(){if(!f.reportValidity())return null;var n=f.cn.value.trim(),c=f.cc.value.trim(),m=f.cm.value.trim();return{n:n,t:"Hi Mahdi, I'm "+n+" ("+c+").\n\nInterested in: "+f.ot.value+" · "+f.wk.value+"\n\n"+m}}
function go(u){var a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}
if(f)f.addEventListener('submit',function(e){e.preventDefault();var d=data();if(!d)return;go('https://wa.me/96181667420?text='+encodeURIComponent(d.t));msg.textContent='Opening WhatsApp with your message ready to send.'});
(document.getElementById('em')||document.createElement('b')).addEventListener('click',function(){var d=data();if(!d)return;go('mailto:mahdi.haidar2026@outlook.com?subject='+encodeURIComponent('Portfolio message from '+d.n)+'&body='+encodeURIComponent(d.t));msg.textContent='Opening your email app with your message ready to send.'});
})();
