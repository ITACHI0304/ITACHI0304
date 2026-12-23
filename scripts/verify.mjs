import {createHash} from 'node:crypto'
import {existsSync,readdirSync,readFileSync} from 'node:fs'
import {profile,rootPath,validateProfile} from './art.mjs'

function publishedNow(){
 try{
  return JSON.parse(readFileSync(rootPath('assets','recent-charts.json'),'utf8'))
 }catch{
  fail('assets/recent-charts.json is missing or damaged')
 }
}
function fail(message){
 console.error('Verification failed:',message)
 process.exit(1)
}

validateProfile(profile,{checkFiles:true})

const readmePath=rootPath('README.md')
if(!existsSync(readmePath)) fail('README.md is missing')
const readme=readFileSync(readmePath,'utf8')
if(!readme.trim()) fail('README.md is empty')

const refs=[...readme.matchAll(/\/assets\/([a-z0-9-]+)\.svg\?v=([0-9a-f]{12})/g)]
if(!refs.length) fail('No versioned SVG asset URLs found in README.md')

const expectedNames=new Set([
 'neon-cover',
 'stack',
 'tower-raid',
 ...profile.projects.map((_,i)=>'panel-'+i)
])

const seenRefs=new Set()
for(const [,name,hash] of refs){
 const file=rootPath('assets',name+'.svg')
 if(!existsSync(file)) fail(`README.md references missing asset: assets/${name}.svg`)
 if(name==='tower-raid-'+hash){
  if(!existsSync(rootPath('assets','tower-raid.svg'))) fail('assets/tower-raid.svg is missing')
  if(!readFileSync(rootPath('assets',name+'.svg')).equals(readFileSync(rootPath('assets','tower-raid.svg')))) fail('Stale chart copy')
  seenRefs.add('tower-raid')
 }else seenRefs.add(name)
 const actual=createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,12)
 if(actual!==hash) fail(`Stale version hash in README.md for assets/${name}.svg (expected ${actual}, got ${hash})`)
}

for(const name of expectedNames){
 if(!seenRefs.has(name)) fail(`Expected asset not referenced in README.md: assets/${name}.svg`)
}

const recent=publishedNow()
if(!refs.some(([,name])=>name===recent[0])) fail('assets/recent-charts.json does not start with the chart in README.md')
for(const name of recent){
 if(!existsSync(rootPath('assets',name+'.svg'))) fail(`assets/recent-charts.json lists a missing chart: ${name}.svg`)
}

const assetFiles=readdirSync(rootPath('assets')).filter(f=>f.endsWith('.svg'))
for(const file of assetFiles){
 const name=file.slice(0,-4)
 if(file.startsWith('panel-') && !expectedNames.has(name)){
  fail(`Orphaned project panel found: assets/${file}`)
 }
 const content=readFileSync(rootPath('assets',file),'utf8').trim()
 if(!content.startsWith('<svg ') || !content.endsWith('</svg>')){
  fail(`Invalid SVG wrapper in assets/${file}`)
 }
 if(!content.includes('<title>') || !content.includes('prefers-reduced-motion')){
  fail(`Missing accessibility metadata in assets/${file}`)
 }
 // Strip embedded base64 payloads before scanning markup for broken values.
 const markup=content.replace(/data:image\/[^"]+/g,'')
 if(/\bNaN\b/.test(markup) || /="undefined"|>undefined</.test(markup)){
  fail(`Detected NaN or undefined in SVG markup of assets/${file}`)
 }
}

console.log(`Verified ${assetFiles.length} SVGs and ${refs.length} README asset references.`)
