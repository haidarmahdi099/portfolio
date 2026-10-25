(function(){var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var hd=$('#siteHeader');function sc(){hd.classList.toggle('scrolled',scrollY>50);var c=$('#timelineContainer'),f=$('#timelineTrackFill');if(c&&f){var r=c.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)f.style.height=Math.min(100,Math.max(0,innerHeight*.6-r.top)/r.height*100)+'%'}}
addEventListener('scroll',sc,{passive:true});sc();
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-revealed');ro.unobserve(e.target)}})},{rootMargin:'0px 0px -40px 0px'});$$('.reveal-fade').forEach(function(e){ro.observe(e)});
var pages=['timeline','architecture','additional','contact'],ids=['top','about','skills','work','highlights'].concat(pages);
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var id=e.target.id;$$('.nav-menu .nav-link').forEach(function(a){a.classList.remove('active')});
var t=pages.indexOf(id)>-1?$('.nav-menu .dropdown-toggle'):$('.nav-menu a[href="#'+id+'"]');if(t)t.classList.add('active')})},{rootMargin:'-45% 0px -50% 0px'});
ids.forEach(function(i){var el=document.getElementById(i);if(el)so.observe(el)});
var dr=$('#mobileNavDrawer'),op=$('#mobileToggle'),cl=$('#mobileCloseBtn');
function drawer(o){dr.classList.toggle('open',o);document.body.style.overflow=o?'hidden':''}
if(op)op.addEventListener('click',function(){drawer(true)});if(cl)cl.addEventListener('click',function(){drawer(false)});$$('#mobileNavDrawer a').forEach(function(a){a.addEventListener('click',function(){drawer(false)})});
var tc=$('#toastContainer');function toast(m){var t=document.createElement('div');t.className='toast';t.innerHTML='<span>✓</span> <span></span>';t.lastChild.textContent=m;tc.appendChild(t);setTimeout(function(){t.classList.add('show')},10);setTimeout(function(){t.classList.remove('show');setTimeout(function(){t.remove()},400)},3500)}
function cp(v,m){function fb(){var x=document.createElement('textarea');x.value=v;x.style.cssText='position:fixed;opacity:0';document.body.appendChild(x);x.select();try{document.execCommand('copy')}catch(e){}x.remove();toast(m)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(function(){toast(m)},fb)}else fb()}
var ce=$('#copyEmailBtn'),cpn=$('#copyPhoneBtn');if(ce)ce.addEventListener('click',function(){cp('mahdi.haidar2026@outlook.com','Copied: mahdi.haidar2026@outlook.com')});if(cpn)cpn.addEventListener('click',function(){cp('+961 81 667 420','Copied: +961 81 667 420')});
var f=$('#contactForm'),sb=$('#contactSubmitBtn');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var v=function(i,d){var x=document.getElementById(i);return x&&x.value||d||''},n=v('contactName'),em=v('contactEmail'),su=v('contactSubject','General Inquiry'),bu=v('contactBudget','Remote'),m=v('contactMessage');
var old=sb.innerHTML;sb.disabled=true;sb.textContent="Sending to Mahdi's Inbox...";
function done(){sb.disabled=false;sb.innerHTML=old}
function mail(){toast('Could not send right now. Please message me on WhatsApp: +961 81 667 420');done()}
function post(){try{fetch('https://formsubmit.co/ajax/mahdi.haidar2026@outlook.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:n,email:em,opportunity_type:su,work_arrangement:bu,message:m,_subject:'New Portfolio Message from '+n+' ('+su+')',_template:'table',_captcha:'false'})}).then(function(r){return r.json().then(function(d){if(r.ok&&(d.success==='true'||d.success===true)){toast('Message sent to Mahdi. Thank you!');f.reset();done()}else mail()})}).catch(mail)}catch(x){mail()}}
post();});
$$('.back-to-top-btn').forEach(function(b){b.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})})});
})();
