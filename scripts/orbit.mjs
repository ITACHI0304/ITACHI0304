import {ownerCalendar} from './owner-calendar.mjs'
import {cheers,floorsLeft,planRaid} from './raid.mjs'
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
const letter=(s,x,y,w,size,c=gold)=>`<g transform="translate(${x} ${y}) skewX(-12)" font-family="Arial Black,Arial,sans-serif" font-weight="1000" font-size="${size}" text-anchor="middle" stroke-linejoin="round">
 ${[[navy,12,5,7],[dark,10,0,0],[dark,6,0,0],[c,1,0,0]].map(([color,b,dx,dy])=>`<text x="${dx}" y="${dy}" textLength="${w}" lengthAdjust="spacingAndGlyphs" fill="${color}" stroke="${color}" stroke-width="${b}">${escape(s)}</text>`).join('')}</g>`
// Join two offset copies of the same starburst to give each spike a shaded edge.
function burst(lines,[near,far,rim,inner]){
 const points=Array.from({length:26},(_,i)=>{
  const a=(i+.21)*Math.PI/13
  const r=i%2?.51+.05*Math.sin(i):.9+.12*Math.cos(i*4)
  return [Math.round(167*r*Math.cos(a)),Math.round(120*r*Math.sin(a))]
 })
 const face='M'+points.join('L')+'Z'
 const sides=points.map(([x,y],i)=>{
  const [u,v]=points[(i+1)%points.length]
  if((u-x)*15-(v-y)*8<=0)return ''
  return path(`M${x} ${y}L${u} ${v}l8 15L${x+8} ${y+15}Z`,v>y?near:far,dark,2)
 }).join('')
 return `<g transform="translate(8 15)">${outline(face,ink,9)}</g>${sides}
 ${outline(face,rim,6)}
 <g transform="scale(.85)">${outline(face,inner,4)}</g>
 <g transform="scale(.69)">${path(face,white)}${path(face,'url(#dots)')}</g>
 ${lines.map(([s,x,y,w,size])=>letter(s,x,y,w,size)).join('')}`
}
const cool=['#3058e7','#6023b8',blue,navy], hot=['#c2185b','#6023b8',pink,ruby], fire=['#d9480f','#8c1d40',gold,ruby]
const tiers={
 small:{scale:.62,shards:6,reach:46,shake:0,art:burst([['POW!',0,20,190,62]],cool)},
 medium:{scale:.84,shards:9,reach:66,shake:3,art:burst([['WHAM!',0,18,216,58]],cool)},
 big:{scale:1.08,shards:13,reach:92,shake:7,art:burst([['KBOOM!',0,17,231,56]],hot)},
 boss:{scale:1.42,shards:18,reach:128,shake:11,art:burst([['BOSS',0,-6,150,50],['DOWN!',0,42,176,50]],fire)}
}

const base=537,step=148
const plan=planRaid(week)
const {duration}=plan
const unit=Math.max(1,Math.ceil(peak/16))
const floorHeight=Math.min(34,251/Math.ceil(peak/unit))
const xAt=i=>436+i*step
const heightOf=i=>week[i].contributionCount/unit*floorHeight
const pct=t=>(t/duration*100).toFixed(3)+'%'

// Every effect runs on one shared clock, so nothing drifts out of step between loops.
const rules=[]
function track(points,ease='ease-out'){
 const name='a'+rules.length
 const all=[...points]
 if(all[0][0]>0) all.unshift([0,all[0][1]])
 if(all.at(-1)[0]<duration) all.push([duration,all.at(-1)[1]])
 rules.push(`@keyframes ${name}{${all.map(([t,css])=>pct(t)+'{'+css+'}').join('')}}`)
 return `${name} ${duration}s ${ease} infinite`
}
const animate=(points,ease)=>`style="animation:${track(points,ease)}"`
const pose=(opacity,transform='none')=>`opacity:${opacity};transform:${transform}`
const place=(x,y,r)=>`transform:translate(${x}px,${y}px) rotate(${r}deg)`

