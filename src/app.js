const $=i=>document.getElementById(i),E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=s=>s.trim().split('\n').map(l=>l.split(' | ').map(x=>x.trim()));
const C=T(CARDS).map(([f,name,who,when,k,say,move,more,src],i)=>({i,f,name,who,when,k,say,move,more,src}));
const F={all:'Everyone',ai:'AI',money:'Money',work:'Work',life:'Life',science:'Science',math:'Math',build:'Founders',teach:'Teachers',ideas:'History and ideas'};
const A=(u,t)=>`<a href="${E(u)}" target="_blank" rel="noopener">${t}</a>`,host=u=>new URL(u).hostname.replace(/^www\./,'');
/* saved moves */
const MAX=6;let my=[];try{my=JSON.parse(localStorage.getItem('carry27')||'[]').filter(x=>typeof x==='string').slice(0,MAX)}catch(e){}
const btn=m=>`<button class="add${my.includes(m)?' on':''}" data-m="${E(m)}">${my.includes(m)?'In my 2027':'Take it'}</button>`;
function sync(){try{localStorage.setItem('carry27',JSON.stringify(my))}catch(e){}
 $('cnt').textContent=my.length?`My 2027 (${my.length})`:'My 2027';
 document.querySelectorAll('.add').forEach(b=>{const o=my.includes(b.dataset.m);b.classList.toggle('on',o);b.textContent=o?'In my 2027':'Take it'});
 document.querySelectorAll('[data-pal]').forEach(e=>{if(!e.src)e.src=img(e.dataset.pal,'A')});$('list').innerHTML=my.length?my.map((m,i)=>`<li>${E(m)}<button data-x="${i}" aria-label="Remove ${E(m)}">Remove</button></li>`).join(''):'<li style="color:var(--mut)">Nothing here yet. Press “Take it” on any line above.</li>';draw()}
function toggle(m){const i=my.indexOf(m);if(i>=0)my.splice(i,1);else if(my.length>=MAX){$('cnt').textContent='Six is enough';setTimeout(sync,1500);return}else my.push(m);sync();$('cnt').classList.remove('pop');void $('cnt').offsetWidth;$('cnt').classList.add('pop')}
document.addEventListener('click',e=>{const b=e.target.closest('.add');if(b)return toggle(b.dataset.m);const x=e.target.closest('[data-x]');if(x){my.splice(+x.dataset.x,1);sync()}});
/* people */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:900px)').matches;
const P=new Map;C.forEach(c=>{if(!P.has(c.name))P.set(c.name,{name:c.name,who:c.who,f:c.f,l:[]});P.get(c.name).l.push(c)});
const TAB={ai:'AI bosses',build:'Founders',teach:'Teachers',money:'Money',sci:'Science',work:'Work',life:'Life'};
const inTab={big:n=>BIG.includes(n.name),ai:n=>n.f==='ai',build:n=>n.f==='build',teach:n=>n.f==='teach'||['Michael Sandel','Arthur Brooks','Timothy Snyder','Terence Tao'].includes(n.name),money:n=>n.f==='money',sci:n=>n.f==='science'||n.f==='math',work:n=>n.f==='work'||n.name==='Jamie Dimon',life:n=>n.f==='life'||n.f==='ideas'};
/* colours run from night to dawn along the row */
const SKY=[[37,29,77],[70,52,128],[150,78,126],[232,102,84],[255,154,114],[255,195,160]];
const tone=v=>{const a=v*(SKY.length-1),i=Math.min(SKY.length-2,a|0),k=a-i,c=SKY[i].map((x,j)=>Math.round(x+(SKY[i+1][j]-x)*k));return`--c:rgb(${c});--t:${(c[0]*.299+c[1]*.587+c[2]*.114)>128?'#1d1739':'#fff'}`};
const qt=c=>c.k==='q'?'“'+E(c.say)+'”':E(c.say),oimg=k=>(window.IMG&&IMG['o/'+k])||`o/${k}.webp`,gimg=k=>(window.IMG&&IMG['g/'+k])||`g/${k}.webp`,pic=n=>ROOM[n]?`<img class="bs" loading="lazy" src="${gimg(ROOM[n][0]+'-b')}" alt="">`:THINGS[n]?`<img class="ob" loading="lazy" src="${oimg(THINGS[n])}" alt="">`:PHOTOS[n]?`<img src="${E(PHOTOS[n])}" alt="">`:`<span class="g" aria-hidden="true">${E(n.split(' ').pop()[0])}</span>`;
let tab='build',cur1=0,row=[],stop=false;
function stage(){row=[...P.values()].filter(inTab[tab]);
 $('stage').innerHTML=row.map((n,i)=>`<button class="p${ROOM[n.name]?' bu':THINGS[n.name]?' th':PHOTOS[n.name]?' im':''}" data-i="${i}" style="${tone(row.length>1?i/(row.length-1):0)}" aria-label="${E(n.name)}: open">${pic(n.name)}<span class="q">${qt(n.l[LEAD[n.name]||0])}</span><span class="n">${E(n.name)}<small>${E(n.who)}</small></span></button>`).join('');on(0);
 document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab))}
