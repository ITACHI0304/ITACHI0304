import {ink,blue,pink,gold,paper,repeat,path} from './art.mjs'

// Pick the cover for a local date (YYYY-MM-DD). New Year takes over from winter for three days.
export function seasonFor(date){
 const [year,month,day]=date.split('-').map(Number)
 if(!year || !(month>=1 && month<=12) || !(day>=1 && day<=31)) throw RangeError('Invalid date: '+date)
 if(month===12 && day===31) return {name:'newyear',year:year+1}
 if(month===1 && day<=2) return {name:'newyear',year}
 if(month===12 || month<=2) return {name:'winter',year}
 if(month<=5) return {name:'spring',year}
 if(month<=9) return {name:'monsoon',year}
 return {name:'autumn',year}
}

const W=1200,H=440
const line=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`
// Pieces rest where they are drawn, so the scene still looks right with motion turned off.
const falling=(n,art,{seconds,drift,scale})=>repeat(n,i=>{
 const x=(i*173+37)%W, y=(i*97+23)%H, time=seconds+i%5*seconds*.16
 return `<g transform="translate(${x} ${y})"><g style="--from:${-y-40}px;--to:${H+40-y}px;--drift:${drift+i%3*12}px;animation:fall ${time.toFixed(2)}s linear -${(i*1.37%time).toFixed(2)}s infinite"><g transform="scale(${(scale+i%4*scale*.3).toFixed(2)})">${art(i)}</g></g></g>`
})
const fall='@keyframes fall{from{transform:translate(0,var(--from))}to{transform:translate(var(--drift),var(--to))}}'

const crystal=(c=paper)=>repeat(6,i=>`<g transform="rotate(${i*60})">${line('M0 0V-30M0 -19L-8 -27M0 -19L8 -27M0 -10L-6 -16M0 -10L6 -16',c,4)}</g>`)
const flake=i=>i%4?`<circle r="${3+i%3}" fill="#fff" opacity=".9"/>`:crystal('#e6f6ff')
const leaf=c=>path('M0 -26L7 -12L22 -17L15 -1L26 8L8 10L3 24L-3 24L-8 10L-26 8L-15 -1L-22 -17L-7 -12Z',c,'#4a1420',2)+line('M0 -16V30','#4a1420',2)
const leafColors=['#ff7a2f','#ffb02e','#e2412e','#ffcf4a']
const drop=path('M0 -26Q17 0 13 12A14 14 0 1 1 -13 12Q-17 0 0 -26Z','#8fe4ff',ink,3)+path('M-6 8Q-6 17 2 19','none',paper,4)
// Two minutes to midnight, with both hands clear of each other.
const alarmClock=`<g style="animation:ring .5s ease-in-out infinite alternate" stroke-linejoin="round">
 ${line('M-20 30L-31 43M20 30L31 43',ink,15)}${line('M-20 30L-31 43M20 30L31 43',gold,7)}
 ${[-1,1].map(k=>`<g transform="translate(${k*23} -34) rotate(${k*36})">${path('M-16 6A16 16 0 0 1 16 6Z',pink,ink,5)}</g>`).join('')}
 ${line('M0 -36V-47',ink,11)}<circle cy="-49" r="6" fill="${gold}" stroke="${ink}" stroke-width="4"/>
 <circle r="38" fill="${gold}" stroke="${ink}" stroke-width="6"/><circle r="28" fill="${paper}" stroke="${ink}" stroke-width="4"/>
 ${repeat(4,i=>`<path transform="rotate(${i*90})" d="M0 -24V-19" stroke="${ink}" stroke-width="4"/>`)}
 ${line('M0 0L-1 -13',ink,7)}${line('M0 0L-6 -20','#ff245e',4.5)}<circle r="4.5" fill="${ink}"/></g>`
const sparkle=c=>`<circle r="35" fill="#2b1168" stroke="${ink}" stroke-width="4"/>${repeat(12,i=>`<g transform="rotate(${i*30})">${line(`M0 -9V-${i%2?18:22}`,i%2?paper:c,4.5)}<circle cy="-${i%2?24:28}" r="3" fill="${i%2?c:gold}"/></g>`)}<circle r="4" fill="${paper}"/>`
// A solid ribbon keeps the greeting readable over the fireworks, even at phone size.
const greeting=year=>`<g transform="translate(252 14) rotate(-1.5 250 50)" stroke-linejoin="round">
 <g transform="translate(5 9)">${path('M0 12L520 0L500 50L528 98L8 104L26 58Z',ink,ink,8)}</g>
 ${path('M0 12L520 0L500 50L528 98L8 104L26 58Z','#e3125a',ink,8)}${path('M15 20L506 9L489 50L511 90L23 96L39 58Z','none','#ff8fb8',3)}
 <g font-family="Arial Black,Arial,sans-serif" font-size="66" font-weight="1000">${[['HAPPY',50,226,paper],[year+'!',298,186,gold]].map(([t,x,w,c])=>[[ink,13],[c,1.5]].map(([color,b])=>`<text x="${x}" y="77" textLength="${w}" lengthAdjust="spacingAndGlyphs" fill="${color}" stroke="${color}" stroke-width="${b}">${t}</text>`).join('')).join('')}</g></g>`
const firework=(x,y,r,c,delay)=>`<g transform="translate(${x} ${y})"><g style="animation:burst 3s ease-out -${delay}s infinite">
 ${repeat(16,i=>`<g transform="rotate(${i*22.5})">${line(`M0 -${r*.32}V-${i%2?r*.72:r}`,i%2?paper:c,i%2?4:6)}<circle cy="-${i%2?r*.8:r*1.1}" r="${i%2?4:6}" fill="${i%2?c:gold}"/></g>`)}</g></g>`

// skyline: [x, y] of each rooftop. corner(x, y, size) draws the ornaments beside the portrait.
export function seasonArt({name,year},skyline){
 const place=art=>(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${art}</g>`
 if(name==='winter') return {
  sky:['#0c1233','#1b4b9b','#74b9ea'],note:' in the snow',style:fall,
  back:skyline.map(([x,y],i)=>path(`M${x-2} ${y+7}V${y}Q${x+13} ${y-9-i%3*2} ${x+28} ${y}V${y+7}Q${x+21} ${y+3} ${x+14} ${y+8}T${x-2} ${y+7}Z`,'#f4fbff')).join('')+
   path('M0 440V421Q70 399 168 417T372 411T560 419T640 440Z','#e3f4ff'),
  air:falling(52,flake,{seconds:7,drift:26,scale:.62}),
  corner:place(`<circle r="35" fill="#1b4b9b" stroke="${ink}" stroke-width="4"/>${crystal()}`)
 }
 if(name==='newyear') return {
  sky:['#0a0720','#2b1168','#7a2fc4'],note:' • Happy New Year '+year,banner:greeting(year),
  style:fall+'@keyframes ring{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}@keyframes burst{0%{transform:scale(.05);opacity:0}12%{opacity:1}48%{transform:scale(1);opacity:1}78%,100%{transform:scale(1.12);opacity:0}}',
  back:firework(120,150,92,pink,0)+firework(500,150,104,gold,1.1)+firework(330,140,96,blue,2.1),
  panel:firework(836,92,88,gold,.6)+firework(1112,116,96,blue,1.7)+firework(1160,262,70,gold,2.4),
  air:falling(44,i=>`<path transform="rotate(${i*41})" d="M-5 -9H5V9H-5Z" fill="${[gold,pink,blue,paper][i%4]}"/>`,{seconds:5,drift:34,scale:.75}),
  ornaments:place(alarmClock)(672,358,1.42)+place(sparkle(pink))(1148,372,1.25)+place(sparkle(blue))(1076,410,.72)
 }
 if(name==='monsoon') return {
  sky:['#0c1322','#234562','#4f8ba3'],note:' in the rain',
  style:fall+'@keyframes ripple{from{transform:scale(.2);opacity:1}to{transform:scale(1.25);opacity:0}}',
  back:repeat(9,i=>`<g transform="translate(${36+i*71} ${424+i%3*6})"><ellipse rx="27" ry="6" fill="none" stroke="#bdf0ff" stroke-width="3" style="animation:ripple 1.5s ease-out -${(i*.37).toFixed(2)}s infinite"/></g>`),
  air:falling(74,i=>line('M0 0L-9 34',i%3?'#a9e6ff':'#e9fbff',i%3?3:4),{seconds:.85,drift:-128,scale:.7}),
  corner:place(drop)
 }
 if(name==='autumn') return {
  sky:['#1b0c26','#7b2a50','#e87a3e'],note:' in the falling leaves',style:fall,
  back:'',air:falling(22,i=>`<g transform="rotate(${i*47})">${leaf(leafColors[i%4])}</g>`,{seconds:6,drift:70,scale:.55}),
  corner:(x,y,k)=>`<g transform="translate(${x} ${y}) rotate(${x%60-25}) scale(${k*1.25})">${leaf(leafColors[Math.round(x)%4])}</g>`
 }
 return {}
}
