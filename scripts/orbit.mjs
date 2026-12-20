import {ownerCalendar} from './owner-calendar.mjs'
import {profile,ink,blue,pink,paper,gold,star,save,repeat,path,label,portrait,escape} from './art.mjs'

async function readCalendar(){
 const token=process.env.PROFILE_TOKEN?.trim()
 if(token && process.argv.length===2){
  const today=new Intl.DateTimeFormat('sv-SE',{timeZone:profile.timezone}).format(new Date())
  const result=await ownerCalendar(profile.username,today,token)
  console.log('Using authenticated owner calendar')
  return result
 }
 if(process.env.GITHUB_ACTIONS) console.warn('::warning::PROFILE_TOKEN missing. Public calendar dates and private counts may differ from the owner view.')
 const {loadDays}=await import('./calendar.mjs')
 const days=await loadDays()
 return {total:days.reduce((sum,d)=>sum+d.contributionCount,0),week:days.slice(-7)}
}
const {total,week}=await readCalendar()
const peak=Math.max(1,...week.map(d=>d.contributionCount))
const navy='#0e55c9'
const white='#fff7e8', dark='#0e0925', ruby='#ff245e', violet='#894aff'
const outline=(d,c,w=5)=>path(d,c,dark,w)
const line=(d,c,w)=>path(d,'none',c,w)
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const defs=`<defs>
 <linearGradient id="void" x1="0" y1="0" x2=".35" y2="1"><stop stop-color="#080923"/><stop offset=".6" stop-color="#0c2c74"/><stop offset="1" stop-color="#287edc"/></linearGradient>
 <linearGradient id="moonlight" x2=".15" y2="1"><stop stop-color="#fff"/><stop offset=".56" stop-color="#c2faff"/><stop offset="1" stop-color="#59cdff"/></linearGradient>
 <radialGradient id="halo"><stop offset=".68" stop-color="#86fbff" stop-opacity=".85"/><stop offset="1" stop-color="#39aaff" stop-opacity="0"/></radialGradient>
 <pattern id="screen" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 0h16v16H0Z" fill="none"/><circle cx="4" cy="4" r="2.5" fill="#060b2e" opacity=".45"/><circle cx="12" cy="12" r="2.5" fill="#060b2e" opacity=".45"/></pattern>
 <linearGradient id="sun" x2=".18" y2="1"><stop stop-color="#fff1ae"/><stop offset=".3" stop-color="#ffc638"/><stop offset=".6" stop-color="#fa7468"/><stop offset="1" stop-color="#4c2eab"/></linearGradient>
 <linearGradient id="glass" x2=".4" y2="1"><stop stop-color="#c4ffff"/><stop offset=".34" stop-color="#27e8ff"/><stop offset="1" stop-color="#1252be"/></linearGradient>
 <linearGradient id="trail"><stop stop-color="#04a4ff" stop-opacity="0"/><stop offset=".7" stop-color="#22eeff"/><stop offset="1" stop-color="#fff"/></linearGradient>
 <clipPath id="visor"><path d="M0 0H367L223 555H0Z"/></clipPath>
 <clipPath id="battle"><path d="M0 0H1440V554H0Z"/></clipPath>
 <clipPath id="planet"><circle r="234"/></clipPath>
</defs>`
// Back arcs pass behind the globe. The near arcs and their shadow cross its face.
function rings(front){
 return [[382,75,5,'#b3faff'],[364,70,14,'#367ddd'],[342,66,26,'#9aefff'],[336,65,6,'#fffde6'],[308,59,7,'#ffdd48'],[288,55,3,'#fff']].map(([rx,ry,w,c])=>
 line(`M-${rx} 0A${rx} ${ry} 0 0 ${front?0:1} ${rx} 0`,c,w)).join('')
}
const planet=`<g transform="translate(1105 310) scale(.63) rotate(-21)">
 ${circle(0,0,325,'url(#halo)')}${rings(false)}
 ${circle(0,0,239,'#ffe780')}${circle(0,0,234,'url(#sun)')}
 <g clip-path="url(#planet)">
 ${repeat(25,i=>line('M-241 '+(-204+i*17)+'q235 45 485 0',i%3?'#ffefb64d':'#7f3c9044',4+(i*13)%11))}
 ${circle(56,139,247,'#34207e65')}
 <rect x="-240" y="-240" width="480" height="480" fill="url(#dots)"/>
 ${line('M-344 23A344 69 0 0 0 344 23','#32246988',29)}
 </g>${rings(true)}${star(-316,28,19)}${star(282,32,13)}</g>`