// The ship and its laser share an x coordinate. It slips out of sight before each jump back to the left.
const entry=[105,171,-3], exit=[1670,139,-4]
const flight=[[0,place(...entry)]], jumps=[]
const leave=(from,to)=>{
 flight.push([from,place(...exit)],[to,place(...entry)])
 jumps.push([from,to])
}
// The ship faces the boss from the open side of the sky.
const duelX=plan.boss<0?0:xAt(plan.boss)+(xAt(plan.boss)>=730?-310:310)
for(const {day,tier,start,hits,end,attacks} of plan.strikes){
 const x=xAt(day)
 if(tier==='boss'){
  if(plan.strikes.length>1) leave(plan.warning.start+.75,plan.warning.start+1)
  flight.push([start,place(...entry)])
 }
 if(tier==='boss'){
  const [first,second]=attacks, side=x-duelX>0?-1:1
  flight.push([start+.6,place(duelX,155,0)],[first+.06,place(duelX,155,0)],[first+.24,place(duelX+side*14,222,9)],[first+.42,place(duelX+side*14,222,9)],
   [second-.05,place(duelX,155,0)],[second+.3,place(duelX,155,0)],[second+.38,place(duelX+side*30,162,side*7)],[second+.62,place(duelX,155,0)],[hits[0]-.25,place(x,155,0)])
 }else flight.push([start+.6,place(x,155,0)])
 flight.push([hits.at(-1)+.15,place(x,155,0)],[hits.at(-1)+.4,place(x,146,-3)],[end,place(x+15,163,1)])
}
let route, roll='', ribbons=''
if(plan.finale){
 const {start,rollStart,rollEnd,end}=plan.lap
 leave(plan.finale+.75,start)
 flight.push([start+.05,place(105,150,-2)+';animation-timing-function:linear'])
 leave(end,end+.3)
 // Seen from the side, a barrel roll squashes the ship flat, shows its belly and brings it back up.
 const turns=2, steps=turns*16
 roll=animate(Array.from({length:steps+1},(_,i)=>{
  const angle=i/steps*turns*2*Math.PI
  return [rollStart+(rollEnd-rollStart)*i/steps,`transform:translateY(${(-13*Math.sin(angle)).toFixed(1)}px) scaleY(${(Math.cos(angle)||.02).toFixed(3)})`]
 }),'linear')
 const trail=sign=>line(`M-150 0q-32 ${sign*96} -64 0t-64 0t-64 0t-64 0t-64 0`,sign>0?blue:white,sign>0?13:8)
 ribbons=`<g class="effect"><g ${animate([[rollStart,'opacity:0'],[rollStart+.2,'opacity:.9'],[rollEnd-.1,'opacity:.9'],[rollEnd+.2,'opacity:0']])}>${trail(1)}${trail(-1)}</g></g>`
 const fade=jumps.flatMap(([a,b])=>[[a-.14,'opacity:1'],[a,'opacity:0'],[b,'opacity:0'],[b+.14,'opacity:1']])
 route=track(flight,'ease-in-out')+','+track(fade,'linear')
}else route=track([[0,place(560,160,0)],[duration/2,place(980,150,0)],[duration,place(560,160,0)]],'ease-in-out')

