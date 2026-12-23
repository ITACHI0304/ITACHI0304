import {chartAlt,chartFile} from './chart-file.mjs'
import {createHash} from 'node:crypto'
import {existsSync,readdirSync,readFileSync,unlinkSync,writeFileSync} from 'node:fs'
import {todayInTimezone} from './calendar.mjs'
import {seasonArt,seasonFor} from './season.mjs'
import {profile,rootPath,ink,paper,gold,pink,blue,repeat,label,path,save,escape,portrait,star,familiar} from './art.mjs'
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
 return `<g transform="translate(${264+i*8} 71)"><path d="M0 -${h/2}v${h}" stroke="${i%7?purple:'#fda1ff'}" stroke-width="5" style="animation:beat .${5+i%4}s ease-in-out -${i*.17}s infinite alternate"/></g>`
})
function titleSticker(title){
 const text=escape(title.toUpperCase())
 const layers=[[0,12,ink,21],[-2,9,'#004dce',13],[-3,5,blue,11],[0,0,ink,10],[0,0,gold,2]]
 return `<g transform="translate(43 388) rotate(-4) skewX(-12)" font-family="Arial Black,Arial,sans-serif" font-size="69" font-weight="1000" stroke-linejoin="round">
 ${path('M-26 -13L30 -22L-12 -63L145 -40L174 -73L209 -47L510 -67L492 -48L570 -45L515 -13L549 17L433 8L401 32L364 12L41 25L57 9Z',blue,ink,8)}
 ${layers.map(([x,y,c,b])=>`<text x="${x}" y="${y}" textLength="504" lengthAdjust="spacingAndGlyphs" stroke="${c}" stroke-width="${b}" fill="${c}">${text}</text>`).join('')}
 ${star(185,-51,13)}${star(486,-45,9)}</g>`
}
const badge='M5 4L43 8L32 -7L81 4L201 0L186 28L208 26L177 58L185 68L137 63L15 70L24 47L-9 53L12 23Z'
const onAir=`<g transform="translate(36 36) rotate(-4 97 33)" stroke-linejoin="round">
 <g transform="translate(3 7)">${path(badge,'#430d88',ink,9)}</g>
 ${path(badge,'#a95afa','#ebc4ff',5)}${path(badge,'url(#dots)')}
 ${headline('ON AIR',52,49,119,44,paper,2.4)}
 <circle cx="34" cy="34" r="12" fill="#311061"/><circle class="live" cx="34" cy="34" r="8" fill="#ff92f1"/>
 ${star(184,4,10)}${star(10,59,7,blue)}</g>`
// The cover follows the local date. Set PROFILE_DATE=YYYY-MM-DD to preview another day.
const skyline=Array.from({length:35},(_,i)=>[i*28,325+i*73%116])
const season=seasonArt(seasonFor(process.env.PROFILE_DATE||todayInTimezone()),skyline)
const [dusk,mid,glow]=season.sky||['#110e28','#123f9d','#2471cd']
const corner=season.corner||blossom
const cover=`<defs><linearGradient id="dusk" x2=".2" y2="1"><stop stop-color="${dusk}"/><stop offset=".63" stop-color="${mid}"/><stop offset="1" stop-color="${glow}"/></linearGradient></defs>
<rect width="1200" height="440" fill="url(#dusk)"/><rect width="1200" height="440" fill="url(#dots)"/>`+
repeat(32,i=>star(i*109%1200,i*i*47%433,2+i%7))+
skyline.map(([x,y])=>`<rect x="${x}" y="${y}" width="26" height="145" fill="#20113e"/>`).join('')+(season.back||'')+
path('M623 440L845 0H1200V440Z',blue,ink,11)+
path('M651 440L872 0H1200V440Z','#8e44eb',ink,7)+
'<clipPath id="rays"><path d="M651 440L872 0H1200V440Z"/></clipPath><g clip-path="url(#rays)">'+
repeat(34,i=>`<path d="M955 224l620 -24v48Z" transform="rotate(${i*10.59} 955 224)" fill="#21104e" opacity=".46"/>`)+'</g>'+
'<rect x="651" width="549" height="440" fill="url(#dots)"/>'+(season.panel||'')+
(season.banner?'':wave)+
portrait('Null.webp',684,4,535)+
`<g class="glint">${star(1073,195,22)}${star(971,171,11)}</g>`+
(season.air||petals(1200,440,16))+onAir+(season.banner?headline(season.banner,262,92,350,58,gold,4):'')+
`<g transform="translate(-5 8)">${headline(username,44,265,680,168,blue,11)}</g>`+
headline(username,44,265,680,168,paper,7)+
titleSticker(profile.title)+
corner(1170,375,1.6)+corner(1110,420,1)+corner(645,354,1.18)+corner(689,396,.7)
save('neon-cover',1200,440,username+' • '+profile.title,cover,motion+(season.style||'')+
'.live{animation:live 1.5s ease-in-out infinite alternate}@keyframes live{to{fill:#fff;opacity:.68}}@keyframes beat{to{transform:scaleY(.36)}} .glint{animation:shine 4s infinite}@keyframes shine{0%,55%,63%,100%{opacity:0}59%{opacity:1}}')

