const WORLDS=[
{id:'story',name:'Story Kingdom',desc:'Read amazing stories',tag:'Reading',color:'#7c3aed',img:IMG.rabbit,prog:'3 / 9'},
{id:'brain',name:'Brain Kingdom',desc:'Think and solve',tag:'Logic',color:'#ec4899',img:IMG.read,prog:'0 / 9'},
{id:'discovery',name:'Discovery Island',desc:'Explore and learn',tag:'Science',color:'#f59e0b',img:IMG.map,prog:'1 / 9'}];
const STORIES=[
{id:'rabbit',name:'The Brave Rabbit',desc:'A story about courage',lvl:'Easy',c:'#7c3aed',img:IMG.rabbit,pages:[
'Once upon a time, there was a little rabbit who wanted to be <b>brave</b>.','He faced many challenges, but he never gave up.',
'One day, the river was too wide. The rabbit took a deep breath and jumped with all his heart.',
'On the other side, all his friends cheered. "You did it!" they cried with joy.',
'The little rabbit smiled. Being brave means trying, even when you feel scared. The End.']},
{id:'turtle',name:'The Little Turtle',desc:'Never give up!',lvl:'Medium',c:'#f59e0b',img:IMG.map,pages:[
'Slow and steady, the little turtle walked every day.','The fast hare laughed, "You will never win!"',
'But the turtle kept walking, one small step at a time.','At last, the turtle reached the finish line first!',
'Slow and steady wins the race. The End.']},
{id:'space',name:'Journey to Space',desc:'Explore the universe',lvl:'Hard',c:'#ef4444',img:IMG.map,pages:[
'Zoom! The little rocket flew past the moon.','Stars twinkled like tiny diamonds in the sky.',
'The rocket visited a planet with beautiful rings.','Then it waved hello to the friendly sun.',
'What a wonderful universe we live in! The End.']}];
let story=STORIES[0],page=0,quizI=0,quizScore=0,world=WORLDS[0];
const QUIZ=[
{q:'Why did the rabbit keep going?',o:['Because he was fast.','Because he never gave up.','Because he was hungry.'],a:1},
{q:'What did the rabbit learn in the story?',o:['To run faster','To never give up','To be the best'],a:1},
{q:'How did the rabbit cross the river?',o:['He swam slowly.','He asked for help.','He jumped with all his heart.'],a:2}];
const listCard=(img,t,d,tag,c,fn)=>`<button class="card row" style="width:100%;border:none;cursor:pointer;text-align:left" onclick="${fn}">
<img src="${img}" style="width:86px;height:72px;object-fit:cover;border-radius:16px"><span class="grow">
<b style="font-size:18px;color:var(--ink)">${t}</b><br><span class="mut">${d}</span><br>
<span class="pill" style="background:${c};margin-top:6px">${tag}</span></span>
<span style="background:var(--p);color:#fff;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px">›</span></button>`;

