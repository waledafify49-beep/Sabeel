{
/* ========= عدّل هنا ========= */
const FOUNDERS='والدي ووالدتي';           // يظهر في: وقف على روح ...
const APP_URL='';                          // رابط التطبيق على جوجل بلاي بعد النشر
/* ============================ */
const framed=window.top!==window;
const $=s=>document.querySelector(s),V=$('#v'),D=$('#dlg');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cap=window.Capacitor,native=!!(cap&&cap.isNativePlatform&&cap.isNativePlatform()),P=native?cap.Plugins:{};
let mem={};
const get=(k,d)=>{try{const x=localStorage.getItem('sb.'+k);return x==null?(k in mem?mem[k]:d):JSON.parse(x)}catch(e){return k in mem?mem[k]:d}};
const set=(k,v)=>{mem[k]=v;try{localStorage.setItem('sb.'+k,JSON.stringify(v))}catch(e){}};
const I={home:'<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-5h4v5"/>',quran:'<path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v13"/>',azkar:'<circle cx="12" cy="4.5" r="1.8"/><circle cx="17.6" cy="7.6" r="1.8"/><circle cx="18" cy="13.6" r="1.8"/><circle cx="12" cy="16.8" r="1.8"/><circle cx="6" cy="13.6" r="1.8"/><circle cx="6.4" cy="7.6" r="1.8"/><path d="M12 18.6V22"/>',khatma:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z"/><path d="m14 17 2.5 2.5L21 15"/>',ahbab:'<path d="M12 20S4 15 4 9.3A4.2 4.2 0 0 1 12 7.500a4.200 4.200 0 0 1 8 1.800C20 15 12 20 12 20z"/>',opt:'<path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.500" cy="7" r="2.500"/><circle cx="8.500" cy="17" r="2.500"/>',back:'<path d="m9 5 7 7-7 7"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const NAV=[['home','الرئيسية'],['quran','القرآن'],['azkar','الأذكار'],['khatma','الختمة'],['ahbab','أحبابنا']];

/* ---------- المدن ---------- */
const E='Africa/Cairo';
const C=[['القاهرة',30.0444,31.2357],['الجيزة',30.0131,31.2089],['الإسكندرية',31.2001,29.9187],['بورسعيد',31.2653,32.3019],['السويس',29.9668,32.5498],['الإسماعيلية',30.5965,32.2715],['دمياط',31.4165,31.8133],['المنصورة',31.0409,31.3785],['الزقازيق',30.5877,31.502],['طنطا',30.7865,31.0004],['المحلة الكبرى',30.9706,31.1669],['بنها',30.4591,31.1858],['شبين الكوم',30.5526,31.009],['دمنهور',31.0341,30.4682],['كفر الشيخ',31.1107,30.9388],['الفيوم',29.3084,30.8428],['بني سويف',29.0661,31.0994],['المنيا',28.1099,30.7503],['أسيوط',27.1809,31.1837],['سوهاج',26.5591,31.6957],['قنا',26.1551,32.716],['الأقصر',25.6872,32.6396],['أسوان',24.0889,32.8998],['الغردقة',27.2579,33.8116],['شرم الشيخ',27.9158,34.33],['العريش',31.1316,33.7984],['مرسى مطروح',31.3543,27.2373],['الخارجة',25.4514,30.5464]].map(c=>[...c,E,'Egyptian','مصر']).concat([
['مكة المكرمة',21.3891,39.8579,'Asia/Riyadh','UmmAlQura'],['المدينة المنورة',24.5247,39.5692,'Asia/Riyadh','UmmAlQura'],['الرياض',24.7136,46.6753,'Asia/Riyadh','UmmAlQura'],['جدة',21.4858,39.1925,'Asia/Riyadh','UmmAlQura'],['الدمام',26.4207,50.0888,'Asia/Riyadh','UmmAlQura'],['دبي',25.2048,55.2708,'Asia/Dubai','Dubai'],['أبوظبي',24.4539,54.3773,'Asia/Dubai','Dubai'],['الكويت',29.3759,47.9774,'Asia/Kuwait','Kuwait'],['الدوحة',25.2854,51.531,'Asia/Qatar','Qatar'],['القدس',31.7683,35.2137,'Asia/Jerusalem','Egyptian'],['غزة',31.5017,34.4668,'Asia/Gaza','Egyptian'],['الخرطوم',15.5007,32.5599,'Africa/Khartoum','Egyptian'],['طرابلس',32.8872,13.1913,'Africa/Tripoli','Egyptian']].map(c=>[...c,'خارج مصر']));
const city=()=>C.find(c=>c[0]===get('city','القاهرة'))||C[0];
const PN=['الفجر','الظهر','العصر','المغرب','العشاء'],PK=['fajr','dhuhr','asr','maghrib','isha'];
function times(off=0){ // مواقيت يوم المدينة المختارة
  const c=city(),d=new Date(Date.now()+off*864e5);
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:c[3],year:'numeric',month:'numeric',day:'numeric'}).formatToParts(d).map(x=>[x.type,+x.value]));
  const m=adhan.CalculationMethod[c[4]]();
  if(c[5]==='مصر')m.methodAdjustments.dhuhr=0; // زي جدول الهيئة المصرية العامة للمساحة
  if(c[4]==='UmmAlQura'&&new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{timeZone:c[3],month:'numeric'}).format(d)==='9')m.ishaInterval=120; // تقويم أم القرى: العشاء بعد المغرب بساعتين في رمضان
  const t=new adhan.PrayerTimes(new adhan.Coordinates(c[1],c[2]),new Date(p.year,p.month-1,p.day),m);
  return {sunrise:t.sunrise,list:PK.map((k,i)=>({n:PN[i],t:t[k]}))};
}
const hm=d=>new Intl.DateTimeFormat('ar-EG',{timeZone:city()[3],hour:'numeric',minute:'2-digit',hour12:true}).format(d);
const hs=d=>hm(d).replace(/\s?[صم]$/,'');
function now(){
  const T=times(),n=Date.now();let i=T.list.findIndex(p=>p.t>n),next=i<0?{...times(1).list[0],i:0}:{...T.list[i],i};
  const m=Math.max(1,Math.ceil((next.t-n)/6e4)),h=Math.floor(m/60),r=m%60;
  const hw=h===1?'ساعة':h===2?'ساعتين':ar(h)+(h<11?' ساعات':' ساعة'),rw=r===1?'دقيقة':r===2?'دقيقتين':ar(r)+(r<11?' دقايق':' دقيقة');
  return {T,next,left:'باقي '+(h?hw+(r?' و'+rw:''):rw),clock:'الساعة دلوقتي '+hm(new Date(n))};
}

/* ---------- البيانات ---------- */
let Q,Z;const load=async(u)=>(await fetch(u)).json();
const S0=[];const prep=()=>{let a=1;Q.s.forEach(s=>{S0.push(a);a+=s[2].length});S0.push(a)};
const surahAt=id=>{let i=S0.findIndex(x=>x>id);return i-1};
const pageOf=id=>{let i=Q.p.findIndex(x=>x>id);return i<0?604:i};
const ayah=(s,a)=>Q.s[s-1][2][a-1];
const juzPage=j=>pageOf(Q.j[j-1]);

/* ---------- رسمة الجامع والسما ---------- */
// ألوان لكل وقت: السما، المدينة البعيدة، حجر الجامع (نور/ضل/مدماك)، الشبابيك، المية
const PAL=[
 {s:['#050d2a','#14285f','#4a5fa5'],f:['#2c4080','#1d2e63'],st:'#8593c8',sh:'#28366d',al:'#5c6cab',ln:'#1b2755',gl:'#ffcf7a',w:['#1b2c63','#081231'],p:'#0c173d'},
 {s:['#22387c','#8d6ba3','#f6ae8e'],f:['#b688a0','#80638f'],st:'#ecc3b4',sh:'#735884',al:'#c99a9f',ln:'#543f6b',gl:'#ffdf9b',w:['#a97f9c','#3b3a70'],p:'#3d3262'},
 {s:['#0d4a98','#3a90cd','#c9e8f1'],f:['#a5cfe2','#7db2cf'],st:'#fbeccb',sh:'#bb9160',al:'#dfbd8a',ln:'#8d683f',gl:'#31506f',w:['#7fbcd6','#1d5f94'],p:'#2c5a4a'},
 {s:['#1a5596','#6a9fbd','#f7d596'],f:['#cbbf9c','#98a39d'],st:'#fbdca5',sh:'#a56f40',al:'#dcab6b',ln:'#7c4f2c',gl:'#57403a',w:['#c2ad86','#34617f'],p:'#3f4b3d'},
 {s:['#211a58','#963f74','#fd9150'],f:['#a9516a','#6d3765'],st:'#ec8e66',sh:'#55295c',al:'#b9614f',ln:'#3d1d4b',gl:'#ffd585',w:['#b45561','#321f57'],p:'#2c1844'}];