function on(i){cur1=i;[...$('stage').children].forEach((b,k)=>b.classList.toggle('on',k===i))}
$('tabs').innerHTML=Object.keys(TAB).map(t=>`<button data-t="${t}">${TAB[t]}</button>`).join('');$('tabs').onclick=e=>{const b=e.target.closest('button');if(b){tab=b.dataset.t;stop=true;stage()}};
const wide=matchMedia('(min-width:901px)');
$('stage').addEventListener('pointerover',e=>{const b=e.target.closest('.p');if(b&&e.pointerType!=='touch'){stop=true;on(+b.dataset.i)}});
$('stage').addEventListener('focusin',e=>{const b=e.target.closest('.p');if(b&&b.matches(':focus-visible')){stop=true;on(+b.dataset.i)}});
$('stage').onclick=e=>{const b=e.target.closest('.p');if(!b)return;const i=+b.dataset.i;stop=true;if(i!==cur1&&!wide.matches)return on(i);on(i);person(row[i],b.style.cssText)};
stage();setInterval(()=>{if(!stop&&wide.matches&&!document.hidden&&$('stage').getBoundingClientRect().top<innerHeight*.7&&$('stage').getBoundingClientRect().bottom>0&&!matchMedia('(prefers-reduced-motion:reduce)').matches)on((cur1+1)%row.length)},3200);
/* YouTube only plays inside a page that is really online; elsewhere the box is a link */
const LIVE=/^https?:$/.test(location.protocol)&&!/claude/.test(location.hostname);
function video(n){const v=VIDEOS[n];if(!v)return'';const u='https://www.youtube.com/watch?v='+v[0];return`<div><div class="vd">${LIVE?`<iframe src="https://www.youtube-nocookie.com/embed/${v[0]}?rel=0" title="${E(n)}: ${E(v[1])}" allow="autoplay;encrypted-media;fullscreen;picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`:`<a href="${u}" target="_blank" rel="noopener">Watch the talk<br>on YouTube</a>`}</div><div class="vc">${A(u,E(v[1]))}</div></div>`}
function person(n,st){if(!ok())return gate(()=>person(n,st),n.name);const d=$('dlg'),v=video(n.name),lr=LR.filter(c=>c.who===n.name);d.innerHTML=`<div class="xw"><button class="x">Close</button></div><div class="ph${v?' v':''}" style="${E(st)}">${pic(n.name)}<div><h2>${E(n.name)}</h2><p>${E(n.who)}</p></div>${v}</div>${lr.length?`<div class="lrn"><h3>Learn from them</h3>${lr.map(li).join('')}</div>`:''}<div class="pl">${n.l.map(c=>`<article><div><blockquote>${qt(c)}</blockquote><div class="s">${E(c.when)}. ${A(c.src,'Source: '+host(c.src))}</div></div><div><h3>${E(c.move)}</h3><p>${E(c.more)}</p>${btn(c.move)}</div></article>`).join('')}</div>`;d.showModal();d.scrollTop=0}
$('dlg').addEventListener('close',()=>{if($('dlg').open)return;$('dlg').innerHTML='';$('dlg').className=''});$('dlg').onclick=e=>{if(e.target===$('dlg')||e.target.closest('.x'))$('dlg').close()};
/* need: label -> three people (name, or name#n for their second line) */
const NEED={'AI scared me':['Sam Altman','Yuval Noah Harari','Peter Scholze'],'Money was tight':['Anvar Akhtamov','Greg Abel','Warren Buffett#1'],'I got stuck at work':['Lisa Su','Jamie Dimon#1','Essya Hanachi'],'I fell behind':['Andrej Karpathy#2','Fei-Fei Li','Satya Nadella#2'],'I felt too late':['Henri Kagan','Jennifer Doudna','Francis Halzen'],'I was lonely':['Arthur Brooks',"Conan O'Brien",'Michael Sandel'],'I was afraid to start':['Queen Latifah','Eric Church','Francis Halzen'],'The news wore me out':['Comfort Ero','Timothy Snyder','Ronny Chieng']};
const find=s=>{const[n,k]=s.split('#');return C.filter(c=>c.name===n)[+k||0]};
/* classes */
const LR=T(LEARN).map(([who,title,note,price,g,url],i)=>({i,who,title,note,price,g,url}));
const li=c=>`<button class="li" data-c="${c.i}"><span class="fc">${pic(c.who)}</span><b>${E(c.title)}</b><em class="${c.price==='Free'?'':'pd'}">${E(c.price)}</em><p>${E(c.who)}. ${E(c.note)}</p></button>`;
$('c3').innerHTML=[['rich','Get rich','abel','#ffd98a'],['smart','Get smart','brain','#ffc0d0'],['better','Get better','dumb','#c9d8ff']].map(([g,t,o,b])=>`<div class="gr" style="--gb:${b}"><img loading="lazy" src="${oimg(o)}" alt=""><h3>${t}</h3>${LR.filter(c=>c.g===g).map(li).join('')}</div>`).join('');
document.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=LR[+b.dataset.c];if(ok())window.open(c.url,'_blank','noopener');else gate(()=>{person(P.get(c.who),tone(.3))},c.who)});
/* the room: point at a person, they light up and speak */
if(window.IMG)$('all').src=gimg('all');document.querySelectorAll('[data-ob]').forEach(e=>e.src=oimg(e.dataset.ob));const RN=Object.keys(ROOM);let ri=-1,free=true;
$('bub').insertAdjacentHTML('beforebegin',RN.map((n,i)=>{const[f,x,y,w,h]=ROOM[n],fr=i>7,hh=fr?h:Math.min(h,(i===7?33.4:37)-y);return`<button class="fg${fr?' fr':''}" data-i="${i}" style="left:${x}%;top:${y}%;width:${w}%;height:${hh}%;z-index:${fr?2:1};--hh:${(h/hh*100).toFixed(2)}%" aria-label="${E(n)}"><img data-s="${gimg(f)}" alt=""></button>`}).join(''));
const F2=[...document.querySelectorAll('.fg')];
/* the big picture goes first, the cut-outs only after it */
{const A=$('all');let up=0;const cuts=()=>{if(up)return;up=1;const rd=()=>setTimeout(()=>$('pic').classList.add('rdy'),1500);A.decode?A.decode().then(rd,rd):rd();F2.forEach(f=>{const i=f.firstElementChild;i.src=i.dataset.s})};if(A.complete&&A.naturalWidth)cuts();else{A.addEventListener('load',cuts);if(!window.IMG)setTimeout(()=>{if(!A.naturalWidth)A.src='g/all.webp?r=w'},5000)}}
function room(i){if(i===ri)return;ri=i;F2.forEach((f,k)=>f.classList.toggle('on',k===i));$('pic').classList.toggle('on',i>=0);if(i<0)return;
 const n=P.get(RN[i]),[,x,y,w]=ROOM[n.name],v=VIDEOS[n.name],b=$('bub'),right=x+w/2<50,c=n.l[LEAD[n.name]||0],k=n.l.length,kl=LR.filter(q=>q.who===n.name).length,foot=[kl&&`${kl} ${kl>1?'classes':'class'}`,v&&'a video',`${k} ${k>1?'lessons':'lesson'}`].filter(Boolean).join(', ').replace(/, ([^,]*)$/,' and $1');
 b.innerHTML=`<div class="say">${qt(c)}</div><span class="wh">${E(n.name)}</span><span class="ro">${E(n.who)}. ${E(c.when)}.</span><br><span class="pr">Press for ${foot}</span>`;
 b.className='bub go '+(right?'r':'lf');b.style.cssText=right?`left:${x+w+1.6}%;top:${Math.max(4,y+2)}%`:`right:${100-x+1.6}%;top:${Math.max(4,y+2)}%`;b.style.animation='none';void b.offsetWidth;b.style.animation='';
 $('mc').innerHTML=`<div class="say">${qt(c)}</div><span class="wh">${E(n.name)}</span><span class="ro">${E(n.who)}. ${E(c.when)}.</span><br><button class="btn" data-open>Open ${foot}</button>`;
 if(small){const s=$('sc2'),W=$('pic').offsetWidth;s.scrollTo({left:W*(x+w/2)/100-innerWidth/2,behavior:calm?'auto':'smooth'})}}
