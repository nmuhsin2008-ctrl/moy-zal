const $=s=>document.querySelector(s),app=$('#app');
const IC={drop:'<path d="M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z"/>',moon:'<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>',image:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M5 18l6-5 4 3 3-2 3 3"/>',gear:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.4"/><circle cx="10" cy="17" r="2.4"/>',home:'<path d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z"/>',chart:'<path d="M5 20V11M12 20V4M19 20v-6"/>',music:'<path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',food:'<path d="M6 3v7a3 3 0 006 0V3M9 3v18M17 21V3c-2 1-3 4-3 8h3"/>',play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',pause:'<path d="M8 5v14M16 5v14"/>',prev:'<path d="M18 6l-8 6 8 6zM6 5v14" />',next:'<path d="M6 6l8 6-8 6zM18 5v14"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',check:'<path d="M5 12l5 5 9-10"/>',plus:'<path d="M12 5v14M5 12h14"/>',b15:'<path d="M12 4.6a7.6 7.6 0 1 1-7.2 5.2"/><path d="M12.2 1.9 9.4 4.6l2.8 2.7"/><text x="12.4" y="15.3" text-anchor="middle" font-size="7.4" font-weight="700" fill="currentColor" stroke="none" font-family="Onest,system-ui">15</text>',f15:'<path d="M12 4.6a7.6 7.6 0 1 0 7.2 5.2"/><path d="M11.8 1.9l2.8 2.7-2.8 2.7"/><text x="11.6" y="15.3" text-anchor="middle" font-size="7.4" font-weight="700" fill="currentColor" stroke="none" font-family="Onest,system-ui">15</text>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
/* own dot-matrix digits */
const F={'/':'00001,00001,00010,00100,01000,10000,10000','-':'00000,00000,00000,11111,00000,00000,00000',0:'01110,10001,10001,10001,10001,10001,01110',1:'00100,01100,00100,00100,00100,00100,01110',2:'01110,10001,00001,00010,00100,01000,11111',3:'11110,00001,00001,01110,00001,00001,11110',4:'00010,00110,01010,10010,11111,00010,00010',5:'11111,10000,11110,00001,00001,10001,01110',6:'00110,01000,10000,11110,10001,10001,01110',7:'11111,00001,00010,00100,01000,01000,01000',8:'01110,10001,10001,01110,10001,10001,01110',9:'01110,10001,10001,01111,00001,00010,01100',':':'0,0,1,0,1,0,0','.':'0,0,0,0,0,0,1',' ':'00,00,00,00,00,00,00','+':'00000,00100,00100,11111,00100,00100,00000','%':'11001,11010,00010,00100,01000,01011,10011'};
function dots(v,h=48,ghost=true){let x=0,o='';for(const ch of String(v)){const g=(F[ch]||F[' ']).split(',');g.forEach((r,y)=>[...r].forEach((b,i)=>{if(b==='1')o+=`<circle class="d" style="--c:${x+i}" cx="${x+i+.5}" cy="${y+.5}" r=".43"/>`;else if(ghost&&g[0].length>2)o+=`<circle cx="${x+i+.5}" cy="${y+.5}" r=".17" opacity=".055"/>`}));x+=g[0].length+1}x=Math.max(1,x-1);return `<svg class="dots" viewBox="0 0 ${x} 7" height="${h}" width="${h*x/7}" fill="currentColor" role="img" aria-label="${v}">${o}</svg>`}
const mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');

/* свои точечные фигуры: поза задаётся суставами, движение считается кодом */
const D2R=Math.PI/180,LEN={tor:30,th:24,sh:23,ua:15.5,fa:14};
const ang=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1])/D2R; // от вертикали, вправо плюс
/* P: таз, наклон корпуса, стопы, кисти; k и e — куда смотрят колени и локти */
const P=(hip,tor,fL,fR,hL,hR,o={})=>({hip,tor,fL,fR,hL,hR,kL:1,kR:1,eL:-1,eR:-1,aL:-12,aR:-12,hd:0,...o});
const shOf=(hip,tor)=>[hip[0]+LEN.tor*Math.sin(tor*D2R),hip[1]+LEN.tor*Math.cos(tor*D2R)];
/* прямая линия тела от стоп к плечам: планка, отжимания */
const plank=(sh,an,hL,hR,o={})=>{sh=[an[0]+Math.sqrt(76.8**2-(sh[1]-an[1])**2),sh[1]];const d=Math.hypot(sh[0]-an[0],sh[1]-an[1]),u=[(sh[0]-an[0])/d,(sh[1]-an[1])/d],hip=[sh[0]-u[0]*LEN.tor,sh[1]-u[1]*LEN.tor+(o.lift||0)];return P(hip,ang(hip,sh),an,an,hL,hR,{aL:-75,aR:-75,eL:1,eR:1,...o})};
function ik(a,t,l1,l2,s){let dx=t[0]-a[0],dy=t[1]-a[1],d=Math.hypot(dx,dy)||.01;const m=l1+l2-.05;if(d>m){dx*=m/d;dy*=m/d;d=m;t=[a[0]+dx,a[1]+dy]}
 const c=(l1*l1+d*d-l2*l2)/(2*l1*d),A=Math.acos(Math.max(-1,Math.min(1,c)))*s,q=Math.atan2(dy,dx)+A;return [[a[0]+l1*Math.cos(q),a[1]+l1*Math.sin(q)],t]}
const mix=(a,b,k)=>a+(b-a)*k;
function lerpPose(a,b,k){const o={};for(const n in a){const x=a[n],y=b[n]??x;o[n]=Array.isArray(x)?[mix(x[0],y[0],k),mix(x[1],y[1],k)]:typeof x==='number'?mix(x,y,k):x}return o}
function bones(p){const f=p.front,sh=shOf(p.hip,p.tor),so=f?7.5:0,ho=f?4:0,hl=[p.hip[0]-ho,p.hip[1]],hr=[p.hip[0]+ho,p.hip[1]],sl=[sh[0]-so,sh[1]],sr=[sh[0]+so,sh[1]];
 const sgn=v=>v>=0?1:-1,[kl,fl]=ik(hl,p.fL,LEN.th,LEN.sh,sgn(p.kL)),[kr,fr]=ik(hr,p.fR,LEN.th,LEN.sh,sgn(p.kR)),[el,al]=ik(sl,p.hL,LEN.ua,LEN.fa,sgn(p.eL)),[er,ar]=ik(sr,p.hR,LEN.ua,LEN.fa,sgn(p.eR));
 const ta=(p.tor+p.hd)*D2R,nk=[sh[0]+4*Math.sin(ta),sh[1]+4*Math.cos(ta)],hd=[sh[0]+12.2*Math.sin(ta),sh[1]+12.2*Math.cos(ta)];
 const toe=(a,g,m=1)=>[a[0]+m*7*Math.cos(g*D2R),Math.max(1.6,a[1]+7*Math.sin(g*D2R))];
 const T=[sh[0]-p.hip[0],sh[1]-p.hip[1]],at=k=>[p.hip[0]+T[0]*k,p.hip[1]+T[1]*k];
 // [от, до, радиус начала, радиус конца, часть, дальняя]
 return [[sl,el,3.5,2.9,'arm',!f],[el,al,2.9,2.1,'fore',!f],[hl,kl,5.2,3.7,'leg',!f],[kl,fl,3.7,2.4,'calf',!f],[fl,toe(fl,f?-20:p.aL,f?-1:1),2.2,1.6,'foot',!f],
  ...(f?[[sl,sr,4.2,4.2,'chest',0],[at(.5),at(.98),6,7.4,'chest',0],[at(0),at(.5),5.6,5.8,'core',0]]:[[at(.55),at(.95),6,6,'chest',0],[at(.12),at(.6),5.2,5.6,'core',0]]),
  [p.hip,at(.1),f?5.8:5.8,5.6,'glute',0],[nk,hd,2.6,2.6,'head',0],[hd,hd,6.2,6.2,'head',0],
  [hr,kr,5.4,3.9,'leg',0],[kr,fr,3.9,2.5,'calf',0],[fr,toe(fr,f?-20:p.aR),2.2,1.6,'foot',0],[sr,er,3.7,3,'arm',0],[er,ar,3,2.2,'fore',0]]}
