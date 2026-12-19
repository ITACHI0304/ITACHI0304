import {days} from './calendar.mjs'
import {profile,ink,blue,pink,paper,gold,star,save,repeat,path,label,portrait} from './art.mjs'

const total=days.reduce((sum,d)=>sum+d.contributionCount,0)
const week=days.slice(-7)
const peak=Math.max(1,...week.map(d=>d.contributionCount))
const red='#ed193c',navy='#1249c4'
const white='#fff7e8', dark='#0e0925', ruby='#ff245e', violet='#894aff'
const outline=(d,c,w=5)=>path(d,c,dark,w)
const line=(d,c,w)=>path(d,'none',c,w)
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const defs=`<defs>
 <linearGradient id="void" x1="0" y1="0" x2=".35" y2="1"><stop stop-color="#100932"/><stop offset=".6" stop-color="#122d78"/><stop offset="1" stop-color="#ae1b46"/></linearGradient>
 <linearGradient id="sun" x2=".18" y2="1"><stop stop-color="#fff1ae"/><stop offset=".3" stop-color="#ff9555"/><stop offset=".6" stop-color="#f6337b"/><stop offset="1" stop-color="#641e79"/></linearGradient>
 <linearGradient id="glass" x2=".4" y2="1"><stop stop-color="#c4ffff"/><stop offset=".34" stop-color="#27e8ff"/><stop offset="1" stop-color="#1252be"/></linearGradient>
 <linearGradient id="trail"><stop stop-color="#04a4ff" stop-opacity="0"/><stop offset=".7" stop-color="#22eeff"/><stop offset="1" stop-color="#fff"/></linearGradient>
 <clipPath id="visor"><path d="M0 0H367L223 555H0Z"/></clipPath>
 <clipPath id="battle"><path d="M0 0H1440V554H0Z"/></clipPath>
 <clipPath id="planet"><circle r="234"/></clipPath>
</defs>`
const planet=`<g transform="translate(1180 340) scale(.69) rotate(-18)">
 <ellipse rx="450" ry="52" fill="none" stroke="#ffa7b9" stroke-width="16"/>
 ${circle(0,0,243,'#ff49884d')}${circle(0,0,237,white)}${circle(0,0,234,'url(#sun)')}
 <g clip-path="url(#planet)">${repeat(26,i=>path('M-248 '+(-202+i*13)+'h500v'+(i*7%11+1)+'h-500Z',i%2?'#ffd8a74a':'#95156650'))}
 ${circle(30,120,245,'#3a125586')}<rect x="-240" y="-240" width="480" height="480" fill="url(#dots)"/></g>
 ${line('M-450 0A450 52 0 0 0 450 0',white,13)}
 ${line('M-471 0A471 68 0 0 0 471 0',pink,5)}</g>`