const circle=(x,y,r,c,s='none',b=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${b}"/>`
const d=(shape,c)=>path(shape,c,ink,5)
const shield=(base,light,mark)=>path('M-52 -57H52L42 49L0 61L-42 49Z',base,paper,6)+
 path('M0 -46H41L33 41L0 50Z',light)+path(mark,paper)
const html=shield('#e34f26','#ff6935','M-32 -34H33L31 -20H-17L-16 -6H30L26 32L0 40L-26 32L-28 12H-14L-13 22L0 26L13 22L15 8H-29Z')
const css=shield('#1467b3','#27a6e5','M-32 -34H33L27 32L0 40L-27 32L-29 13H-15L-14 22L0 26L14 22L15 7H-15L-16 -6H17L18 -20H-31Z')
const js=`<rect x="-53" y="-53" width="106" height="106" fill="#f7df1e" stroke="${paper}" stroke-width="6"/>`+
 label(43,40,60,'JS',ink,'end')
const ts=`<rect x="-53" y="-53" width="106" height="106" fill="#3178c6" stroke="${paper}" stroke-width="6"/>`+
 label(43,40,60,'TS',paper,'end')
const react=circle(0,0,56,'#1c2a4a',paper,6)+
 repeat(3,i=>`<ellipse rx="45" ry="17" transform="rotate(${i*60})" fill="none" stroke="#61dafb" stroke-width="6"/>`)+circle(0,0,9,'#61dafb')
const badges={HTML:[html,'#ff8b5e','Tag, you’re it!'],CSS:[css,blue,'One more px.'],JavaScript:[js,gold,'Runs on coffee.'],
 TypeScript:[ts,'#6ea8ff','Any? Never.'],React:[react,purple,'Totally hooked.']}
const rows=Math.ceil(skills.length/3)
save('stack',1200,rows*176,'My skills',repeat(rows,r=>{
 const items=skills.slice(r*3,r*3+3),w=1200/items.length
 return `<g transform="translate(0 ${176*r})"><rect width="1200" height="176" fill="${ink}"/>${items.map((s,i)=>{
 const [icon,c,joke]=badges[s]||[familiar(0,0,1,purple,s.slice(0,2)),purple,'New skill!']
 return `<g transform="translate(${i*w} 0)" stroke-linejoin="round">
 ${path('M28 7H'+(w+9)+'L'+(w-20)+' 169H-6Z',c)}
 ${path('M32 12H'+(w+3)+'L'+(w-25)+' 164H0Z','#21173a')}
 ${path('M32 12H180L108 164H0Z',c+'33')}
 ${path('M16 101L38 84L15 64L57 65L46 23L90 45L148 17L135 71L169 85L138 98L153 148L97 129L52 157L57 114Z',c)}
 <g transform="translate(90 87)"><g style="animation:tilt ${2+i*.2}s ease-in-out -${i*.6}s infinite alternate">${icon}</g></g>
 ${star(44,133,9,paper)}${star(150,34,12,c)}
 ${headline(s,167,88,Math.min(s.length*36,w-203),47,c,1.4)}
 ${label(164,128,23,joke,paper)}</g>`
 }).join('')}</g>`
}),'@keyframes tilt{from{transform:rotate(-7deg)}to{transform:rotate(4deg) translateY(-3px)}}')
const pointer=d('M0 0L5 73L24 55L41 85L57 76L40 47L68 43Z',paper)
const hanami=blossom(960,85,1.65)+blossom(1032,162,1.2)+blossom(1089,62,.72)+petals(232,245,6)+'<g transform="translate(930 0)">'+petals(174,245,7)+'</g>'+
 '<g transform="translate(957 89)"><g class="cursor">'+pointer+'</g></g>'
const funk=`<g transform="translate(921 71) rotate(-8 84 50)">
<rect width="173" height="100" rx="50" fill="${ink}" stroke="${paper}" stroke-width="7"/>
<g class="toggle">${circle(49,50,38,gold)}${circle(36,43,5,ink)}${circle(62,43,5,ink)}${path('M33 57Q49 78 65 57','none',ink,5)}</g></g>`+
 path('M934 42L912 21M914 67L885 59M1074 189L1097 210M1101 166L1125 174','none',paper,8)
const radio=repeat(15,i=>{
 const h=24+Math.abs(Math.sin(1.4*i)*Math.cos(i*.39))*107
 return `<g transform="translate(${906+14*i} 126)"><path d="M0 -${h/2}v${h}" stroke="${ink}" stroke-width="9" stroke-linecap="round" style="animation:beat .${3+i%4}s ease-in-out -${i*.16}s infinite alternate"/></g>`
})+circle(942,43,10,'#ff2255')+label(965,52,27,'ON AIR')
const effects={hanami,funk,radio}
const fx=motion+`
@keyframes beat{to{transform:scaleY(.24)}}
.cursor{animation:trace 4s ease-in-out infinite}
@keyframes trace{0%,100%{transform:translate(-13px,-15px)}45%,60%{transform:translate(70px,52px)}}
.toggle{animation:slide 3.2s ease-in-out infinite}
@keyframes slide{0%,38%,100%{transform:translateX(0)}48%,90%{transform:translateX(75px)}}
.open{animation:pop 2s ease-in-out infinite}
@keyframes pop{50%{transform:translate(6px,-6px)}}`
projects.forEach(({title,lines,art,caption,scene},i)=>{
 const c=palette[i%4]
 const rays=repeat(27,j=>`<path transform="rotate(${j*13.33} 153 127)" d="M153 127l411 -29v58Z" fill="#fff" opacity=".32"/>`)
 const copy=lines||[caption,'']
 save('panel-'+i,1200,250,title+' • '+copy.join(' '),
 `<rect width="1200" height="250" fill="${c}"/>${rays}<rect width="1200" height="250" fill="url(#dots)"/>`+
 portrait(art,6,-12,310)+
 path('M325 0H906L837 250H256Z',ink,paper,7)+
 label(351,52,26,'ISSUE '+String(i+1).padStart(2,'0'),c)+
 headline(title.toUpperCase(),331,127,Math.min(490,title.length*55),66,c,2)+
 label(321,177,34,copy[0]??'',paper)+label(310,218,34,copy[1]??'',paper)+
 (effects[scene]||star(1005,120,54))+
 path('M1110 250L1158 0H1200V250Z',ink)+
 `<g class="open">${path('M1143 149L1180 112M1145 112H1180V147','none',paper,7)}</g>`,fx)
})

// Remove stale project panels if projects were removed from profile.json.
for(const entry of readdirSync(rootPath('assets'))){
 const match=entry.match(/^panel-(\d+)\.svg$/)
 if(match && Number(match[1])>=projects.length) unlinkSync(rootPath('assets',entry))
}

// Keep GitHub's cached image URLs stable until the artwork changes.
function asset(name){
 const file=rootPath('assets',name+'.svg')
 if(!existsSync(file)) throw Error(`Missing ${file}. Run "node scripts/orbit.mjs" first if tower-raid.svg has not been generated yet.`)
 const version=createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,12)
 if(name==='tower-raid') name=chartFile(file,version)
 const user=encodeURIComponent(username)
 return `https://raw.githubusercontent.com/${user}/${user}/main/assets/${name}.svg?v=${version}`
}
writeFileSync(rootPath('README.md'),`<!-- Generated by scripts/build.mjs. Edit profile.json. -->
<img width="100%" src="${asset('neon-cover')}" alt="${escape(username)} • ${escape(profile.title)} • Null on the night shift${season.note||''}">

${intro}

<img width="100%" src="${asset('stack')}" alt="My stack • ${escape(skills.join(', '))}">

<img width="100%" src="${asset('tower-raid')}" alt="${escape(chartAlt(readFileSync(rootPath('assets','tower-raid.svg'),'utf8')))}">

## Projects

<p align="center">
${projects.map(({title,repo,caption,lines},i)=>`  <a href="https://github.com/${encodeURIComponent(username)}/${encodeURIComponent(repo)}"><img width="100%" src="${asset('panel-'+i)}" alt="${escape(title+' — '+(lines?.join(' ')||caption))}"></a>`).join('\n')}
</p>
`)