/* позы: точки взяты из обычной техники упражнений */
const ST=(o={})=>P([0,49.5],2,[-3,3],[3,3],[-1,50],[4,51],o);
const BOX=(x,w,h)=>[x,0,w,h];
const FR=(hip,fL,fR,hL,hR,o={})=>P(hip,0,fL,fR,hL,hR,{front:1,kL:-1,kR:1,eL:1,eR:-1,...o});
const LIE=(o={})=>P([0,6.5],-90,[24,30],[24,30],[-30,35],[-30,35],{aL:60,aR:60,hd:-6,...o});
const FIG={
 squat:{hot:['leg','glute'],f:[ST(),P([-13,27],36,[-3,3],[4,3],[33,55],[34,53])],ms:3000},
 lunge:{hot:['leg','glute'],f:[P([0,49.5],2,[0,3],[3,3],[2,50],[4,51]),P([-3,27],4,[-31,8],[17,3],[0,28],[4,28],{aL:-60})],ms:3200},
 split:{hot:['leg','glute'],f:[P([-3,45],2,[-26,8],[14,3],[-2,46],[3,46],{aL:-55}),P([-5,26],4,[-29,8],[14,3],[-3,27],[2,27],{aL:-60})],ms:3000},
 wallsit:{hot:['leg'],wall:-20,f:[P([-12,27],0,[12,3],[14,3],[4,30],[6,30]),P([-12,27.6],0,[12,3],[14,3],[4,30.6],[6,30.6])],ms:2600},
 calf:{hot:['calf'],wall:24,f:[P([0,49.5],2,[-1,3],[2,3],[21,62],[21,60],{aL:-12,aR:-12}),P([0,56],2,[-1,9.6],[2,9.6],[21,68],[21,66],{aL:-62,aR:-62})],ms:2200},
 pushwall:{hot:['chest','arm'],wall:33,f:[plank([5,75.4],[-21,3],[31,70],[31,68],{aL:-25,aR:-25}),plank([17,69.7],[-21,3],[31,70],[31,68],{aL:-32,aR:-32})],ms:2800},
 pushinc:{hot:['chest','arm'],box:BOX(18,30,29),f:[plank([18,58],[-37,4],[27,31],[29,31]),plank([24,38],[-37,4],[27,31],[29,31])],ms:2800},
 pushknee:{hot:['chest','arm'],f:[P([0,17],62,[-37,15],[-37,14],[27,2.6],[29,2.6],{kL:1,kR:1,eL:1,eR:1,aL:95,aR:95}),P([2,9.5],78,[-35,16],[-35,15],[27,2.6],[29,2.6],{kL:1,kR:1,eL:1,eR:1,aL:95,aR:95})],ms:2800},
 push:{hot:['chest','arm'],f:[plank([26,31],[-46,5],[27,2.6],[29,2.6]),plank([28,12],[-46,5],[27,2.6],[29,2.6])],ms:2800},
 pike:{hot:['arm','chest'],f:[P([-4,48],133,[-28,5],[-27,5],[33,3],[35,3],{eL:1,eR:1,aL:-60,aR:-60}),P([0,46],143,[-28,5],[-27,5],[33,3],[35,3],{eL:1,eR:1,aL:-60,aR:-60})],ms:3000},
 dips:{hot:['arm'],box:BOX(-40,20,28),f:[P([-11,30],-4,[27,4],[29,4],[-20,31],[-21,31],{eL:1,eR:1,aL:40,aR:40}),P([-9,14],-4,[27,4],[29,4],[-20,31],[-21,31],{eL:1,eR:1,aL:40,aR:40})],ms:2800},
 bridge:{hot:['glute','leg'],f:[P([0,6.5],-90,[23,3],[24,3],[-3,3],[-3,3],{eL:1,eR:1,hd:-4}),P([-3.6,21.5],-121,[23,3],[24,3],[-3,3],[-3,3],{eL:1,eR:1,hd:30})],ms:2800},
 bridge1:{hot:['glute','leg'],f:[P([0,6.5],-90,[31,40],[24,3],[-3,3],[-3,3],{eL:1,eR:1,aL:80,hd:-4}),P([-3.6,21.5],-121,[31,52],[24,3],[-3,3],[-3,3],{eL:1,eR:1,aL:80,hd:30})],ms:2800},
 birddog:{hot:['core','glute'],f:[P([-14,27],82,[-37,3],[-37,3],[16,2.6],[16,2.6],{kL:-1,kR:-1,aL:180,aR:180}),P([-14,27],82,[-60,33],[-37,3],[16,2.6],[44,38],{kL:-1,kR:-1,aL:-100,aR:180}),P([-14,27],82,[-37,3],[-37,3],[16,2.6],[16,2.6],{kL:-1,kR:-1,aL:180,aR:180}),P([-14,27],82,[-37,3],[-60,33],[44,38],[16,2.6],{kL:-1,kR:-1,aL:180,aR:-100})],ms:7200},
 deadbug:{hot:['core'],f:[LIE(),LIE({fR:[46,10],hL:[-57,12],aR:60}),LIE(),LIE({fL:[46,10],hR:[-57,12],aL:60})],ms:7200},
 superman:{hot:['core','glute'],f:[P([-4,6.5],89,[-51,4],[-51,4],[54,4],[54,4],{aL:180,aR:180,kL:-1,kR:-1}),P([-4,6.5],74,[-50,15],[-50,14],[52,23],[52,22],{aL:180,aR:180,kL:-1,kR:-1,hd:-14})],ms:3200},
 plank:{hot:['core'],f:[plank([24,20],[-51,5],[37,3],[37,3],{eL:-1,eR:-1}),plank([24,21],[-51,5],[37,3],[37,3],{eL:-1,eR:-1})],ms:3000},
 sideplank:{hot:['core'],f:[plank([24,21],[-51,5],[37,3],[24,49],{eL:-1,eR:-1,aL:0,aR:0}),plank([24,22],[-51,5],[37,3],[24,50],{eL:-1,eR:-1,aL:0,aR:0})],ms:3000},
 taps:{hot:['core','arm'],f:[plank([26,31],[-46,5],[27,2.6],[29,2.6]),plank([26,31],[-46,5],[27,2.6],[23,25]),plank([26,31],[-46,5],[27,2.6],[29,2.6]),plank([26,31],[-46,5],[23,25],[29,2.6])],ms:4200},
 bicycle:{hot:['core'],f:[P([4,6.5],-72,[24,40],[48,16],[-27,30],[-27,30],{aL:60,aR:60,hd:20,eL:-1,eR:-1}),P([4,6.5],-72,[48,16],[24,40],[-27,30],[-27,30],{aL:60,aR:60,hd:20})],ms:2400},
 climb:{hot:['core','leg'],f:[plank([26,31],[-46,5],[27,2.6],[29,2.6],{fR:[-6,10],aR:-40}),plank([26,31],[-46,5],[27,2.6],[29,2.6],{fL:[-6,10],aL:-40})],ms:1000},
 climbslow:{hot:['core','leg'],box:BOX(18,30,29),f:[plank([18,58],[-37,4],[27,31],[29,31],{fR:[-4,18],aR:-20}),plank([18,58],[-37,4],[27,31],[29,31],{fL:[-4,18],aL:-20})],ms:2200},
 march:{hot:['leg'],f:[P([0,49.5],2,[12,28],[0,3],[-10,54],[14,63],{eL:-1,eR:-1}),P([0,49.5],2,[0,3],[12,28],[14,63],[-10,54])],ms:1500},
 knees:{hot:['leg','core'],f:[P([0,54],4,[15,38],[0,9],[-11,57],[16,70],{aR:-50}),P([0,54],4,[0,9],[15,38],[16,70],[-11,57],{aL:-50})],ms:640},
 butt:{hot:['leg'],f:[P([0,53],7,[-17,39],[1,8],[-10,57],[15,67],{aL:-110,aR:-50}),P([0,53],7,[1,8],[-17,39],[15,67],[-10,57],{aR:-110,aL:-50})],ms:700},
 run:{hot:['leg'],f:[P([0,52],8,[9,28],[-6,7],[-12,55],[15,68],{aR:-55}),P([0,52],8,[-6,7],[9,28],[15,68],[-12,55],{aL:-55})],ms:740},
 jack:{hot:['leg','arm'],f:[FR([0,49.5],[-4.5,3],[4.5,3],[-13,51],[13,51]),FR([0,46],[-23,3],[23,3],[-10,105],[10,105],{eL:1,eR:-1})],ms:1000},
 stepjack:{hot:['leg','arm'],f:[FR([0,49.5],[-4.5,3],[4.5,3],[-13,51],[13,51]),FR([3,48],[-4.5,3],[22,3],[-26,88],[32,88]),FR([0,49.5],[-4.5,3],[4.5,3],[-13,51],[13,51]),FR([-3,48],[-22,3],[4.5,3],[-32,88],[26,88])],ms:2600},
 skater:{hot:['leg','glute'],f:[FR([8,43],[36,8],[13,3],[26,56],[-14,52],{tor:9,kL:1}),FR([-8,43],[-13,3],[-36,8],[14,52],[-26,56],{tor:-9,kR:-1})],ms:1500},
 box:{hot:['arm','chest'],f:[P([-2,47],8,[-15,3],[12,3],[12,72],[31,78],{eL:-1,eR:-1,aL:-20}),P([0,47],10,[-15,3],[12,3],[33,78],[13,72],{aL:-20})],ms:900},
 jumpsquat:{hot:['leg','glute'],f:[P([-12,28],34,[-3,3],[4,3],[-14,34],[-12,33]),P([0,62],2,[-3,15.5],[3,15.5],[23,107],[25,105],{aL:-65,aR:-65})],ms:1500},
 reach:{hot:['leg','glute'],f:[P([-13,28],36,[-3,3],[4,3],[33,52],[34,50]),P([0,54],0,[-2,7.6],[3,7.6],[5,111],[8,111],{aL:-55,aR:-55})],ms:2400},
 burpee:{hot:['leg','chest','core'],f:[ST(),P([-13,20],58,[-6,5],[-4,5],[21,2.6],[23,2.6],{aL:-30,aR:-30}),plank([26,31],[-46,5],[27,2.6],[29,2.6]),P([-13,20],58,[-6,5],[-4,5],[21,2.6],[23,2.6],{aL:-30,aR:-30}),P([0,61],2,[-3,14.6],[3,14.6],[23,107],[25,105],{aL:-65,aR:-65})],ms:3400},
 burpstep:{hot:['leg','chest','core'],f:[ST(),P([-13,20],58,[-6,5],[-4,5],[21,2.6],[23,2.6],{aL:-30,aR:-30}),P([-9,24],70,[-46,5],[-8,5],[27,2.6],[29,2.6],{eL:1,eR:1,aL:-75,aR:-40}),plank([26,31],[-46,5],[27,2.6],[29,2.6]),P([-13,20],58,[-6,5],[-4,5],[21,2.6],[23,2.6],{aL:-30,aR:-30})],ms:5600},
 circles:{hot:['arm'],f:[FR([0,49.5],[-7,3],[7,3],[-13,51],[13,51]),FR([0,49.5],[-7,3],[7,3],[-36,79],[36,79]),FR([0,49.5],[-7,3],[7,3],[-14,107],[14,107]),FR([0,49.5],[-7,3],[7,3],[-36,79],[36,79])],ms:4000},
 breathe:{hot:['chest'],f:[FR([0,49.5],[-7,3],[7,3],[-14,52],[14,52]),FR([0,49.8],[-7,3],[7,3],[-16,107],[16,107])],ms:7600},
 sit:{hot:['leg','glute'],box:BOX(-34,20,23),f:[ST(),P([-19,29],18,[-1,3],[4,3],[18,60],[20,58])],ms:3200},
 sumo:{hot:['leg','glute'],f:[FR([0,48],[-15,3],[15,3],[-3,58],[3,58]),FR([0,30],[-22,3],[22,3],[-3,44],[3,44])],ms:3200},
 sidelift:{hot:['glute','leg'],f:[FR([-1,49.5],[-5,3],[4,3],[-9,53],[9,53]),FR([-2,49.5],[-6,3],[34,17],[-9,53],[9,53],{tor:-4})],ms:2800},
 kickback:{hot:['glute','leg'],f:[P([-14,27],82,[-37,3],[-37,3],[16,2.6],[16,2.6],{kL:-1,kR:-1,aL:180,aR:180}),P([-14,27],82,[-37,3],[-37,54],[16,2.6],[16,2.6],{kL:-1,kR:1,aL:180,aR:90})],ms:2800},
 crunch:{hot:['core'],f:[P([4,6.5],-89,[27,3],[28,3],[-34,13],[-34,13],{hd:0}),P([4,6.5],-60,[27,3],[28,3],[-31,31],[-31,31],{hd:22})],ms:2800},
 legraise:{hot:['core'],f:[P([0,6.5],-90,[46.5,9],[46.5,9],[-2,3],[-2,3],{eL:1,eR:1,aL:70,aR:70}),P([0,6.5],-90,[14,51],[14,51],[-2,3],[-2,3],{eL:1,eR:1,aL:120,aR:120})],ms:3400},
 updown:{hot:['core','arm'],f:[plank([24,20],[-49,5],[39,3],[39,3],{eL:-1,eR:-1}),plank([26,31],[-49,5],[25,2.6],[27,2.6],{eL:-1,eR:-1})],ms:3400},
 bear:{hot:['core','leg'],f:[P([-14,30],84,[-35,6],[-35,6],[17,3],[17,3],{kL:-1,kR:-1,aL:-70,aR:-70}),P([-14,31],84,[-35,6],[-35,6],[17,3],[17,3],{kL:-1,kR:-1,aL:-70,aR:-70})],ms:2600},
 hinge:{hot:['leg','glute'],f:[P([0,49.5],2,[-3,3],[3,3],[7,86],[8,86]),P([-10,48],74,[-3,3],[3,3],[33,62],[33,61])],ms:3400},
 balance:{hot:['leg','glute'],f:[ST(),P([-1,49],74,[-46,58],[2,3],[31,29],[32,29],{aL:-100})],ms:3800},
 table:{hot:['glute','arm'],f:[P([-5,12],-42,[24,3],[24,3],[-31,4],[-31,4],{eL:1,eR:1}),P([0,29],-80,[24,3],[24,3],[-31,4],[-31,4],{eL:1,eR:1,hd:12})],ms:3000},
 swim:{hot:['core','glute'],f:[P([-4,6.5],80,[-50,17],[-51,5],[54,8],[52,24],{aL:180,aR:180,kL:-1,kR:-1,hd:-14}),P([-4,6.5],80,[-51,5],[-50,17],[52,24],[54,8],{aL:180,aR:180,kL:-1,kR:-1,hd:-14})],ms:1700},
 stepup:{hot:['leg','glute'],box:BOX(6,30,20),f:[P([-10,49.5],2,[-12,3],[-7,3],[-12,52],[-8,52]),P([-3,50],14,[-12,3],[16,23],[-4,50],[12,58]),P([16,68.5],3,[27,46],[17,23],[4,72],[30,84]),P([-3,50],14,[-12,3],[16,23],[-4,50],[12,58])],ms:3400},
 rope:{hot:['calf','leg'],f:[P([0,48.5],2,[-2,3],[2,3],[-9,57],[15,57],{aL:-15,aR:-15}),P([0,56],2,[-2,10],[2,10],[-9,64],[15,64],{aL:-60,aR:-60})],ms:560},
 heel:{hot:['leg','arm'],f:[P([-2,48.5],-3,[-3,3],[27,6],[8,70],[12,71],{aR:45}),P([0,49.5],2,[-2,3],[2,3],[3,51],[6,51]),P([-2,48.5],-3,[27,6],[-3,3],[8,70],[12,71],{aL:45}),P([0,49.5],2,[-2,3],[2,3],[3,51],[6,51])],ms:1900},
 kick:{hot:['leg','core'],f:[P([0,48],4,[-12,3],[9,3],[14,71],[17,73]),P([-3,49],-12,[-4,3],[41,46],[6,72],[10,74],{aR:60}),P([0,48],4,[-12,3],[9,3],[14,71],[17,73]),P([-3,49],-12,[41,46],[-4,3],[6,72],[10,74],{aL:60})],ms:2800},
 elbow:{hot:['core','leg'],f:[P([0,49.5],0,[-1,3],[2,3],[-3,90],[-2,90],{eL:1,eR:1}),P([-1,49],20,[-1,3],[14,33],[14,86],[17,86],{eL:-1,eR:-1}),P([0,49.5],0,[-1,3],[2,3],[-3,90],[-2,90],{eL:1,eR:1}),P([-1,49],20,[14,33],[-1,3],[14,86],[17,86],{eL:-1,eR:-1})],ms:2200},
 tapback:{hot:['leg','glute'],f:[P([0,49],2,[-2,3],[2,3],[2,51],[5,51]),P([-1,46],10,[-29,7],[4,3],[31,72],[32,74],{aL:-50}),P([0,49],2,[-2,3],[2,3],[2,51],[5,51]),P([-1,46],10,[4,3],[-29,7],[31,72],[32,74],{aR:-50})],ms:2000},
 sidestep:{hot:['leg'],f:[FR([-13,48],[-20,3],[-7,3],[-26,56],[2,60]),FR([0,45],[-21,3],[21,3],[-17,60],[17,60]),FR([13,48],[7,3],[20,3],[-2,60],[26,56]),FR([0,45],[-21,3],[21,3],[-17,60],[17,60])],ms:1900},
 punchsquat:{hot:['leg','arm'],f:[P([-12,28],32,[-8,3],[6,3],[14,56],[17,58]),P([-1,48],8,[-8,3],[6,3],[13,72],[32,80]),P([-12,28],32,[-8,3],[6,3],[14,56],[17,58]),P([-1,48],8,[-8,3],[6,3],[32,80],[13,72])],ms:2700},
 skyp:{hot:['arm','core'],f:[FR([-2,48],[-12,3],[12,3],[-14,76],[12,107],{tor:2,eL:1,eR:-1}),FR([2,48],[-12,3],[12,3],[-12,107],[14,76],{tor:-2,eL:1,eR:-1})],ms:860},
 lungejump:{hot:['leg','glute'],f:[P([-2,28],4,[-30,8],[17,3],[8,48],[-12,46],{aL:-60}),P([0,60],2,[-6,14],[7,14],[2,64],[-2,64],{aL:-60,aR:-60}),P([-2,28],4,[17,3],[-30,8],[-12,46],[8,48],{aR:-60}),P([0,60],2,[7,14],[-6,14],[-2,64],[2,64],{aL:-60,aR:-60})],ms:2000},
 fold:{hot:['leg'],f:[ST(),P([-9,48],128,[-3,3],[3,3],[17,8],[19,8],{hd:14})],ms:6000}};
const ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
function poseAt(id,t){const q=FIG[id],n=q.f.length;if(t==null)return q.f[id==='burpee'?2:id==='heel'?0:1];const u=(t%q.ms)/q.ms*n,i=Math.floor(u),k=u-i,h=.16;return lerpPose(q.f[i],q.f[(i+1)%n],ease(Math.max(0,Math.min(1,(k-h/2)/(1-h)))))}
const ACC={s:[255,205,54],c:[255,62,48],w:[255,150,70],i:[92,170,255]};
/* рисует фигуру точками; col — цвет рабочих мышц */
function drawFig(g,w,h,id,t,{mode='s',pitch=1.85,pad=6,dim=1,ground=true}={}){const q=FIG[id],p=poseAt(id,t),B=bones(p),A=ACC[mode];const VH=116,VW=132;let sc=Math.min((h-pad)/VH,w/VW),ox=w/2,oy=h-pad;
 if(h<110){let a=1e9,b=-1e9,c=1e9,d=-1e9;B.forEach(([p,q2,r1,r2])=>{a=Math.min(a,p[0]-r1,q2[0]-r2);b=Math.max(b,p[0]+r1,q2[0]+r2);c=Math.min(c,p[1]-r1,q2[1]-r2);d=Math.max(d,p[1]+r1,q2[1]+r2)});sc=Math.min((h-6)/Math.max(60,d-c),(w-6)/Math.max(60,b-a));ox=w/2-(a+b)/2*sc;oy=h/2+(c+d)/2*sc}
 const cols=Math.ceil((w/2+Math.abs(ox-w/2))/sc/pitch),rows=Math.ceil(h/sc/pitch);
 const seg=B.map(([a,b,r1,r2,part,far])=>{const dx=b[0]-a[0],dy=b[1]-a[1];return {a,dx,dy,l:dx*dx+dy*dy||1e-6,r1,r2,hot:q.hot.includes(part),far,x0:Math.min(a[0]-r1,b[0]-r2)-1,x1:Math.max(a[0]+r1,b[0]+r2)+1,y0:Math.min(a[1]-r1,b[1]-r2)-1,y1:Math.max(a[1]+r1,b[1]+r2)+1}});
 const st={};const put=(c,x,y,r)=>{(st[c]=st[c]||[]).push(x,y,r)};
 for(let j=0;j<rows;j++){const y=(j+.5)*pitch;for(let i=-cols;i<=cols;i++){const x=(i+(j%2)*.5)*pitch;let best=null,bd=1;
   for(const s of seg){if(x<s.x0||x>s.x1||y<s.y0||y>s.y1)continue;const k=Math.max(0,Math.min(1,((x-s.a[0])*s.dx+(y-s.a[1])*s.dy)/s.l)),r=s.r1+(s.r2-s.r1)*k,d=Math.hypot(x-s.a[0]-s.dx*k,y-s.a[1]-s.dy*k)/r;if(d<1&&(!best||(!s.far&&best.far)||(s.far===best.far&&d<bd))){best=s;bd=d}}
   if(best){const R=pitch*(.26+.24*Math.sqrt(1-bd)),lit=Math.round((1-bd)*3)/3;const al=(best.far?.34:.62+.38*lit)*dim;put(best.hot?(lit>.6&&!best.far?`rgba(${A[0]+(255-A[0])*.45|0},${A[1]+(255-A[1])*.45|0},${A[2]+(255-A[2])*.45|0},1)`:`rgba(${A[0]},${A[1]},${A[2]},${(best.far?.4:.95).toFixed(2)})`):`rgba(246,243,239,${(al*.86).toFixed(2)})`,ox+x*sc,oy-y*sc,R*sc)}
   else if(q.box&&x>=q.box[0]&&x<=q.box[0]+q.box[2]&&y<q.box[3])put(`rgba(246,243,239,${.2*dim})`,ox+x*sc,oy-y*sc,pitch*.24*sc);
   else if(q.wall!=null&&Math.abs(x-q.wall-(q.wall>0?2:-2))<2.2)put(`rgba(246,243,239,${.2*dim})`,ox+x*sc,oy-y*sc,pitch*.24*sc)}}
 if(ground)for(let i=-cols;i<=cols;i++){const x=i*pitch*1.5,a=Math.max(0,1-Math.abs(x)/68);if(a>0)put(`rgba(${A[0]},${A[1]},${A[2]},${(Math.round(a*4)/4*.4*dim).toFixed(2)})`,ox+x*sc,oy+2.5,pitch*.26*sc)}
 const big=h>=110&&dim===1;if(big){const H0=`rgba(${A[0]},${A[1]},${A[2]},.13)`;g.fillStyle=H0;g.beginPath();for(const c in st){if(!c.startsWith(`rgba(${A[0]},${A[1]},${A[2]},`)||c.endsWith(',0.40)'))continue;const a=st[c];for(let i=0;i<a.length;i+=3){if(a[i+1]>oy)continue;g.moveTo(a[i]+a[i+2]*2.7,a[i+1]);g.arc(a[i],a[i+1],a[i+2]*2.7,0,6.2832)}}g.fill()}
 for(const c in st){const a=st[c];g.fillStyle=c;g.beginPath();for(let i=0;i<a.length;i+=3){g.moveTo(a[i]+a[i+2],a[i+1]);g.arc(a[i],a[i+1],a[i+2],0,6.2832)}g.fill()}}

