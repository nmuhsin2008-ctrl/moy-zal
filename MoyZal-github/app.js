const $=s=>document.querySelector(s),app=$('#app');
const load=()=>{try{return JSON.parse(localStorage.getItem('zal1'))}catch(e){return null}};
const S=Object.assign({on:false,h:window.DEF?.h??170,w:window.DEF?.w??65,weights:{},notes:{},mine:[],weigh:[],warm:'',days:[],protein:0,pday:'',history:[],log:{},sleep:{},swap:{}},load()||{});
const save=()=>{try{localStorage.setItem('zal1',JSON.stringify(S));return true}catch(e){return false}};
const E=(n,m,gif,s,r,kg,st,tip,alt)=>({n,m,gif,s,r,kg,st,tip,alt});
const LIB={
 '0739':E('Жим ногами','Ноги и ягодицы','0739',3,10,30,5,'Поясницу не отрывай от спинки','Приседания с гантелью у груди'),
 '0577':E('Жим от груди в тренажёре','Грудь','0577',3,10,15,2.5,'Лопатки прижаты к спинке','Жим гантелей лёжа'),
 '0150':E('Тяга верхнего блока','Спина','0150',3,10,25,2.5,'Тяни локтями вниз, к груди','Тяга нижнего блока сидя'),
 '1459':E('Румынская тяга с гантелями','Задняя часть бедра','1459',2,10,8,2,'Спина прямая, таз уходит назад','Сгибание ног в тренажёре'),
 '0405':E('Жим гантелей сидя','Плечи','0405',2,10,5,1,'Не прогибай поясницу','Жим вверх в тренажёре'),
 '0276':E('Мёртвый жук','Пресс','0276',2,10,0,0,'Поясница всё время касается пола','Планка'),
 '1760':E('Приседания с гантелью у груди','Ноги и ягодицы','1760',3,10,10,2,'Колени идут туда же, куда носки','Жим ногами'),
 '0314':E('Жим гантелей под углом','Верх груди','0314',3,10,7,1,'Локти чуть ниже плеч, без рывков','Жим от груди в тренажёре'),
 '0861':E('Тяга нижнего блока сидя','Спина','0861',3,10,25,2.5,'Корпус ровный, не раскачивайся','Тяга в тренажёре'),
 '0586':E('Сгибание ног лёжа','Задняя часть бедра','0586',2,12,15,2.5,'Таз прижат к скамье','Румынская тяга'),
 '0334':E('Разведения гантелей в стороны','Плечи','0334',2,12,3,1,'Поднимай до уровня плеч','Разведения в тренажёре'),
 '0294':E('Сгибания на бицепс','Бицепс','0294',2,12,6,1,'Локти прижаты к телу','Сгибания на блоке'),
 '0585':E('Разгибание ног','Передняя часть бедра','0585',2,12,20,2.5,'Опускай медленно','Жим ногами'),
 '0201':E('Разгибания на трицепс','Трицепс','0201',2,12,12,2.5,'Локти неподвижны','Отжимания от скамьи'),
 '1391':E('Икры в жиме ногами','Икры','1391',3,12,30,5,'Внизу растяни икры и замри на секунду','Подъёмы на носки стоя'),
 '0602':E('Обратные разведения в тренажёре','Задние плечи','0602',2,15,10,2.5,'Веди локтями в стороны, без рывка','Разведения гантелей в наклоне'),
 '0596':E('Сведения рук (бабочка)','Грудь','0596',2,12,15,2.5,'Внизу растяни грудь, локти чуть согнуты','Разведения гантелей лёжа'),
 '0194':E('Трицепс из-за головы на блоке','Трицепс','0194',2,12,10,2.5,'Локти смотрят вперёд, растяни до конца','Разгибания с гантелью из-за головы'),
 '0175':E('Скручивания на блоке','Пресс','0175',3,12,15,2.5,'Скручивай спину, не тяни руками','Скручивания лёжа'),
 '0318':E('Бицепс на наклонной скамье','Бицепс','0318',2,12,5,1,'Руки внизу полностью, локти не уводи','Сгибания стоя')};
const T=(id,s,lo,hi)=>[id,s,lo,hi===undefined?lo:hi];
const PROG={
 FA:['Всё тело 1',[T('0739',3,8,12),T('0577',3,8,12),T('0150',3,8,12),T('1459',3,8,12),T('0405',2,8,12),T('1391',3,10,15),T('0276',2,10)]],
 FB:['Всё тело 2',[T('1760',3,8,12),T('0314',3,8,12),T('0861',3,8,12),T('0586',3,10,15),T('0334',3,12,20),T('0294',2,10,15),T('0201',2,10,15)]],
 FC:['Всё тело 3',[T('0739',3,10,15),T('0577',3,8,12),T('0150',3,8,12),T('0585',2,10,15),T('0602',2,12,20),T('0194',2,10,15),T('0175',3,10,15)]],
 UA:['Верх: грудь и спина',[T('0577',4,6,10),T('0861',4,8,12),T('0314',3,8,12),T('0150',3,8,12),T('0334',3,12,20),T('0201',3,10,15),T('0318',3,10,15)]],
 LA:['Ноги и пресс',[T('0739',4,8,12),T('1459',3,8,10),T('0585',3,10,15),T('0586',3,10,15),T('1391',4,10,15),T('0175',3,10,15)]],
 UB:['Верх: плечи и руки',[T('0314',4,8,12),T('0150',4,8,12),T('0405',3,8,12),T('0861',2,10,12),T('0596',2,12,15),T('0602',3,12,20),T('0334',3,12,20),T('0194',3,10,15),T('0294',2,10,15)]],
 LB:['Бёдра и икры',[T('0586',4,8,12),T('1760',3,8,12),T('0739',3,12,15),T('0585',2,12,15),T('1391',4,10,15),T('0276',3,10)]]};
const make=([id,s,lo,hi])=>({...LIB[id],s,lo,hi,r:lo});
const DAYS=Object.fromEntries(Object.entries(PROG).map(([k,v])=>[k,v[1].map(make)]));
const SWAP={'0739':'1760','1760':'0739','0577':'0314','0314':'0577','0150':'0861','0861':'0150','1459':'0586','0586':'1459','0405':'0334','0334':'0405','0585':'0739'};
const BASE=Object.fromEntries(Object.entries(DAYS).map(([k,v])=>[k,[...v]]));
const FULL=['FA','FB','FC'],SPLIT=['UA','LA','UB','LB'];
const dayOf=n=>n<12?FULL[n%3]:SPLIT[(n-12)%4];
const PHASES=[
 {n:'Техника',w:2,at:'недели 1–2',rir:'В запасе 3 повтора. Сначала чистое движение.',t:'Всё тело 3 раза в неделю. Учишь движения и находишь свои веса.'},
 {n:'Разгон',w:2,at:'недели 3–4',rir:'В запасе 1–2 повтора.',t:'Всё тело 3 раза в неделю. Веса растут почти каждый раз.'},
 {n:'Масса',w:5,at:'5 недель',rir:'В запасе 1–2 повтора.',t:'4 дня в неделю: верх, ноги, верх, бёдра. Главный рост здесь.'},
 {n:'Масса+',w:4,at:'4 недели',rir:'В запасе 1 повтор. Последний подход изолированных упражнений до отказа.',t:'Ещё по подходу в двух первых упражнениях.'},
 {n:'Сила',w:3,at:'3 недели',rir:'В запасе 1–2 повтора. Отдыхай полностью.',t:'Два первых упражнения тяжелее: 5–7 повторов.'},
 {n:'Разгрузка',w:1,at:'1 неделя',rir:'Легко, без напряжения.',t:'Половина подходов и вес меньше. После неё растёшь дальше.'}];
function plan(n=S.days.length){const week=n<12?Math.floor(n/3):4+Math.floor((n-12)/4);let p,cycle=0,k;
 if(week<4){p=week<2?0:1;k=week}else{cycle=Math.floor((week-4)/13);k=(week-4)%13;p=2;let a=k;while(a>=PHASES[p].w){a-=PHASES[p].w;p++}}
 return {n,week,k,cycle,p,ph:PHASES[p],split:week>=4,total:week<4?4:13,next:dayOf(n)}}
/* during a workout the plan must not jump when today gets counted */
const planCount=()=>S.days.length-(S.days.includes(today())?1:0);
function applyPlan(){const P=plan(planCount());for(const k in DAYS)PROG[k][1].forEach(([id,s,lo,hi],i)=>{const to=S.swap[k+i];if(to&&LIB[to])id=to;
  if(P.p===3&&i<2)s+=1;if(P.p===4&&i<2&&LIB[id].kg){lo=5;hi=7}if(P.p===5)s=Math.ceil(s/2);
  DAYS[k][i]={...make([id,s,lo,hi]),light:P.p===5}})}
const toStep=(v,st)=>+(Math.round(v/st)*st).toFixed(2);
/* double progression: fill the rep range, then add weight */
function target(e){const L=[...(S.log[e.gif]||[])].reverse().find(q=>!q.light&&(!W||q.t!==W.t0));let kg=S.weights[e.gif]??e.kg,r=e.lo,why='new';
 if(L){const reps=L.r||[L.reps],hi=L.hi||e.hi;kg=L.kg;why='same';
  if(!e.kg){r=e.lo}
  else if(hi!==e.hi){kg=Math.max(e.st,toStep(L.kg*(1+(hi-e.hi)*.025),e.st));why='range'}
  else if(reps.length>=Math.min(L.plan||e.s,e.s)&&Math.min(...reps)>=e.hi){kg=+(L.kg+e.st).toFixed(2);why='up'}
  else r=Math.min(e.hi,Math.max(e.lo,Math.min(...reps)+1))}
 if(e.light&&kg)kg=Math.max(e.st,toStep(kg*.85,e.st));return {kg,r,why,L}}
