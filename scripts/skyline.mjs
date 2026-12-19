import {readFileSync} from 'node:fs'
import {profile,ink,blue,pink,paper,star,save,repeat,path,label} from './art.mjs'

// GitHub Actions reads public daily counts. An exported calendar is useful offline.
async function calendar(){
 if(process.argv[2]){
  const html=readFileSync(process.argv[2],'utf8')
  const counts=new Map([...html.matchAll(/for="(contribution-day-component-[^"]+)"[^>]*>(No|[\d,]+) contributions? on/g)].map(([,id,n])=>[id,n==='No'?0:Number(n.replaceAll(',',''))]))
  return [...html.matchAll(/data-date="([\d-]+)" id="([^"]+)"/g)].map(([,date,id])=>({date,contributionCount:counts.get(id)})).sort((a,b)=>a.date.localeCompare(b.date))
 }
 const response=await fetch('https://api.github.com/graphql',{
  method:'POST',headers:{Authorization:'Bearer '+process.env.GITHUB_TOKEN,'Content-Type':'application/json'},
  body:JSON.stringify({query:`query($login:String!){
   user(login:$login){contributionsCollection{contributionCalendar{
    weeks{contributionDays{date contributionCount}}
   }}}
  }`,variables:{login:profile.username}})
 })
 const data=await response.json()
 if(!response.ok||data.errors) throw Error(JSON.stringify(data.errors||response.status))
 return data.data.user.contributionsCollection.contributionCalendar.weeks.flatMap(w=>w.contributionDays)
}
const days=(await calendar()).slice(-365)
if(days.length!==365||days.some(({date,contributionCount:n},i)=>!Number.isSafeInteger(n)||n<0||Date.parse(date)!==Date.parse(days[0].date)+i*86400000)) throw Error('Missing or invalid contribution counts')
const total=days.reduce((a,d)=>a+d.contributionCount,0)
const first=new Date(days[0].date).getUTCDay()
const peak=Math.max(1,...days.map(d=>d.contributionCount))
const cells=days.map(({date,contributionCount:n},i)=>{
 const week=Math.floor((first+i)/7),day=(first+i)%7
 const h=n?Math.round(24+80*Math.log1p(n)/Math.log1p(peak)):0
 return {date,n,week,day,h,x:151+19.5*week-19*day,y:218+2.4*week+13*day}
})
const violet='#bd95ff'
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const sky=`<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#100e30"/><stop offset=".38" stop-color="#522590"/><stop offset=".68" stop-color="#fd639d"/><stop offset=".95" stop-color="#1a1744"/></linearGradient>
<linearGradient id="moon" x2="0" y2="1"><stop stop-color="#fff5cb"/><stop offset="1" stop-color="#ff759f"/></linearGradient>
</defs><rect width="1200" height="480" fill="url(#sky)"/>`+
 repeat(95,i=>star(i*173%1200,i*i*13%231,1+i%5,i%2?paper:blue))+
 circle(865,155,126,'#fc83be25')+circle(865,155,111,'#fc83be55')+circle(865,155,98,'url(#moon)')+
 repeat(5,i=>path('M750 '+(184+i*14)+'h225','none','#883986',i*2+1))+
 path('M0 180L159 137L326 204L466 160L529 178L683 100L786 201L894 180L990 221L1200 148V480H0Z','#48236e')+
 path('M572 158L683 100L745 161L688 133L700 149L669 132L633 152L642 137Z','#c479c9')+
 path('M0 212L180 170L314 220L501 193L683 216L826 183L951 249L1200 201V480H0Z','#311d54')
function pagoda(x,y,k){
 return `<g transform="translate(${x} ${y}) scale(${k})">`+
 path('M0 -59L4 0H-4Z',ink)+circle(0,-30,5,ink)+
 repeat(4,i=>`<g transform="translate(0 ${i*34}) scale(${1+i*.18} 1)">`+
 path('M-27 10H27V54H-27Z',ink)+path('M-19 29H19','none',pink,5)+
 path('M0 -5Q-39 24 -62 9L-50 22H50L62 9Q39 24 0 -5Z',ink)+
 path('M-50 22H50','none','#ae59ae',2)+'</g>')+'</g>'
}
const backdrop=sky+pagoda(1058,98,1.28)+pagoda(503,175,.65)+
 repeat(86,i=>{
 const y=183+i*1.32+(i*53%49)
 return path(`M${i*14} ${y}h16v160h-16Z`,'#171338')+path(`M${i*14+4} ${y+8}v37`,'none',i%3?'#4e3677':pink,2)
 })+path('M0 309L1200 382V480H0Z','#100e27')+
 path('M0 90Q74 123 161 176L228 171L304 203L215 183L156 194L90 146L0 142Z',ink)+
 repeat(84,i=>circle(i*3,112+i*.95+Math.cos(i*2)*21,4+i%10,['#832267','#c24885',pink,'#ffa6d9'][i%4]))
function tower({x,y,n,h,date,week,day}){
 const roof=n?(n===peak?blue:n>peak/3?pink:violet):['#33275e','#42336e','#392c65'][(week+day)%3]
 const height=h+9
 return `<g transform="translate(${x} ${y.toFixed(1)})"><title>${date} · ${n}</title>`+
 path(`M-18.6 5.1v-${height}l18.8 2.3v${height}Z`,n?'#8434a6':'#231843')+
 path(`M.2 7.4v-${height}l18.4 -12.5v${height}Z`,n?'#29205d':'#17132e')+
 `<g transform="translate(0 -${height})">`+
 path('M-18.6 5.1L-.2 -7.4L18.6 -5.1L.2 7.4Z',roof,n?paper:'#655090',n?1.4:.65)+
 (n?repeat(Math.floor(h/8),i=>path('M-16 '+(12+i*8)+'l13 1.6m6 -2l13 -8.8','none',i%4?roof:paper,2.7))+
 path('M0 8v'+h,'none',roof,1.8)+star(0,0,5):'')+'</g></g>'
}
// Pick one roof per week and jump between roof centers. The scarf and limbs
// have their own animation cycles so the runner keeps moving on level tiles.
const route=Array.from({length:53},(_,w)=>cells.filter(c=>c.week===w).sort((a,b)=>b.h-a.h||Math.abs(a.day-4)-Math.abs(b.day-4))[0])
const frame=(t,x,y)=>`${t.toFixed(3)}%{transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px)}`
const jumps=route.map(({x,y,h},i)=>{
 const prev=route[i-1],top=y-h-10
 let css=frame(100*i/52,x,top)
 if(prev&&(prev.h||h||Math.abs(x-prev.x)>35)){
  css=frame(100*(i-.5)/52,(x+prev.x)/2,Math.min(top,prev.y-prev.h-10)-24)+css
 }
 return css
}).join('')
const rest=route.findLast(c=>c.n)||route[40]
const runner=`<g class="runner"><g transform="scale(2.4)" stroke-linejoin="round">`+
 '<g class="scarf">'+path('M-11 -13H-17V-11H-24V-14H-32V-12H-36V-10H-29V-8H-19V-7H-11Z','#fa2856')+'</g>'+
 `<g class="stride">${path('M-7 -6L-11 -2H-16M-4 -6L1 -6L4 -1','none',ink,4)}${path('M-16 -1h5M3 -1h4','none',blue,2)}</g>`+
 path('M-11 -15H-1V-7H-5V-4H-12Z','#742de2',ink,2)+
 path('M-12 -20H-15V-23H-10V-26H-4V-28H1V-26H6V-23H9V-16H6V-12H-6V-14H-12Z',ink,paper,1)+
 path('M-12 -19L-8 -24H4V-22H-5V-19Z','#aa59ff')+
 path('M-4 -21H9V-17H5V-16H0V-18H-4Z',blue)+path('M3 -20H7V-18H3Z',ink)+
 circle(-8,-17,4,'#8039de')+circle(-8,-17,2,'#c06dff')+
 path('M-11 -13L4 -11L2 -8L-11 -10Z','#ff3153')+'</g></g>'
const petals=repeat(27,i=>`<g transform="translate(${i*137%1200} ${90+i*73%211})"><g style="animation:drift ${4+i%4}s ease-in-out -${i}s infinite alternate">${path('M0 0Q-11 -5 -5 -13L-2 -10L0 -14Q8 -9 0 0','#ffabda')}</g></g>`)
const style=`.runner{transform:translate(${rest.x}px,${rest.y-rest.h-10}px);animation:run 16s linear infinite,fade 16s linear infinite}
.scarf{transform-origin:-11px -12px;animation:wave .22s ease-in-out infinite alternate}
@keyframes wave{to{transform:rotate(12deg)}}
.stride{transform-origin:-5px -6px;animation:step .16s steps(1) infinite}
@keyframes step{50%{transform:scaleX(-1)}}
@keyframes fade{0%,100%{opacity:0}3%,97%{opacity:1}}
@keyframes run{${jumps}}
@keyframes drift{from{transform:translate(-38px,-26px) rotate(-40deg)}to{transform:translate(46px,38px) rotate(130deg)}}`
const heading=`<g transform="translate(35 68) skewX(-11)">${label(3,4,51,'MIDNIGHT RUN',ink)}${label(0,0,51,'MIDNIGHT RUN',paper)}</g>`+
 label(35,382,32,total+' PUBLIC CONTRIBUTION'+(total===1?'':'S'),blue)+
 label(36,418,22,days[0].date+'   —   '+days.at(-1).date,paper)+
 label(36,453,19,'ONE TILE PER DAY   /   TALLER TOWERS = MORE ACTIVITY',violet)
save('skyline',1200,480,profile.username+' • '+total+' contributions over 365 days',backdrop+
 cells.slice().sort((a,b)=>a.y-b.y).map(tower).join('')+petals+runner+heading,style)
console.log({total,peak,activeDays:days.filter(d=>d.contributionCount).length})
