(function(){
var S=[["C#","C Sharp","Languages"],["Jv","Java","Languages"],["Js","JavaScript","Languages"],["Ts","TypeScript","Languages"],["Ph","PHP","Languages"],["Py","Python","Languages"],["C+","C++","Languages"],["C","C","Languages"],["Da","Dart","Languages"],
["Re","React","Frontend"],["Ht","HTML5","Frontend"],["Cs","CSS3","Frontend"],["Tw","Tailwind","Frontend"],["Tq","TanStack","Frontend"],["3D","Three.js","Frontend"],["Bo","Bootstrap","Frontend"],["jQ","jQuery","Frontend"],["Aj","Ajax","Frontend"],
["As","ASP.NET Core","Backend"],["Ef","EF Core","Backend"],["Nf",".NET Framework","Backend"],["Ap","REST APIs","Backend"],["Ms","Microservices","Backend"],["Ya","YARP","Backend"],["Jw","JWT","Backend"],
["Fl","Flutter","Mobile"],["An","Android","Mobile"],
["Sq","SQL Server","Databases"],["Pg","PostgreSQL","Databases"],["My","MySQL","Databases"],["Rd","Redis","Databases"],["Fb","Firebase","Databases"],
["Kf","Kafka","Messaging"],["Sr","SignalR","Messaging"],
["Sa","Architecture","Design"],["So","SOLID","Design"],["Cc","Clean Code","Design"],
["Lk","LiveKit Agents","AI"],["Gm","Gemini Live","AI"],["Ol","Ollama","AI"],["Ai","AI assistants","AI"],
["Un","Unit tests","Testing"],["In","Integration","Testing"],["Pw","Playwright E2E","Testing"],
["Dk","Docker","DevOps"],["Dc","Compose","DevOps"],["Lx","Linux","DevOps"],["Ci","CI/CD","DevOps"],["Rn","Render","DevOps"],["Cf","Cloudflare","DevOps"],
["Gt","Git, GitHub","Tools"],["Ji","Jira","Tools"],["Pm","Postman","Tools"],["Ag","Agile/Scrum","Tools"],["Sd","SDLC","Tools"],["Xa","XAMPP","Tools"]];
var cats=["All","Languages","Frontend","Backend","Mobile","Databases","Messaging","Design","AI","Testing","DevOps","Tools"];
var t=document.getElementById("table"),c=document.getElementById("chips");
t.innerHTML=S.map(function(s,i){return '<div class="tile" style="--i:'+i+'" data-c="'+s[2]+'"><small>'+(i+1)+'</small><b>'+s[0]+'</b><span>'+s[1]+'</span></div>'}).join("");
c.innerHTML=cats.map(function(k,i){return '<button type="button" class="chip'+(i?'':' on')+'" data-k="'+k+'">'+k+'</button>'}).join("");
c.addEventListener("click",function(e){var b=e.target.closest(".chip");if(!b)return;var k=b.dataset.k;
c.querySelectorAll(".chip").forEach(function(x){x.classList.toggle("on",x===b)});
t.querySelectorAll(".tile").forEach(function(x){var m=k==="All"||x.dataset.c===k;x.classList.toggle("hit",k!=="All"&&m);x.classList.toggle("dim",!m)})});
var card=document.getElementById("card");card.addEventListener("click",function(){card.classList.toggle("flip")});


var links=[].slice.call(document.querySelectorAll("#nav a")),secs=links.map(function(a){return document.querySelector(a.getAttribute("href"))});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)});var on=document.querySelector("#nav a.on");if(on&&on.scrollIntoView)on.scrollIntoView({inline:"center",block:"nearest"})}})},{rootMargin:"-45% 0px -50% 0px"});
secs.forEach(function(s){io.observe(s)});
})();
