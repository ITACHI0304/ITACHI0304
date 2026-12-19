import {days} from './calendar.mjs'
import {profile,ink,blue,pink,paper,gold,star,save,repeat,path,label,portrait} from './art.mjs'

const total=days.reduce((sum,d)=>sum+d.contributionCount,0)
const week=days.slice(-7)
const peak=Math.max(1,...week.map(d=>d.contributionCount))
const white='#fff7e8', dark='#0e0925', ruby='#ff245e', violet='#894aff'
const outline=(d,c,w=5)=>path(d,c,dark,w)
const line=(d,c,w)=>path(d,'none',c,w)
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const defs=`<defs>
 <linearGradient id="void" x1="0" y1="0" x2=".35" y2="1"><stop stop-color="#100932"/><stop offset=".6" stop-color="#381678"/><stop offset="1" stop-color="#be3279"/></linearGradient>
 <linearGradient id="sun" x2=".18" y2="1"><stop stop-color="#fff1ae"/><stop offset=".3" stop-color="#ff9555"/><stop offset=".6" stop-color="#f6337b"/><stop offset="1" stop-color="#641e79"/></linearGradient>
 <linearGradient id="glass" x2=".4" y2="1"><stop stop-color="#c4ffff"/><stop offset=".34" stop-color="#27e8ff"/><stop offset="1" stop-color="#1252be"/></linearGradient>
 <linearGradient id="trail"><stop stop-color="#04a4ff" stop-opacity="0"/><stop offset=".7" stop-color="#22eeff"/><stop offset="1" stop-color="#fff"/></linearGradient>
 <clipPath id="visor"><path d="M0 0H448L301 467H0Z"/></clipPath>
 <clipPath id="battle"><path d="M0 0H1440V467H0Z"/></clipPath>
 <clipPath id="planet"><circle r="234"/></clipPath>
</defs>`
const planet=`<g transform="translate(1155 416) rotate(-18)">
 <ellipse rx="450" ry="52" fill="none" stroke="#ffa7b9" stroke-width="16"/>
 ${circle(0,0,243,'#ff49884d')}${circle(0,0,237,white)}${circle(0,0,234,'url(#sun)')}
 <g clip-path="url(#planet)">${repeat(26,i=>path('M-248 '+(-202+i*13)+'h500v'+(i*7%11+1)+'h-500Z',i%2?'#ffd8a74a':'#95156650'))}
 ${circle(30,120,245,'#3a125586')}<rect x="-240" y="-240" width="480" height="480" fill="url(#dots)"/></g>
 ${line('M-450 0A450 52 0 0 0 450 0',white,13)}
 ${line('M-471 0A471 68 0 0 0 471 0',pink,5)}</g>`