let sid=0;
const arch=(x,y,w,h)=>`M${x-w} ${y}V${y-h+w*1.25}Q${x-w} ${y-h+w*.45} ${x} ${y-h}Q${x+w} ${y-h+w*.45} ${x+w} ${y-h+w*1.25}V${y}z`;
const moonTip=(y,s=1)=>`<path d="M0 ${y}v${-9*s}" stroke="currentColor" stroke-width="${1.6*s}"/><circle cy="${y-4*s}" r="${2*s}" fill="currentColor"/><path transform="translate(0 ${y-14*s}) scale(${s})" d="M-3.600-4.200a5.200 5.200 0 1 0 7.200 0 4.300 4.300 0 1 1-7.200 0z" fill="currentColor"/>`;
function dome(x,y,s,c,id,rich){
  const R=(k)=>[[0,-84],[k*4.8,-62],[k*10.4,-36],[k*9.2,0]],P=(k,t)=>{const p=R(k),u=1-t;return [0,1].map(i=>(u*u*u*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t*t*t*p[3][i]).toFixed(1)).join(' ')};
  let l='';for(let k=-4;k<5;k++){const r=R(k);l+=`M0-84C${r[1]} ${r[2]} ${r[3]}`}
  let z='';if(rich)for(let t=.3;t<.93;t+=.115){z+='M'+P(-5,t);for(let k=-4.5;k<=5;k+=.5)z+='L'+P(k,k%1?t+.06:t)}
  return `<g transform="translate(${x} ${y}) scale(${s})" color="#f0c35c"><path d="M-46 0C-52-36-24-62 0-84 24-62 52-36 46 0z" fill="url(#${id}d)"/><path d="${l}" fill="none" stroke="${c.ln}" stroke-width="${rich?.7:1.6}" opacity=".5"/>${z?`<path d="${z}" fill="none" stroke="${c.st}" stroke-width="1.1" opacity=".55"/>`:''}<path d="M-33-12C-36-36-18-56-3-74-12-52-24-38-25-12z" fill="#fff" opacity=".2"/>${moonTip(-83,rich?1:1.5)}</g>`}
function minaret(x,y,s,c,id){
  const f=`url(#${id}m)`,bar=(w,a,b,n)=>{let d='';for(let i=0;i<=n;i++)d+=`M${(-w+2*w*i/n).toFixed(1)} ${a}V${b}`;return d};
  const corn=(a,b,y0,h,n)=>{let d='';for(let i=0;i<n;i++){const q=-b+2*b*(i+.5)/n;d+=`M${(q-b/n).toFixed(1)} ${y0-h}Q${q.toFixed(1)} ${y0-h*.1} ${(q+b/n).toFixed(1)} ${y0-h}`}return `<path d="M${-a} ${y0}L${-b} ${y0-h}H${b}L${a} ${y0}z" fill="${f}"/><path d="${d}" fill="none" stroke="${c.ln}" stroke-width=".9" opacity=".7"/>`};
  let st='';for(let q=-8;q>-74;q-=10)st+=`M-11 ${q}h22v-5h-22z`;for(let q=-100;q>-126;q-=8)st+=`M-8 ${q}h16v-4h-16z`;
  return `<g transform="translate(${x} ${y}) scale(${s})" color="#f0c35c"><path d="M-11 0v-78h22v78zM-8-95v-35h16v35z" fill="${f}"/><path d="${st}" fill="${c.al}" opacity=".5"/><path d="M3 0v-78h8v78zM3-95v-35h5v35z" fill="${c.sh}" opacity=".35"/>
  <path d="${arch(0,-34,5.5,24)}" fill="${c.sh}" opacity=".75"/><path d="${arch(0,-34,3.4,19)}" fill="${c.gl}"/><path d="${arch(0,-104,2.6,15)}" fill="${c.gl}"/>
  ${corn(11,17,-78,10,6)}<path d="M-18-88h36v-7h-36z" fill="${c.st}" opacity=".9"/><path d="${bar(17,-89,-94.500,9)}M-18-95h36" stroke="${c.ln}" stroke-width="1" opacity=".65"/>
  ${corn(8,13,-130,7,5)}<path d="M-14-137h28v-6h-28z" fill="${c.st}" opacity=".9"/><path d="${bar(13,-138,-142.500,7)}M-14-143h28" stroke="${c.ln}" stroke-width=".9" opacity=".65"/>
  <path d="M-8-143v-17M-2.700-143v-17M2.700-143v-17M8-143v-17" stroke="${c.st}" stroke-width="2"/><path d="M8-143v-17" stroke="${c.sh}" stroke-width="2"/><path d="M-9-159h18l2-5h-22z" fill="${f}"/><path d="M-6-164C-11-172-5-179 0-187 5-179 11-172 6-164z" fill="url(#${id}d)"/>${moonTip(-186,.85)}</g>`}
const cren=(a,b,y)=>{let d='';for(let x=a;x+7<=b+.1;x+=8.8)d+=`M${x.toFixed(1)} ${y}v-5q0-2.500 1.800-2.500 0-3.500 1.700-5 1.700 1.500 1.700 5 1.800 0 1.800 2.500v5z`;return d};
function mosque(c,id){ // مركزه 178، والأرض عند 330
  let s='';for(let y=268;y<328;y+=12)s+=`M104 ${y}h148v6h-148zM58 ${y>285?y:400}h46v6h-46zM252 ${y>285?y:400}h62v6h-62z`;
  const win=(x,y,w,h)=>`<path d="${arch(x,y,w+2.6,h+4)}" fill="${c.sh}" opacity=".7"/><path d="${arch(x,y,w,h)}" fill="${c.gl}"/><path d="M${x} ${y}v${-h}M${x-w} ${y-h*.33}h${2*w}M${x-w} ${y-h*.62}h${2*w}" stroke="${c.ln}" stroke-width=".8" opacity=".6"/>`;
  return `${minaret(66,330,1.05,c,id)}${minaret(300,330,.78,c,id)}${dome(120,264,.36,c,id)}${dome(236,264,.36,c,id)}
  <path d="M134 226h88v20h-88z" fill="url(#${id}b)"/>${[-36,-24,-12,0,12,24,36].map(q=>`<path d="${arch(178+q,243,3.2,13)}" fill="${c.gl}"/>`).join('')}<path d="M131 224h94v4h-94zM131 244h94v4h-94z" fill="${c.st}"/><path d="M122 264l10-16h92l10 16z" fill="url(#${id}b)"/>${dome(178,225,1,c,id,1)}
  <path d="M104 264h148v66H104z" fill="url(#${id}b)"/><path d="M58 286h46v44H58zM252 286h62v44h-62z" fill="url(#${id}b)"/><path d="${s}" fill="${c.al}" opacity=".5"/>
  <path d="${cren(104,252,264)}${cren(58,104,286)}${cren(252,314,286)}" fill="${c.st}"/><path d="M104 264h148M58 286h46M252 286h62" stroke="${c.ln}" stroke-width="1" opacity=".5"/>
  ${[118,138,218,238].map(x=>win(x,310,5,30)).join('')}${[70,90,268,288,306].map(x=>win(x,324,4.5,22)).join('')}
  <path d="M152 330v-84h52v84z" fill="url(#${id}b)"/><path d="${cren(152,204,246)}" fill="${c.st}"/><path d="M155 250h46v5h-46z" fill="${c.al}"/><path d="${arch(178,330,20,70)}" fill="${c.al}"/><path d="${arch(178,330,17,64)}" fill="${c.sh}"/><path d="${arch(178,330,13,52)}" fill="${c.ln}"/><path d="${arch(178,330,9.5,38)}" fill="${c.gl}"/>
  <path d="M178 292v38M171 303h14M171 314h14" stroke="${c.ln}" stroke-width="1" opacity=".6"/><path d="M178 272v8" stroke="${c.st}" stroke-width=".8"/><path d="M175 280h6l1.500 5-4.500 4-4.500-4z" fill="${c.gl}"/><path d="M144 330l3-4h62l3 4z" fill="${c.st}"/>`}