const openR=i=>{const n=P.get(RN[i]);person(n,tone((i%8)/7))};
const HM=HIT.split('|').map(l=>{const o=[];for(const m of l.matchAll(/([_a-p])(\d+)/g))for(let n=+m[2];n--;)o.push('_abcdefghijklmnop'.indexOf(m[1])-1);return o});
const under=e=>{const b=$('all').getBoundingClientRect(),X=(e.clientX-b.left)/b.width*296|0,Y=(e.clientY-b.top)/b.height*148|0;for(let d=0;d<5;d++)for(const[dx,dy]of[[0,0],[d,0],[-d,0],[0,d],[0,-d]]){const v=(HM[Y+dy]||[])[X+dx];if(v>=0)return v}return-1};
$('pic').addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;free=false;const i=under(e);$('pic').style.cursor=i<0?'':'pointer';if(i>=0)room(i)});
$('pic').addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'){room(-1);setTimeout(()=>{free=ri<0},2500)}});
$('pic').addEventListener('focusin',e=>{const f=e.target.closest('.fg');if(f&&f.matches(':focus-visible')){free=false;room(+f.dataset.i)}});
$('pic').onclick=e=>{const f=e.target.closest('.fg'),i=f&&!e.detail?+f.dataset.i:under(e);if(i<0)return;free=false;if(small)return room(i);openR(i)};
$('mc').onclick=e=>{if(e.target.closest('[data-open]'))openR(ri)};$('sc2').addEventListener('touchstart',()=>{free=false},{passive:true});
/* until somebody touches it, the picture introduces itself */
const TOUR=[10,0,8,1,11,5,9,2,15,3,12,4,13,6,14,7];let ti=0;
const tour=()=>{const b=$('pic').getBoundingClientRect();if(!free||document.hidden||$('dlg').open||b.top>innerHeight*.72||b.bottom<innerHeight*.25)return;room(TOUR[ti++%16])};setTimeout(tour,400);setInterval(tour,3800);
/* the question */
$('np').textContent=P.size-Object.keys(ROOM).length;
const names=[...P.keys()],img=(k,q)=>(window.IMG&&IMG[k+q])||`c/${k}${q}.webp`;
const away=()=>{const b=$('crowd').getBoundingClientRect();return b.top>innerHeight*.95||b.bottom<innerHeight*.2};
/* the crowd: 24 little people, four for every goal. Hover a goal and its people jump. */
const ORD=[];for(let n=1;n<5;n++)for(const g of['happy','money','ai','start','learn','job'])ORD.push(g+n);
const R=small?4:2,per=24/R;
$('crowd').insertAdjacentHTML('beforeend',Array.from({length:R},(_,q)=>`<div class="rw" data-r="${q}">${ORD.slice(q*per,q*per+per).map((k,c)=>`<button class="gu" style="--d:${((q*7+c*5)%13)/5}" data-k="${k}" aria-label="${E(TALK[k])}"><i>${E(TALK[k])}</i><span><img class="a" loading="lazy" fetchpriority="low" src="${img(k,'A')}" alt="" width="560" height="800"><img class="bb" data-src="${img(k,'B')}" alt="" width="560" height="800"></span></button>`).join('')}</div>`).join(''));
const mob=()=>{const a=document.querySelectorAll('.gu');return a[Math.random()*a.length|0]};
const loadB=()=>document.querySelectorAll('.bb').forEach(b=>{if(b.dataset.src){b.src=b.dataset.src;delete b.dataset.src}});
addEventListener('load',()=>setTimeout(loadB,2000));
const team=g=>{$('crowd').classList.toggle('pick',!!g);document.querySelectorAll('.gu').forEach((m,i)=>{const o=!!g&&m.dataset.k.startsWith(g);m.classList.toggle('up',o);if(o)m.style.setProperty('--w8',(i%4)*70+'ms')})};
$('crowd').onclick=e=>{const m=e.target.closest('.gu');if(m&&!busy){goal=m.dataset.k.replace(/\d/,'');wall='';ans=[];team(goal);q2();if(small)$('card').scrollIntoView({block:'center',behavior:'smooth'})}};
/* somebody always has something to say */
let said;
if(!calm)setInterval(()=>{said&&said.classList.remove('say');if(document.hidden||away()||goal||busy||$('crowd').matches(':hover'))return;const l=[...document.querySelectorAll('.gu')].filter(m=>{const b=m.getBoundingClientRect();return m!==said&&b.left>40&&b.right<innerWidth-40&&(small||m.parentNode.dataset.r==='0')});said=l[Math.random()*l.length|0];said&&said.classList.add('say')},2600);
/* depth: the rows and the sun move a little with the pointer */
let look=0;if(!small&&!calm)addEventListener('pointermove',e=>{if(look||away())return;look=requestAnimationFrame(()=>{look=0;$('test').style.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3))})},{passive:true});
let goal='',wall='',ans=[],busy=false;
const dots=n=>`<div class="dt">${[0,1,2,3,4].map(i=>`<i class="${i<=n?'f':''}"></i>`).join('')}</div>`;
const ask=(n,t,b,back=1)=>{$('card').innerHTML=dots(n)+`<h3>${t}</h3><div class="o">${b}</div>${back?'<button class="bk">Back</button>':''}`};
function q1(){goal=wall='';ans=[];team('');ask(0,'In 2027 I want to',Object.entries(GOALS).map(([k,v])=>`<button data-g="${k}">${v}</button>`).join(''),0)}
function q2(){ans=[];ask(1,'What is in the way?',Object.entries(WALLS).map(([k,v])=>`<button data-w="${k}">${v}</button>`).join(''))}
function q3(){const c=CHECKS[ans.length];ask(2+ans.length,c[1],c[2].map((v,i)=>`<button data-a="${i}">${v}</button>`).join(''))}
$('card').onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;
 if(b.className==='bk'){if(ans.length){ans.pop();return q3()}if(wall){wall='';return q2()}return q1()}
 if(b.dataset.g){goal=b.dataset.g;team(goal);return q2()}
 if(b.dataset.w){wall=b.dataset.w;return q3()}
 if(b.dataset.a){ans.push(+b.dataset.a);ans.length<3?q3():count()}};