// Null's glasses, traced from the portrait.
const lenses='M0 178L70 186L112 212L104 240L76 274L0 252ZM136 224L186 220L221 239L213 284L190 298L164 297L146 262Z'
function reactions(){
 if(!plan.finale) return {head:'',art:'',shout:''}
 const boss=plan.strikes.at(-1), {start,end}=plan.warning, party=plan.finale+1.02
 const glow=(color,points)=>`<path d="${lenses}" fill="${color}" ${animate(points.map(([t,o])=>[t,'opacity:'+o]),'linear')}/>`
 const glint=(t,time)=>`<g clip-path="url(#lenses)"><g ${animate([[t-.01,pose(0,'translateX(-60px)')],[t,pose(.95,'translateX(-60px)')],[t+time,pose(.95,'translateX(330px)')],[t+time+.01,pose(0,'translateX(330px)')]],'linear')}>${path('M0 160h42l-46 150h-42ZM56 160h13l-46 150h-13Z',white)}</g></g>`
 // Red alert with the alarm, a targeting flash on every shot, then gold for the win.
 const alarm=glow(ruby,[[start+.3,0],[start+.42,.85],[start+.75,.8],[start+.85,.25],[start+.95,.85],[start+1.2,.8],[start+1.3,.25],[start+1.4,.85],[end,.6],[end+.35,0]])
 const aim=glow(blue,plan.strikes.flatMap(s=>s.hits.flatMap(t=>[[t-.12,0],[t-.03,.75],[t+.06,.6],[t+.2,0]])))
 const win=glow(gold,[[party-.1,0],[party+.05,.8],[plan.finale+3.2,.7],[plan.finale+3.5,0]])
 const twinkle=[[52,226,30],[182,256,27]].map(([x,y,r],i)=>`<g transform="translate(${x} ${y})"><g ${animate([[party+i*.12,pose(0,'scale(.1) rotate(-40deg)')],[party+.2+i*.12,pose(1,'scale(1.25) rotate(0deg)')],[party+.35+i*.12,pose(1,'scale(1) rotate(0deg)')],[plan.finale+3.2,pose(1,'scale(1) rotate(12deg)')],[plan.finale+3.4,pose(0,'scale(.2) rotate(40deg)')]])}>${star(0,0,r+7,dark)}${star(0,0,r,white)}</g></g>`).join('')
 // He flinches when the shield is hit, rocks with heavy blasts and hops when the rank lands.
 const moves=[]
 const jolt=(t,x,y)=>moves.push([t-.02,0,0],[t+.05,x,y],[t+.13,-x*.6,-y*.4],[t+.22,0,0])
 for(const s of plan.strikes) if(tiers[s.tier].shake>3) jolt(s.hits.at(-1),-7,5)
 jolt(boss.attacks[1]+.3,-14,7)
 for(const k of [0,1,2]) moves.push([party+k*.4,0,0],[party+.16+k*.4,0,-17],[party+.32+k*.4,0,0])
 moves.sort((a,b)=>a[0]-b[0])
 const head=animate(moves.map(([t,x,y])=>[t,`transform:translate(${x}px,${y}px)`]))
 const alertMark=`<g transform="translate(276 158) rotate(9)"><g ${animate([[boss.attacks[0]-.34,pose(0,'scale(.2)')],[boss.attacks[0]-.2,pose(1,'scale(1.25)')],[boss.attacks[0]-.1,pose(1,'scale(1)')],[boss.attacks[1]+.3,pose(1,'scale(1)')],[boss.attacks[1]+.5,pose(0,'scale(.4)')]])}>${outline('M-13 -42H15L8 9H-8ZM-9 18H9V35H-9Z',gold,6)}</g></g>`
 const words=cheers[plan.rank]
 const shout=`<g class="effect"><g transform="translate(160 134) rotate(-4)"><g ${animate([[party-.02,pose(0,'scale(.2)')],[party+.14,pose(1,'scale(1.12)')],[party+.24,pose(1,'scale(1)')],[plan.finale+3.2,pose(1,'scale(1)')],[plan.finale+3.4,pose(0,'scale(.6)')]])}>
 ${outline('M-146 -34L-120 -30L-108 -47L-70 -35L-28 -50L8 -36L52 -50L84 -34L124 -46L128 -26L152 -20L138 2L150 26L116 27L96 42L52 32L34 40L30 66L2 36L-44 44L-78 31L-118 41L-124 22L-152 16L-136 -8Z',white,6)}
 ${label(0,14,words.length>9?37:42,words,ruby,'middle')}</g></g></g>`
 return {head,art:`<g class="effect">${alarm}${aim}${win}${glint(start+.42,.45)}${glint(boss.hits.at(-1)+.1,.4)}${twinkle}</g>`,shout:`<g class="effect">${alertMark}</g>${shout}`}
}
const react=reactions()
const cockpit=`<clipPath id="lenses"><path d="${lenses}"/></clipPath><g clip-path="url(#visor)">
 <rect width="380" height="560" fill="${navy}"/><g ${react.head}>${portrait('Null.webp',-474,-133,892)}${react.art}</g>${react.shout}
 <g class="gleam">${star(75,203,29)}${star(254,269,16)}</g></g>`+
 line('M367 0L223 555',dark,23)+line('M367 0L223 555',white,8)+
 path('M0 0H396L350 82H0Z',navy,dark,7)+path('M0 0H396L350 82H0Z','url(#screen)')+letter('TOWER RAID',174,55,287,43,gold)+
 blossom(70,489,1.32)+blossom(155,516,.8)+blossom(24,417,.67)
const hero=`<g class="pilot" style="animation:${route}"><g transform="scale(.48)">${ribbons}</g><g ${roll}><g transform="scale(.48)">
 ${ship}${outline('M-28 38H28L19 69H-19Z',navy)}${line('M-16 65H16',blue,8)}</g></g></g>`
