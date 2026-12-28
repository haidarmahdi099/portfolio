(function(){
var root=document.getElementById('sysmap');if(!root)return;
var N={ // id:[x,y,label,what it does]
app:[180,30,'React app','React 19 and TypeScript front end with 2D and 3D boards.'],
gw:[180,100,'YARP gateway','The single entry point in front of the services.'],
id:[60,180,'Identity','Sign-in with JWT and refresh tokens.'],
rt:[180,180,'Realtime','SignalR with a Redis backplane: live moves, chat and presence.'],
pz:[300,180,'Puzzle','Puzzles seeded from Lichess.'],
game:[180,260,'Game','Server-authoritative rules: move validation and clocks.'],
an:[300,260,'Analysis','Game analysis with Stockfish.'],
k:[180,340,'Kafka','Carries events, using a transactional outbox and idempotent consumers.'],
rate:[100,420,'Rating','Updates Elo ratings and leaderboards.'],
tour:[260,420,'Tournament','Pairings and standings.']};
var E=[['app','gw'],['gw','id'],['gw','rt'],['gw','pz'],['gw','an'],['rt','game'],['game','k'],['k','rate'],['k','tour']];
var F={
move:[['app','gw','You move a piece in the browser.'],['gw','rt','The gateway passes it to the real-time connection.'],['rt','game','The server checks the move and the clock.'],['game','rt','The accepted move comes back.'],['rt','app','SignalR pushes it to players and spectators.']],
end:[['game','k','The game ends and an event is published.'],['k','rate','Rating updates Elo and the leaderboard.'],['k','tour','Tournament updates the standings.']],
login:[['app','gw','You sign in.'],['gw','id','Identity checks your details.'],['id','app','You get an access token and a refresh token.']]};
var NS='http://www.w3.org/2000/svg';
function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e}
var svg=root.querySelector('svg'),cap=root.querySelector('.cap'),nodes={},timer,raf;
E.forEach(function(e){el('line',{x1:N[e[0]][0],y1:N[e[0]][1],x2:N[e[1]][0],y2:N[e[1]][1]},svg)});
var dot=el('circle',{r:7,class:'dot',cx:-20,cy:-20},svg);
Object.keys(N).forEach(function(k){var n=N[k],g=el('g',{class:'node',tabindex:0,role:'button','aria-label':n[2]+': '+n[3]},svg);
el('rect',{x:n[0]-54,y:n[1]-20,width:108,height:40,rx:10},g);el('text',{x:n[0],y:n[1]+5},g).textContent=n[2];nodes[k]=g;
function pick(){stop();g.classList.add('on');cap.textContent=n[3]}
g.addEventListener('click',pick);g.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();pick()}})});
function stop(){clearTimeout(timer);cancelAnimationFrame(raf);dot.setAttribute('cx',-20);for(var k in nodes)nodes[k].classList.remove('on')}
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function play(key){stop();var steps=F[key],i=0;(function next(){var s=steps[i];if(!s)return;
var a=N[s[0]],b=N[s[1]],t0=performance.now();cap.textContent=s[2];nodes[s[0]].classList.add('on');
(function move(now){var p=calm?1:Math.max(0,Math.min((now-t0)/800,1));
dot.setAttribute('cx',a[0]+(b[0]-a[0])*p);dot.setAttribute('cy',a[1]+(b[1]-a[1])*p);
if(p<1){raf=requestAnimationFrame(move);return}
nodes[s[1]].classList.add('on');i++;timer=setTimeout(next,1100)})(t0)})()}
root.querySelectorAll('[data-flow]').forEach(function(b){b.addEventListener('click',function(){play(b.dataset.flow)})});
})();
