/* BrainQuest screens + games. Difficulty scales with age and level, one step at a time. */
let story=STORIES.find(s=>s.id===S.lastStory)||STORIES[0],page=S.lastPage||0,world=WORLDS[0],libCat='All';
let curLevel=null,levelMistakes=0,gameMistakes=0;
const ageTier=()=>S.age==='4 – 6'?0:S.age==='10 – 12'?2:1;
const DIFF_NAMES=['Easy','Medium','Hard','Master'];
const getDiff=()=>S.diff==null?Math.min(3,ageTier()+1):S.diff;
function diffParams(game){
const d=getDiff();
const T={
memory:{pairs:[4,6,8,10][d],time:[75,60,50,40][d],peek:[4,3,2,0][d]},
logic:{rounds:[3,4,5,6][d],len:[4,5,5,6][d],kind:d<2?'shape':'number'},
word:{rounds:[3,4,5,6][d],missing:[1,1,2,3][d],tier:[0,1,1,2][d]},
focus:{grid:[9,12,16,20][d],rounds:[3,4,5,6][d],subtle:[0,0,1,2][d]},
pattern:{len:[4,5,6,8][d],show:[3000,2600,2200,1800][d]},
math:{rounds:[4,5,6,8][d],max:[10,20,50,100][d],ops:['+-','+-','+-x','+-x/'][d]},
think:{rounds:[4,5,6,8][d],tier:[0,1,2,2][d]}};
return T[game]}
function levelParams(lv){
const p={...lv.p},t=ageTier();
if(lv.type==='memory'){p.time+=t===0?15:t===2?-10:0;if(t===2)p.peek=Math.max(0,p.peek-1)}
if(lv.type==='pattern')p.show+=t===0?600:t===2?-400:0;
if(t===2&&p.rounds)p.rounds+=1;
return p}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const chev=`<span style="background:var(--p);color:#fff;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;flex:none">${ic('chevR','#fff')}</span>`;
const listCard=(img,t,d,tag,c,fn)=>`<button class="card row" style="width:100%;border:none;cursor:pointer;text-align:left" onclick="${fn}">
<img src="${imgSrc(img)}" style="width:86px;height:72px;object-fit:cover;border-radius:16px"><span class="grow">
<b style="font-size:18px;color:var(--ink)">${t}</b><br><span class="mut">${d}</span><br>
<span class="pill" style="background:${c};margin-top:6px">${tag}</span></span>${chev}</button>`;
const iconCard=(icon,t,d,tag,c,fn)=>`<button class="card row" style="width:100%;border:none;cursor:pointer;text-align:left" onclick="${fn}">
<span class="icwrap" style="width:72px;height:72px;border-radius:18px;background:${c}22;font-size:40px">${ic(icon)}</span><span class="grow">
<b style="font-size:18px;color:var(--ink)">${t}</b><br><span class="mut">${d}</span><br>
<span class="pill" style="background:${c};margin-top:6px">${tag}</span></span>${chev}</button>`;
const bellBtn=`<button class="back" onclick="go('notifications')" aria-label="Notifications">${ic('bell')}</button>`;
const searchBtn=`<button class="back" onclick="go('search')" aria-label="Search">${ic('search')}</button>`;
const diffBadge=()=>`<span class="diffbadge">${ic('chart')} ${DIFF_NAMES[getDiff()]} · Age ${S.age}</span>`;
function todayMissions(){
const seed=new Date().toDateString().split('').reduce((a,c)=>a+c.charCodeAt(0),0);
const pool=[...MISSION_POOL];const out=[];
for(let i=0;i<3;i++)out.push(pool.splice((seed+i*3)%pool.length,1)[0]);
return out}
function missionDone(kind){
const ms=todayMissions();let changed=false;
ms.forEach((m,i)=>{if(m[3]===kind&&!S.missions[i]){S.missions[i]=true;changed=true;
S.coins+=10;toast('Mission complete! +10 coins');sfx('coin')}});
if(changed)save()}
function finishGame(o){
/* o: {label, stars, coins, mistakes, maxMistakes} */
S.gamesWon++;S.playMins+=3;
if(curLevel){
const lv=curLevel;curLevel=null;
const st=o.mistakes===0?3:o.mistakes<=2?2:1;
S.levelStars[lv.n]=Math.max(S.levelStars[lv.n]||0,st);
const wasLocked=S.level<=lv.n;
if(S.level<=lv.n&&S.level<30)S.level=lv.n+1;
S.lastWin={st:o.stars,brain:Math.round(o.stars/2),label:o.label,level:lv.n,levelStars:st,
next:lv.n<30?lv.n+1:null};
missionDone('level');missionDone('game');
award(o.stars+st*5,o.coins+st*5,o.label);save();sfx('levelup');go('great');return}
S.lastWin={st:o.stars,brain:Math.round(o.stars/2),label:o.label};
missionDone('game');award(o.stars,o.coins,o.label);save();sfx('win');go('great')}
const V={
splash:()=>`<div style="text-align:center;padding-top:26px">
<div class="rise" style="display:flex;justify-content:center"><span style="background:linear-gradient(135deg,#8b5cf6,#6d28d9);border-radius:26px;padding:18px 20px;font-size:64px;line-height:1;box-shadow:0 16px 36px rgba(124,58,237,.45);display:flex">${ic('book','#fff')}</span></div>
<h1 class="rise d1" style="font-size:44px">Brain<span style="color:var(--p)">Quest</span></h1>
<p class="sub rise d2" style="font-size:17px">Read • Play • Discover</p>
<img class="heroimg rise d3" src="${imgSrc('hero')}" style="margin:22px 0;height:52dvh;object-fit:cover">
<button class="btn rise d4" onclick="go('welcome')">Start Adventure ${ic('chevR','#fff')}</button></div>`,

welcome:()=>`<div style="text-align:right"><button class="chip" onclick="go('home',true)">Skip</button></div>
<img class="heroimg rise" src="${imgSrc('read')}" style="height:38dvh;object-fit:cover;margin:14px 0 20px">
<h1 class="rise d1" style="text-align:center">Welcome to<br><span style="color:var(--p)">BrainQuest!</span></h1>
<p class="sub rise d2" style="text-align:center">24 stories, 30 levels and 7 brain games that grow with you!</p>
<div class="grid3 rise d3" style="margin:22px 0">
${[['book','Read Stories',"go('library',true)"],['brain','Train Your Brain',"go('brain',true)"],['trophy','Earn Rewards',"go('rewards',true)"]].map(x=>`<button class="card" style="text-align:center;margin:0;cursor:pointer" onclick="${x[2]}"><div style="font-size:38px;line-height:1.2">${ic(x[0])}</div><b style="color:var(--ink);font-size:14px">${x[1]}</b></button>`).join('')}
</div><button class="btn rise d4" onclick="go('language')">Start Adventure ${ic('chevR','#fff')}</button>
<div class="dots"><i class="on"></i><i></i><i></i></div>`,

language:()=>`${topbar('')}
<h1 style="text-align:center">Choose Your<br>Language</h1>
<p class="sub" style="text-align:center;margin-bottom:26px">Select your preferred language to continue</p>
${[['العربية','لنبدأ مغامرتنا!','flagAE'],['English',"Let's start our adventure!",'flagGB']].map(l=>`
<button class="opt ${S.lang===l[0]?'sel':''}" onclick="S.lang='${l[0]}';save();render()">
<span class="radio"></span><span class="grow"><b style="font-size:20px;color:var(--ink)">${l[0]}</b><br><span class="mut">${l[1]}</span></span>
<span style="font-size:40px;line-height:1">${ic(l[2])}</span></button>`).join('')}
<img src="${imgSrc('map')}" style="width:100%;height:150px;object-fit:cover;object-position:top;border-radius:24px;opacity:.85;margin:8px 0 18px">
<button class="btn" onclick="go('age')">Continue ${ic('chevR','#fff')}</button>`,

age:()=>`<div class="top"><button class="back" onclick="back()"><span class="flip" style="display:flex">${ic('chevL')}</span></button><span class="grow"></span><button class="chip" onclick="go('home',true)">Skip</button></div>
<h1 style="text-align:center">Choose Your<br>Age</h1>
<p class="sub" style="text-align:center;margin-bottom:24px">Challenges will match your age and grow step by step</p>
${[['4 – 6','Little Explorer','kid1'],['7 – 9','Brave Reader','kid2'],['10 – 12','Smart Thinker','kid3']].map(a=>`
<button class="opt ${S.age===a[0]?'sel':''}" onclick="S.age='${a[0]}';S.diff=null;save();render()">
<span style="font-size:62px;line-height:1">${ic(a[2])}</span><span class="grow"><b style="font-size:24px;color:var(--ink)">${a[0]}</b><br><span class="mut">${a[1]}</span></span>
<span class="radio"></span></button>`).join('')}
<button class="btn" style="margin-top:10px" onclick="go('character')">Next ${ic('chevR','#fff')}</button>`,

character:()=>`${topbar('')}
<h1 style="text-align:center">Create Your<br>Character</h1>
<p class="sub" style="text-align:center">Choose a look for your avatar</p>
<div style="position:relative;margin:18px 0">
<img class="heroimg" src="${imgSrc('hero')}" style="height:34dvh;object-fit:cover;object-position:top">
<span class="pill" style="position:absolute;left:14px;bottom:14px;background:${S.scarf};font-size:14px;padding:8px 16px;display:inline-flex;gap:6px;align-items:center">${ic('wand','#fff')} ${S.equipped?S.equipped:'Scarf'}</span>
${S.equipped?`<span class="icwrap" style="position:absolute;right:14px;top:14px;width:56px;height:56px;background:#fff;font-size:34px;box-shadow:0 8px 20px rgba(0,0,0,.25)">${ic(SHOP.find(i=>i[0]===S.equipped)[2])}</span>`:''}
</div>
<b style="color:var(--ink)">Scarf Colour</b>
<div style="display:flex;gap:12px;margin:12px 0 18px">${['#7c3aed','#ec4899','#0ea5e9','#22c55e','#f59e0b'].map(c=>`
<button aria-label="Scarf colour" onclick="S.scarf='${c}';save();render();toast('Scarf colour saved!')" style="width:54px;height:54px;border-radius:50%;background:${c};border:${S.scarf===c?'4px solid var(--ink)':'4px solid #fff'};box-shadow:0 6px 16px rgba(0,0,0,.18);cursor:pointer;display:flex;align-items:center;justify-content:center;color:#fff;font-size:22px">${S.scarf===c?ic('check','#fff'):''}</button>`).join('')}</div>
<b style="color:var(--ink)">Outfit</b>
<div class="grid3" style="margin:12px 0 22px">${[['coat','Coat'],['shirt','T-Shirt'],['backpack','Backpack']].map(e=>`
<button class="card" style="margin:0;font-size:42px;border:${S.outfit===e[0]?'3px solid var(--p)':'3px solid transparent'};cursor:pointer;padding:12px" onclick="S.outfit='${e[0]}';save();render();toast('Outfit saved!')">${ic(e[0])}<div style="font-size:13px;font-weight:900;color:var(--ink)">${e[1]}</div></button>`).join('')}</div>
<button class="btn" onclick="go('profile-create')">Next ${ic('chevR','#fff')}</button>`,

'profile-create':()=>`${topbar('')}
<h1 style="text-align:center">Create Your Profile</h1>
<p class="sub" style="text-align:center;margin-bottom:18px">Let's make it yours!</p>
<div style="text-align:center"><img src="${imgSrc('hero')}" style="width:140px;height:140px;object-fit:cover;object-position:top;border-radius:50%;border:5px solid ${S.scarf}"></div>
<label class="mut" style="display:block;margin:20px 0 8px">Your name</label>
<input type="text" id="nm" value="${S.name}" placeholder="Your name" autocomplete="off">
<b style="color:var(--ink);display:block;margin:22px 0 12px;text-align:center">What do you love?</b>
<div class="grid3">${[['book','Reading'],['gamepad','Games'],['rocket','Space'],['soccer','Sports'],['paw','Animals'],['flask','Science']].map(x=>`
<button class="card" style="margin:0;text-align:center;cursor:pointer;border:${S.loves.includes(x[1])?'3px solid var(--p)':'3px solid transparent'}" onclick="toggleLove('${x[1]}')">
<div style="font-size:36px;line-height:1.25">${ic(x[0])}</div><b style="color:var(--ink);font-size:14px">${x[1]}</b></button>`).join('')}</div>
<button class="btn" style="margin-top:24px" onclick="S.name=document.getElementById('nm').value.trim()||'Explorer';save();go('home',true);toast('Welcome, '+S.name+'!')">Let's Start ${ic('chevR','#fff')}</button>`,

home:()=>{const ls=STORIES.find(s=>s.id===S.lastStory)||STORIES[0];
const lv=LEVELS[Math.min(S.level,30)-1];const ms=todayMissions();
return `<div class="row" style="justify-content:space-between">${logo}${bellBtn}</div>
<div class="row" style="justify-content:space-between;margin:18px 0 12px">
<div><h2>Hello, <bdi>${S.name}</bdi>!</h2><p class="mut">Let's continue your adventure</p></div>${starPill()}</div>
<div style="position:relative" class="rise"><img class="heroimg" src="${imgSrc('hero')}" style="height:270px;object-fit:cover;object-position:center 18%">
<button class="card row" style="position:absolute;left:14px;right:14px;bottom:14px;margin:0;border:none;cursor:pointer;background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff;text-align:left" onclick="openStory('${ls.id}',true)">
<img src="${imgSrc(ls.img)}" style="width:56px;height:56px;border-radius:14px;object-fit:cover">
<span class="grow"><b style="font-size:17px">Continue Reading</b><br><span style="opacity:.85;font-weight:700">${ls.name}</span></span>
<span style="background:#fff;color:var(--pd);width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px">${ic('chevR')}</span></button></div>
<button class="card row" style="width:100%;border:none;cursor:pointer;text-align:left;margin-top:16px;background:linear-gradient(135deg,#fef3c7,#fde68a)" onclick="openLevelIntro(${lv.n})">
<span class="icwrap" style="width:58px;height:58px;background:#fff;font-size:32px;flex:none">${ic('flag')}</span>
<span class="grow"><b style="color:var(--ink);font-size:17px">Level ${lv.n}: ${lv.title}</b><br>
<span class="mut">${lv.skill} · ${lv.teach}</span></span>${chev}</button>
<div class="row" style="justify-content:space-between;margin:20px 0 12px"><h2>Daily Missions</h2>
<button class="chip" onclick="go('missions')">See all</button></div>
<div class="grid3">${ms.map((m,i)=>`
<button class="card" style="margin:0;text-align:center;cursor:pointer;border:none" onclick="missionGo('${m[3]}')">
<div style="font-size:38px;line-height:1.25">${ic(m[0])}</div><b style="color:var(--ink);font-size:14px">${m[1]}</b>
<div style="color:var(--gold);font-weight:900;display:flex;align-items:center;justify-content:center;gap:4px">${ic('coin')} +10 ${S.missions[i]?`<span style="color:#22c55e;display:flex">${ic('check')}</span>`:''}</div></button>`).join('')}</div>
<button class="btn" style="margin-top:20px" onclick="go('map')">${ic('map','#fff')} Adventure Map</button>
<button class="btn ghost" style="margin-top:12px" onclick="go('worlds')">${ic('rocket')} Choose a World</button>`},

map:()=>`${topbar('Adventure Map',`<button class="back" onclick="go('worlds')">${ic('map')}</button>`)}
<div class="mapwrap rise"><img src="${imgSrc('map')}">
<button class="mlabel" style="left:50%;top:13%" onclick="openWorld('story')"><span class="t">${ic('book','#fff')} Story Kingdom</span><small>24 stories</small></button>
<button class="mlabel" style="left:24%;top:34%;background:rgba(2,132,199,.92)" onclick="openWorld('discovery')"><span class="t">${ic('flask','#fff')} Discovery</span><small>Science</small></button>
<button class="mlabel" style="left:76%;top:34%;background:rgba(219,39,119,.92)" onclick="openWorld('brain')"><span class="t">${ic('brain','#fff')} Brain Kingdom</span><small>7 games</small></button>
<button class="mlabel" style="left:24%;top:58%;background:rgba(14,165,233,.92)" onclick="openWorld('number')"><span class="t">${ic('chart','#fff')} Number Mt.</span><small>Maths</small></button>
<button class="mlabel" style="left:76%;top:58%;background:rgba(22,163,74,.92)" onclick="openWorld('word')"><span class="t">${ic('abc','#fff')} Word Forest</span><small>Language</small></button>
<button class="mlabel" style="left:50%;top:82%;background:rgba(30,27,75,.92)" onclick="openWorld('space')"><span class="t">${ic('rocket','#fff')} Space Station</span><small>Stars</small></button></div>
<div class="card row" style="margin-top:16px"><img src="${imgSrc('read')}" style="width:54px;height:54px;border-radius:50%;object-fit:cover">
<b style="color:var(--ink)">Six worlds, 30 levels, 24 stories. Climb one step at a time!</b></div>`,

missions:()=>{const ms=todayMissions();const done=S.missions.filter(Boolean).length;
return `${topbar('Daily Missions',`<span style="font-size:26px">${ic('calendar')}</span>`)}
<div class="card" style="background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff">
<div class="row"><span style="font-size:42px;line-height:1">${ic('gift','#fff')}</span><div class="grow"><b style="font-size:19px">Today's Missions</b>
<p style="opacity:.9;font-weight:700">New missions every day. Complete all three for bonus coins!</p></div></div>
<div class="bar" style="background:rgba(255,255,255,.3);margin-top:14px"><i style="width:${done/3*100}%"></i></div>
<p style="text-align:right;font-weight:900;margin-top:6px">${done} / 3</p></div>
${ms.map((m,i)=>`
<button class="card row" style="width:100%;border:none;cursor:pointer;text-align:left" onclick="missionGo('${m[3]}')">
<span style="font-size:40px;line-height:1">${ic(m[0])}</span><span class="grow"><b style="color:var(--ink);font-size:17px">${m[1]}</b><br><span class="mut">${m[2]}</span></span>
<span style="width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;background:${S.missions[i]?'#22c55e':'#ddd6fe'};font-size:18px">${S.missions[i]?ic('check','#fff'):''}</span></button>`).join('')}
<img class="heroimg" src="${imgSrc('read')}" style="height:210px;object-fit:cover;object-position:center 30%;margin:6px 0 16px">
<button class="btn" onclick="go('rewards')">View Rewards ${ic('chevR','#fff')}</button>`},

worlds:()=>`<div class="row" style="justify-content:space-between">${logo}${searchBtn}</div>
<h1 style="text-align:center;margin-top:16px">Choose a World</h1>
<p class="sub" style="text-align:center;margin-bottom:18px">Six worlds to explore!</p>
${WORLDS.map(w=>listCard(w.img,w.name,w.desc,w.prog,w.color,`openWorld('${w.id}')`)).join('')}
<button class="btn ghost" onclick="go('map')">${ic('map')} See Adventure Map</button>`,

world:()=>{const fav=S.favWorlds.includes(world.id);return `${topbar('World Details',
`<button class="back" onclick="toggleFavWorld()" aria-label="Favourite">${ic('heart',fav?'#ef4444':'#c4b5fd')}</button>`)}
<img class="heroimg rise" src="${imgSrc(world.img)}" style="height:230px;object-fit:cover">
<h1 style="text-align:center;margin-top:18px">${world.name}</h1>
<p class="sub" style="text-align:center;margin-bottom:18px">${world.desc}</p>
<div class="grid3">${[['chart','Levels','30'],['star','Difficulty',DIFF_NAMES[getDiff()]],['clock','Time','~ 10 min']].map(x=>`
<div class="card" style="margin:0;text-align:center"><div style="font-size:32px;line-height:1.25">${ic(x[0])}</div>
<span class="mut">${x[1]}</span><br><b style="color:var(--ink);font-size:18px">${x[2]}</b></div>`).join('')}</div>
<h2 style="margin:22px 0 12px">What you'll learn?</h2>
${world.learn.map(t=>`
<div class="row" style="margin-bottom:12px"><span style="background:var(--p);color:#fff;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;flex:none">${ic('check','#fff')}</span>
<b style="color:var(--ink)">${t}</b></div>`).join('')}
<button class="btn" style="margin-top:14px" onclick="startWorld()">Start Adventure ${ic('chevR','#fff')}</button>`},

levels:()=>`${topbar('Adventure Levels',starPill())}
<div class="row" style="margin-bottom:14px"><img src="${imgSrc('hero')}" style="width:72px;height:72px;border-radius:50%;object-fit:cover;object-position:top">
<div class="card teachcard" style="margin:0"><b style="color:var(--ink)">One step at a time, like stairs. Each level teaches you something new!</b></div></div>
<div style="text-align:center;margin-bottom:14px">${diffBadge()}</div>
<div class="lvlgrid">${LEVELS.map(lv=>{const un=lv.n<=S.level,st=S.levelStars[lv.n]||0;return `
<button class="lvl ${lv.n===S.level?'sel':''} ${un?'':'lock'}" onclick="${un?`openLevelIntro(${lv.n})`:"toast('Complete the level before this one to unlock it!')"}">
${un?'':`<span style="font-size:14px;line-height:1">${ic('lock')}</span>`}${lv.n}
<span class="stars">${[0,1,2].map(k=>ic('star',k<st?'#f59e0b':'#ddd6fe')).join('')}</span></button>`}).join('')}</div>
<div class="card row" style="margin-top:18px"><span style="font-size:38px;line-height:1">${ic('trophy')}</span>
<b style="color:var(--ink)">Replay any level to earn all 3 stars. Level 30 is the Math Quest Final!</b></div>`,

levelIntro:()=>{const lv=LEVELS[introLevel-1];
const icons={story:'book',memory:'puzzle',logic:'brain',word:'abc',focus:'target',pattern:'wand',math:'chart',think:'bulb'};
return `${topbar('Level '+lv.n,starPill())}
<div style="text-align:center">
<div class="icwrap rise" style="width:110px;height:110px;background:linear-gradient(135deg,#8b5cf6,#6d28d9);font-size:58px;box-shadow:0 16px 36px rgba(124,58,237,.4)">${ic(icons[lv.type],'#fff')}</div>
<h1 style="margin-top:18px">${lv.title}</h1>
<p class="sub">${lv.skill} · Level ${lv.n} of 30</p>
<div style="margin:14px 0">${diffBadge()}</div>
<div class="card teachcard" style="text-align:left"><div class="row"><span style="font-size:36px;line-height:1">${ic('bulb')}</span>
<div><b style="color:var(--ink)">Today you will learn</b><br><span class="mut">${lv.teach}</span></div></div></div>
<div class="card" style="text-align:left"><b style="color:var(--ink)">How stars work</b><br>
<span class="mut">No mistakes = 3 stars. Few mistakes = 2 stars. Finishing = 1 star. You can always replay to improve!</span></div>
<button class="btn" onclick="startLevel(${lv.n})">${ic('play','#fff')} Start Level ${lv.n}</button>
<button class="btn ghost" style="margin-top:12px" onclick="listenTeach(${lv.n})">${ic('speaker')} Listen</button></div>`},

library:()=>{const order={'4 – 6':['Easy','Medium','Hard'],'7 – 9':['Medium','Easy','Hard'],'10 – 12':['Hard','Medium','Easy']}[S.age]||['Easy','Medium','Hard'];
const list=STORIES.filter(s=>libCat==='All'||s.cat.includes(libCat)).sort((a,b)=>order.indexOf(a.lvl)-order.indexOf(b.lvl));
return `<div class="row" style="justify-content:space-between">${logo}${searchBtn}</div>
<h1 style="text-align:center;margin-top:14px">Story Library</h1>
<p class="sub" style="text-align:center">24 stories with voice narration!</p>
<img class="heroimg" src="${imgSrc('read')}" style="height:180px;object-fit:cover;object-position:center 30%;margin:16px 0">
<div class="chips">${['All','Adventure','Animals','Science'].map(c=>`<button class="chip ${libCat===c?'sel':''}" onclick="libCat='${c}';render()">${c}</button>`).join('')}</div>
${list.map(s=>listCard(s.img,s.name,s.desc,s.lvl+' · 8 pages',s.c,`openStory('${s.id}')`)).join('')}`},

reader:()=>{const bm=S.bookmarks.includes(story.id);return `${topbar(story.name,
`<span style="display:flex;gap:8px"><button class="back" onclick="toggleBookmark()" aria-label="Bookmark">${ic('heart',bm?'#ef4444':'#c4b5fd')}</button>
<button class="back" onclick="listen()" aria-label="Listen">${ic('speaker')}</button></span>`)}
<img class="heroimg rise" src="${imgSrc(story.img)}" style="height:250px;object-fit:cover">
<p class="rise d1" style="font-size:${S.textSize}px;line-height:1.55;color:var(--ink);font-weight:700;margin:24px 4px;min-height:150px">${story.pages[page]}</p>
<div class="row" style="justify-content:space-between">
<button class="back" style="width:54px;height:54px;font-size:26px" onclick="setPage(page-1)"><span class="flip" style="display:flex">${ic('chevL')}</span></button>
<b style="color:var(--mut);font-size:18px">${page+1} / ${story.pages.length}</b>
<button class="back" style="width:54px;height:54px;font-size:26px" onclick="nextPage()"><span class="flip" style="display:flex">${ic('chevR')}</span></button></div>
<div class="row" style="margin-top:20px">
<button class="btn grow" onclick="listen()">${ic('play','#fff')} Listen</button>
<button class="chip" onclick="cycleText()" aria-label="Text size">Aa ${S.textSize}</button></div>`},

quiz:()=>{const q=quizSet[quizI];return `${topbar('Story Quiz','<span class="starbar">'+ic('star')+' +20</span>')}
<div class="row" style="margin-bottom:16px"><img src="${imgSrc('hero')}" style="width:92px;height:92px;border-radius:50%;object-fit:cover;object-position:top">
<div class="card" style="margin:0;background:var(--pl)"><b style="color:var(--pd);font-size:18px">Question ${quizI+1} of ${quizSet.length}. Think before you tap!</b></div></div>
<div class="card"><h2 style="text-align:center">${q.q}</h2></div>
<div id="qwhy"></div>
${q.opts.map((o,i)=>`<button class="opt" onclick="answer(${i})"><span class="radio"></span>
<b style="color:var(--ink);font-size:16px">${o}</b></button>`).join('')}
<button class="btn" id="qnext" style="opacity:.45;pointer-events:none" onclick="nextQuiz()">${quizI===quizSet.length-1?'Finish':'Next'} ${ic('chevR','#fff')}</button>`},

great:()=>{const w=S.lastWin||{st:20,brain:10,label:'Done'};return `<div class="confetti">${Array.from({length:36},(_,i)=>`<i style="left:${Math.random()*100}%;background:${['#7c3aed','#f59e0b','#ec4899','#22c55e','#0ea5e9'][i%5]};animation-delay:${Math.random()*.8}s"></i>`).join('')}</div>
<div style="text-align:center;padding-top:16px">
<div style="font-size:110px;line-height:1.1;animation:pop .7s both">${ic('star')}</div>
<div class="pill" style="background:var(--p);font-size:22px;padding:10px 34px;border-radius:14px">${w.level?'Level '+w.level+' Complete!':'Great Job!'}</div>
${w.level?`<div style="font-size:44px;margin-top:14px;display:flex;justify-content:center;gap:6px">${[0,1,2].map(k=>ic('star',k<w.levelStars?'#f59e0b':'#ddd6fe')).join('')}</div>`:''}
<h2 style="margin:18px 0 4px">You completed the challenge!</h2>
<div class="grid3" style="margin:20px 0">
${[['star','+'+w.st,'Stars'],['brain','+'+w.brain,'Brain Points'],['trophy',w.label||'Done','Score']].map(x=>`
<div class="card" style="margin:0"><div style="font-size:40px;line-height:1.25">${ic(x[0])}</div><b style="color:var(--ink);font-size:20px">${x[1]}</b><br><span class="mut">${x[2]}</span></div>`).join('')}</div>
<img class="heroimg" src="${imgSrc('read')}" style="height:200px;object-fit:cover;object-position:top;margin-bottom:18px">
${w.next?`<button class="btn" onclick="openLevelIntro(${w.next})">Next Level ${w.next} ${ic('chevR','#fff')}</button>`:
`<button class="btn" onclick="go('challenges')">Next Challenge ${ic('chevR','#fff')}</button>`}
<button class="btn ghost" style="margin-top:12px" onclick="go('home',true)">Back to Home</button></div>`},

challenges:()=>`<div class="row" style="justify-content:space-between">${logo}
<button class="back" onclick="go('achievements')" aria-label="Achievements">${ic('trophy')}</button></div>
<h1 style="text-align:center;margin-top:14px">Challenges</h1>
<p class="sub" style="text-align:center">Show what you've learned!</p>
<div style="text-align:center;margin:12px 0">${diffBadge()}</div>
<img class="heroimg" src="${imgSrc('hero')}" style="height:170px;object-fit:cover;object-position:top;margin-bottom:16px">
${listCard('rabbit','Story Quiz','Questions about your story','Think hard','#22c55e','startQuiz()')}
${iconCard('abc','Word Adventure','Missing letters and meanings','Spelling','#f59e0b','startWord()')}
${iconCard('bulb','Think & Choose','Science and clever questions','Thinking','#ef4444','startThink()')}
${iconCard('chart','Math Quest','Fast maths and word problems','Maths','#0ea5e9','startMath()')}`,

brain:()=>`<div class="row" style="justify-content:space-between">${logo}
<button class="back" onclick="go('settings')" aria-label="Settings">${ic('gear')}</button></div>
<h1 style="text-align:center;margin-top:14px">Brain Games</h1>
<p class="sub" style="text-align:center">Train your brain and have fun!</p>
<div class="row" style="justify-content:center;gap:8px;margin:14px 0;flex-wrap:wrap">
${DIFF_NAMES.map((n,i)=>`<button class="chip ${getDiff()===i?'sel':''}" onclick="S.diff=${i};save();render()">${n}</button>`).join('')}</div>
<p class="mut" style="text-align:center;margin-bottom:14px">Difficulty for age ${S.age}. Harder = more stars!</p>
${iconCard('puzzle','Memory Challenge','Match pairs against the clock',diffParams('memory').pairs+' pairs','#7c3aed',"startMemoryGame()")}
${iconCard('brain','Logic Puzzle','Patterns that make you think',diffParams('logic').rounds+' rounds','#ec4899','startLogic()')}
${iconCard('wand','Pattern Builder','Remember the sequence',diffParams('pattern').len+' shapes','#0ea5e9','startPattern()')}
${iconCard('target','Focus Challenge','Spot the different one',diffParams('focus').grid+' tiles','#22c55e','startFocus()')}
${iconCard('chart','Math Quest','Add, subtract, multiply, divide',diffParams('math').rounds+' questions','#f59e0b','startMath()')}
${iconCard('abc','Word Adventure','Missing letters, real meanings',diffParams('word').rounds+' words','#16a34a','startWord()')}
${iconCard('bulb','Think & Choose','Science and clever thinking',diffParams('think').rounds+' questions','#ef4444','startThink()')}`,

memory:()=>`${topbar('Memory Game','<span class="starbar">'+ic('clock')+' <span id="mtime">00:00</span></span>')}
<p class="sub" style="text-align:center;margin-bottom:6px" id="mmsg">Memorise the cards!</p>
<p class="mut" style="text-align:center;margin-bottom:14px">Moves: <span id="mmoves">0</span> · Mistakes: <span id="mmist">0</span></p>
<div class="mem" id="memgrid"></div>
<div class="row" style="justify-content:space-between;margin-top:20px">
<span class="starbar">${ic('star')} <span id="mpairs">0</span> / <span id="mtotal">6</span></span>
<button class="chip" onclick="startMemoryGame(true)">${ic('restart')} Restart</button></div>`,

logic:()=>{const p=logicCur;return `${topbar('Logic Puzzle','<span class="starbar">'+ic('star')+' 20</span>')}
<div class="card" style="background:var(--pl);text-align:center"><b style="color:var(--pd);font-size:18px">Complete the pattern</b>
<div class="mut" style="margin-top:4px">Round ${logicRound+1} of ${logicParams.rounds} · Mistakes: ${gameMistakes}</div></div>
<div class="card row" style="justify-content:space-around;font-size:42px;padding:22px;line-height:1;flex-wrap:wrap">
${p.seq.map(s=>`<span>${logicCell(s)}</span>`).join('')}<span style="border:3px dashed #c4b5fd;border-radius:14px;width:58px;height:58px;display:flex;align-items:center;justify-content:center;color:var(--p);font-size:28px;font-weight:900" id="lslot">?</span></div>
<div class="grid3" style="grid-template-columns:repeat(4,1fr)">${p.opts.map((o,i)=>`
<button class="card lopt" style="margin:0;font-size:40px;cursor:pointer;border:3px solid transparent;line-height:1.2" onclick="pickLogic(this,${i})">${logicCell(o)}</button>`).join('')}</div>
<div id="lwhy"></div>
<img class="heroimg" src="${imgSrc('hero')}" style="height:180px;object-fit:cover;object-position:center 20%;margin:16px 0">
<button class="btn" onclick="checkLogic()">Check ${ic('chevR','#fff')}</button>`},

word:()=>{const w=wordCur;return `${topbar('Word Adventure','<span class="starbar">'+ic('star')+' 15</span>')}
<p class="sub" style="text-align:center">Round ${wordRound+1} of ${wordParams.rounds} · Mistakes: ${gameMistakes}</p>
<div class="card teachcard" style="text-align:center;margin-top:14px"><span class="mut">Hint</span><br>
<b style="color:var(--ink);font-size:18px">${w.hint}</b></div>
<div class="card" style="text-align:center"><h2>Which word is correct?</h2>
<p style="font-size:38px;font-weight:900;letter-spacing:8px;color:var(--pd);margin-top:10px">${w.blank}</p>
<button class="chip" style="margin-top:10px" onclick="listenWord('${w.word.toLowerCase()}')">${ic('speaker')} Hear the word</button></div>
<div id="wwhy"></div>
${w.opts.map((o,i)=>`<button class="opt wopt" onclick="answerWord(this,${i})"><span class="radio"></span>
<b style="color:var(--ink);font-size:19px;letter-spacing:2px">${o}</b></button>`).join('')}`},

focus:()=>`${topbar('Focus Challenge','<span class="starbar">'+ic('star')+' 15</span>')}
<p class="sub" style="text-align:center;margin-bottom:6px">Tap the different one!</p>
<p class="mut" style="text-align:center;margin-bottom:16px">Round <span id="fround">1</span> of ${focusParams.rounds} · Mistakes: <span id="fmist">0</span></p>
<div class="grid3" id="fgrid" style="grid-template-columns:repeat(4,1fr)"></div>`,

pattern:()=>`${topbar('Pattern Builder','<span class="starbar">'+ic('star')+' 15</span>')}
<p class="sub" style="text-align:center" id="pmsg">Watch the pattern</p>
<p class="mut" style="text-align:center;margin-bottom:10px">Mistakes: <span id="pmist">0</span></p>
<div class="card row" id="pseq" style="justify-content:center;gap:14px;font-size:46px;padding:24px;line-height:1;min-height:100px;flex-wrap:wrap"></div>
<div class="grid3" id="popts"></div>
<button class="btn ghost" style="margin-top:16px" onclick="startPattern(true)">${ic('restart')} Restart</button>`,

math:()=>{const q=mathCur;return `${topbar('Math Quest','<span class="starbar">'+ic('star')+' 20</span>')}
<p class="sub" style="text-align:center">Question ${mathRound+1} of ${mathParams.rounds} · Mistakes: ${gameMistakes}</p>
<div class="card" style="margin-top:16px;padding:28px 16px"><div class="bigq">${q.text}</div>
${q.hint?`<p class="mut" style="text-align:center;margin-top:10px">${q.hint}</p>`:''}</div>
<div id="mwhy"></div>
<div class="grid3" style="grid-template-columns:1fr 1fr">${q.opts.map((o,i)=>`
<button class="card mopt" style="margin:0;font-size:28px;font-weight:900;color:var(--ink);cursor:pointer;border:3px solid transparent;padding:20px" onclick="answerMath(this,${i})">${o}</button>`).join('')}</div>`},

think:()=>{const q=thinkCur;return `${topbar('Think & Choose','<span class="starbar">'+ic('star')+' 20</span>')}
<p class="sub" style="text-align:center">Question ${thinkRound+1} of ${thinkParams.rounds} · Mistakes: ${gameMistakes}</p>
<div class="card" style="margin-top:16px"><h2 style="text-align:center">${q.q}</h2>
<div style="text-align:center;margin-top:12px"><button class="chip" onclick="listenThink(${q.idx})">${ic('speaker')} Listen</button></div></div>
<div id="twhy"></div>
${q.opts.map((o,i)=>`<button class="opt topt" onclick="answerThink(this,${i})"><span class="radio"></span>
<b style="color:var(--ink);font-size:16px">${o}</b></button>`).join('')}`},

rewards:()=>`<div class="row" style="justify-content:space-between">${logo}
<button class="back" onclick="go('shop')" aria-label="Rewards Shop">${ic('gift')}</button></div>
<h1 style="text-align:center;margin-top:14px">Rewards Center</h1>
<p class="sub" style="text-align:center">Collect stars, unlock rewards!</p>
<div class="row" style="justify-content:center;gap:12px;margin:16px 0">${starPill()}${coinPill()}</div>
<img class="heroimg" src="${imgSrc('hero')}" style="height:200px;object-fit:cover;object-position:center 18%;margin-bottom:16px">
${iconCard('trophy','Achievements','View your badges!','12 badges','#7c3aed',"go('achievements')")}
${iconCard('gift','Rewards Shop','Get cool items!','12 items','#f59e0b',"go('shop')")}
${iconCard('flag','Adventure Levels','30 levels, one step at a time','Level '+Math.min(S.level,30)+' / 30','#22c55e',"go('levels')")}
${iconCard('cape','Character Gifts','Customize your hero!','Gifts','#ec4899',"go('character')")}`,

achievements:()=>{const badges=[
['book','Reader',S.storiesRead>=1,'Read 1 story'],['brain','Thinker',S.gamesWon>=1,'Win 1 game'],
['search','Discoverer',S.favWorlds.length>=1||S.storiesRead>=5,'Explore worlds'],
['star','Star Learner',S.stars>=100,'Earn 100 stars'],['mountain','Adventure Seeker',S.level>=5,'Reach Level 5'],
['rocket','Challenge Master',S.quizzesDone>=1,'Finish a quiz'],['medal','Level Climber',S.level>=10,'Reach Level 10'],
['gem','Star Collector',S.stars>=300,'Earn 300 stars'],['flask','Young Scientist',S.thinkWon>=3,'Win Think & Choose 3 times'],
['chart','Math Hero',S.mathWon>=3,'Win Math Quest 3 times'],['crown','Brain Champion',S.level>=20,'Reach Level 20'],
['trophy','Quest Legend',S.level>=30&&Object.keys(S.levelStars).length>=30,'Complete all 30 levels']];
const un=badges.filter(b=>b[2]).length;
return `${topbar('Achievements',`<span style="font-size:26px">${ic('trophy')}</span>`)}
<div style="text-align:center"><img src="${imgSrc('hero')}" style="width:140px;height:140px;border-radius:50%;object-fit:cover;object-position:top;border:5px solid #fde68a">
<div><span class="pill" style="background:var(--p);font-size:17px;padding:8px 26px;margin-top:-16px;position:relative">Little Explorer</span></div>
<p class="sub" style="margin:14px 0 18px">You've unlocked ${un} of 12 badges!</p></div>
<div class="grid3">${badges.map(b=>`
<div class="card" style="margin:0;text-align:center;position:relative;${b[2]?'':'opacity:.45;filter:grayscale(.7)'}">${b[2]?`<span style="position:absolute;top:8px;right:8px;background:var(--p);color:#fff;width:22px;height:22px;border-radius:50%;font-size:13px;display:flex;align-items:center;justify-content:center">${ic('check','#fff')}</span>`:`<span style="position:absolute;top:8px;right:8px;font-size:16px">${ic('lock')}</span>`}
<div style="font-size:42px;line-height:1.3">${ic(b[0])}</div><b style="color:var(--ink);font-size:13px">${b[1]}</b>
<div class="mut" style="font-size:11px">${b[3]}</div></div>`).join('')}</div>`},

shop:()=>`${topbar('Rewards Shop',coinPill())}
<div class="card row" style="background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff">
<img src="${imgSrc('read')}" style="width:70px;height:70px;border-radius:50%;object-fit:cover">
<b style="font-size:17px">Exchange your coins for amazing rewards!</b></div>
<div class="grid3" style="grid-template-columns:1fr 1fr">
${SHOP.map(it=>{const own=S.owned.includes(it[0]),eq=S.equipped===it[0];return `
<div class="card" style="margin:0;text-align:center"><div style="font-size:58px;line-height:1.25">${ic(it[2])}</div>
<b style="color:var(--ink)">${it[0]}</b><div style="color:var(--gold);font-weight:900;margin:4px 0 10px;display:flex;align-items:center;justify-content:center;gap:5px">${ic('coin')} ${it[1]}</div>
<button class="btn" style="padding:11px;${eq?'background:linear-gradient(135deg,#22c55e,#16a34a)':''}" onclick="buy('${it[0]}',${it[1]})">${eq?'Equipped':own?'Equip':'Get'}</button></div>`}).join('')}</div>
<button class="btn ghost" style="margin-top:16px" onclick="go('home',true)">Back to Home ${ic('chevR')}</button>`,

profile:()=>{const sk=skills(),overall=Math.round(sk.reduce((a,s)=>a+s[2],0)/sk.length);
return `<div class="row" style="justify-content:space-between">${logo}${bellBtn}</div>
<h1 style="text-align:center;margin-top:14px">Parent Dashboard</h1>
<p class="sub" style="text-align:center">Track your child's progress</p>
<img class="heroimg" src="${imgSrc('hero')}" style="height:180px;object-fit:cover;object-position:center 20%;margin:16px 0">
<button class="card row" style="width:100%;border:none;cursor:pointer;text-align:left" onclick="go('progress')">
<img src="${imgSrc('read')}" style="width:58px;height:58px;border-radius:50%;object-fit:cover">
<span class="grow"><b style="color:var(--ink);font-size:18px">${S.name}</b><br><span class="mut">Age: ${S.age} years · Level ${Math.min(S.level,30)} of 30</span></span>${chev}</button>
<div class="card"><b style="color:var(--ink)">Overall Progress</b>
<div class="row" style="margin-top:14px;justify-content:space-around">
<div style="width:104px;height:104px;border-radius:50%;background:conic-gradient(#22c55e 0 ${overall}%,#e9e4fb ${overall}%);display:flex;align-items:center;justify-content:center">
<div style="width:80px;height:80px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:900;color:var(--ink)">${overall}%</div></div>
<div><b style="color:var(--ink);font-size:20px;display:flex;align-items:center;gap:6px">${ic('star')} ${S.stars}</b><span class="mut">Total Stars</span><br><br>
<b style="color:var(--ink);font-size:20px;display:flex;align-items:center;gap:6px">${ic('book')} ${S.storiesRead}</b><span class="mut">Stories Read</span></div></div></div>
<div class="row" style="justify-content:space-between"><h2>Quick Insights</h2>
<button class="chip" onclick="go('weekly')">See all</button></div>
<div class="grid3" style="margin-top:12px">${[['book','Reading',sk[0][2]],['brain','Brain Skills',sk[1][2]],['chart','Maths',sk[4][2]]].map(x=>`
<button class="card" style="margin:0;text-align:center;cursor:pointer;border:none" onclick="go('progress')">
<div style="font-size:36px;line-height:1.25">${ic(x[0])}</div><b style="color:var(--ink);font-size:14px">${x[1]}</b><br>
<b style="color:var(--p)">${x[2]}%</b></button>`).join('')}</div>
<button class="btn ghost" style="margin-top:16px" onclick="go('settings')">${ic('gear')} Settings</button>`},

progress:()=>{const tabs={'This Week':[85,76,70,88,72],'This Month':[78,72,66,82,64],'All Time':[70,64,58,74,56]};
const base=tabs[progTab],sk=skills(),vals=base.map((v,i)=>Math.min(98,Math.round((v+sk[i][2])/2)));
const pts=vals.concat([vals[4]+4]).map((v,i)=>`${10+i*42},${125-v}`).join(' ');
return `${topbar('Learning Progress',`<span style="font-size:26px">${ic('chart')}</span>`)}
<div class="chips">${Object.keys(tabs).map(c=>`<button class="chip ${progTab===c?'sel':''}" onclick="progTab='${c}';render()">${c}</button>`).join('')}</div>
<h2 style="margin-bottom:14px">Skills Progress</h2>
${sk.map((s,i)=>`
<div class="card"><div class="row"><span style="font-size:32px;line-height:1">${ic(s[0])}</span><b class="grow" style="color:var(--ink)">${s[1]}</b><b style="color:var(--ink)">${vals[i]}%</b></div>
<div class="bar" style="margin-top:10px"><i style="width:${vals[i]}%;background:${s[3]}"></i></div></div>`).join('')}
<h2 style="margin:20px 0 12px">Activity Chart</h2>
<div class="card"><svg viewBox="0 0 320 140" style="width:100%">
<polyline points="${pts}" fill="none" stroke="#7c3aed" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
${pts.split(' ').map(p=>{const[x,y]=p.split(',');return `<circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#7c3aed" stroke-width="3"/>`}).join('')}
</svg><div class="row" style="justify-content:space-between;color:var(--mut);font-weight:800;font-size:13px">
<span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div>
<div class="card row" style="background:#fffbeb"><span style="font-size:42px;line-height:1">${ic('trophy')}</span>
<div><b style="color:var(--ink)">Nice progress!</b><br><span class="mut">${S.name} is learning and growing!</span></div></div>`},

weekly:()=>`${topbar('Weekly Report','')}
<div class="card row" style="background:var(--pl)"><span style="font-size:44px;line-height:1">${ic('calendar')}</span>
<div class="grow"><b style="color:var(--ink)">This Week</b><br><span class="mut">Level ${Math.min(S.level,30)} of 30 · ${Object.values(S.levelStars).reduce((a,b)=>a+b,0)} level stars</span></div>
<img src="${imgSrc('hero')}" style="width:66px;height:66px;border-radius:50%;object-fit:cover;object-position:top"></div>
<h2 style="margin:18px 0 12px">Summary</h2>
<div class="grid3">${[['book',S.weekStories,'Stories Read'],['clock',Math.floor(S.playMins/60)+'h '+(S.playMins%60)+'m','Play Time'],['star',S.stars,'Total Stars']].map(x=>`
<div class="card" style="margin:0;text-align:center"><div style="font-size:34px;line-height:1.25">${ic(x[0])}</div>
<b style="color:var(--ink);font-size:20px">${x[1]}</b><br><span class="mut" style="font-size:13px">${x[2]}</span></div>`).join('')}</div>
<div class="row" style="justify-content:space-between;margin:20px 0 12px"><h2>Top Activities</h2>
<button class="chip" onclick="go('progress')">See all</button></div>
<div class="card row"><img src="${imgSrc('map')}" style="width:70px;height:56px;border-radius:14px;object-fit:cover">
<div class="grow"><b style="color:var(--ink)">Adventure Levels</b><br><span class="mut">${Object.keys(S.levelStars).length} of 30 levels complete</span>
<div class="bar" style="margin-top:8px"><i style="width:${Object.keys(S.levelStars).length/30*100}%;background:linear-gradient(90deg,#8b5cf6,#6d28d9)"></i></div></div></div>
<div class="card row" style="background:#fffbeb"><span style="font-size:38px;line-height:1">${ic('bulb')}</span>
<div><b style="color:var(--ink)">Recommendations</b><br><span class="mut">Try the next level: it teaches one new skill at a time!</span></div></div>
<button class="btn" onclick="shareReport()">${ic('mail','#fff')} Share Report ${ic('chevR','#fff')}</button>`,

search:()=>`${topbar('Search','')}
<div class="row" style="background:#fff;border:3px solid #eeeafd;border-radius:18px;padding:4px 16px;margin-bottom:16px">
<span style="font-size:22px;display:flex">${ic('search')}</span>
<input type="text" id="sq" placeholder="Search stories, worlds, games" autocomplete="off"
style="border:none;flex:1;padding:13px 4px" oninput="doSearch(this.value)"></div>
<div id="sresults">${searchList('')}</div>`,

notifications:()=>{const left=S.missions.filter(m=>!m).length;const lv=LEVELS[Math.min(S.level,30)-1];
return `${topbar('Notifications','')}
${[['flag','Next Level','Level '+lv.n+': '+lv.title+' is waiting!',`openLevelIntro(${lv.n})`],
['bell','Daily Missions',left?left+' mission(s) waiting for you today!':'All missions complete. Great work!',"go('missions')"],
['gift','Rewards Shop','You have '+S.coins+' coins to spend.',"go('shop')"],
['trophy','Achievements','See your newest badges.',"go('achievements')"],
['book','New Stories','24 stories are waiting in the library.',"go('library',true)"]].map(n=>`
<button class="card row" style="width:100%;border:none;cursor:pointer;text-align:left" onclick="${n[3]}">
<span class="icwrap" style="width:54px;height:54px;background:#f5f0ff;font-size:30px;flex:none">${ic(n[0])}</span>
<span class="grow"><b style="color:var(--ink)">${n[1]}</b><br><span class="mut">${n[2]}</span></span>${chev}</button>`).join('')}`},

settings:()=>`${topbar('Settings','')}
<label class="mut" style="display:block;margin-bottom:8px">Your name</label>
<div class="row" style="margin-bottom:18px"><input type="text" id="sname" value="${S.name}" class="grow" autocomplete="off">
<button class="chip sel" style="padding:15px 22px" onclick="S.name=document.getElementById('sname').value.trim()||S.name;save();toast('Saved!');render()">Save</button></div>
<b style="color:var(--ink)">Language</b>
<div class="row" style="margin:12px 0 18px">${['English','العربية'].map(l=>`
<button class="chip ${S.lang===l?'sel':''}" style="flex:1;padding:14px" onclick="S.lang='${l}';save();render()">${l}</button>`).join('')}</div>
<b style="color:var(--ink)">Age</b>
<div class="row" style="margin:12px 0 18px">${['4 – 6','7 – 9','10 – 12'].map(a=>`
<button class="chip ${S.age===a?'sel':''}" style="flex:1;padding:14px" onclick="S.age='${a}';S.diff=null;save();render()">${a}</button>`).join('')}</div>
<b style="color:var(--ink)">Game Difficulty</b>
<div class="row" style="margin:12px 0 18px;flex-wrap:wrap">${DIFF_NAMES.map((n,i)=>`
<button class="chip ${getDiff()===i?'sel':''}" style="flex:1;padding:14px" onclick="S.diff=${i};save();render()">${n}</button>`).join('')}</div>
<div class="card row"><span style="font-size:32px;line-height:1">${ic('speaker')}</span>
<b class="grow" style="color:var(--ink)">Sound</b>
<button class="switch ${S.sound?'on':''}" aria-label="Sound" onclick="S.sound=!S.sound;save();render();if(S.sound)sfx('correct')"></button></div>
<div class="card row"><span style="font-size:32px;line-height:1">${ic('book')}</span>
<b class="grow" style="color:var(--ink)">Text Size</b>
<button class="chip" onclick="cycleText();render()">Aa ${S.textSize}</button></div>
<div class="card"><b style="color:var(--ink)">Credits</b><br><span class="mut">Sound effects by Kenney (kenney.nl), CC0 licence. Stories and illustrations made for BrainQuest.</span></div>
<button class="btn ghost" style="color:#dc2626;box-shadow:inset 0 0 0 2px #fecaca" onclick="confirmReset()">Reset Progress</button>`
};
let progTab='This Week',introLevel=1;
function skills(){const c=(b,n,m)=>Math.min(m,b+n);
return [['book','Reading',c(72,Math.floor(S.storiesRead/2),96),'#7c3aed'],
['brain','Memory',c(66,S.gamesWon*2,94),'#22c55e'],
['puzzle','Logic',c(62,S.gamesWon*2+S.quizzesDone,92),'#f59e0b'],
['bulb','Focus',c(80,S.gamesWon,97),'#0ea5e9'],
['chart','Maths',c(60,(S.mathWon||0)*4,95),'#ec4899']]}
function toggleLove(x){const i=S.loves.indexOf(x);i>=0?S.loves.splice(i,1):S.loves.push(x);save();render()}
function toggleFavWorld(){const i=S.favWorlds.indexOf(world.id);
i>=0?S.favWorlds.splice(i,1):S.favWorlds.push(world.id);save();render();
toast(i>=0?'Removed from favourites':'Added to favourites!')}
function toggleBookmark(){const i=S.bookmarks.indexOf(story.id);
i>=0?S.bookmarks.splice(i,1):S.bookmarks.push(story.id);save();render();
toast(i>=0?'Bookmark removed':'Story bookmarked!')}
function cycleText(){S.textSize=S.textSize>=26?20:S.textSize+3;save();if(cur==='reader')render()}
function startWorld(){
if(world.id==='story')go('levels');
else if(world.id==='brain')go('brain',true);
else if(world.id==='discovery')startThink();
else if(world.id==='number')startMath();
else if(world.id==='word')startWord();
else openStory('space')}
function openWorld(id){world=WORLDS.find(w=>w.id===id);go('world')}
function missionGo(kind){
if(kind==='story')openStory(pick(STORIES).id);
else if(kind==='level')openLevelIntro(Math.min(S.level,30));
else if(kind==='memory')startMemoryGame();
else if(kind==='focus')startFocus();
else if(kind==='math')startMath();
else if(kind==='think')startThink();
else if(kind==='word')startWord();
else go('brain',true)}
function openLevelIntro(n){introLevel=n;go('levelIntro')}
function listenTeach(n){const lv=LEVELS[n-1];
narrate('teach-'+n+'.mp3','Level '+n+'. '+lv.title+'. '+lv.teach)}
function startLevel(n){const lv=LEVELS[n-1];curLevel=lv;gameMistakes=0;const p=levelParams(lv);
sfx('open');
if(lv.type==='story'){openStory(STORIES[p.story%STORIES.length].id)}
else if(lv.type==='memory')startMemoryGame(false,p);
else if(lv.type==='logic')startLogic(p);
else if(lv.type==='word')startWord(p);
else if(lv.type==='focus')startFocus(p);
else if(lv.type==='pattern')startPattern(false,p);
else if(lv.type==='math')startMath(p);
else if(lv.type==='think')startThink(p)}
function openStory(id,resume){story=STORIES.find(s=>s.id===id);page=resume?(S.lastPage||0):0;
S.lastStory=id;S.lastPage=page;save();go('reader')}
function setPage(p){if(p<0)return toast('This is the first page');
page=Math.max(0,Math.min(story.pages.length-1,p));S.lastPage=page;save();render()}
function nextPage(){if(page<story.pages.length-1)setPage(page+1);
else{missionDone('story');S.storiesRead++;S.weekStories++;S.playMins+=4;save();startQuiz()}}
function listen(){toast('Listening...');
narrate(story.id+'-'+page+'.mp3',story.pages[page].replace(/<[^>]+>/g,''))}
/* ---- Story quiz: questions chosen by age tier ---- */
let quizSet=[],quizI=0,quizScore=0;
function startQuiz(){const t=ageTier();
const byTier=[0,1,2].map(k=>story.quiz.filter(q=>q[4]===k));
let chosen=t===0?[byTier[0][0],byTier[0][1],byTier[1][0]]
:t===1?[byTier[0][0],byTier[0][1],byTier[1][0],byTier[1][1]]
:[byTier[0][0],byTier[1][0],byTier[1][1],byTier[2][0],byTier[2][1]];
quizSet=chosen.map(q=>{let opts=t===0?q[1].slice(0,3):q[1];
const correct=q[1][q[2]];opts=shuffle(opts);
return{q:q[0],opts,a:opts.indexOf(correct),why:q[3]}});
quizI=0;quizScore=0;gameMistakes=0;answer.done=false;go('quiz')}
function answer(i){if(answer.done)return;answer.done=true;const q=quizSet[quizI];
document.querySelectorAll('.opt').forEach((el,j)=>{el.classList.toggle('sel',j===i);
el.classList.toggle('right',j===q.a);el.classList.toggle('wrong',j===i&&j!==q.a);
if(j===i&&j!==q.a)el.classList.add('shake')});
if(i===q.a){quizScore++;sfx('correct')}else{gameMistakes++;sfx('wrong')}
$('#qwhy').innerHTML=`<div class="whybox">${i===q.a?'Correct! ':'Good try! '}${q.why}</div>`;
const n=$('#qnext');n.style.opacity=1;n.style.pointerEvents='auto'}
function nextQuiz(){answer.done=false;
if(quizI<quizSet.length-1){quizI++;render()}
else{S.quizzesDone++;missionDone('story');
finishGame({label:quizScore+'/'+quizSet.length,stars:10+quizScore*4,coins:8+quizScore*3,mistakes:gameMistakes})}}
/* ---- Memory: pairs/time/peek scale with difficulty ---- */
let memParams=null,memTimer=null;
function startMemoryGame(restart,params){
memParams=params||diffParams('memory');gameMistakes=0;go('memory');
setTimeout(drawMemory,60)}
function drawMemory(){const faces=['apple','banana','grapes','strawberry','orange','pear','mango','kiwi','lemon','peach','cherry','melon']
.slice(0,memParams.pairs);
let deck=shuffle([...faces,...faces]),open=[],pairs=0,lock=true,sec=memParams.time,moves=0;
const g=$('#memgrid');if(!g)return;
g.className='mem'+(deck.length>16?' c5':deck.length<=9?' c3':'');
g.innerHTML=deck.map(f=>`<button class="mcard" data-f="${f}" aria-label="Memory card">${ic('star','#fff')}</button>`).join('');
$('#mpairs').textContent=0;$('#mtotal').textContent=memParams.pairs;
$('#mmoves').textContent=0;$('#mmist').textContent=0;
clearInterval(memTimer);
const tick=()=>{const t=$('#mtime');if(!t)return clearInterval(memTimer);
t.textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(Math.max(0,sec%60)).padStart(2,'0')};
tick();
const cards=[...g.querySelectorAll('.mcard')];
const flipUp=c=>{c.classList.add('open');c.innerHTML=fruit(c.dataset.f)};
const flipDown=c=>{c.classList.remove('open');c.innerHTML=ic('star','#fff')};
if(memParams.peek>0){cards.forEach(flipUp);$('#mmsg').textContent='Memorise the cards!';
setTimeout(()=>{if(cur!=='memory')return;cards.forEach(flipDown);lock=false;
$('#mmsg').textContent='Find the matching pairs';startClock()},memParams.peek*1000)}
else{$('#mmsg').textContent='Find the matching pairs';lock=false;startClock()}
function startClock(){memTimer=setInterval(()=>{sec--;tick();
if(sec<=10&&sec>0)sfx('tick');
if(sec<=0){clearInterval(memTimer);lock=true;sfx('wrong');
$('#mmsg').textContent='Time up! Tap Restart to try again!'}},1000)}
cards.forEach(c=>c.onclick=()=>{
if(lock||c.classList.contains('open'))return;
sfx('flip');flipUp(c);open.push(c);
if(open.length===2){lock=true;moves++;$('#mmoves').textContent=moves;const[a,b]=open;
if(a.dataset.f===b.dataset.f){a.classList.add('done');b.classList.add('done');pairs++;
$('#mpairs').textContent=pairs;open=[];lock=false;sfx('correct');
if(pairs===memParams.pairs){clearInterval(memTimer);missionDone('memory');
const bonus=Math.max(0,Math.floor(sec/5));
finishGame({label:pairs+'/'+memParams.pairs,stars:15+memParams.pairs*2+bonus,
coins:10+memParams.pairs*2,mistakes:gameMistakes})}}
else{gameMistakes++;$('#mmist').textContent=gameMistakes;sfx('wrong');
setTimeout(()=>{flipDown(a);flipDown(b);open=[];lock=false},800)}}})}
/* ---- Logic: shape patterns, then number patterns ---- */
let logicParams=null,logicRound=0,logicCur=null,logicPick=-1;
const SHAPES=['circleP','star','triangle','moon','square','sun','circleR','circleB','circleG','circleY'];
function logicCell(v){return typeof v==='number'
?`<span style="font-size:34px;font-weight:900;color:var(--ink)">${v}</span>`:shape(v)}
function makeLogic(p){
if(p.kind==='number'){
const kind=pick(p.len>=6?['grow','grow','times','const']:['const','grow','times']);
let seq=[],a=2+Math.floor(Math.random()*8);
if(kind==='const'){const k=2+Math.floor(Math.random()*6);
seq=Array.from({length:p.len},(_,i)=>a+i*k);var ans=a+p.len*k;var why='Each step adds '+k+'.'}
else if(kind==='grow'){let gap=1+Math.floor(Math.random()*3);seq=[a];
for(let i=1;i<p.len;i++){seq.push(seq[i-1]+gap);gap++}
var ans=seq[p.len-1]+gap;var why='The gap grows by 1 each time.'}
else{seq=Array.from({length:p.len},(_,i)=>a*Math.pow(2,i));
var ans=a*Math.pow(2,p.len);var why='Each number doubles.'}
let opts=[ans,ans+2,ans-2,ans+5].filter((v,i,arr)=>arr.indexOf(v)===i);
while(opts.length<4)opts.push(ans+opts.length*3+1);
opts=shuffle(opts.slice(0,4));
return{seq,opts,a:opts.indexOf(ans),why}}
const pool=shuffle(SHAPES);
const pat=pick([['A','B'],['A','A','B'],['A','B','C'],['A','B','B'],['A','B','A','C']]);
const map={A:pool[0],B:pool[1],C:pool[2]};
const full=Array.from({length:p.len+1},(_,i)=>map[pat[i%pat.length]]);
const seq=full.slice(0,p.len),sAns=full[p.len];
const opts=shuffle([sAns,...pool.filter(s=>s!==sAns).slice(0,3)]);
return{seq,opts,a:opts.indexOf(sAns),why:'The pattern '+pat.join(' ')+' repeats.'}}
function startLogic(params){logicParams=params||diffParams('logic');
logicRound=0;gameMistakes=0;logicCur=makeLogic(logicParams);logicPick=-1;go('logic')}
function pickLogic(el,i){logicPick=i;sfx('pop');
document.querySelectorAll('.lopt').forEach(c=>c.style.border='3px solid transparent');
el.style.border='3px solid var(--p)';$('#lslot').innerHTML=logicCell(logicCur.opts[i])}
function checkLogic(){if(logicPick<0)return toast('Choose an answer first!');
if(logicPick===logicCur.a){sfx('correct');logicRound++;
if(logicRound>=logicParams.rounds){
finishGame({label:logicParams.rounds+'/'+logicParams.rounds,
stars:12+logicParams.rounds*3,coins:10+logicParams.rounds*2,mistakes:gameMistakes})}
else{toast('Correct! Next pattern');logicCur=makeLogic(logicParams);logicPick=-1;render()}}
else{gameMistakes++;sfx('wrong');
$('#lwhy').innerHTML=`<div class="whybox" style="background:#fef2f2;border-color:#fecaca;color:#991b1b">Not quite. Hint: ${logicCur.why}</div>`;
renderLogicMistakes()}}
function renderLogicMistakes(){const el=document.querySelector('.card .mut');
if(el)el.textContent='Round '+(logicRound+1)+' of '+logicParams.rounds+' · Mistakes: '+gameMistakes}
/* ---- Word Adventure ---- */
let wordParams=null,wordRound=0,wordCur=null,wordLock=false,wordUsed=[];
function makeWord(p){
let pool=WORDS.filter(w=>w[2]<=p.tier&&!wordUsed.includes(w[0]));
if(!pool.length){wordUsed=[];pool=WORDS.filter(w=>w[2]<=p.tier)}
const[w,hint]=pick(pool);wordUsed.push(w);
const letters=w.split('');const idx=shuffle(letters.map((_,i)=>i).filter(i=>i>0))
.slice(0,Math.min(p.missing,w.length-2));
const blank=letters.map((c,i)=>idx.includes(i)?'_':c).join(' ');
const vowels='AEIOU';
const mutate=()=>{const a=w.split('');const i=idx[0]||1;
a[i]=vowels[Math.floor(Math.random()*5)];return a.join('')};
let opts=[w];let guard=0;
while(opts.length<4&&guard++<30){const m=mutate();if(!opts.includes(m))opts.push(m)}
opts=shuffle(opts);
return{word:w,hint,blank,opts,a:opts.indexOf(w)}}
function startWord(params){wordParams=params||diffParams('word');
wordRound=0;gameMistakes=0;wordUsed=[];wordLock=false;wordCur=makeWord(wordParams);go('word')}
function listenWord(w){narrate('word-'+w+'.mp3',w)}
function answerWord(el,i){if(wordLock)return;wordLock=true;
document.querySelectorAll('.wopt').forEach((e,j)=>{
e.classList.toggle('right',j===wordCur.a);
e.classList.toggle('wrong',j===i&&j!==wordCur.a);
if(j===i&&j!==wordCur.a)e.classList.add('shake')});
if(i===wordCur.a)sfx('correct');else{gameMistakes++;sfx('wrong')}
$('#wwhy').innerHTML=`<div class="whybox">${wordCur.word}: ${wordCur.hint}.</div>`;
setTimeout(()=>{wordLock=false;wordRound++;
if(wordRound>=wordParams.rounds){missionDone('word');
finishGame({label:(wordParams.rounds-Math.min(gameMistakes,wordParams.rounds))+'/'+wordParams.rounds,
stars:12+wordParams.rounds*3,coins:10+wordParams.rounds*2,mistakes:gameMistakes})}
else{wordCur=makeWord(wordParams);render()}},1100)}
/* ---- Focus: difference gets subtler ---- */
let focusParams=null,focusRound=0;
function startFocus(params){focusParams=params||diffParams('focus');
focusRound=0;gameMistakes=0;go('focus');setTimeout(drawFocus,60)}
function drawFocus(){const g=$('#fgrid');if(!g)return;
const base=pick(SHAPES);let diff;
if(focusParams.subtle===0)diff=pick(SHAPES.filter(s=>s!==base));
else if(focusParams.subtle===1){const sameShape={'circleP':'circleB','circleB':'circleG','circleG':'circleY','circleY':'circleR','circleR':'circleP'};
diff=sameShape[base]||pick(['circleP','circleB','circleG'])}
else diff=base;
const at=Math.floor(Math.random()*focusParams.grid);
$('#fround').textContent=focusRound+1;$('#fmist').textContent=gameMistakes;
const cell=(v,isDiff)=>{
if(focusParams.subtle===2&&isDiff)
return `<svg class="ic" viewBox="0 0 24 24" style="transform:rotate(180deg)">${''}</svg>`+shape(v);
return shape(v)};
g.innerHTML=Array.from({length:focusParams.grid},(_,i)=>
`<button class="card shapebtn" style="margin:0;${focusParams.subtle===2&&i===at?'filter:hue-rotate(28deg) saturate(1.5)':''}" onclick="tapFocus(${i===at},this)">${shape(i===at?diff:base)}</button>`).join('')}
function tapFocus(ok,el){if(!ok){gameMistakes++;sfx('wrong');el.classList.add('shake');
$('#fmist').textContent=gameMistakes;toast('Look carefully!');return}
sfx('correct');focusRound++;
if(focusRound>=focusParams.rounds){missionDone('focus');
finishGame({label:focusParams.rounds+'/'+focusParams.rounds,
stars:12+focusParams.rounds*3,coins:10+focusParams.rounds*2,mistakes:gameMistakes})}
else drawFocus()}
/* ---- Pattern Builder: sequence memory ---- */
let patParams=null,patSeq=[],patStep=0,patShow=false;
function startPattern(restart,params){patParams=params||diffParams('pattern');
if(!restart)gameMistakes=0;go('pattern');setTimeout(newPattern,60)}
function newPattern(){const pool=['star','circleP','triangle','moon','square','sun'];
patSeq=Array.from({length:patParams.len},()=>pick(pool));patStep=0;patShow=true;
const seq=$('#pseq'),msg=$('#pmsg'),opts=$('#popts');if(!seq)return;
$('#pmist').textContent=gameMistakes;
msg.textContent=tr('Watch the pattern');
seq.innerHTML=patSeq.map(s=>`<span>${shape(s)}</span>`).join('');
opts.innerHTML=pool.map(s=>
`<button class="card shapebtn" style="margin:0;opacity:.45" onclick="tapPattern('${s}')">${shape(s)}</button>`).join('');
setTimeout(()=>{if(cur!=='pattern')return;patShow=false;
seq.innerHTML=patSeq.map(()=>'<span style="color:#d6d0f5">?</span>').join('');
msg.textContent=tr('Your turn!')+' '+tr('Tap the shapes in the same order');
document.querySelectorAll('#popts .shapebtn').forEach(b=>b.style.opacity=1)},patParams.show)}
function tapPattern(s){if(patShow)return toast('Watch the pattern first!');
if(s===patSeq[patStep]){sfx('pop');patStep++;
const seq=$('#pseq');seq.children[patStep-1].innerHTML=shape(s);
if(patStep>=patSeq.length){
finishGame({label:patParams.len+'/'+patParams.len,stars:12+patParams.len*3,
coins:10+patParams.len*2,mistakes:gameMistakes})}}
else{gameMistakes++;sfx('wrong');toast('Try again! Watch once more');newPattern()}}
/* ---- Math Quest ---- */
let mathParams=null,mathRound=0,mathCur=null,mathLock=false;
function makeMath(p){
const op=pick(p.ops.split(''));let a,b,ans,text,hint='';
if(op==='+'){a=2+Math.floor(Math.random()*p.max);b=2+Math.floor(Math.random()*p.max);
ans=a+b;text=a+' + '+b+' = ?';
if(a%10+b%10>=10)hint='Tip: make a ten first.'}
else if(op==='-'){a=5+Math.floor(Math.random()*p.max);b=2+Math.floor(Math.random()*(a-2));
ans=a-b;text=a+' − '+b+' = ?'}
else if(op==='x'){a=2+Math.floor(Math.random()*11);b=2+Math.floor(Math.random()*11);
ans=a*b;text=a+' × '+b+' = ?';hint='Tip: '+a+' groups of '+b+'.'}
else{b=2+Math.floor(Math.random()*11);ans=2+Math.floor(Math.random()*11);a=b*ans;
text=a+' ÷ '+b+' = ?';hint='Tip: how many '+b+'s fit in '+a+'?'}
if(Math.random()<.3&&p.max>=20){ /* word problem */
const names=['Maya','Omar','Zara','Arjun','Noor','Adam'];
const things=['marbles','stickers','apples','coins','books','seeds'];
const n1=pick(names),th=pick(things);
if(op==='+'){text=n1+' has '+a+' '+th+' and gets '+b+' more. How many now?';hint=''}
else if(op==='-'){text=n1+' has '+a+' '+th+' and gives away '+b+'. How many are left?';hint=''}
else if(op==='x'){text='There are '+a+' boxes with '+b+' '+th+' in each. How many in all?';hint=''}
else{text=a+' '+th+' are shared equally among '+b+' friends. How many does each get?';hint=''}}
let opts=[ans];let guard=0;
while(opts.length<4&&guard++<40){const d=pick([1,2,3,5,10])*(Math.random()<.5?-1:1);
const v=ans+d;if(v>=0&&!opts.includes(v))opts.push(v)}
opts=shuffle(opts);
return{text,hint,opts,a:opts.indexOf(ans),ans}}
function startMath(params){mathParams=params||diffParams('math');
mathRound=0;gameMistakes=0;mathLock=false;mathCur=makeMath(mathParams);go('math')}
function answerMath(el,i){if(mathLock)return;mathLock=true;
document.querySelectorAll('.mopt').forEach((e,j)=>{
e.style.border=j===mathCur.a?'3px solid #22c55e':j===i?'3px solid #ef4444':'3px solid transparent';
e.style.background=j===mathCur.a?'#f0fdf4':j===i?'#fef2f2':'#fff';
if(j===i&&j!==mathCur.a)e.classList.add('shake')});
if(i===mathCur.a)sfx('correct');else{gameMistakes++;sfx('wrong')}
$('#mwhy').innerHTML=`<div class="whybox">The answer is ${mathCur.ans}. ${mathCur.hint}</div>`;
setTimeout(()=>{mathLock=false;mathRound++;
if(mathRound>=mathParams.rounds){missionDone('math');S.mathWon=(S.mathWon||0)+1;save();
finishGame({label:(mathParams.rounds-Math.min(gameMistakes,mathParams.rounds))+'/'+mathParams.rounds,
stars:12+mathParams.rounds*3,coins:10+mathParams.rounds*2,mistakes:gameMistakes})}
else{mathCur=makeMath(mathParams);render()}},1100)}
/* ---- Think & Choose ---- */
let thinkParams=null,thinkRound=0,thinkCur=null,thinkLock=false,thinkUsed=[];
function makeThink(p){
let pool=THINK.map((q,i)=>({q,i})).filter(x=>x.q[4]<=p.tier&&!thinkUsed.includes(x.i));
if(!pool.length){thinkUsed=[];pool=THINK.map((q,i)=>({q,i})).filter(x=>x.q[4]<=p.tier)}
const chosen=pick(pool);thinkUsed.push(chosen.i);
const q=chosen.q;const correct=q[1][q[2]];
const opts=shuffle(ageTier()===0?q[1].slice(0,3):q[1]);
return{q:q[0],opts,a:opts.indexOf(correct),why:q[3],idx:chosen.i}}
function startThink(params){thinkParams=params||diffParams('think');
thinkRound=0;gameMistakes=0;thinkUsed=[];thinkLock=false;thinkCur=makeThink(thinkParams);go('think')}
function listenThink(i){narrate('think-'+i+'.mp3',THINK[i][0])}
function answerThink(el,i){if(thinkLock)return;thinkLock=true;
document.querySelectorAll('.topt').forEach((e,j)=>{
e.classList.toggle('right',j===thinkCur.a);
e.classList.toggle('wrong',j===i&&j!==thinkCur.a);
if(j===i&&j!==thinkCur.a)e.classList.add('shake')});
if(i===thinkCur.a)sfx('correct');else{gameMistakes++;sfx('wrong')}
$('#twhy').innerHTML=`<div class="whybox">${thinkCur.why}</div>`;
setTimeout(()=>{thinkLock=false;thinkRound++;
if(thinkRound>=thinkParams.rounds){missionDone('think');S.thinkWon=(S.thinkWon||0)+1;save();
finishGame({label:(thinkParams.rounds-Math.min(gameMistakes,thinkParams.rounds))+'/'+thinkParams.rounds,
stars:12+thinkParams.rounds*3,coins:10+thinkParams.rounds*2,mistakes:gameMistakes})}
else{thinkCur=makeThink(thinkParams);render()}},1300)}
/* ---- Shop / search / misc ---- */
function buy(name,cost){if(S.owned.includes(name)){S.equipped=S.equipped===name?'':name;save();render();
return toast(S.equipped?name+' equipped!':name+' removed')}
if(S.coins<cost){sfx('wrong');return toast('Not enough coins yet — play more!')}
S.coins-=cost;S.owned.push(name);S.equipped=name;save();sfx('unlock');toast(name+' unlocked!');render()}
function shareReport(){shareText('BrainQuest Weekly Report for '+S.name+': Level '+Math.min(S.level,30)+
' of 30, '+S.weekStories+' stories read this week, '+S.stars+' total stars. Keep learning!')}
function searchList(q){q=q.trim().toLowerCase();
const items=[...STORIES.map(s=>({t:s.name,d:s.desc,img:s.img,fn:`openStory('${s.id}')`})),
...WORLDS.map(w=>({t:w.name,d:w.desc,img:w.img,fn:`openWorld('${w.id}')`})),
{t:'Adventure Levels',d:'30 levels, one step at a time',icon:'flag',fn:"go('levels')"},
{t:'Memory Challenge',d:'Match pairs against the clock',icon:'puzzle',fn:'startMemoryGame()'},
{t:'Logic Puzzle',d:'Patterns that make you think',icon:'brain',fn:'startLogic()'},
{t:'Math Quest',d:'Fast maths and word problems',icon:'chart',fn:'startMath()'},
{t:'Word Adventure',d:'Missing letters and meanings',icon:'abc',fn:'startWord()'},
{t:'Think & Choose',d:'Science and clever questions',icon:'bulb',fn:'startThink()'},
{t:'Focus Challenge',d:'Spot the different one',icon:'target',fn:'startFocus()'},
{t:'Rewards Shop',d:'Get cool items!',icon:'gift',fn:"go('shop')"}]
.filter(i=>!q||(i.t+' '+i.d).toLowerCase().includes(q));
if(!items.length)return `<div class="card" style="text-align:center"><div style="font-size:44px">${ic('search')}</div><b style="color:var(--ink)">Nothing found. Try another word!</b></div>`;
return items.map(i=>i.img?listCard(i.img,i.t,i.d,'BrainQuest','#7c3aed',i.fn)
:iconCard(i.icon,i.t,i.d,'Game','#7c3aed',i.fn)).join('')}
function doSearch(q){$('#sresults').innerHTML=searchList(q);translateDOM($('#sresults'))}
function confirmReset(){showModal(`<div style="font-size:56px;line-height:1.2">${ic('restart')}</div>
<h2 style="margin:10px 0">Reset Progress</h2>
<p class="mut" style="margin-bottom:20px">Are you sure? Your stars and progress will start again.</p>
<button class="btn" style="background:linear-gradient(135deg,#ef4444,#dc2626)" onclick="doReset()">Reset</button>
<button class="btn ghost" style="margin-top:12px" onclick="hideModal()">Cancel</button>`)}
function doReset(){const keep={name:S.name,lang:S.lang,age:S.age,diff:S.diff};
localStorage.removeItem('bq');Object.assign(S,{stars:0,coins:0,missions:[false,false,false],owned:[],
scarf:'#7c3aed',outfit:'coat',loves:['Reading'],level:1,levelStars:{},storiesRead:0,weekStories:0,
playMins:0,gamesWon:0,quizzesDone:0,mathWon:0,thinkWon:0,lastStory:'rabbit',lastPage:0,equipped:'',
bookmarks:[],favWorlds:[],lastWin:null},keep);
save();hideModal();go('home',true);toast('Progress reset. Fresh start!')}
function render(){const nav=$('#nav');renderNav();
document.getElementById('phone').dir=isAR()?'rtl':'ltr';
$('#app').innerHTML=`<section class="screen on ${NONAV.includes(cur)?'no-nav':''}">${V[cur]()}</section>`;
translateDOM($('#app'));translateDOM($('#nav'));
nav.classList.toggle('hide',NONAV.includes(cur));
document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('sel',b.dataset.nav===cur||
(['worlds','map','missions','notifications'].includes(cur)&&b.dataset.nav==='home')||
(['challenges','memory','logic','word','focus','pattern','math','think','levels','levelIntro'].includes(cur)&&b.dataset.nav==='brain')||
(['achievements','shop','character'].includes(cur)&&b.dataset.nav==='rewards')||
(['progress','weekly','settings'].includes(cur)&&b.dataset.nav==='profile')||
(['reader','quiz','world'].includes(cur)&&b.dataset.nav==='library')))}
render();