const badge='M-57 574H64L55 639H-66Z'
const dayName=(date,i)=>{
 const parts={timeZone:'UTC',day:'numeric'}
 if(!i || date.endsWith('-01')) parts.month='short'
 return new Date(date).toLocaleDateString('en-US',parts)
}
const strikeOf=i=>plan.strikes.find(s=>s.day===i)
const floorsOf=i=>Math.ceil(week[i].contributionCount/unit)
// Height still standing on day i after k shots.
const standing=(i,k)=>Math.min(heightOf(i),floorsLeft(floorsOf(i),k,strikeOf(i).hits.length)*floorHeight)
// Every floor is a block. The shot that reaches it throws it off the tower, and it returns when the city rebuilds.
function floorStyle(i,j){
 const {hits}=strikeOf(i), n=hits.length
 const k=hits.findIndex((_,k)=>floorsLeft(floorsOf(i),k+1,n)<=j)
 const t=hits[k]+(floorsOf(i)-1-j)%4*.03, drop=j*floorHeight
 const way=(j+i)%2?1:-1, dx=way*(34+j*29%58), turn=way*(35+j*31%80), back=plan.finale+2.1+j*.035
 return animate([[t,pose(1,'translate(0px,0px) rotate(0deg)')],[t+.16,pose(1,`translate(${dx*.4}px,-20px) rotate(${turn*.25}deg)`)],[t+.62,pose(1,`translate(${dx}px,${(drop-4).toFixed(1)}px) rotate(${turn}deg)`)],[t+.85,pose(0,`translate(${dx*1.1}px,${drop.toFixed(1)}px) rotate(${turn}deg)`)],
  [back-.02,pose(0,'translate(0px,-60px) rotate(0deg)')],[back+.12,pose(1,'translate(0px,-10px) rotate(0deg)')],[back+.2,pose(1,'translate(0px,0px) rotate(0deg)')]],'ease-in')
}
function roofStyle(i){
 const {hits}=strikeOf(i), h=heightOf(i), back=plan.finale+2.2+floorsOf(i)*.035
 const down=k=>`translateY(${(h-standing(i,k)).toFixed(1)}px)`
 const points=hits.flatMap((t,k)=>k===hits.length-1
  ? [[t,pose(1,down(k)+' rotate(0deg)')],[t+.2,pose(1,`translateY(${(h-standing(i,k)-34).toFixed(1)}px) rotate(-14deg)`)],[t+.6,pose(0,`translateY(${(h-10).toFixed(1)}px) rotate(-40deg)`)]]
  : [[t,pose(1,down(k)+' rotate(0deg)')],[t+.2,pose(1,down(k+1)+' rotate(0deg)')]])
 return animate([...points,[back-.02,pose(0,'translateY(-60px) rotate(0deg)')],[back+.12,pose(1,'translateY(-8px) rotate(0deg)')],[back+.22,pose(1,'translateY(0px) rotate(0deg)')]],'ease-in')
}
const colors=boss=>boss?['#b51648','#5c0c3c',pink,gold,gold,'#ff7a9c']:['#164dc5','#0d256c',blue,blue,'#75a1ff','#94ecff']
const face=path('M-50 7H22V31H-50Z','#3a0626',dark,2)+path('M-45 10L-21 17L-25 26L-42 23Z',gold)+path('M17 10L-7 17L-3 26L14 23Z',gold)+circle(-31,20,3,dark)+circle(3,20,3,dark)
function building({contributionCount:n},i){
 const boss=i===plan.boss,h=heightOf(i),x=xAt(i)
 const [wall,side,edge,vent,lamp,top]=colors(boss)
 const floors=repeat(Math.ceil(n/unit),j=>{
  const height=Math.min(floorHeight,h-j*floorHeight)
  return `<g transform="translate(0 ${-j*floorHeight})"><g ${floorStyle(i,j)}><g transform="scale(1 ${height/26})">
   ${outline('M-55 0V-26H27V0Z',wall,2)}
   ${outline('M27 0V-26L55 -38V-12Z',side,2)}
   ${line('M-50 -22H23',edge,2)}
   ${repeat(5,k=>path('M'+(-48+k*15)+' -17h10v10h-10Z',k===j%5?lamp:white))}
   ${line('M33 -11l17 -7',vent,5)}</g></g></g>`
 })
 const horns=boss?outline('M-47 -4Q-62 -20 -49 -38Q-45 -21 -25 -12ZM47 -4Q64 -20 51 -38Q46 -21 26 -12Z',gold,3):''
 const roof=horns+outline('M-55 0L-27 -12H55L27 0Z',n?top:'#46578c',2)+(boss?face:'')
 return `<g transform="translate(${x} 0)">
 ${outline('M-64 535L-35 521H63V536L34 549H-64Z','#101c46',3)}
 ${line('M-60 542H32L59 530',n?edge:'#5b6488',4)}
 <g transform="translate(0 ${base})">${floors}<g transform="translate(0 ${-h})"><g ${n?roofStyle(i):''}>${roof}</g></g></g></g>`
}
function readout({date,contributionCount:n},i){
 const s=strikeOf(i), boss=i===plan.boss
 const lit=s?`<g class="effect" ${animate([[s.start+.1,'opacity:0'],[s.start+.35,'opacity:1'],[s.end-.2,'opacity:1'],[s.end+.05,'opacity:0']])}><path d="${badge}" fill="${blue}" stroke="${white}" stroke-width="5"/></g>`:''
 return `<g transform="translate(${xAt(i)} 0)"><title>${date} · ${n}</title>
 <g stroke-linejoin="round">
 <g transform="translate(2 5)">${path(badge,boss?'#8c1d40':n?'#bc691a':'#182b58')}</g>
 ${path(badge,boss?pink:n?gold:'#304675',n?'#fff4b0':'#708bc4',3)}${lit}</g>
 ${label(0,628,Math.min(60,162/String(n).length),String(n),n?ink:'#d6e2ff','middle')}
 ${label(0,693,45,dayName(date,i),boss?'#ff9dbe':'#d3e6ff','middle')}</g>`
}
// Dust, smoke and a heap of rubble stay until the city rebuilds.
function wreckage({day,tier,hits}){
 const [wall,side,edge]=colors(tier==='boss'), last=hits.at(-1), tall=Math.min(1,.45+heightOf(day)/300)
 const heap=`<g transform="scale(1 ${tall.toFixed(2)})">${outline('M-62 0L-54 -15L-37 -11L-25 -29L-5 -18L9 -33L27 -15L43 -21L60 0Z',side,3)}${outline('M-44 0L-40 -13L-20 -17L-14 0ZM8 0L4 -17L25 -21L31 0Z',wall,2)}${line('M-37 -8L-22 -11M11 -12L22 -14',edge,3)}</g>`
 const cloud=(count,make)=>repeat(count,make)
 const dust=cloud(8,j=>{
  const way=j%2?1:-1, reach=way*(38+j*19%62)
  return `<g ${animate([[last+.1,pose(0,'translate(0px,0px) scale(.3)')],[last+.3,pose(.85,`translate(${reach*.6}px,-8px) scale(1)`)],[last+1,pose(0,`translate(${reach*1.3}px,-26px) scale(1.7)`)]])}>${circle(0,-8,17+j*5%11,j%3?'#8ea2d6':'#c9d6f7')}</g>`
 })
 const smoke=cloud(tier==='boss'?8:tier==='small'?2:4,j=>{
  const t=last+.45+j*.28, x=j*37%64-32
  return `<g ${animate([[t,pose(0,`translate(${x}px,-14px) scale(.4)`)],[t+.3,pose(.6,`translate(${x+5}px,-44px) scale(.9)`)],[t+1.3,pose(0,`translate(${x+22}px,-128px) scale(1.7)`)]])}>${circle(0,0,16+j*7%9,j%2?'#5d6da3':'#7f8fc4')}</g>`
 })
 return `<g transform="translate(${xAt(day)} ${base})"><g ${animate([[last+.3,pose(0,'scaleY(0)')],[last+.55,pose(1,'scaleY(1)')],[plan.finale+2,pose(1,'scaleY(1)')],[plan.finale+2.2,pose(0,'scaleY(0)')]])}>${heap}</g>${smoke}${dust}</g>`
}
function numbers({day,tier,hits,damage},target,scale){
 const x=xAt(day), side=x>1100?-1:1
 return hits.map((t,k)=>{
  const final=k===hits.length-1, big=final&&tier!=='small', text='-'+damage[k]
  const wide=(text.length-2)*15, away=wide+(final?70+112*scale:98+k%2*14), from=final?Math.min(x,1424-178*scale):x, y=final?Math.max(212,target(k)-(tier==='boss'?-20:70)):target(k)+6
  const stay=final?.8:.08
  return `<g transform="translate(${Math.min(1370,Math.max(420,from+side*away))} ${Math.min(y,470)})"><g ${animate([[t+.02,pose(0,'translateY(18px) scale(.4)')],[t+.12,pose(1,'translateY(-6px) scale(1.2)')],[t+.2,pose(1,'translateY(-8px) scale(1)')],[t+.2+stay,pose(1,'translateY(-22px) scale(1)')],[t+(final?.45:.32)+stay,pose(0,'translateY(-48px) scale(.9)')]])}>${letter(text,0,0,text.length*(big?40:32),big?68:54,final?white:gold)}</g></g>`
 }).join('')
}
// Two fireballs: the ship dives under the first and takes the second on its shield.
function duel({day,attacks}){
 const x=xAt(day), y=base-heightOf(day)-22, dx=duelX-x, dy=155-y
 const angle=Math.atan2(dy,dx)*180/Math.PI
 const shot=`<g transform="rotate(${angle.toFixed(1)})">${path('M26 0Q12 -24 -12 -18L-66 -9L-40 -3L-84 2L-42 7L-62 15L-12 18Q12 24 26 0Z',ruby,dark,4)}${path('M19 0Q8 -14 -9 -11L-38 0L-9 11Q8 14 19 0Z',gold)}${circle(4,0,7,white)}</g>`
 const fly=(t,length)=>`<g ${animate([[t-.01,pose(0,'translate(0px,0px) scale(.3)')],[t+.05,pose(1,`translate(${(dx*.14).toFixed(1)}px,${(dy*.14).toFixed(1)}px) scale(1)`)],[t+.3*length,pose(1,`translate(${(dx*length).toFixed(1)}px,${(dy*length).toFixed(1)}px) scale(1)`)],[t+.3*length+.04,pose(0,`translate(${(dx*length).toFixed(1)}px,${(dy*length).toFixed(1)}px) scale(1.6)`)]],'linear')}>${shot}</g>`
 const charge=attacks.map(t=>`<g ${animate([[t-.32,pose(0,'scale(.1)')],[t-.04,pose(1,'scale(1)')],[t+.08,pose(0,'scale(1.7)')]])}>${circle(0,0,30,pink+'88')}${star(0,0,34,gold)}${circle(0,0,10,white)}</g>`).join('')
 const t=attacks[1]+.3
 const shield=`<g transform="translate(${duelX} 155)"><g ${animate([[t-.16,pose(0,'scale(.7)')],[t-.02,pose(.9,'scale(1)')],[t+.06,pose(1,'scale(1.1)')],[t+.3,pose(.7,'scale(1)')],[t+.5,pose(0,'scale(1.15)')]])}>
 <ellipse rx="140" ry="92" fill="${blue}" fill-opacity=".2" stroke="${white}" stroke-width="5"/><ellipse rx="129" ry="82" fill="none" stroke="${blue}" stroke-width="6"/>${line('M-92 -46Q-60 -76 -18 -80',white,6)}</g>
 <g transform="translate(${-Math.sign(dx)*118} ${Math.min(50,Math.max(12,-dy*.35)).toFixed(0)})"><g ${animate([[t-.02,pose(0,'scale(.2)')],[t+.08,pose(1,'scale(1)')],[t+.34,pose(0,'scale(1.6) rotate(30deg)')]])}>${star(0,0,64,gold)}${star(0,0,38,white)}</g></g></g>`
 return `<g transform="translate(${x} ${y})">${charge}${attacks.map((t,k)=>fly(t,k?.72:1.75)).join('')}</g>${shield}`
}
function strikeArt(strike){
 const {day,tier,hits}=strike
 const {scale,shards,reach,art}=tiers[tier], x=xAt(day), last=hits.at(-1)
 const target=k=>Math.round(base-standing(day,k)-6)
 const roof=target(0), wreck=target(hits.length-1)
 const lock=`<g transform="translate(${x} ${roof})"><g ${animate([[hits[0]-.7,pose(0,'scale(1.6)')],[hits[0]-.45,pose(1,'scale(1)')],[hits[0]-.1,pose(1,'scale(1)')],[hits[0],pose(0,'scale(.8)')]])}>
 ${line('M-67 8v-38h26M67 8v-38H41M-67 18v22h26M67 18v22H41',tier==='boss'?ruby:gold,7)}${circle(0,0,12,gold)}${circle(0,0,5,white)}</g></g>`
 const width={small:.6,medium:.85,big:1.15,boss:1.4}[tier]
 const beams=hits.map((t,k)=>{
  const reachY=target(k)-181
  const spark=k===hits.length-1?'':`<g transform="translate(${x} ${target(k)})"><g ${animate([[t-.03,pose(0,'scale(.2)')],[t+.05,pose(1,'scale(1)')],[t+.3,pose(0,'scale(1.5) rotate(25deg)')]])}>${star(0,0,58,tier==='boss'?gold:blue)}${star(0,0,34,white)}</g></g>`
  return `<g transform="translate(${x} 184)"><g ${animate([[t-.16,pose(0,'scale(.1,0)')],[t-.02,pose(1,`scale(${width},1)`)],[t+.1,pose(1,`scale(${width*.8},1)`)],[t+.22,pose(0,'scale(.05,1)')]])}>
 ${line('M0 0V'+reachY,'#1b9eff66',38)}${line('M0 0V'+reachY,blue,18)}${line('M0 0V'+reachY,white,8)}${star(0,1,22)}</g></g>${spark}`
 }).join('')
 const debris=repeat(shards,j=>`<g transform="rotate(${(j*360/shards-63).toFixed(1)})"><g ${animate([[last,pose(0,'translateX(0px)')],[last+.12,pose(1,`translateX(${reach*.4}px)`)],[last+.85,pose(0,`translateX(${reach+j*37%60}px) rotate(250deg)`)]])}>${outline('M-11 4L-4 -13L10 1L3 10Z',[tier==='boss'?ruby:blue,white,gold][j%3],2)}</g></g>`)
 const hold=tier==='boss'?1.35:.75
 const cx=Math.min(x,1424-178*scale), cy=Math.max(tier==='boss'?320:343,Math.min(wreck-16,425))
 return `<g class="effect">${wreckage(strike)}${tier==='boss'?duel(strike):''}${lock}${beams}
 <g transform="translate(${x} ${wreck})">${debris}</g>
 <g transform="translate(${cx} ${cy}) rotate(-9)">
 <g ${animate([[last-.02,pose(0,'scale(.2)')],[last+.12,pose(.7,`scale(${scale*.7})`)],[last+.7,pose(0,`scale(${scale*1.45})`)]])}><ellipse rx="143" ry="91" fill="none" stroke="${tier==='boss'?gold:blue}" stroke-width="7"/></g>
 <g ${animate([[last-.02,pose(0,'rotate(-7deg) scale(.15)')],[last+.13,pose(1,`rotate(3deg) scale(${(scale*1.12).toFixed(3)})`)],[last+.26,pose(1,`rotate(0deg) scale(${scale})`)],[last+hold,pose(1,`rotate(0deg) scale(${scale*.97})`)],[last+hold+.25,pose(0,`translateY(-24px) scale(${scale*.85})`)]])}>${art}</g></g>${numbers(strike,target,scale)}</g>`
}
// Heavy hits rattle the city. The sky stays still.
function shakeStyle(){
 const points=plan.strikes.flatMap(({tier,hits})=>{
  const force=tiers[tier].shake
  if(!force) return []
  return hits.flatMap((t,k)=>{
   const f=k===hits.length-1?force:force*.5
   return [[t-.02,0,0],[t+.03,f,-f*.6],[t+.08,-f,f*.5],[t+.13,f*.6,f*.4],[t+.19,0,0]]
  })
 }).map(([t,x,y])=>[t,`transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`])
 return points.length?animate(points,'linear'):''
}
function bossArt(){
 const s=plan.strikes.at(-1), n=s.hits.length, left=xAt(plan.boss)<=880?1010:410
 const w=(396-(n-1)*6)/n
 const cells=s.hits.map((t,k)=>`<g ${animate([[t,'opacity:1'],[t+.1,'opacity:0']])}>${path(`M${((n-1-k)*(w+6)).toFixed(1)} 0h${w.toFixed(1)}v20h-${w.toFixed(1)}Z`,k<n*.4?gold:ruby)}</g>`).join('')
 const {start,end}=plan.warning
 const blink=[[start+.3,pose(0,'scaleY(0)')],[start+.45,pose(1,'scaleY(1)')],[start+.75,pose(1)],[start+.85,pose(.35)],[start+.95,pose(1)],[start+1.2,pose(1)],[start+1.3,pose(.35)],[start+1.4,pose(1)],[end-.05,pose(1,'scaleY(1)')],[end+.12,pose(0,'scaleY(0)')]]
 return `<g class="effect"><g transform="translate(${left} 86)"><g ${animate([[end-.2,pose(0,'translateY(-30px)')],[end+.1,pose(1,'translateY(0px)')],[s.hits.at(-1)+.5,pose(1,'translateY(0px)')],[s.hits.at(-1)+.8,pose(0,'translateY(-30px)')]])}>
 ${path('M-14 -4H424L410 66H-2Z',dark,white,4)}
 ${label(6,27,28,'BOSS',gold)}${label(400,27,28,week[plan.boss].contributionCount+' HP',white,'end')}
 <g transform="translate(6 35)">${path('M-3 -3h402v26h-402Z','#3b1533')}${cells}</g></g></g>
 <g transform="translate(900 300)"><g ${animate(blink)}>
 ${path('M-560 -56H560V56H-560Z',ruby,dark,6)}
 ${repeat(24,i=>path(`M${-560+i*48} -56h24l-12 16h-24ZM${-560+i*48} 40h24l-12 16h-24Z`,gold))}
 ${letter('BOSS INCOMING!',0,25,620,70,white)}</g></g></g>`
}
function finaleArt(){
 const t=plan.finale, out=t+3.35
 const medal=burst([['RANK',0,-28,96,30],[plan.rank,0,54,78,104]],plan.rank==='S'?fire:plan.rank==='A'?hot:cool)
 return `<g class="effect"><g transform="translate(900 292)"><g ${animate([[t+.1,pose(0,'scaleY(0)')],[t+.3,pose(1,'scaleY(1)')],[out,pose(1,'scaleY(1)')],[out+.2,pose(0,'scaleY(0)')]])}>
 ${path('M-560 -78H560V78H-560Z','#0b1a4fee',blue,5)}${path('M-560 -78H560V78H-560Z','url(#dots)')}</g></g>
 <g transform="translate(760 322)"><g ${animate([[t+.25,pose(0,'translateX(-260px)')],[t+.55,pose(1,'translateX(14px)')],[t+.7,pose(1,'translateX(0px)')],[out,pose(1,'translateX(0px)')],[out+.2,pose(0,'translateX(0px)')]])}>${letter('RAID COMPLETE',0,0,640,84)}</g></g>
 <g transform="translate(1262 292) rotate(6)"><g ${animate([[t+.8,pose(0,'scale(2.4) rotate(-30deg)')],[t+1.02,pose(1,'scale(.92)')],[t+1.15,pose(1,'scale(1)')],[out,pose(1,'scale(1)')],[out+.2,pose(0,'scale(.6)')]])}>${medal}</g></g></g>`
}
const city=repeat(55,i=>{
 const x=214+i*23,y=387+(i*103%121)
 return path(`M${x} 555V${y}h26V555Z`,'#11183a')+
 repeat(3,k=>line('M'+(x+5+k*6)+' '+(y+7)+'v'+(i%5*8+5),i%4?'#283776':'#249ddd',3))
})
const fit=(s,width,size)=>Math.min(size,width/(s.length*.64))
const stat=(x,w,s,fill)=>path(`M${x+20} 10H${x+w+20}L${x+w} 62H${x}Z`,fill)+label(x+w/2+10,48,fit(s,w-30,34),s,ink,'middle')
const hud=path('M0 555H360L327 720H0Z',navy,dark,4)+
 path('M0 555H360L327 720H0Z','url(#dots)')+
 letter(String(total),170,623,Math.min(264,String(total).length*47),73)+
 label(170,664,33,'CONTRIBUTIONS',white,'middle')+label(170,698,28,'IN THE LAST YEAR',blue,'middle')+
 line('M0 554H1440',blue,6)+
 path('M375 0H1440V72H359Z',dark)+
 letter('LAST 7 DAYS',583,52,322,44,white)+
 stat(790,300,plan.total+' THIS WEEK',gold)+stat(1108,290,'BEST DAY: '+plan.best,pink)
const scene=`<g ${shakeStyle()}>${city}${week.map(building).join('')}</g>`
const battle=plan.strikes.map(strikeArt).join('')+(plan.finale?bossArt()+finaleArt():'')
const badges=week.map(readout).join('')
const style=`
@keyframes rush{from{transform:translateX(200px)}to{transform:translateX(-440px)}}
@keyframes slip{0%{transform:translate(150px,-45px) rotate(0);opacity:0}17%,72%{opacity:1}100%{transform:translate(-400px,45px) rotate(-320deg);opacity:0}}
.jet{animation:thruster .22s ease-in-out infinite alternate}
@keyframes thruster{to{transform:scale(.82,1.18)}}
.gleam{animation:gleam 3.6s infinite}
@keyframes gleam{0%,36%,52%,100%{opacity:0}43%{opacity:1}}
.pilot{transform:translate(710px,166px)}
${rules.join('\n')}
`
save('tower-raid',1440,720,profile.username+' • '+total+' contributions in the last year',defs+
 `<rect width="1440" height="720" fill="${dark}"/>${badges}
 <g stroke-linejoin="round" clip-path="url(#battle)">${space}${sakura}${scene}${hero}${cockpit}${battle}</g>`+hud,style)
console.log({total,week})
