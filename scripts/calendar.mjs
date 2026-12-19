import {readFileSync} from 'node:fs'
import {profile} from './art.mjs'

const today=new Intl.DateTimeFormat('sv-SE',{timeZone:profile.timezone}).format(new Date())
const base='https://github.com/users/'+encodeURIComponent(profile.username)+'/contributions'
const stamp=Date.parse(today)
const iso=ms=>new Date(ms).toISOString().slice(0,10)
const start=stamp-(364+new Date(stamp).getUTCDay())*86400000

// Read only the same anonymized day totals GitHub exposes to visitors.
// A dated request returns a calendar year. Join the two years at New Year.
async function fetchYear(year){
 const res=await fetch(base+'?to='+(year===+today.slice(0,4)?today:year+'-12-31'),{signal:AbortSignal.timeout(20000)})
 if(!res.ok) throw Error('GitHub calendar HTTP '+res.status)
 return res.text()
}
const files=process.argv.slice(2)
const years=[...new Set([new Date(start).getUTCFullYear(),new Date(stamp).getUTCFullYear()])]
const htmls=files.length?files.map(f=>readFileSync(f,'utf8')):await Promise.all(years.map(fetchYear))
const byDate=new Map()
for(const html of htmls){
 const counts=new Map([...html.matchAll(/for="(contribution-day-component-[^"]+)"[^>]*>(No|[\d,]+) contributions? on/g)].map(([,id,n])=>[id,n==='No'?0:Number(n.replaceAll(',',''))]))
 for(const [tag] of html.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/g)){
  const date=tag.match(/data-date="([^"]+)"/)[1]
  const id=tag.match(/\bid="([^"]+)"/)?.[1]
  const n=counts.get(id)
  if(Number.isSafeInteger(n) && n>=0)byDate.set(date,n)
 }
}
export const days=[]
for(let t=start;t<=stamp;t+=86400000){
 const date=iso(t)
 if(!byDate.has(date))throw Error('Incomplete GitHub calendar at '+date)
 days.push({date,contributionCount:byDate.get(date)})
}