$('card').addEventListener('pointerover',e=>{const b=e.target.closest('[data-g]');if(b&&e.pointerType==='mouse'&&!busy)team(b.dataset.g)});$('card').addEventListener('pointerleave',()=>{if(!goal&&!busy)team('')});
const PCT=[0,17,33,50,67,83,100];
function count(){busy=true;const sc=PCT[ans.reduce((s,a)=>s+2-a,0)],G=goal,Wl=wall,An=[...ans];$('card').innerHTML='<h3>You are</h3><div class="rl"></div>';const o=$('card').querySelector('.rl');let t=0;
 [`${FACE[G]}${sc<60?'C':'A'}`,FACE[G]+'B',`n${sc}`].forEach(k=>{new Image().src=img(k,'')});
 const end=()=>{busy=false;gate(()=>result(G,Wl,An,sc));q1()};if(calm){o.textContent=sc+'%';return setTimeout(end,300)}
 (function step(){o.textContent=(t<16?Math.random()*100|0:sc)+'%';if(t++<16)setTimeout(step,40+t*t*.7);else setTimeout(end,500)})()}
/* the door: post link, then follow. One time, then everything is open */
let S={n:0};try{S=JSON.parse(localStorage.getItem('ready27')||'{"n":0}')}catch(e){}const saveS=()=>{try{localStorage.setItem('ready27',JSON.stringify(S))}catch(e){}};
const ok=()=>!FOLLOW||S.n===2,RX=/^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]+)\/status\/(\d+)/i;
/* until the door is open, everything under the test is blurred */
const lock=()=>{const l=!ok();document.documentElement.classList.toggle('lkd',l);$('lw').hidden=!l;$('lr').inert=l};
$('lf').innerHTML=['Jensen Huang','Warren Buffett','Sam Altman'].map(n=>`<img src="${gimg(ROOM[n][0]+'-b')}" alt="" loading="lazy">`).join('');lock();
$('lo').onclick=()=>gate(()=>$('classes').scrollIntoView(),'*');
document.addEventListener('click',e=>{const a=e.target.closest('nav a[href^="#"]');if(!a||ok())return;const t=a.getAttribute('href');if(t==='#top'||t==='#test'||t==='#classes')return;e.preventDefault();gate(()=>$(t.slice(1)).scrollIntoView(),'*')});
let after=null,forWho='',real=0,went=0,note='',chk=0,gone=0;
function gate(f,who){if(ok())return f();after=f;forWho=who||'';if($('dlg').open)$('dlg').close();setTimeout(()=>{step();const i=$('dlg').querySelector('input');if(i&&!small)i.focus()},0)}
function step(){const d=$('dlg');d.className='dr';const faces=(forWho&&ROOM[forWho]?[forWho]:['Jensen Huang','Warren Buffett','Sam Altman']).map(n=>`<img src="${gimg(ROOM[n][0]+'-b')}" alt="">`).join(''),L='<div class="xw"><button class="x">Close</button></div><div class="door"><div class="who">'+faces+'</div>';
 if(S.n===0){d.innerHTML=L+`<h2>${forWho==='*'?'One link, one follow, all yours':forWho?E(forWho.split(',')[0])+' is one step away':'Your result is ready'}</h2><p>Paste the link of the X post that brought you here.</p><form novalidate><input inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://x.com/${FOLLOW}/status/..." aria-label="Post link"><button class="btn">Next</button></form><p class="er" role="alert"></p><p>On X press Share, then Copy link.${POST?` <a class="op" href="${E(POST)}" target="_blank" rel="noopener">Show me the post</a>`:''}</p></div>`;
  d.querySelector('form').onsubmit=e=>{e.preventDefault();const m=RX.exec(d.querySelector('input').value.trim());const pid=(RX.exec(POST)||[])[2];if(!m||(pid?m[2]!==pid:m[1].toLowerCase()!==FOLLOW.toLowerCase())){d.querySelector('.er').textContent=m?(POST&&m[1].toLowerCase()===FOLLOW.toLowerCase()?'That is another post. Copy the one that brought you here.':POST?'That is another post. Copy the link of the right one.':`That post is not from @${FOLLOW}.`):'That is not a post link. On X press Share, then Copy link.';const f=e.target;f.classList.remove('shk');void f.offsetWidth;f.classList.add('shk');return}S.n=1;saveS();step()}}
 else{const l=real===1&&went!==2;d.innerHTML=L+`<h2>One follow and all 45 open</h2><p>${l?`Sign in with X. If you follow @${FOLLOW}, it opens at once.`:`Follow @${FOLLOW} on X and come back here.`}</p><div class="btns">${l?'<a class="btn" href="/api/login">Continue with X</a>':`<a class="btn" id="fo" href="https://x.com/intent/follow?screen_name=${FOLLOW}" target="_blank" rel="noopener">Follow @${FOLLOW}</a>`}${!l&&(went||real===1)?`<button class="btn o" id="fk">${real===1?'Check again':'I followed, open it'}</button>`:''}</div><p class="er" id="nt" role="status">${E(note)}</p></div>`;
  const f=$('fo');if(f)f.onclick=()=>{gone=Date.now();if(real<1)setTimeout(()=>{went=1;if(S.n===1&&d.open&&!$('fk'))step()},900)};const k=$('fk');if(k)k.onclick=lookX}
 if(!d.open)d.showModal()}