const space=`<rect width="1440" height="555" fill="url(#void)"/>`+
 repeat(155,i=>star(300+i*191%1140,i*i*41%464,i%11===0?9:i%3+1,i%2?blue:paper))+
 circle(614,91,44,'#c5b8ff')+circle(628,86,43,'#46308b')+planet+
 repeat(27,i=>`<g transform="translate(${380+i*167%1270} ${i*77%546-62}) rotate(-16)">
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
function burst(n,r,c,rotation){
 const points=repeat(n*2,i=>{
  const a=Math.PI*i/n+rotation,dist=i%2?r*.55:r*(.82+i%5*.07)
  return (i?'L':'M')+Math.round(Math.cos(a)*dist)+' '+Math.round(Math.sin(a)*dist*.84)
 })
 return outline(points+'Z',c,4)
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
let route=frame(0,xAt(active[0]??2)-54,166,-4)
for(const [slot,i] of active.entries()){
 const t=slot*2.6,x=xAt(i)
 route+=frame(t+.55,x,155,0)+frame(t+1.18,x,155,0)+frame(t+1.31,x,141,-5)+frame(t+2,x+21,161,1)
}
route+=frame(duration,1740,76,-10)
const letter=(s,x,y,w,size,c=red)=>`<g transform="translate(${x} ${y}) skewX(-12)" font-family="Arial Black,Arial,sans-serif" font-weight="1000" font-size="${size}" text-anchor="middle" stroke-linejoin="round">
 ${[[navy,12,5,7],[dark,10,0,0],[white,6,0,0],[c,1,0,0]].map(([color,b,dx,dy])=>`<text x="${dx}" y="${dy}" textLength="${w}" lengthAdjust="spacingAndGlyphs" fill="${color}" stroke="${color}" stroke-width="${b}">${s}</text>`).join('')}</g>`
const cockpit=`<g clip-path="url(#visor)">
 <rect width="380" height="560" fill="${navy}"/>${portrait('Null.webp',-474,-133,892)}
 <g class="gleam">${star(75,203,29)}${star(254,269,16)}</g></g>`+
 line('M367 0L223 555',dark,23)+line('M367 0L223 555',white,8)+
 path('M0 0H396L350 82H0Z',red,dark,7)+letter('TOWER RAID',174,55,287,43,navy)+
 blossom(70,489,1.32)+blossom(155,516,.8)+blossom(24,417,.67)
const hero=`<g class="pilot"><g transform="scale(.48)">
 ${ship}${outline('M-28 38H28L19 69H-19Z',navy)}${line('M-16 65H16',blue,8)}</g></g>`
function building({date,contributionCount:n},i,readout=false){
 const h=n/unit*floorHeight,top=base-h,x=xAt(i)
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
 ${path('M-65 559h130v132H-65Z','#132352')}
${n?'<rect class="lit effect" x="-65" y="559" width="130" height="131" fill="'+red+'"/>':''}
 ${label(0,615,Math.min(57,160/String(n).length),String(n),n?paper:'#9daac9','middle')}
 ${label(0,664,32,short,n?paper:'#a9b9dd','middle')}</g>`
 return `<g transform="translate(${x} 0)" style="--delay:${slot*2.6}s">
 ${outline('M-64 535L-35 521H63V536L34 549H-64Z','#101c46',3)}
 ${line('M-60 542H32L59 530',n?'#5494ff':'#5b6488',4)}
 <g transform="translate(0 ${base})"><g class="${n?'tower':'empty'}">${floors}<g transform="translate(0 ${-h})">${roof}</g></g></g></g>`
}
function hit(i,slot){
 const n=week[i].contributionCount, roof=base-n/unit*floorHeight-6
 const center=Math.max(343,Math.min(roof-16,425))
 return `<g class="effect" transform="translate(${xAt(i)} 0)" style="--delay:${slot*2.6}s">
 <g transform="translate(0 ${roof})"><g class="lock">
 ${line('M-67 8v-38h26M67 8v-38H41M-67 18v22h26M67 18v22H41',red,8)}
 ${circle(0,0,12,red)}${circle(0,0,5,white)}</g></g>
 <g transform="translate(0 184)"><g class="laser">
 ${line('M0 0V'+(roof-181),red,24)}${line('M0 0V'+(roof-181),white,8)}${star(0,1,22)}
 </g></g>
 <g transform="translate(0 ${roof})">
 ${repeat(16,j=>`<g transform="rotate(${j*21-63})"><g class="shard" style="--radius:${80+j*37%99}px">${outline('M-11 4L-4 -13L10 1L3 10Z',[blue,white,red][j%3],2)}</g></g>`)}
 </g>
 <g transform="translate(${Math.min(0,1270-xAt(i))} ${center}) rotate(-9)"><g class="blast">
 ${burst(15,156,red,0)}${burst(13,130,navy,.14)}${burst(10,110,white,.08)}
 ${letter('KBOOM!',0,18,237,57)}</g></g></g>`
}
const city=repeat(55,i=>{
 const x=214+i*23,y=387+(i*103%121)
 return path(`M${x} 555V${y}h26V555Z`,'#11183a')+
 repeat(3,k=>line('M'+(x+5+k*6)+' '+(y+7)+'v'+(i%5*8+5),i%4?'#283776':'#b23e88',3))
})
const hud=path('M0 554H363L340 699H0Z',navy,dark,4)+
 letter(String(total),174,618,Math.min(264,String(total).length*44),68)+
 label(174,657,32,'CONTRIBUTIONS',white,'middle')+label(174,686,24,'IN THE LAST YEAR',white,'middle')+
 line('M0 554H1440',paper,6)+
 path('M389 0H1440V73H361Z',dark)+
 letter('LAST 7 DAYS',581,54,321,46,red)+
 label(1090,51,35,'1 FLOOR = '+unit+' CONTRIBUTION'+(unit===1?'':'S'),white,'middle')