const space=`<rect width="1440" height="555" fill="url(#void)"/><rect width="1440" height="555" fill="url(#screen)"/>`+
 repeat(109,i=>star(300+i*191%1140,i*i*41%464,i%11===0?9:i%3+1,i%2?blue:paper))+
 path('M552 112A40 40 0 1 0 593 173A35 35 0 0 1 552 112Z','url(#moonlight)','#d5fcff',1.6)+
 star(576,134,9,white)+planet+
 repeat(17,i=>`<g transform="translate(${380+i*167%1270} ${i*77%546-62}) rotate(-16)">
 <g style="animation:rush ${.52+(i%9)/11}s linear -${i*.17}s infinite">
 ${path('M0 0h'+(50+i*37%240)+'l-41 '+(1+i%3)+'Z',i%3?'#f3dcff61':'#53ffff99')}</g></g>`)

// The two swept fins, exposed turbine housings and canopy share the fuselage axis.
const engine=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">
 <g class="jet">${path('M3 -23L-399 -1L3 23Z','url(#trail)')}${path('M3 -11L-259 0L3 11Z',white)}</g>
 ${outline('M0 -22L18 -29H103L130 0L103 29H18L0 22Z','#584599')}
 ${outline('M-9 -19H10V19H-9Z',blue,4)}
 ${line('M17 -18V18M27 -20V20M37 -22V22',dark,5)}
 ${path('M47 -20H102L111 -9H47Z',paper)}</g>`
const ship=outline('M-44 -16L-147 -156L-88 -149L79 -28Z',white)+
 path('M-125 -146L-99 -141L-9 -43L-47 -47Z',violet)+
 outline('M-77 -35L-129 -83H-50L-7 -35Z',ruby)+engine(-123,-44,.89)+
 outline('M-157 -14L-80 -48L50 -42L245 3L183 32L-105 46L-159 26Z',white,7)+
 path('M-97 28L25 14L235 4L180 29L-96 43Z','#9894ce')+
 outline('M-73 -24L-28 -62Q30 -79 90 -19L23 -8Z',dark,6)+
 path('M-47 -30L-22 -54Q19 -72 72 -24L20 -16Z','url(#glass)')+
 path('M-19 -54L-10 -56L-30 -28L-39 -29ZM-4 -56L10 -55L-8 -24L-19 -26Z',paper)+
 line('M28 -59L11 -15',dark,5)+
 path('M-97 -5L166 -1L195 5L-72 13Z',ruby)+
 outline('M136 -13L227 -1L259 8L180 10Z',white,4)+
 line('M207 18L171 21M150 21L120 24',ink,4)+
 engine(-168,21,1.13)+
 outline('M-65 5L119 17L-91 131L-175 139Z',white,7)+
 path('M-143 124L-66 27L-11 29L-96 117Z',violet)+
 path('M-100 128L18 35L61 30L-83 119Z','#9790c6')+
 outline('M-180 136L-126 108L-45 105L-76 120Z',ruby,4)+
 line('M-65 44L-100 86M-50 44L-84 85',white,5)+
 star(-56,18,14,ruby)+
 outline('M-180 10L-219 -68L-200 -71L-123 4Z',violet)+
 path('M-210 -60L-199 -63L-164 -20Z',pink)+
 `<g class="gleam">${star(47,-35,19)}${star(-121,117,10)}</g>`
const blossom=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">`+
 repeat(5,i=>`<g transform="rotate(${i*72})">${path('M0 0Q-28 -17 -10 -39L-2 -32L3 -41Q25 -24 0 0','#ffb1d4','#92115d',2)}${path('M0 0L-6 -21L0 -16L6 -22Z',pink)}</g>`)+circle(0,0,6,gold)+'</g>'