/* ---------- данные ---------- */
const LIB={
 squat:['Приседания','Ноги и ягодицы','Колени туда же, куда носки. Вес на пятках.',10,20],
 split:['Сплит-присед','Ноги и ягодицы','Одна нога сзади. Повторы на каждую ногу.',6,14],
 lunge:['Выпады назад','Ноги и ягодицы','Шагай назад мягко. Повторы на каждую ногу.',6,14],
 wallsit:['Стульчик у стены','Ноги','Спина прижата, колени под прямым углом. Дыши.',20,60,'с'],
 calf:['Подъёмы на носки','Икры','Наверху замри на секунду, вниз медленно.',12,25],
 pushwall:['Отжимания от стены','Грудь и руки','Тело прямое, как доска.',8,20],
 pushinc:['Отжимания от дивана','Грудь и руки','Руки на устойчивой опоре. Тело прямое.',6,15],
 pushknee:['Отжимания с колен','Грудь и руки','Не прогибай поясницу. Локти чуть назад.',6,15],
 push:['Отжимания','Грудь и руки','Опускайся 2 секунды. Тело прямое.',5,20],
 taps:['Планка с касанием плеч','Плечи и пресс','Таз не качается. Считай каждое касание.',10,24],
 pike:['Отжимания уголком','Плечи','Таз высоко, голова идёт к полу между рук.',5,12],
 dips:['Обратные отжимания','Задняя часть рук','Опора должна стоять крепко. Плечи не поднимай.',6,15],
 bridge:['Ягодичный мост','Ягодицы','Толкай пятками, наверху сожми ягодицы.',10,20],
 bridge1:['Мост на одной ноге','Ягодицы','Таз ровный. Повторы на каждую ногу.',6,14],
 superman:['Супермен','Спина','Поднимай руки и ноги плавно, без рывка.',8,16],
 birddog:['Рука и нога в стороны','Спина и пресс','На четвереньках. Спина ровная, не спеши.',8,16],
 plank:['Планка на локтях','Пресс','Живот напряжён, таз не падает. Дыши.',20,60,'с'],
 sideplank:['Боковая планка','Бока и пресс','Время на каждую сторону.',15,45,'с'],
 deadbug:['Мёртвый жук','Пресс','Поясница прижата к полу всё время.',8,16],
 bicycle:['Велосипед','Пресс','Локоть тянется к колену, медленно.',12,30],
 sit:['Присед до стула','Ноги и ягодицы','Коснись стула и сразу вставай. Стул крепкий.',8,15],
 sumo:['Присед ноги широко','Ноги и ягодицы','Носки в стороны, колени туда же.',10,20],
 sidelift:['Нога в сторону стоя','Бока ягодиц','Корпус ровный. Повторы на каждую ногу.',10,20],
 kickback:['Нога назад на четвереньках','Ягодицы','Пятка к потолку. Повторы на каждую ногу.',10,20],
 stepup:['Шаги на ступеньку','Ноги и ягодицы','Крепкая ступенька. Повторы на каждую ногу.',8,16],
 hinge:['Наклоны с прямой спиной','Задняя часть бедра','Таз назад, спина ровная, колени мягкие.',10,18],
 balance:['Ласточка','Ноги и баланс','Корпус и нога в одну линию. На каждую ногу.',6,12],
 table:['Обратная планка-мост','Ягодицы и руки','Толкай таз вверх, плечи назад.',8,15],
 swim:['Пловец','Спина','Лёжа на животе. Руки и ноги по очереди.',16,40],
 crunch:['Скручивания','Пресс','Поднимай лопатки, не тяни шею руками.',10,20],
 legraise:['Подъём ног лёжа','Низ пресса','Поясница прижата. Тяжело: согни колени.',6,15],
 updown:['Планка вверх и вниз','Пресс и руки','С локтей на ладони и обратно. Таз не качается.',6,14],
 bear:['Медвежья планка','Пресс и ноги','Колени чуть выше пола. Дыши.',15,45,'с'],
 march:['Шаг на месте','Лёгкое','Поднимай колени, руки работают.'],
 stepjack:['Шаг в сторону с руками','Лёгкое','Шагни в сторону, руки вверх. Без прыжка.'],
 jack:['Прыжки «звёздочка»','Прыжки','Приземляйся мягко на носки.'],
 knees:['Бег с высокими коленями','Быстрое','Колени до пояса, корпус прямо.'],
 run:['Бег на месте','Среднее','Лёгкий бег на носках.'],
 butt:['Бег с захлёстом','Среднее','Пятки к ягодицам.'],
 climb:['Альпинист','Быстрое','Плечи над кистями, колени к груди.'],
 climbslow:['Альпинист от дивана','Среднее','Руки на устойчивой опоре. Шагай коленями.'],
 skater:['Конькобежец','Среднее','Шаг в сторону, другая нога уходит назад.'],
 box:['Бокс с тенью','Среднее','Бей по очереди. Стой на мягких ногах.'],
 jumpsquat:['Прыжки из приседа','Быстрое','Приземляйся мягко, сразу в присед.'],
 reach:['Присед и потянуться','Среднее','Вниз в присед, вверх на носки.'],
 burpee:['Бёрпи','Быстрое','Присед, упор, присед, прыжок. Свой темп.'],
 burpstep:['Бёрпи без прыжка','Среднее','Шагай ногами назад и вперёд.'],
 rope:['Скакалка без скакалки','Прыжки','Маленькие мягкие прыжки, крути кистями.'],
 heel:['Пятка вперёд','Лёгкое','Ставь пятку вперёд и сгибай руки.'],
 kick:['Удары ногой вперёд','Среднее','Колено вверх, потом удар. Без рывка.'],
 elbow:['Колено к локтю стоя','Среднее','Подтяни колено и наклонись к нему.'],
 tapback:['Шаг назад с руками','Среднее','Нога назад, руки вперёд. Ритмично.'],
 sidestep:['Шаги в стороны','Лёгкое','Шаг, приставь. Колени мягкие.'],
 punchsquat:['Присед и удар','Среднее','Присел, встал, ударил рукой.'],
 skyp:['Удары вверх','Среднее','По очереди вверх, живот напряжён.'],
 lungejump:['Прыжки в выпаде','Быстрое','Меняй ноги в воздухе, приземляйся мягко.'],
 circles:['Круги руками','Разминка','Плавно и широко.'],
 breathe:['Спокойное дыхание','Заминка','Руки вверх: вдох. Руки вниз: длинный выдох.'],
 fold:['Наклон вниз','Заминка','Колени чуть согнуты, шея расслаблена.']};
const nm=id=>LIB[id][0],unit=id=>LIB[id][5]==='с'?'сек':'раз';
/* лесенки: освоил шаг, приложение даёт следующий, потруднее */
const LAD={sq:['sit','squat','split'],sumo:['sumo'],hips:['sidelift'],kb:['kickback'],step:['stepup'],hin:['hinge','balance'],tab:['table'],sw:['swim'],cr:['crunch','legraise'],ud:['updown'],bear:['bear'],lg:['lunge','split'],push:['pushwall','pushinc','pushknee','push'],br:['bridge','bridge1'],back:['superman'],bd:['birddog'],core:['plank'],side:['sideplank'],abs:['deadbug','bicycle'],sh:['taps','pike'],dips:['dips'],wall:['wallsit'],calf:['calf']};
const ladOf=k=>LAD[k]||[k.slice(2)];
const STD={A:['Всё тело 1','Ноги, грудь, спина и пресс',['sq','push','br','back','core']],B:['Всё тело 2','Ноги, плечи, руки и баланс',['lg','sh','dips','bd','side']],C:['Всё тело 3','Ноги, грудь и пресс',['wall','push','br','abs','calf']],
 U:['Верх тела','Грудь, плечи, руки и спина',['push','sh','dips','sw','ud']],L:['Ноги','Бёдра, ягодицы и икры',['sq','lg','sumo','br','calf','hips']],P:['Пресс и спина','Крепкий живот и ровная осанка',['core','cr','bd','side','back','bear']],G:['Гибкость и баланс','Мягко: для спокойного дня',['hin','bd','kb','tab','back']],Q:['Быстрая','Мало времени: одно за другим',['sq','push','core']]};
const CT=[['Ровное','Спокойный темп без остановок. Можешь говорить фразами, но не петь.'],['Интервалы','Минута быстро, минута шагом. Быстро: говоришь только по одному слову.'],['Круги','30 секунд работы, 30 секунд шагом.'],['Бокс','Удары руками и ногами. 40 секунд работы, 20 секунд шагом.'],['Ноги','Приседы, выпады и ступени в темпе. 40 секунд работы, 20 секунд шагом.'],['Лёгкое','Без прыжков и без спешки. Для первого раза или усталого дня.'],['Короткое','Когда есть только 8 минут.'],['Свой набор','Выбери движения сам. 40 секунд работы, 20 секунд шагом.']];
const CLIB=['jack','stepjack','rope','heel','knees','run','butt','skater','sidestep','tapback','box','skyp','punchsquat','kick','elbow','reach','jumpsquat','lungejump','climb','climbslow','burpee','burpstep'];
const today=()=>new Date().toLocaleDateString('sv'),dk=t=>new Date(t).toLocaleDateString('sv');
const load=()=>{try{return JSON.parse(localStorage.getItem('dom1'))}catch(e){return null}};
const S=Object.assign({on:false,h:172,w:68,weigh:[],pulse:[],test:[],ses:[],sh:[],slot:{},sched:{1:'s',2:'c',4:'s',5:'c',6:'c'},quiet:true,voice:true,mute:false,shl:0,shok:false,own:{s:['sq','push','core'],c:['box','stepjack','reach','tapback']},sets:0},load()||{});
const save=()=>{try{localStorage.setItem('dom1',JSON.stringify(S));return true}catch(e){return false}};
const MN={s:'Стандарт',c:'Кардио'};
const cnt=m=>S.ses.filter(q=>q.m===m&&!q.walk).length;
const rotS=()=>S.ses.filter(q=>q.m==='s'&&'ABC'.includes(q.k)).length,rotC=()=>S.ses.filter(q=>q.m==='c'&&!q.walk&&q.k<3).length;
const daysSet=()=>[...new Set(S.ses.map(q=>q.d))].sort();
const slot=k=>{const L=ladOf(k),q=S.slot[k]=S.slot[k]||{lv:k==='sq'?1:0};q.lv=Math.max(0,Math.min(L.length-1,q.lv));const id=L[q.lv];return {k,id,v:q.v??LIB[id][3],lv:q.lv,top:q.lv===L.length-1}};
const stdKey=()=>'ABC'[rotS()%3];
const stdInfo=k=>k==='X'?['Свой набор','Выбери упражнения сам',S.own.s]:STD[k];
const stdSets=()=>S.sets||(cnt('s')<4?2:3);
const stdList=(k=stdKey())=>stdInfo(k)[2].map(slot);
const stdMin=k=>Math.max(5,Math.round((2.5+stdList(k).length*stdSets()*1.65)/5)*5);
/* кардио: уровень растёт каждые 3 тренировки */
const cLvl=()=>Math.min(6,Math.floor(cnt('c')/3));
const NOJ={rope:'heel',lungejump:'tapback',jack:'stepjack',knees:'box',run:'march',butt:'reach',climb:'climbslow',jumpsquat:'reach',burpee:'burpstep'};
const mv=id=>S.quiet?NOJ[id]||id:id;
function cardio(type,lv=cLvl()){const b=[],add=(id,sec,ph)=>b.push({id:mv(id),sec,ph});
 [['march',40],['circles',30],['stepjack',40],['reach',40]].forEach(x=>add(x[0],x[1],'warm'));
 if(type===0){const M=['march','stepjack','box','skater','reach','run','jack','butt'],n=12+lv*3;for(let i=0;i<n;i++)add(M[i%M.length],50,'work')}
 if(type===1){const M=['burpee','knees','skater','climb','jumpsquat'],n=Math.min(10,5+lv);for(let i=0;i<n;i++){add(M[i%5],60,'work');if(i<n-1)add('march',60,'rest')}}
 if(type===2){const M=['jack','climb','box','reach','knees','skater'],n=12+lv*2;for(let i=0;i<n;i++){add(M[i%6],30,'work');if(i<n-1)add('march',30,'rest')}}
 const mix=(M,n,a,z)=>{for(let i=0;i<n;i++){add(M[i%M.length],a,'work');if(i<n-1&&z)add('march',z,'rest')}};
 if(type===3)mix(['box','punchsquat','skyp','kick','elbow'],10+lv,40,20);
 if(type===4)mix(['reach','tapback','skater','lungejump','punchsquat','sidestep'],10+lv,40,20);
 if(type===5){const M=['sidestep','heel','box','stepjack','tapback','elbow'],n=10+lv;for(let i=0;i<n;i++)add(M[i%6],45,i%3===2?'rest':'work')}
 if(type===6){b.splice(2);mix(['jack','reach','box','tapback','climb','skater','sidestep'],7,40,15)}
 if(type===7)mix(S.own.c.length?S.own.c:['box'],10+lv,40,20);
 if(type===6)b.push({id:'breathe',sec:40,ph:'cool'});else b.push({id:'march',sec:45,ph:'cool'},{id:'fold',sec:30,ph:'cool'},{id:'breathe',sec:45,ph:'cool'});return b}
const sum=b=>b.reduce((a,x)=>a+x.sec,0);
const PH={warm:'Разминка',work:'Работай',rest:'Отдых на ходу',cool:'Заминка'};
/* что сегодня: по дням недели, иначе то, чего давно не было */
function nextMode(d=new Date()){const p=S.sched[d.getDay()];if(p)return p;const l=S.ses.at(-1);return l&&l.m==='s'?'c':'s'}
const QUOTES=[['Десять минут сегодня лучше, чем час когда-нибудь.','начни с малого'],['Дыхание сбилось? Значит, сердце тренируется.','кардио'],['Не нужен зал. Нужен пол и ты.','дом'],['Сегодня легче, чем вчера. Завтра легче, чем сегодня.','выносливость'],['Пропустил день? Просто приходи завтра.','без вины'],['Сильное сердце строится из обычных дней.','здоровье'],['Не сравнивай себя с другими. Сравнивай с собой месяц назад.','прогресс'],['Начни. Остальное сделает привычка.','первый шаг'],['Медленно и чисто лучше, чем быстро и криво.','техника'],['Ты уже здесь. Самое трудное позади.','старт'],['Отдых тоже часть тренировки.','восстановление'],['Одна минута быстрого шага уже считается.','движение']];
let qi=Math.random()*QUOTES.length|0;

/* ---------- звук ---------- */
let actx,stale=false,lastSfx=0,lastWheel=0;document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')stale=true});
function setSess(t){try{const a=navigator.audioSession;if(a&&a.type!==t)a.type=t}catch(e){}}setSess('ambient');
function go(){setSess('playback');return au.play()}
function musicOn(){try{return !au.paused}catch(e){return false}}
function audio(){if(!musicOn())setSess('ambient');if(actx&&stale&&!musicOn()&&actx.state!=='running'){try{actx.close()}catch(e){}actx=null}stale=false;if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)();if(actx.state!=='running')actx.resume();return actx}
/* [нота Гц, начало с, длина с, громкость, форма] — все звуки считаются на месте */
const TONE={tap:[[520,0,.045,.10,'sine']],tab:[[440,0,.05,.10,'sine']],wheel:[[1250,0,.012,.05,'triangle']],open:[[330,0,.09,.09,'sine'],[495,.04,.09,.07,'sine']],close:[[420,0,.07,.08,'sine']],shot:[[900,0,.03,.12,'square']],drop:[[300,0,.12,.12,'sine']],
 set:[[660,0,.10,.26,'sine'],[990,.09,.20,.24,'sine']],count:[[780,0,.09,.30,'sine']],end:[[880,0,.14,.34,'sine'],[1174,.15,.32,.32,'sine']],start:[[392,0,.10,.26,'sine'],[523,.10,.10,.26,'sine'],[784,.20,.28,.28,'sine']],rest:[[660,0,.14,.26,'sine'],[440,.14,.26,.24,'sine']],
 finish:[[523,0,.14,.26,'sine'],[659,.13,.14,.26,'sine'],[784,.26,.14,.26,'sine'],[1046,.39,.5,.28,'sine']],warm:[[392,0,.2,.3,'sine'],[587,.18,.4,.3,'sine']],cold:[[1318,0,.12,.28,'triangle'],[1046,.12,.12,.28,'triangle'],[784,.24,.4,.28,'triangle']]};
