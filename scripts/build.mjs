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
`<g transform="translate(46 337) rotate(-3)">${path('M-6 9H533L503 73H-6Z',ink)}${path('M0 0H539L509 63H0Z',blue)}${label(19,44,36,'FRONTEND DEVELOPER')}</g>`+
blossom(1170,375,1.6)+blossom(1110,420,1)+blossom(645,354,1.18)+blossom(689,396,.7)
save('cover',1200,440,username+' • Frontend developer',cover,motion+
'@keyframes beat{to{transform:scaleY(.36)}} .glint{animation:shine 4s infinite}@keyframes shine{0%,55%,63%,100%{opacity:0}59%{opacity:1}}')

projects.forEach(({title,caption,art},i)=>{
 const c=palette[i%4]
 const rays=repeat(31,j=>`<path transform="rotate(${j*11.61} 200 170)" d="M200 170l500 -25v50Z" fill="#fff" opacity=".28"/>`)
 save('panel-'+i,400,365,title,`<rect width="400" height="365" fill="${c}"/>${rays}<rect width="400" height="365" fill="url(#dots)"/>`+
 portrait(art,17,7,370)+(i===0?petals(400,300,14)+blossom(37,211,1):'')+
 path('M0 258L400 230V365H0Z',ink)+headline(title.toUpperCase(),24,300,Math.min(350,title.length*39),48,c,2)+
 label(24,342,26,caption.toUpperCase(),paper)+path('M339 330H374M361 317L374 330L361 343','none',paper,5)+
 path('M0 0H94L78 58H0Z',paper,ink,6)+label(16,42,32,String(i+1).padStart(2,'0')),motion)
})
const badges={HTML:['</>', '#ff865e'],CSS:['#',blue],JavaScript:['JS',gold]}
const rows=Math.ceil(skills.length/3)
save('stack',1200,rows*146,'Tech stack',repeat(rows,r=>{
 const items=skills.slice(r*3,r*3+3), w=1200/items.length
 return `<g transform="translate(0 ${146*r})"><rect width="1200" height="146" fill="${ink}"/>${items.map((s,i)=>{
 const [icon,c]=badges[s]||[s.slice(0,2).toUpperCase(),palette[i]]
 return `<g transform="translate(${i*w} 0)">${path('M45 9H'+(w+35)+'L'+(w-9)+' 137H0Z',c)}
 ${path('M49 15H'+(w+27)+'L'+(w-13)+' 131H9Z','#241740')}
 ${star(47,99,8,c)}${star(167,34,10,c)}
 <g style="animation:bob 1.5s ease-in-out -${i*.5}s alternate infinite">${familiar(108,76,1,c,icon)}</g>
 ${label(182,58,19,['MARKUP','STYLE','LOGIC'][["HTML","CSS","JavaScript"].indexOf(s)]||'SKILL',c)}
 ${label(179,102,Math.min(42,335/s.length),s,paper)}</g>`
 }).join('')}</g>`
}),'@keyframes bob{to{transform:translateY(-6px)}}')

const gamepad=`<g transform="translate(99 85) rotate(-13)">${path('M-61 23L-49 -24Q-43 -46 -17 -34H18Q43 -46 50 -21L61 24Q57 53 29 30L17 17H-18L-35 34Q-59 52 -61 23Z',ink,paper,6)}
${path('M-41 -7H-12M-26 -22V8','none',blue,9)}
<circle cx="23" cy="0" r="7" fill="${pink}"/><circle cx="39" cy="-13" r="7" fill="${gold}"/></g>`
save('play',710,170,'Play Clone Hunt',`<rect width="710" height="170" fill="${ink}"/>`+
 path('M10 29L88 44L66 5L183 28L686 13L658 54L704 49L648 112L685 148L564 135L116 161L85 133L13 152L45 104Z',pink)+
 path('M15 54L640 24L604 124L51 139Z',gold,paper,5)+
 path('M15 54L640 24L604 124L51 139Z','url(#dots)')+
 gamepad+headline('PLAY CLONE HUNT',173,104,391,61,paper,4)+
 `<g style="animation:nudge .65s alternate ease-in-out infinite">${path('M592 53L623 83L590 113M627 53L658 83L625 113','none',ink,15)}${path('M592 53L623 83L590 113M627 53L658 83L625 113','none',blue,8)}</g>`+
 star(155,32,17)+star(554,132,13),'@keyframes nudge{to{transform:translateX(12px)}}')