const sakura=repeat(15,i=>`<g transform="translate(${440+i*93%745} ${185+i*131%282}) rotate(-16)"><g style="animation:slip ${1.8+i%6*.4}s linear -${i*.87}s infinite">
 ${i%8===0?blossom(0,0,.49):path('M0 0Q-24 -7 -24 -22L-15 -18L-14 -28Q5 -20 0 0','#ffacd4','#91134d',1)}</g></g>`)
// Join two offset copies of the same starburst to give each spike a shaded edge.
function impactArt(){
 const points=Array.from({length:26},(_,i)=>{
  const a=(i+.21)*Math.PI/13
  const r=i%2?.51+.05*Math.sin(i):.9+.12*Math.cos(i*4)
  return [Math.round(167*r*Math.cos(a)),Math.round(120*r*Math.sin(a))]
 })
 const face='M'+points.join('L')+'Z'
 const sides=points.map(([x,y],i)=>{
  const [u,v]=points[(i+1)%points.length]
  if((u-x)*15-(v-y)*8<=0)return ''
  return path(`M${x} ${y}L${u} ${v}l8 15L${x+8} ${y+15}Z`,v>y?'#3058e7':'#6023b8',dark,2)
 }).join('')
 return `<g transform="translate(8 15)">${outline(face,ink,9)}</g>${sides}
 ${outline(face,blue,6)}
 <g transform="scale(.85)">${outline(face,navy,4)}</g>
 <g transform="scale(.69)">${path(face,white)}${path(face,'url(#dots)')}</g>
 ${letter('KBOOM!',0,17,231,56)}`
}
// Each active date gets its own pass. The ship and the laser share an x coordinate.
const base=537,step=148
const active=week.flatMap((d,i)=>d.contributionCount?[i]:[])
const unit=Math.max(1,Math.ceil(peak/16))
const floorHeight=Math.min(34,251/Math.ceil(peak/unit))
const duration=active.length*2.6+1.6
const xAt=i=>436+i*step
const pct=t=>(t/duration*100).toFixed(4)+'%'
const frame=(t,x,y,r)=>`${pct(t)}{transform:translate(${x}px,${y}px) rotate(${r}deg)}`
let route=frame(0,xAt(active[0]??2)-55,166,-3)
for(const [slot,i] of active.entries()){
 const t=slot*2.6,x=xAt(i)
 route+=frame(t+.63,x,155,0)+frame(t+1.18,x,155,0)+frame(t+1.42,x,146,-3)+frame(t+1.94,x+15,163,1)
}
route+=frame(duration-1.16,1670,139,-4)+frame(duration-.99,105,171,-3)+frame(duration,xAt(active[0]??2)-55,166,-3)
const letter=(s,x,y,w,size,c=gold)=>`<g transform="translate(${x} ${y}) skewX(-12)" font-family="Arial Black,Arial,sans-serif" font-weight="1000" font-size="${size}" text-anchor="middle" stroke-linejoin="round">
 ${[[navy,12,5,7],[dark,10,0,0],[dark,6,0,0],[c,1,0,0]].map(([color,b,dx,dy])=>`<text x="${dx}" y="${dy}" textLength="${w}" lengthAdjust="spacingAndGlyphs" fill="${color}" stroke="${color}" stroke-width="${b}">${escape(s)}</text>`).join('')}</g>`
const cockpit=`<g clip-path="url(#visor)">
 <rect width="380" height="560" fill="${navy}"/>${portrait('Null.webp',-474,-133,892)}
 <g class="gleam">${star(75,203,29)}${star(254,269,16)}</g></g>`+
 line('M367 0L223 555',dark,23)+line('M367 0L223 555',white,8)+
 path('M0 0H396L350 82H0Z',navy,dark,7)+path('M0 0H396L350 82H0Z','url(#screen)')+letter('TOWER RAID',174,55,287,43,gold)+
 blossom(70,489,1.32)+blossom(155,516,.8)+blossom(24,417,.67)
const hero=`<g class="pilot"><g transform="scale(.48)">
 ${ship}${outline('M-28 38H28L19 69H-19Z',navy)}${line('M-16 65H16',blue,8)}</g></g>`