function sfx(n){if(n==='wheel'){if(Date.now()-lastWheel<40)return;lastWheel=Date.now()}lastSfx=Date.now();if(S.mute||!TONE[n])return;try{const c=audio(),t=c.currentTime+.01;TONE[n].forEach(([f,a,l,v,w])=>{const o=c.createOscillator(),g=c.createGain();o.type=w;o.frequency.value=f;g.gain.setValueAtTime(0,t+a);g.gain.linearRampToValueAtTime(v,t+a+.008);g.gain.exponentialRampToValueAtTime(.0001,t+a+l);o.connect(g).connect(c.destination);o.start(t+a);o.stop(t+a+l+.02)})}catch(e){}}
let ruV;function say(t){if(!S.voice||S.mute||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ru-RU';ruV=ruV||speechSynthesis.getVoices().find(v=>v.lang.startsWith('ru'));if(ruV)u.voice=ruV;u.rate=1.02;speechSynthesis.speak(u)}catch(e){}}
document.addEventListener('click',e=>{const t=e.target.closest?.('button,[role=button],label.btn');if(t&&Date.now()-lastSfx>80)sfx(t.closest('nav')?'tab':t.hasAttribute('data-c')?'close':'tap')});
const buzz=p=>{navigator.vibrate?.(p)};
['pointerdown','touchend','click'].forEach(n=>document.addEventListener(n,()=>{try{audio()}catch(e){}},{passive:true,capture:true}));

/* ---------- экраны ---------- */
let tab=0,loops=[];
const stop=()=>{loops.forEach(f=>f());loops=[]};
const every=(f,ms)=>{const i=setInterval(f,ms);loops.push(()=>clearInterval(i))};
const raf=f=>{let id,live=true;const g=t=>{if(!live)return;f(t);id=requestAnimationFrame(g)};id=requestAnimationFrame(g);loops.push(()=>{live=false;cancelAnimationFrame(id)})};
const mode=m=>{app.dataset.mode=m};
const fig=(id,m,live=1,cls='')=>`<canvas class="fg ${cls}" data-fig="${id}" data-m="${m}" ${live?'data-live':''} role="img" aria-label="${nm(id)}"></canvas>`;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function paint(c,t){const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const k=Math.min(3,devicePixelRatio||1),W=Math.round(w*k),H=Math.round(h*k);if(c.width!==W||c.height!==H){c.width=W;c.height=H}const g=c.getContext('2d');g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,w,h);drawFig(g,w,h,c.dataset.fig,t,{mode:c.dataset.m,pitch:h<110?2.3:1.85,pad:+(c.dataset.pad||(h<110?8:14)),ground:h>=110})}
const figs=()=>requestAnimationFrame(()=>document.querySelectorAll('.fg:not([data-live])').forEach(c=>paint(c,null)));
let frameAt=0;(function tick(t){requestAnimationFrame(tick);if(t-frameAt<30||document.hidden)return;frameAt=t;const sh=document.querySelector('.sheet');document.querySelectorAll('.fg[data-live]').forEach(c=>{if(sh&&!c.closest('.sheet'))return;if(calm&&c.dataset.done===c.dataset.fig)return;c.dataset.done=c.dataset.fig;paint(c,calm?null:c.dataset.hold?+c.dataset.hold:t)})})(0);
const TABS=[['home','Сегодня'],['chart','Прогресс'],['music','Музыка'],['drop','Душ']];
function view(html,{nav=true,light=false,calm:c=false}={}){stop();app.classList.toggle('light',light);$('#view')?.remove();$('nav')?.remove();document.querySelectorAll('.sheet').forEach(e=>e.remove());
 const v=document.createElement('div');v.id='view';if(!nav)v.className='full';if(c)v.style.animation='none';const key=nav?'t'+tab:'f';if(!c&&window.lastKey!==key)v.classList.add('enter');window.lastKey=c?window.lastKey:key;v.innerHTML=html;app.appendChild(v);
 if(nav){const n=document.createElement('nav');n.className='glass';n.style.position='absolute';n.innerHTML=`<span class="lens" style="transform:translateX(${(window.lastTab??tab)*100}%)"></span>`+TABS.map((t,i)=>`<button class="${i===tab?'on':''}" data-t="${i}">${ic(t[0])}${t[1]}</button>`).join('');app.appendChild(n);
  requestAnimationFrame(()=>requestAnimationFrame(()=>n.querySelector('.lens').style.transform=`translateX(${tab*100}%)`));window.lastTab=tab;
  n.querySelectorAll('button').forEach(b=>b.onclick=()=>{tab=+b.dataset.t;[home,progress,music,shower][tab]()})}
 figs();return v}
function sheet(html,init){const s=document.createElement('div');s.className='sheet';s.innerHTML=`<div class="glass">${html}</div>`;app.appendChild(s);if(Date.now()-lastSfx>80)sfx('open');s.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>s.remove());init&&init(s);figs();return s}
const plr=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?b:c;
const dshort=d=>d?new Date(d+'T12:00').toLocaleDateString('ru',{day:'numeric',month:'short'}).replace('.',''):'';
const cap=s=>s[0].toUpperCase()+s.slice(1);
const pickNum=(title,o,cb)=>{let v=o.val;const f=x=>o.fix?x.toFixed(o.fix):x;return sheet(`<div style="text-align:center"><h2>${title}</h2>${o.note?`<p class="mut" style="font-size:13px;margin-top:8px;line-height:1.5">${o.note}</p>`:''}<div id="dv" style="color:var(--lime);margin:16px 0">${dots(f(v),64,false)}</div><div class="hr" id="r"></div><button class="btn solid" id="ok" style="margin-top:14px">${o.ok||'Сохранить'}</button><button class="btn" data-c>Отмена</button></div>`,s=>{ruler(s.querySelector('#r'),{...o,color:'#FFE3A0',onChange:x=>{v=x;s.querySelector('#dv').innerHTML=dots(f(x),64,false)}});s.querySelector('#ok').onclick=()=>{s.remove();cb(v)}})};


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

/* ---------- первый вход ---------- */
function onboard(step){mode('s');const T=[['Какой у тебя рост?','сантиметры'],['Сколько ты весишь?','килограммы']][step];
 if(step===2){view(`<div class="col ob"><div><h2 style="margin-top:26px">Сколько раз ты отожмёшься от пола?</h2><p class="mut" style="margin-top:8px;font-size:14px">Подряд, без остановки. Так я выберу подходящие упражнения.</p></div>${fig('push','s',1,'big')}<div class="col" style="gap:8px">${[['Пока ни разу',0],['1–5 раз',1],['6–10 раз',2],['Больше 10',3]].map(x=>`<button class="glass btn" data-p="${x[1]}" style="height:54px">${x[0]}</button>`).join('')}</div></div>`,{nav:false});
  document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{S.slot.push={lv:+b.dataset.p};save();onboard(3)});return}
 if(step===3){view(`<div class="col ob"><div><h2 style="margin-top:26px">Сначала важное</h2></div><div class="stg grow" style="font-size:14px"><span>Если у тебя болезнь сердца, высокое давление, боль в груди, обмороки или травма, сначала спроси врача.</span><span>Боль в груди, сильное головокружение или одышка, которая не проходит: остановись. Если не проходит, вызывай скорую.</span><span>Начинай легко. Первые две недели ты просто привыкаешь.</span></div><button class="btn fire" id="go">Понятно, поехали</button></div>`,{nav:false});$('#go').onclick=()=>{S.on=true;save();home()};return}
 const h=step===0;view(`<div class="col ob"><div><h2 style="margin-top:26px">${T[0]}</h2><p class="mut" style="margin-top:8px;font-size:14px">Тяни линейку. Потом можно поменять.</p></div><div><div style="color:var(--lime)" id="bv"></div><div class="mut" style="margin-top:10px">${T[1]}</div></div><div class="hr" id="r" aria-label="Линейка"></div><button class="btn fire" id="go">Дальше</button></div>`,{nav:false});
 const show=x=>$('#bv').innerHTML=dots(h?x:x.toFixed(1),84);show(h?S.h:S.w);ruler($('#r'),{min:h?140:35,max:h?210:150,step:h?1:.5,val:h?S.h:S.w,color:'#FFE3A0',onChange:x=>{h?S.h=x:S.w=x;show(x)}});$('#go').onclick=()=>{save();if(S.on&&!h)return home();onboard(step+1)}}

/* ---------- сегодня ---------- */
const modesOn=k=>{const o={s:0,c:0};S.ses.forEach(q=>{if(q.d===k)o[q.m]=1});return o.s&&o.c?'sc':o.s?'s':o.c?'c':''};
function streak(){const wk=d=>{const t=new Date(d);t.setHours(12);t.setDate(t.getDate()-(t.getDay()+6)%7);return t.toLocaleDateString('sv')};const have=new Set(S.ses.map(q=>wk(q.d+'T12:00')));let d=new Date(),n=0;if(!have.has(wk(d)))d.setDate(d.getDate()-7);while(have.has(wk(d))){n++;d.setDate(d.getDate()-7)}return n}
const monday=(o=0)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7+o*7);return d};
const weekMin=(m,o=0)=>{const a=dk(monday(o)),z=dk(monday(o+1));return S.ses.filter(q=>q.m===m&&q.d>=a&&q.d<z).reduce((x,q)=>x+q.min,0)};
const HEROS=[['squat','s'],['knees','c'],['push','s'],['jack','c'],['birddog','s'],['box','c'],['lunge','s'],['climb','c'],['bridge','s'],['burpee','c']];let hi_=Math.random()*HEROS.length|0;
function home(){tab=0;mode('s');const now=new Date(),dow=(now.getDay()+6)%7,m=nextMode(),k=today(),did=modesOn(k),names=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],pa=W&&!W.over;
 const week=names.map((n,i)=>{const d=monday();d.setDate(d.getDate()+i);const key=dk(d),on=modesOn(key),pl=S.sched[(i+1)%7],sh=S.sh.some(q=>q.d===key);return `<div class="${on?'did m-'+on:pl?'plan p-'+pl:''} ${i===dow?'now':''}">${n}<span>${on?ic('check'):dots(d.getDate(),11,false)}</span>${sh?'<u></u>':''}</div>`}).join('');
 const [hf,hm]=HEROS[hi_%HEROS.length],std=stdList(),ct=rotC()%3,cb=cardio(ct),mins=weekMin('c');
 view(`<div class="row sb top"><div class="date">${dots(now.getDate(),46,false)}<div><b>${now.toLocaleDateString('ru',{weekday:'long'})}</b><span class="mut">${now.toLocaleDateString('ru',{day:'numeric',month:'long'}).split(' ')[1]}</span></div></div><button class="glass round" id="me" aria-label="Рост и вес">${ic('user')}</button></div>
 <div class="hero dot" data-hm="${hm}"><canvas class="fg" data-live data-fig="${hf}" data-m="${hm}" data-pad="92" id="hf" aria-hidden="true"></canvas><button class="t" id="q" aria-label="Другая фраза"><h1>${QUOTES[qi][0]}</h1><span>${QUOTES[qi][1]}</span></button></div>
 <div class="week" role="button" tabindex="0" aria-label="Изменить дни">${week}</div><div class="lgd"><span class="l-s">Стандарт</span><span class="l-c">Кардио</span><span class="l-i">Душ</span><button class="swap" id="mydays">Изменить дни</button></div>
 ${pa?`<div class="glass paused"><div><b>Тренировка на паузе</b><span class="mut">${W.name} · ${mmss(elapsed())}</span></div><div class="row" style="gap:8px;margin-top:12px"><button class="btn solid" id="cont">Продолжить</button><button class="glass btn" id="stopw">Закончить</button></div></div>`:`<div class="glass slide" id="sl"><span>${did?'Проведи, чтобы начать ещё одну':'Проведи, чтобы начать'}</span><b class="fire" role="button" tabindex="0" aria-label="Начать тренировку">${ic('arrow')}</b></div>`}
 <div class="grid2" style="margin-top:14px"><div class="glass tile">Недель подряд<div style="color:var(--sun)">${dots(String(streak()).padStart(2,'0'),50)}</div></div><div class="glass tile">Кардио за неделю, мин<div style="color:#FF6A5E">${dots(mins,50)}</div></div></div>
 <button class="glass shcard" id="shc"><i>${ic('drop')}</i><span><b>Контрастный душ</b><span class="mut">${S.sh.some(q=>q.d===k)?'Сегодня сделал':SHL[S.shl].n+' · '+Math.round(shTotal(S.shl)/60)+' мин'}</span></span>${ic('arrow')}</button>
 <h2 style="margin:26px 0 12px">Что внутри</h2>
 <div class="twin"><button class="${m==='s'?'on':''}" data-md="s">Стандарт</button><button class="${m==='c'?'on':''}" data-md="c">Кардио</button></div><div id="inside"></div><button class="glass btn" id="other" style="margin-top:12px">Выбрать другую тренировку</button>`);
 const inside=x=>{document.querySelectorAll('[data-md]').forEach(b=>b.classList.toggle('on',b.dataset.md===x));$('#inside').innerHTML=x==='s'?`<p class="dname">${STD[stdKey()][0]} · ${STD[stdKey()][1].toLowerCase()} · около ${stdMin()} мин</p><div class="col">${std.map(e=>row(e.id,'s',`${stdSets()} × ${e.v} ${unit(e.id)}`)).join('')}</div>`:`<p class="dname">${CT[ct][0]} · ${Math.round(sum(cb)/60)} мин</p><div class="col">${[...new Set(cb.filter(b=>b.ph==='work').map(b=>b.id))].map(id=>row(id,'c',cb.find(b=>b.id===id&&b.ph==='work').sec+' сек')).join('')}</div>`;document.querySelectorAll('#inside [data-ex]').forEach(b=>b.onclick=()=>info(b.dataset.ex,x));$('#other').onclick=()=>pa?leaveFirst():x==='s'?stdPick():cardioPick();figs()};
 inside(m);document.querySelectorAll('[data-md]').forEach(b=>b.onclick=()=>inside(b.dataset.md));
 every(()=>{const c=$('#hf');if(!c)return;c.classList.add('out');setTimeout(()=>{hi_++;const [a,b]=HEROS[hi_%HEROS.length];c.dataset.fig=a;c.dataset.m=b;c.parentNode.dataset.hm=b;c.classList.remove('out')},450)},7000);
 $('#q').onclick=()=>{const q=$('#q');q.classList.add('out');setTimeout(()=>{qi=(qi+1)%QUOTES.length;q.innerHTML=`<h1>${QUOTES[qi][0]}</h1><span>${QUOTES[qi][1]}</span>`;q.classList.remove('out')},350)};
 $('#me').onclick=()=>onboard(0);$('#mydays').onclick=$('.week').onclick=daysSheet;$('#shc').onclick=shower;
 if(pa){$('#cont').onclick=()=>{unpause();train()};$('#stopw').onclick=endNow;return}
 const sl=$('#sl'),kn=sl.querySelector('b');let x0=null,dx=0;kn.onpointerdown=e=>{x0=e.clientX;kn.setPointerCapture(e.pointerId);kn.style.transition='none'};kn.onpointermove=e=>{if(x0==null)return;dx=Math.max(0,Math.min(sl.clientWidth-70,e.clientX-x0));kn.style.transform=`translateX(${dx}px)`};
 kn.onpointerup=kn.onpointercancel=()=>{x0=null;kn.style.transition='transform .3s';if(dx>sl.clientWidth*.55){sfx('start');choose()}kn.style.transform='';dx=0};kn.onkeydown=e=>{if(e.key==='Enter')choose()}}
const row=(id,m,r)=>`<button class="glass list ex" data-ex="${id}">${fig(id,m,0)}<span style="flex:1"><b>${nm(id)}</b><span class="mut">${LIB[id][1]}</span></span><span class="mut rt">${r}</span></button>`;
function info(id,m){sheet(`${fig(id,m,1,'big')}<h2>${nm(id)}</h2><p class="mut" style="font-size:14px;margin:8px 0 16px;line-height:1.5">${LIB[id][1]}. ${LIB[id][2]}</p><button class="btn solid" data-c>Понятно</button>`)}
const leaveFirst=()=>sheet('<h2>Сначала закончи начатую</h2><p class="mut" style="font-size:14px;margin:10px 0 16px;line-height:1.5">У тебя тренировка на паузе. Продолжи её или закончи, потом выбери новую.</p><button class="btn solid" data-c>Понятно</button>');
function daysSheet(){const N=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];let p={...S.sched};sheet(`<h2>Мои дни</h2><p class="mut" style="font-size:13px;margin:8px 0 14px;line-height:1.5">Нажимай на день: жёлтый это стандарт, красный это кардио, пустой это отдых.</p><div class="wd">${N.map((n,i)=>`<button data-d="${(i+1)%7}">${n}</button>`).join('')}</div><p class="mut" id="dh" style="font-size:13px;margin:12px 0;min-height:40px;line-height:1.5"></p><button class="btn solid" id="ok">Сохранить</button><button class="btn" data-c>Отмена</button>`,s=>{const dr=()=>{let a=0,b=0;s.querySelectorAll('[data-d]').forEach(x=>{const v=p[x.dataset.d]||'';x.dataset.v=v;x.setAttribute('aria-label',x.textContent+': '+(MN[v]||'отдых'));a+=v==='s';b+=v==='c'});s.querySelector('#dh').textContent=a+b>6?'Оставь хотя бы один день отдыха.':a<2?'Для здоровья нужно минимум 2 стандартных дня в неделю.':b<2?'Для выносливости добавь ещё день кардио.':`Стандарт: ${a}, кардио: ${b}. Хорошая неделя.`};
  s.querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>{const v=p[x.dataset.d];if(!v)p[x.dataset.d]='s';else if(v==='s')p[x.dataset.d]='c';else delete p[x.dataset.d];dr()});s.querySelector('#ok').onclick=()=>{S.sched=p;save();s.remove();home()};dr()})}

/* ---------- выбор: стандарт или кардио ---------- */
function choose(){const m=nextMode(),ct=rotC()%3;sheet(`<h2>Что сегодня?</h2><div class="pick2"><button class="pk s" data-go="s">${m==='s'?'<em>по плану</em>':''}${fig('squat','s')}<b>Стандарт</b><span>Сила и всё тело</span><span>около ${stdMin()} мин</span></button><button class="pk c" data-go="c">${m==='c'?'<em>по плану</em>':''}${fig('knees','c')}<b>Кардио</b><span>Сердце и дыхание</span><span>${Math.round(sum(cardio(ct))/60)} мин</span></button></div><button class="glass btn" id="wk" style="height:52px">Я гулял или бегал на улице</button><button class="btn" data-c>Отмена</button>`,s=>{
 s.querySelector('[data-go=s]').onclick=()=>{s.remove();stdPick()};s.querySelector('[data-go=c]').onclick=()=>{s.remove();cardioPick()};s.querySelector('#wk').onclick=()=>{s.remove();walk()}})}
