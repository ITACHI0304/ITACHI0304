import {execFileSync} from 'node:child_process'
import {copyFileSync,existsSync,readFileSync,readdirSync,unlinkSync,writeFileSync} from 'node:fs'
import {dirname,join} from 'node:path'

// Describe the chart in words from the same counts it draws.
export function chartAlt(svg){
 const total=svg.match(/<title>[^<]* (\d+) contributions in the last year<\/title>/)?.[1]
 const days=[...svg.matchAll(/<title>(\d{4}-\d{2}-\d{2}) · (\d+)<\/title>/g)]
 if(total===undefined || days.length!==7) throw Error('Chart is missing its annual total or daily counts')
 const list=days.map(([,date,n])=>new Date(date).toLocaleDateString('en-US',{timeZone:'UTC',month:'short',day:'numeric'})+': '+n)
 return `Daily contributions for the last 7 days: ${list.join(', ')}. Total in the last year: ${total}.`
}

const listFile='recent-charts.json'
const isChart=name=>/^tower-raid-[a-f0-9]{12}$/.test(name)

// Charts already published, newest first. Reading the last commit keeps local experiments out of the list.
export function publishedCharts(dir){
 const sources=[
  ()=>execFileSync('git',['show','HEAD:./'+listFile],{cwd:dir,encoding:'utf8',stdio:['ignore','pipe','ignore']}),
  ()=>readFileSync(join(dir,listFile),'utf8')
 ]
 for(const read of sources){
  try{
   const list=JSON.parse(read())
   if(Array.isArray(list)) return list.filter(isChart)
  }catch{}
 }
 return []
}

// A new path avoids stale SVGs on caches that ignore the query string.
// Earlier charts stay for a while, so pages opened or cached before an update still find their image.
export function chartFile(file,version,{published=publishedCharts(dirname(file)),keep=8}={}){
 const dir=dirname(file)
 const name='tower-raid-'+version
 copyFileSync(file,join(dir,name+'.svg'))
 const recent=[name,...published.filter(old=>old!==name && existsSync(join(dir,old+'.svg')))].slice(0,keep)
 for(const entry of readdirSync(dir)){
  const old=entry.replace(/\.svg$/,'')
  if(entry.endsWith('.svg') && isChart(old) && !recent.includes(old)) unlinkSync(join(dir,entry))
 }
 writeFileSync(join(dir,listFile),JSON.stringify(recent,null,1)+'\n')
 return name
}