const badge='M-57 574H64L55 639H-66Z'
function building({date,contributionCount:n},i,readout=false){
 const h=n/unit*floorHeight,x=xAt(i)
 const short=new Date(date).toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric'})
 const floors=repeat(Math.ceil(n/unit),j=>{
  const height=Math.min(floorHeight,h-j*floorHeight)
  return `<g transform="translate(0 ${-j*floorHeight}) scale(1 ${height/26})">
   ${outline('M-55 0V-26H27V0Z','#164dc5',2)}
   ${outline('M27 0V-26L55 -38V-12Z','#0d256c',2)}
   ${line('M-50 -22H23',blue,2)}
   ${repeat(5,k=>path('M'+(-48+k*15)+' -17h10v10h-10Z',k===j%5?'#75a1ff':white))}
   ${line('M33 -11l17 -7',blue,5)}</g>`
 })
 const roof=outline('M-55 0L-27 -12H55L27 0Z',n?'#94ecff':'#46578c',2)
 const slot=active.indexOf(i)
 if(readout) return `<g transform="translate(${x} 0)" style="--delay:${slot*2.6}s"><title>${date} · ${n}</title>
 <g stroke-linejoin="round">
 <g transform="translate(2 5)">${path(badge,n?'#bc691a':'#182b58')}</g>
 ${path(badge,n?gold:'#304675',n?'#fff4b0':'#708bc4',3)}
 ${n?`<path class="lit effect" d="${badge}" fill="${blue}" stroke="${white}" stroke-width="5"/>`:''}</g>
 ${label(0,628,Math.min(60,162/String(n).length),String(n),n?ink:'#d6e2ff','middle')}
 ${label(0,688,34,short,'#c3dfff','middle')}</g>`
 return `<g transform="translate(${x} 0)" style="--delay:${slot*2.6}s">
 ${outline('M-64 535L-35 521H63V536L34 549H-64Z','#101c46',3)}
 ${line('M-60 542H32L59 530',n?'#5494ff':'#5b6488',4)}
 <g transform="translate(0 ${base})"><g class="${n?'tower':'empty'}">${floors}<g transform="translate(0 ${-h})">${roof}</g></g></g></g>`
}
const impact=impactArt()
function hit(i,slot){
 const n=week[i].contributionCount, roof=base-n/unit*floorHeight-6
 const center=Math.max(343,Math.min(roof-16,425))
 return `<g class="effect" transform="translate(${xAt(i)} 0)" style="--delay:${slot*2.6}s">
 <g transform="translate(0 ${roof})"><g class="lock">
 ${line('M-67 8v-38h26M67 8v-38H41M-67 18v22h26M67 18v22H41',gold,7)}
 ${circle(0,0,12,gold)}${circle(0,0,5,white)}</g></g>
 <g transform="translate(0 184)"><g class="laser">
 ${line('M0 0V'+(roof-181),'#1b9eff66',38)}${line('M0 0V'+(roof-181),blue,18)}${line('M0 0V'+(roof-181),white,8)}${star(0,1,22)}
 </g></g>
 <g transform="translate(0 ${roof})">
 ${repeat(10,j=>`<g transform="rotate(${j*36-63})"><g class="shard" style="--radius:${59+j*37%70}px">${outline('M-11 4L-4 -13L10 1L3 10Z',[blue,white,gold][j%3],2)}</g></g>`)}
 </g>
 <g transform="translate(${Math.min(0,1260-xAt(i))} ${center}) rotate(-9)">
 <ellipse class="pulse" rx="143" ry="91" fill="none" stroke="${blue}" stroke-width="7"/>
 <g class="blast">${impact}</g></g></g>`
}
const city=repeat(55,i=>{
 const x=214+i*23,y=387+(i*103%121)
 return path(`M${x} 555V${y}h26V555Z`,'#11183a')+
 repeat(3,k=>line('M'+(x+5+k*6)+' '+(y+7)+'v'+(i%5*8+5),i%4?'#283776':'#249ddd',3))
})
const hud=path('M0 555H360L327 720H0Z',navy,dark,4)+
 path('M0 555H360L327 720H0Z','url(#dots)')+
 letter(String(total),170,623,Math.min(264,String(total).length*47),73)+
 label(170,664,33,'CONTRIBUTIONS',white,'middle')+label(170,698,28,'IN THE LAST YEAR',blue,'middle')+
 line('M0 554H1440',blue,6)+
 path('M375 0H1440V72H359Z',dark)+
 letter('LAST 7 DAYS',583,52,322,44,white)+
 path('M816 10H1417L1397 62H796Z',gold)+
 label(1108,48,34,'DAILY CONTRIBUTIONS',ink,'middle')
