import {writeFileSync} from 'node:fs'
import {profile,ink,paper,gold,pink,blue,repeat,label,path,save,escape,portrait,star,familiar} from './art.mjs'
const {username,skills,projects,intro}=profile
const petal=path('M0 0Q-26 -15 -10 -32L-3 -26L1 -35Q18 -27 0 0','#ffb7ce','#812354',1.6)+path('M0 0Q-9 -11 -5 -23Q-1 -10 0 0',pink)
const blossom=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${repeat(5,i=>`<g transform="rotate(${72*i})">${petal}</g>`)}<circle r="6" fill="${gold}"/></g>`
const petals=(w,h,n)=>repeat(n,i=>`<g transform="translate(${(i*173+16)%w} ${(i*97)%h})"><g style="animation:drift ${4+i%5}s ease-in-out -${i}s infinite alternate"><g transform="rotate(${i*53}) scale(${.4+i%4*.17})">${petal}</g></g></g>`)
const motion='@keyframes drift{from{transform:translate(-18px,-33px) rotate(-40deg)}to{transform:translate(24px,56px) rotate(85deg)}}'
function headline(s,x,y,w,size,c,b){
return `<g transform="translate(${x} ${y}) skewX(-10)" font-family="Arial Black,Arial,sans-serif" font-size="${size}" font-weight="1000" stroke-linejoin="round">${[[ink,b*3,0,b],[ink,b*3,0,0],[c,b,0,0]].map(([color,width,dx,dy])=>`<text x="${dx}" y="${dy}" textLength="${w}" lengthAdjust="spacingAndGlyphs" stroke="${color}" stroke-width="${width}" fill="${color}">${escape(s)}</text>`).join('')}</g>`
}
const purple='#ad83ff'
const palette=[pink,purple,blue,gold]
const wave=repeat(44,i=>{
 const h=6+Math.abs(Math.sin(i*1.36)*Math.cos(i*.24))*36
 return `<g transform="translate(${236+i*8} 71)"><path d="M0 -${h/2}v${h}" stroke="${i%7?blue:pink}" stroke-width="5" style="animation:beat .${5+i%4}s ease-in-out -${i*.17}s infinite alternate"/></g>`
})
const cover=`<defs><linearGradient id="dusk" x2=".2" y2="1"><stop stop-color="#110e28"/><stop offset=".63" stop-color="#3a176f"/><stop offset="1" stop-color="#d445af"/></linearGradient></defs>
<rect width="1200" height="440" fill="url(#dusk)"/><rect width="1200" height="440" fill="url(#dots)"/>`+
repeat(32,i=>star(i*109%1200,i*i*47%433,2+i%7))+
repeat(35,i=>`<rect x="${i*28}" y="${325+i*73%116}" width="26" height="145" fill="#20113e"/>`)+
path('M623 440L845 0H1200V440Z',blue,ink,11)+
path('M651 440L872 0H1200V440Z','#8e44eb',ink,7)+
repeat(34,i=>`<path d="M955 224l620 -24v48Z" transform="rotate(${i*10.59} 955 224)" fill="#21104e" opacity=".46"/>`)+
`<rect x="48" y="43" width="165" height="56" rx="3" fill="${pink}"/><circle cx="74" cy="71" r="10" fill="${ink}"/>`+
label(94,81,28,'ON AIR',ink)+wave+
portrait('Null.webp',684,4,535)+
`<g class="glint">${star(1073,195,22)}${star(971,171,11)}</g>`+
petals(1200,440,16)+
`<g transform="translate(-5 8)">${headline(username,44,265,680,168,blue,11)}</g>`+
headline(username,44,265,680,168,paper,7)+
`<g transform="translate(46 337) rotate(-3)">${path('M-6 9H533L503 73H-6Z',ink)}${path('M0 0H539L509 63H0Z',blue)}${label(30,46,42,profile.title.toUpperCase())}</g>`+
blossom(1170,375,1.6)+blossom(1110,420,1)+blossom(645,354,1.18)+blossom(689,396,.7)
save('cover',1200,440,username+' • '+profile.title,cover,motion+
'@keyframes beat{to{transform:scaleY(.36)}} .glint{animation:shine 4s infinite}@keyframes shine{0%,55%,63%,100%{opacity:0}59%{opacity:1}}')

const circle=(x,y,r,c,s='none',b=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${b}"/>`
const d=(shape,c)=>path(shape,c,ink,5)
const eyes=y=>[-19,19].map(x=>circle(x,y,11,ink)+circle(x+3,y-4,4,paper)).join('')
const cat=d('M-55 4L-54 -62L-24 -43Q0 -51 22 -43L52 -65L55 2Q50 36 0 36Q-54 34 -55 4','#ff8b48')+
 path('M-44 -46L-42 -27L-29 -36ZM43 -47L41 -27L28 -35Z',pink)+
 path('M-14 -43L-9 -29L-4 -45L3 -28L9 -44',ink)+eyes(-15)+
 path('M-13 1Q-7 12 0 3Q8 13 14 0M-37 -4L-65 -9M37 -4L65 -9','none',ink,4)+
 d('M-55 17L0 23L55 17L47 63L-44 63Z','#ffbe6a')+label(1,53,32,'</>',ink,'middle')+
 circle(-35,19,10,paper,ink,4)+circle(35,19,10,paper,ink,4)