const V={
splash:()=>`<div style="text-align:center;padding-top:26px">
<div class="rise" style="font-size:64px">📖</div>
<h1 class="rise d1" style="font-size:44px">Brain<span style="color:var(--p)">Quest</span></h1>
<p class="sub rise d2" style="font-size:17px">Read • Play • Discover</p>
<img class="heroimg rise d3" src="${IMG.hero}" style="margin:22px 0;height:52dvh;object-fit:cover">
<button class="btn rise d4" onclick="go('welcome')">Start Adventure ›</button></div>`,

welcome:()=>`<div style="text-align:right"><button class="chip" onclick="go('home',true)">Skip</button></div>
<img class="heroimg rise" src="${IMG.read}" style="height:38dvh;object-fit:cover;margin:14px 0 20px">
<h1 class="rise d1" style="text-align:center">Welcome to<br><span style="color:var(--p)">BrainQuest!</span></h1>
<p class="sub rise d2" style="text-align:center">A magical adventure where reading and thinking help you grow!</p>
<div class="grid3 rise d3" style="margin:22px 0">
${[['📖','Read Stories'],['🧠','Train Your Brain'],['🏆','Earn Rewards']].map(x=>`<div class="card" style="text-align:center;margin:0"><div style="font-size:32px">${x[0]}</div><b style="color:var(--ink);font-size:14px">${x[1]}</b></div>`).join('')}
</div><button class="btn rise d4" onclick="go('language')">Start Adventure ›</button>
<div style="text-align:center;margin-top:16px;color:var(--p);font-size:20px">● <span style="color:#d6d0f5">● ●</span></div>`,

language:()=>`${topbar('')}
<h1 style="text-align:center">Choose Your<br>Language</h1>
<p class="sub" style="text-align:center;margin-bottom:26px">Select your preferred language to continue</p>
${[['العربية','لنبدأ مغامرتنا!','🇦🇪'],['English',"Let's start our adventure!",'🇬🇧']].map(l=>`
<button class="opt ${S.lang===l[0]?'sel':''}" onclick="S.lang='${l[0]}';save();render()">
<span class="radio"></span><span class="grow"><b style="font-size:20px;color:var(--ink)">${l[0]}</b><br><span class="mut">${l[1]}</span></span>
<span style="font-size:38px">${l[2]}</span></button>`).join('')}
<img src="${IMG.map}" style="width:100%;height:150px;object-fit:cover;object-position:top;border-radius:24px;opacity:.85;margin:8px 0 18px">
<button class="btn" onclick="go('age')">Continue ›</button>`,

age:()=>`<div class="top"><button class="back" onclick="back()">‹</button><span class="grow"></span><button class="chip" onclick="go('home',true)">Skip</button></div>
<h1 style="text-align:center">Choose Your<br>Age</h1>
<p class="sub" style="text-align:center;margin-bottom:24px">Help us make the game just right for you</p>
${[['4 – 6','Little Explorer','🧒'],['7 – 9','Brave Reader','👧'],['10 – 12','Smart Thinker','👦']].map(a=>`
<button class="opt ${S.age===a[0]?'sel':''}" onclick="S.age='${a[0]}';save();render()">
<span style="font-size:44px">${a[2]}</span><span class="grow"><b style="font-size:24px;color:var(--ink)">${a[0]}</b><br><span class="mut">${a[1]}</span></span>
<span class="radio"></span></button>`).join('')}
<button class="btn" style="margin-top:10px" onclick="go('character')">Next ›</button>`,

character:()=>`${topbar('')}
<h1 style="text-align:center">Create Your<br>Character</h1>
<p class="sub" style="text-align:center">Choose a look for your avatar</p>
<img class="heroimg" src="${IMG.hero}" style="height:34dvh;object-fit:cover;object-position:top;margin:18px 0">
<b style="color:var(--ink)">Scarf Colour</b>
<div style="display:flex;gap:12px;margin:12px 0 18px">${['#7c3aed','#ec4899','#0ea5e9','#22c55e','#f59e0b'].map((c,i)=>`
<button onclick="toast('Scarf colour saved!')" style="width:54px;height:54px;border-radius:50%;background:${c};border:${i===0?'4px solid var(--ink)':'4px solid #fff'};box-shadow:0 6px 16px rgba(0,0,0,.18);cursor:pointer"></button>`).join('')}</div>
<b style="color:var(--ink)">Outfit</b>
<div class="grid3" style="margin:12px 0 22px">${['🧥','👕','🎒'].map((e,i)=>`
<button class="card" style="margin:0;font-size:36px;border:${i===0?'3px solid var(--p)':'3px solid transparent'};cursor:pointer" onclick="toast('Outfit saved!')">${e}</button>`).join('')}</div>
<button class="btn" onclick="go('profile-create')">Next ›</button>`,

'profile-create':()=>`${topbar('')}
<h1 style="text-align:center">Create Your Profile</h1>
<p class="sub" style="text-align:center;margin-bottom:18px">Let's make it yours!</p>
<div style="text-align:center"><img src="${IMG.hero}" style="width:140px;height:140px;object-fit:cover;object-position:top;border-radius:50%;border:5px solid var(--pl)"></div>
<label class="mut" style="display:block;margin:20px 0 8px">Your name</label>
<input type="text" id="nm" value="${S.name}">
<b style="color:var(--ink);display:block;margin:22px 0 12px;text-align:center">What do you love?</b>
<div class="grid3">${[['📖','Reading'],['🎮','Games'],['🚀','Space'],['⚽','Sports'],['🐾','Animals'],['🧪','Science']].map((x,i)=>`
<button class="card love" style="margin:0;text-align:center;cursor:pointer;border:${i===0?'3px solid var(--p)':'3px solid transparent'}" onclick="this.style.border='3px solid var(--p)'">
<div style="font-size:30px">${x[0]}</div><b style="color:var(--ink);font-size:14px">${x[1]}</b></button>`).join('')}</div>
<button class="btn" style="margin-top:24px" onclick="S.name=document.getElementById('nm').value||'Explorer';save();go('home',true);toast('Welcome, '+S.name+'!')">Let's Start ›</button>`,

home:()=>`<div class="row" style="justify-content:space-between">${logo}
<button class="back" onclick="go('missions')">🔔</button></div>
<div class="row" style="justify-content:space-between;margin:18px 0 12px">
<div><h2>Hello, ${S.name}!</h2><p class="mut">Let's continue your adventure</p></div>${starPill}</div>
<div style="position:relative" class="rise"><img class="heroimg" src="${IMG.hero}" style="height:300px;object-fit:cover;object-position:top">
<button class="card row" style="position:absolute;left:14px;right:14px;bottom:14px;margin:0;border:none;cursor:pointer;background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff;text-align:left" onclick="openStory('rabbit')">
<img src="${IMG.rabbit}" style="width:56px;height:56px;border-radius:14px;object-fit:cover">
<span class="grow"><b style="font-size:17px">Continue Reading</b><br><span style="opacity:.85;font-weight:700">The Brave Rabbit</span></span>
<span style="background:#fff;color:var(--pd);width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px">›</span></button></div>
<div class="row" style="justify-content:space-between;margin:20px 0 12px"><h2>Daily Missions</h2>
<button class="chip" onclick="go('missions')">See all</button></div>
<div class="grid3">${[['📖','Read a Story',50],['🧩','Solve a Puzzle',50],['⭐','Earn 1 Star',50]].map((m,i)=>`
<button class="card" style="margin:0;text-align:center;cursor:pointer;border:none" onclick="go('missions')">
<div style="font-size:34px">${m[0]}</div><b style="color:var(--ink);font-size:14px">${m[1]}</b>
<div style="color:var(--gold);font-weight:900">⭐ +${m[2]} ${S.missions[i]?'✓':''}</div></button>`).join('')}</div>
<button class="btn" style="margin-top:20px" onclick="go('map')">🗺️ Adventure Map</button>`,

map:()=>`${topbar('Adventure Map','🗺️')}
<div class="mapwrap rise"><img src="${IMG.map}">
<button class="mlabel" style="left:52%;top:16%" onclick="openWorld('story')">📖 Story Kingdom<small>⭐ 3 / 9</small></button>
<button class="mlabel" style="left:24%;top:40%;background:rgba(2,132,199,.92)" onclick="openWorld('discovery')">🧪 Discovery Island<small>⭐ 1 / 9</small></button>
<button class="mlabel" style="left:76%;top:42%;background:rgba(219,39,119,.92)" onclick="openWorld('brain')">🧠 Brain Kingdom<small>⭐ 0 / 9</small></button>
<button class="mlabel" style="left:50%;top:74%;background:rgba(30,27,75,.92)" onclick="toast('Unlock at Level 10')">🔒 Hero Adventures<small>Unlock at Level 10</small></button></div>
<div class="card row" style="margin-top:16px"><img src="${IMG.read}" style="width:54px;height:54px;border-radius:50%;object-fit:cover">
<b style="color:var(--ink)">Explore all worlds, earn stars and unlock new adventures!</b></div>`,

missions:()=>{const done=S.missions.filter(Boolean).length;return `${topbar('Daily Missions','📅')}
<div class="card" style="background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff">
<div class="row"><span style="font-size:36px">🎁</span><div class="grow"><b style="font-size:19px">Today's Missions</b>
<p style="opacity:.9;font-weight:700">Complete all tasks to get a special reward!</p></div></div>
<div class="bar" style="background:rgba(255,255,255,.3);margin-top:14px"><i style="width:${done/3*100}%"></i></div>
<p style="text-align:right;font-weight:900;margin-top:6px">${done} / 3</p></div>
${[['📖','Read a Story','Read any story',"openStory('rabbit')"],['🧩','Solve a Puzzle','Complete a brain game',"go('logic')"],['⭐','Earn 1 Star','Finish a level',"go('levels')"]].map((m,i)=>`
<button class="card row" style="width:100%;border:none;cursor:pointer;text-align:left" onclick="${m[3]}">
<span style="font-size:36px">${m[0]}</span><span class="grow"><b style="color:var(--ink);font-size:17px">${m[1]}</b><br><span class="mut">${m[2]}</span></span>
<span style="width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;background:${S.missions[i]?'#22c55e':'#ddd6fe'};font-weight:900">${S.missions[i]?'✓':''}</span></button>`).join('')}
<img class="heroimg" src="${IMG.read}" style="height:210px;object-fit:cover;object-position:center 30%;margin:6px 0 16px">
<button class="btn" onclick="go('rewards')">View Rewards ›</button>`},

worlds:()=>`<div class="row" style="justify-content:space-between">${logo}<button class="back" onclick="toast('Search coming with your worlds!')">🔍</button></div>
<h1 style="text-align:center;margin-top:16px">Choose a World</h1>
<p class="sub" style="text-align:center;margin-bottom:18px">Pick your favorite adventure!</p>
${WORLDS.map(w=>listCard(w.img,w.name,w.desc,w.tag,w.color,`openWorld('${w.id}')`)).join('')}
<button class="btn ghost" onclick="go('map')">🗺️ See Adventure Map</button>`,

world:()=>`${topbar('World Details','♡')}
<img class="heroimg rise" src="${world.img}" style="height:230px;object-fit:cover">
<h1 style="text-align:center;margin-top:18px">${world.name}</h1>
<p class="sub" style="text-align:center;margin-bottom:18px">Step into the magical world of ${world.tag.toLowerCase()}!</p>
<div class="grid3">${[['📊','Levels','9'],['⭐','Difficulty','Easy'],['🕐','Time','~ 10 min']].map(x=>`
<div class="card" style="margin:0;text-align:center"><div style="font-size:26px">${x[0]}</div>
<span class="mut">${x[1]}</span><br><b style="color:var(--ink);font-size:18px">${x[2]}</b></div>`).join('')}</div>
<h2 style="margin:22px 0 12px">What you'll learn?</h2>
${['Reading comprehension','New vocabulary','Creative thinking'].map(t=>`
<div class="row" style="margin-bottom:12px"><span style="background:var(--p);color:#fff;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900">✓</span>
<b style="color:var(--ink)">${t}</b></div>`).join('')}
<button class="btn" style="margin-top:14px" onclick="go('levels')">Start Adventure ›</button>`,

levels:()=>`${topbar('Select Level',starPill)}
<div class="row" style="margin-bottom:18px"><img src="${IMG.hero}" style="width:84px;height:84px;border-radius:50%;object-fit:cover;object-position:top">
<div class="card" style="margin:0;background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff"><b>Are you ready for a new adventure?</b></div></div>
<div class="grid3">${Array.from({length:9},(_,i)=>`
<button class="lvl ${i===0?'sel':''} ${i>0?'lock':''}" onclick="${i===0?"openStory('rabbit')":"toast('Complete previous levels to unlock more!')"}">
${i>0?'<span style="font-size:15px">🔒</span>':''}${i+1}
<span style="font-size:14px;color:${i===0?'var(--gold)':'#d6d0f5'}">${i===0?'★★★':'★★★'}</span></button>`).join('')}</div>
<div class="card row" style="margin-top:18px"><span style="font-size:32px">🏆</span>
<b style="color:var(--ink)">Complete previous levels to unlock more!</b></div>`,

library:()=>`<div class="row" style="justify-content:space-between">${logo}<button class="back" onclick="toast('Pick a story below!')">🔍</button></div>
<h1 style="text-align:center;margin-top:14px">Story Library</h1>
<p class="sub" style="text-align:center">Discover amazing stories!</p>
<img class="heroimg" src="${IMG.read}" style="height:200px;object-fit:cover;object-position:center 30%;margin:16px 0">
<div class="chips">${['All','Adventure','Animals','Science'].map((c,i)=>`<button class="chip ${i===0?'sel':''}" onclick="document.querySelectorAll('.chip').forEach(x=>x.classList.remove('sel'));this.classList.add('sel')">${c}</button>`).join('')}</div>
${STORIES.map(s=>listCard(s.img,s.name,s.desc,s.lvl,s.c,`openStory('${s.id}')`)).join('')}`,

reader:()=>`${topbar(story.name,'<button class="back" onclick="listen()">🔊</button>')}
<img class="heroimg rise" src="${story.img}" style="height:250px;object-fit:cover">
<p class="rise d1" style="font-size:23px;line-height:1.55;color:var(--ink);font-weight:700;margin:24px 4px;min-height:150px">${story.pages[page]}</p>
<div class="row" style="justify-content:space-between">
<button class="back" style="width:54px;height:54px;font-size:26px" onclick="page=Math.max(0,page-1);render()">‹</button>
<b style="color:var(--mut);font-size:18px">${page+1} / ${story.pages.length}</b>
<button class="back" style="width:54px;height:54px;font-size:26px" onclick="nextPage()">›</button></div>
<div class="row" style="margin-top:20px">
<button class="btn grow" onclick="listen()">▶ Listen</button>
<button class="chip" onclick="toast('Text size: Large')">Aa</button></div>`,

quiz:()=>{const q=QUIZ[quizI];return `${topbar('Story Quiz','<span class="starbar">⭐ +20</span>')}
<div class="row" style="margin-bottom:16px"><img src="${IMG.hero}" style="width:92px;height:92px;border-radius:50%;object-fit:cover;object-position:top">
<div class="card" style="margin:0;background:var(--pl)"><b style="color:var(--pd);font-size:18px">Answer the question!</b></div></div>
<div class="card"><h2 style="text-align:center">${q.q}</h2></div>
${q.o.map((o,i)=>`<button class="opt" id="qo${i}" onclick="answer(${i})"><span class="radio"></span>
<img src="${IMG.rabbit}" style="width:64px;height:48px;border-radius:12px;object-fit:cover">
<b style="color:var(--ink);font-size:16px">${o}</b></button>`).join('')}
<button class="btn" id="qnext" style="opacity:.45;pointer-events:none" onclick="nextQuiz()">${quizI===QUIZ.length-1?'Submit':'Next'} ›</button>`},

great:()=>`<div class="confetti">${Array.from({length:36},(_,i)=>`<i style="left:${Math.random()*100}%;background:${['#7c3aed','#f59e0b','#ec4899','#22c55e','#0ea5e9'][i%5]};animation-delay:${Math.random()*.8}s"></i>`).join('')}</div>
<div style="text-align:center;padding-top:16px">
<div style="font-size:96px;animation:pop .7s both">⭐</div>
<div class="pill" style="background:var(--p);font-size:22px;padding:10px 34px;border-radius:14px">Great Job!</div>
<h2 style="margin:18px 0 4px">You completed the challenge!</h2>
<div class="grid3" style="margin:20px 0">
${[['⭐','+20','Stars'],['🧠','+10','Brain Points'],['🏆',quizScore+'/'+QUIZ.length,'Correct']].map(x=>`
<div class="card" style="margin:0"><div style="font-size:34px">${x[0]}</div><b style="color:var(--ink);font-size:20px">${x[1]}</b><br><span class="mut">${x[2]}</span></div>`).join('')}</div>
<img class="heroimg" src="${IMG.read}" style="height:210px;object-fit:cover;object-position:top;margin-bottom:18px">
<button class="btn" onclick="go('challenges')">Next Challenge ›</button>
<button class="btn ghost" style="margin-top:12px" onclick="go('home',true)">Back to Home</button></div>`,

challenges:()=>`<div class="row" style="justify-content:space-between">${logo}<span style="font-size:28px">🏆</span></div>
<h1 style="text-align:center;margin-top:14px">Story Challenges</h1>
<p class="sub" style="text-align:center">Show what you've learned!</p>
<img class="heroimg" src="${IMG.hero}" style="height:180px;object-fit:cover;object-position:top;margin:16px 0">
${listCard(IMG.rabbit,'Story Quiz','Answer questions about the story','5 Questions','#22c55e','startQuiz()')}
${listCard(IMG.read,'Word Adventure','Find the correct words','Medium','#f59e0b','startQuiz()')}
${listCard(IMG.map,'Think & Choose','Pick the best answer','Hard','#ef4444',"go('logic')")}`,

brain:()=>`<div class="row" style="justify-content:space-between">${logo}<button class="back" onclick="go('profile',true)">⚙️</button></div>
<h1 style="text-align:center;margin-top:14px">Brain Games</h1>
<p class="sub" style="text-align:center">Train your brain and have fun!</p>
<img class="heroimg" src="${IMG.read}" style="height:210px;object-fit:cover;object-position:center 30%;margin:16px 0">
${listCard(IMG.map,'Memory Challenge','Remember & match','5 Levels','#7c3aed',"go('memory');startMemory()")}
${listCard(IMG.rabbit,'Logic Puzzle','Solve & think','5 Levels','#ec4899',"go('logic')")}
${listCard(IMG.hero,'Pattern Builder','Complete the pattern','5 Levels','#0ea5e9',"go('logic')")}`,

memory:()=>`${topbar('Memory Game','<span class="starbar">🕐 <span id="mtime">00:45</span></span>')}
<p class="sub" style="text-align:center;margin-bottom:16px">Find the matching pairs</p>
<div class="mem" id="memgrid"></div>
<div class="row" style="justify-content:space-between;margin-top:20px">
<span class="starbar">⭐ <span id="mpairs">0</span> / 6</span>
<button class="chip" onclick="startMemory()">↻ Restart</button></div>`,

logic:()=>{const p=LOGIC[logicI%LOGIC.length];return `${topbar('Logic Puzzle','<span class="starbar">⭐ 20</span>')}
<div class="card" style="background:var(--pl);text-align:center"><b style="color:var(--pd);font-size:18px">Complete the pattern</b></div>
<div class="card row" style="justify-content:space-around;font-size:44px;padding:22px">
${p.seq.map(s=>`<span>${s}</span>`).join('')}<span style="border:3px dashed #c4b5fd;border-radius:14px;width:58px;height:58px;display:flex;align-items:center;justify-content:center;color:var(--p);font-size:28px" id="lslot">?</span></div>
<div class="grid3" style="grid-template-columns:repeat(4,1fr)">${p.opts.map((o,i)=>`
<button class="card" style="margin:0;font-size:38px;cursor:pointer;border:3px solid transparent" onclick="pickLogic(this,${i})">${o}</button>`).join('')}</div>
<img class="heroimg" src="${IMG.hero}" style="height:210px;object-fit:cover;object-position:center 20%;margin:18px 0">
<button class="btn" onclick="checkLogic()">Check ›</button>`},

rewards:()=>`<div class="row" style="justify-content:space-between">${logo}<span style="font-size:28px">🎁</span></div>
<h1 style="text-align:center;margin-top:14px">Rewards Center</h1>
<p class="sub" style="text-align:center">Collect stars, unlock rewards!</p>
<div class="row" style="justify-content:center;gap:12px;margin:16px 0">${starPill}<span class="starbar">🪙 ${S.coins}</span></div>
<img class="heroimg" src="${IMG.hero}" style="height:200px;object-fit:cover;object-position:top;margin-bottom:16px">
${listCard(IMG.read,'Achievements','View your badges!','6 badges','#7c3aed',"go('achievements')")}
${listCard(IMG.map,'Rewards Shop','Get cool items!','Shop','#f59e0b',"go('shop')")}
${listCard(IMG.rabbit,'Character Gifts','Customize your hero!','Gifts','#ec4899',"go('character')")}`,

achievements:()=>`${topbar('Achievements','🏆')}
<div style="text-align:center"><img src="${IMG.hero}" style="width:150px;height:150px;border-radius:50%;object-fit:cover;object-position:top;border:5px solid #fde68a">
<div><span class="pill" style="background:var(--p);font-size:17px;padding:8px 26px;margin-top:-16px;position:relative">Little Explorer</span></div>
<p class="sub" style="margin:14px 0 18px">You've unlocked 6 badges!</p></div>
<div class="grid3">${[['📖','Reader'],['🧠','Thinker'],['🔍','Discoverer'],['⭐','Star Learner'],['⛰️','Adventure Seeker'],['🚀','Challenge Master']].map(b=>`
<div class="card" style="margin:0;text-align:center;position:relative"><span style="position:absolute;top:8px;right:8px;background:var(--p);color:#fff;width:22px;height:22px;border-radius:50%;font-size:13px;display:flex;align-items:center;justify-content:center">✓</span>
<div style="font-size:42px">${b[0]}</div><b style="color:var(--ink);font-size:13px">${b[1]}</b></div>`).join('')}</div>
<div class="card" style="margin-top:16px"><b style="color:var(--ink)">Your Next Achievement</b>
<div class="row" style="margin-top:12px"><span style="font-size:36px">🛡️</span><div class="grow">
<b style="color:var(--ink)">Read 10 Stories</b><div class="bar" style="margin-top:8px"><i style="width:60%;background:linear-gradient(90deg,#8b5cf6,#6d28d9)"></i></div></div>
<b style="color:var(--mut)">6 / 10</b></div></div>`,

shop:()=>`${topbar('Rewards Shop',`<span class="starbar">🪙 ${S.coins}</span>`)}
<div class="card row" style="background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff">
<img src="${IMG.read}" style="width:70px;height:70px;border-radius:50%;object-fit:cover">
<b style="font-size:17px">Exchange your coins for amazing rewards!</b></div>
<div class="grid3" style="grid-template-columns:1fr 1fr">
${[['🦸','Super Cape',100],['👑','Royal Crown',150],['🕶️','Cool Glasses',80],['🎒','Explorer Backpack',120]].map(it=>`
<div class="card" style="margin:0;text-align:center"><div style="font-size:56px">${it[0]}</div>
<b style="color:var(--ink)">${it[1]}</b><div style="color:var(--gold);font-weight:900;margin:4px 0 10px">🪙 ${it[2]}</div>
<button class="btn" style="padding:11px" onclick="buy('${it[1]}',${it[2]})">${S.owned.includes(it[1])?'Owned ✓':'Get'}</button></div>`).join('')}</div>
<button class="btn ghost" style="margin-top:16px" onclick="go('home',true)">Back to Home ›</button>`,

profile:()=>`<div class="row" style="justify-content:space-between">${logo}<button class="back" onclick="go('missions')">🔔</button></div>
<h1 style="text-align:center;margin-top:14px">Parent Dashboard</h1>
<p class="sub" style="text-align:center">Track your child's progress</p>
<img class="heroimg" src="${IMG.hero}" style="height:190px;object-fit:cover;object-position:center 20%;margin:16px 0">
<button class="card row" style="width:100%;border:none;cursor:pointer;text-align:left" onclick="go('progress')">
<img src="${IMG.read}" style="width:58px;height:58px;border-radius:50%;object-fit:cover">
<span class="grow"><b style="color:var(--ink);font-size:18px">${S.name}</b><br><span class="mut">Age: ${S.age} years</span></span><span style="font-size:22px">›</span></button>
<div class="card"><b style="color:var(--ink)">Overall Progress</b>
<div class="row" style="margin-top:14px;justify-content:space-around">
<div style="width:104px;height:104px;border-radius:50%;background:conic-gradient(#22c55e 0 78%,#e9e4fb 78%);display:flex;align-items:center;justify-content:center">
<div style="width:80px;height:80px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:900;color:var(--ink)">78%</div></div>
<div><b style="color:var(--ink);font-size:20px">⭐ ${S.stars}</b><br><span class="mut">Total Stars</span><br><br>
<b style="color:var(--ink);font-size:20px">📖 18</b><br><span class="mut">Stories Read</span></div></div></div>
<div class="row" style="justify-content:space-between"><h2>Quick Insights</h2>
<button class="chip" onclick="go('weekly')">See all</button></div>
<div class="grid3" style="margin-top:12px">${[['📖','Reading','78%'],['🧠','Brain Skills','72%'],['🏆','Challenges','85%']].map(x=>`
<button class="card" style="margin:0;text-align:center;cursor:pointer;border:none" onclick="go('progress')">
<div style="font-size:32px">${x[0]}</div><b style="color:var(--ink);font-size:14px">${x[1]}</b><br>
<b style="color:var(--p)">${x[2]}</b></button>`).join('')}</div>`,

progress:()=>`${topbar('Learning Progress','📊')}
<div class="chips">${['This Week','This Month','All Time'].map((c,i)=>`<button class="chip ${i===0?'sel':''}" onclick="document.querySelectorAll('.chip').forEach(x=>x.classList.remove('sel'));this.classList.add('sel')">${c}</button>`).join('')}</div>
<h2 style="margin-bottom:14px">Skills Progress</h2>
${[['📖','Reading',85,'#7c3aed'],['🧠','Memory',76,'#22c55e'],['🧩','Logic',70,'#f59e0b'],['💡','Focus',88,'#0ea5e9']].map(s=>`
<div class="card"><div class="row"><span style="font-size:28px">${s[0]}</span><b class="grow" style="color:var(--ink)">${s[1]}</b><b style="color:var(--ink)">${s[2]}%</b></div>
<div class="bar" style="margin-top:10px"><i style="width:${s[2]}%;background:${s[3]}"></i></div></div>`).join('')}
<h2 style="margin:20px 0 12px">Activity Chart</h2>
<div class="card"><svg viewBox="0 0 320 140" style="width:100%">
<polyline points="10,110 55,80 100,58 145,48 190,62 235,44 280,30 310,18" fill="none" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/>
${[[10,110],[55,80],[100,58],[145,48],[190,62],[235,44],[280,30],[310,18]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff" stroke="#7c3aed" stroke-width="3"/>`).join('')}
</svg><div class="row" style="justify-content:space-between;color:var(--mut);font-weight:800;font-size:13px">
<span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div>
<div class="card row" style="background:#fffbeb"><span style="font-size:38px">🏆</span>
<div><b style="color:var(--ink)">Nice progress!</b><br><span class="mut">${S.name} is learning and growing!</span></div></div>`,

weekly:()=>`${topbar('Weekly Report','')}
<div class="card row" style="background:var(--pl)"><span style="font-size:40px">📅</span>
<div class="grow"><b style="color:var(--ink)">This Week</b><br><span class="mut">Dec 22 – Dec 28</span></div>
<img src="${IMG.hero}" style="width:66px;height:66px;border-radius:50%;object-fit:cover;object-position:top"></div>
<h2 style="margin:18px 0 12px">Summary</h2>
<div class="grid3">${[['📖','12','Stories Read'],['🕐','3h 20m','Play Time'],['⭐',S.stars,'Total Stars']].map(x=>`
<div class="card" style="margin:0;text-align:center"><div style="font-size:30px">${x[0]}</div>
<b style="color:var(--ink);font-size:20px">${x[1]}</b><br><span class="mut" style="font-size:13px">${x[2]}</span></div>`).join('')}</div>
<div class="row" style="justify-content:space-between;margin:20px 0 12px"><h2>Top Activities</h2>
<button class="chip" onclick="go('worlds')">See all</button></div>
<div class="card row"><img src="${IMG.map}" style="width:70px;height:56px;border-radius:14px;object-fit:cover">
<div class="grow"><b style="color:var(--ink)">Story Kingdom</b><br><span class="mut">4 stories</span>
<div class="bar" style="margin-top:8px"><i style="width:72%;background:linear-gradient(90deg,#8b5cf6,#6d28d9)"></i></div></div></div>
<div class="card row" style="background:#fffbeb"><span style="font-size:34px">💡</span>
<div><b style="color:var(--ink)">Recommendations</b><br><span class="mut">Try more activities in Brain Games to improve focus!</span></div></div>
<button class="btn" onclick="toast('Report ready to share!')">✉ Share Report ›</button>`
};
const LOGIC=[
{seq:['🟣','⭐','🟣'],opts:['⭐','🔺','🟡','🟪'],a:0},
{seq:['🔴','🔵','🔴'],opts:['🟢','🔵','⭐','🔺'],a:1},
{seq:['⭐','⭐','🌙','⭐','⭐'],opts:['☀️','⭐','🌙','🟣'],a:2}];
let logicI=0,logicPick=-1;
function pickLogic(el,i){logicPick=i;document.querySelectorAll('.grid3 .card').forEach(c=>c.style.border='3px solid transparent');el.style.border='3px solid var(--p)';$('#lslot').textContent=LOGIC[logicI%LOGIC.length].opts[i]}
function checkLogic(){if(logicPick<0)return toast('Choose an answer first!');
if(logicPick===LOGIC[logicI%LOGIC.length].a){S.missions[1]=true;award(20,10);logicI++;logicPick=-1;setTimeout(render,700)}
else toast('Try again, you can do it!')}
function openWorld(id){world=WORLDS.find(w=>w.id===id);go('world')}
function openStory(id){story=STORIES.find(s=>s.id===id);page=0;go('reader')}
function nextPage(){if(page<story.pages.length-1){page++;render()}
else{S.missions[0]=true;save();startQuiz()}}
function listen(){const u=new SpeechSynthesisUtterance(story.pages[page].replace(/<[^>]+>/g,''));u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}
function startQuiz(){quizI=0;quizScore=0;go('quiz')}
function answer(i){const q=QUIZ[quizI];
document.querySelectorAll('.opt').forEach((el,j)=>{el.classList.toggle('sel',j===i);
el.style.borderColor=j===q.a?'#22c55e':(j===i?'#ef4444':'#eeeafd')});
if(i===q.a&&!answer.done){quizScore++}answer.done=true;
const n=$('#qnext');n.style.opacity=1;n.style.pointerEvents='auto'}
function nextQuiz(){answer.done=false;
if(quizI<QUIZ.length-1){quizI++;render()}
else{S.missions[2]=true;award(20,10);go('great')}}
function buy(name,cost){if(S.owned.includes(name))return toast('Already yours!');
if(S.coins<cost)return toast('Not enough coins yet — play more!');
S.coins-=cost;S.owned.push(name);save();toast(name+' unlocked!');render()}
let memTimer=null;
function startMemory(){const faces=['🍎','🍌','🍇','🍓','🍊','🍐'];
let deck=[...faces,...faces].sort(()=>Math.random()-.5),open=[],pairs=0,lock=false,sec=45;
const g=$('#memgrid');if(!g)return;
g.innerHTML=deck.map((f,i)=>`<button class="mcard" data-f="${f}">★</button>`).join('');
$('#mpairs').textContent=0;clearInterval(memTimer);
memTimer=setInterval(()=>{sec--;const t=$('#mtime');if(!t)return clearInterval(memTimer);
t.textContent='00:'+String(Math.max(0,sec)).padStart(2,'0');
if(sec<=0){clearInterval(memTimer);toast('Time up! Try again!')}},1000);
g.querySelectorAll('.mcard').forEach(c=>c.onclick=()=>{
if(lock||c.classList.contains('open'))return;
c.classList.add('open');c.textContent=c.dataset.f;open.push(c);
if(open.length===2){lock=true;const[a,b]=open;
if(a.dataset.f===b.dataset.f){a.classList.add('done');b.classList.add('done');pairs++;
$('#mpairs').textContent=pairs;open=[];lock=false;
if(pairs===6){clearInterval(memTimer);S.missions[1]=true;award(30,15);setTimeout(()=>go('great'),800)}}
else setTimeout(()=>{a.classList.remove('open');b.classList.remove('open');
a.textContent='★';b.textContent='★';open=[];lock=false},750)}})}
function render(){const nav=$('#nav');
$('#app').innerHTML=`<section class="screen on ${NONAV.includes(cur)?'no-nav':''}">${V[cur]()}</section>`;
nav.classList.toggle('hide',NONAV.includes(cur));
document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('sel',b.dataset.nav===cur||
(cur==='worlds'&&b.dataset.nav==='home')||(cur==='challenges'&&b.dataset.nav==='brain')));
window.scrollTo(0,0);if(cur==='memory')startMemory()}
render();