function win(){if(ok())return;S.n=2;saveS();lock();const f=after;after=null;$('dlg').close();if(f)setTimeout(f,60)}
async function lookX(){if(chk||S.n!==1)return;if(real<1)return win();chk=1;if($('nt'))$('nt').textContent='Checking with X...';let q={};try{q=await(await fetch('/api/check',{method:'POST'})).json()}catch(e){q={error:1}}chk=0;if(q.following||q.error)win();else if(q.login)location.href='/api/login';else{note=`Not yet. X says you do not follow @${FOLLOW}.`;step()}}
const cameBack=()=>{if(gone&&!document.hidden&&Date.now()-gone>1200){gone=0;setTimeout(lookX,500)}};addEventListener('focus',cameBack);document.addEventListener('visibilitychange',cameBack);
const backX=new URLSearchParams(location.search).get('x');if(backX){history.replaceState(null,'',location.pathname);if(backX==='ok'&&S.n)setTimeout(win,400);else{if(backX==='no'){went=2;note=`You do not follow @${FOLLOW} yet. Follow, then press Check again.`}else if(backX==='deny')note='X needs your OK to see the follow. Nothing is posted for you.';else if(backX==='err')real=-1;setTimeout(step,400)}}
if(!real&&FOLLOW&&LIVE)fetch('/api/status').then(q=>q.json()).then(q=>{if(q.ready){real=1;if($('dlg').className==='dr')step()}}).catch(()=>{});
function result(g,w,an,sc){const L=MATCH[g][w].map(find),n=P.get(L[0].name),v=VIDEOS[n.name],K=CLASSES[g],d=$('dlg'),V=VERDICT[g][sc<40?0:sc<80?1:2],low=sc<60,col=x=>x===0?'#25a565':x===1?'#ff9a2e':'#e8472b';d.className='res';
 d.innerHTML=`<div class="xw"><button class="x">Close</button></div><div class="top2"><canvas class="cf"></canvas><div class="l"><div class="k">You are</div><img class="nm" src="${img('n'+sc,'')}" alt="${sc}%"><div class="k" style="margin-bottom:16px">ready for 2027.</div><div class="rs2">${E(V)}</div></div><div class="who2"><img class="sd" src="${img(FACE[g],low?'C':'A')}" alt=""><img class="hp" src="${img(FACE[g],'B')}" alt=""></div></div>
 <div class="bars">${CHECKS.map((c,i)=>`<div><b>${c[0]}</b><u><i data-v="${[100,50,6][an[i]]}" style="background:${col(an[i])}"></i></u><em>${c[3][an[i]]}</em></div>`).join('')}</div>
 <div class="kit"><h3>What you carry into 2027</h3><div class="kc"><div><div class="bx">${ROOM[n.name]||THINGS[n.name]?pic(n.name):`<b>${E(n.name.split(' ').map(q=>q[0]).join('').slice(0,2))}</b>`}</div><small>The right person</small><h4>${E(n.name)}</h4><p>${E(n.who)}</p><p style="color:#fff;font-size:18px">${qt(L[0])}</p><p>${E(L[0].when)}. ${A(L[0].src,'Source')}</p>${v?A('https://www.youtube.com/watch?v='+v[0],'Watch the talk'):''}</div>
 <div><div class="bx"><img class="ch" src="${img(g+2,'B')}" alt=""></div><small>The right skill</small><h4>${E(L[1].move)}</h4><p>${E(L[1].more)}</p><p>From ${E(L[1].name)}. ${A(L[1].src,'Source')}</p></div>
 <div><div class="bx"><img class="ch" src="${img(g==='learn'?'learn4':'learn1','B')}" alt=""></div><small>The right knowledge</small><h4>${E(K[0])}</h4><p>${E(K[1])}</p>${A(K[2],'Open the class')}</div></div></div>
 <div class="end"><button class="btn go">I'm taking this with me</button><button class="btn" data-post>Post my ${sc}% on X</button><button class="btn o" data-card>Save my card</button><button class="btn o" data-more>More from ${E(n.name)}</button></div>`;
 d.showModal();d.scrollTop=0;requestAnimationFrame(()=>requestAnimationFrame(()=>d.querySelectorAll('.bars u i').forEach(b=>b.style.width=b.dataset.v+'%')));if(!low)setTimeout(()=>party(d),500);
 d.querySelector('.go').onclick=e=>{for(const m of[`Listen to ${n.name}`,L[1].move,`Take ${K[0]}`])if(!my.includes(m)&&my.length<MAX)my.push(m);sync();e.target.textContent='Saved to My 2027';d.scrollTo({top:0,behavior:'smooth'});party(d)};
 d.querySelector('[data-card]').onclick=()=>card(g,sc,V,n,L[1],K,low);
 d.querySelector('[data-more]').onclick=()=>{d.close();setTimeout(()=>person(n,tone(.3)),0)};
 d.querySelector('[data-post]').onclick=()=>window.open('https://x.com/intent/post?text='+encodeURIComponent(`I am ${sc}% ready for 2027.\n\n"${V}"\n\nHow ready are you?`)+(LIVE?'&url='+encodeURIComponent(location.origin+location.pathname):''),'_blank','noopener')}