const newSets=e=>{const t=target(e);return Array.from({length:e.s},()=>({kg:t.kg,r:t.r,done:false}))};
const range=e=>e.lo===e.hi?String(e.lo):e.lo+'–'+e.hi;
const trainDays=n=>S.sched?.length?S.sched:n<12?[1,3,5]:[1,2,4,5];
function upcoming(){const out=[],d=new Date();d.setHours(12,0,0,0);if(S.days.includes(today()))d.setDate(d.getDate()+1);let n=S.days.length;while(out.length<3){if(trainDays(n).includes(d.getDay())){out.push({d:new Date(d),k:dayOf(n)});n++}d.setDate(d.getDate()+1)}return out}
const dlabel=d=>d.toLocaleDateString('ru',{weekday:'short'})+', '+d.toLocaleDateString('ru',{day:'numeric',month:'short'}).replace('.','');
const minutes=list=>Math.round((10+list.reduce((a,e,i)=>a+e.s*(i<2?3.2:2.3),0))/5)*5;
const RANKS=[['E',0],['D',6],['C',18],['B',36],['A',72],['S',144]];
function rank(n=S.days.length){let i=0;while(i<RANKS.length-1&&n>=RANKS[i+1][1])i++;const nx=RANKS[i+1];return {r:RANKS[i][0],next:nx?.[0],left:nx?nx[1]-n:0,pct:nx?(n-RANKS[i][1])/(nx[1]-RANKS[i][1]):1}}
const QUOTES=window.QDATA;
/* every phrase is shown once before any repeats, also across app restarts */
function nextQuote(){if(!S.qbag?.length||S.qbag.some(i=>!QUOTES[i])){const a=[...QUOTES.keys()];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}if(a.at(-1)===S.qlast)a.unshift(a.pop());S.qbag=a}S.qlast=S.qbag.pop();save();return S.qlast}
let qi=nextQuote();
const today=()=>new Date().toLocaleDateString('sv');
applyPlan();
let day=dayOf(planCount()),EX=DAYS[day],picked=false;
const photos=(e,cls='')=>`<div class="flip ${cls}"><img src="${PH[e.gif][0]}" alt="${e.n}: начало"><img src="${PH[e.gif][1]}" alt="${e.n}: конец"></div>`;
function pick(cb){const f=document.createElement('input');f.type='file';f.accept='image/*';f.onchange=()=>{const file=f.files[0];if(!file)return;const im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.8));URL.revokeObjectURL(im.src)};im.src=URL.createObjectURL(file)};f.click()}
function streak(){const wk=d=>{const t=new Date(d);t.setHours(12);t.setDate(t.getDate()-(t.getDay()+6)%7);return t.toLocaleDateString('sv')};const have=new Set(S.days.map(wk));let d=new Date(),n=0;if(!have.has(wk(d)))d.setDate(d.getDate()-7);while(have.has(wk(d))){n++;d.setDate(d.getDate()-7)}return n}
const IC={moon:'<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>',image:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M5 18l6-5 4 3 3-2 3 3"/>',gear:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.4"/><circle cx="10" cy="17" r="2.4"/>',home:'<path d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z"/>',chart:'<path d="M5 20V11M12 20V4M19 20v-6"/>',music:'<path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',food:'<path d="M6 3v7a3 3 0 006 0V3M9 3v18M17 21V3c-2 1-3 4-3 8h3"/>',play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',pause:'<path d="M8 5v14M16 5v14"/>',prev:'<path d="M18 6l-8 6 8 6zM6 5v14" />',next:'<path d="M6 6l8 6-8 6zM18 5v14"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',check:'<path d="M5 12l5 5 9-10"/>',plus:'<path d="M12 5v14M5 12h14"/>',b15:'<path d="M12 4.6a7.6 7.6 0 1 1-7.2 5.2"/><path d="M12.2 1.9 9.4 4.6l2.8 2.7"/><text x="12.4" y="15.3" text-anchor="middle" font-size="7.4" font-weight="700" fill="currentColor" stroke="none" font-family="Onest,system-ui">15</text>',f15:'<path d="M12 4.6a7.6 7.6 0 1 0 7.2 5.2"/><path d="M11.8 1.9l2.8 2.7-2.8 2.7"/><text x="11.6" y="15.3" text-anchor="middle" font-size="7.4" font-weight="700" fill="currentColor" stroke="none" font-family="Onest,system-ui">15</text>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
/* own dot-matrix digits */
const F={'/':'00001,00001,00010,00100,01000,10000,10000','-':'00000,00000,00000,11111,00000,00000,00000',0:'01110,10001,10001,10001,10001,10001,01110',1:'00100,01100,00100,00100,00100,00100,01110',2:'01110,10001,00001,00010,00100,01000,11111',3:'11110,00001,00001,01110,00001,00001,11110',4:'00010,00110,01010,10010,11111,00010,00010',5:'11111,10000,11110,00001,00001,10001,01110',6:'00110,01000,10000,11110,10001,10001,01110',7:'11111,00001,00010,00100,01000,01000,01000',8:'01110,10001,10001,01110,10001,10001,01110',9:'01110,10001,10001,01111,00001,00010,01100',':':'0,0,1,0,1,0,0','.':'0,0,0,0,0,0,1',' ':'00,00,00,00,00,00,00','+':'00000,00100,00100,11111,00100,00100,00000','%':'11001,11010,00010,00100,01000,01011,10011'};
function dots(v,h=48,ghost=true){let x=0,o='';for(const ch of String(v)){const g=(F[ch]||F[' ']).split(',');g.forEach((r,y)=>[...r].forEach((b,i)=>{if(b==='1')o+=`<circle class="d" style="--c:${x+i}" cx="${x+i+.5}" cy="${y+.5}" r=".43"/>`;else if(ghost&&g[0].length>2)o+=`<circle cx="${x+i+.5}" cy="${y+.5}" r=".17" opacity=".055"/>`}));x+=g[0].length+1}x=Math.max(1,x-1);return `<svg class="dots" viewBox="0 0 ${x} 7" height="${h}" width="${h*x/7}" fill="currentColor" role="img" aria-label="${v}">${o}</svg>`}
const mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
let actx,stale=false;document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')stale=true});
const BUF={};let lastSfx=0,lastWheel=0;
function audio(){try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch(e){}
 if(actx&&stale&&!an){try{actx.close()}catch(e){}actx=null}stale=false;if(!actx){actx=new(window.AudioContext||window.webkitAudioContext)();for(const k in SND){const u=Uint8Array.from(atob(SND[k]),c=>c.charCodeAt(0));actx.decodeAudioData(u.buffer,b=>BUF[k]=b,()=>{})}}if(actx.state!=='running')actx.resume();return actx}
const VOL={tap:.6,tab:.55,wheel:.55,open:.5,close:.5,drop:.6,shot:.6,set:1,count:1,end:1,start:1,finish:1,record:1};
function sfx(name){if(name==='wheel'){if(Date.now()-lastWheel<40)return;lastWheel=Date.now()}lastSfx=Date.now();if(S.mute)return;try{const c=audio();if(!BUF[name])return;const src=c.createBufferSource(),g=c.createGain();src.buffer=BUF[name];g.gain.value=VOL[name]||.8;src.connect(g).connect(c.destination);src.start()}catch(e){}}
// обычный щелчок на любой кнопке, если у неё нет своего звука
document.addEventListener('click',e=>{const t=e.target.closest?.('button,[role=button],label.btn,[data-day]');if(t&&Date.now()-lastSfx>80)sfx(t.closest('nav')?'tab':t.hasAttribute('data-c')?'close':'tap')});
const buzz=p=>{navigator.vibrate?.(p)};
['pointerdown','touchend','click'].forEach(n=>document.addEventListener(n,()=>{try{audio()}catch(e){}},{passive:true,capture:true}));
function beep(){sfx('end')}
let tab=0,loops=[];
const stop=()=>{loops.forEach(f=>f());loops=[]};
const every=(f,ms)=>{const i=setInterval(f,ms);loops.push(()=>clearInterval(i))};
const raf=f=>{let id,live=true;const g=t=>{if(!live)return;f(t);id=requestAnimationFrame(g)};id=requestAnimationFrame(g);loops.push(()=>{live=false;cancelAnimationFrame(id)})};
function view(html,{nav=true,light=false,calm=false}={}){stop();app.classList.toggle('light',light);$('#view')?.remove();$('nav')?.remove();document.querySelectorAll('.sheet').forEach(e=>e.remove());
 const v=document.createElement('div');v.id='view';if(!nav)v.className='full';if(calm)v.style.animation='none';const key=nav?'t'+tab:'f';if(!calm&&window.lastKey!==key)v.classList.add('enter');window.lastKey=calm?window.lastKey:key;v.innerHTML=html;app.appendChild(v);
 if(nav){const n=document.createElement('nav');n.className='glass';n.style.position='absolute';n.innerHTML=`<span class="lens" style="transform:translateX(${(window.lastTab??tab)*100}%)"></span>`+[['home','Сегодня'],['chart','Прогресс'],['music','Музыка'],['food','Еда']].map((t,i)=>`<button class="${i===tab?'on':''}" data-t="${i}">${ic(t[0])}${t[1]}</button>`).join('');app.appendChild(n);
  requestAnimationFrame(()=>requestAnimationFrame(()=>n.querySelector('.lens').style.transform=`translateX(${tab*100}%)`));window.lastTab=tab;
  n.querySelectorAll('button').forEach(b=>b.onclick=()=>{tab=+b.dataset.t;[home,progress,music,food][tab]()})}
 return v}
/* draggable rulers */
function ruler(el,{min,max,step,val,vert,color,onChange}){const c=document.createElement('canvas');el.appendChild(c);let v=val,start,sv;const gap=11;
 const draw=()=>{const r=el.getBoundingClientRect(),d=devicePixelRatio||1;if(!r.width)return;c.width=r.width*d;c.height=r.height*d;const g=c.getContext('2d');g.scale(d,d);const W=r.width,H=r.height,L=vert?H:W,idx=(v-min)/step;
  for(let i=0;i<=Math.round((max-min)/step);i++){const off=(i-idx)*gap*(vert?-1:1),p=L/2+off;if(p<0||p>L)continue;const a=Math.max(0,1-Math.abs(off)/(L/2)),big=i%5===0,len=big?30:16,bump=Math.exp(-off*off/900);
   g.strokeStyle=bump>.5?color:`rgba(255,255,255,${a*(big?.8:.4)})`;g.lineWidth=2;g.lineCap='round';g.beginPath();
   if(vert){const x=W*.42-bump*26;g.moveTo(x,p);g.lineTo(x-len,p);if(big){g.fillStyle=`rgba(255,255,255,${a*.55})`;g.font='12px Onest';g.textAlign='right';g.fillText(+(min+i*step).toFixed(1),x-len-10,p+4)}}
   else{g.moveTo(p,34-bump*12);g.lineTo(p,34+len);if(big){g.fillStyle=`rgba(255,255,255,${a*.55})`;g.font='12px Onest';g.textAlign='center';g.fillText(+(min+i*step).toFixed(1),p,H-6)}}g.stroke()}
  g.shadowColor=color;g.shadowBlur=22;g.strokeStyle=color;g.lineWidth=3;g.beginPath();if(vert){g.moveTo(W*.42-62,H/2);g.lineTo(W*.42,H/2)}else{g.moveTo(W/2,12);g.lineTo(W/2,66)}g.stroke()};
 const set=n=>{n=Math.min(max,Math.max(min,Math.round(n/step)*step));if(n!==v){v=+n.toFixed(2);navigator.vibrate?.(4);sfx('wheel');onChange(v);draw()}};
 el.onpointerdown=e=>{start=vert?e.clientY:e.clientX;sv=v;el.setPointerCapture(e.pointerId)};
 el.onpointermove=e=>{if(start==null)return;const d=(vert?e.clientY:e.clientX)-start;set(sv+(vert?d:-d)/gap*step)};
 el.onpointerup=el.onpointercancel=()=>start=null;
 el.tabIndex=0;el.onkeydown=e=>{if(['ArrowUp','ArrowRight'].includes(e.key))set(v+step);if(['ArrowDown','ArrowLeft'].includes(e.key))set(v-step)};
 requestAnimationFrame(draw);setTimeout(draw,350)}
/* onboarding */
function onboard(step){const h=step===0;const v=view(`<div class="col" style="min-height:100%;justify-content:space-between;text-align:center">
 <div><h2 style="margin-top:26px">${h?'Какой у тебя рост?':'Сколько ты весишь?'}</h2><p class="mut" style="margin-top:8px;font-size:14px">Тяни линейку. Потом можно поменять.</p></div>
 <div><div style="color:var(--lime)" id="bv"></div><div class="mut" style="margin-top:10px">${h?'сантиметры':'килограммы'}</div></div><div class="hr" id="r" aria-label="Линейка"></div>
 <button class="btn" id="go" style="background:var(--lime);color:#121500">${h?'Дальше':'Поехали'}</button></div>`,{nav:false});
 const show=x=>$('#bv').innerHTML=dots(h?x:x.toFixed(1),84);show(h?S.h:S.w);
 ruler($('#r'),{min:h?140:40,max:h?210:120,step:h?1:.5,val:h?S.h:S.w,color:'#EBCB9F',onChange:x=>{h?S.h=x:S.w=x;show(x)}});
 $('#go').onclick=()=>{if(h)onboard(1);else{S.on=true;save();home()}}}
/* home */
let order=null,heroAt=0;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function heroOrder(n){if(order?.length===n)return;order=shuffle([...Array(n).keys()]);heroAt=0;if(order[0]===S.lastHero)order.push(order.shift());S.lastHero=order[0];save()}
let away=0;document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')away=Date.now();else if(away&&Date.now()-away>60000&&$('.hero')&&!document.querySelector('.sheet')){heroAt=(heroAt+1)%order.length;qi=nextQuote();home()}});
function home(){tab=0;applyPlan();if(!picked&&(!W||W.over))day=upcoming()[0].k;EX=DAYS[day];const P=plan(),now=new Date(),dow=(now.getDay()+6)%7;const names=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
 const week=names.map((n,i)=>{const d=new Date(now);d.setDate(now.getDate()-dow+i);const done=S.days.includes(d.toLocaleDateString('sv'));return `<div class="${i===dow?'now':trainDays(S.days.length).includes((i+1)%7)?'train':''}" style="">${n}<span>${done?ic('check'):dots(d.getDate(),11,false)}</span></div>`}).join('');
 const pics=[...S.mine,...HERO];heroOrder(pics.length);
 const v=view(`<div class="row sb top"><div class="date">${dots(now.getDate(),46,false)}<div><b>${now.toLocaleDateString('ru',{weekday:'long'})}</b><span class="mut">${now.toLocaleDateString('ru',{day:'numeric',month:'long'}).split(' ')[1]}</span></div></div><button class="glass round" id="me" aria-label="Рост и вес">${ic('user')}</button></div>
 <div class="hero">${pics.map((u,i)=>`<img src="${u}" alt="" class="${i===order[heroAt]?'on':''}">`).join('')}<button class="t" id="q" aria-label="Другая фраза"><h1>${QUOTES[qi][0]}</h1><span>${QUOTES[qi][1]}</span></button></div>
 <div class="week" role="button" tabindex="0" aria-label="Изменить дни тренировок">${week}</div><button class="swap daysbtn" id="mydays">Изменить мои дни</button>
 <div class="glass slide" id="sl"><span>Проведи, чтобы начать</span><b class="fire" role="button" tabindex="0" aria-label="Начать тренировку">${ic('arrow')}</b></div>
 <div class="grid2" style="margin-top:14px"><div class="glass tile">Недель подряд<div style="color:var(--ember)">${dots(String(streak()).padStart(2,'0'),50)}</div></div><div class="glass tile">Минут займёт<div>${dots(minutes(EX),50)}</div></div></div>
 <button class="glass phase" id="plan"><span class="row sb"><b>${P.ph.n}</b><span class="mut">${P.split?'круг '+(P.cycle+1)+', ':''}неделя ${P.k+1} из ${P.total}</span></span><span class="seg12" style="grid-template-columns:repeat(${P.total},1fr)">${Array.from({length:P.total},(_,i)=>`<i class="${i<P.k?'past':i===P.k?'cur':''}" style="--i:${i}"></i>`).join('')}</span><span class="mut">${P.ph.t}</span></button>
 <h2 style="margin:26px 0 12px">${S.days.includes(today())?'Дальше по плану':'Что делать'}</h2><div class="days">${upcoming().map(u=>`<button class="glass ${u.k===day?'on':''}" data-day="${u.k}">${dlabel(u.d)}</button>`).join('')}</div><p class="dname">${PROG[day][0]}</p><div class="col">${EX.map((e,i)=>`<button class="glass list" data-i="${i}"><img src="${TH[e.gif]}" alt=""><span style="flex:1"><b style="display:block;font-weight:500">${e.n}</b><span class="mut" style="font-size:13px">${e.m}</span></span><span class="mut" style="font-size:13px">${e.s} × ${range(e)}</span></button>`).join('')}</div>`);
 const imgs=[...v.querySelectorAll('.hero img')];const say=()=>{const q=$('#q');if(!q)return;q.classList.add('out');setTimeout(()=>{if(!q.isConnected)return;qi=nextQuote();q.innerHTML=`<h1>${QUOTES[qi][0]}</h1><span>${QUOTES[qi][1]}</span>`;q.classList.remove('out')},900)};
 every(()=>{imgs[order[heroAt]].classList.remove('on');heroAt=(heroAt+1)%order.length;imgs[order[heroAt]].classList.add('on');S.lastHero=order[heroAt];save();say()},14000);
 freshHero=()=>{imgs[order[heroAt]].classList.remove('on');heroAt=(heroAt+1)%order.length;imgs[order[heroAt]].classList.add('on');S.lastHero=order[heroAt];save();say()};
 v.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{const y=v.scrollTop;day=b.dataset.day;picked=true;EX=DAYS[day];if(W&&W.day!==day)W=null;home();$('#view').scrollTop=y});$('#q').onclick=say;$('#me').onclick=()=>onboard(0);$('#plan').onclick=planSheet;$('#mydays').onclick=v.querySelector('.week').onclick=daysSheet;
 v.querySelectorAll('.list').forEach(b=>b.onclick=()=>start(+b.dataset.i));
 const sl=$('#sl'),k=sl.querySelector('b');let x0=null,dx=0;
 k.onpointerdown=e=>{x0=e.clientX;k.setPointerCapture(e.pointerId);k.style.transition='none'};
 k.onpointermove=e=>{if(x0==null)return;dx=Math.max(0,Math.min(sl.clientWidth-70,e.clientX-x0));k.style.transform=`translateX(${dx}px)`};
 k.onpointerup=()=>{x0=null;k.style.transition='transform .3s';if(dx>sl.clientWidth*.55){sfx('start');start(0)}else k.style.transform=''};
 k.onkeydown=e=>{if(e.key==='Enter')start(0)}}