const space=`<rect width="1440" height="470" fill="url(#void)"/>`+
 repeat(155,i=>star(300+i*191%1140,i*i*41%464,i%11===0?9:i%3+1,i%2?blue:paper))+
 circle(614,91,44,'#c5b8ff')+circle(628,86,43,'#46308b')+planet+
 repeat(57,i=>`<g transform="translate(${380+i*167%1270} ${i*77%546-62}) rotate(-16)">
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
const drone=outline('M-71 -4L57 -85L107 -86L28 -26L84 -11L84 11L28 26L107 86L57 85L-71 4Z','#483370',7)+
 outline('M-45 -10L54 -84L107 -86L36 -61Z',ruby)+
 outline('M-45 10L54 84L107 86L36 61Z',ruby)+
 outline('M-88 0L-10 -33L48 -18L66 0L48 18L-10 33Z','#b3a2e7')+
 outline('M-69 0L1 -21L27 0L1 21Z',dark)+circle(-6,0,14,ruby)+circle(-8,0,7,white)+
 path('M42 -8L83 -4L119 0L83 4L42 8Z',pink)
const blossom=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">`+
 repeat(5,i=>`<g transform="rotate(${i*72})">${path('M0 0Q-28 -17 -10 -39L-2 -32L3 -41Q25 -24 0 0','#ffb1d4','#92115d',2)}${path('M0 0L-6 -21L0 -16L6 -22Z',pink)}</g>`)+circle(0,0,6,gold)+'</g>'
const sakura=repeat(24,i=>`<g transform="translate(${440+i*93%745} ${185+i*131%282}) rotate(-16)"><g style="animation:slip ${1.8+i%6*.4}s linear -${i*.87}s infinite">
 ${i%8===0?blossom(0,0,.49):path('M0 0Q-24 -7 -24 -22L-15 -18L-14 -28Q5 -20 0 0','#ffacd4','#91134d',1)}</g></g>`)
function burst(n,r,c,rotation){
 const points=repeat(n*2,i=>{
  const a=Math.PI*i/n+rotation,dist=i%2?r*.55:r*(.82+i%5*.07)
  return (i?'L':'M')+Math.round(Math.cos(a)*dist)+' '+Math.round(Math.sin(a)*dist*.84)
 })
 return outline(points+'Z',c,4)
}
const explosion=`<g transform="translate(1250 127)" class="effect">
 <g class="blast">${burst(15,165,ruby,0)}${burst(13,132,gold,.14)}${burst(10,101,white,.08)}
 <ellipse rx="86" ry="32" fill="#fff7e8" transform="rotate(-11)"/><g transform="rotate(-11) skewX(-14)">${label(0,15,43,'KRAK!',dark,'middle')}</g></g>
 ${repeat(16,i=>`<g transform="rotate(${i*22.5})"><g class="shard" style="--radius:${119+i*37%99}px">${outline('M-11 4L-4 -13L10 1L3 10Z',[pink,white,gold][i%3],2)}</g></g>`)}</g>`
const bolt=(c,w)=>line('M0 0h'+w,c,14)+line('M0 0h'+w,white,5)
const chase=`<g transform="translate(1250 127)"><g class="enemy"><g transform="rotate(-16) scale(.86)">${drone}</g></g></g>
 <g transform="translate(534 86) rotate(164) scale(.5)"><g class="wing">${drone}</g></g>
 <g transform="translate(461 151) rotate(164) scale(.32)">${drone}</g>
 <g transform="translate(1149 140) rotate(-10)"><g class="incoming effect">${bolt(ruby,138)}</g></g>
 <g transform="translate(794 242)"><g class="pilot"><g transform="rotate(-16)">${ship}</g></g></g>
 <g transform="translate(1034 182) rotate(-16)"><g class="counter effect">${bolt(blue,121)}</g></g>
 ${explosion}`
const cockpit=`<g clip-path="url(#visor)">
 <rect width="460" height="470" fill="${violet}"/>${portrait('Null.webp',-432,-188,902)}
 <g class="gleam">${star(112,153,29)}${star(290,219,16)}</g></g>`+
 line('M449 0L302 467',dark,24)+line('M449 0L302 467',paper,9)+
 path('M0 0H263L224 65H0Z',gold,ink,6)+label(27,46,35,'NULL  /  01')+
 `<g transform="translate(170 392) rotate(-7)">
 ${outline('M-147 0Q-148 -58 -12 -53L65 -53L114 -99L105 -48Q178 -39 163 5Q154 59 6 53Q-138 63 -147 0Z',white,6)}
 <g transform="skewX(-12)">${label(7,17,43,'PUNCH IT!',ink,'middle')}</g></g>`+
 blossom(353,372,.9)+blossom(314,433,.63)+blossom(392,416,.48)
const telemetry=week.map(({date,contributionCount:n},i)=>{
 const x=513+i*139, units=Math.ceil(n/peak*6)
 const color=units===6?gold:n?blue:'#a39bbb'
 const short=new Date(date).toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric'})
 return `<g transform="translate(${x} 0)"><title>${date} · ${n}</title>
 ${label(0,524,29,short,paper,'middle')}
 ${label(0,592,Math.min(61,165/String(n).length),String(n),color,'middle')}
 ${repeat(6,j=>path('M'+(-52+j*18)+' 609h14l-4 16h-14Z',j<units?color:'#453b64'))}</g>`
}).join('')
const hud=path('M0 463H1440V660H0Z','#130f2c')+
 path('M0 467H456L397 660H0Z',blue,ink,6)+path('M0 467H456L397 660H0Z','url(#dots)')+
 label(211,541,66,String(total),dark,'middle')+
 label(210,587,37,'CONTRIBUTIONS',dark,'middle')+
 label(207,631,30,'IN THE LAST YEAR',ink,'middle')+
 telemetry+line('M0 465H1440',paper,7)
const style=`
@keyframes rush{from{transform:translateX(200px)}to{transform:translateX(-440px)}}
@keyframes slip{0%{transform:translate(150px,-45px) rotate(0);opacity:0}17%,72%{opacity:1}100%{transform:translate(-400px,45px) rotate(-320deg);opacity:0}}
.jet{animation:thruster .22s ease-in-out infinite alternate}
@keyframes thruster{to{transform:scale(.82,1.18)}}
.gleam{animation:gleam 3.6s infinite}
@keyframes gleam{0%,36%,52%,100%{opacity:0}43%{opacity:1}}
.wing{animation:pursue 3.6s ease-in-out infinite}
@keyframes pursue{50%{transform:translate(-110px,38px) rotate(12deg)}}
.pilot,.enemy,.incoming,.counter,.blast,.shard{animation:flight 3.6s infinite}
@keyframes flight{0%,100%{transform:translate(-42px,15px) rotate(3deg)}13%{transform:translate(3px,-32px) rotate(-5deg)}27%{transform:translate(-21px,36px) rotate(12deg)}44%,49%{transform:translate(0,0)}52%{transform:translate(-20px,6px)}76%{transform:translate(66px,-19px) rotate(-5deg)}}
.enemy{animation-name:raid}
@keyframes raid{0%,50%,100%{transform:translate(0,0);opacity:1}31%{transform:translate(-18px,17px)}53%,70%{transform:scale(.1);opacity:0}71%{transform:translate(200px,-60px);opacity:0}82%{opacity:1}}
.incoming{animation-name:attack;animation-timing-function:linear}
@keyframes attack{0%,12%{opacity:0;transform:translateX(0)}13%{opacity:1}34%{opacity:1;transform:translateX(-1030px)}35%,100%{opacity:0}}
.counter{animation-name:fire;animation-timing-function:linear}
@keyframes fire{0%,44%{opacity:0;transform:scaleX(.1)}46%{opacity:1;transform:scaleX(1)}51%{opacity:1;transform:translateX(152px)}52%,100%{opacity:0}}
.blast{animation-name:impact}
@keyframes impact{0%,50%{opacity:0;transform:scale(.15)}54%{opacity:1;transform:scale(1.06)}58%,64%{opacity:1;transform:scale(.94)}71%,100%{opacity:0;transform:scale(1.2)}}
.shard{animation-name:debris}
@keyframes debris{0%,51%{opacity:0;transform:translateX(0)}57%{opacity:1}77%,100%{transform:translateX(var(--radius)) rotate(250deg);opacity:0}}
`
save('orbit',1440,660,profile.username+' • '+total+' contributions in the last year',defs+
 `<g stroke-linejoin="round" clip-path="url(#battle)">${space}${sakura}${chase}${cockpit}</g>`+hud,style)
console.log({total,week})