/* a picture of the result, ready for a post */
const pull=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=u});
async function drawCard(g,sc,V,n,s2,K,low){const c=document.createElement('canvas'),x=c.getContext('2d'),W=c.width=1080,H=c.height=1350;const [num,who]=await Promise.all([pull(img('n'+sc,'')),pull(img(FACE[g],low?'C':'B'))]);
 const gr=x.createLinearGradient(0,0,0,H);[[0,'#efe8fb'],[.42,'#ffdccb'],[.7,'#ffb48f']].forEach(q=>gr.addColorStop(...q));x.fillStyle=gr;x.fillRect(0,0,W,H);
 const sg=x.createRadialGradient(800,520,40,800,620,470);[[0,'#fff3d6'],[.4,'#ffd08a'],[1,'#ff9a6c']].forEach(q=>sg.addColorStop(...q));x.fillStyle=sg;x.beginPath();x.arc(800,690,410,0,7);x.fill();
 x.fillStyle='#1d1739';try{x.letterSpacing='-2px'}catch(e){}x.font='800 58px B';x.fillText('I am',64,118);x.drawImage(num,-14,70,760,405);x.fillText('ready for 2027.',64,512);
 x.drawImage(who,500,235,560,800);x.font='800 62px B';let y=610;wrap(x,V,500).forEach(l=>{x.fillText(l,64,y);y+=66});
 x.fillStyle='#251d4d';x.beginPath();x.roundRect(40,976,1000,294,44);x.fill();const col=[['The right person',n.name],['The right skill',s2.move],['The right knowledge',K[0]]];
 col.forEach(([a,b],i)=>{const X=84+i*318;x.fillStyle='#ffc3a0';x.font='600 25px I';try{x.letterSpacing='0px'}catch(e){}x.fillText(a,X,1040);x.fillStyle='#fff';x.font='700 40px B';let yy=1096;wrap(x,b,290).slice(0,5).forEach(l=>{x.fillText(l,X,yy);yy+=44})});
 x.fillStyle='#1d1739';x.font='800 34px B';x.fillText('ready.2027',64,1322);x.textAlign='right';x.font='600 28px I';x.fillText('How ready are you?',1016,1322);return c}