function walk(){pickNum('Сколько минут?',{min:5,max:180,step:5,val:30,note:'Быстрая ходьба и бег тоже считаются в кардио.',ok:'Записать'},v=>{S.ses.push({t:Date.now(),d:today(),m:'c',name:'Прогулка или бег',min:v,walk:1});save();sfx('set');home()})}
/* общий экран выбора: слева список тренировок, ниже что внутри */
function picker(md,list,cur,draw,start){mode(md);const s=sheet('<div class="pkr" id="cp"></div>'),b=s.querySelector('#cp');let k=cur;const dr=()=>{const y=b.querySelector('.opts')?.scrollLeft||0,q=draw(k);b.innerHTML=`<h2>${MN[md]}</h2><div class="opts">${list.map(o=>`<button class="op ${o.k===k?'on':''}" data-k="${o.k}">${o.k===cur?'<em>по плану</em>':''}${fig(o.f,md,0)}<b>${o.n}</b><span>${o.t} мин</span></button>`).join('')}</div>${q.html}<button class="btn fire" id="gs" style="margin-top:12px" ${q.ok===false?'disabled':''}>Начать</button><button class="btn" id="cx">Назад</button>`;
  const O=b.querySelector('.opts');O.scrollLeft=y;const on=O.querySelector('.on');if(on&&(on.offsetLeft<O.scrollLeft||on.offsetLeft+on.offsetWidth>O.scrollLeft+O.clientWidth))O.scrollLeft=on.offsetLeft-20;
  b.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{k=typeof cur==='number'?+x.dataset.k:x.dataset.k;dr()});b.querySelectorAll('[data-ex]').forEach(x=>x.onclick=()=>info(x.dataset.ex,md));b.querySelector('#gs').onclick=()=>{s.remove();start(k)};b.querySelector('#cx').onclick=()=>{s.remove();mode('s');choose()};q.bind&&q.bind(b,dr);figs()};dr()}
const mini=(ids,md)=>`<div class="strip">${ids.map(i=>`<button data-ex="${i}">${fig(i,md,0)}<span>${nm(i)}</span></button>`).join('')}</div>`;
/* свой набор: отметь галочками */
function ownPick(md,done){let P=[...S.own[md]];const all=md==='c'?CLIB.map(id=>[id,id]):[...Object.keys(LAD).map(k=>[k,slot(k).id])];const s=sheet(`<h2>Свой набор</h2><p class="mut" style="font-size:13px;margin:8px 0 12px;line-height:1.5">Нажми на то, что хочешь делать. Порядок такой, как нажимал.</p><div class="own">${all.map(([k,id])=>`<button data-o="${k}">${fig(id,md,0)}<span>${nm(id)}</span><i></i></button>`).join('')}</div><button class="btn fire" id="ok"></button><button class="btn" data-c>Отмена</button>`),dr=()=>{s.querySelectorAll('[data-o]').forEach(b=>{const n=P.indexOf(b.dataset.o);b.classList.toggle('on',n>=0);b.setAttribute('aria-pressed',n>=0);b.querySelector('i').textContent=n>=0?n+1:''});const o=s.querySelector('#ok');o.disabled=!P.length;o.textContent=P.length?`Сохранить, ${P.length} ${plr(P.length,'упражнение','упражнения','упражнений')}`:'Выбери хотя бы одно'};
 s.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const k=b.dataset.o,n=P.indexOf(k);n>=0?P.splice(n,1):P.push(k);dr()});s.querySelector('#ok').onclick=()=>{S.own[md]=P;save();s.remove();done()};dr()}
function stdPick(){const f={A:'squat',B:'lunge',C:'wallsit',U:'push',L:'sumo',P:'plank',G:'balance',Q:'pushknee',X:'superman'};picker('s',Object.keys(f).map(k=>({k,n:stdInfo(k)[0],t:stdMin(k),f:f[k]})),stdKey(),k=>{const L=stdList(k);return {ok:!!L.length,html:`<p class="pd1"><b>${stdInfo(k)[1]}</b>${'ABC'.includes(k)?`<br><span class="mut">1, 2 и 3 это разные тренировки. Они идут по очереди, чтобы работало всё тело.</span>`:''}</p>${mini(L.map(e=>e.id),'s')}<div class="glass stpr"><span><b>Подходов</b><span class="mut">в каждом упражнении</span></span><button data-n="-1" aria-label="Меньше">−</button><b>${stdSets()}</b><button data-n="1" aria-label="Больше">+</button></div>${k==='X'?'<button class="glass btn" id="ow" style="height:52px;margin-top:10px">Изменить набор</button>':''}`,bind:(b,dr)=>{b.querySelectorAll('[data-n]').forEach(x=>x.onclick=()=>{S.sets=Math.max(1,Math.min(5,stdSets()+ +x.dataset.n));save();dr()});const o=b.querySelector('#ow');if(o)o.onclick=()=>ownPick('s',dr)}}},k=>begin('s',k))}
function cardioPick(){const f=['sidestep','burpee','jack','box','skater','heel','knees','elbow'];picker('c',CT.map((c,k)=>({k,n:c[0],t:Math.round(sum(cardio(k))/60),f:f[k]})),rotC()%3,k=>{const ids=[...new Set(cardio(k).filter(x=>x.ph==='work').map(x=>x.id))];return {html:`<p class="pd1">${CT[k][1]} <span class="mut">Уровень ${cLvl()+1}.</span></p>${mini(ids,'c')}<button class="glass tog" id="qt" role="switch" aria-checked="${S.quiet}"><span><b>Без прыжков</b><span class="mut">тихо для соседей и мягко для коленей</span></span><i></i></button>${k===7?'<button class="glass btn" id="ow" style="height:52px;margin-top:10px">Изменить набор</button>':''}`,bind:(b,dr)=>{b.querySelector('#qt').onclick=()=>{S.quiet=!S.quiet;save();dr()};const o=b.querySelector('#ow');if(o)o.onclick=()=>ownPick('c',dr)}}},k=>begin('c',k))}

/* ---------- тренировка ---------- */
let W=null,lock=null;
async function awake(on){try{if(on){if(!lock){lock=await navigator.wakeLock?.request('screen')||null;lock?.addEventListener('release',()=>lock=null)}}else{await lock?.release();lock=null}}catch(e){}}
const elapsed=()=>((W.pa||Date.now())-W.t0-W.paused)/1000;
const unpause=()=>{if(W.pa){W.paused+=Date.now()-W.pa;W.pa=null}W.left=false};
const keepW=()=>{try{W&&!W.over?localStorage.setItem('dom1w',JSON.stringify({...W,seen:Date.now()})):localStorage.removeItem('dom1w')}catch(e){}};
let hid=0,hday='';document.addEventListener('visibilitychange',()=>{if(document.hidden){hid=Date.now();hday=today();keepW()}else{if(hday&&hday!==today()&&!document.querySelector('.sheet')){if($('#q')&&tab===0)home();else if($('#mon'))progress();else if($('.shh'))shower()}if(W&&!W.over&&$('.wo')){if(!W.pa&&hid&&W.stage==='tl'&&Date.now()-hid>60000)W.paused+=Date.now()-hid;awake(true)}if(R)awake(true)}});
function begin(m,k){const t0=Date.now()+(m==='c'?3000:0);if(m==='s'){const key=k||stdKey(),L=stdList(key),n=stdSets();W={m,k:key,name:stdInfo(key)[0],t0,paused:0,pa:null,shift:0,stage:'tl',i:0,rest:0,tl:[{id:'march',sec:40,ph:'warm'},{id:'circles',sec:40,ph:'warm'},{id:'reach',sec:40,ph:'warm'}],ex:L.map(e=>({k:e.k,id:e.id,sets:Array.from({length:n},()=>({r:e.v,done:false}))}))}}
 else W={m,k,name:'Кардио: '+CT[k][0].toLowerCase(),t0,paused:0,pa:null,shift:0,stage:'tl',lvl:cLvl()+1,tl:cardio(k)};
 sfx('start');train()}
function train(){mode(W.m);keepW();awake(true);W.stage==='tl'?timeline():workout()}
/* лента с таймером: разминка и всё кардио */
function where(){let t=Math.max(0,elapsed()+W.shift),i=0;while(i<W.tl.length&&t>=W.tl[i].sec){t-=W.tl[i].sec;i++}return {i,in:t}}
function timeline(){const std=W.m==='s';view(`<div class="row sb"><button class="glass round" id="x" aria-label="Выйти">${ic('x')}</button><div class="tleft"><span class="mut">осталось</span><b id="tl"></b></div><button class="glass round" id="pa" aria-label="Пауза">${ic(W.pa?'play':'pause')}</button></div>
 <div class="tbar">${W.tl.map(b=>`<i class="p-${b.ph}" style="flex:${b.sec}"><u></u></i>`).join('')}</div><div class="stage"><canvas class="fg" data-live data-fig="${W.tl[0].id}" data-m="${W.m}" id="sf"></canvas></div>
 <div class="ctx"><span id="ph" class="phs"></span><h2 id="nm"></h2><p class="mut" id="tp"></p></div><div id="cd" class="cd"></div>
 <div class="glass ctrl"><button id="pv" aria-label="Назад">${ic('prev')}</button><button class="do" id="do"><span>${std?'Пропустить разминку':'Дальше'}</span></button><button id="nx" aria-label="Следующее">${ic('next')}</button></div>`,{nav:false});
 $('#view').classList.add('wo','tlv');let cur=-1,tk=0;
 const jump=d=>{const w=where();W.shift+=d>0?W.tl[w.i].sec-w.in+.01:-(w.in+(w.in<3&&w.i?W.tl[w.i-1].sec:0));keepW();up()};
 const up=()=>{if(!W||!$('.tlv'))return;const w=where();if(w.i>=W.tl.length){if(std){W.stage='sets';sfx('end');keepW();return workout()}return finish()}
  const b=W.tl[w.i],left=b.sec-w.in,n=Math.ceil(left);if(cur!==w.i){const first=cur<0;cur=w.i;const c=$('#sf');c.dataset.fig=b.id;$('#ph').textContent=PH[b.ph];$('#nm').textContent=nm(b.id);$('#tp').textContent=LIB[b.id][2];$('#view').dataset.ph=b.ph;
    if(!first||elapsed()<4){if(!first)sfx(b.ph==='rest'||b.ph==='cool'?'rest':'end');buzz(b.ph==='work'?[80,60,80]:60);say((b.ph==='rest'?'Отдых. ':'')+nm(b.id).replace(/[«»]/g,''))}keepW()}
  $('#cd').innerHTML=dots(mmss(n),78,false);$('#cd').classList.toggle('hot',n<=3&&!W.pa);if(n<=3&&n>0&&n!==tk&&!W.pa){tk=n;sfx('count')}if(n>3)tk=0;
  document.querySelectorAll('.tbar u').forEach((u,i)=>u.style.transform=`scaleX(${i<w.i?1:i===w.i?w.in/b.sec:0})`);$('#tl').textContent=mmss(Math.max(0,sum(W.tl)-elapsed()-W.shift))};
 up();every(up,200);$('#pa').onclick=()=>{if(W.pa)unpause();else W.pa=Date.now();keepW();$('#pa').innerHTML=ic(W.pa?'play':'pause');$('#view').classList.toggle('isp',!!W.pa)};$('#view').classList.toggle('isp',!!W.pa);
 $('#do').onclick=()=>{if(std){W.shift+=1e4;up()}else jump(1)};$('#nx').onclick=()=>jump(1);$('#pv').onclick=()=>jump(-1);$('#x').onclick=leave}
function leave(){sheet(`<div style="text-align:center"><h2>Выйти из тренировки?</h2><p class="mut" style="font-size:14px;margin:8px 0 18px;line-height:1.5">Можно закончить сейчас или вернуться позже сегодня.</p><button class="btn solid" id="fin">Закончить тренировку</button><button class="glass btn" id="ps" style="margin-top:10px">Пауза, вернусь позже</button><button class="btn" data-c>Остаться</button></div>`,s=>{s.querySelector('#fin').onclick=()=>{s.remove();endNow()};s.querySelector('#ps').onclick=()=>{s.remove();if(!W.pa)W.pa=Date.now();W.left=true;keepW();awake(false);home()}})}
/* случайно зашёл и вышел: в историю ничего не пишем */
const worth=()=>W.m==='s'?W.ex.some(e=>e.sets.some(q=>q.done)):Math.min(sum(W.tl),elapsed())>=120;
function endNow(){if(worth())finish();else{W.over=true;keepW();W=null;awake(false);home()}}
function workout(){keepW();mode('s');const keep=$('.setsv')?$('#view').scrollTop:0,e=W.ex[W.i],sets=e.sets,cur=sets.findIndex(s=>!s.done),sec=LIB[e.id][5]==='с',L=ladOf(e.k),lv=L.indexOf(e.id),prev=[...S.ses].reverse().flatMap(q=>q.ex||[]).find(x=>x[0]===e.id);
 view(`<div class="row sb"><button class="glass round" id="x" aria-label="Выйти">${ic('x')}</button><div id="clk">${dots(mmss(elapsed()),30)}</div><button class="glass round" id="pa" aria-label="Пауза">${ic(W.pa?'play':'pause')}</button></div>
 <div class="bars">${W.ex.map((_,i)=>`<i class="${i<=W.i?'on':''}"></i>`).join('')}</div><div class="stage">${fig(e.id,'s')}</div>
 <h2>${nm(e.id)}</h2><p class="tip">${LIB[e.id][2]}</p>
 <p class="goal"><b>${sets.length} × ${LIB[e.id][3]}–${LIB[e.id][4]} ${unit(e.id)}</b>${prev?'Прошлый раз: '+prev[1].join(', ')+' '+unit(e.id):'Первый раз: делай медленно и чисто.'}</p>
 ${L.length>1&&!sets.some(q=>q.done)?`<div class="ez"><button ${lv?'':'disabled'} data-lv="-1">Проще</button><span>${L.map((_,i)=>`<i class="${i<=lv?'on':''}"></i>`).join('')}</span><button ${lv<L.length-1?'':'disabled'} data-lv="1">Сложнее</button></div>`:''}
 <div class="col" style="gap:8px">${sets.map((s,j)=>`<div class="set two ${j===cur?'cur':''}"><span>${j+1}</span><button data-r="${j}" aria-label="Изменить">${s.r} ${unit(e.id)}</button><button class="${s.done?'ok':''}" data-d="${j}" aria-label="Подход ${j+1} сделан">${ic('check')}</button></div>`).join('')}</div>
 <div class="glass ctrl"><button id="pv" aria-label="Предыдущее упражнение">${ic('prev')}</button><button class="do ${cur<0?'fire':''}" id="do"><i></i><span>${cur<0?(W.i<W.ex.length-1?'Дальше':'Финиш'):sec?'Старт '+sets[cur].r+' сек':'Сделал'}</span></button><button id="nx" aria-label="Следующее упражнение">${ic('next')}</button></div>`,{nav:false,calm:!!$('.setsv')});
 $('#view').classList.add('wo','setsv');$('#view').scrollTop=keep;every(()=>{$('#clk').innerHTML=dots(mmss(elapsed()),30)},500);
 const done=j=>{sets[j].done=!sets[j].done;const was=sets[j].done;if(was){sfx('set');buzz(20)}workout();if(was&&!(W.i===W.ex.length-1&&sets.every(q=>q.done)))rest()};
 const go_=d=>{const n=W.i+d;if(n<0)return;if(n>=W.ex.length)return endNow();W.i=n;workout()};
 document.querySelectorAll('#do,[data-d]').forEach(b=>{const h=document.createElement('input');h.type='checkbox';h.setAttribute('switch','');h.className='hap';h.tabIndex=-1;h.setAttribute('aria-hidden','true');b.appendChild(h)});
 document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>done(+b.dataset.d));document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const j=+b.dataset.r;pickNum(sec?'Сколько секунд?':'Сколько раз?',{min:sec?5:1,max:sec?300:60,step:sec?5:1,val:sets[j].r,ok:'Готово'},v=>{sets[j].r=v;sets.forEach((q,i)=>{if(i>j&&!q.done)q.r=v});workout()})});
 document.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{const n=lv+ +b.dataset.lv;S.slot[e.k]={lv:n};e.id=L[n];e.sets.forEach(q=>q.r=LIB[e.id][3]);save();workout()});
 $('#pa').onclick=()=>{if(W.pa)unpause();else W.pa=Date.now();workout()};$('#x').onclick=leave;$('#pv').onclick=()=>go_(-1);$('#nx').onclick=()=>go_(1);let busy=false;$('#do').onclick=ev=>{if(cur<0)return go_(1);if(busy)return;if(sec)return hold(cur,()=>done(cur));busy=true;const b=ev.currentTarget;b.classList.add('filling');setTimeout(()=>{if(b.isConnected)done(cur)},450)}}