const palm=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-3 0Q-1-40 4-76l4 1Q4-38 4 0z"/>${[-168,-142,-118,-92,-62,-38,-12,12].map((r,i)=>`<path transform="translate(6-76) rotate(${r})" d="M0 0Q18-11 38 ${i%2?5:8}Q18-2 0 3z"/>`).join('')}</g>`;
const defs=(c,id)=>`<linearGradient id="${id}s" x2="0" y2="1"><stop stop-color="${c.s[0]}"/><stop offset=".5" stop-color="${c.s[1]}"/><stop offset=".86" stop-color="${c.s[2]}"/></linearGradient><linearGradient id="${id}d"><stop stop-color="${c.st}"/><stop offset=".42" stop-color="${c.al}"/><stop offset="1" stop-color="${c.sh}"/></linearGradient><linearGradient id="${id}m"><stop stop-color="${c.st}"/><stop offset="1" stop-color="${c.sh}"/></linearGradient><linearGradient id="${id}b"><stop stop-color="${c.st}"/><stop offset=".55" stop-color="${c.al}"/><stop offset="1" stop-color="${c.sh}"/></linearGradient><linearGradient id="${id}w" x2="0" y2="1"><stop stop-color="${c.w[0]}"/><stop offset="1" stop-color="${c.w[1]}"/></linearGradient><radialGradient id="${id}g"><stop stop-color="#fff4d2" stop-opacity=".75"/><stop offset="1" stop-color="#fff4d2" stop-opacity="0"/></radialGradient><radialGradient id="${id}l"><stop stop-color="${c.gl}" stop-opacity=".6"/><stop offset="1" stop-color="${c.gl}" stop-opacity="0"/></radialGradient>`;
function sky(x,n=Date.now(),vb='0 -36 400 426'){
  const L=x.T.list.map(p=>+p.t),sr=+x.T.sunrise,h=36e5,id='k'+(++sid);
  const ph=n<L[0]?0:n<sr+.4*h?1:n<L[2]?2:n<L[3]-.6*h?3:n<L[4]-.3*h?4:0,c=PAL[ph],lit=ph<2||ph>3;
  const day=n>sr&&n<L[3],q=day?(n-sr)/(L[3]-sr):0,cx=158-118*q,cy=262-Math.sin(Math.PI*q)*158;
  const far=(y,o,k)=>{let d=`M-400 400V${y}`;for(let X=-400;X<800;X+=26){const v=Math.abs(Math.sin(X*k)*19)|0;d+=`V${y-v}h${14+v%5}v${v%3*3}h${12-v%5}`}return `<path d="${d}V400z" fill="${o}"/>`};
  const fm=(X,y,s,o)=>`<path transform="translate(${X} ${y}) scale(${s})" fill="${o}" d="M-4 40V-30h-2v-4h3v-22h-2v-4h3q0-10 2-14 2 4 2 14h3v4h-2v22h3v4h-2v70zM12 40V2q-2-14 14-24 16 10 14 24v38z"/>`;
  return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${defs(c,id)}<clipPath id="${id}c"><path d="M-400 330h1200v70H-400z"/></clipPath></defs><path d="M-400-800h1200V0H-400z" fill="${c.s[0]}"/><path d="M-400 0h1200v390H-400z" fill="url(#${id}s)"/>
  ${ph?'':[[24,96],[46,60],[98,36],[128,14],[166,70],[206,22],[236,88],[262,44],[304,12],[338,92],[366,50],[388,120],[240,150],[150,130],[352,150],[16,170],[-60,50],[-120,120],[460,60],[520,130]].map((p,i)=>`<circle class="tw" style="animation-delay:${-i*.7}s" cx="${p[0]}" cy="${p[1]}" r="${.8+i%3*.45}" fill="#fff"/>`).join('')}
  ${day?`<circle cx="${cx}" cy="${cy}" r="64" fill="url(#${id}g)"/><circle cx="${cx}" cy="${cy}" r="17" fill="#fffaf0"/>`:`<circle cx="124" cy="112" r="52" fill="url(#${id}g)" opacity=".55"/><path transform="translate(124 112)" fill="#fdf3d4" d="M5-16a16 16 0 1 0 10 24A13.500 13.500 0 0 1 5-16z"/>`}
  <g fill="#fff" opacity="${ph==2?.5:.16}"><path d="M236 196q10-12 24-6 8-13 24-6 14-7 22 5 20-2 22 7zM-20 214q12-10 24-4 10-11 24-3 18-2 20 7z"/></g>
  ${ph&&ph<4||ph==4?`<path d="M232 176q5-5 9 0 4-5 9 0M252 190q4-4 7 0 3-4 7 0M222 198q3-3 6 0 3-3 6 0" fill="none" stroke="${c.ln}" stroke-width="1.500" stroke-linecap="round" opacity=".7"/>`:''}
  ${far(306,c.f[0],.037)}${fm(16,300,.62,c.f[0])}${fm(344,296,.8,c.f[0])}${fm(-70,300,.8,c.f[0])}${fm(470,298,.8,c.f[0])}${far(322,c.f[1],.053)}${fm(368,312,.5,c.f[1])}<path d="M-400 262h1200v70H-400z" fill="${c.s[2]}" opacity=".16"/>
  ${palm(28,332,.72,c.p)}${palm(352,332,.95,c.p)}${palm(378,332,.66,c.p)}${palm(-40,332,.9,c.p)}${palm(440,332,.9,c.p)}
  <g id="${id}q">${mosque(c,id)}</g>${lit?`<ellipse cx="178" cy="312" rx="70" ry="46" fill="url(#${id}l)"/>`:''}
  <path d="M-400 330h1200v60H-400z" fill="url(#${id}w)"/><g clip-path="url(#${id}c)" opacity=".42"><use href="#${id}q" transform="matrix(1 0 0 -1 0 661)"/></g><path d="M-400 330h1200v60H-400z" fill="url(#${id}w)" opacity=".3"/>${lit?`<ellipse cx="178" cy="344" rx="26" ry="30" fill="url(#${id}l)"/>`:''}
  <path d="M-400 329h1200v2.500H-400z" fill="${c.st}" opacity=".7"/><path class="rp" d="M30 342h56M120 348h84M236 341h60M318 352h66M70 360h74M196 366h92M-10 372h60M300 376h70M120 380h60" stroke="#fff" stroke-width="1.300" stroke-linecap="round" opacity=".3"/></svg>`;
}

/* ---------- الشاشات ---------- */
const top=(t,back)=>`<div class="top">${back?`<button class="ic" data-go="${back}" aria-label="رجوع">${ic('back')}</button>`:''}<h1>${t}</h1>${back?'':`<button class="ic" id="opt" aria-label="الإعدادات">${ic('opt')}</button>`}</div>`;
const R={};
R.home=()=>{
  const x=now(),p=get('mark',1),s=surahAt(Q.p[p-1]),k=get('kh',null),a=get('ah',[]);
  const hij=new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura',{timeZone:city()[3],day:'numeric',month:'long'}).format(new Date());
  const hr=+new Intl.DateTimeFormat('en-US',{timeZone:city()[3],hour:'numeric',hourCycle:'h23'}).format(new Date());
  const who=a.length?a[Math.floor(Date.now()/864e5)%a.length]:null,dn=k?k.j.filter(z=>z&&z.d).length:0;
  return `<section class="hero">${sky(x)}<div class="hx"><div class="ht"><div><b>إيلاف</b><span>${esc(city()[0])}، ${hij.replace(/هـ/,'').trim()} تقريبًا</span><span id="ck">${x.clock}</span></div><button class="qb" data-go="qibla">القبلة</button><button class="ic" id="opt" aria-label="الإعدادات">${ic('opt')}</button></div><div class="hn"><strong>${x.next.n} ${hm(x.next.t)}</strong><span id="lf">${x.left}</span></div></div></section>
  <section class="pt" id="pt" aria-label="مواقيت الصلاة">${pts(x)}</section>
  ${vhome()}
  <section class="sec"><h2>وردك النهارده</h2><p class="s">صفحة واحدة بتاخد دقيقتين. إنت واقف عند سورة ${Q.s[s][0]}، صفحة ${ar(p)}.</p><button class="b" data-go="page-${p}" data-w="1">كمّل القراءة</button></section>
  <section class="sec"><h2>${who?'دعوة لـ'+esc(who.n):'دعوة للوالدين'}</h2>${who?`<p class="am">${dua(who.g)}</p>`:`<p class="q" style="font-size:1.6rem">${PAR()}</p>`}<div class="row"><button class="g" data-go="ahbab">${who?'كل أحبابنا':'ضيف اسم حد غالي'}</button></div></section>
  <section class="sec"><div class="duo"><a href="#azkar-${hr<3||hr>19?2:0}">${hr<3||hr>19?'أذكار النوم':hr<12?'أذكار الصباح':'أذكار المساء'}</a><a href="#azkar-1">أذكار بعد الصلاة</a><a href="#kids">أدعية الأطفال</a><a href="#khatma">${k?`الختمة: ${ar(dn)} من ٣٠`:'ابدأ ختمة العيلة'}</a></div></section>`;
};
const pts=x=>x.T.list.map((p,i)=>`<div class="${i===x.next.i?'n':''}">${p.n}<b>${hs(i===x.next.i?x.next.t:p.t)}</b></div>`).join('');
const PAR=()=>ayah(17,24).split(' ').slice(-5).join(' ');
const dua=g=>g==='f'?'اللَّهُمَّ اغْفِرْ لَهَا وَارْحَمْهَا، وَعَافِهَا، وَاعْفُ عَنْهَا، وَأَكْرِمْ نُزُلَهَا، وَوَسِّعْ مُدْخَلَهَا':'اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ، وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ';

const norm=s=>s.replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/^سوره\s+/,'').replace(/[ً-ْ]/g,'').trim();
let qt='s';
R.quran=()=>top('القرآن الكريم')+`<button class="b" style="width:100%" data-go="page-${get('mark',1)}" data-w="1">كمّل من صفحة ${ar(get('mark',1))}</button>
<div class="tabs"><button data-qt="s" aria-pressed="${qt=='s'}">السور</button><button data-qt="j" aria-pressed="${qt=='j'}">الأجزاء</button></div>
${qt=='s'?'<input id="qs" type="search" placeholder="اكتب اسم السورة" aria-label="بحث عن سورة">':''}<div id="ql">${ql('')}</div>`;
const ql=f=>qt=='j'?Q.j.map((a,i)=>`<button class="li" data-go="page-${juzPage(i+1)}"><span class="num">${ar(i+1)}</span><span>الجزء ${ar(i+1)}</span><span class="s">صفحة ${ar(juzPage(i+1))}</span></button>`).join('')
 :Q.s.map((s,i)=>norm(s[0]).includes(norm(f))?`<button class="li" data-go="page-${pageOf(S0[i])}" data-su="${i}"><span class="num">${ar(i+1)}</span><span>سورة ${s[0]}</span><span class="s">${s[1]?'مكية':'مدنية'}، ${ar(s[2].length)} ${s[2].length<11?'آيات':'آية'}</span></button>`:'').join('')||'<p class="s" style="padding:20px 0">مفيش سورة بالاسم ده.</p>';
let wird=false,jump=-1;
R.page=p=>{
  p=Math.min(604,Math.max(1,p||1));const a=Q.p[p-1],b=p<604?Q.p[p]:S0[114];let h='',jz=Q.j.filter(x=>x<b).length;
  for(let id=a;id<b;id++){const s=surahAt(id),v=id-S0[s];
    if(!v){h+=`<span class="sh" id="su${s}">سورة ${Q.s[s][0]}</span>`;if(s&&s!=8)h+=`<span class="bs">${Q.s[0][2][0]}</span>`}
    h+=`<span class="ay" role="button" tabindex="0" data-ay="${id}">${Q.s[s][2][v]}<i> ${ar(v+1)}</i></span> `}
  const mk=get('mark',1)===p;
  return top(`<span style="font-size:1.15rem">سورة ${Q.s[surahAt(a)][0]}</span><br><span class="s" style="font-weight:500">صفحة ${ar(p)}، الجزء ${ar(jz)}</span>`,'quran')+
  `<p class="s tip">دوس على أي آية تسمعها وتشوف تفسيرها.</p><div class="pg q">${h}</div><button class="g" style="width:100%;margin-bottom:8px" id="mk" data-p="${p}" ${mk?'disabled':''}>${mk?'مكانك محفوظ هنا':'احفظ مكاني هنا'}</button>
  <div class="bar"><button class="g" data-pg="${p-1}" ${p<2?'disabled':''}>السابقة</button><button class="b" data-pg="${p+1}" ${p>603?'disabled':''}>التالية</button></div>`;
};
/* ---------- التفسير الميسر ---------- */
let TF=null,tn=0; // بيتحمل أول مرة بس. t = النصوص، i = رقم النص لكل آية
const mark=id=>document.querySelectorAll('.ay').forEach(a=>a.classList.toggle('on',+a.dataset.ay===id));
const tfText=t=>esc(t).replace(/﴿[^﴾]*﴾/g,x=>`<span class="tq">${x}</span>`);
async function tafsir(id){
  const me=++tn,s=surahAt(id),v=id-S0[s],nm=`سورة ${Q.s[s][0]}، آية ${ar(v+1)}`;mark(id);
  const shell=(b,f='')=>{D.innerHTML=`<div class="f tf"><div class="th"><h2 tabindex="-1">${nm}</h2><button class="g" data-x>اقفل</button></div><p class="q tv">${Q.s[s][2][v]}</p>${b}${f}</div>`;if(!D.open)D.showModal();D.scrollTop=0};
  if(!TF){shell('<p class="s" role="status">بنحمّل التفسير...</p>');try{TF=await load('data/tafsir.json')}catch(e){if(me===tn&&D.open)shell('<p role="status">التفسير ما اتحملش. اتأكد من النت وجرّب تاني.</p>',`<button class="b" data-ay="${id}">جرّب تاني</button>`);return}if(me!==tn||!D.open)return}
  const k=TF.i[id-1];let a=id,z=id;while(a>1&&TF.i[a-2]===k)a--;while(z<6236&&TF.i[z]===k)z++;
  const parts=TF.t[k].split('[التفسير]'),body=parts.pop().trim(),intro=parts.join('').trim(),rng=a<z?`تفسير الآيات من ${ar(a-S0[s]+1)} إلى ${ar(z-S0[s]+1)}`:'التفسير';
  shell(`<h3>${rng}</h3><div class="am tx">${tfText(body)}</div>${intro?`<details><summary>عن السورة</summary><div class="am tx">${tfText(intro)}</div></details>`:''}`,
  `<p class="s">التفسير الميسر، مجمع الملك فهد لطباعة المصحف الشريف.</p><div class="row"><button class="g" data-ay="${a-1}" ${a<2?'disabled':''}>اللي قبلها</button><button class="b" data-ay="${z+1}" ${z>6235?'disabled':''}>اللي بعدها</button></div><div class="row"><button class="g" data-hr="${id}">اسمع الآية</button><button class="g" data-ts="${id}">ابعت الآية وتفسيرها</button></div>`);
}
function shareTafsir(id){const s=surahAt(id),v=id-S0[s],t=TF.t[TF.i[id-1]].split('[التفسير]').pop().trim();return share(`﴿${Q.s[s][2][v]}﴾\n[${Q.s[s][0]}: ${ar(v+1)}]\n\nالتفسير الميسر:\n${t}`)}
D.addEventListener('close',()=>{tn++;mark(cur)});
/* ---------- التلاوة ---------- */
// المعرّف، الاسم، الجودات المتاحة (الأول هو الأساسي). المصدر: cdn.islamic.network
const QARI=[['ar.husary','محمود خليل الحصري',[64,128]],['ar.minshawi','محمد صديق المنشاوي',[128]],['ar.abdulsamad','عبد الباسط عبد الصمد',[64]],['ar.husarymujawwad','الحصري (مجوّد)',[64,128]],['ar.muhammadjibreel','محمد جبريل',[128]],['ar.alafasy','مشاري العفاسي',[64,128]],['ar.mahermuaiqly','ماهر المعيقلي',[64,128]],['ar.abdurrahmaansudais','عبد الرحمن السديس',[64,192]]];
const qari=()=>QARI.find(q=>q[0]===get('qari',''))||QARI[0],PL=$('#pl'),qa=new Audio(),nx=new Audio();
const recUrl=(id,b=0)=>`https://cdn.islamic.network/quran/audio/${qari()[2][b]}/${qari()[0]}/${id}.mp3`;
let cur=0,qb=0,qs='';qa.preload='auto';nx.preload='auto';
const PI={play:'<path d="M8 5v14l11-7z" fill="currentColor"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',nxt:'<path d="m14 6-6 6 6 6"/>',prv:'<path d="m10 6 6 6-6 6"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>'},pi=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${PI[n]}</svg>`;
function player(){
  document.body.classList.toggle('pl',!!cur);PL.hidden=!cur;if(!cur)return;
  const s=surahAt(cur),on=qs==='on'||qs==='load',cont=get('cont',false);
  PL.innerHTML=`<div class="p1"><div><b>${Q.s[s][0]}، آية ${ar(cur-S0[s]+1)}</b><span role="status">${qs==='load'?'بيحمّل...':qs==='err'?(framed?'الصوت بيشتغل من رابط التطبيق، مش من هنا.':'التلاوة محتاجة نت. جرّب تاني.'):'الشيخ '+qari()[1]}</span></div><button class="ic" data-pl="x" aria-label="اقفل التلاوة">${pi('x')}</button></div>
  <div class="p2"><button class="ic" data-pl="prv" aria-label="الآية اللي قبلها" ${cur<2?'disabled':''}>${pi('prv')}</button><button class="ic pp" data-pl="pp" aria-label="${on?'وقّف':'شغّل'}">${pi(on?'pause':'play')}</button><button class="ic" data-pl="nxt" aria-label="الآية اللي بعدها" ${cur>6235?'disabled':''}>${pi('nxt')}</button><button class="g" data-pl="cont" aria-pressed="${cont}">كمّل لوحده</button></div>
  <div class="p2"><button class="b" data-pl="tf">التفسير</button><button class="g" data-pl="q">غيّر الشيخ</button></div>`;
}
function recite(id,keep){
  if(id<1||id>6236)return;cur=id;qb=keep?qb:0;qs='load';
  const p=pageOf(id);if(location.hash!=='#page-'+p)location.replace('#page-'+p);
  qa.src=recUrl(id,qb);const r=qa.play();if(r)r.catch(e=>{if(e.name==='NotAllowedError'){qs='';player()}});
  mark(id);player();const e=$(`[data-ay="${id}"]`);if(e){const b=e.getBoundingClientRect();if(b.top<60||b.bottom>innerHeight-260)e.scrollIntoView({block:b.height>innerHeight-340?'start':'center',behavior:'smooth'})}
  if('mediaSession' in navigator&&window.MediaMetadata){const s=surahAt(id);navigator.mediaSession.metadata=new MediaMetadata({title:`سورة ${Q.s[s][0]}، آية ${ar(id-S0[s]+1)}`,artist:qari()[1],album:'إيلاف'})}
}
const hush=()=>{cur=0;qs='';qa.pause();qa.removeAttribute('src');qa.load();mark(0);player()};
qa.onplaying=()=>{if(!cur)return;qs='on';player();if(get('cont',false)&&cur<6236)nx.src=recUrl(cur+1,qb)};
qa.onpause=()=>{if(cur&&qs==='on'&&!qa.ended){qs='';player()}};
qa.onended=()=>{if(!cur)return;if(get('cont',false)&&cur<6236)recite(cur+1,true);else{qs='';player()}};
qa.onerror=()=>{if(!cur||!qa.getAttribute('src'))return;if(qb+1<qari()[2].length&&navigator.onLine){qb++;qa.src=recUrl(cur,qb);qa.play().catch(()=>{})}else{qs='err';player()}};
if('mediaSession' in navigator)try{[['play',()=>qa.play()],['pause',()=>qa.pause()],['nexttrack',()=>recite(cur+1)],['previoustrack',()=>recite(cur-1)]].forEach(([a,f])=>navigator.mediaSession.setActionHandler(a,()=>{if(cur)f()}))}catch(e){}
function pickQari(){
  D.innerHTML=`<div class="f"><div class="th"><h2>اختار الشيخ</h2><button class="g" data-x>اقفل</button></div><p class="s">اختيارك بيتثبت لحد ما تغيّره.</p><div>${QARI.map(q=>`<button class="li" data-q="${q[0]}" aria-pressed="${q===qari()}"><span class="num">${q===qari()?'✓':''}</span><span>${q[1]}</span></button>`).join('')}</div></div>`;if(!D.open)D.showModal();D.scrollTop=0}
function plAct(a){
  if(a==='x')return hush();if(a==='prv')return recite(cur-1);if(a==='nxt')return recite(cur+1);if(a==='tf')return tafsir(cur);if(a==='q')return pickQari();
  if(a==='cont'){set('cont',!get('cont',false));return player()}
  if(qs==='on'||qs==='load'){qs='';qa.pause();return player()}
  if(qs==='err'||qa.ended||!qa.getAttribute('src'))return recite(cur);qa.play().catch(()=>{})}
R.azkar=i=>{
  if(i==null)return top('الأذكار')+`<a class="li" href="#kids"><span class="num">${ar(6)}</span><span>أدعية الأطفال</span></a>`+Z.c.map((c,i)=>`<a class="li" href="#azkar-${i}"><span class="num">${ar(c[2].length)}</span><span>${c[1]}</span></a>`).join('')+'<p class="s" style="padding:16px 0">من كتاب حصن المسلم للشيخ سعيد بن علي بن وهف القحطاني.</p>';
  const c=Z.c[i]||Z.c[0];cnt=c[2].map(x=>0);
  return top(c[1],'azkar')+'<p class="s" style="margin:-6px 0 14px">دوس على الذكر كل ما تقوله.</p>'+c[2].map((x,k)=>`<button class="z" data-z="${k}" data-c="${x[1]}"><span class="am">${esc(x[0])}</span>${x[2].map(n=>`<small>${esc(n)}</small>`).join('')}<span class="c"><span class="cn">${ar(x[1])}</span><span class="t"><i style="width:0"></i></span></span></button>`).join('');
};
let cnt=[];
const K={
 wake:'<rect width="400" height="170" fill="#ffc46b"/><circle cx="290" cy="96" r="46" fill="#fff0c2"/><path d="M0 120q100-40 200 0t200 0v50H0z" fill="#e8794a"/><rect x="50" y="84" width="150" height="46" rx="10" fill="#2a5caa"/><rect x="42" y="56" width="14" height="92" rx="5" fill="#5a3321"/><rect x="194" y="94" width="12" height="54" rx="5" fill="#5a3321"/><ellipse cx="84" cy="80" rx="26" ry="13" fill="#fff"/>',
 bath:'<rect width="400" height="170" fill="#8ed1dc"/><path d="M0 130h400v40H0z" fill="#3c8ea3"/><path d="M130 84h140q-4 50-34 54h-72q-30-4-34-54z" fill="#fff"/><path d="M196 84V48q0-18 20-18t20 16v8" fill="none" stroke="#24566b" stroke-width="10" stroke-linecap="round"/><path d="M236 60q9 14 0 18-9-4 0-18z" fill="#1c7fb0"/><circle cx="90" cy="60" r="12" fill="#fff" opacity=".7"/><circle cx="314" cy="50" r="17" fill="#fff" opacity=".7"/><circle cx="342" cy="88" r="8" fill="#fff" opacity=".7"/>',
 door:'<rect width="400" height="170" fill="#a9d8f2"/><path d="M0 138h400v32H0z" fill="#e0b67a"/><path d="M130 138V66l70-42 70 42v72z" fill="#f4efe3"/><path d="M116 72l84-52 84 52" fill="none" stroke="#c4471f" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M180 138V96q20-24 40 0v42z" fill="#1c4596"/><circle cx="212" cy="116" r="3" fill="#ffd489"/><path d="M176 170l8-32h32l8 32z" fill="#f3dcb4"/><circle cx="330" cy="40" r="17" fill="#fff3cf"/>',
 food:'<rect width="400" height="170" fill="#f6b79a"/><path d="M0 118h400v52H0z" fill="#b4532f"/><ellipse cx="200" cy="120" rx="92" ry="22" fill="#fff"/><ellipse cx="200" cy="116" rx="66" ry="13" fill="#dfe8f5"/><path d="M146 114q10-40 54-40t54 40q-54 18-108 0z" fill="#e9a23f"/><circle cx="180" cy="94" r="5" fill="#b4532f"/><circle cx="208" cy="86" r="5" fill="#b4532f"/><circle cx="228" cy="102" r="5" fill="#b4532f"/><path d="M180 60q-9-12 0-22M206 58q-9-12 0-22" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M322 82h34l-5 44h-24z" fill="#fff" opacity=".85"/>',
 rain:'<rect width="400" height="170" fill="#6b8fc0"/><path d="M0 142h400v28H0z" fill="#3f6291"/><path d="M110 78a28 28 0 0 1 24-44 40 40 0 0 1 74-8 34 34 0 0 1 54 24 18 18 0 0 1 0 36H120z" fill="#fff"/><path d="M130 104l-8 22M166 100l-8 22M202 104l-8 22M238 100l-8 22" stroke="#d6ecff" stroke-width="6" stroke-linecap="round"/><path d="M276 118a42 42 0 0 1 84 0z" fill="#e8633a"/><path d="M318 76v62q0 10-11 8" stroke="#14223f" stroke-width="5" fill="none" stroke-linecap="round"/>',
 sleep:'<rect width="400" height="170" fill="#1b2a60"/><path d="M320 24a32 32 0 1 0 22 48A28 28 0 0 1 320 24z" fill="#fdf3d4"/><circle cx="60" cy="34" r="3" fill="#fff"/><circle cx="160" cy="24" r="2.500" fill="#fff"/><circle cx="236" cy="50" r="3" fill="#fff"/><path d="M0 144h400v26H0z" fill="#0f1a42"/><rect x="70" y="98" width="200" height="40" rx="12" fill="#e8633a"/><ellipse cx="102" cy="96" rx="32" ry="14" fill="#fff"/><circle cx="108" cy="84" r="16" fill="#e5b48c"/><path d="M92 82a16 16 0 0 1 31-5q-16 4-31 5z" fill="#33200f"/><rect x="58" y="70" width="12" height="82" rx="5" fill="#7c4a2d"/><rect x="268" y="90" width="12" height="62" rx="5" fill="#7c4a2d"/>'};
R.kids=()=>top('أدعية الأطفال','azkar')+Z.k.map(k=>`<article class="kid"><svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${K[k[1]]}</svg><div><h2>${k[0]}</h2><p class="am">${esc(k[2])}</p></div></article>`).join('');
/* ---------- القبلة ---------- */
// انحراف البوصلة المغناطيسي لكل مدينة (WMM، ديسمبر ٢٠٢٦)
const MAG={"القاهرة":4.8,"الجيزة":4.8,"الإسكندرية":4.9,"بورسعيد":4.9,"السويس":4.8,"الإسماعيلية":4.8,"دمياط":4.9,"المنصورة":4.9,"الزقازيق":4.8,"طنطا":4.8,"المحلة الكبرى":4.9,"بنها":4.8,"شبين الكوم":4.8,"دمنهور":4.9,"كفر الشيخ":4.9,"الفيوم":4.7,"بني سويف":4.7,"المنيا":4.6,"أسيوط":4.5,"سوهاج":4.5,"قنا":4.4,"الأقصر":4.4,"أسوان":4.2,"الغردقة":4.5,"شرم الشيخ":4.6,"العريش":4.9,"مرسى مطروح":4.7,"الخارجة":4.4,"مكة المكرمة":3.5,"المدينة المنورة":3.9,"الرياض":3.1,"جدة":3.6,"الدمام":3,"دبي":2.2,"أبوظبي":2.2,"الكويت":3.7,"الدوحة":2.6,"القدس":5,"غزة":4.9,"الخرطوم":3.6,"طرابلس":3.5};
const DIR=['الشمال','الشمال الشرقي','الشرق','الجنوب الشرقي','الجنوب','الجنوب الغربي','الغرب','الشمال الغربي'];
const m360=x=>(x%360+360)%360,rad=Math.PI/180;
const qib=()=>{const c=city();return adhan.Qibla(new adhan.Coordinates(c[1],c[2]))};
function sun(d=new Date()){ // سمت الشمس وارتفاعها
  const c=city(),n=d/864e5-10957.5,g=(357.529+.98560028*n)*rad,q=280.459+.98564736*n,L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*rad,e=23.439*rad;
  const ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)),dc=Math.asin(Math.sin(e)*Math.sin(L)),H=(280.46062+360.98564737*n+c[2])*rad-ra,la=c[1]*rad;
  return {az:m360(Math.atan2(-Math.sin(H),Math.tan(dc)*Math.cos(la)-Math.sin(la)*Math.cos(H))/rad),al:Math.asin(Math.sin(la)*Math.sin(dc)+Math.cos(la)*Math.cos(dc)*Math.cos(H))/rad}}
const deg=x=>ar(Math.round(x))+'°';
R.qibla=()=>{const b=qib(),s=sun(),mg=Math.round(m360(b-MAG[city()[0]])),d=m360(b-s.az+180)-180,day=s.al>4&&s.al<75,can=!framed&&'DeviceOrientationEvent' in window;
  const at=(a,r)=>`translate(${150+r*Math.sin(a*rad)} ${150-r*Math.cos(a*rad)})`;
  if(city()[0]==='مكة المكرمة')return top('القبلة','home')+'<p>إنت في مكة، فالاتجاه بيختلف من شارع لشارع. اتبع علامات القبلة في أقرب مسجد أو في الفندق.</p>';
  return top('القبلة','home')+`<p>من ${esc(city()[0])}، القبلة ناحية <b>${DIR[Math.round(b/45)%8]}</b>.</p>
  <div class="qd"><svg viewBox="0 0 300 300" role="img" aria-label="القبلة على ${deg(b)} من الشمال"><path d="M150 2l9 15h-18z" fill="var(--hot)" id="qp" visibility="hidden"/><g id="qr"><circle cx="150" cy="150" r="128" fill="var(--card)"/>${Array.from({length:72},(_,i)=>`<path transform="rotate(${i*5} 150 150)" d="M150 24v${i%6?5:11}" stroke="var(--soft)" stroke-width="${i%6?1:2}"/>`).join('')}
  ${['ش','ق','ج','غ'].map((t,i)=>`<g transform="${at(i*90,96)}"><text class="up" y="7" text-anchor="middle" font-size="20" font-weight="800" fill="${i?'var(--soft)':'var(--ink)'}">${t}</text></g>`).join('')}
  ${day?`<g transform="${at(s.az,66)}"><circle r="11" fill="#f2a51f"/>${Array.from({length:8},(_,i)=>`<path transform="rotate(${i*45})" d="M0-15v-5" stroke="#f2a51f" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`:''}
  <g transform="rotate(${b} 150 150)"><path d="M150 150V62" stroke="var(--blue)" stroke-width="7" stroke-linecap="round"/><path d="M150 44l15 25h-30z" fill="var(--blue)"/></g><circle cx="150" cy="150" r="8" fill="var(--blue)"/>
  <g transform="${at(b,128)}"><g class="up"><rect x="-17" y="-17" width="34" height="34" rx="3" fill="#14161c" stroke="var(--bg)" stroke-width="3"/><path d="M-15.500-6h31v5h-31z" fill="#e3b04b"/><path d="M3 5h7v10.500H3z" fill="#e3b04b"/></g></g></g></svg></div>
  <p id="qs2" class="qm" role="status">${can?'':'الشمال فوق، والكعبة على اتجاه السهم. السهم المتحرك بيشتغل من أيقونة التطبيق، مش من هنا.'}</p>
  ${can?'<button class="b" id="qgo" style="width:100%;margin-bottom:14px">شغّل البوصلة</button>':''}
  ${day?`<div class="per"><h2>بالشمس دلوقتي</h2><p>${Math.abs(d)<8?'القبلة في نفس ناحية الشمس تقريبًا.':`اقف ووشك ناحية الشمس، ولف ${d>0?'يمين':'شمال'} حوالي ${deg(Math.abs(d))}. ${Math.abs(d)<60?'':Math.abs(d)<120?'يعني ربع لفة تقريبًا.':'يعني تقريبًا الشمس هتبقى ورا ضهرك.'}`}</p><p class="s">ما تبصش للشمس مباشرة.</p></div>`:''}
  <div class="per"><h2>ببوصلة موبايلك</h2><p>افتح تطبيق البوصلة، ولف لحد ما يقرا <b>${deg(mg)}</b>. وشك كده للقبلة.</p><p class="s">ابعد عن المعادن والعربية. لو مفعّل "الشمال الحقيقي" في إعدادات البوصلة، الرقم يبقى ${deg(b)}.</p></div>
  <p class="s">الاتجاه محسوب من وسط المدينة المختارة، وهو تقريبي. لو في مسجد قريب، امشي على قبلته.</p>`};
let qoff=null;
// لازم يتنده جوه الضغطة نفسها، عشان الآيفون يقبل طلب الإذن
const askMotion=()=>{const D0=window.DeviceOrientationEvent;if(!D0)return Promise.resolve('none');if(!D0.requestPermission)return Promise.resolve('granted');try{return D0.requestPermission().catch(()=>'error')}catch(e){return Promise.resolve('error')}};
async function compass(asked){
  const res=await asked;for(let i=0;i<20&&!$('#qr');i++)await new Promise(r=>setTimeout(r,50));
  const msg=$('#qs2'),btn=$('#qgo');if(!msg||!btn)return;if(qoff)qoff();
  if(res!=='granted'){btn.hidden=false;msg.textContent=res==='denied'?'الموبايل رافض إذن الحركة. اقفل التطبيق خالص وافتحه، ودوس القبلة، واختار "سماح".':res==='none'?'الجهاز ده مفيهوش بوصلة. استخدم الطريقة اللي تحت.':'دوس "شغّل البوصلة" ووافق على الإذن.';return}
  const b=qib(),mg=MAG[city()[0]];let seen=false,any=false,on=false,rot=0,src='';
  btn.hidden=true;msg.textContent='امسك الموبايل مفرود زي الطبق ولف ببطء.';
  const f=e=>{const g=$('#qr');if(!g)return qoff&&qoff();any=any||e.alpha!=null;
    // الآيفون بيبعت webkitCompassHeading، والأندرويد بيبعت قراءة مطلقة. بنختار حسب اللي يوصل فعلًا
    const ios=typeof e.webkitCompassHeading==='number',h=ios?e.webkitCompassHeading:e.absolute===true&&e.alpha!=null?360-e.alpha:null;
    if(h==null||!isFinite(h)||h<0||(src==='ios'&&!ios))return;if(ios)src='ios';seen=true;
    const t=m360(h+mg+((screen.orientation&&screen.orientation.angle)||0)),df=m360(b-t+180)-180;rot+=(m360(-t-rot+180)-180)*.35;
    g.setAttribute('transform',`rotate(${rot.toFixed(2)} 150 150)`);g.querySelectorAll('.up').forEach(u=>u.setAttribute('transform',`rotate(${(-rot).toFixed(2)})`));$('#qp').setAttribute('visibility','visible');
    const ok=Math.abs(df)<(on?7:4);if(ok&&!on)try{navigator.vibrate&&navigator.vibrate(60)}catch(_){ }on=ok;msg.classList.toggle('ok',ok);
    const poor=ios&&(e.webkitCompassAccuracy<0||e.webkitCompassAccuracy>25);
    msg.textContent=(ok?'إنت على القبلة':`لف ${df>0?'يمين':'شمال'} ${deg(Math.abs(df))}`)+(poor?'، بس البوصلة مش دقيقة: حرّك الموبايل على شكل رقم 8':'')};
  addEventListener('deviceorientation',f);addEventListener('deviceorientationabsolute',f);
  const t=setTimeout(()=>{if(seen||!$('#qr'))return;btn.hidden=false;msg.textContent=any?'حساس الحركة شغال، بس الموبايل مش بيبعت اتجاه الشمال. افتح الإعدادات، الخصوصية والأمن، خدمات الموقع، خدمات النظام، وشغّل "معايرة البوصلة".':'الموبايل ما بعتش أي قراءة. اقفل التطبيق خالص وافتحه، ودوس القبلة تاني.'},5000);
  qoff=()=>{removeEventListener('deviceorientation',f);removeEventListener('deviceorientationabsolute',f);clearTimeout(t);qoff=null};
}
/* ---------- صوت الغاليين ---------- */
// التسجيلات في IndexedDB على الموبايل نفسه. vo = {رقم الصلاة:{id,n}}
const MAX=30,U={};let db=null;
const dbo=()=>new Promise((ok,no)=>{const q=indexedDB.open('sabeel',1);q.onupgradeneeded=()=>q.result.createObjectStore('voice');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
const tx=(m,f)=>new Promise((ok,no)=>{const t=db.transaction('voice',m),q=f(t.objectStore('voice'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)});
const vo=()=>get('vo',{});
async function loadVoices(){
  try{db=await dbo();const used=new Set(Object.values(vo()).map(v=>v.id));
    for(const id of await tx('readonly',o=>o.getAllKeys())){if(!used.has(id)){await tx('readwrite',o=>o.delete(id));continue}
      const b=await tx('readonly',o=>o.get(id));U[id]=URL.createObjectURL(new Blob([b.d],{type:b.t}))}}catch(e){}
}
const heard=()=>Object.entries(vo()).filter(([,v])=>U[v.id]);
function vhome(){const h=heard();
  return `<section class="sec vh"><h2>صوت الغاليين</h2>${h.length?`<p>${h.map(([i,v])=>`${PN[i]} بصوت ${esc(v.n)}`).join('، ')}</p>`:'<p>خلّي اللي بتحبهم يفكّروك بالصلاة بصوتهم.</p>'}<button class="b" data-go="voices">${h.length?'اسمع وعدّل':'ضيف صوت'}</button></section>`}
R.voices=()=>{const v=vo(),T=times().list;
  return top('صوت الغاليين','home')+`<p style="margin-bottom:8px">رسالة قصيرة بصوت حد بتحبه، تسمعها وقت الصلاة.</p>
  ${PN.map((n,i)=>{const x=v[i],ok=x&&U[x.id];return `<div class="vr"><div><b>${n}</b><span class="s">${ok?'بصوت '+esc(x.n):hm(T[i].t)}</span></div>${ok?`<button class="b" data-vp="${i}">اسمع</button><button class="g" data-ve="${i}" aria-label="تعديل صوت ${n}">عدّل</button>`:`<button class="g" data-ve="${i}" aria-label="ضيف صوت ${n}">ضيف صوت</button>`}</div>`}).join('')}
  <div class="per" style="margin-top:22px"><h2>اطلب تسجيل من أهلك</h2><p>ابعت لهم رسالة على واتساب، وهم يردوا عليك بتسجيل قصير.</p><button class="b" id="va">ابعت الطلب</button></div>
  <p class="s">دي معاينة. التنبيه التلقائي وقت الصلاة هيشتغل في نسخة المتجر. التسجيلات محفوظة على موبايلك بس.</p>`};
function voiceForm(i){const x=vo()[i]||{n:''},old=U[x.id];let f=null,url=null;
  D.innerHTML=`<form class="f" id="vf"><h2>صوت صلاة ${PN[i]}</h2><label for="vn">صوت مين؟</label><input id="vn" maxlength="30" value="${esc(x.n)}" placeholder="مثلًا: ماما" required>
  <label class="pick" for="vi"><span id="vl">${old?'غيّر التسجيل':'اختار التسجيل'}</span></label><input id="vi" class="vis" type="file" accept="audio/*,.opus,.ogg,.m4a,.mp3,.aac,.wav">
  <p class="s" id="vm" role="status">من واتساب: دوس مطوّل على التسجيل، وبعدها مشاركة، ثم "حفظ في الملفات". آخره ${ar(MAX)} ثانية.</p>
  <fieldset><legend>يشتغل مع</legend>${PN.map((n,k)=>`<label><input type="checkbox" name="pr" value="${k}" ${k===i||(x.id&&(vo()[k]||{}).id===x.id)?'checked':''}><span>${n}</span></label>`).join('')}</fieldset>
  <button class="b" id="vs">احفظ</button><div class="row">${old?'<button type="button" class="g" id="vd">شيل الصوت</button>':''}<button type="button" class="g" data-x>اقفل</button></div></form>`;D.showModal();
  const m=$('#vm'),save=$('#vs');
  $('#vi').onchange=e=>{const g=e.target.files[0];if(!g)return;f=null;save.disabled=true;m.textContent='بنجرّب التسجيل...';if(url)URL.revokeObjectURL(url);
    if(g.size>15e6){m.textContent='الملف كبير قوي. اختار تسجيل أقصر.';save.disabled=false;return}
    const t=/\.(opus|ogg)$/i.test(g.name)?'audio/ogg':/\.m4a$/i.test(g.name)?'audio/mp4':g.type||'audio/mpeg',b=new Blob([g],{type:t});url=URL.createObjectURL(b);
    const a=new Audio();a.preload='metadata';let done=false;
    const end=(ok)=>{if(done)return;done=true;save.disabled=false;if(!$('#vl'))return;
      if(!ok){m.textContent='الموبايل مش قادر يشغّل النوع ده. سجّل من تطبيق "المذكرات الصوتية" واحفظه في الملفات.';return}
      f={b,t};$('#vl').textContent=g.name;m.textContent=isFinite(a.duration)&&a.duration>MAX+.5?`التسجيل طويل، وهيشتغل أول ${ar(MAX)} ثانية منه بس.`:'التسجيل تمام.'};
    a.onloadedmetadata=()=>end(true);a.onerror=()=>end(false);setTimeout(()=>end(false),8000);a.src=url;a.load()};
  $('#vf').onsubmit=async e=>{e.preventDefault();const n=$('#vn').value.trim(),pr=[...document.querySelectorAll('[name=pr]:checked')].map(c=>+c.value);
    if(!f&&!old){m.textContent='اختار التسجيل الأول.';return}if(!n)return;if(!pr.length){m.textContent='اختار صلاة واحدة على الأقل.';return}
    let id=x.id;if(f){id='v'+Date.now();const d=await f.b.arrayBuffer();let kept=true;try{await tx('readwrite',o=>o.put({d,t:f.t},id))}catch(_){kept=false}U[id]=url;if(!kept)toast('اتضاف، بس مش هيفضل محفوظ بعد ما تقفل')}
    const v=vo();if(x.id)for(const k in v)if(v[k].id===x.id)delete v[k];pr.forEach(k=>v[k]={id,n});set('vo',v);D.close();draw();if(f&&db)toast('اتحفظ الصوت')};
  const d=$('#vd');if(d)d.onclick=()=>{const o=vo(),v={...o};delete v[i];set('vo',v);D.close();draw();toast('اتشال الصوت',()=>set('vo',o))};
}
let au=null,ast=0;const G=$('#ring');
const stop=()=>{clearTimeout(ast);if(au){au.pause();au=null}G.classList.remove('on')};
function ring(i){const x=vo()[i],T=times(),t=T.list[i].t;stop();if(cur)hush();
  G.innerHTML=`<div class="rs">${sky({T},+t+6e4,'-22 0 400 390')}</div><div class="rt"><span>${hm(t)}</span><h2>حان وقت صلاة ${PN[i]}</h2><p>بصوت ${esc(x.n)}</p></div><div class="wv" aria-hidden="true">${'<i></i>'.repeat(9)}</div><div class="rb"><button id="ra">اسمع تاني</button><button id="rc">قايم أصلي</button></div>`;
  G.showModal();
  const play=()=>{stop();au=new Audio(U[x.id]);G.classList.add('on');au.onended=()=>{clearTimeout(ast);G.classList.remove('on')};au.play().catch(()=>{G.classList.remove('on');toast('التسجيل ما اشتغلش. جرّب تسجيل تاني')});ast=setTimeout(stop,MAX*1e3)};
  $('#ra').onclick=play;$('#rc').onclick=()=>G.close();play()}
G.addEventListener('close',stop);
R.khatma=()=>{
  const k=get('kh',null);
  if(!k){const a=get('ah',[]);return top('ختمة العيلة')+`<p style="margin-bottom:18px">قسّموا الـ٣٠ جزء بينكم، وعلّم على كل جزء يخلص. إنت بتنظمها من موبايلك وتبعت التقسيمة على جروب العيلة.</p><form class="f" id="kf"><label for="kn">الختمة مهداة لروح مين؟</label><input id="kn" list="al" maxlength="60" placeholder="مثلًا: جدي محمد" required><datalist id="al">${a.map(x=>`<option value="${esc(x.n)}">`).join('')}</datalist><button class="b">ابدأ الختمة</button></form>`}
  const d=k.j.filter(x=>x&&x.d).length,m=k.j.filter(x=>x&&x.n).length;
  return top('ختمة العيلة')+`<h2>إلى روح ${esc(k.n)}</h2><p class="s" style="margin-bottom:8px">${d==30?'الختمة كملت، تقبل الله منكم.':`خلص ${ar(d)} من ٣٠، ومتوزع ${ar(m)}. دوس على أي جزء.`}</p><div class="pr"><i style="width:${d/.3}%"></i></div>
  <div class="gr">${k.j.map((x,i)=>`<button data-j="${i}" class="${x?x.d?'d':'m':''}" aria-label="الجزء ${ar(i+1)}${x&&x.n?' '+esc(x.n):''}${x&&x.d?' خلص':''}">${ar(i+1)}<small>${x&&x.n?esc(x.n):x&&x.d?'خلص':'فاضي'}</small></button>`).join('')}</div>
  <div class="row"><button class="b" id="ks">ابعت التقسيمة للعيلة</button><button class="g" id="kx">ختمة جديدة</button></div>`;
};
R.ahbab=()=>{const a=get('ah',[]);
  return `<section class="wq" style="padding-top:calc(30px + env(safe-area-inset-top))"><h2>التطبيق ده وقف على روح ${esc(FOUNDERS)}</h2><p class="q">${PAR()}</p><p style="font-size:.9rem">ادعوا لهم بالرحمة</p></section>
  <h2 style="margin-bottom:12px">أحبابنا اللي سبقونا</h2>${a.map((x,i)=>`<article class="per"><h2>${esc(x.n)}</h2><p class="am">${dua(x.g)}</p><div class="row"><button class="b" data-as="${i}">اطلب لهم دعوة</button><button class="g" data-ad="${i}" style="flex:0 1 auto">امسح</button></div></article>`).join('')||'<p class="s" style="margin-bottom:14px">ضيف اسم حد غالي عليك، وكل يوم هيظهر لك دعاء له، وتقدر تبعته لأهله.</p>'}
  <form class="f" id="af" style="margin-top:20px"><label for="an">الاسم</label><input id="an" maxlength="60" placeholder="مثلًا: الحاجة فاطمة" required><div class="tabs" style="margin:0" role="group" aria-label="النوع"><button type="button" data-g="m" aria-pressed="true">متوفى</button><button type="button" data-g="f" aria-pressed="false">متوفاة</button></div><button class="b">ضيف الاسم</button></form>`};

/* ---------- مشاركة ---------- */
async function share(t){
  if(APP_URL)t+='\n\nمن تطبيق إيلاف: '+APP_URL;
  if(native&&P.Share){try{await P.Share.share({text:t,dialogTitle:'ابعت'})}catch(e){}return}
  D.innerHTML=`<div class="f"><h2>ابعت الرسالة</h2><p style="white-space:pre-wrap;background:var(--card);border-radius:14px;padding:14px">${esc(t)}</p><div class="row"><a class="b" style="text-align:center;text-decoration:none" href="https://wa.me/?text=${encodeURIComponent(t)}" target="_blank" rel="noopener">واتساب</a><button class="g" id="cp">انسخ</button><button class="g" data-x>اقفل</button></div></div>`;if(!D.open)D.showModal();D.scrollTop=0;
  $('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(t);D.close();toast('اتنسخت')}catch(e){toast('حدد النص وانسخه')}};
}
let tt;const toast=(m,undo)=>{const e=$('#toast');e.innerHTML=`<span>${esc(m)}</span>`+(undo?'<button>تراجع</button>':'');e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,undo?6000:2500);if(undo)e.querySelector('button').onclick=()=>{undo();e.hidden=true;draw()}};

/* ---------- تنبيهات الصلاة (أندرويد) ---------- */
async function notify(ask){
  const N=P.LocalNotifications;if(!N)return false;
  try{const old=await N.getPending();if(old.notifications.length)await N.cancel({notifications:old.notifications.map(n=>({id:n.id}))});
    if(!get('nt',false))return true;
    let ok=await N.checkPermissions();if(ok.display!=='granted'&&ask)ok=await N.requestPermissions();if(ok.display!=='granted')return false;
    let ex=(await N.checkExactNotificationSetting()).exact_alarm==='granted';if(ask&&!ex)ex=(await N.changeExactNotificationSetting()).exact_alarm==='granted';
    await N.createChannel({id:'salah',name:'مواقيت الصلاة',importance:5,visibility:1});
    const list=[];for(let d=0;d<10;d++)times(d).list.forEach((p,i)=>{if(p.t>Date.now())list.push({id:d*10+i+1,title:'حان وقت صلاة '+p.n,body:'حسب توقيت '+city()[0],channelId:'salah',isExactNotification:ex,schedule:{at:p.t,allowWhileIdle:true}})});
    await N.schedule({notifications:list});return true}catch(e){return false}
}
function options(){
  const c=city(),grp=g=>C.filter(x=>x[5]===g).map(x=>`<option ${x[0]===c[0]?'selected':''}>${x[0]}</option>`).join('');
  D.innerHTML=`<div class="f"><h2>الإعدادات</h2><label for="ct">مدينتك (أو أقرب مدينة ليك)</label><select id="ct"><optgroup label="مصر">${grp('مصر')}</optgroup><optgroup label="خارج مصر">${grp('خارج مصر')}</optgroup></select>
  <label class="sw"><span>خط كبير</span><input type="checkbox" id="bg" ${get('big',false)?'checked':''}></label>
  ${native?`<label class="sw"><span>تنبيه عند كل صلاة</span><input type="checkbox" id="nt" ${get('nt',false)?'checked':''}></label>`:'<p class="s">تنبيهات الصلاة محتاجة نسخة المتجر، ومش شغالة في نسخة التجربة دي.</p>'}
  <div class="sw"><span>شيخ التلاوة<br><small class="s">${qari()[1]}</small></span><button type="button" class="g" id="oq">غيّر</button></div>
  <p class="s">المواقيت محسوبة (في مصر بطريقة الهيئة المصرية العامة للمساحة)، وممكن تفرق دقيقة أو اتنين عن أذان منطقتك.</p>
  <p class="s">نص القرآن برواية حفص من إصدار مجمع الملك فهد، عن <a href="https://quranpedia.net">Quranpedia.net</a>. التفسير الميسر من إصدار المجمع نفسه. الأذكار من حصن المسلم. التطبيق من غير إعلانات ولا حسابات، وكل بياناتك على موبايلك بس. التلاوات بتيجي من شبكة <a href="https://alquran.cloud">Al Quran Cloud</a> ومحتاجة نت، وحقوقها لأصحابها.</p><button class="b" data-x>تمام</button></div>`;D.showModal();
  $('#ct').onchange=e=>{set('city',e.target.value);draw();notify()};
  $('#bg').onchange=e=>{set('big',e.target.checked);big()};
  const n=$('#nt');if(n)n.onchange=async()=>{set('nt',n.checked);const ok=await notify(true);if(n.checked&&!ok){n.checked=false;set('nt',false);toast('فعّل إذن الإشعارات من إعدادات الموبايل')}};
}
const big=()=>document.documentElement.classList.toggle('big',get('big',false));

/* ---------- التنقل ---------- */
function draw(){
  if(qoff)qoff();
  const [n,a]=(location.hash.slice(1)||'home').split('-'),f=R[n]||R.home,tab={page:'quran',kids:'azkar'}[n]||(R[n]?n:'home');
  V.innerHTML=f(a===undefined?null:+a);
  $('#nav').innerHTML=NAV.map(x=>`<a href="#${x[0]}" ${x[0]===tab?'aria-current="page"':''}>${ic(x[0])}${x[1]}</a>`).join('');
  if(cur){if(n==='page'){mark(cur);const e=$(`[data-ay="${cur}"]`);if(e&&jump<0)e.scrollIntoView({block:'center'})}else hush()}
  if(jump>=0&&n==='page'){const e=$('#su'+jump);if(e&&e.previousSibling)e.scrollIntoView();jump=-1}
}
const go=h=>{if(location.hash==='#'+h){draw();scrollTo(0,0)}else location.hash=h};
addEventListener('hashchange',()=>{scrollTo(0,0);draw()});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('ay')){e.preventDefault();recite(+e.target.dataset.ay)}});
document.addEventListener('click',e=>{
  const y=e.target.closest('.ay');if(y){if(String(getSelection()))return;return recite(+y.dataset.ay)}
  const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if('x' in d)return D.close();
  if(d.ay)return tafsir(+d.ay);
  if(d.ts)return shareTafsir(+d.ts);
  if(d.pl)return plAct(d.pl);
  if(d.hr)return recite(+d.hr);
  if(d.q){set('qari',d.q);D.close();if(cur)recite(cur);else toast('اتثبت الشيخ '+qari()[1]);return}
  if(t.id==='oq')return pickQari();
  if(t.id==='opt')return options();
  if(d.go==='qibla'&&!framed)compass(askMotion());
  if(d.go){wird=!!d.w;jump=d.su?+d.su:-1;return go(d.go)}
  if(d.qt){qt=d.qt;return draw()}
  if(d.pg){if(wird)set('mark',+d.pg);location.replace('#page-'+d.pg);return}
  if(t.id==='mk'){set('mark',+d.p);wird=true;t.textContent='مكانك محفوظ هنا';t.disabled=true;return}
  if(t.id==='qgo')return compass(askMotion());
  if(d.vp)return ring(+d.vp);
  if(d.ve)return voiceForm(+d.ve);
  if(t.id==='va')return share('ممكن تسجّل لي رسالة صوتية قصيرة تفكّرني فيها بالصلاة؟\n\nمثلًا: "يلا يا حبيبي، العصر أذّن".\n\nهسمع صوتك كل يوم وقت الصلاة.');
  if(d.z){const i=+d.z,c=+d.c;if(cnt[i]>=c)return;cnt[i]++;t.querySelector('.cn').textContent=cnt[i]>=c?'تم':ar(c-cnt[i]);t.querySelector('.t i').style.width=cnt[i]/c*100+'%';if(cnt[i]>=c){t.classList.add('ok');try{navigator.vibrate&&navigator.vibrate(40)}catch(_){ }}return}
  if(d.j){return juz(+d.j)}
  if(t.id==='ks'){const k=get('kh');const l=k.j.map((x,i)=>`الجزء ${ar(i+1)}: ${x&&x.n?x.n:x&&x.d?'':'فاضي'}${x&&x.d?' (خلص)':''}`);return share(`ختمة قرآن إلى روح ${k.n}\n\n${l.join('\n')}\n\nاختار جزء فاضي ورد باسمك.`)}
  if(t.id==='kx'){const o=get('kh');set('kh',null);draw();return toast('اتمسحت الختمة',()=>set('kh',o))}
  if(d.as){const x=get('ah',[])[+d.as];return share(`ادعوا لـ${x.n}\n\n${dua(x.g)}`)}
  if(d.ad){const o=get('ah',[]);set('ah',o.filter((_,i)=>i!=d.ad));draw();return toast('اتمسح الاسم',()=>set('ah',o))}
  if(d.g){t.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===t))}
});
function juz(i){const k=get('kh'),x=k.j[i]||{n:'',d:0};
  D.innerHTML=`<form class="f" id="jf"><h2>الجزء ${ar(i+1)}</h2><label for="jn">مين هيقراه؟</label><input id="jn" maxlength="30" value="${esc(x.n)}" placeholder="الاسم"><label class="sw"><span>خلص قراءته</span><input type="checkbox" id="jd" ${x.d?'checked':''}></label><button class="b">احفظ</button><div class="row"><button type="button" class="g" id="jr">اقرأ الجزء دلوقتي</button><button type="button" class="g" data-x>اقفل</button></div></form>`;D.showModal();
  $('#jr').onclick=()=>{D.close();wird=false;go('page-'+juzPage(i+1))};
  $('#jf').onsubmit=e=>{e.preventDefault();const n=$('#jn').value.trim(),d=$('#jd').checked?1:0;k.j[i]=n||d?{n,d}:0;set('kh',k);D.close();draw()}}