const style=`
@keyframes rush{from{transform:translateX(200px)}to{transform:translateX(-440px)}}
@keyframes slip{0%{transform:translate(150px,-45px) rotate(0);opacity:0}17%,72%{opacity:1}100%{transform:translate(-400px,45px) rotate(-320deg);opacity:0}}
.jet{animation:thruster .22s ease-in-out infinite alternate}
@keyframes thruster{to{transform:scale(.82,1.18)}}
.gleam{animation:gleam 3.6s infinite}
@keyframes gleam{0%,36%,52%,100%{opacity:0}43%{opacity:1}}
.pilot{transform:translate(710px,166px);animation:flight ${duration}s ease-in-out infinite}
@keyframes flight{${active.length?route:'0%,100%{transform:translate(560px,160px)}50%{transform:translate(980px,150px)}'}}
.lock,.laser,.blast,.shard,.lit,.tower{animation:aim ${duration}s var(--delay) infinite}
.lock,.laser,.blast,.shard,.lit{opacity:0}
.laser{animation-name:fire}.blast{animation-name:boom}.shard{animation-name:debris}.tower{animation-name:collapse}.lit{animation-name:select}
@keyframes select{0%,${pct(.29)},${pct(2.46)},100%{opacity:0}${pct(.53)},${pct(2.19)}{opacity:1}}
@keyframes aim{0%,${pct(.32)}{opacity:0;transform:scale(1.4)}${pct(.6)},${pct(1.04)}{opacity:1;transform:scale(1)}${pct(1.15)},100%{opacity:0}}
@keyframes fire{0%,${pct(.77)}{opacity:0;transform:scaleY(0)}${pct(1)},${pct(1.16)}{opacity:1;transform:scaleY(1)}${pct(1.23)},100%{opacity:0}}
@keyframes collapse{0%,${pct(1)},${pct(2.54)},100%{transform:scaleY(1)}${pct(1.44)},${pct(1.89)}{transform:scaleY(.025)}${pct(2.37)}{transform:scaleY(1.06)}}
@keyframes boom{0%,${pct(1)}{opacity:0;transform:scale(.1)}${pct(1.21)}{opacity:1;transform:scale(1.1)}${pct(1.38)},${pct(1.8)}{opacity:1;transform:scale(1)}${pct(2.04)},100%{opacity:0;transform:scale(1.14)}}
@keyframes debris{0%,${pct(1)}{opacity:0;transform:translateX(0)}${pct(1.22)}{opacity:1}${pct(1.88)},100%{transform:translateX(var(--radius)) rotate(250deg);opacity:0}}
`
save('orbit',1440,700,profile.username+' • '+total+' contributions in the last year',defs+
 `<rect width="1440" height="700" fill="${dark}"/>${week.map((d,i)=>building(d,i,true)).join('')}
 <g stroke-linejoin="round" clip-path="url(#battle)">${space}${city}${sakura}${week.map((d,i)=>building(d,i)).join('')}${hero}${cockpit}${active.map(hit).join('')}</g>`+hud,style)
console.log({total,week})