const slime=d('M-61 36Q-63 24 -51 17Q-41 -46 0 -44Q46 -45 50 18Q77 53 41 55H-40Q-64 55 -61 36Z',blue)+
 d('M-52 -21Q-12 -71 12 -63Q42 -58 50 -30L17 -34Q15 6 -2 -28L-44 -16Z',purple)+
 circle(29,-62,13,pink,ink,4)+eyes(3)+path('M-13 20Q0 49 15 20Z',ink)+
 `<g transform="translate(50 12) rotate(19)">${d('M-6 -20H6V41Q0 53 -6 41Z',gold)}${d('M-11 -21Q-28 -34 8 -65Q4 -54 14 -41Q20 -27 10 -21Z',pink)}</g>`
const coffee=d('M28 -17H57Q82 16 44 37H24V22H45Q66 0 44 -2H22Z',paper)+
 d('M-51 -32H45L37 47Q-4 63 -42 47Z',gold)+d('M-59 -21L-52 -44H45L54 -21Z',paper)+
 path('M-41 -8H-4V14H-33ZM1 -8H39L32 14H1Z',ink)+
 path('M-31 7L-23 -3M-21 7L-13 -3M11 7L19 -3M21 7L29 -3','none',blue,4)+
 label(-4,43,29,'JS',ink,'middle')+d('M-11 -74H17L1 -54H21L-13 -29L-5 -48H-24Z',gold)
const badges={HTML:[cat,'#ff9a61','Tag, you’re it!'],CSS:[slime,blue,'One more px.'],JavaScript:[coffee,gold,'Runs on coffee.']}
const rows=Math.ceil(skills.length/3)
save('stack',1200,rows*194,'My skills',repeat(rows,r=>{
 const items=skills.slice(r*3,r*3+3),w=1200/items.length
 return `<g transform="translate(0 ${194*r})"><rect width="1200" height="194" fill="${ink}"/>${items.map((s,i)=>{
 const [icon,c,joke]=badges[s]||[familiar(0,0,1,purple,s.slice(0,2)),purple,'New skill!']
 return `<g transform="translate(${i*w} 0)" stroke-linejoin="round">
 ${path('M28 7H'+(w+11)+'L'+(w-28)+' 187H-11Z',c)}
 ${path('M32 12H'+(w+5)+'L'+(w-32)+' 182H-5Z','#21173a')}
 ${path('M31 10H193L93 185H-6Z',c+'33')}
 ${star(45,133,9,c)}${star(157,38,10,paper)}
 <g transform="translate(93 99)"><g style="animation:bounce ${1+i*.15}s ease-in-out -${i*.48}s alternate infinite">${icon}</g></g>
 ${headline(s,174,96,Math.min(s.length*34,w-225),46,c,1.6)}
 ${label(171,136,22,joke,paper)}</g>`
 }).join('')}</g>`
}),'@keyframes bounce{from{transform:rotate(-5deg) translateY(-4px)}to{transform:rotate(5deg) translateY(7px)}}')
projects.forEach(({title,lines,art,caption},i)=>{
 const c=palette[i%4]
 const rays=repeat(31,j=>`<path transform="rotate(${j*11.61} 200 170)" d="M200 170l500 -25v50Z" fill="#fff" opacity=".28"/>`)
 const effect=[
  petals(400,290,15)+blossom(43,251,1.25)+blossom(386,213,.85),
  '<g class="spark">'+star(253,163,26)+star(298,184,16)+path('M354 31L308 112H342L322 156L389 78H356Z',gold,ink,5)+'</g>',
  '<g transform="translate(-110 189) scale(.48)">'+wave+'</g>'
 ][i]||''
 const scene=i===2?repeat(16,j=>path('M0 '+(j*19)+'h400','none','#402066',9)):rays
 const copy=lines||[caption,'']
 save('panel-'+i,400,488,title,`<rect width="400" height="488" fill="${c}"/>${scene}<rect width="400" height="488" fill="url(#dots)"/>`+
 portrait(art,i===1?-12:27,3,i===1?404:366)+effect+
 path('M0 287L400 249V488H0Z',ink)+path('M0 287L400 249','none',paper,6)+
 headline(title.toUpperCase(),20,327,Math.min(356,title.length*44),52,c,2)+
 label(22,371,29,copy[0],paper)+label(22,405,29,copy[1],paper)+
 path('M0 436L400 419V488H0Z',c)+label(21,469,25,'VIEW REPO')+
 path('M327 454H371M356 440L371 454L356 468','none',ink,6)+
 d('M0 0H105L86 61H0Z',paper)+label(15,43,33,'#'+String(i+1).padStart(2,'0')),
 motion+'@keyframes beat{to{transform:scaleY(.2)}}.spark{animation:pulse 1.6s infinite alternate}@keyframes pulse{to{opacity:.24}}')
})

writeFileSync('README.md',`<!-- Generated by scripts/build.mjs. Edit profile.json. -->
<img width="100%" src="./assets/cover.svg" alt="${username} • ${escape(profile.title)} • Null on the night shift">

${intro}

<img width="100%" src="./assets/stack.svg" alt="My stack • ${skills.join(', ')}">

<img width="100%" src="./assets/skyline.svg" alt="Midnight Run — Null runs across eight weeks of rooftops. Each roof shows one day of activity. The calendar below covers the full year, including anonymized private contributions.">

## Projects

<p align="center">
${projects.map(({title,repo,caption},i)=>`  <a href="https://github.com/${username}/${repo}"><img width="32%" src="./assets/panel-${i}.svg" alt="${escape(title+' — '+caption)}"></a>`).join('\n')}
</p>
`)