function planSheet(){const P=plan();sheet(`<h2>Программа</h2><p class="mut" style="font-size:13px;margin:8px 0 14px;line-height:1.5">Первый месяц: всё тело 3 раза в неделю. Дальше круг из 13 недель по 4 тренировки, и так по кругу. Считаются тренировки, а не календарь: пропустил, программа подождёт.</p><div class="col" style="gap:8px;margin-bottom:14px">${PHASES.map((p,i)=>`<div class="stg ${i===P.p?'on':''}" style="--i:${i}"><span class="row sb"><b>${p.n}</b><span>${p.at}</span></span><span>${p.t}</span><span>${p.rir}</span></div>`).join('')}</div><div class="stg" style="margin-bottom:14px"><b>Как растёт вес</b><span>У каждого упражнения есть вилка, например 8–12. Добавляй по повтору. Сделал все подходы по 12 чисто: приложение само прибавит вес и вернёт тебя к 8.</span><span>Опускай вес 2–3 секунды и растягивай мышцу до конца. До отказа не доводи жимы, приседания и тяги.</span></div><p class="mut" style="font-size:12px;margin-bottom:12px">Тренировок всего: ${P.n}.</p><button class="btn solid" data-c>Понятно</button>`)}
function daysSheet(){const N=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];let pick=new Set(trainDays(S.days.length));const need=plan().split?4:3;
 sheet(`<h2>Мои дни тренировок</h2><p class="mut" style="font-size:13px;margin:8px 0 14px;line-height:1.5">Отметь, когда тебе удобно. Менять можно когда угодно. Порядок тренировок не собьётся: пришёл в другой день, делаешь следующую по очереди.</p><div class="wd">${N.map((n,i)=>`<button data-d="${(i+1)%7}" aria-pressed="false">${n}</button>`).join('')}</div><p class="mut" id="dh" style="font-size:13px;margin:12px 0;min-height:40px;line-height:1.5"></p><button class="btn solid" id="ok">Сохранить</button><button class="btn" id="auto">Пусть приложение решает само</button><button class="btn" data-c>Отмена</button>`,s=>{const draw=()=>{s.querySelectorAll('[data-d]').forEach(b=>b.setAttribute('aria-pressed',pick.has(+b.dataset.d)));const k=pick.size;s.querySelector('#dh').textContent=!k?'Отметь хотя бы один день.':k<need?`Выбрано ${k} из ${need}. Можно и так, но расти будешь медленнее.`:k>5?'Оставь хотя бы 2 дня отдыха: мышцы растут, когда отдыхают.':`Выбрано дней в неделю: ${k}. Хорошо.`;s.querySelector('#ok').disabled=!k};
  s.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=+b.dataset.d;pick.has(d)?pick.delete(d):pick.add(d);draw()});
  const done=v=>{S.sched=v;picked=false;save();s.remove();home()};s.querySelector('#ok').onclick=()=>done([...pick]);s.querySelector('#auto').onclick=()=>done([]);draw()})}
/* history */
const PAIR=['1459','0405','0314','0334','0294','0318'];
const dshort=d=>d?new Date(d+'T12:00').toLocaleDateString('ru',{day:'numeric',month:'short'}).replace('.',''):'';
function record(){if(!W)return;W.sets.forEach((ss,i)=>{const ok=ss.filter(q=>q.done);if(!ok.length)return;const e=DAYS[W.day][i],a=(S.log[e.gif]||[]).filter(q=>q.t!==W.t0);const kg=Math.max(...ok.map(q=>q.kg)),r=ok.map(q=>q.r);a.push({t:W.t0,d:new Date(W.t0).toLocaleDateString('sv'),kg,r,reps:Math.min(...r),sets:ok.length,hi:e.hi,plan:e.s,light:e.light});S.log[e.gif]=a.slice(-40)});save()}
const last=e=>[...(S.log[e.gif]||[])].reverse().find(q=>!W||q.t!==W.t0);
const lineOf=(q,e)=>`${e.kg?q.kg+' кг, ':''}${q.r&&new Set(q.r).size>1?q.r.join('/'):q.sets+' × '+q.reps}`;
function history(e){const a=(S.log[e.gif]||[]).slice().reverse(),mx=Math.max(1,...a.map(q=>e.kg?q.kg:q.sets*q.reps));
 sheet(`<h2>${e.n}</h2><div class="col" style="margin:16px 0;gap:8px">${a.length?a.slice(0,8).map(q=>`<div class="hl"><i style="width:${(e.kg?q.kg:q.sets*q.reps)/mx*100}%"></i><span>${dshort(q.d)}</span><b>${lineOf(q,e)}</b></div>`).join(''):'<p class="mut" style="font-size:14px">Здесь появится, сколько ты поднимал. Записывается само после первого подхода.</p>'}</div><button class="btn solid" data-c>Закрыть</button>`)}
function allHistory(){const ids=Object.keys(S.log);sheet(`<h2>История</h2><div class="col" style="margin:16px 0;gap:8px">${ids.length?ids.map(i=>`<button class="glass list sb" data-h="${i}" style="justify-content:space-between"><span>${LIB[i].n}</span><span class="mut" style="font-size:13px">${lineOf(S.log[i].at(-1),LIB[i])}</span></button>`).join(''):'<p class="mut">Пока пусто.</p>'}</div><button class="btn solid" data-c>Закрыть</button>`,s=>s.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>history(LIB[b.dataset.h])))}
/* keep workout alive */
let lock=null;
async function awake(on){try{if(on){if(!lock){lock=await navigator.wakeLock?.request('screen')||null;lock?.addEventListener('release',()=>lock=null)}}else{await lock?.release();lock=null}}catch(e){}}
function keepW(){try{W&&!W.over?localStorage.setItem('zal1w',JSON.stringify({...W,seen:Date.now()})):localStorage.removeItem('zal1w')}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){if($('#do'))keepW()}else if(W&&!W.over&&$('#do'))awake(true)});
/* workout */
let W=null;
function start(i){applyPlan();EX=DAYS[day];if(W&&!W.over&&W.day===day){W.i=i;return workout()}if(S.warm!==today()+day)return warmup(i);if(W&&!W.over)record();W={day,mode:'photo',i,t0:Date.now(),paused:0,pa:null,sets:[]};W.sets=EX.map(newSets);workout()}
const WU=(gif,n,how,sec,reps)=>({gif,n,how,sec,reps});
const CARDIO=WU('walk','Ходьба на дорожке в горку','Спокойный темп. Должно стать тепло, но говорить легко.',300);
const WARM={
 up:[WU('arms','Круги руками','Руки в стороны. Сначала маленькие круги, потом большие.',30),WU('chest','Раскрытие груди','Руки вперёд, затем широко в стороны. Плавно.',40),WU('push','Отжимания с опорой','Руки на скамье или тумбе, тело прямое.',0,12),WU('shoulders','Круги плечами','Вперёд и назад, медленно и широко.',30)],
 low:[WU('squat','Приседания без веса','Колени туда же, куда носки.',0,12),WU('bridge','Ягодичный мост','Толкай пятками, наверху задержись на секунду.',0,12),WU('lunge','Глубокий выпад с поворотом','Меняй стороны. Не спеши.',45)],
 all:[WU('squat','Приседания без веса','Колени туда же, куда носки.',0,12),WU('chest','Раскрытие груди','Руки вперёд, затем широко в стороны. Плавно.',40),WU('worm','Гусеница','Руками шагай в упор лёжа и обратно.',0,6),WU('push','Отжимания с опорой','Руки на скамье или тумбе, тело прямое.',0,10)]};
