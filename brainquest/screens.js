const WORLDS=[
{id:'story',name:'Story Kingdom',desc:'Read amazing stories',tag:'Reading',color:'#7c3aed',img:IMG.rabbit,prog:'3 / 9',
learn:['Reading comprehension','New vocabulary','Creative thinking']},
{id:'brain',name:'Brain Kingdom',desc:'Think and solve',tag:'Logic',color:'#ec4899',img:IMG.read,prog:'0 / 9',
learn:['Numbers and patterns','Problem solving','Focus and memory']},
{id:'discovery',name:'Discovery Island',desc:'Explore and learn',tag:'Science',color:'#f59e0b',img:IMG.map,prog:'1 / 9',
learn:['How our world works','Curious questions','Discovering nature']}];
const STORIES=[
{id:'rabbit',name:'The Brave Rabbit',desc:'A story about courage',lvl:'Easy',cat:['Adventure','Animals'],c:'#7c3aed',img:IMG.rabbit,pages:[
'Once upon a time, there was a little rabbit who wanted to be <b>brave</b>.','He faced many challenges, but he never gave up.',
'One day, the river was too wide. The rabbit took a deep breath and jumped with all his heart.',
'On the other side, all his friends cheered. "You did it!" they cried with joy.',
'The little rabbit smiled. Being brave means trying, even when you feel scared. The End.']},
{id:'turtle',name:'The Little Turtle',desc:'Never give up!',lvl:'Medium',cat:['Animals'],c:'#f59e0b',img:IMG.map,pages:[
'Slow and steady, the little turtle walked every day.','The fast hare laughed, "You will never win!"',
'But the turtle kept walking, one small step at a time.','At last, the turtle reached the finish line first!',
'Slow and steady wins the race. The End.']},
{id:'space',name:'Journey to Space',desc:'Explore the universe',lvl:'Hard',cat:['Adventure','Science'],c:'#ef4444',img:IMG.map,pages:[
'Zoom! The little rocket flew past the moon.','Stars twinkled like tiny diamonds in the sky.',
'The rocket visited a planet with beautiful rings.','Then it waved hello to the friendly sun.',
'What a wonderful universe we live in! The End.']}];
let story=STORIES.find(s=>s.id===S.lastStory)||STORIES[0],page=S.lastPage||0,quizI=0,quizScore=0,world=WORLDS[0],libCat='All';
const QUIZ=[
{q:'Why did the rabbit keep going?',o:['Because he was fast.','Because he never gave up.','Because he was hungry.'],a:1},
{q:'What did the rabbit learn in the story?',o:['To run faster','To never give up','To be the best'],a:1},
{q:'How did the rabbit cross the river?',o:['He swam slowly.','He asked for help.','He jumped with all his heart.'],a:2}];
const chev=`<span style="background:var(--p);color:#fff;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;flex:none">${ic('chevR','#fff')}</span>`;
const listCard=(img,t,d,tag,c,fn)=>`<button class="card row" style="width:100%;border:none;cursor:pointer;text-align:left" onclick="${fn}">
<img src="${img}" style="width:86px;height:72px;object-fit:cover;border-radius:16px"><span class="grow">
<b style="font-size:18px;color:var(--ink)">${t}</b><br><span class="mut">${d}</span><br>
<span class="pill" style="background:${c};margin-top:6px">${tag}</span></span>${chev}</button>`;
const iconCard=(icon,t,d,tag,c,fn)=>`<button class="card row" style="width:100%;border:none;cursor:pointer;text-align:left" onclick="${fn}">
<span class="icwrap" style="width:72px;height:72px;border-radius:18px;background:${c}22;font-size:40px">${ic(icon)}</span><span class="grow">
<b style="font-size:18px;color:var(--ink)">${t}</b><br><span class="mut">${d}</span><br>
<span class="pill" style="background:${c};margin-top:6px">${tag}</span></span>${chev}</button>`;
const bellBtn=`<button class="back" onclick="go('notifications')" aria-label="Notifications">${ic('bell')}</button>`;
const searchBtn=`<button class="back" onclick="go('search')" aria-label="Search">${ic('search')}</button>`;

