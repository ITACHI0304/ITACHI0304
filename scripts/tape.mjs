import {readFileSync} from 'node:fs'
import {profile,ink,paper,gold,pink,blue,repeat,label,path,save} from './art.mjs'

// Pass a downloaded public calendar for offline builds. Actions uses GraphQL.
async function calendar(){
 if(process.argv[2]){
  const html=readFileSync(process.argv[2],'utf8')
  return [...html.matchAll(/data-date="([\d-]+)"[^>]*data-level="(\d)"/g)].map(([,date,n])=>({date,level:+n})).sort((a,b)=>a.date.localeCompare(b.date))
 }
 const response=await fetch('https://api.github.com/graphql',{method:'POST',headers:{authorization:'Bearer '+process.env.GITHUB_TOKEN,'Content-Type':'application/json'},body:JSON.stringify({
 query:'query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionLevel}}}}}}',variables:{login:profile.username}
 })})
 const result=await response.json()
 if(!response.ok||result.errors)throw Error(JSON.stringify(result.errors||response.status))
 return result.data.user.contributionsCollection.contributionCalendar.weeks.flatMap(w=>w.contributionDays.map(d=>({date:d.date,level:['NONE','FIRST_QUARTILE','SECOND_QUARTILE','THIRD_QUARTILE','FOURTH_QUARTILE'].indexOf(d.contributionLevel)})))
}
const days=await calendar()
import {star} from './art.mjs'
const daysShown=176+new Date(days.at(-1).date).getUTCDay()
const recent=days.slice(-daysShown)
if(recent.length!==daysShown || recent.some(d=>d.level<0 || d.level>4)) throw Error('Incomplete calendar')
const purple='#b28eff'
const colors=['#39315b','#7961cc','#ac89ff',pink,blue]
const rect=(x,y,w,h,c,r=0,s='none',b=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${b}"/>`
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
function reel(x){
 return `<g transform="translate(${x} 142)">${circle(0,0,42,ink)}${circle(0,0,34,paper)}${circle(0,0,24,ink)}
 <g class="spin">${repeat(6,i=>`<g transform="rotate(${60*i})">${rect(-5,15,10,13,paper,2)}</g>`)}</g></g>`
}
const tape=`<g transform="translate(39 65) rotate(-8 208 133)">`+
 rect(0,14,423,269,ink,18,paper,6)+rect(0,0,423,269,pink,18,ink,8)+
 rect(20,20,383,190,paper,12,ink,5)+
 path('M23 94H400V200H23Z',purple)+path('M23 105H400V125H23ZM23 137H400V157H23ZM23 169H400V189H23Z',blue)+
 rect(52,86,320,111,ink,55)+rect(75,96,272,92,'#4e347e',46)+
 rect(171,116,82,50,ink,6)+repeat(9,i=>rect(178+i*8,120,3,i%2?8:16,paper))+
 reel(112)+reel(311)+
 rect(34,31,53,48,ink,5)+label(60,67,35,'A',paper,'middle')+
 `<g transform="translate(104 69) skewX(-12)">${label(0,0,38,'NIGHT SHIFT')}</g>`+
 path('M70 269L85 218H338L354 269Z','#ad4a9e',ink,6)+
 [109,154,269,314].map(x=>circle(x,246,10,ink)).join('')+
 [[13,14],[410,14],[13,255],[410,255]].map(([x,y])=>circle(x,y,6,ink)).join('')+'</g>'
const matrix=recent.map(({date,level},i)=>{
 const x=530+Math.floor(i/7)*24,y=100+i%7*24
 return `<g><title>${date} · level ${level} of 4</title>${rect(x,y,20,20,colors[level],4)}${level===4?star(x+10,y+10,6,ink):''}</g>`
}).join('')
const meters=repeat(56,i=>{
 const h=6+Math.abs(Math.sin(i*4.2)*Math.cos(i/6))*36
 return `<g transform="translate(${533+i*11} 362)"><g style="animation:pulse ${.35+i%7*.08}s ease-in-out -${i*.17}s infinite alternate">${rect(0,-h,6,h,i%12<8?blue:pink,2)}</g></g>`
})
const display=rect(0,0,1200,406,ink)+path('M0 0H525L435 406H0Z','#7344bb')+
 repeat(27,i=>`<path d="M240 200l330 -22v44Z" transform="rotate(${i*13.33} 240 200)" fill="#211343" opacity=".4"/>`)+
 path('M0 0H525L435 406H0Z','url(#dots)')+tape+star(54,105,25)+star(427,344,23)+star(462,305,11,blue)+
 path('M529 37L529 70L556 54Z',blue)+label(571,66,33,'CONTRIBUTIONS',paper)+label(1150,65,24,'26 WEEKS',pink,'end')+
 matrix+`<g class="scan effect">${rect(528,95,24,174,'none',6,blue,2)}</g>`+
 label(530,299,18,recent[0].date+'   /   '+recent.at(-1).date,purple)+label(903,299,17,'LESS',paper)+
 colors.map((c,i)=>rect(961+i*23,283,18,18,c,4)).join('')+label(1090,299,17,'MORE',paper)+meters
save('tape',1200,406,'Night Shift • 26 weeks of GitHub activity',display,`
.spin{animation:turn 4s linear infinite}@keyframes turn{to{transform:rotate(360deg)}}
.scan{animation:read 10s steps(26,end) infinite}@keyframes read{to{transform:translateX(624px)}}
@keyframes pulse{to{transform:scaleY(.28)}}`)