V.addEventListener('submit',e=>{e.preventDefault();
  if(e.target.id==='kf'){const n=$('#kn').value.trim();if(n){set('kh',{n,j:Array(30).fill(0)});draw()}}
  if(e.target.id==='af'){const n=$('#an').value.trim(),g=$('[data-g][aria-pressed=true]').dataset.g;if(n){set('ah',[...get('ah',[]),{n,g}]);draw();toast('اتضاف الاسم')}}});
V.addEventListener('input',e=>{if(e.target.id==='qs')$('#ql').innerHTML=ql(e.target.value)});
D.addEventListener('click',e=>{if(e.target===D)D.close()});
let last='';setInterval(()=>{const l=$('#lf');if(!l||!Q)return;const x=now(),k=x.next.n+ +x.next.t;if(last&&last!==k)draw();else{l.textContent=x.left;$('#ck').textContent=x.clock}last=k},1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Q&&$('#lf'))draw()});
if(P.App)P.App.addListener('backButton',()=>{if(G.open)G.close();else if(D.open)D.close();else if((location.hash||'#home')==='#home')P.App.exitApp();else history.back()});
big();
/* ---------- الإنترو ---------- */
{const n=$('#intro'),c=PAL[0],bye=()=>{n.classList.add('bye');setTimeout(()=>n.remove(),450)};
  $('#im').innerHTML=`<svg viewBox="-22 92 400 270" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${defs(c,'in')}</defs>${palm(28,332,.72,c.p)}${palm(352,332,.95,c.p)}${mosque(c,'in')}<ellipse cx="178" cy="312" rx="80" ry="50" fill="url(#inl)"/><path d="M-400 330h1200v60H-400z" fill="#081231"/></svg>`;
  n.onclick=bye;setTimeout(bye,matchMedia('(prefers-reduced-motion:reduce)').matches?1800:3500)}
// نسخة الويب: تشتغل من غير نت بعد أول فتحة
if(!native&&window.top===window&&/\.github\.io$|^localhost$/.test(location.hostname)&&'serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&performance.now()<1e4&&!cur&&!D.open)location.reload()})}
Promise.all([load('data/quran.json'),load('data/azkar.json'),loadVoices()]).then(r=>{[Q,Z]=r;prep();draw();notify()}).catch(()=>{V.innerHTML='<p style="padding:30vh 0;text-align:center">التحميل ما كملش. اقفل الصفحة وافتحها تاني.</p>'});
}