const style=`
@keyframes rush{from{transform:translateX(200px)}to{transform:translateX(-440px)}}
@keyframes slip{0%{transform:translate(150px,-45px) rotate(0);opacity:0}17%,72%{opacity:1}100%{transform:translate(-400px,45px) rotate(-320deg);opacity:0}}
.jet{animation:thruster .22s ease-in-out infinite alternate}
@keyframes thruster{to{transform:scale(.82,1.18)}}
.gleam{animation:gleam 3.6s infinite}
@keyframes gleam{0%,36%,52%,100%{opacity:0}43%{opacity:1}}
.pilot{transform:translate(710px,166px);animation:flight ${duration}s ease-in-out infinite${active.length?`,wrap ${duration}s linear infinite`:''}}
@keyframes wrap{0%,${pct(duration-1.37)},${pct(duration-.76)},100%{opacity:1}${pct(duration-1.16)},${pct(duration-.99)}{opacity:0}}
@keyframes flight{${active.length?route:'0%,100%{transform:translate(560px,160px)}50%{transform:translate(980px,150px)}'}}
.lock,.laser,.blast,.shard,.lit,.pulse,.tower{animation:aim ${duration}s cubic-bezier(.33,0,.24,1) var(--delay) infinite}
.lock,.laser,.blast,.shard,.lit,.pulse{opacity:0}
.laser{animation-name:fire}.pulse{animation-name:ripple}.blast{animation-name:boom;animation-timing-function:cubic-bezier(.25,.1,.25,1)}.shard{animation-name:debris}.tower{animation-name:collapse}.lit{animation-name:select}
@keyframes select{0%,${pct(.29)},${pct(2.46)},100%{opacity:0}${pct(.53)},${pct(2.19)}{opacity:1}}
@keyframes aim{0%,${pct(.32)}{opacity:0;transform:scale(1.4)}${pct(.6)},${pct(1.04)}{opacity:1;transform:scale(1)}${pct(1.15)},100%{opacity:0}}
@keyframes fire{0%,${pct(.64)}{opacity:0;transform:scale(.1,0)}${pct(.79)}{opacity:.9;transform:scale(.5,.09)}${pct(1)}{opacity:1;transform:scale(1,1)}${pct(1.13)}{opacity:.95;transform:scale(.8,1)}${pct(1.34)},100%{opacity:0;transform:scale(.05,1)}}
@keyframes collapse{0%,${pct(1)},${pct(2.55)},100%{transform:scaleY(1)}${pct(1.58)},${pct(1.83)}{transform:scaleY(.04)}${pct(2.39)}{transform:scaleY(1.035)}}
@keyframes ripple{
 0%,${pct(.96)}{opacity:0;transform:scale(.2)}
 ${pct(1.13)}{opacity:.65}
 ${pct(1.74)},100%{opacity:0;transform:scale(1.45)}
}
@keyframes boom{
 0%,${pct(.98)}{opacity:0;transform:translateY(8px) rotate(-5deg) scale(.25)}
 ${pct(1.12)}{opacity:1}
 ${pct(1.36)}{transform:translateY(0) rotate(2deg) scale(1.03)}
 ${pct(1.79)}{opacity:1;transform:translateY(-4px) rotate(0) scale(.97)}
 ${pct(2.28)},100%{opacity:0;transform:translateY(-28px) rotate(-2deg) scale(.87)}
}
@keyframes debris{0%,${pct(1)}{opacity:0;transform:translateX(0)}${pct(1.22)}{opacity:1}${pct(1.88)},100%{transform:translateX(var(--radius)) rotate(250deg);opacity:0}}
`
save('tower-raid',1440,720,profile.username+' • '+total+' contributions in the last year',defs+
 `<rect width="1440" height="720" fill="${dark}"/>${week.map((d,i)=>building(d,i,true)).join('')}
 <g stroke-linejoin="round" clip-path="url(#battle)">${space}${city}${sakura}${week.map((d,i)=>building(d,i)).join('')}${hero}${cockpit}${active.map(hit).join('')}</g>`+hud,style)
console.log({total,week})