const card=async(...a)=>{const c=await drawCard(...a);c.toBlob(b=>{const l=document.createElement('a');l.href=URL.createObjectURL(b);l.download=`ready-for-2027-${a[1]}.png`;l.click()})};
/* the worried one jumps, confetti falls */
function party(d){const w=d.querySelector('.who2');if(!w)return;w.classList.remove('on');void w.offsetWidth;w.classList.add('on');if(calm)return;const c=d.querySelector('.cf'),b=c.getBoundingClientRect(),r=Math.min(2,devicePixelRatio||1),x=c.getContext('2d');c.width=b.width*r;c.height=b.height*r;x.scale(r,r);
 const K=['#e8472b','#ffcf3a','#25a565','#3557d6','#ff7fa6','#ffffff'],Q=Array.from({length:150},(_,i)=>({x:b.width*(.72+(Math.random()-.5)*.1),y:b.height*.5,a:-Math.PI/2+(Math.random()-.5)*2.5,v:7+Math.random()*13,s:5+Math.random()*8,c:K[i%6],r:Math.random()*6,w:(Math.random()-.5)*.4}));Q.forEach(o=>{o.vx=Math.cos(o.a)*o.v;o.vy=Math.sin(o.a)*o.v});let t=0;
 (function f(){if(!d.open||t++>170){x.clearRect(0,0,b.width,b.height);return}x.clearRect(0,0,b.width,b.height);for(const o of Q){o.x+=o.vx;o.y+=o.vy;o.vx*=.975;o.vy=o.vy*.975+.32;o.r+=o.w;x.save();x.globalAlpha=Math.min(1,(170-t)/40);x.translate(o.x,o.y);x.rotate(o.r);x.scale(1,Math.abs(Math.cos(o.r*1.7))+.15);x.fillStyle=o.c;x.fillRect(-o.s/2,-o.s*.32,o.s,o.s*.64);x.restore()}requestAnimationFrame(f)})()}
q1();
/* year clock */
function tick(){const n=new Date(),y=n.getFullYear();let t='';if(y<2027){const s=Math.max(0,(new Date(2027,0,1)-n)/1e3|0),p=v=>String(v).padStart(2,'0');t=`${(s/3600|0)}:${p((s%3600)/60|0)}:${p(s%60)} left to get ready.`}else if(y===2027)t=`Day ${Math.floor((Date.UTC(y,n.getMonth(),n.getDate())-Date.UTC(y,0,1))/864e5)+1} of 365. See what you are missing.`;$('clock').textContent=t}tick();setInterval(tick,1000);
/* rows */
let cur='all',open=false;const by={};C.forEach(c=>(by[c.f]=by[c.f]||[]).push(c));
const MIX=[];for(let n=0;MIX.length<C.length;n++)for(const f in by)if(by[f][n])MIX.push(by[f][n]);
$('chips').innerHTML=Object.keys(F).map(f=>`<button data-f="${f}">${F[f]}</button>`).join('');$('chips').onclick=e=>{const b=e.target.closest('button');if(b){cur=b.dataset.f;rows()}};
function rows(){document.querySelectorAll('#chips button').forEach(b=>b.classList.toggle('on',b.dataset.f===cur));
 const all=cur==='all'?MIX:by[cur],L=cur==='all'&&!open?all.slice(0,6):all;
 $('rows').innerHTML=L.map(c=>`<article class="row" id="r${c.i}"><div class="said ${c.k}"><blockquote>${c.k==='q'?'“'+E(c.say)+'”':E(c.say)}</blockquote><div class="who"><b>${E(c.name)}</b><span>${E(c.who)}<br>${E(c.when)}. </span>${A(c.src,'Source: '+host(c.src))}</div></div><div class="does"><div><h3>${E(c.move)}</h3><p>${E(c.more)}</p></div>${btn(c.move)}</div></article>`).join('');
 $('more').hidden=L.length===all.length;$('more').textContent=`Show ${all.length-L.length} more`}