const warmKind=k=>k[0]==='U'?'up':k[0]==='L'?'low':'all';
function warmSteps(){const e=EX[0],kg=target(e).kg,st=e.st||1,part=p=>Math.max(st,toStep(kg*p,st));
 const lead=e.kg?[WU(e.gif,'Разогревочные подходы: '+e.n,`${PAIR.includes(e.gif)?'Каждая гантель: ':''}${part(.5)} кг на 10 раз, отдохни минуту, потом ${part(.75)} кг на 5 раз. Это ещё не рабочие подходы.`,0,0)]:[];
 return [CARDIO,...WARM[warmKind(day)],...lead]}
function warmup(i){picked=false;const L=warmSteps(),title={up:'верх тела',low:'ноги',all:'всё тело'}[warmKind(day)];let k=-1,timer=0;
 const s=sheet('<div id="wm"></div>'),box=s.querySelector('#wm');
 const go=()=>{clearInterval(timer);sfx('start');S.warm=today()+day;save();s.remove();start(i)};
 const intro=()=>{box.innerHTML=`<h2>Разминка: ${title}</h2><p class="mut" style="font-size:13px;margin:8px 0 14px">Около 8 минут. Покажу каждое движение по очереди.</p><div class="col" style="gap:8px;margin-bottom:14px">${L.map(x=>`<div class="wl"><img src="${(WPH[x.gif]||PH[x.gif])[0]}" alt=""><span><b>${x.n}</b><span class="mut">${x.sec?(x.sec>=60?x.sec/60+' мин':x.sec+' сек'):x.reps?x.reps+' раз':'2 лёгких подхода'}</span></span></div>`).join('')}</div><button class="btn fire" id="begin">Начать разминку</button><button class="btn" id="go">Уже разогрелся, к тренировке</button><button class="btn" id="back">Назад</button>`;
  box.querySelector('#begin').onclick=()=>step(0);box.querySelector('#go').onclick=go;box.querySelector('#back').onclick=()=>s.remove()};
 const step=n=>{clearInterval(timer);if(n<0)return intro();if(n>=L.length)return go();k=n;const x=L[k];let left=x.sec,end=0;
  box.innerHTML=`<div class="bars">${L.map((_,j)=>`<i class="${j<=k?'on':''}"></i>`).join('')}</div><div class="wg flip"><img src="${(WPH[x.gif]||PH[x.gif])[0]}" alt="${x.n}: начало"><img src="${(WPH[x.gif]||PH[x.gif])[1]}" alt="${x.n}: конец"></div><h2 style="margin-top:14px">${x.n}</h2><p class="mut" style="font-size:14px;line-height:1.5;margin:8px 0">${x.how}</p>
  <div class="wc" id="wc">${x.sec?dots(mmss(left),44,false):x.reps?dots(x.reps,52,false)+'<span>раз</span>':''}</div>
  ${x.sec?'<button class="btn glass" id="tm">Запустить таймер</button>':''}<button class="btn solid" id="nxw" style="margin-top:8px">${k===L.length-1?'К тренировке':'Готово, дальше'}</button><button class="btn" id="pvw">Назад</button>`;
  s.firstElementChild.scrollTop=0;box.querySelector('#nxw').onclick=()=>{sfx('tap');step(k+1)};box.querySelector('#pvw').onclick=()=>step(k-1);
  const tm=box.querySelector('#tm');if(tm)tm.onclick=()=>{if(end){left=Math.max(0,(end-Date.now())/1000);end=0;clearInterval(timer);tm.textContent='Продолжить';return}if(left<=0)left=x.sec;awake(true);end=Date.now()+left*1000;tm.textContent='Пауза';timer=setInterval(()=>{if(!tm.isConnected)return clearInterval(timer);const l=Math.max(0,(end-Date.now())/1000),c=Math.ceil(l);if(c>0&&c<=3&&c!==tm.tk){tm.tk=c;sfx('count')}box.querySelector('#wc').classList.toggle('hot',c>0&&c<=3);box.querySelector('#wc').innerHTML=dots(mmss(Math.ceil(l)),44,false);if(!l){clearInterval(timer);end=0;left=0;beep();navigator.vibrate?.([200,80,200]);tm.textContent='Ещё раз'}},250)}};
 intro()}
const elapsed=()=>((W.pa||Date.now())-W.t0-W.paused)/1000;
function workout(){keepW();awake(true);const keep=$('#do')?$('#view').scrollTop:0;const e=EX[W.i],sets=W.sets[W.i],cur=sets.findIndex(s=>!s.done);
 view(`<div class="row sb"><button class="glass round" id="x" aria-label="Выйти">${ic('x')}</button><div id="clk">${dots(mmss(elapsed()),30)}</div><button class="glass round" id="pa" aria-label="Пауза">${ic(W.pa?'play':'pause')}</button></div>
 <div class="bars">${EX.map((_,i)=>`<i class="${i<=W.i?'on':''}"></i>`).join('')}</div>
 <div class="stage"><div class="seg"><button class="${W.mode==='photo'?'on':''}" data-m="photo">Фото</button><button class="${W.mode==='move'?'on':''}" data-m="move">Мышцы</button></div>
 ${W.mode==='photo'?photos(e):`<img class="gif" src="${GIF[e.gif]}" alt="${e.n}"><small>© Gym visual</small>`}</div>
 <div class="row sb" style="margin-top:14px;align-items:flex-start"><h2>${e.n}</h2><button class="glass round sm ${S.notes[e.gif]?.text||S.notes[e.gif]?.img?'has':''}" id="note" aria-label="Заметка о тренажёре">${ic('gear')}</button></div><p style="color:#FFA27E;font-size:14px;margin:6px 0 10px">${e.tip}</p>
 <button class="swap" id="sw" ${S.swap[W.day+W.i]||(SWAP[BASE[W.day][W.i].gif]&&!EX.some(q=>q.gif===SWAP[BASE[W.day][W.i].gif]))?'':'hidden'}>${S.swap[W.day+W.i]?'Вернуть прежнее упражнение':'Тренажёр занят или его нет? Заменить'}</button>
 <p class="goal"><b>${e.s} × ${range(e)}</b>${plan(planCount()).ph.rir}</p>
 <button class="prev" id="hs">${last(e)?`Прошлый раз, ${dshort(last(e).d)}: <b>${lineOf(last(e),e)}</b>${target(e).why==='up'?`<br><b class="up">Заполнил вилку. Сегодня ${target(e).kg} кг</b>`:e.kg?'<br>Сегодня постарайся на повтор больше':''}`:e.kg?'Первый раз: подбери вес. Начни легко и после подхода отметь «Легко», «Норм» или «Тяжело».':'Первый раз: делай медленно и чисто.'}</button>
 <div class="col" style="gap:8px">${sets.map((s,j)=>`<div class="set ${j===cur?'cur':''}"><span>${j+1}</span><button data-w="${j}" aria-label="Изменить вес">${e.kg?(PAIR.includes(e.gif)?'2 × ':'')+s.kg+' кг':'свой вес'}</button><button data-r="${j}" aria-label="Изменить повторы">${s.r} раз</button><button class="${s.done?'ok':''}" data-d="${j}" aria-label="Подход ${j+1} сделан">${ic('check')}</button></div>`).join('')}</div>
 <div class="glass ctrl"><button id="pv" aria-label="Предыдущее упражнение">${ic('prev')}</button><button class="do ${cur<0?'fire':''}" id="do"><i></i><span>${cur<0?(W.i<EX.length-1?'Дальше':'Финиш'):'Сделал'}</span></button><button id="nx" aria-label="Следующее упражнение">${ic('next')}</button></div>
 `,{nav:false,calm:!!$('#do')});
 $('#view').classList.add('wo');$('#view').scrollTop=keep;every(()=>{$('#clk').innerHTML=dots(mmss(elapsed()),30)},500);
 $('#x').onclick=()=>{record();keepW();awake(false);home()};$('#hs').onclick=()=>history(e);$('#sw').onclick=()=>{record();const k=W.day+W.i,b=BASE[W.day][W.i];if(S.swap[k])delete S.swap[k];else S.swap[k]=SWAP[b.gif];save();applyPlan();EX=DAYS[W.day];const n=EX[W.i];W.sets[W.i]=newSets(n);workout()};$('#pa').onclick=()=>{if(W.pa){W.paused+=Date.now()-W.pa;W.pa=null}else W.pa=Date.now();workout()};
 document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{W.mode=b.dataset.m;workout()});
 // iPhone: вибрацию даёт только настоящий тап по системному переключателю, поэтому кладём невидимый поверх кнопки
 document.querySelectorAll('#do,[data-d]').forEach(b=>{const h=document.createElement('input');h.type='checkbox';h.setAttribute('switch','');h.className='hap';h.tabIndex=-1;h.setAttribute('aria-hidden','true');b.appendChild(h)});
 const done=j=>{sets[j].done=!sets[j].done;if(sets[j].done&&e.kg&&!e.light)S.weights[e.gif]=sets[j].kg;record();const was=sets[j].done;if(was){sfx('set');buzz(20)}workout();if(was&&!(W.i===EX.length-1&&sets.every(s=>s.done)))rest()};
 document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>done(+b.dataset.d));
 document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>e.kg&&dial(+b.dataset.w));document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>repDial(+b.dataset.r));
 const go=d=>{const n=W.i+d;if(n<0)return;if(n>=EX.length)return finish();W.i=n;workout()};
 $('#pv').onclick=()=>go(-1);$('#nx').onclick=()=>go(1);let busy=false;$('#do').onclick=ev=>{if(cur<0)return go(1);if(busy)return;busy=true;const btn=ev.currentTarget;btn.classList.add('filling');navigator.vibrate?.(10);setTimeout(()=>{if(btn.isConnected)done(cur)},650)};
 $('#note').onclick=()=>{const q=S.notes[e.gif]||{};let img=q.img;sheet(`<h2>Заметка для себя</h2><p class="mut" style="font-size:13px;margin-top:8px">Чтобы в следующий раз не вспоминать, как настраивал. Никто это не проверяет.</p>${img?`<img src="${img}" alt="Мой тренажёр" style="width:100%;border-radius:22px;margin-top:10px">`:''}<label class="mut" for="nt" style="display:block;font-size:13px;margin:12px 0 6px">Настройка</label><input id="nt" class="field" placeholder="сиденье 4, спинка 2" maxlength="80"><button class="glass btn" id="np" style="margin-top:10px">${img?'Заменить фото':'Добавить фото тренажёра'}</button><button class="btn solid" id="ns" style="margin-top:10px">Сохранить</button><button class="btn" data-c>Отмена</button>`,s=>{const t=s.querySelector('#nt');t.value=q.text||'';s.querySelector('#np').onclick=()=>pick(u=>{img=u;s.querySelector('#np').textContent='Фото выбрано'});s.querySelector('#ns').onclick=()=>{S.notes[e.gif]={text:t.value.trim(),img};if(!save()){delete S.notes[e.gif].img;save()}workout()}})};
}
function sheet(html,init){const s=document.createElement('div');s.className='sheet';s.innerHTML=`<div class="glass">${html}</div>`;app.appendChild(s);if(Date.now()-lastSfx>80)sfx('open');s.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>s.remove());init&&init(s);return s}
function repDial(j){const sets=W.sets[W.i];let v=sets[j].r;sheet(`<div style="text-align:center"><h2>Сколько раз сделал?</h2><div id="dv" style="color:var(--lime);margin:16px 0">${dots(v,64,false)}</div><div class="hr" id="r"></div><button class="btn solid" id="ok" style="margin-top:14px">Готово</button></div>`,s=>{ruler(s.querySelector('#r'),{min:1,max:30,step:1,val:v,color:'#EBCB9F',onChange:x=>{v=x;s.querySelector('#dv').innerHTML=dots(x,64,false)}});s.querySelector('#ok').onclick=()=>{sets[j].r=v;record();workout()}})}
function dial(j){const e=EX[W.i],sets=W.sets[W.i];let v=sets[j].kg;
 sheet(`<h2>Вес на подход ${j+1}</h2><div class="row"><div class="vr" id="r" style="flex:1.2" aria-label="Шкала веса"></div><div style="flex:1;color:var(--lime)"><div id="dv">${dots(v,58,false)}</div><div class="mut">кг</div></div></div><p class="mut" style="font-size:13px;margin-bottom:14px">Начинай легко: в конце должны оставаться 2–3 повтора в запасе.</p><button class="btn solid" id="ok">Готово</button>`,s=>{
  ruler(s.querySelector('#r'),{min:0,max:200,step:e.st===2.5||e.st===5?2.5:1,val:v,vert:true,color:'#EBCB9F',onChange:x=>{v=x;s.querySelector('#dv').innerHTML=dots(x,58,false)}});
  s.querySelector('#ok').onclick=()=>{sets.forEach((q,i)=>{if(i>=j&&!q.done)q.kg=v});sets[j].kg=v;S.weights[e.gif]=v;save();workout()}})}
