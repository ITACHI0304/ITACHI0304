import {readFileSync} from 'node:fs'
import {setTimeout as sleep} from 'node:timers/promises'
import {profile} from './art.mjs'

const DAY_MS=86400000
const iso=ms=>new Date(ms).toISOString().slice(0,10)

export function todayInTimezone(timeZone=profile.timezone,now=new Date()){
 return new Intl.DateTimeFormat('sv-SE',{timeZone}).format(now)
}

export function getCalendarWindow(today=todayInTimezone()){
 const stamp=Date.parse(today)
 if(!Number.isFinite(stamp)) throw RangeError('Invalid date: '+today)
 const start=stamp-(364+new Date(stamp).getUTCDay())*DAY_MS
 const startYear=new Date(start).getUTCFullYear()
 const endYear=new Date(stamp).getUTCFullYear()
 const years=Array.from({length:endYear-startYear+1},(_,i)=>startYear+i)
 return {today,start,stamp,years,endYear}
}

export function parseContributionHtml(htmls){
 const byDate=new Map()
 for(const html of htmls){
  const counts=new Map(
   [...html.matchAll(/for="(contribution-day-component-[^"]+)"[^>]*>\s*(No|[\d,]+)\s+contributions?\s+on/g)]
    .map(([,id,n])=>[id,n==='No'?0:Number(n.replaceAll(',',''))])
  )
  for(const [tag] of html.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/g)){
   const date=tag.match(/data-date="([^"]+)"/)?.[1]
   const id=tag.match(/\bid="([^"]+)"/)?.[1]
   const n=counts.get(id)
   if(date && Number.isSafeInteger(n) && n>=0) byDate.set(date,n)
  }
 }
 return byDate
}

export function collectDays(start,stamp,byDate){
 const days=[]
 for(let t=start;t<=stamp;t+=DAY_MS){
  const date=iso(t)
  if(!byDate.has(date)) throw Error('Incomplete GitHub calendar at '+date)
  days.push({date,contributionCount:byDate.get(date)})
 }
 return days
}

// Read only the same anonymized day totals GitHub exposes to visitors.
// A dated request returns a calendar year. Join all spanned calendar years cleanly.
async function fetchYear(year,{username,today,endYear,attempts=3}){
 const base='https://github.com/users/'+encodeURIComponent(username)+'/contributions'
 const url=base+'?to='+(year===endYear?today:year+'-12-31')
 let lastError
 for(let attempt=1;attempt<=attempts;attempt++){
  try{
   const res=await fetch(url,{
    headers:{
     'Accept':'text/html',
     'User-Agent':`${username}-profile-builder`
    },
    signal:AbortSignal.timeout(20000)
   })
   if(res.ok) return await res.text()
   const err=Error(`GitHub calendar HTTP ${res.status} for ${url}`)
   if(res.status!==429 && res.status<500) throw err
   lastError=err
  }catch(err){
   if(err?.message?.startsWith('GitHub calendar HTTP ') && !/HTTP (429|5\d\d)/.test(err.message)) throw err
   lastError=err
  }
  if(attempt<attempts) await sleep(attempt*1500)
 }
 throw lastError
}

export async function loadDays(files=process.argv.slice(2),options={}){
 const {today,start,stamp,years,endYear}=getCalendarWindow(options.today??todayInTimezone(options.timeZone??profile.timezone))
 const username=options.username??profile.username
 const htmls=files.length
  ? files.map(f=>readFileSync(f,'utf8'))
  : await Promise.all(years.map(year=>fetchYear(year,{username,today,endYear})))
 return collectDays(start,stamp,parseContributionHtml(htmls))
}
