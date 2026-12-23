import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,mkdtempSync,readFileSync,readdirSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {chartAlt,chartFile,publishedCharts} from './chart-file.mjs'

const day=(date,n)=>`<g><title>${date} · ${n}</title></g>`
const week=[['2026-12-28',0],['2026-12-29',3],['2026-12-30',0],['2026-12-31',12],['2027-01-01',1],['2027-01-02',0],['2027-01-03',2]]
const svg=(total,days=week)=>`<svg><title>Owner • ${total} contributions in the last year</title>${days.map(d=>day(...d)).join('')}</svg>`

test('chart alt text states every daily count and the annual total',()=>{
 assert.equal(chartAlt(svg(1234)),
  'Daily contributions for the last 7 days: Dec 28: 0, Dec 29: 3, Dec 30: 0, Dec 31: 12, Jan 1: 1, Jan 2: 0, Jan 3: 2. Total in the last year: 1234.')
})
test('chart alt text rejects a chart without readable counts',()=>{
 assert.throws(()=>chartAlt(svg(5,week.slice(1))),/daily counts/)
 assert.throws(()=>chartAlt('<svg></svg>'),/daily counts/)
})

const version=i=>String(i).padStart(12,'0')
function publish(count,options={}){
 const dir=mkdtempSync(join(tmpdir(),'charts-')), file=join(dir,'tower-raid.svg')
 let published=[]
 for(let i=1;i<=count;i++){
  writeFileSync(file,'chart '+i)
  chartFile(file,version(i),{published,...options})
  published=JSON.parse(readFileSync(join(dir,'recent-charts.json'),'utf8'))
 }
 return {dir,file,published}
}
test('earlier charts stay available after an update, up to a limit',()=>{
 const {dir,published}=publish(11)
 assert.equal(published.length,8)
 assert.equal(published[0],'tower-raid-'+version(11))
 for(const name of published) assert.ok(existsSync(join(dir,name+'.svg')),name)
 assert.equal(readFileSync(join(dir,published[1]+'.svg'),'utf8'),'chart 10')
 assert.equal(readdirSync(dir).filter(f=>/^tower-raid-/.test(f)).length,8)
 rmSync(dir,{recursive:true})
})
test('rebuilding the same chart changes nothing',()=>{
 const {dir,file,published}=publish(3)
 chartFile(file,version(3),{published})
 assert.deepEqual(JSON.parse(readFileSync(join(dir,'recent-charts.json'),'utf8')),published)
 rmSync(dir,{recursive:true})
})
test('unpublished local charts never push out published ones',()=>{
 const {dir,file,published}=publish(8)
 for(let i=20;i<26;i++) chartFile(file,version(i),{published})
 const kept=JSON.parse(readFileSync(join(dir,'recent-charts.json'),'utf8'))
 assert.deepEqual(kept,['tower-raid-'+version(25),...published.slice(0,7)])
 assert.ok(!existsSync(join(dir,'tower-raid-'+version(24)+'.svg')))
 rmSync(dir,{recursive:true})
})
test('a missing or damaged list is treated as empty',()=>{
 const dir=mkdtempSync(join(tmpdir(),'charts-'))
 assert.deepEqual(publishedCharts(dir),[])
 writeFileSync(join(dir,'recent-charts.json'),'{broken')
 assert.deepEqual(publishedCharts(dir),[])
 rmSync(dir,{recursive:true})
})