function rest(until){const e=EX[W.i],sets=W.sets[W.i],total=W.i<2?150:90;let end=until||Date.now()+total*1000,rang=false,tk=0;W.rest=end;keepW();
 sheet(`<div style="text-align:center"><h2>Отдых</h2><canvas id="ring" width="520" height="520" style="width:260px;height:260px;margin:8px auto;display:block"></canvas>
 <p class="mut" style="font-size:14px;margin-bottom:10px">Как прошёл подход?</p><div class="row">${['Легко','Норм','Тяжело'].map((t,i)=>`<button class="glass btn" data-f="${i}" style="height:50px">${t}</button>`).join('')}</div>
 <p id="adv" style="min-height:40px;margin:10px 0;color:var(--lime);font-size:14px"></p><div class="row"><button class="glass btn" id="plus">+15 с</button><button class="btn solid" data-c>Дальше</button></div></div>`,s=>{
  const c=s.querySelector('#ring'),g=c.getContext('2d');
  const draw=()=>{if(!s.isConnected)return;const left=Math.max(0,(end-Date.now())/1000);g.clearRect(0,0,520,520);const on=Math.round(Math.min(1,left/total)*60);
   for(let i=0;i<60;i++){const a=i/60*6.2832-1.5708;const hot=left>0&&left<=3;g.fillStyle=i<on||(hot&&i%2===0)?(hot?'#FF2D2D':'#E06A35'):'rgba(255,255,255,.13)';g.shadowColor=hot?'#FF2D2D':'#E06A35';g.shadowBlur=i<on?18:0;g.beginPath();g.arc(260+Math.cos(a)*235,260+Math.sin(a)*235,i<on?9:6,0,7);g.fill()}
   g.shadowBlur=0;const t=mmss(Math.ceil(left));let x=0;const cells=[];for(const ch of t){const gl=F[ch].split(',');gl.forEach((r,y)=>[...r].forEach((b,i)=>b==='1'&&cells.push([x+i,y])));x+=gl[0].length+1}const u=330/(x-1);g.fillStyle=left<=3?'#FF3B3B':'#F6F3EF';s.firstElementChild.classList.toggle('hot',left>0&&left<=3);cells.forEach(([i,y])=>{g.beginPath();g.arc(95+(i+.5)*u,260-3.5*u+(y+.5)*u,u*.43,0,7);g.fill()});
   const sec=Math.ceil(left);if(sec>0&&sec<=3&&sec!==tk){tk=sec;sfx('count');buzz(30)}
   if(left===0&&!rang){rang=true;beep();navigator.vibrate?.([200,80,200])}};
  draw();every(draw,200);s.querySelector('#plus').onclick=()=>{end=Math.max(end,Date.now())+15000;W.rest=end;rang=false;keepW()};s.querySelector('[data-c]').addEventListener('click',()=>{W.rest=0;keepW()});
  s.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const f=+b.dataset.f;s.querySelectorAll('[data-f]').forEach(x=>x.style.background=x===b?'rgba(235,203,159,.28)':'');
   const adv=s.querySelector('#adv');if(!e.kg){adv.textContent=f===2?'Сделай чуть медленнее и меньше раз.':'Хорошо. Держи поясницу на полу.';return}
   const base=[...sets].reverse().find(q=>q.done)?.kg??e.kg,n=Math.max(0,base+(f===0?e.st:f===2?-e.st:0));sets.forEach(q=>{if(!q.done)q.kg=n});S.weights[e.gif]=n;save();adv.textContent=f===1?`Отлично. Оставляем ${n} кг.`:`Следующий вес: ${n} кг.`;
   const btns=document.querySelectorAll('[data-w]');sets.forEach((q,i)=>{if(btns[i])btns[i].textContent=(PAIR.includes(e.gif)?'2 × ':'')+q.kg+' кг'})})})}