function ringSheet(title,total,{end=0,extra='',onEnd,onDone,btn='Дальше',lead=0}){let fin=end||Date.now()+(total+lead)*1000,rang=false,tk=0;const s=sheet(`<div style="text-align:center"><h2>${title}</h2><canvas id="ring" width="520" height="520" style="width:240px;height:240px;margin:8px auto;display:block"></canvas>${extra}<button class="btn solid" id="rd">${btn}</button></div>`),c=s.querySelector('#ring'),g=c.getContext('2d'),A=ACC[app.dataset.mode]||ACC.s,rgb=A.join(',');
 const draw=()=>{if(!s.isConnected)return;let left=Math.max(0,(fin-Date.now())/1000);const pre=left>total;if(pre)left-=total;const on=Math.round(Math.min(1,left/(pre?lead:total))*60);g.clearRect(0,0,520,520);for(let i=0;i<60;i++){const a=i/60*6.2832-1.5708;g.fillStyle=i<on?(pre?'rgba(246,243,239,.8)':`rgb(${rgb})`):'rgba(255,255,255,.13)';g.beginPath();g.arc(260+Math.cos(a)*235,260+Math.sin(a)*235,i<on?9:6,0,7);g.fill()}
  const t=pre?String(Math.ceil(left)):mmss(Math.ceil(left));let x=0;const cells=[];for(const ch of t){const gl=F[ch].split(',');gl.forEach((r,y)=>[...r].forEach((b,i)=>b==='1'&&cells.push([x+i,y])));x+=gl[0].length+1}const u=pre?30:330/(x-1),x0=260-(x-1)*u/2;g.fillStyle='#F6F3EF';cells.forEach(([i,y])=>{g.beginPath();g.arc(x0+(i+.5)*u,260-3.5*u+(y+.5)*u,u*.43,0,7);g.fill()});
  const n=Math.ceil(left);if(n>0&&n<=3&&n!==tk){tk=n;sfx('count');buzz(30)}if(n>3)tk=0;if(!pre&&left===0&&!rang){rang=true;sfx('end');buzz([200,80,200]);onEnd&&onEnd(s)}};
 draw();const iv=setInterval(()=>s.isConnected?draw():clearInterval(iv),200);s.querySelector('#rd').onclick=()=>{s.remove();onDone&&onDone(Math.max(0,Math.round(total-Math.max(0,(fin-Date.now())/1000))))};return {s,add:n=>{fin=Math.max(fin,Date.now())+n*1000;rang=false;return fin}}}
function hold(j,ok){const e=W.ex[W.i],n=e.sets[j].r;ringSheet(nm(e.id),n,{lead:5,btn:'Стоп',extra:'<p class="mut" style="font-size:13px;margin-bottom:12px">Сначала 5 секунд, чтобы встать в позу.</p>',onEnd:s=>{s.remove();ok()},onDone:v=>{if(v>=5){e.sets[j].r=v;ok()}}})}
function rest(until){const e=W.ex[W.i],sets=e.sets,sec=LIB[e.id][5]==='с',lo=LIB[e.id][3];W.rest=until||Date.now()+60000;keepW();const q=ringSheet('Отдых',60,{end:W.rest,extra:`<p class="mut" style="font-size:14px;margin-bottom:10px">Как прошёл подход?</p><div class="row">${['Легко','Норм','Тяжело'].map((t,i)=>`<button class="glass btn" data-f="${i}" style="height:50px">${t}</button>`).join('')}</div><p id="adv" style="min-height:22px;margin:10px 0;color:var(--lime);font-size:14px"></p><button class="glass btn" id="plus" style="height:50px;margin-bottom:8px">+15 секунд</button>`,onDone:()=>{W.rest=0;keepW()}});
 q.s.querySelector('#plus').onclick=()=>{W.rest=q.add(15);keepW()};q.s.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{q.s.querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('sel',x===b));const f=+b.dataset.f,base=[...sets].reverse().find(x=>x.done)?.r??lo,d=f===0?(sec?5:2):f===2?(sec?-5:-2):0,n=Math.max(sec?5:1,base+d);let any=0;sets.forEach((x,i)=>{if(!x.done){x.r=n;any=1;const z=document.querySelector(`[data-r="${i}"]`);if(z)z.textContent=n+' '+unit(e.id)}});keepW();q.s.querySelector('#adv').textContent=any?`Следующий подход: ${n} ${unit(e.id)}.`:'Записал.'})}
/* ---------- финиш ---------- */
function finish(){if(!W||W.over)return;W.over=true;const m=W.m,real=m==='c'?Math.min(sum(W.tl),elapsed()):elapsed(),min=Math.max(1,Math.round(real/60)),q={t:W.t0,d:dk(W.t0),m,name:W.name,k:W.k,min};let up=[];
 if(m==='s'){q.ex=W.ex.map(e=>[e.id,e.sets.filter(x=>x.done).map(x=>x.r)]).filter(x=>x[1].length);
  W.ex.forEach(e=>{const r=e.sets.filter(x=>x.done).map(x=>x.r);if(!r.length)return;const [,,,lo,hi]=LIB[e.id],L=ladOf(e.k),lv=L.indexOf(e.id),mn=Math.min(...r),st=unit(e.id)==='сек'?5:1;if(r.length>=e.sets.length&&mn>=hi&&lv<L.length-1){S.slot[e.k]={lv:lv+1};up.push(nm(L[lv+1]))}else S.slot[e.k]={lv,v:Math.max(lo,r.length>=e.sets.length?Math.min(Math.max(hi,mn),mn+st):mn)}})}
 else q.lvl=W.lvl;
 S.ses=[...S.ses.filter(x=>x.t!==W.t0),q];save();keepW();awake(false);sfx('finish');buzz([100,60,100,60,200]);const sets=(q.ex||[]).reduce((a,x)=>a+x[1].length,0),mm=weekMin('c');W=null;mode(m);
 view(`<div class="row sb"><span class="pill">${MN[m].toLowerCase()}</span><button class="pill x" id="cl" aria-label="Закрыть">${ic('x')}</button></div><div><h1 class="thin">Тренировка сделана</h1><p class="sub">${new Date().toLocaleDateString('ru',{weekday:'long',day:'numeric',month:'long'})}</p></div>
 ${up.length?`<div class="record"><i></i><b>Новый шаг</b>${up.map(u=>`<span>В следующий раз: ${u}</span>`).join('')}</div>`:''}
 <div class="vol fv">${fig(m==='s'?'squat':'jack',m)}<div><span class="lbl">Время</span><div class="big">${dots(min,64,false)}<small>мин</small></div></div></div>
 <div class="grid2">${m==='s'?`<div class="fc"><b>${sets}</b><span>${plr(sets,'подход','подхода','подходов')}</span></div><div class="fc"><b>${q.ex.length}</b><span>${plr(q.ex.length,'упражнение','упражнения','упражнений')}</span></div>`:`<div class="fc"><b>${mm}</b><span>минут кардио за неделю</span></div><div class="fc"><b>${Math.max(0,150-mm)}</b><span>${mm>=150?'цель 150 выполнена':'минут до цели 150'}</span></div>`}</div>
 <div class="rpe"><p>${m==='c'?'Мог говорить во время работы?':'Как было?'}</p><div class="row">${(m==='c'?['Легко','По слову','Совсем нет']:['Легко','Норм','Тяжело']).map((t,i)=>`<button data-e="${i}">${t}</button>`).join('')}</div><p class="mut" id="ra"></p></div><button class="btn fire" id="ok">Готово</button>`,{nav:false});$('#view').classList.add('finv');
 document.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{q.e=+b.dataset.e;save();document.querySelectorAll('[data-e]').forEach(x=>x.classList.toggle('on',x===b));$('#ra').textContent=[m==='c'?'Можно чуть быстрее в следующий раз.':'Прибавь повторы в следующий раз.','Отлично, так и надо.',m==='c'?'В следующий раз чуть медленнее. Так полезнее.':'Не спеши. Можно взять вариант проще.'][q.e]});
 $('#ok').onclick=$('#cl').onclick=home}

/* ---------- контрастный душ ---------- */
const SHL=[{n:'Начало',c:3,w:90,k:15},{n:'Привыкаю',c:3,w:60,k:30},{n:'Уверенно',c:4,w:60,k:45},{n:'Сильный',c:4,w:60,k:60}];
const shTotal=i=>SHL[i].c*(SHL[i].w+SHL[i].k);let R=null;
const shStreak=()=>{const h=new Set(S.sh.map(q=>q.d));let d=new Date(),n=0;if(!h.has(dk(d)))d.setDate(d.getDate()-1);while(h.has(dk(d))){n++;d.setDate(d.getDate()-1)}return n};
/* мягкое сияние капли: готовая картинка на каждый оттенок */
const GL={};function glow(a){const q=a.map(v=>v>>4<<4),k=q.join();if(!GL[k]){const c=GL[k]=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d'),r=g.createRadialGradient(24,24,0,24,24,24);r.addColorStop(0,'rgba(255,255,255,.85)');r.addColorStop(.16,`rgba(${k},.6)`);r.addColorStop(.45,`rgba(${k},.16)`);r.addColorStop(1,`rgba(${k},0)`);g.fillStyle=r;g.fillRect(0,0,48,48)}return GL[k]}
/* вода из точек: тёплая течёт медленно, холодная быстро */
function rain(c,get){const g=c.getContext('2d'),N=150,D=Array.from({length:N},()=>({x:Math.random(),y:Math.random(),v:.5+Math.random()*.8,s:.6+Math.random()}));let l=0,mixv=0;raf(t=>{if(document.hidden)return;const w=c.clientWidth,h=c.clientHeight,k=Math.min(3,devicePixelRatio||1);if(c.width!==Math.round(w*k)){c.width=Math.round(w*k);c.height=Math.round(h*k)}const dt=Math.min(.05,(t-l)/1000||.016);l=t;const cold=get();mixv+=(cold-mixv)*Math.min(1,dt*3);const a=[255+(92-255)*mixv,140+(170-140)*mixv,60+(255-60)*mixv].map(Math.round);g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,w,h);D.forEach(p=>{if(!calm)p.y+=dt*p.v*(.22+.75*mixv);if(p.y>1.05){p.y=-.05;p.x=Math.random()}const x=(Math.round(p.x*w/9)+.5)*9,n=4;for(let i=0;i<n;i++){const y=p.y*h-i*9;if(y<0||y>h)continue;g.fillStyle=`rgba(${a},${(.85-i*.2)*Math.min(1,(1-y/h)*2.2)*p.s*.62})`;g.beginPath();g.arc(x,y,(2.7-i*.45)*p.s,0,7);g.fill();if(!i){const z=13*p.s;g.globalAlpha=Math.min(1,(1-y/h)*2.2)*.8;g.drawImage(glow(a),x-z,y-z,z*2,z*2);g.globalAlpha=1}}})})}
function shower(){tab=3;mode('i');const L=SHL[S.shl],n=S.sh.length,cold=S.sh.reduce((a,q)=>a+q.cold,0),first=dk(new Date(Date.now()-29*864e5)),have=new Set(S.sh.map(q=>q.d)),g30=Array.from({length:30},(_,i)=>{const d=new Date();d.setDate(d.getDate()-29+i);return have.has(dk(d))}),ready=S.shl<3&&S.sh.filter(q=>q.l===S.shl&&q.full).length>=5;
 view(`<div class="shh"><canvas id="rn" aria-hidden="true"></canvas><h1>Контрастный душ</h1><p>${L.c} ${plr(L.c,'круг','круга','кругов')}: тёплая ${L.w} сек, холодная ${L.k} сек</p><div class="wave" aria-hidden="true">${Array.from({length:L.c},()=>`<i class="w" style="flex:${L.w}"></i><i class="k" style="flex:${Math.max(18,L.k)}"></i>`).join('')}</div></div>
 <div class="chips">${SHL.map((x,i)=>`<button class="${i===S.shl?'on':''}" data-l="${i}">${x.n}</button>`).join('')}</div>${ready?`<p class="how" style="color:#BFE0FF;font-size:13px;margin:0 0 12px">Ты сделал этот уровень 5 раз. Можно попробовать «${SHL[S.shl+1].n}».</p>`:''}
 <button class="btn fire" id="ss">Начать, ${mmss(shTotal(S.shl))}</button>
 <div class="glass card" style="margin-top:14px"><div class="row sb"><b>30 дней</b><span class="mut" style="font-size:13px">${g30.filter(Boolean).length} из 30</span></div><div class="g30">${g30.map(x=>`<i class="${x?'on':''}"></i>`).join('')}</div><div class="tri"><div><b>${shStreak()}</b><span>дней подряд</span></div><div><b>${n}</b><span>всего</span></div><div><b>${mmss(cold)}</b><span>в холодной воде</span></div></div></div>
 <div class="stg grow" style="margin-top:12px"><b>Как делать</b><span>Начинай с тёплой воды. Тёплая, не горячая.</span><span>Холодную сначала на ноги, потом руки, потом тело. Голову можно не мочить.</span><span>Дыши ровно. Не задерживай дыхание.</span><span>Закончи холодной, вытрись и оденься тепло.</span></div>
 <div class="stg grow" style="margin-top:10px"><b>Что говорит наука</b><span>В исследовании 3018 человек люди 30 дней заканчивали тёплый душ холодной водой, 30–90 секунд. Больничных дней стало на 29% меньше. Но болели они не реже.</span><span>Несколько кругов подряд изучены хуже. Это приятная привычка, а не лекарство.</span></div>
 <button class="swap danger" id="no">Кому нельзя</button>`);
 rain($('#rn'),()=>Math.sin(performance.now()/2600)>0?1:0);document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{S.shl=+b.dataset.l;save();shower()});$('#no').onclick=()=>shWarn();$('#ss').onclick=()=>S.shok?shRun():shWarn(shRun)}
function shWarn(next){sheet(`<h2>Кому нельзя без врача</h2><div class="stg grow" style="margin:14px 0;font-size:14px"><span>Болезнь сердца, аритмия, высокое давление.</span><span>Диабет, болезнь Рейно, аллергия на холод.</span><span>Беременность, температура или простуда сейчас.</span></div><p class="mut" style="font-size:13px;line-height:1.5;margin-bottom:14px">От холода резко растут пульс и давление. Закружилась голова, болит грудь или трудно дышать: сразу выключи воду, сядь и согрейся.</p><button class="btn solid" id="ok">${next?'У меня этого нет, начать':'Понятно'}</button><button class="btn" data-c>${next?'Отмена':'Закрыть'}</button>`,s=>s.querySelector('#ok').onclick=()=>{s.remove();if(next){S.shok=true;save();next()}})}
function shRun(){const L=SHL[S.shl],P_=[{t:'p',s:10}];for(let i=0;i<L.c;i++)P_.push({t:'w',s:L.w,n:i+1},{t:'k',s:L.k,n:i+1});R={t0:Date.now(),paused:0,pa:null,shift:0};awake(true);const el=()=>((R.pa||Date.now())-R.t0-R.paused)/1000+R.shift;
 view(`<canvas id="rn" class="full" aria-hidden="true"></canvas><div class="shr"><span id="sc"></span><h1 id="sw"></h1><div id="sd"></div><p id="sn"></p><div class="wave">${P_.slice(1).map(x=>`<i class="${x.t}" style="flex:${x.t==='k'?Math.max(18,x.s):x.s}"><u></u></i>`).join('')}</div><div class="row"><button class="glass btn" id="sp">Пауза</button><button class="glass btn" id="se">Закончить</button></div></div>`,{nav:false});$('#view').classList.add('shv');let cur=-1,tk=0,cold=0;
 rain($('#rn'),()=>cold);const pos=()=>{let t=el(),i=0;while(i<P_.length&&t>=P_[i].s){t-=P_[i].s;i++}return {i,t}};const coldSec=()=>{const w=pos();return Math.round(P_.reduce((a,x,i)=>a+(x.t!=='k'?0:i<w.i?x.s:i===w.i?w.t:0),0))};
 const end=full=>{const c=coldSec();R=null;awake(false);if(c>=5){S.sh.push({t:Date.now(),d:today(),l:S.shl,cold:c,full:full?1:0});save()}sfx('finish');if(full)say('Готово. Вытрись и оденься тепло.');if(c<5)return shower();mode('i');view(`<canvas id="rn" class="full" aria-hidden="true"></canvas><div class="shr"><span>Готово</span><h1>Ты сделал это</h1><div>${dots(mmss(c),84,false)}</div><p>в холодной воде сегодня</p><p class="mut" style="font-size:14px">Вытрись и оденься тепло. Согреешься сам за пару минут.</p><button class="btn solid" id="ok">Готово</button></div>`,{nav:false});$('#view').classList.add('shv');rain($('#rn'),()=>1);$('#ok').onclick=shower};
 const up=()=>{if(!R)return;const w=pos();if(w.i>=P_.length)return end(true);const x=P_[w.i],n=Math.ceil(x.s-w.t);if(cur!==w.i){cur=w.i;cold=x.t==='k'?1:0;$('#view').dataset.t=x.t;$('#sw').textContent={p:'Приготовься',w:'Тёплая',k:'Холодная'}[x.t];$('#sc').textContent=x.n?`Круг ${x.n} из ${L.c}`:'Встань под тёплую воду';const q=P_[w.i+1];$('#sn').textContent=x.t==='k'?'Дыши ровно, выдох длиннее':q?.t==='k'?'Потом холодная. Держи руку у крана':'Телефон держи подальше от воды';sfx(x.t==='k'?'cold':'warm');buzz(x.t==='k'?[120,80,120]:120);say({p:'Приготовься. Тёплая вода.',w:'Тёплая',k:'Холодная'}[x.t])}
  $('#sd').innerHTML=dots(mmss(n),96,false);if(n<=3&&n!==tk&&!R.pa){tk=n;sfx('count')}if(n>3)tk=0;document.querySelectorAll('.shr .wave u').forEach((u,i)=>u.style.transform=`scaleX(${i+1<w.i?1:i+1===w.i?w.t/x.s:0})`)};
 up();every(up,200);$('#sp').onclick=()=>{if(R.pa){R.paused+=Date.now()-R.pa;R.pa=null}else R.pa=Date.now();$('#sp').textContent=R.pa?'Продолжить':'Пауза'};$('#se').onclick=()=>end(false);loops.push(()=>{R=null;awake(false)})}