$('more').onclick=()=>{open=true;rows()};rows();
/* health */
$('hl').innerHTML=T(HEALTH).map(([n,t,m,s,u])=>`<article><div class="n">${E(n)}</div><div class="t">${E(t)}<small>${E(s)}. ${A(u,'Source')}</small></div><div class="m">${E(m)}</div>${btn(m.replace(/\.$/,''))}</article>`).join('');
/* money */
const usd=n=>'$'+Math.round(n).toLocaleString('en-US'),calc=()=>{const v=+$('debt').value;$('dv').textContent=usd(v);$('iv').textContent=usd(v*APR/100)};$('debt').oninput=calc;calc();
$('asrc').innerHTML=`At ${APR}%, the average US card rate in mid-2026, if the balance stays the same. ${A(APRSRC,'Source')}`;
$('rt').innerHTML='<tr><th>Rule</th><th>2026</th><th>2027</th></tr>'+T(RULES).map(r=>`<tr><td>${E(r[0])}</td><td class="o">${r[1]}</td><td>${r[2]}</td></tr>`).join('');
$('rsrc').innerHTML='Sources: '+RULESRC.map(u=>A(u,host(u))).join(', ');
/* books */
const COV=[['#e8472b','#fff'],['#251d4d','#ffc3a0'],['#ffc3a0','#1d1739'],['#2f6b62','#fff'],['#f3c63f','#1d1739'],['#a8587f','#fff'],['#fff','#1d1739'],['#8fb8e8','#1d1739']];
$('bk').innerHTML=T(BOOKS).map(([t,a,w,r],i)=>`<article><div class="cov" style="background:${COV[i%8][0]};color:${COV[i%8][1]}"><h3>${E(t)}</h3><span>${E(a)}</span></div><p><b>${E(w)}</b>${E(r)}.</p>${btn('Read '+t)}</article>`).join('');
$('bsrc').innerHTML='Sources: '+BOOKSRC.map(u=>A(u,host(u))).join(', ')+'. Covers are our own drawings, not the real ones.';
/* science */
$('sc').innerHTML=T(SCI).map(([h,t])=>`<li><h3>${E(h)}</h3><p>${E(t)}</p></li>`).join('');$('ssrc').innerHTML='Sources: '+SCISRC.map(u=>A(u,host(u))).join(', ');
/* mine */
$('own').onsubmit=e=>{e.preventDefault();const v=$('oi').value.trim();if(v&&!my.includes(v)){toggle(v);$('oi').value=''}};
$('rnd').onclick=()=>{const p=[...C].sort(()=>Math.random()-.5),s=new Set;my=[];for(const c of p)if(!s.has(c.f)&&my.length<3){s.add(c.f);my.push(c.move)}sync()};
$('save').onclick=()=>$('cv').toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='my-2027.png';a.click();$('msg').textContent='Saved. If nothing happened, press and hold the poster to save it.'});
$('post').onclick=()=>window.open('https://x.com/intent/post?text='+encodeURIComponent('My 2027:\n\n'+(my.length?my.map((m,i)=>`${i+1}. ${m}`).join('\n').slice(0,240):'Leave the year. Keep what it taught you.')),'_blank','noopener');
function wrap(x,s,w){const o=[];let l='';for(const q of s.split(' ')){const n=l?l+' '+q:q;if(x.measureText(n).width>w&&l){o.push(l);l=q}else l=n}o.push(l);return o}
function draw(){const c=$('cv'),x=c.getContext('2d'),W=1080,H=1500,g=x.createLinearGradient(0,0,W*.5,H);[[0,'#251d4d'],[.42,'#3a2c74'],[.7,'#a8587f'],[.88,'#ff9a72'],[1,'#ffc3a0']].forEach(s=>g.addColorStop(...s));x.fillStyle=g;x.fillRect(0,0,W,H);
 x.textBaseline='alphabetic';x.fillStyle='#ffc3a0';x.font='800 400px B';try{x.letterSpacing='-24px'}catch(e){}x.fillText('2027',52,370);try{x.letterSpacing='-1px'}catch(e){}
 const L=my.length?my:['Pick a few moves and they show up here'];let fs=68,b;for(;;fs-=3){x.font=`700 ${fs}px B`;b=L.map(m=>wrap(x,m,W-140));if(b.reduce((s,l)=>s+l.length*fs*1.08+fs*.52,0)<920||fs<34)break}
 x.fillStyle='#fff';let y=460+fs*.8;b.forEach(l=>{l.forEach(t=>{x.fillText(t,70,y);y+=fs*1.08});y+=fs*.52});
 x.font='600 30px B';x.fillStyle='#1d1739';x.fillText('ready.2027',70,H-52)}
sync();document.fonts&&Promise.all([document.fonts.load('800 40px B'),document.fonts.load('700 40px B')]).then(draw);