/* finish */
function curve(h){const mx=Math.max(...h.map(q=>q.v)),mn=Math.min(...h.map(q=>q.v)),p=h.map((q,i)=>[h.length<2?150:26+i*248/(h.length-1),mx===mn?44:68-(q.v-mn)/(mx-mn)*48]);
 let d=`M${p[0]}`;for(let i=1;i<p.length;i++){const m=(p[i-1][0]+p[i][0])/2;d+=` C${m},${p[i-1][1]} ${m},${p[i][1]} ${p[i]}`}
 return `<svg viewBox="0 0 300 84" width="100%" aria-hidden="true" style="overflow:visible"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9A08A" stop-opacity=".34"/><stop offset="1" stop-color="#E9A08A" stop-opacity="0"/></linearGradient></defs>${p.map(q=>`<path d="M${q[0]},${q[1]}V84" stroke="rgba(255,255,255,.1)"/>`).join('')}${p.length>1?`<path class="area" d="${d} L${p.at(-1)[0]},84 L${p[0][0]},84 Z" fill="url(#ag)"/><path class="draw" pathLength="1" d="${d}" fill="none" stroke="#E9A08A" stroke-width="2" stroke-linecap="round"/>`:''}${p.map((q,i)=>`<g class="pt" style="animation-delay:${.5+i*.35}s"><circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#fff" opacity=".18"/><circle cx="${q[0]}" cy="${q[1]}" r="4.2" fill="#fff"/></g>`).join('')}</svg>
 <div class="xl">${h.map((q,i)=>`<span style="left:${p[i][0]/3}%"><b>${q.v.toLocaleString('ru')}</b>${dshort(q.d)}</span>`).join('')}</div>`}
function finish(){const recs=[];W.sets.forEach((ss,i)=>{const e=EX[i],ok=ss.filter(q=>q.done);if(!ok.length||!e.kg)return;const prev=(S.log[e.gif]||[]).filter(q=>q.t!==W.t0);const kg=Math.max(...ok.map(q=>q.kg));if(prev.length&&kg>Math.max(...prev.map(q=>q.kg)))recs.push([e.n,kg])});record();if(!W.over&&W.sets.some(a=>a.some(q=>q.done))){sfx(recs.length?'record':'finish');buzz([100,60,100,60,200])}W.over=true;keepW();awake(false);let vol=0,n=0,top=0,reps=0;W.sets.forEach((ss,i)=>ss.forEach(s=>{if(s.done){n++;reps+=s.r;vol+=s.kg*s.r*(PAIR.includes(EX[i].gif)?2:1);top=Math.max(top,s.kg)}}));const min=Math.max(1,Math.round(elapsed()/60));
 vol=Math.round(vol);if(n){if(!S.days.includes(today()))S.days.push(today());if(vol){S.history=S.history.filter(q=>q.t!==W.t0);S.history.push({v:vol,d:today(),t:W.t0})}save()}
 const h=S.history.map(q=>typeof q==='number'?{v:q,d:''}:q).slice(-3),main=vol||reps;
 const card=(val,label,cls,k)=>`<div class="soft ${cls} rise" style="--k:${k}"><div class="num">${dots(val,34,false)}</div><span>${label}</span></div>`;
 view(`<div class="row sb rise" style="--k:0"><span class="pill">мой зал</span><button class="pill x" id="cl" aria-label="Закрыть">${ic('x')}</button></div>
 <div class="rise" style="--k:1"><h1 class="thin">${n?'Тренировка сделана':'Подходов пока нет'}</h1><p class="sub">${new Date().toLocaleDateString('ru',{weekday:'long',day:'numeric',month:'long'})}</p></div>
 ${recs.length?`<div class="record"><i></i><b>Новый рекорд</b>${recs.map(r=>`<span>${r[0]}: ${r[1]} кг</span>`).join('')}</div>`:''}
 <div class="vol rise" style="--k:2"><div class="row sb"><span class="lbl">${vol||!n?'Поднято за все подходы':'Повторы за тренировку'}</span><button class="arr" id="ar" aria-label="История">${ic('arrow')}</button></div>
 <div class="big"><span id="cnt">${dots(main,50,false)}</span><small>${vol||!n?'кг':'раз'}</small></div>${vol?'<p class="how">Вес × повторы, все подходы вместе. Две гантели считаются обе.</p>':''}
 ${vol&&h.length>1?curve(h):'<p class="lbl" style="margin-top:18px">Линия роста появится после подходов с весом.</p>'}</div>
 <div class="grid2" style="margin-top:12px">${card(n,'подходы','pink',3)}${card(reps,'повторы','blue',4)}${top?card(top,'кг, лучший вес','sand',5):card(min,'минуты','sand',5)}<button class="soft white rise" style="--k:6" id="vh"><b>История</b><i>${ic('arrow')}</i></button></div>
 <button class="done rise" style="--k:7" id="ok">Готово</button>`,{nav:false,light:true});
 $('#view').classList.add('fin');$('#ok').onclick=$('#cl').onclick=home;$('#vh').onclick=$('#ar').onclick=allHistory;
 const t0=performance.now();if(main&&!matchMedia('(prefers-reduced-motion:reduce)').matches)raf(t=>{const k=Math.min(1,Math.max(0,(t-t0-150)/700));if(k<1||!finish.done){$('#cnt').innerHTML=dots(Math.round(main*(1-Math.pow(1-k,3))),50,false)}finish.done=k===1});finish.done=false}
/* progress */
// календарь текущего месяца: жёлтый квадрат это день, когда был в зале
function monthCard(){const now=new Date(),y=now.getFullYear(),m=now.getMonth(),n=new Date(y,m+1,0).getDate(),skip=(new Date(y,m,1).getDay()+6)%7;let cells='<i class="e"></i>'.repeat(skip),count=0;
 for(let d=1;d<=n;d++){const k=new Date(y,m,d).toLocaleDateString('sv'),on=S.days.includes(k);if(on)count++;cells+=`<i class="${on?'on':''} ${k===today()?'today':''}"${on?` aria-label="${d}, был в зале"`:''}>${d}</i>`}
 const name=now.toLocaleDateString('ru',{month:'long'});
 return `<div class="glass card mon"><div class="row sb"><b>${name[0].toUpperCase()+name.slice(1)}</b><span class="mut">в этом месяце: ${count} · всего: ${S.days.length}</span></div><div class="cal">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d=>`<em>${d}</em>`).join('')}${cells}</div></div>`}
let pg=null;
const BODY={'Грудь':['Грудь','Верх груди'],'Спина':['Спина'],'Ноги':['Ноги и ягодицы','Задняя часть бедра','Передняя часть бедра','Икры'],'Плечи':['Плечи','Задние плечи'],'Руки':['Бицепс','Трицепс']};
const groupIds=g=>Object.keys(S.log).filter(i=>LIB[i]?.kg&&BODY[g].includes(LIB[i].m)&&S.log[i].some(q=>!q.light&&q.kg));
// сила группы: в среднем насколько выросли рабочие веса; лёгкие недели не считаются
function groupLine(ids){const days={};ids.forEach(i=>S.log[i].forEach(q=>{if(q.light||!q.kg)return;const d=days[q.d]=days[q.d]||{};d[i]=Math.max(d[i]||0,q.kg)}));
 const last={};let v=1;return Object.keys(days).sort().map(d=>{const r=[];for(const i in days[d]){if(last[i])r.push(days[d][i]/last[i]);last[i]=days[d][i]}if(r.length)v*=r.reduce((a,b)=>a+b,0)/r.length;return {d,v:Math.round((v-1)*100),kg:{...last}}})}
function power(){const box=$('#power');if(!box)return;const have=Object.keys(BODY).filter(g=>groupIds(g).length);
 if(!have.length){box.innerHTML=`<div class="vol power"><span class="lbl">Рост силы</span><p class="empty">После первой тренировки здесь появится рост по частям тела: грудь, спина, ноги, плечи, руки.</p></div>`;return}
 if(!have.includes(pg))pg=have[0];const ids=groupIds(pg),all=groupLine(ids),h=all.slice(-6),L=h.at(-1);
 const first=i=>S.log[i].filter(q=>!q.light&&q.kg).sort((a,b)=>a.d<b.d?-1:1)[0].kg;
 box.innerHTML=`<div class="vol power"><span class="lbl">Рост силы</span><div class="chips">${have.map(g=>`<button class="${g===pg?'on':''}" data-x="${g}">${g}</button>`).join('')}</div>
 <div class="big"><span>${dots((L.v>0?'+':'')+L.v,50,false)}</span><small>%</small></div><p class="how">${all.length<2?'Первая точка есть. Линия появится после следующей тренировки.':`Насколько в среднем выросли твои веса с ${dshort(all[0].d)}`}</p>${curve(h)}
 <div class="gx">${ids.map(i=>`<div><img src="${TH[i]}" alt=""><span>${LIB[i].n}</span><b>${first(i)===L.kg[i]?L.kg[i]:first(i)+' → '+L.kg[i]} кг</b></div>`).join('')}</div></div>`;
 box.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{const x=box.querySelector('.chips').scrollLeft;pg=b.dataset.x;sfx('tap');power();box.querySelector('.chips').scrollLeft=x})}
function advice(){const a=S.weigh;if(a.length<2)return 'Записывай вес раз в неделю, утром. Через две недели подскажу, хватает ли еды.';const last=a[a.length-1],old=[...a].reverse().find(q=>(new Date(last.d)-new Date(q.d))/864e5>=13);if(!old)return 'Данных пока мало. Продолжай записывать, вывод будет через две недели.';const per=(last.w-old.w)/((new Date(last.d)-new Date(old.d))/6048e5);return per<.15?'Вес растёт слишком медленно. Добавь ещё один приём пищи, примерно 300 ккал.':per>.35?'Вес растёт быстро, часть уйдёт в жир. Убери около 200 ккал.':'Вес растёт ровно. Ничего не меняй.'}
function progress(){tab=1;const now=new Date(),dow=(now.getDay()+6)%7;
 const R=rank();
 const mon=new Date(now);mon.setDate(now.getDate()-dow);const wk=S.days.filter(d=>d>=mon.toLocaleDateString('sv')).length,goal=trainDays(planCount()).length;
 view(`<h1>Прогресс</h1><div class="glass rank"><b>${R.r}</b><span class="col" style="gap:6px;flex:1"><span>Ранг ${R.r}</span><span class="track"><i style="width:${Math.max(3,R.pct*100)}%"></i></span><span class="mut">${R.next?`До ранга ${R.next}: тренировок ${R.left}`:'Высший ранг'}</span></span></div>${monthCard()}
 <div class="grid2 duo"><button class="glass tile" id="wt" style="background:radial-gradient(120% 90% at 50% 110%,rgba(255,91,36,.5),rgba(255,255,255,.04))">Вес тела, кг<div>${dots(S.w.toFixed(1),28)}</div></button>
 <button class="glass tile body" id="mybody" style="background:radial-gradient(120% 90% at 0 110%,rgba(235,203,159,.34),rgba(255,255,255,.04))">Моё тело<div class="mut">фото до и после</div><i>${ic('image')}</i></button></div>
 <div id="power"></div>
 <div class="mini">
 <button class="m sand" id="adv"><i>${ic('food')}</i><b>Совет по весу</b><span>раз в неделю</span></button>
 <button class="m blue" id="hist"><i>${ic('chart')}</i><b>История</b><span>упражнений</span></button>
 <button class="m pink" id="sleep"><i>${ic('moon')}</i><b>${S.sleep.d===today()?'Сон '+S.sleep.h+' ч':'Сон'}</b><span>${S.sleep.d===today()?(S.sleep.h<7?'вес не повышай':'восстановился'):'посмотри на часах'}</span></button>
 <button class="m green" id="pl2"><i>${ic('check')}</i><b>Программа</b><span>этапы и правила</span></button></div><div class="links"><button class="swap" id="snd">Звуки</button><button class="swap" id="bk">Мои данные и копия</button></div><button class="swap danger" id="clr">Стереть весь прогресс</button>`);power();$('#clr').onclick=wipeSheet;
 $('#bk').onclick=()=>sheet(`<h2>Мои данные</h2><p class="mut" style="font-size:14px;margin:10px 0 14px">Записи хранятся в этом браузере на этом телефоне. Приложение никуда их не отправляет. Сделай копию, чтобы не потерять. Фото в копию не входят.</p><button class="btn solid" id="cp">Скопировать копию</button><textarea id="tx" class="field" style="height:90px;padding:12px;margin-top:10px" placeholder="Вставь сюда копию, чтобы восстановить" aria-label="Копия данных"></textarea><button class="glass btn" id="rs" style="margin-top:10px">Восстановить</button><button class="btn" id="wipe">Стереть весь прогресс</button><button class="btn" data-c>Закрыть</button>`,s=>{s.querySelector('#wipe').onclick=()=>{s.remove();wipeSheet()};const q=s.querySelector('#cp'),t=s.querySelector('#tx');q.onclick=()=>{const data=JSON.stringify({...S,mine:[],notes:Object.fromEntries(Object.entries(S.notes).map(([k,v])=>[k,{text:v.text}]))});(navigator.clipboard?navigator.clipboard.writeText(data):Promise.reject()).then(()=>q.textContent='Скопировано',()=>{t.value=data;t.select();q.textContent='Выдели текст ниже и скопируй'})};s.querySelector('#rs').onclick=()=>{try{const d=JSON.parse(t.value);if(!Array.isArray(d.days)||typeof d.weights!=='object')throw 0;Object.assign(S,d,{mine:S.mine});save();s.remove();progress()}catch(e){s.querySelector('#rs').textContent='Это не копия приложения'}}});
 $('#pl2').onclick=planSheet;$('#snd').onclick=soundSheet;$('#mybody').onclick=bodyScreen;bodyThumb();$('#adv').onclick=()=>sheet(`<h2>Совет по весу</h2><p style="margin:14px 0 18px;line-height:1.5">${advice()}</p><button class="btn solid" data-c>Понятно</button>`);$('#hist').onclick=allHistory;$('#sleep').onclick=()=>{let v=S.sleep.h||8;sheet(`<div style="text-align:center"><h2>Сон этой ночью, часы</h2><div id="dv" style="color:var(--lime);margin:16px 0">${dots(v.toFixed(1),64,false)}</div><div class="hr" id="r"></div><button class="btn solid" id="ok" style="margin-top:14px">Сохранить</button></div>`,s=>{ruler(s.querySelector('#r'),{min:2,max:12,step:.5,val:v,color:'#EBCB9F',onChange:x=>{v=x;s.querySelector('#dv').innerHTML=dots(x.toFixed(1),64,false)}});s.querySelector('#ok').onclick=()=>{S.sleep={d:today(),h:v};save();progress()}})};$('#wt').onclick=()=>{let v=S.w;sheet(`<div style="text-align:center"><h2>Вес сегодня</h2><div id="dv" style="color:var(--lime);margin:16px 0">${dots(v.toFixed(1),64,false)}</div><div class="hr" id="r"></div><button class="btn solid" id="ok" style="margin-top:14px">Сохранить</button></div>`,s=>{ruler(s.querySelector('#r'),{min:40,max:120,step:.1,val:v,color:'#EBCB9F',onChange:x=>{v=x;s.querySelector('#dv').innerHTML=dots(x.toFixed(1),64,false)}});s.querySelector('#ok').onclick=()=>{S.w=+v.toFixed(1);S.weigh=[...S.weigh.filter(q=>q.d!==today()),{d:today(),w:S.w}].slice(-60);save();progress()}})}}
function wipeSheet(){sheet(`<h2>Стереть весь прогресс?</h2><p class="mut" style="font-size:14px;margin:10px 0 16px;line-height:1.5">Удалятся тренировки, веса, рекорды, история веса тела, сон и белок. Фото тела, рост и настройки останутся. Вернуть будет нельзя.</p><button class="btn solid" id="yes">Да, стереть</button><button class="btn" data-c>Отмена</button>`,s=>{s.querySelector('#yes').onclick=()=>{Object.assign(S,{days:[],history:[],log:{},weights:{},warm:'',weigh:[],sleep:{},protein:0,swap:{}});W=null;picked=false;save();keepW();applyPlan();s.remove();progress()}})}
/* звуки */
function soundSheet(){const L=[['tap','Кнопка'],['wheel','Прокрутка веса и роста'],['set','Подход сделан'],['count','Три, два, один'],['end','Время вышло'],['start','Старт'],['finish','Тренировка сделана'],['record','Новый рекорд']];
 sheet(`<h2>Звуки</h2><p class="mut" style="font-size:13px;margin:8px 0 12px">Нажми, чтобы послушать.</p><div class="col" style="gap:6px">${L.map(x=>`<button class="glass list" data-s="${x[0]}">${x[1]}</button>`).join('')}</div><button class="btn solid" id="mt" style="margin-top:12px">${S.mute?'Включить звуки':'Выключить звуки'}</button><button class="btn" data-c>Закрыть</button>`,s=>{
  s.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{lastSfx=Date.now();const m=S.mute;S.mute=false;sfx(b.dataset.s);S.mute=m});
  s.querySelector('#mt').onclick=ev=>{S.mute=!S.mute;save();ev.target.textContent=S.mute?'Включить звуки':'Выключить звуки';sfx('set')}})}
/* моё тело: фото прогресса хранятся только на этом устройстве */
const bdb=()=>new Promise((ok,no)=>{const q=indexedDB.open('zal-body',1);q.onupgradeneeded=()=>q.result.createObjectStore('p',{keyPath:'id'});q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
async function body(mode,f){const d=await bdb();return new Promise((ok,no)=>{const tx=d.transaction('p',mode),r=f(tx.objectStore('p'));tx.oncomplete=()=>ok(r&&r.result);tx.onerror=tx.onabort=()=>no(tx.error)})}
const shots=async()=>(await body('readonly',o=>o.getAll())).sort((a,b)=>a.id-b.id);
async function bodyThumb(){try{const L=await shots(),i=$('#mybody i');if(L.length&&i)i.innerHTML=`<img src="${L.at(-1).u}" alt="">`}catch(e){}}
function shrink(file){return new Promise((ok,no)=>{const im=new Image(),url=URL.createObjectURL(file);im.onload=()=>{const k=Math.min(1,1200/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);ok(c.toDataURL('image/jpeg',.85))};im.onerror=no;im.src=url})}
async function bodyScreen(){tab=1;let L=[],ok=true;try{L=await shots()}catch(e){ok=false}
 const cell=(p,cap)=>`<figure><img src="${p.u}" alt="Фото ${dshort(p.d)}"><figcaption>${cap||''}${dshort(p.d)}, ${p.w} кг</figcaption></figure>`;
 view(`<div class="row sb"><h1>Моё тело</h1><button class="glass round sm" id="bx" aria-label="Назад">${ic('x')}</button></div>
 <p class="mut" style="font-size:14px;margin:8px 0 14px">Снимайся раз в 2–4 недели: то же место, тот же свет, утром. Фото остаются только на этом телефоне.</p>
 ${L.length>1?`<div class="cmp">${cell(L[0],'Было: ')}${cell(L.at(-1),'Стало: ')}</div>`:''}
 <label class="btn fire">Сфотографироваться<input type="file" id="cam" accept="image/*" capture="user" hidden></label><label class="btn glass" style="margin-top:8px">Выбрать из галереи<input type="file" id="lib" accept="image/*" hidden></label>
 <p class="mut" id="berr" style="font-size:13px;text-align:center;margin-top:8px">${ok?'':'Здесь фото не сохраняются: браузер не даёт хранилище.'}</p>
 <div class="shots">${[...L].reverse().map(p=>`<div>${cell(p)}<button class="swap" data-rm="${p.id}">Удалить</button></div>`).join('')}</div>`);
 $('#bx').onclick=progress;
 const add=async ev=>{const f=ev.target.files[0];if(!f)return;try{const u=await shrink(f);await body('readwrite',o=>o.put({id:Date.now(),d:today(),w:S.w,u}));sfx('shot');bodyScreen()}catch(e){$('#berr').textContent='Не получилось сохранить это фото.'}};
 $('#cam').onchange=$('#lib').onchange=add;
 document.querySelectorAll('[data-rm]').forEach(b=>b.onclick=async()=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Нажми ещё раз, чтобы удалить';return}await body('readwrite',o=>o.delete(+b.dataset.rm));sfx('drop');bodyScreen()})}
/* music */
const au=new Audio();au.preload='auto';au.setAttribute('playsinline','');au.setAttribute('webkit-playsinline','');let tracks=[],ti=0,an,data;
const MIME={mp3:'audio/mpeg',m4a:'audio/mp4',m4b:'audio/mp4',alac:'audio/mp4',aac:'audio/aac',wav:'audio/wav',aif:'audio/aiff',aiff:'audio/aiff',caf:'audio/x-caf',flac:'audio/flac',mp4:'video/mp4',m4v:'video/mp4',mov:'video/quicktime','3gp':'video/3gpp','3ga':'audio/3gpp',amr:'audio/amr',webm:'audio/webm',weba:'audio/webm',ogg:'audio/ogg',oga:'audio/ogg',opus:'audio/ogg',mkv:'video/x-matroska',mka:'audio/x-matroska',wma:'audio/x-ms-wma'};
const typed=(b,ext)=>b.type&&b.type!=='application/octet-stream'?b:new Blob([b],{type:MIME[ext]||'audio/mpeg'});
const mSess=()=>{try{const ms=navigator.mediaSession;if(!ms)return;const t=tracks[ti];ms.metadata=new MediaMetadata({title:t?t.name:'',artist:'Мой зал'});ms.playbackState=au.paused?'paused':'playing';
 if(!mSess.on){mSess.on=1;ms.setActionHandler('play',()=>au.play().catch(()=>{}));ms.setActionHandler('pause',()=>au.pause());ms.setActionHandler('nexttrack',()=>play(ti+1));ms.setActionHandler('previoustrack',()=>play(ti-1))}}catch(e){}};
const reMusic=()=>{if(tab===2&&$('#viz'))music()};
function play(i){if(!tracks.length)return;ti=(i+tracks.length)%tracks.length;au.src=tracks[ti].url;au.load();
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
 au.play().then(()=>{mErr='';mSess()}).catch(()=>{});mSess();reMusic()}
au.onended=()=>play(ti+1);au.onplay=au.onpause=()=>{mSess();reMusic()};
au.onerror=()=>{if(!au.getAttribute('src'))return;const t=tracks[ti];mErr=(t?'«'+t.name+'» ':'Трек ')+'не играет на этом телефоне. Сохрани его как mp3 или m4a и добавь заново.';reMusic()};
const idb=()=>new Promise((ok,no)=>{const q=indexedDB.open('zal-music',1);q.onupgradeneeded=()=>q.result.createObjectStore('t',{keyPath:'id'});q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
async function db(mode,f){const d=await idb();return new Promise((ok,no)=>{const tx=d.transaction('t',mode),r=f(tx.objectStore('t'));tx.oncomplete=()=>ok(r&&r.result);tx.onerror=tx.onabort=()=>no(tx.error)})}
let saved=true;
db('readonly',o=>o.getAll()).then(a=>{tracks.unshift(...(a||[]).map(q=>({id:q.id,name:q.name,url:URL.createObjectURL(typed(q.blob,q.ext||''))})));if(tab===2&&$('#viz'))music()}).catch(()=>saved=false);
const AUDIO_EXT='mp3,m4a,m4b,aac,wav,aif,aiff,caf,flac,alac,ogg,oga,opus,wma,amr,3gp,3ga,webm,weba,mka,mp4,mov,m4v,mkv'.split(',');
const ACCEPT='audio/*,video/*,'+AUDIO_EXT.map(e=>'.'+e).join(',');
let mErr='';
const probe=f=>new Promise(ok=>{const a=document.createElement('audio'),u=URL.createObjectURL(f);let done=0;const fin=v=>{if(done)return;done=1;a.removeAttribute('src');try{a.load()}catch(e){}URL.revokeObjectURL(u);ok(v)};a.preload='metadata';a.onloadedmetadata=a.oncanplay=()=>fin(true);a.onerror=()=>fin(false);setTimeout(()=>fin(null),8000);a.src=u});
async function addTracks(files){const bad=[];let added=0;mErr='';
 for(const f of files){const ext=(f.name.match(/\.([^.]+)$/)||[])[1]?.toLowerCase()||'',media=/^(audio|video)\//.test(f.type)||AUDIO_EXT.includes(ext);
  if(!media){bad.push(f.name+' — это не аудио');continue}
  let b;try{b=new Blob([await f.arrayBuffer()],{type:/^(audio|video)\//.test(f.type)?f.type:(MIME[ext]||'audio/mpeg')})}catch(e){bad.push(f.name+' — не удалось открыть файл, сохрани его в «Файлы» и попробуй снова');continue}
  if(await probe(b)===false){bad.push(f.name+(['ogg','oga','opus','wma','amr','mka'].includes(ext)?' — iPhone не играет .'+ext+', нужен mp3 или m4a':' — телефон не смог его прочитать'));continue}
  const id=Date.now()+'-'+Math.random().toString(36).slice(2),name=f.name.replace(/\.[^.]+$/,'');tracks.push({id,name,url:URL.createObjectURL(b)});added++;
  try{await db('readwrite',o=>o.put({id,name,ext,blob:b}))}catch(e){saved=false}}
 if(bad.length)mErr='Не добавлено: '+bad.join('; ')+'.';
 if(added&&au.paused){ti=tracks.length-added;au.src=tracks[ti].url;au.load();au.play().catch(()=>{})}reMusic()}
const skip=d=>{if(!au.getAttribute('src')||!isFinite(au.duration))return;au.currentTime=Math.max(0,Math.min(au.duration-.25,au.currentTime+d));drawSeek(performance.now(),1)};
let skDrag=null,skSec=-1;
function seekUI(){if(!document.getElementById('skcss')){const st=document.createElement('style');st.id='skcss';st.textContent='.seek{margin-top:6px;touch-action:none;user-select:none;-webkit-user-select:none}#sk{display:block;width:100%;height:36px;cursor:pointer;outline:none;border-radius:14px}#sk:focus-visible{box-shadow:0 0 0 2px var(--ember)}.sk-t{display:flex;justify-content:space-between;padding:0 8px;margin:-3px 0 4px;height:12px}.ctrl5{grid-template-columns:1fr 1fr 1.15fr 1fr 1fr;width:100%;margin:28px 0 0;padding:4px 6px;gap:10px}.ctrl5 button{height:40px}.ctrl5 .fire{box-shadow:0 6px 20px rgba(214,112,62,.38),inset 0 1px 0 rgba(255,255,255,.4)}.ctrl5 .i{width:19px;height:19px;stroke-width:1.6}.ctrl5 .s15{color:var(--mut);transition:color .2s,transform .1s}.ctrl5 .s15:active{color:var(--ink);transform:scale(.9)}.ctrl5 .s15 .i{width:23px;height:23px;stroke-width:1.5}.addl{display:flex;align-items:center;justify-content:center;gap:7px;height:50px;margin-top:24px;color:var(--ember);font-weight:700;font-size:16px;cursor:pointer;border-radius:99px;transition:transform .1s,opacity .2s}.addl:active{transform:scale(.95);opacity:.8}.addl .i{width:20px;height:20px;stroke-width:2.2}';document.head.appendChild(st)}
 const c=$('#sk');if(!c)return;skSec=-1;const at=e=>{const r=c.getBoundingClientRect();return Math.max(0,Math.min(1,(e.clientX-r.left-10)/(r.width-20)))};
 c.onpointerdown=e=>{if(!isFinite(au.duration))return;c.setPointerCapture(e.pointerId);skDrag=at(e);drawSeek(performance.now(),1)};
 c.onpointermove=e=>{if(skDrag!==null){skDrag=at(e);drawSeek(performance.now(),1)}};
 c.onpointerup=c.onpointercancel=e=>{if(skDrag===null)return;if(isFinite(au.duration))au.currentTime=Math.min(au.duration-.25,skDrag*au.duration);skDrag=null;drawSeek(performance.now(),1)};
 c.onkeydown=e=>{if(e.key==='ArrowRight'){skip(5);e.preventDefault()}else if(e.key==='ArrowLeft'){skip(-5);e.preventDefault()}};drawSeek(performance.now(),1)}
function drawSeek(t,force){const c=$('#sk');if(!c)return;const W=c.clientWidth,H=36,k=2;if(c.width!==W*k){c.width=W*k;c.height=H*k}const g=c.getContext('2d');g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);
 const dur=isFinite(au.duration)&&au.duration>0?au.duration:0,cur=dur?(skDrag!==null?skDrag*dur:au.currentTime):0,fr=dur?cur/dur:0,pad=10,N=Math.max(12,Math.floor((W-pad*2)/8)),y=H/2,xt=pad+fr*(W-pad*2),on=!au.paused;
 for(let i=0;i<N;i++){const x=pad+i*(W-pad*2)/(N-1),near=Math.max(0,1-Math.abs(x-xt)/26),played=x<=xt&&dur;
  const r=(played?2.3:1.7)+near*2.1+(on&&played?.35*Math.sin(t/240-i*.55):0);g.fillStyle=played?`rgba(232,112,58,${.55+.45*near})`:`rgba(246,243,239,${.16+.3*near})`;g.beginPath();g.arc(x,y,Math.max(1,r),0,7);g.fill()}
 if(dur){g.save();g.shadowColor='rgba(224,106,53,.55)';g.shadowBlur=skDrag!==null?18:12;g.shadowOffsetY=2;g.fillStyle='#F6F3EF';g.beginPath();g.arc(xt,y,skDrag!==null?8.5:6.5,0,7);g.fill();g.restore()}
 const sec=Math.floor(cur);if(force||sec!==skSec){skSec=sec;const e=$('#ske'),rr=$('#skr');if(e){e.innerHTML=dots(mmss(cur),11,false);rr.innerHTML=dots('-'+mmss(Math.max(0,dur-cur)),11,false)}c.setAttribute('aria-valuemax',Math.round(dur));c.setAttribute('aria-valuenow',sec);c.setAttribute('aria-valuetext',mmss(cur)+' из '+mmss(dur))}}
au.addEventListener('loadedmetadata',()=>drawSeek(performance.now(),1));
function marquee(){if(!document.getElementById('mqcss')){const st=document.createElement('style');st.id='mqcss';st.textContent='.mq{display:block;overflow:hidden;white-space:nowrap;min-width:0;max-width:100%;text-align:left}.mq>span{display:inline-block;white-space:nowrap;will-change:transform}.mq.long{-webkit-mask-image:linear-gradient(90deg,#000 85%,transparent);mask-image:linear-gradient(90deg,#000 85%,transparent)}@media (prefers-reduced-motion:reduce){.mq>span{display:block;overflow:hidden;text-overflow:ellipsis}}';document.head.appendChild(st)}
 requestAnimationFrame(()=>document.querySelectorAll('.mq').forEach(m=>{const s=m.firstElementChild,d=s.scrollWidth-m.clientWidth;if(m.classList.contains('long')||d<=2||matchMedia('(prefers-reduced-motion: reduce)').matches)return;m.classList.add('long');
  s.animate([{transform:'translateX(0)'},{transform:'translateX(0)',offset:.2},{transform:`translateX(-${d+8}px)`,offset:.8},{transform:`translateX(-${d+8}px)`}],{duration:Math.max(4000,d*45+2500),iterations:Infinity,direction:'alternate',easing:'ease-in-out'})}))}
function dropTrack(i){const [q]=tracks.splice(i,1);db('readwrite',o=>o.delete(q.id)).catch(()=>{});if(i===ti){au.pause();au.removeAttribute('src');au.load();ti=0}else if(i<ti)ti--;music()}
function music(){tab=2;const cur=tracks[ti];
 view(`<h1>Музыка</h1><p class="mut mq" style="margin:8px 0 6px;font-size:14px"><span>${cur?cur.name.replace(/</g,''):'Добавь свои треки с телефона.'}</span></p>
 <canvas id="viz" class="viz" width="720" height="440" aria-hidden="true"></canvas>
 <div class="seek"><canvas id="sk" role="slider" tabindex="0" aria-label="Перемотка" aria-valuemin="0"></canvas><div class="sk-t mut"><span id="ske"></span><span id="skr"></span></div></div>
 <div class="glass ctrl ctrl5"><button id="b15" class="s15" aria-label="Назад на 15 секунд">${ic('b15')}</button><button id="p" aria-label="Предыдущий трек">${ic('prev')}</button><button class="fire" id="pp" aria-label="${au.paused?'Играть':'Пауза'}">${ic(au.paused?'play':'pause')}</button><button id="n" aria-label="Следующий трек">${ic('next')}</button><button id="f15" class="s15" aria-label="Вперёд на 15 секунд">${ic('f15')}</button></div>
 <label class="addl">${ic('plus')}Добавить треки<input type="file" id="fa" multiple hidden></label>${mErr?`<p role="alert" style="font-size:13px;margin-top:10px;color:var(--ember)">${mErr.replace(/</g,'')}</p>`:''}${saved?'':'<p role="alert" style="font-size:13px;margin-top:6px;text-align:center;color:var(--ember)">Треки не сохранились на телефоне: после закрытия добавь их заново.</p>'}<div class="col" style="margin-top:12px">${tracks.map((t,i)=>`<div class="row" style="flex-wrap:nowrap;min-width:0"><button class="glass list" data-i="${i}" style="flex:1 1 auto;min-width:0;overflow:hidden;${i===ti?'color:var(--ember)':''}"><span class="mq"><span>${t.name.replace(/</g,'')}</span></span></button><button class="glass round sm" data-del="${i}" aria-label="Удалить трек" style="flex:none">${ic('x')}</button></div>`).join('')}</div>`);document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>dropTrack(+b.dataset.del));marquee();
 const c=$('#viz'),g=c.getContext('2d');
 const fit=()=>{const k=Math.min(3,devicePixelRatio||1),w=c.clientWidth||360,h=c.clientHeight||220,W=Math.round(w*k),H=Math.round(h*k);if(c.width!==W||c.height!==H){c.width=W;c.height=H}const sc=Math.min(W/720,H/440);g.setTransform(sc,0,0,sc,(W-720*sc)/2,(H-440*sc)/2)};
 raf(t=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);fit();const on=!au.paused;for(let ring=0;ring<7;ring++){const n=18+ring*8,R=54+ring*25,amp=on?Math.min(1,.42+.3*Math.sin(t/170+ring*1.9)*Math.sin(t/410-ring*.7)+.22*Math.max(0,Math.sin(t/260))**3):.12+.08*Math.sin(t/600-ring*.8);
   for(let i=0;i<n;i++){const a=i/n*6.2832+t/9000*(ring%2?1:-1);g.fillStyle=ring<3?`rgba(255,91,36,${.35+amp*.65})`:`rgba(246,243,239,${.1+amp*.7})`;g.beginPath();g.arc(360+Math.cos(a)*R*(1+amp*.08),220+Math.sin(a)*R*(1+amp*.08),2.5+amp*6,0,7);g.fill()}}drawSeek(t)});
 $('#fa').onchange=e=>addTracks([...e.target.files]);seekUI();
 $('#pp').onclick=()=>{if(!tracks.length)return $('#fa').click();if(au.paused){if(au.getAttribute('src'))au.play().catch(()=>play(ti));else play(ti)}else au.pause()};
 $('#p').onclick=()=>play(ti-1);$('#b15').onclick=()=>skip(-15);$('#f15').onclick=()=>skip(15);$('#n').onclick=()=>play(ti+1);document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>play(+b.dataset.i))}
/* food */
function food(){tab=3;if(S.pday!==today()){S.pday=today();S.protein=0;save()}const goal=Math.round(S.w*1.8),pct=Math.min(1,S.protein/goal);
 const items=[['Протеин, 1 порция',30],['2 яйца',12],['Куриная грудка, 100 г',30],['Чакка, 100 г',8],['Молоко, стакан',8],['Нут варёный, 150 г',13],['Говядина, 100 г',26]];
 view(`<h1>Белок</h1><p class="mut" style="margin:8px 0 14px;font-size:14px">Цель около ${goal} г в день, раздели на 4 приёма. Цифры по продуктам примерные.</p>
 <div class="glass card" style="text-align:center"><div style="color:var(--lime)">${dots(S.protein,76)}</div><div class="mut" style="margin-top:8px">из ${goal} г</div>
 <div style="display:grid;grid-template-columns:repeat(20,1fr);gap:5px;margin-top:18px">${Array.from({length:60},(_,i)=>`<i style="aspect-ratio:1;border-radius:50%;background:${i<Math.round(pct*60)?'var(--lime)':'rgba(255,255,255,.12)'}"></i>`).join('')}</div></div>
 <div class="col" style="margin-top:12px">${items.map((x,i)=>`<button class="glass list sb" data-g="${x[1]}" style="justify-content:space-between"><span>${x[0]}</span><span class="row mut">${x[1]} г ${ic('plus')}</span></button>`).join('')}<button class="glass btn" id="own">Своё количество</button><button class="btn" id="z">Обнулить сегодня</button></div>
 <div class="stg grow" style="margin-top:12px"><b>Чтобы расти</b><span>Ешь чуть больше, чем тратишь. Вес должен прибавлять 0,15–0,3 кг в неделю. Взвешивайся утром и записывай.</span><span>Сон 8–9 часов.</span><span>Креатин моногидрат 3–5 г в день по желанию. Если есть болезни почек или другие, сначала спроси врача.</span></div>`);
 document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const y=$('#view').scrollTop;S.protein+=+b.dataset.g;save();food();$('#view').scrollTop=y});$('#own').onclick=()=>{let v=25;sheet(`<div style="text-align:center"><h2>Сколько граммов белка?</h2><div id="dv" style="color:var(--lime);margin:16px 0">${dots(v,64,false)}</div><div class="hr" id="r"></div><button class="btn solid" id="ok" style="margin-top:14px">Добавить</button></div>`,s=>{ruler(s.querySelector('#r'),{min:1,max:80,step:1,val:v,color:'#EBCB9F',onChange:n=>{v=n;s.querySelector('#dv').innerHTML=dots(n,64,false)}});s.querySelector('#ok').onclick=()=>{S.protein+=v;save();food()}})};
 $('#z').onclick=()=>{S.protein=0;save();food()}}
function resume(){let q;try{q=JSON.parse(localStorage.getItem('zal1w'))}catch(e){}if(!q||!DAYS[q.day]||new Date(q.t0).toDateString()!==new Date().toDateString())return false;
 if(!q.pa)q.paused+=Date.now()-q.seen>600000?Date.now()-q.seen:0;W=q;day=W.day;EX=DAYS[day];workout();if(W.rest>Date.now())rest(W.rest);return true}
S.on?(resume()||home()):onboard(0);

/* приложение с иконки: iOS отдаёт высоту без строки состояния, растягиваем на весь экран */
(()=>{const fit=()=>{const h=document.documentElement,app=navigator.standalone===true;h.classList.remove('full');if(!app||innerWidth>innerHeight)return;const gap=screen.height-innerHeight;if(gap>0&&gap<=70){h.style.setProperty('--full',screen.height+'px');h.classList.add('full');scrollTo(0,0)}};fit();addEventListener('resize',fit)})();

/* пока листаешь, декоративные анимации стоят: так телефон не отстаёт */
(()=>{let t;document.addEventListener('scroll',()=>{app.classList.add('scrolling');clearTimeout(t);t=setTimeout(()=>app.classList.remove('scrolling'),160)},{capture:true,passive:true})})();

/* приложение нельзя случайно приблизить или отдалить пальцами */
['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});

/* потянуть вниз на главной: точечный кружок, новое фото и цитата */
var freshHero;
(()=>{const sp=document.createElement('div');sp.id='ptr';sp.setAttribute('aria-hidden','true');sp.innerHTML=Array.from({length:10},(_,i)=>`<i style="--a:${i*36}deg;--i:${i}"></i>`).join('');app.appendChild(sp);
let y0=null,x0=0,d=0,busy=false;const home_=()=>$('#view .hero')&&!document.querySelector('.sheet');
const set=p=>{sp.style.opacity=Math.min(1,p);sp.style.transform=`translateY(${Math.min(p,1.2)*26}px) rotate(${p*220}deg)`};
app.addEventListener('touchstart',e=>{const v=$('#view');d=0;y0=!busy&&e.touches.length===1&&home_()&&v.scrollTop<=0&&!e.target.closest('.slide,nav')?e.touches[0].clientY:null;x0=e.touches[0].clientX},{passive:true});
app.addEventListener('touchmove',e=>{if(y0==null)return;const dy=e.touches[0].clientY-y0;if(dy<=0||Math.abs(e.touches[0].clientX-x0)>dy){d=0;set(0);return}e.preventDefault();d=dy;set(d/90)},{passive:false});
const end=()=>{if(y0==null)return;y0=null;if(d<90||!freshHero){set(0);return}busy=true;sp.classList.add('spin');sp.style.opacity=1;sp.style.transform='translateY(26px)';sfx('tab');setTimeout(()=>{if(home_())freshHero();sp.classList.remove('spin');set(0);busy=false},800)};
app.addEventListener('touchend',end);app.addEventListener('touchcancel',()=>{y0=null;set(0)})})();