/* ---------- прогресс ---------- */
let calOff=0,flt='';
const RANKS=[['E',0],['D',6],['C',18],['B',36],['A',72],['S',144]];
function rank(){const n=daysSet().length;let i=0;while(i<RANKS.length-1&&n>=RANKS[i+1][1])i++;const nx=RANKS[i+1];return {r:RANKS[i][0],next:nx?.[0],left:nx?nx[1]-n:0,pct:nx?(n-RANKS[i][1])/(nx[1]-RANKS[i][1]):1}}
function monthCard(){const now=new Date(),b=new Date(now.getFullYear(),now.getMonth()+calOff,1),y=b.getFullYear(),m=b.getMonth(),n=new Date(y,m+1,0).getDate(),skip=(new Date(y,m,1).getDay()+6)%7;let cells='<i class="e"></i>'.repeat(skip),cs=0,cc=0,ci=0;const lastD=daysSet().at(-1),first=[...daysSet(),...S.sh.map(q=>q.d)].sort()[0];
 for(let d=1;d<=n;d++){const k=dk(new Date(y,m,d,12)),on=modesOn(k),sh=S.sh.some(q=>q.d===k);cs+=on.includes('s');cc+=on.includes('c');ci+=sh;cells+=on||sh?`<i class="${on?'on m-'+on:'only'} ${k===today()?'today':''} ${k===lastD?'glow':''}" data-d="${k}" role="button" tabindex="0" aria-label="${d}: ${[on.includes('s')&&'стандарт',on.includes('c')&&'кардио',sh&&'душ'].filter(Boolean).join(', ')}">${d}${sh?'<u></u>':''}</i>`:`<i class="${k===today()?'today':''}">${d}</i>`}
 const back=first&&first<dk(b);return `<div class="glass card mon" id="mon"><div class="row sb"><b>${cap(b.toLocaleDateString('ru',{month:'long',year:y===now.getFullYear()?undefined:'numeric'}).replace(' г.',''))}</b><span class="calnav"><button data-cm="-1" aria-label="Прошлый месяц" ${back?'':'disabled'}><svg class="i" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button data-cm="1" aria-label="Следующий месяц" ${calOff<0?'':'disabled'}><svg class="i" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></span></div><div class="lgd in"><span class="l-s">Стандарт ${cs}</span><span class="l-c">Кардио ${cc}</span><span class="l-i">Душ ${ci}</span></div><div class="cal">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d=>`<em>${d}</em>`).join('')}${cells}</div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-cm]');if(b&&!b.disabled){calOff=Math.min(0,calOff+ +b.dataset.cm);const c=$('#mon');if(c)c.outerHTML=monthCard();return}const d=e.target.closest?.('.cal i[data-d]');if(d)dayReport(d.dataset.d)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches?.('.cal i[data-d]'))dayReport(e.target.dataset.d)});
function dayReport(k){const L=S.ses.filter(q=>q.d===k),H=S.sh.filter(q=>q.d===k),date=cap(new Date(k+'T12:00').toLocaleDateString('ru',{weekday:'long',day:'numeric',month:'long'}));
 const s=sheet(`<div class="rep"><h2>${date}</h2><div class="rl2">${L.map(q=>`<div class="ses m-${q.m}"><div class="row sb"><b>${q.name}</b><span>${q.min} мин</span></div>${q.ex?q.ex.map(x=>`<div class="exr">${fig(x[0],'s',0)}<span>${nm(x[0])}</span><b>${x[1].join(', ')} ${unit(x[0])}</b></div>`).join(''):q.lvl?`<p class="mut">Уровень ${q.lvl}</p>`:''}<button class="rdel" data-x="${q.t}">Удалить</button></div>`).join('')}${H.map(q=>`<div class="ses m-i"><div class="row sb"><b>Контрастный душ</b><span>${mmss(q.cold)} в холодной</span></div><p class="mut">Уровень «${SHL[q.l].n}»</p><button class="rdel" data-h="${q.t}">Удалить</button></div>`).join('')}</div><button class="btn solid" data-c>Закрыть</button></div>`);
 const ask=(b,f)=>b.onclick=()=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Точно удалить? Нажми ещё раз';return}f();save();sfx('drop');s.remove();progress();if(S.ses.some(q=>q.d===k)||S.sh.some(q=>q.d===k))dayReport(k)};
 s.querySelectorAll('[data-x]').forEach(b=>ask(b,()=>{S.ses=S.ses.filter(q=>q.t!==+b.dataset.x)}));s.querySelectorAll('[data-h]').forEach(b=>ask(b,()=>{S.sh=S.sh.filter(q=>q.t!==+b.dataset.h)}))}
function weeksCard(){const D=Array.from({length:6},(_,i)=>{const o=i-5;return {s:weekMin('s',o),c:weekMin('c',o),l:monday(o).toLocaleDateString('ru',{day:'numeric',month:'numeric'})}}),mx=Math.max(60,...D.map(d=>d.s+d.c)),c=weekMin('c'),sd=new Set(S.ses.filter(q=>q.m==='s'&&q.d>=dk(monday())).map(q=>q.d)).size;
 return `<div class="glass card wks"><b>Минуты по неделям</b><div class="wb">${D.map((d,i)=>`<div class="${i===5?'cur':''}"><span>${d.s+d.c||''}</span><i class="c" style="height:${d.c/mx*110}px"></i><i class="s" style="height:${d.s/mx*110}px"></i><em>${d.l}</em></div>`).join('')}</div><div class="gl"><div><span>Кардио на этой неделе</span><b>${c} из 150 мин</b></div><i class="c"><u style="width:${Math.min(100,c/1.5)}%"></u></i></div><div class="gl"><div><span>Стандартных дней</span><b>${sd} из 2</b></div><i class="s"><u style="width:${Math.min(100,sd*50)}%"></u></i></div><p class="mut" style="font-size:12px;line-height:1.5;margin-top:10px">Это цель ВОЗ для взрослых. Начни с меньшего и прибавляй понемногу. Прогулки тоже считаются.</p></div>`}
/* ---------- рост: выносливость по тесту, сила по повторам ---------- */
let gk='e';
const GR={e:['Выносливость'],l:['Ноги',['sit','squat','split','lunge','wallsit','calf','sumo','sidelift','kickback','stepup','hinge','balance','bridge','bridge1']],a:['Грудь и руки',['pushwall','pushinc','pushknee','push','taps','pike','dips','table']],p:['Пресс',['plank','sideplank','deadbug','bicycle','crunch','legraise','updown','bear']],b:['Спина',['superman','birddog','swim']]};
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
/* сравниваем упражнение только с ним же: средние повторы за подход, день за днём */
function growOf(k){if(k==='e'){const T=S.test;return T.map(q=>({d:q.d,v:Math.round((q.v/T[0].v-1)*100)}))}
 const ids=GR[k][1],D={};S.ses.forEach(q=>(q.ex||[]).forEach(([id,r])=>{if(ids.includes(id)&&r.length)((D[q.d]=D[q.d]||{})[id]=D[q.d][id]||[]).push(...r)}));
 const last={};let v=1;return Object.keys(D).sort().map(d=>{const r=[];for(const id in D[d]){const x=avg(D[d][id]);if(last[id])r.push(x/last[id]);last[id]=x}if(r.length)v*=avg(r);return {d,v:Math.round((v-1)*100)}})}
const seen=id=>S.ses.flatMap(q=>(q.ex||[]).filter(x=>x[0]===id).map(x=>Math.max(...x[1])));
const plus=v=>(v>0?'+':'')+v;
function growCard(){const h=growOf(gk),e=gk==='e',L=h.at(-1),T=S.test,ago=T.length?Math.round((new Date(today()+'T12:00')-new Date(T.at(-1).d+'T12:00'))/864e5):0,chips=`<div class="chips">${Object.keys(GR).map(k=>`<button class="${k===gk?'on':''}" data-gk="${k}">${GR[k][0]}</button>`).join('')}</div>`;
 let x='';if(e){const cs=S.ses.filter(q=>q.m==='c'),mx=cs.length?Math.max(...cs.map(q=>q.min)):0;
  x=(h.length?`<div class="big"><span>${dots(plus(L.v),50,false)}</span><small>%</small></div><p class="how">${h.length<2?'Первая точка есть. Сделай тест ещё раз через 2 недели, и появится линия.':`Насколько больше ты можешь за 2 минуты с ${dshort(h[0].d)}`}</p>${curve(h.slice(-6).map(q=>({...q,v:q.v})))}<div class="gx"><div><span>Тест 2 минуты</span><b>${T[0].v===T.at(-1).v?T.at(-1).v:T[0].v+' → '+T.at(-1).v} раз</b></div>${mx?`<div><span>Самое длинное кардио</span><b>${mx} мин</b></div><div><span>Уровень кардио</span><b>${cLvl()+1}</b></div>`:''}</div>`:`<div class="tst">${fig('march','c')}<div><b>Тест: 2 минуты</b><span>Шагай на месте как можно больше. Повторяй раз в 2 недели и увидишь, насколько ты стал выносливее.</span></div></div>`)
   +`<button class="btn fire" id="tgo" style="margin-top:14px;height:54px">${!T.length?'Сделать первый тест':ago>=14?'Пора повторить тест':'Повторить тест'}</button>${T.length?`<div class="tft"><span>${ago>=14?`Прошло дней: ${ago}`:`Лучше повторить через ${14-ago} ${plr(14-ago,'день','дня','дней')}`}</span><button class="swap" id="tall">Все тесты</button></div>`:''}`}
 else if(!h.length)x=`<p class="empty">Здесь появится рост, когда ты сделаешь упражнения на эту часть тела. Записывать ничего не надо.</p>`;
 else{const ids=GR[gk][1].filter(id=>seen(id).length);x=`<div class="big"><span>${dots(plus(L.v),50,false)}</span><small>%</small></div><p class="how">${h.length<2?'Первая точка есть. Линия появится после следующей тренировки.':`Насколько больше ты делаешь за подход с ${dshort(h[0].d)}`}</p>${curve(h.slice(-6))}<div class="gx">${ids.map(id=>{const s=seen(id),a=s[0],z=s.at(-1);return `<div>${fig(id,'s',0)}<span>${nm(id)}</span><b>${a===z?z:a+' → '+z} ${unit(id)}</b></div>`}).join('')}</div>`}
 return `<div class="vol power grw g-${e?'c':'s'}" id="grw"><span class="lbl">Рост</span>${chips}${x}</div>`}
function growBind(){const o=$('#grw');if(!o)return;const re=()=>{const x=o.querySelector('.chips').scrollLeft;o.outerHTML=growCard();$('#grw .chips').scrollLeft=x;growBind();figs()};o.querySelectorAll('[data-gk]').forEach(b=>b.onclick=()=>{gk=b.dataset.gk;re()});const t=o.querySelector('#tgo');if(t)t.onclick=testIntro;const a=o.querySelector('#tall');if(a)a.onclick=testList}
function testList(){const s=sheet(`<h2>Все тесты</h2><div class="col" style="gap:8px;margin:14px 0">${[...S.test].reverse().map(q=>`<div class="tl1"><span>${dshort(q.d)}</span><b>${q.v} раз</b><button data-td="${q.t}">Удалить</button></div>`).join('')}</div><button class="btn solid" data-c>Закрыть</button>`);s.querySelectorAll('[data-td]').forEach(b=>b.onclick=()=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Точно?';return}S.test=S.test.filter(q=>q.t!==+b.dataset.td);save();s.remove();progress();if(S.test.length)testList()})}
function testIntro(){mode('c');const s=sheet(`${fig('march','c',1,'big')}<h2>Тест: 2 минуты</h2><div class="stg grow" style="margin:12px 0"><span>Шагай на месте 2 минуты. Быстро, но не бегом.</span><span>Поднимай колено высоко: до середины между коленом и тазом.</span><span>Считай только правое колено. Держи телефон в руке и нажимай на экран каждый раз. Или считай сам и впиши число в конце.</span><span>Устал? Замедлись или остановись, время идёт дальше. Болит грудь или кружится голова: закончи тест.</span></div><button class="btn fire" id="ok">Начать</button><button class="btn" id="no">Отмена</button>`);s.querySelector('#ok').onclick=()=>{s.remove();testRun()};s.querySelector('#no').onclick=()=>{s.remove();mode('s')}}
const TLEN=120;
function testRun(){const t0=Date.now()+5000;let n=0,tk=0,half=false,last=0,live=true;awake(true);view(`<div class="row sb"><button class="glass round" id="x" aria-label="Закончить">${ic('x')}</button><div class="tleft"><span class="mut">осталось</span><b id="tl"></b></div><span style="width:46px"></span></div><div class="stage">${fig('march','c')}</div><button class="tap" id="tap" aria-label="Правое колено, плюс один"><span id="tw">Приготовься</span><b id="tn"></b><em>Нажимай на каждое правое колено</em></button>`,{nav:false});$('#view').classList.add('wo','tsv');say('Приготовься');
 const end=()=>{live=false;awake(false);sfx('finish');buzz([200,80,200]);say('Стоп. Отдышись, походи.');const s=pickNum('Сколько раз правое колено?',{min:1,max:260,step:1,val:n||80,ok:'Сохранить',note:n?'Столько раз ты нажал. Если сбился, поправь.':'Впиши, сколько насчитал.'},v=>{S.test=[...S.test.filter(q=>q.d!==today()),{t:Date.now(),d:today(),v}];save();gk='e';progress();sfx('record');requestAnimationFrame(()=>$('#grw')?.scrollIntoView({block:'center'}))});s.querySelector('[data-c]').textContent='Не сохранять';s.querySelector('[data-c]').onclick=progress};
 loops.push(()=>{if(live){live=false;awake(false)}});
 const up=()=>{if(!live)return;const l=(Date.now()-t0)/1000;if(l<0){const k=Math.ceil(-l);$('#tn').innerHTML=dots(k,110,false);$('#tl').textContent=mmss(TLEN);if(k<=3&&k!==tk){tk=k;sfx('count')}return}
  if($('#tw').textContent!=='Правое колено'){$('#tw').textContent='Правое колено';$('#tn').innerHTML=dots(n,110,false);sfx('start');say('Начали');tk=0}const left=Math.max(0,TLEN-l),k=Math.ceil(left);$('#tl').textContent=mmss(k);if(!half&&l>=60){half=true;say('Осталась минута')}if(k<=3&&k>0&&k!==tk){tk=k;sfx('count')}if(!left)end()};
 up();every(up,100);$('#tap').onpointerdown=()=>{const l=Date.now();if(l<t0||!live||l-last<250)return;last=l;n++;buzz(10);$('#tn').innerHTML=dots(n,110,false)};
 $('#x').onclick=()=>sheet(`<div style="text-align:center"><h2>Прервать тест?</h2><p class="mut" style="font-size:14px;margin:8px 0 18px;line-height:1.5">Незаконченный тест не сохранится.</p><button class="btn solid" id="ys">Прервать</button><button class="btn" data-c>Продолжить</button></div>`,s=>s.querySelector('#ys').onclick=progress)}
function progress(){tab=1;mode('s');const r=rank(),tot=m=>S.ses.filter(q=>q.m===m),mi=m=>tot(m).reduce((a,q)=>a+q.min,0);
 view(`<h1>Прогресс</h1><div class="glass rank"><b>${r.r}</b><span class="col" style="gap:6px;flex:1"><span>Ранг ${r.r}</span><span class="track"><i style="width:${Math.max(3,r.pct*100)}%"></i></span><span class="mut">${r.next?`До ранга ${r.next}: дней ${r.left}`:'Высший ранг'}</span></span></div>${monthCard()}
 <div class="tri3"><div class="s"><b>${tot('s').length}</b><span>Стандарт</span><em>${mi('s')} мин</em></div><div class="c"><b>${tot('c').length}</b><span>Кардио</span><em>${mi('c')} мин</em></div><div class="i"><b>${S.sh.length}</b><span>Душ</span><em>${mmss(S.sh.reduce((a,q)=>a+q.cold,0))} холода</em></div></div>${growCard()}${weeksCard()}
 <div class="grid2 duo"><button class="glass tile" id="wt">Вес тела, кг<div>${dots(S.w.toFixed(1),28)}</div></button><button class="glass tile body" id="mybody">Моё тело<div class="mut">фото до и после</div><i>${ic('image')}</i></button></div>
 <button class="glass card lad" id="ld"><div class="row sb"><b>Мои ступени</b>${ic('arrow')}</div><p class="mut">Что ты уже освоил и что дальше</p></button>
 <div class="links"><button class="swap" id="snd">Звуки и голос</button><button class="swap" id="bk">Мои данные и копия</button></div><button class="swap danger" id="clr">Стереть весь прогресс</button>`);bodyThumb();
 $('#ld').onclick=()=>sheet(`<h2>Мои ступени</h2><p class="mut" style="font-size:13px;margin:8px 0 14px;line-height:1.5">Сделал верхнее число повторов во всех подходах: приложение даст следующую ступень.</p><div class="col" style="gap:14px;margin-bottom:16px">${['push','sq','lg','br','abs','cr','sh','hin'].map(k=>{const q=slot(k);return `<div class="lds">${LAD[k].map((id,i)=>`<div class="${i<q.lv?'ok':i===q.lv?'now':''}">${fig(id,'s',0)}<span>${nm(id)}</span></div>`).join('')}</div>`}).join('')}</div><button class="btn solid" data-c>Закрыть</button>`);
 growBind();
 $('#wt').onclick=()=>pickNum('Вес сегодня',{min:35,max:150,step:.1,val:S.w,fix:1},v=>{S.w=+v.toFixed(1);S.weigh=[...S.weigh.filter(q=>q.d!==today()),{d:today(),w:S.w}].slice(-60);save();progress()});
 $('#mybody').onclick=bodyScreen;$('#snd').onclick=()=>{const T=[['voice','Голос','говорит, что делать'],['mute','Без звука','выключить всё'],['quiet','Кардио без прыжков','тихо для соседей']];sheet(`<h2>Звуки и голос</h2><div class="col" style="gap:8px;margin:14px 0">${T.map(t=>`<button class="glass tog" data-k="${t[0]}" role="switch" aria-checked="${!!S[t[0]]}"><span><b>${t[1]}</b><span class="mut">${t[2]}</span></span><i></i></button>`).join('')}</div><button class="btn solid" data-c>Готово</button>`,s=>s.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{S[b.dataset.k]=!S[b.dataset.k];save();b.setAttribute('aria-checked',!!S[b.dataset.k]);if(b.dataset.k==='voice')say('Голос включён')}))};
 $('#bk').onclick=()=>sheet(`<h2>Мои данные</h2><p class="mut" style="font-size:14px;margin:10px 0 14px;line-height:1.5">Записи хранятся только на этом телефоне. Приложение никуда их не отправляет. Сделай копию, чтобы не потерять.</p><button class="btn solid" id="cp">Скопировать копию</button><textarea id="tx" class="field" style="height:90px;padding:12px;margin-top:10px" placeholder="Вставь сюда копию, чтобы восстановить" aria-label="Копия данных"></textarea><button class="glass btn" id="rs" style="margin-top:10px">Восстановить</button><button class="btn" data-c>Закрыть</button>`,s=>{const q=s.querySelector('#cp'),t=s.querySelector('#tx');q.onclick=()=>{const d=JSON.stringify(S);(navigator.clipboard?navigator.clipboard.writeText(d):Promise.reject()).then(()=>q.textContent='Скопировано',()=>{t.value=d;t.select();q.textContent='Выдели текст ниже и скопируй'})};s.querySelector('#rs').onclick=()=>{try{const d=JSON.parse(t.value);if(!Array.isArray(d.ses)||!Array.isArray(d.sh))throw 0;Object.assign(S,d);save();s.remove();progress()}catch(e){s.querySelector('#rs').textContent='Это не копия приложения'}}});
 $('#clr').onclick=()=>sheet(`<h2>Стереть весь прогресс?</h2><p class="mut" style="font-size:14px;margin:10px 0 16px;line-height:1.5">Удалятся тренировки, душ, тесты и вес. Фото тела останутся. Вернуть будет нельзя.</p><button class="btn solid del" id="yes">Да, стереть</button><button class="btn" data-c>Отмена</button>`,s=>s.querySelector('#yes').onclick=()=>{Object.assign(S,{ses:[],sh:[],pulse:[],test:[],weigh:[],slot:{push:S.slot.push?{lv:S.slot.push.lv}:{lv:0}}});W=null;save();keepW();s.remove();progress()})}

function curve(h){const mx=Math.max(...h.map(q=>q.v)),mn=Math.min(...h.map(q=>q.v)),p=h.map((q,i)=>[h.length<2?150:26+i*248/(h.length-1),mx===mn?44:68-(q.v-mn)/(mx-mn)*48]);
 let d=`M${p[0]}`;for(let i=1;i<p.length;i++){const m=(p[i-1][0]+p[i][0])/2;d+=` C${m},${p[i-1][1]} ${m},${p[i][1]} ${p[i]}`}
 return `<svg viewBox="0 0 300 84" width="100%" aria-hidden="true" style="overflow:visible"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--gc)" stop-opacity=".34"/><stop offset="1" stop-color="var(--gc)" stop-opacity="0"/></linearGradient></defs>${p.map(q=>`<path d="M${q[0]},${q[1]}V84" stroke="rgba(255,255,255,.1)"/>`).join('')}${p.length>1?`<path class="area" d="${d} L${p.at(-1)[0]},84 L${p[0][0]},84 Z" fill="url(#ag)"/><path class="draw" pathLength="1" d="${d}" fill="none" stroke="var(--gc)" stroke-width="2" stroke-linecap="round"/>`:''}${p.map((q,i)=>`<g class="pt" style="animation-delay:${.5+i*.35}s"><circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#fff" opacity=".18"/><circle cx="${q[0]}" cy="${q[1]}" r="4.2" fill="#fff"/></g>`).join('')}</svg>
 <div class="xl">${h.map((q,i)=>`<span style="left:${p[i][0]/3}%"><b>${plus(q.v)}%</b>${dshort(q.d)}</span>`).join('')}</div>`}
/* моё тело: фото прогресса хранятся только на этом устройстве */
const bdb=()=>new Promise((ok,no)=>{const q=indexedDB.open('dom-body',1);q.onupgradeneeded=()=>q.result.createObjectStore('p',{keyPath:'id'});q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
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
const mSess=()=>{try{const ms=navigator.mediaSession;if(!ms)return;const t=tracks[ti];ms.metadata=new MediaMetadata({title:t?t.name:'',artist:'Мой дом'});ms.playbackState=au.paused?'paused':'playing';
 if(!mSess.on){mSess.on=1;ms.setActionHandler('play',()=>go().catch(()=>{}));ms.setActionHandler('pause',()=>{userPause=true;au.pause()});ms.setActionHandler('nexttrack',()=>play(ti+1));ms.setActionHandler('previoustrack',()=>play(ti-1))}}catch(e){}};
const reMusic=()=>{if(tab===2&&$('#viz'))music()};
function play(i){if(!tracks.length)return;ti=(i+tracks.length)%tracks.length;au.src=tracks[ti].url;au.load();
 go().then(()=>{mErr='';mSess()}).catch(()=>{});mSess();reMusic()}
au.onended=()=>play(ti+1);au.onplay=au.onpause=()=>{mSess();reMusic()};
let userPause=false;au.addEventListener('play',()=>{userPause=false});au.addEventListener('pause',()=>{if(userPause||au.ended)setTimeout(()=>{if(au.paused)setSess('ambient')},400)});
au.addEventListener('pause',()=>{if(userPause||au.ended||!au.getAttribute('src')||Date.now()-lastSfx>2500)return;let n=0;const back=()=>{if(!au.paused||userPause)return;go().catch(()=>{if(++n<4)setTimeout(back,400)})};setTimeout(back,150)});
au.onerror=()=>{if(!au.getAttribute('src'))return;const t=tracks[ti];mErr=(t?'«'+t.name+'» ':'Трек ')+'не играет на этом телефоне. Сохрани его как mp3 или m4a и добавь заново.';reMusic()};
const idb=()=>new Promise((ok,no)=>{const q=indexedDB.open('dom-music',1);q.onupgradeneeded=()=>q.result.createObjectStore('t',{keyPath:'id'});q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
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
 if(added&&au.paused){ti=tracks.length-added;au.src=tracks[ti].url;au.load();go().catch(()=>{})}reMusic()}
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
  const r=(played?2.3:1.7)+near*2.1+(on&&played?.35*Math.sin(t/240-i*.55):0);g.fillStyle=played?`rgba(255,200,70,${.55+.45*near})`:`rgba(246,243,239,${.16+.3*near})`;g.beginPath();g.arc(x,y,Math.max(1,r),0,7);g.fill()}
 if(dur){g.save();g.shadowColor='rgba(255,190,60,.55)';g.shadowBlur=skDrag!==null?18:12;g.shadowOffsetY=2;g.fillStyle='#F6F3EF';g.beginPath();g.arc(xt,y,skDrag!==null?8.5:6.5,0,7);g.fill();g.restore()}
 const sec=Math.floor(cur);if(force||sec!==skSec){skSec=sec;const e=$('#ske'),rr=$('#skr');if(e){e.innerHTML=dots(mmss(cur),11,false);rr.innerHTML=dots('-'+mmss(Math.max(0,dur-cur)),11,false)}c.setAttribute('aria-valuemax',Math.round(dur));c.setAttribute('aria-valuenow',sec);c.setAttribute('aria-valuetext',mmss(cur)+' из '+mmss(dur))}}
au.addEventListener('loadedmetadata',()=>drawSeek(performance.now(),1));
function marquee(){if(!document.getElementById('mqcss')){const st=document.createElement('style');st.id='mqcss';st.textContent='.mq{display:block;overflow:hidden;white-space:nowrap;min-width:0;max-width:100%;text-align:left}.mq>span{display:inline-block;white-space:nowrap;will-change:transform}.mq.long{-webkit-mask-image:linear-gradient(90deg,#000 85%,transparent);mask-image:linear-gradient(90deg,#000 85%,transparent)}@media (prefers-reduced-motion:reduce){.mq>span{display:block;overflow:hidden;text-overflow:ellipsis}}';document.head.appendChild(st)}
 requestAnimationFrame(()=>document.querySelectorAll('.mq').forEach(m=>{const s=m.firstElementChild,d=s.scrollWidth-m.clientWidth;if(m.classList.contains('long')||d<=2||matchMedia('(prefers-reduced-motion: reduce)').matches)return;m.classList.add('long');
  s.animate([{transform:'translateX(0)'},{transform:'translateX(0)',offset:.2},{transform:`translateX(-${d+8}px)`,offset:.8},{transform:`translateX(-${d+8}px)`}],{duration:Math.max(4000,d*45+2500),iterations:Infinity,direction:'alternate',easing:'ease-in-out'})}))}
function dropTrack(i){const [q]=tracks.splice(i,1);db('readwrite',o=>o.delete(q.id)).catch(()=>{});if(i===ti){userPause=true;au.pause();au.removeAttribute('src');au.load();ti=0}else if(i<ti)ti--;music()}
function music(){tab=2;mode('s');const cur=tracks[ti];
 view(`<h1>Музыка</h1><p class="mut mq" style="margin:8px 0 6px;font-size:14px"><span>${cur?cur.name.replace(/</g,''):'Добавь свои треки с телефона.'}</span></p>
 <canvas id="viz" class="viz" width="720" height="440" aria-hidden="true"></canvas>
 <div class="seek"><canvas id="sk" role="slider" tabindex="0" aria-label="Перемотка" aria-valuemin="0"></canvas><div class="sk-t mut"><span id="ske"></span><span id="skr"></span></div></div>
 <div class="glass ctrl ctrl5"><button id="b15" class="s15" aria-label="Назад на 15 секунд">${ic('b15')}</button><button id="p" aria-label="Предыдущий трек">${ic('prev')}</button><button class="fire" id="pp" aria-label="${au.paused?'Играть':'Пауза'}">${ic(au.paused?'play':'pause')}</button><button id="n" aria-label="Следующий трек">${ic('next')}</button><button id="f15" class="s15" aria-label="Вперёд на 15 секунд">${ic('f15')}</button></div>
 <label class="addl">${ic('plus')}Добавить треки<input type="file" id="fa" multiple hidden></label>${mErr?`<p role="alert" style="font-size:13px;margin-top:10px;color:var(--ember)">${mErr.replace(/</g,'')}</p>`:''}${saved?'':'<p role="alert" style="font-size:13px;margin-top:6px;text-align:center;color:var(--ember)">Треки не сохранились на телефоне: после закрытия добавь их заново.</p>'}<div class="col" style="margin-top:12px">${tracks.map((t,i)=>`<div class="row" style="flex-wrap:nowrap;min-width:0"><button class="glass list" data-i="${i}" style="flex:1 1 auto;min-width:0;overflow:hidden;${i===ti?'color:var(--ember)':''}"><span class="mq"><span>${t.name.replace(/</g,'')}</span></span></button><button class="glass round sm" data-del="${i}" aria-label="Удалить трек" style="flex:none">${ic('x')}</button></div>`).join('')}</div>`);document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>dropTrack(+b.dataset.del));marquee();
 const c=$('#viz'),g=c.getContext('2d');
 const fit=()=>{const k=Math.min(3,devicePixelRatio||1),w=c.clientWidth||360,h=c.clientHeight||220,W=Math.round(w*k),H=Math.round(h*k);if(c.width!==W||c.height!==H){c.width=W;c.height=H}const sc=Math.min(W/720,H/440);g.setTransform(sc,0,0,sc,(W-720*sc)/2,(H-440*sc)/2)};
 raf(t=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);fit();const on=!au.paused;for(let ring=0;ring<7;ring++){const n=18+ring*8,R=54+ring*25,amp=on?Math.min(1,.42+.3*Math.sin(t/170+ring*1.9)*Math.sin(t/410-ring*.7)+.22*Math.max(0,Math.sin(t/260))**3):.12+.08*Math.sin(t/600-ring*.8);
   for(let i=0;i<n;i++){const a=i/n*6.2832+t/9000*(ring%2?1:-1);g.fillStyle=ring<3?`rgba(255,200,60,${.35+amp*.65})`:`rgba(246,243,239,${.1+amp*.7})`;g.beginPath();g.arc(360+Math.cos(a)*R*(1+amp*.08),220+Math.sin(a)*R*(1+amp*.08),2.5+amp*6,0,7);g.fill()}}drawSeek(t)});
 $('#fa').onchange=e=>addTracks([...e.target.files]);seekUI();
 $('#pp').onclick=()=>{if(!tracks.length)return $('#fa').click();if(au.paused){if(au.getAttribute('src'))go().catch(()=>play(ti));else play(ti)}else{userPause=true;au.pause()}};
 $('#p').onclick=()=>play(ti-1);$('#b15').onclick=()=>skip(-15);$('#f15').onclick=()=>skip(15);$('#n').onclick=()=>play(ti+1);document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>play(+b.dataset.i))}

/* ---------- запуск ---------- */
function resume(){let q;try{q=JSON.parse(localStorage.getItem('dom1w'))}catch(e){}if(!q)return false;W=q;if(dk(q.t0)!==today()){if(!W.pa)W.pa=q.seen;if(worth()){finish();home();return true}W=null;keepW();return false}
 if(q.left||q.pa){if(!W.pa)W.pa=q.seen;home();return true}if(Date.now()-q.seen>5000)W.paused+=Date.now()-q.seen;train();if(W.stage==='sets'&&W.rest>Date.now())rest(W.rest);return true}
navigator.storage?.persist?.();
S.on?(resume()||home()):onboard(0);

/* Android: системная кнопка «Назад» закрывает окно или возвращает на главную, а не выкидывает из приложения. На iPhone не включается */
if(/Android/i.test(navigator.userAgent)){let n=history.state?.dom||0;
 document.addEventListener('click',e=>{if(e.isTrusted)while(n<3)history.pushState({dom:++n},'')});
 addEventListener('popstate',e=>{n=e.state?.dom||0;const s=[...document.querySelectorAll('.sheet')].pop();
  if(s){const c=s.querySelector('[data-c]');c?c.click():s.remove();return}
  const x=$('#x')||$('#cl')||$('#view #ok');if(x)return x.click();
  if($('#se'))return $(R&&!R.pa?'#sp':'#se').click();
  if($('nav')&&tab){home();return}
  if(n)history.go(-n)})}

/* приложение с иконки: iOS отдаёт высоту без строки состояния, растягиваем на весь экран */
(()=>{const fit=()=>{const h=document.documentElement,app=navigator.standalone===true;h.classList.remove('full');if(!app||innerWidth>innerHeight)return;const gap=screen.height-innerHeight;if(gap>0&&gap<=70){h.style.setProperty('--full',screen.height+'px');h.classList.add('full');scrollTo(0,0)}};fit();addEventListener('resize',fit)})();

/* пока листаешь, декоративные анимации стоят: так телефон не отстаёт */
(()=>{let t;document.addEventListener('scroll',()=>{app.classList.add('scrolling');clearTimeout(t);t=setTimeout(()=>app.classList.remove('scrolling'),160)},{capture:true,passive:true})})();

/* приложение нельзя случайно приблизить или отдалить пальцами */
['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});