const V={
splash:()=>`<div style="text-align:center;padding-top:26px">
<div class="rise" style="display:flex;justify-content:center"><span style="background:linear-gradient(135deg,#8b5cf6,#6d28d9);border-radius:26px;padding:18px 20px;font-size:64px;line-height:1;box-shadow:0 16px 36px rgba(124,58,237,.45);display:flex">${ic('book','#fff')}</span></div>
<h1 class="rise d1" style="font-size:44px">Brain<span style="color:var(--p)">Quest</span></h1>
<p class="sub rise d2" style="font-size:17px">Read • Play • Discover</p>
<img class="heroimg rise d3" src="${IMG.hero}" style="margin:22px 0;height:52dvh;object-fit:cover">
<button class="btn rise d4" onclick="go('welcome')">Start Adventure ${ic('chevR','#fff')}</button></div>`,

welcome:()=>`<div style="text-align:right"><button class="chip" onclick="go('home',true)">Skip</button></div>
<img class="heroimg rise" src="${IMG.read}" style="height:38dvh;object-fit:cover;margin:14px 0 20px">
<h1 class="rise d1" style="text-align:center">Welcome to<br><span style="color:var(--p)">BrainQuest!</span></h1>
<p class="sub rise d2" style="text-align:center">A magical adventure where reading and thinking help you grow!</p>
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
<img src="${IMG.map}" style="width:100%;height:150px;object-fit:cover;object-position:top;border-radius:24px;opacity:.85;margin:8px 0 18px">
<button class="btn" onclick="go('age')">Continue ${ic('chevR','#fff')}</button>`,

age:()=>`<div class="top"><button class="back" onclick="back()"><span class="flip" style="display:flex">${ic('chevL')}</span></button><span class="grow"></span><button class="chip" onclick="go('home',true)">Skip</button></div>
<h1 style="text-align:center">Choose Your<br>Age</h1>
<p class="sub" style="text-align:center;margin-bottom:24px">Help us make the game just right for you</p>
${[['4 – 6','Little Explorer','kid1'],['7 – 9','Brave Reader','kid2'],['10 – 12','Smart Thinker','kid3']].map(a=>`
<button class="opt ${S.age===a[0]?'sel':''}" onclick="S.age='${a[0]}';save();render()">
<span style="font-size:62px;line-height:1">${ic(a[2])}</span><span class="grow"><b style="font-size:24px;color:var(--ink)">${a[0]}</b><br><span class="mut">${a[1]}</span></span>
<span class="radio"></span></button>`).join('')}
<button class="btn" style="margin-top:10px" onclick="go('character')">Next ${ic('chevR','#fff')}</button>`,

character:()=>`${topbar('')}
<h1 style="text-align:center">Create Your<br>Character</h1>
<p class="sub" style="text-align:center">Choose a look for your avatar</p>
<div style="position:relative;margin:18px 0">
<img class="heroimg" src="${IMG.hero}" style="height:34dvh;object-fit:cover;object-position:top">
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
<div style="text-align:center"><img src="${IMG.hero}" style="width:140px;height:140px;object-fit:cover;object-position:top;border-radius:50%;border:5px solid ${S.scarf}"></div>
<label class="mut" style="display:block;margin:20px 0 8px">Your name</label>
<input type="text" id="nm" value="${S.name}" placeholder="Your name" autocomplete="off">
<b style="color:var(--ink);display:block;margin:22px 0 12px;text-align:center">What do you love?</b>
<div class="grid3">${[['book','Reading'],['gamepad','Games'],['rocket','Space'],['soccer','Sports'],['paw','Animals'],['flask','Science']].map(x=>`
<button class="card" style="margin:0;text-align:center;cursor:pointer;border:${S.loves.includes(x[1])?'3px solid var(--p)':'3px solid transparent'}" onclick="toggleLove('${x[1]}')">
<div style="font-size:36px;line-height:1.25">${ic(x[0])}</div><b style="color:var(--ink);font-size:14px">${x[1]}</b></button>`).join('')}</div>
<button class="btn" style="margin-top:24px" onclick="S.name=document.getElementById('nm').value.trim()||'Explorer';save();go('home',true);toast('Welcome, '+S.name+'!')">Let's Start ${ic('chevR','#fff')}</button>`,

home:()=>{const ls=STORIES.find(s=>s.id===S.lastStory)||STORIES[0];return `<div class="row" style="justify-content:space-between">${logo}${bellBtn}</div>
<div class="row" style="justify-content:space-between;margin:18px 0 12px">
<div><h2>Hello, <bdi>${S.name}</bdi>!</h2><p class="mut">Let's continue your adventure</p></div>${starPill()}</div>
<div style="position:relative" class="rise"><img class="heroimg" src="${IMG.hero}" style="height:300px;object-fit:cover;object-position:center 18%">
<button class="card row" style="position:absolute;left:14px;right:14px;bottom:14px;margin:0;border:none;cursor:pointer;background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff;text-align:left" onclick="openStory('${ls.id}',true)">
<img src="${ls.img}" style="width:56px;height:56px;border-radius:14px;object-fit:cover">
<span class="grow"><b style="font-size:17px">Continue Reading</b><br><span style="opacity:.85;font-weight:700">${ls.name}</span></span>
<span style="background:#fff;color:var(--pd);width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px">${ic('chevR')}</span></button></div>
<div class="row" style="justify-content:space-between;margin:20px 0 12px"><h2>Daily Missions</h2>
<button class="chip" onclick="go('missions')">See all</button></div>
<div class="grid3">${[['book','Read a Story',50,"openStory('rabbit')"],['puzzle','Solve a Puzzle',50,"go('logic')"],['star','Earn 1 Star',50,"go('levels')"]].map((m,i)=>`
<button class="card" style="margin:0;text-align:center;cursor:pointer;border:none" onclick="${m[3]}">
<div style="font-size:38px;line-height:1.25">${ic(m[0])}</div><b style="color:var(--ink);font-size:14px">${m[1]}</b>
<div style="color:var(--gold);font-weight:900;display:flex;align-items:center;justify-content:center;gap:4px">${ic('star')} +${m[2]} ${S.missions[i]?`<span style="color:#22c55e;display:flex">${ic('check')}</span>`:''}</div></button>`).join('')}</div>
<button class="btn" style="margin-top:20px" onclick="go('map')">${ic('map','#fff')} Adventure Map</button>
<button class="btn ghost" style="margin-top:12px" onclick="go('worlds')">${ic('rocket')} Choose a World</button>`},

map:()=>`${topbar('Adventure Map',`<button class="back" onclick="go('worlds')">${ic('map')}</button>`)}
<div class="mapwrap rise"><img src="${IMG.map}">
<button class="mlabel" style="left:52%;top:16%" onclick="openWorld('story')"><span class="t">${ic('book','#fff')} Story Kingdom</span><small>${ic('star')} 3 / 9</small></button>
<button class="mlabel" style="left:27%;top:40%;background:rgba(2,132,199,.92)" onclick="openWorld('discovery')"><span class="t">${ic('flask','#fff')} Discovery Island</span><small>${ic('star')} 1 / 9</small></button>
<button class="mlabel" style="left:71%;top:42%;background:rgba(219,39,119,.92)" onclick="openWorld('brain')"><span class="t">${ic('brain','#fff')} Brain Kingdom</span><small>${ic('star')} 0 / 9</small></button>
<button class="mlabel" style="left:50%;top:74%;background:rgba(30,27,75,.92)" onclick="${S.level>=5?"go('challenges')":"toast('Reach Level 5 to unlock Hero Adventures!')"}"><span class="t">${ic(S.level>=5?'trophy':'lock','#fff')} Hero Adventures</span><small>${S.level>=5?'Open now!':'Unlock at Level 5'}</small></button></div>
<div class="card row" style="margin-top:16px"><img src="${IMG.read}" style="width:54px;height:54px;border-radius:50%;object-fit:cover">
<b style="color:var(--ink)">Explore all worlds, earn stars and unlock new adventures!</b></div>`,

missions:()=>{const done=S.missions.filter(Boolean).length;return `${topbar('Daily Missions',`<span style="font-size:26px">${ic('calendar')}</span>`)}
<div class="card" style="background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff">
<div class="row"><span style="font-size:42px;line-height:1">${ic('gift','#fff')}</span><div class="grow"><b style="font-size:19px">Today's Missions</b>
<p style="opacity:.9;font-weight:700">Complete all tasks to get a special reward!</p></div></div>
<div class="bar" style="background:rgba(255,255,255,.3);margin-top:14px"><i style="width:${done/3*100}%"></i></div>
<p style="text-align:right;font-weight:900;margin-top:6px">${done} / 3</p></div>
${[['book','Read a Story','Read any story',"openStory('rabbit')"],['puzzle','Solve a Puzzle','Complete a brain game',"go('logic')"],['star','Earn 1 Star','Finish a level',"go('levels')"]].map((m,i)=>`
<button class="card row" style="width:100%;border:none;cursor:pointer;text-align:left" onclick="${m[3]}">
<span style="font-size:40px;line-height:1">${ic(m[0])}</span><span class="grow"><b style="color:var(--ink);font-size:17px">${m[1]}</b><br><span class="mut">${m[2]}</span></span>
<span style="width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;background:${S.missions[i]?'#22c55e':'#ddd6fe'};font-size:18px">${S.missions[i]?ic('check','#fff'):''}</span></button>`).join('')}
<img class="heroimg" src="${IMG.read}" style="height:210px;object-fit:cover;object-position:center 30%;margin:6px 0 16px">
<button class="btn" onclick="go('rewards')">View Rewards ${ic('chevR','#fff')}</button>`},

worlds:()=>`<div class="row" style="justify-content:space-between">${logo}${searchBtn}</div>
<h1 style="text-align:center;margin-top:16px">Choose a World</h1>
<p class="sub" style="text-align:center;margin-bottom:18px">Pick your favorite adventure!</p>
${WORLDS.map(w=>listCard(w.img,w.name,w.desc,w.tag,w.color,`openWorld('${w.id}')`)).join('')}
<button class="btn ghost" onclick="go('map')">${ic('map')} See Adventure Map</button>`,

world:()=>{const fav=S.favWorlds.includes(world.id);return `${topbar('World Details',
`<button class="back" onclick="toggleFavWorld()" aria-label="Favourite">${ic('heart',fav?'#ef4444':'#c4b5fd')}</button>`)}
<img class="heroimg rise" src="${world.img}" style="height:230px;object-fit:cover">
<h1 style="text-align:center;margin-top:18px">${world.name}</h1>
<p class="sub" style="text-align:center;margin-bottom:18px">${world.desc}</p>
<div class="grid3">${[['chart','Levels','9'],['star','Difficulty','Easy'],['clock','Time','~ 10 min']].map(x=>`
<div class="card" style="margin:0;text-align:center"><div style="font-size:32px;line-height:1.25">${ic(x[0])}</div>
<span class="mut">${x[1]}</span><br><b style="color:var(--ink);font-size:18px">${x[2]}</b></div>`).join('')}</div>
<h2 style="margin:22px 0 12px">What you'll learn?</h2>
${world.learn.map(t=>`
<div class="row" style="margin-bottom:12px"><span style="background:var(--p);color:#fff;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;flex:none">${ic('check','#fff')}</span>
<b style="color:var(--ink)">${t}</b></div>`).join('')}
<button class="btn" style="margin-top:14px" onclick="startWorld()">Start Adventure ${ic('chevR','#fff')}</button>`},

levels:()=>`${topbar('Select Level',starPill())}
<div class="row" style="margin-bottom:18px"><img src="${IMG.hero}" style="width:84px;height:84px;border-radius:50%;object-fit:cover;object-position:top">
<div class="card" style="margin:0;background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff"><b>Are you ready for a new adventure?</b></div></div>
<div class="grid3">${Array.from({length:9},(_,i)=>{const un=i<S.level,st=S.levelStars[i+1]||0;return `
<button class="lvl ${i===S.level-1?'sel':''} ${un?'':'lock'}" onclick="${un?`openLevel(${i+1})`:"toast('Complete previous levels to unlock more!')"}">
${un?'':`<span style="font-size:17px;line-height:1">${ic('lock')}</span>`}${i+1}
<span class="stars">${[0,1,2].map(k=>ic('star',k<st?'#f59e0b':'#ddd6fe')).join('')}</span></button>`}).join('')}</div>
<div class="card row" style="margin-top:18px"><span style="font-size:38px;line-height:1">${ic('trophy')}</span>
<b style="color:var(--ink)">Complete previous levels to unlock more!</b></div>`,

library:()=>{const order={'4 – 6':['Easy','Medium','Hard'],'7 – 9':['Medium','Easy','Hard'],'10 – 12':['Hard','Medium','Easy']}[S.age]||['Easy','Medium','Hard'];
const list=STORIES.filter(s=>libCat==='All'||s.cat.includes(libCat)).sort((a,b)=>order.indexOf(a.lvl)-order.indexOf(b.lvl));
return `<div class="row" style="justify-content:space-between">${logo}${searchBtn}</div>
<h1 style="text-align:center;margin-top:14px">Story Library</h1>
<p class="sub" style="text-align:center">Discover amazing stories!</p>
<img class="heroimg" src="${IMG.read}" style="height:200px;object-fit:cover;object-position:center 30%;margin:16px 0">
<div class="chips">${['All','Adventure','Animals','Science'].map(c=>`<button class="chip ${libCat===c?'sel':''}" onclick="libCat='${c}';render()">${c}</button>`).join('')}</div>
${list.map(s=>listCard(s.img,s.name,s.desc,s.lvl,s.c,`openStory('${s.id}')`)).join('')}`},

reader:()=>{const bm=S.bookmarks.includes(story.id);return `${topbar(story.name,
`<span style="display:flex;gap:8px"><button class="back" onclick="toggleBookmark()" aria-label="Bookmark">${ic('heart',bm?'#ef4444':'#c4b5fd')}</button>
<button class="back" onclick="listen()" aria-label="Listen">${ic('speaker')}</button></span>`)}
<img class="heroimg rise" src="${story.img}" style="height:250px;object-fit:cover">
<p class="rise d1" style="font-size:${S.textSize}px;line-height:1.55;color:var(--ink);font-weight:700;margin:24px 4px;min-height:150px">${story.pages[page]}</p>
<div class="row" style="justify-content:space-between">
<button class="back" style="width:54px;height:54px;font-size:26px" onclick="setPage(page-1)"><span class="flip" style="display:flex">${ic('chevL')}</span></button>
<b style="color:var(--mut);font-size:18px">${page+1} / ${story.pages.length}</b>
<button class="back" style="width:54px;height:54px;font-size:26px" onclick="nextPage()"><span class="flip" style="display:flex">${ic('chevR')}</span></button></div>
<div class="row" style="margin-top:20px">
<button class="btn grow" onclick="listen()">${ic('play','#fff')} Listen</button>
<button class="chip" onclick="cycleText()" aria-label="Text size">Aa ${S.textSize}</button></div>`},

quiz:()=>{const q=QUIZ[quizI];return `${topbar('Story Quiz','<span class="starbar">'+ic('star')+' +20</span>')}
<div class="row" style="margin-bottom:16px"><img src="${IMG.hero}" style="width:92px;height:92px;border-radius:50%;object-fit:cover;object-position:top">
<div class="card" style="margin:0;background:var(--pl)"><b style="color:var(--pd);font-size:18px">Answer the question!</b></div></div>
<div class="card"><h2 style="text-align:center">${q.q}</h2></div>
${q.o.map((o,i)=>`<button class="opt" id="qo${i}" onclick="answer(${i})"><span class="radio"></span>
<span class="icwrap" style="width:52px;height:52px;border-radius:14px;background:#f5f0ff;font-size:30px;flex:none">${ic(['rocket','heart','bulb'][i])}</span>
<b style="color:var(--ink);font-size:16px">${o}</b></button>`).join('')}
<button class="btn" id="qnext" style="opacity:.45;pointer-events:none" onclick="nextQuiz()">${quizI===QUIZ.length-1?'Submit':'Next'} ${ic('chevR','#fff')}</button>`},

great:()=>{const w=S.lastWin||{st:20,brain:10,label:quizScore+'/'+QUIZ.length};return `<div class="confetti">${Array.from({length:36},(_,i)=>`<i style="left:${Math.random()*100}%;background:${['#7c3aed','#f59e0b','#ec4899','#22c55e','#0ea5e9'][i%5]};animation-delay:${Math.random()*.8}s"></i>`).join('')}</div>
<div style="text-align:center;padding-top:16px">
<div style="font-size:110px;line-height:1.1;animation:pop .7s both">${ic('star')}</div>
<div class="pill" style="background:var(--p);font-size:22px;padding:10px 34px;border-radius:14px">Great Job!</div>
<h2 style="margin:18px 0 4px">You completed the challenge!</h2>
<div class="grid3" style="margin:20px 0">
${[['star','+'+w.st,'Stars'],['brain','+'+w.brain,'Brain Points'],['trophy',w.label||'Done','Correct']].map(x=>`
<div class="card" style="margin:0"><div style="font-size:40px;line-height:1.25">${ic(x[0])}</div><b style="color:var(--ink);font-size:20px">${x[1]}</b><br><span class="mut">${x[2]}</span></div>`).join('')}</div>
<img class="heroimg" src="${IMG.read}" style="height:210px;object-fit:cover;object-position:top;margin-bottom:18px">
<button class="btn" onclick="go('challenges')">Next Challenge ${ic('chevR','#fff')}</button>
<button class="btn ghost" style="margin-top:12px" onclick="go('home',true)">Back to Home</button></div>`},

challenges:()=>`<div class="row" style="justify-content:space-between">${logo}
<button class="back" onclick="go('achievements')" aria-label="Achievements">${ic('trophy')}</button></div>
<h1 style="text-align:center;margin-top:14px">Story Challenges</h1>
<p class="sub" style="text-align:center">Show what you've learned!</p>
<img class="heroimg" src="${IMG.hero}" style="height:180px;object-fit:cover;object-position:top;margin:16px 0">
${listCard(IMG.rabbit,'Story Quiz','Answer questions about the story','5 Questions','#22c55e','startQuiz()')}
${iconCard('book','Word Adventure','Find the correct words','Medium','#f59e0b','startWord()')}
${iconCard('bulb','Think & Choose','Pick the best answer','Hard','#ef4444',"go('logic')")}`,

brain:()=>`<div class="row" style="justify-content:space-between">${logo}
<button class="back" onclick="go('settings')" aria-label="Settings">${ic('gear')}</button></div>
<h1 style="text-align:center;margin-top:14px">Brain Games</h1>
<p class="sub" style="text-align:center">Train your brain and have fun!</p>
<img class="heroimg" src="${IMG.read}" style="height:150px;object-fit:cover;object-position:center 30%;margin:14px 0">
${iconCard('puzzle','Memory Challenge','Remember & match','5 Levels','#7c3aed',"go('memory')")}
${iconCard('brain','Logic Puzzle','Solve & think','5 Levels','#ec4899',"go('logic')")}
${iconCard('target','Pattern Builder','Complete the pattern','5 Levels','#0ea5e9','startPattern()')}
${iconCard('search','Focus Challenge','Tap the different one!','5 Levels','#22c55e','startFocus()')}`,

memory:()=>`${topbar('Memory Game','<span class="starbar">'+ic('clock')+' <span id="mtime">00:45</span></span>')}
<p class="sub" style="text-align:center;margin-bottom:16px">Find the matching pairs</p>
<div class="mem" id="memgrid"></div>
<div class="row" style="justify-content:space-between;margin-top:20px">
<span class="starbar">${ic('star')} <span id="mpairs">0</span> / 6</span>
<button class="chip" onclick="startMemory();toast('New game!')">${ic('restart')} Restart</button></div>`,

logic:()=>{const p=LOGIC[logicI%LOGIC.length];return `${topbar('Logic Puzzle','<span class="starbar">'+ic('star')+' 20</span>')}
<div class="card" style="background:var(--pl);text-align:center"><b style="color:var(--pd);font-size:18px">Complete the pattern</b>
<div class="mut" style="margin-top:4px">Round ${logicRound+1} of 3</div></div>
<div class="card row" style="justify-content:space-around;font-size:48px;padding:22px;line-height:1">
${p.seq.map(s=>`<span>${shape(s)}</span>`).join('')}<span style="border:3px dashed #c4b5fd;border-radius:14px;width:62px;height:62px;display:flex;align-items:center;justify-content:center;color:var(--p);font-size:30px;font-weight:900" id="lslot">?</span></div>
<div class="grid3" style="grid-template-columns:repeat(4,1fr)">${p.opts.map((o,i)=>`
<button class="card lopt" style="margin:0;font-size:44px;cursor:pointer;border:3px solid transparent;line-height:1.2" onclick="pickLogic(this,${i})">${shape(o)}</button>`).join('')}</div>
<img class="heroimg" src="${IMG.hero}" style="height:210px;object-fit:cover;object-position:center 20%;margin:18px 0">
<button class="btn" onclick="checkLogic()">Check ${ic('chevR','#fff')}</button>`},

word:()=>{const w=WORDS[wordI%WORDS.length];return `${topbar('Word Game','<span class="starbar">'+ic('star')+' 15</span>')}
<p class="sub" style="text-align:center">Round ${wordRound+1} of 3</p>
<img class="heroimg" src="${w.img}" style="height:220px;object-fit:cover;margin:14px 0">
<div class="card" style="text-align:center"><h2>Which word is correct?</h2>
<p style="font-size:34px;font-weight:900;letter-spacing:6px;color:var(--pd);margin-top:10px">${w.blank}</p></div>
${w.opts.map((o,i)=>`<button class="opt wopt" onclick="answerWord(this,${i})"><span class="radio"></span>
<b style="color:var(--ink);font-size:19px;letter-spacing:2px">${o}</b></button>`).join('')}`},

focus:()=>`${topbar('Focus Challenge','<span class="starbar">'+ic('star')+' 15</span>')}
<p class="sub" style="text-align:center;margin-bottom:6px">Tap the different one!</p>
<p class="mut" style="text-align:center;margin-bottom:16px">Round <span id="fround">1</span> of 5</p>
<div class="grid3" id="fgrid" style="grid-template-columns:repeat(4,1fr)"></div>`,

pattern:()=>`${topbar('Pattern Builder','<span class="starbar">'+ic('star')+' 15</span>')}
<p class="sub" style="text-align:center" id="pmsg">Watch the pattern</p>
<div class="card row" id="pseq" style="justify-content:center;gap:18px;font-size:52px;padding:26px;line-height:1;min-height:106px"></div>
<div class="grid3" id="popts"></div>
<button class="btn ghost" style="margin-top:16px" onclick="startPattern()">${ic('restart')} Restart</button>`,

rewards:()=>`<div class="row" style="justify-content:space-between">${logo}
<button class="back" onclick="go('shop')" aria-label="Rewards Shop">${ic('gift')}</button></div>
<h1 style="text-align:center;margin-top:14px">Rewards Center</h1>
<p class="sub" style="text-align:center">Collect stars, unlock rewards!</p>
<div class="row" style="justify-content:center;gap:12px;margin:16px 0">${starPill()}${coinPill()}</div>
<img class="heroimg" src="${IMG.hero}" style="height:200px;object-fit:cover;object-position:center 18%;margin-bottom:16px">
${iconCard('trophy','Achievements','View your badges!','6 badges','#7c3aed',"go('achievements')")}
${iconCard('gift','Rewards Shop','Get cool items!','Shop','#f59e0b',"go('shop')")}
${iconCard('cape','Character Gifts','Customize your hero!','Gifts','#ec4899',"go('character')")}`,

achievements:()=>{const badges=[['book','Reader',S.storiesRead>=1],['brain','Thinker',S.gamesWon>=1||S.stars>=100],
['search','Discoverer',S.favWorlds.length>=1||S.storiesRead>=5],['star','Star Learner',S.stars>=100],
['mountain','Adventure Seeker',S.level>=2||S.storiesRead>=10],['rocket','Challenge Master',S.quizzesDone>=1||S.storiesRead>=15]];
const un=badges.filter(b=>b[2]).length;
return `${topbar('Achievements',`<span style="font-size:26px">${ic('trophy')}</span>`)}
<div style="text-align:center"><img src="${IMG.hero}" style="width:150px;height:150px;border-radius:50%;object-fit:cover;object-position:top;border:5px solid #fde68a">
<div><span class="pill" style="background:var(--p);font-size:17px;padding:8px 26px;margin-top:-16px;position:relative">Little Explorer</span></div>
<p class="sub" style="margin:14px 0 18px">You've unlocked ${un} badges!</p></div>
<div class="grid3">${badges.map(b=>`
<div class="card" style="margin:0;text-align:center;position:relative;${b[2]?'':'opacity:.45;filter:grayscale(.7)'}">${b[2]?`<span style="position:absolute;top:8px;right:8px;background:var(--p);color:#fff;width:22px;height:22px;border-radius:50%;font-size:13px;display:flex;align-items:center;justify-content:center">${ic('check','#fff')}</span>`:`<span style="position:absolute;top:8px;right:8px;font-size:16px">${ic('lock')}</span>`}
<div style="font-size:46px;line-height:1.3">${ic(b[0])}</div><b style="color:var(--ink);font-size:13px">${b[1]}</b></div>`).join('')}</div>
<div class="card" style="margin-top:16px"><b style="color:var(--ink)">Your Next Achievement</b>
<div class="row" style="margin-top:12px"><span style="font-size:40px;line-height:1">${ic('shield')}</span><div class="grow">
<b style="color:var(--ink)">Read 25 Stories</b><div class="bar" style="margin-top:8px"><i style="width:${Math.min(100,S.storiesRead/25*100)}%;background:linear-gradient(90deg,#8b5cf6,#6d28d9)"></i></div></div>
<b style="color:var(--mut)">${Math.min(S.storiesRead,25)} / 25</b></div></div>`},

shop:()=>`${topbar('Rewards Shop',coinPill())}
<div class="card row" style="background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff">
<img src="${IMG.read}" style="width:70px;height:70px;border-radius:50%;object-fit:cover">
<b style="font-size:17px">Exchange your coins for amazing rewards!</b></div>
<div class="grid3" style="grid-template-columns:1fr 1fr">
${SHOP.map(it=>{const own=S.owned.includes(it[0]),eq=S.equipped===it[0];return `
<div class="card" style="margin:0;text-align:center"><div style="font-size:62px;line-height:1.25">${ic(it[2])}</div>
<b style="color:var(--ink)">${it[0]}</b><div style="color:var(--gold);font-weight:900;margin:4px 0 10px;display:flex;align-items:center;justify-content:center;gap:5px">${ic('coin')} ${it[1]}</div>
<button class="btn" style="padding:11px;${eq?'background:linear-gradient(135deg,#22c55e,#16a34a)':''}" onclick="buy('${it[0]}',${it[1]})">${eq?'Equipped':own?'Equip':'Get'}</button></div>`}).join('')}</div>
<button class="btn ghost" style="margin-top:16px" onclick="go('home',true)">Back to Home ${ic('chevR')}</button>`,

profile:()=>{const sk=skills(),overall=Math.round(sk.reduce((a,s)=>a+s[2],0)/sk.length);
return `<div class="row" style="justify-content:space-between">${logo}${bellBtn}</div>
<h1 style="text-align:center;margin-top:14px">Parent Dashboard</h1>
<p class="sub" style="text-align:center">Track your child's progress</p>
<img class="heroimg" src="${IMG.hero}" style="height:190px;object-fit:cover;object-position:center 20%;margin:16px 0">
<button class="card row" style="width:100%;border:none;cursor:pointer;text-align:left" onclick="go('progress')">
<img src="${IMG.read}" style="width:58px;height:58px;border-radius:50%;object-fit:cover">
<span class="grow"><b style="color:var(--ink);font-size:18px">${S.name}</b><br><span class="mut">Age: ${S.age} years</span></span>${chev}</button>
<div class="card"><b style="color:var(--ink)">Overall Progress</b>
<div class="row" style="margin-top:14px;justify-content:space-around">
<div style="width:104px;height:104px;border-radius:50%;background:conic-gradient(#22c55e 0 ${overall}%,#e9e4fb ${overall}%);display:flex;align-items:center;justify-content:center">
<div style="width:80px;height:80px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:900;color:var(--ink)">${overall}%</div></div>
<div><b style="color:var(--ink);font-size:20px;display:flex;align-items:center;gap:6px">${ic('star')} ${S.stars}</b><span class="mut">Total Stars</span><br><br>
<b style="color:var(--ink);font-size:20px;display:flex;align-items:center;gap:6px">${ic('book')} ${S.storiesRead}</b><span class="mut">Stories Read</span></div></div></div>
<div class="row" style="justify-content:space-between"><h2>Quick Insights</h2>
<button class="chip" onclick="go('weekly')">See all</button></div>
<div class="grid3" style="margin-top:12px">${[['book','Reading',sk[0][2]],['brain','Brain Skills',sk[1][2]],['trophy','Challenges',sk[3][2]]].map(x=>`
<button class="card" style="margin:0;text-align:center;cursor:pointer;border:none" onclick="go('progress')">
<div style="font-size:36px;line-height:1.25">${ic(x[0])}</div><b style="color:var(--ink);font-size:14px">${x[1]}</b><br>
<b style="color:var(--p)">${x[2]}%</b></button>`).join('')}</div>
<button class="btn ghost" style="margin-top:16px" onclick="go('settings')">${ic('gear')} Settings</button>`},

progress:()=>{const tabs={'This Week':[85,76,70,88],'This Month':[78,72,66,82],'All Time':[70,64,58,74]};
const base=tabs[progTab],sk=skills(),vals=base.map((v,i)=>Math.min(98,Math.round((v+sk[i][2])/2)));
const pts=vals.concat([vals[3]+4]).map((v,i)=>`${10+i*50},${125-v}`).join(' ');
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
<div class="grow"><b style="color:var(--ink)">This Week</b><br><span class="mut">Dec 22 – Dec 28</span></div>
<img src="${IMG.hero}" style="width:66px;height:66px;border-radius:50%;object-fit:cover;object-position:top"></div>
<h2 style="margin:18px 0 12px">Summary</h2>
<div class="grid3">${[['book',S.weekStories,'Stories Read'],['clock',Math.floor(S.playMins/60)+'h '+(S.playMins%60)+'m','Play Time'],['star',S.stars,'Total Stars']].map(x=>`
<div class="card" style="margin:0;text-align:center"><div style="font-size:34px;line-height:1.25">${ic(x[0])}</div>
<b style="color:var(--ink);font-size:20px">${x[1]}</b><br><span class="mut" style="font-size:13px">${x[2]}</span></div>`).join('')}</div>
<div class="row" style="justify-content:space-between;margin:20px 0 12px"><h2>Top Activities</h2>
<button class="chip" onclick="go('progress')">See all</button></div>
<div class="card row"><img src="${IMG.map}" style="width:70px;height:56px;border-radius:14px;object-fit:cover">
<div class="grow"><b style="color:var(--ink)">Story Kingdom</b><br><span class="mut">${Math.min(S.weekStories,9)} stories</span>
<div class="bar" style="margin-top:8px"><i style="width:${Math.min(100,S.weekStories/9*100)}%;background:linear-gradient(90deg,#8b5cf6,#6d28d9)"></i></div></div></div>
<div class="card row" style="background:#fffbeb"><span style="font-size:38px;line-height:1">${ic('bulb')}</span>
<div><b style="color:var(--ink)">Recommendations</b><br><span class="mut">Try more activities in Brain Games to improve focus!</span></div></div>
<button class="btn" onclick="shareReport()">${ic('mail','#fff')} Share Report ${ic('chevR','#fff')}</button>`,

search:()=>`${topbar('Search','')}
<div class="row" style="background:#fff;border:3px solid #eeeafd;border-radius:18px;padding:4px 16px;margin-bottom:16px">
<span style="font-size:22px;display:flex">${ic('search')}</span>
<input type="text" id="sq" placeholder="Search stories, worlds, games" autocomplete="off"
style="border:none;flex:1;padding:13px 4px" oninput="doSearch(this.value)"></div>
<div id="sresults">${searchList('')}</div>`,

notifications:()=>{const left=S.missions.filter(m=>!m).length;return `${topbar('Notifications','')}
${[['bell','Daily Missions',left?left+' mission(s) waiting for you today!':'All missions complete. Great work!',"go('missions')"],
['gift','Rewards Shop','You have '+S.coins+' coins to spend.',"go('shop')"],
['trophy','Achievements','See your newest badges.',"go('achievements')"],
['book','New Story','The Brave Rabbit is waiting for you.',"openStory('rabbit')"]].map(n=>`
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
<button class="chip ${S.age===a?'sel':''}" style="flex:1;padding:14px" onclick="S.age='${a}';save();render()">${a}</button>`).join('')}</div>
<div class="card row"><span style="font-size:32px;line-height:1">${ic('speaker')}</span>
<b class="grow" style="color:var(--ink)">Sound</b>
<button class="switch ${S.sound?'on':''}" aria-label="Sound" onclick="S.sound=!S.sound;save();render();if(S.sound)pop(880)"></button></div>
<div class="card row"><span style="font-size:32px;line-height:1">${ic('book')}</span>
<b class="grow" style="color:var(--ink)">Text Size</b>
<button class="chip" onclick="cycleText();render()">Aa ${S.textSize}</button></div>
<button class="btn ghost" style="color:#dc2626;box-shadow:inset 0 0 0 2px #fecaca" onclick="confirmReset()">Reset Progress</button>`
};
const SHOP=[['Super Cape',100,'cape'],['Royal Crown',150,'crown'],['Cool Glasses',80,'glasses'],['Explorer Backpack',120,'backpack']];
const LOGIC=[
{seq:['circleP','star','circleP'],opts:['star','triangle','circleY','square'],a:0},
{seq:['circleR','circleB','circleR'],opts:['circleG','circleB','star','triangle'],a:1},
{seq:['star','star','moon','star','star'],opts:['sun','star','moon','circleP'],a:2},
{seq:['triangle','square','triangle'],opts:['circleP','moon','square','star'],a:2},
{seq:['sun','moon','sun'],opts:['star','sun','circleY','moon'],a:3}];
const WORDS=[
{img:IMG.rabbit,blank:'BR_VE',opts:['BRAVE','BRIVE','BROVE'],a:0},
{img:IMG.map,blank:'TURT_E',opts:['TURTLE','TURTIE','TURTAE'],a:0},
{img:IMG.read,blank:'ST_RY',opts:['STARY','STORY','STIRY'],a:1}];
let logicI=0,logicPick=-1,logicRound=0,wordI=0,wordRound=0,wordLock=false,progTab='This Week',curLevel=1;
function skills(){const c=(b,n,m)=>Math.min(m,b+n);
return [['book','Reading',c(72,Math.floor(S.storiesRead/2),96),'#7c3aed'],
['brain','Memory',c(66,S.gamesWon*2,94),'#22c55e'],
['puzzle','Logic',c(62,S.gamesWon*2+S.quizzesDone,92),'#f59e0b'],
['bulb','Focus',c(80,S.gamesWon,97),'#0ea5e9']]}
function toggleLove(x){const i=S.loves.indexOf(x);i>=0?S.loves.splice(i,1):S.loves.push(x);save();render()}
function toggleFavWorld(){const i=S.favWorlds.indexOf(world.id);
i>=0?S.favWorlds.splice(i,1):S.favWorlds.push(world.id);save();render();
toast(i>=0?'Removed from favourites':'Added to favourites!')}
function toggleBookmark(){const i=S.bookmarks.indexOf(story.id);
i>=0?S.bookmarks.splice(i,1):S.bookmarks.push(story.id);save();render();
toast(i>=0?'Bookmark removed':'Story bookmarked!')}
function cycleText(){S.textSize=S.textSize>=26?20:S.textSize+3;save();if(cur==='reader')render()}
function startWorld(){if(world.id==='story')go('levels');
else if(world.id==='brain')go('brain',true);else openStory('space')}
function openWorld(id){world=WORLDS.find(w=>w.id===id);go('world')}
function openLevel(n){curLevel=n;openStory(STORIES[(n-1)%STORIES.length].id)}
function openStory(id,resume){story=STORIES.find(s=>s.id===id);page=resume?(S.lastPage||0):0;
S.lastStory=id;S.lastPage=page;save();go('reader')}
function setPage(p){if(p<0)return toast('This is the first page');page=Math.max(0,Math.min(story.pages.length-1,p));S.lastPage=page;save();render()}
function nextPage(){if(page<story.pages.length-1)setPage(page+1);
else{S.missions[0]=true;S.storiesRead++;S.weekStories++;S.playMins+=4;save();startQuiz()}}
function listen(){toast('Listening...');speak(story.pages[page].replace(/<[^>]+>/g,''))}
function startQuiz(){quizI=0;quizScore=0;answer.done=false;go('quiz')}
function answer(i){if(answer.done)return;answer.done=true;const q=QUIZ[quizI];
document.querySelectorAll('.opt').forEach((el,j)=>{el.classList.toggle('sel',j===i);
el.classList.toggle('right',j===q.a);el.classList.toggle('wrong',j===i&&j!==q.a)});
if(i===q.a){quizScore++;pop(990)}else pop(300);
const n=$('#qnext');n.style.opacity=1;n.style.pointerEvents='auto'}
function nextQuiz(){answer.done=false;
if(quizI<QUIZ.length-1){quizI++;render()}
else{S.missions[2]=true;S.quizzesDone++;S.playMins+=3;
S.levelStars[curLevel]=Math.max(S.levelStars[curLevel]||0,quizScore);
if(curLevel>=S.level&&S.level<9)S.level++;
award(20,10,quizScore+'/'+QUIZ.length);go('great')}}
function pickLogic(el,i){logicPick=i;document.querySelectorAll('.lopt').forEach(c=>c.style.border='3px solid transparent');
el.style.border='3px solid var(--p)';$('#lslot').innerHTML=shape(LOGIC[logicI%LOGIC.length].opts[i])}
function checkLogic(){if(logicPick<0)return toast('Choose an answer first!');
if(logicPick===LOGIC[logicI%LOGIC.length].a){logicRound++;logicI++;logicPick=-1;pop(990);
if(logicRound>=3){logicRound=0;S.missions[1]=true;S.gamesWon++;S.playMins+=3;award(20,10,'3/3');go('great')}
else{toast('Correct! Next pattern');render()}}
else{pop(300);toast('Try again, you can do it!')}}
function startWord(){wordI=0;wordRound=0;wordLock=false;go('word')}
function answerWord(el,i){if(wordLock)return;wordLock=true;const w=WORDS[wordI%WORDS.length];
document.querySelectorAll('.wopt').forEach((e,j)=>{e.classList.toggle('right',j===w.a);e.classList.toggle('wrong',j===i&&j!==w.a)});
if(i===w.a){pop(990);wordRound++}else pop(300);
setTimeout(()=>{wordLock=false;wordI++;
if(wordRound>=3||wordI>=3){const sc=wordRound;wordRound=0;wordI=0;S.gamesWon++;S.playMins+=3;
award(15,8,sc+'/3');go('great')}else render()},900)}
let focusRound=0;
function startFocus(){focusRound=0;go('focus');setTimeout(drawFocus,60)}
function drawFocus(){const g=$('#fgrid');if(!g)return;
const base=['circleP','circleB','circleG','star','square'][focusRound%5];
const diff={circleP:'star',circleB:'circleR',circleG:'triangle',star:'moon',square:'circleY'}[base];
const at=Math.floor(Math.random()*12);
$('#fround').textContent=focusRound+1;
g.innerHTML=Array.from({length:12},(_,i)=>`<button class="card shapebtn" style="margin:0" onclick="tapFocus(${i===at})">${shape(i===at?diff:base)}</button>`).join('')}
function tapFocus(ok){if(!ok){pop(300);toast('Look carefully!');return}
pop(990);focusRound++;
if(focusRound>=5){focusRound=0;S.missions[1]=true;S.gamesWon++;S.playMins+=3;award(15,8,'5/5');go('great')}
else drawFocus()}
let patSeq=[],patStep=0,patShow=false;
function startPattern(){go('pattern');setTimeout(newPattern,60)}
function newPattern(){const pool=['star','circleP','triangle','moon','square','sun'];
patSeq=Array.from({length:4},()=>pool[Math.floor(Math.random()*pool.length)]);patStep=0;patShow=true;
const seq=$('#pseq'),msg=$('#pmsg'),opts=$('#popts');if(!seq)return;
msg.textContent=tr('Watch the pattern');
seq.innerHTML=patSeq.map(s=>`<span>${shape(s)}</span>`).join('');
opts.innerHTML=pool.map(s=>
`<button class="card shapebtn" style="margin:0;opacity:.45" onclick="tapPattern('${s}')">${shape(s)}</button>`).join('');
setTimeout(()=>{if(cur!=='pattern')return;patShow=false;
seq.innerHTML=patSeq.map(()=>'<span style="color:#d6d0f5">?</span>').join('');
msg.textContent=tr('Your turn!')+' '+tr('Tap the shapes in the same order');
document.querySelectorAll('#popts .shapebtn').forEach(b=>b.style.opacity=1)},2600)}
function tapPattern(s){if(patShow)return toast('Watch the pattern first!');
if(s===patSeq[patStep]){pop(760+patStep*120);patStep++;
const seq=$('#pseq');seq.children[patStep-1].innerHTML=shape(s);
if(patStep>=patSeq.length){S.missions[1]=true;S.gamesWon++;S.playMins+=3;award(15,8,'4/4');
setTimeout(()=>go('great'),600)}}
else{pop(300);toast('Try again! Watch once more');newPattern()}}
function buy(name,cost){if(S.owned.includes(name)){S.equipped=S.equipped===name?'':name;save();render();
return toast(S.equipped?name+' equipped!':name+' removed')}
if(S.coins<cost)return toast('Not enough coins yet — play more!');
S.coins-=cost;S.owned.push(name);S.equipped=name;save();toast(name+' unlocked!');render()}
function shareReport(){shareText('BrainQuest Weekly Report for '+S.name+': '+S.weekStories+
' stories read, '+S.stars+' total stars, Level '+S.level+'. Keep learning!')}
function searchList(q){q=q.trim().toLowerCase();
const items=[...STORIES.map(s=>({t:s.name,d:s.desc,img:s.img,fn:`openStory('${s.id}')`})),
...WORLDS.map(w=>({t:w.name,d:w.desc,img:w.img,fn:`openWorld('${w.id}')`})),
{t:'Memory Challenge',d:'Remember & match',icon:'puzzle',fn:"go('memory')"},
{t:'Logic Puzzle',d:'Solve & think',icon:'brain',fn:"go('logic')"},
{t:'Word Adventure',d:'Find the correct words',icon:'book',fn:'startWord()'},
{t:'Focus Challenge',d:'Tap the different one!',icon:'target',fn:'startFocus()'},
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
function doReset(){const keep={name:S.name,lang:S.lang,age:S.age};
localStorage.removeItem('bq');Object.assign(S,{stars:0,coins:0,missions:[false,false,false],owned:[],
scarf:'#7c3aed',outfit:'coat',loves:['Reading'],level:1,levelStars:{},storiesRead:0,weekStories:0,
playMins:0,gamesWon:0,quizzesDone:0,lastStory:'rabbit',lastPage:0,equipped:'',bookmarks:[],favWorlds:[]},keep);
save();hideModal();go('home',true);toast('Progress reset. Fresh start!')}
let memTimer=null;
function startMemory(){const faces=['apple','banana','grapes','strawberry','orange','pear'];
let deck=[...faces,...faces].sort(()=>Math.random()-.5),open=[],pairs=0,lock=false,sec=45;
const g=$('#memgrid');if(!g)return;
g.innerHTML=deck.map(f=>`<button class="mcard" data-f="${f}" aria-label="Memory card">${ic('star','#fff')}</button>`).join('');
$('#mpairs').textContent=0;clearInterval(memTimer);
const tick=()=>{const t=$('#mtime');if(!t)return clearInterval(memTimer);
t.textContent='00:'+String(Math.max(0,sec)).padStart(2,'0')};
tick();
memTimer=setInterval(()=>{sec--;tick();
if(sec<=0){clearInterval(memTimer);lock=true;toast('Time up! Tap Restart to try again!')}},1000);
g.querySelectorAll('.mcard').forEach(c=>c.onclick=()=>{
if(lock||c.classList.contains('open'))return;
c.classList.add('open');c.innerHTML=fruit(c.dataset.f);open.push(c);
if(open.length===2){lock=true;const[a,b]=open;
if(a.dataset.f===b.dataset.f){a.classList.add('done');b.classList.add('done');pairs++;
$('#mpairs').textContent=pairs;open=[];lock=false;pop(990);
if(pairs===6){clearInterval(memTimer);S.missions[1]=true;S.gamesWon++;S.playMins+=3;
award(30,15,'6/6');setTimeout(()=>go('great'),800)}}
else setTimeout(()=>{a.classList.remove('open');b.classList.remove('open');
a.innerHTML=ic('star','#fff');b.innerHTML=ic('star','#fff');open=[];lock=false},750)}})}
function render(){const nav=$('#nav');renderNav();
document.getElementById('phone').dir=isAR()?'rtl':'ltr';
$('#app').innerHTML=`<section class="screen on ${NONAV.includes(cur)?'no-nav':''}">${V[cur]()}</section>`;translateDOM($('#app'));translateDOM($('#nav'));
nav.classList.toggle('hide',NONAV.includes(cur));
document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('sel',b.dataset.nav===cur||
(cur==='worlds'&&b.dataset.nav==='home')||(cur==='challenges'&&b.dataset.nav==='brain')||
(['memory','logic','word','focus','pattern'].includes(cur)&&b.dataset.nav==='brain')||
(['achievements','shop'].includes(cur)&&b.dataset.nav==='rewards')||
(['progress','weekly','settings'].includes(cur)&&b.dataset.nav==='profile')||
(['reader','quiz','levels','world'].includes(cur)&&b.dataset.nav==='library')));
if(cur==='memory')startMemory();
if(cur==='focus'&&!$('#fgrid').children.length)drawFocus();
if(cur==='pattern'&&!$('#pseq').children.length)newPattern()}
render();
