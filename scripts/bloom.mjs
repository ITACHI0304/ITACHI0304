import {days} from './calendar.mjs'
import {profile,ink,blue,pink,paper,star,save,repeat,path,label} from './art.mjs'

const total=days.reduce((sum,d)=>sum+d.contributionCount,0)
const week=days.slice(-7)
const peak=Math.max(1,...week.map(d=>d.contributionCount))
const dateText=date=>new Date(date).toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric'})
const disk=(r,c)=>`<circle r="${r}" fill="${c}"/>`
function flower(size,c){
 return `<g transform="scale(${size})">`+
 repeat(5,i=>`<g transform="rotate(${72*i})">`+
 path('M0 -4C-42 -23 -24 -59 -7 -53L0 -45L7 -53C26 -58 37 -23 0 -4Z',c,'#2a103c',3)+
 path('M0 -5L-9 -35L0 -29L9 -35Z','#ffffff73')+'</g>')+
 disk(27,'#251137')+'</g>'
}
const falling=repeat(9,i=>`<g transform="translate(${477+i*79} ${27+i%3*21})"><g style="animation:fall ${5+i%3}s linear -${i*.81}s infinite" class="effect">${path('M0 0Q-13 -6 -7 -17L-2 -14L2 -18Q10 -10 0 0','#ffb4d8')}</g></g>`)
const scene=`<defs><linearGradient id="night" x2=".25" y2="1"><stop stop-color="#150f30"/><stop offset="1" stop-color="#492064"/></linearGradient></defs>
<rect width="1200" height="390" fill="url(#night)"/>`+
 repeat(44,i=>star(380+i*109%806,21+i*i*7%273,i%5+1,i%2?pink:paper))+
 path('M0 0H402L323 390H0Z','#ff96bd',ink,9)+path('M0 0H402L323 390H0Z','url(#dots)')+
 path('M0 78Q67 27 175 53L87 30L145 3L69 23L0 30ZM216 390Q266 338 326 333L355 267L322 306L280 315L275 287L261 334Z',ink)+
 [[26,70,1],[89,28,.65],[155,45,.45],[312,334,.95],[235,365,.65],[341,280,.5]].map(([x,y,s])=>`<g transform="translate(${x} ${y})">${flower(s,paper)}${disk(26*s,pink)}</g>`).join('')+
 `<g transform="translate(184 179) skewX(-9)"><text text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-size="${Math.min(138,410/String(total).length)}" font-weight="1000" fill="${ink}" stroke="${paper}" stroke-width="13" paint-order="stroke">${total}</text></g>`+
 label(182,228,34,'CONTRIBUTIONS',ink,'middle')+
 label(180,268,29,'in the last year',ink,'middle')+
 falling+label(438,62,37,'LAST 7 DAYS',paper)+
 path('M420 307H1160','none','#9977b8',2)
const bars=week.map(({date,contributionCount:n},i)=>{
 const h=n?20+116*n/peak:0
 const c=n===peak?blue:i%2?'#ff98bf':pink
 const size=String(n).length>2?23:32
 const stem=path('M0 0V-'+h,'none','#74ecc8',7)+
 (h>48?path('M0 -11Q-32 -8 -34 -36Q-3 -37 0 -11M0 -23Q26 -22 31 -50Q4 -50 0 -23','#70dfc2'):'')
 return `<g transform="translate(${467+i*107} 307)"><title>${date} · ${n}</title>`+
 (n?stem+`<g transform="translate(0 -${h+31})"><g style="animation:sway ${2+i*.15}s ease-in-out -${i*.5}s infinite alternate">${flower(.9,c)}</g>${label(0,11,size,String(n),paper,'middle')}</g>`:label(0,-18,32,'0','#cbbce7','middle'))+
 label(0,48,27,dateText(date),paper,'middle')+'</g>'
}).join('')
save('bloom',1200,390,profile.username+' • '+total+' contributions in the last year',scene+bars,`
@keyframes sway{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
@keyframes fall{0%{opacity:0;transform:translate(0,-52px)}20%{opacity:.8}100%{opacity:0;transform:translate(-110px,264px) rotate(310deg)}}`)
console.log({total,week})
