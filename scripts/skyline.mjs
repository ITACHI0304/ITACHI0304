import {days} from './calendar.mjs'
import {profile,ink,blue,pink,paper,star,save,repeat,path,label} from './art.mjs'
const total=days.reduce((a,d)=>a+d.contributionCount,0)
const peak=Math.max(1,...days.map(d=>d.contributionCount))
const cells=days.slice(-56).map(({date,contributionCount:n},i)=>{
 const col=i%14,row=Math.floor(i/14)
 return {date,n,col,row,x:220+65*col-49*row,y:285+5*col+24*row,h:n?Math.round(23+119*Math.log1p(n)/Math.log1p(peak)):0}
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
const backdrop=sky+pagoda(1117,100,1.17)+pagoda(503,175,.65)+
 repeat(86,i=>{
 const y=183+i*1.32+(i*53%49)
 return path(`M${i*14} ${y}h16v160h-16Z`,'#171338')+path(`M${i*14+4} ${y+8}v37`,'none',i%3?'#4e3677':pink,2)
 })+path('M0 310L1200 380V480H0Z','#100e27')+
 repeat(110,i=>path('M'+(i*151%1200)+' '+(333+i*31%137)+'h'+(13+i%37),'none',['#493475','#2d2452','#392a60'][i%3],2))+
 path('M0 139Q74 123 161 176L228 171L304 203L215 183L156 194L90 146L0 142Z',ink)+
 repeat(84,i=>circle(i*3,150+i*.7+Math.cos(i*2)*21,4+i%10,['#832267','#c24885',pink,'#ffa6d9'][i%4]))
const color=n=>n===0?'#423668':n>=peak?blue:n>=peak*.5?pink:violet
function tower({x,y,n,h,date,row,col}){
 const c=color(n)
 const roof=n?c:['#41396d','#4d427c','#393664'][(col+row)%3]
 const left=n?'#552b86':'#201840'
 const right=n?'#272156':'#151333'
 const wall=h+21
 return `<g transform="translate(${x} ${y-h})"><title>${date} · ${n}</title>`+
 path(`M-55 9l63 5v${wall}l-63 -5Z`,left,ink,2)+
 path(`M8 14l47 -23v${wall}l-47 23Z`,right,ink,2)+
 (n?repeat(Math.floor(wall/10),i=>
 path('M-49 '+(16+i*10)+'l51 4m12 -2l35 -17','none',i%4===3?'#c49fff':c,4))+
 repeat(5,i=>path('M'+(-42+i*10)+' 14v'+(wall-6),'none',left,3))+
 path('M8 14v'+wall,'none',c,2):path('M-51 17l54 4m10 -2l38 -19','none','#665199',2))+
 path('M-55 9L-8 -14L55 -9L8 14Z',roof,n?paper:'#8576b9',1.6)+
 (n?`<g transform="skewX(-25)">${label(0,7,20,String(n),ink,'middle')}</g>`:
 path('M-41 8L-6 -9L41 -6','none','#685f98',1.4))+'</g>'
}
// Jump to the highest roof in each column of the roof grid.
const route=Array.from({length:14},(_,i)=>cells.filter(c=>c.col===i).sort((a,b)=>b.h-a.h||Math.abs(a.row-2)-Math.abs(b.row-2))[0])
const frame=(t,x,y)=>`${t.toFixed(3)}%{transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px)}`
const jumps=route.map(({x,y,h},i)=>{
 const prev=route[i-1],top=y-h-2
 let css=frame(100*i/13,x,top)
 if(prev){
  const last=prev.y-prev.h-2
  for(let j=7;j>0;j--){
   const t=j/8
   const lift=4*t*(1-t)*(12+Math.abs(top-last)*.54)
   css=frame(100*(i-1+t)/13,prev.x+(x-prev.x)*t,last+(top-last)*t-lift)+css
  }
 }
 return css
}).join('')
const rest=route.findLast(c=>c.n)||route[7]
const runner=`<g class="runner"><g transform="scale(2.7)" stroke-linejoin="round">`+
 '<g class="scarf">'+path('M-11 -13H-17V-11H-24V-14H-32V-12H-36V-10H-29V-8H-19V-7H-11Z','#fa2856')+'</g>'+
 `<g class="stride">${path('M-7 -6L-11 -2H-16M-4 -6L1 -6L4 -1','none',ink,4)}${path('M-16 -1h5M3 -1h4','none',blue,2)}</g>`+
 path('M-11 -15H-1V-7H-5V-4H-12Z','#742de2',ink,2)+
 path('M-12 -20H-15V-23H-10V-26H-4V-28H1V-26H6V-23H9V-16H6V-12H-6V-14H-12Z',ink,paper,1)+
 path('M-12 -19L-8 -24H4V-22H-5V-19Z','#aa59ff')+
 path('M-4 -21H9V-17H5V-16H0V-18H-4Z',blue)+path('M3 -20H7V-18H3Z',ink)+
 circle(-8,-17,4,'#8039de')+circle(-8,-17,2,'#c06dff')+
 path('M-11 -13L4 -11L2 -8L-11 -10Z','#ff3153')+'</g></g>'
const petals=repeat(27,i=>`<g transform="translate(${i*137%1200} ${90+i*73%211})"><g style="animation:drift ${4+i%4}s ease-in-out -${i}s infinite alternate">${path('M0 0Q-11 -5 -5 -13L-2 -10L0 -14Q8 -9 0 0','#ffabda')}</g></g>`)
const style=`.runner{transform:translate(${rest.x}px,${rest.y-rest.h-2}px);animation:run 10s linear -3s infinite,fade 10s linear -3s infinite}
.scarf{transform-origin:-11px -12px;animation:wave .22s ease-in-out infinite alternate}
@keyframes wave{to{transform:rotate(12deg)}}
.stride{transform-origin:-5px -6px;animation:step .16s steps(1) infinite}
@keyframes step{50%{transform:scaleX(-1)}}
@keyframes fade{0%,100%{opacity:0}3%,97%{opacity:1}}
@keyframes run{${jumps}}
@keyframes drift{from{transform:translate(-38px,-26px) rotate(-40deg)}to{transform:translate(46px,38px) rotate(130deg)}}`
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const active=days.filter(d=>d.contributionCount>0).length
const grid=days.map(({date,contributionCount:n},i)=>
 `<g><title>${date} · ${n}</title>${rect(394+Math.floor(i/7)*14.5,501+i%7*14,12,11,color(n),2)}</g>`).join('')
const heading=`<g transform="translate(34 65) skewX(-11)">${label(3,4,51,'MIDNIGHT RUN',ink)}${label(0,0,51,'MIDNIGHT RUN',paper)}</g>`+
 label(39,101,21,'8 WEEKS   /   1 ROOF PER DAY',blue)+
 rect(0,471,1200,155,'#100e27')+rect(26,470,1148,2,'#5a417b')+
 label(32,531,41,String(total),blue)+label(35+String(total).length*26,529,24,'CONTRIBUTIONS',paper)+
 label(34,567,21,active+' active days  •  best day '+(total?peak:0),violet)+
 label(34,601,19,days[0].date+'   —   '+days.at(-1).date,paper)+grid
save('skyline',1200,625,profile.username+' • '+total+' contributions in the last year',backdrop+
 cells.slice().sort((a,b)=>a.y-b.y).map(tower).join('')+petals+runner+heading,style)
console.log({total,peak,activeDays:active,from:days[0].date,to:days.at(-1).date})