// Each row changes one part of the shared mascot. Keep puzzle and key in sync.
const day=Math.floor(Date.now()/86400000)
const picks=[day%5,(day*2+Math.floor(day/5))%5,(day*3+Math.floor(day/25))%5]
const clues=['The scarf trails to the right.','One horn is missing.','One eye is winking.']
const letters='ABCDE'
function clone(row,col){
 const c=[blue,pink,purple][row]
 const face=familiar(0,0,1.24,c,'✦',col===picks[row]?['reverse','horn','wink'][row]:'')
 return `<g transform="translate(${210+col*214} ${154+row*162})">
 <g style="animation:float 1.8s ease-in-out -${row*.45}s infinite alternate">${face}</g></g>`
}
const board=`<rect width="1200" height="565" fill="${ink}"/>`+
 repeat(5,i=>label(210+i*214,51,38,letters[i],paper,'middle'))+
 repeat(3,r=>{
 const y=72+r*162,c=[blue,pink,purple][r]
 return `<g transform="translate(0 ${y})">${path('M16 0H1185L1160 148H16Z','#2a2148')}
 ${path('M16 0H1185L1160 148H16Z','url(#dots)')}
 ${path('M16 0H105L79 148H16Z',c)}${label(53,88,40,String(r+1),ink,'middle')}</g>`+
 repeat(5,i=>clone(r,i))
 })
save('hunt',1200,565,'Clone Hunt • Find one odd mascot in each row',board,
 '@keyframes float{to{transform:translateY(-6px)}}')
const code=picks.map(i=>letters[i]).join('')
const answer=repeat(3,r=>`<g transform="translate(${r*400} 0)">${label(30,59,39,(r+1)+'  /  '+code[r],[blue,pink,purple][r])}${label(30,104,24,clues[r],paper)}</g>`)
save('solution',1200,140,'Security code '+code,`<rect width="1200" height="140" fill="#291b46"/>`+answer)
writeFileSync('README.md',`<!-- Generated by scripts/build.mjs. Edit profile.json. -->
<img width="100%" src="./assets/cover.svg" alt="${username} • Frontend developer • Null on the night shift">

${intro}

<img width="100%" src="./assets/stack.svg" alt="My stack • ${skills.join(', ')}">

<p align="center">
  <a href="#clone-hunt"><img width="355" src="./assets/play.svg" alt="Play Clone Hunt"></a>
</p>

## 01　On the air

<p align="center">
${projects.map(({title,repo,caption},i)=>`  <a href="https://github.com/${username}/${repo}"><img width="32%" src="./assets/panel-${i}.svg" alt="${escape(title+' — '+caption)}"></a>`).join('\n')}
</p>

## 02　The contribution tape

<img width="100%" src="./assets/tape.svg" alt="Night Shift cassette playing beside my last 26 weeks of GitHub contributions. Each column is a week, starting on Sunday.">

## Clone Hunt

Three impostors snuck into Null’s crew. **Find the odd one in each row.** Read their column letters from top to bottom to crack the three-letter code.

<img width="100%" src="./assets/hunt.svg" alt="Three rows of five masked mascots labeled A through E. Compare their scarves, horns and eyes.">

<details>
<summary>🔓 Reveal the code</summary>

<img width="100%" src="./assets/solution.svg" alt="${picks.map((n,r)=>letters[n]+' — '+clues[r]).join(' ')}">

**${code}** opens the studio. Your reward is a lifetime supply of imaginary ramen.

</details>

---

[All repositories](https://github.com/${username}?tab=repositories) · [Behind the panels](./GUIDE.md)
`)
