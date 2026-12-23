import {copyFileSync,readdirSync,unlinkSync} from 'node:fs'
import {dirname,join} from 'node:path'

// Describe the chart in words from the same counts it draws.
export function chartAlt(svg){
 const total=svg.match(/<title>[^<]* (\d+) contributions in the last year<\/title>/)?.[1]
 const days=[...svg.matchAll(/<title>(\d{4}-\d{2}-\d{2}) · (\d+)<\/title>/g)]
 if(total===undefined || days.length!==7) throw Error('Chart is missing its annual total or daily counts')
 const list=days.map(([,date,n])=>new Date(date).toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric'})+': '+n)
 return `Daily contributions for the last 7 days: ${list.join(', ')}. Total in the last year: ${total}.`
}

// A new path avoids stale SVGs on caches that ignore the query string.
export function chartFile(file,version){
 const dir=dirname(file)
 const name='tower-raid-'+version
 copyFileSync(file,join(dir,name+'.svg'))
 for(const entry of readdirSync(dir)){
  if(/^tower-raid-[a-f0-9]{12}\.svg$/.test(entry) && entry!==name+'.svg') unlinkSync(join(dir,entry))
 }
 return name
}
