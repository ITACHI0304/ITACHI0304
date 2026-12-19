import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {extname,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

export const rootDir=fileURLToPath(new URL('..',import.meta.url))
export const rootPath=(...parts)=>resolve(rootDir,...parts)

export function validateProfile(data,{checkFiles=false}={}){
 if(!data || typeof data!=='object' || Array.isArray(data)) throw TypeError('profile.json must be an object')
 for(const field of ['username','title','intro','timezone']){
  if(typeof data[field]!=='string' || !data[field].trim()) throw TypeError(`profile.json: "${field}" must be a non-empty string`)
 }
 try{
  new Intl.DateTimeFormat('en-US',{timeZone:data.timezone})
 }catch{
  throw RangeError(`profile.json: invalid IANA timezone "${data.timezone}"`)
 }
 if(!Array.isArray(data.skills) || !data.skills.length || data.skills.some(s=>typeof s!=='string' || !s.trim())){
  throw TypeError('profile.json: "skills" must be a non-empty array of strings')
 }
 if(!Array.isArray(data.projects) || !data.projects.length){
  throw TypeError('profile.json: "projects" must be a non-empty array')
 }
 data.projects.forEach((p,i)=>{
  if(!p || typeof p!=='object' || Array.isArray(p)) throw TypeError(`profile.json: projects[${i}] must be an object`)
  for(const field of ['title','repo','art']){
   if(typeof p[field]!=='string' || !p[field].trim()) throw TypeError(`profile.json: projects[${i}].${field} must be a non-empty string`)
  }
  if(p.lines!==undefined){
   if(!Array.isArray(p.lines) || !p.lines.length || p.lines.length>2 || p.lines.some(l=>typeof l!=='string')){
    throw TypeError(`profile.json: projects[${i}].lines must be an array of 1 to 2 strings`)
   }
  }else if(typeof p.caption!=='string' || !p.caption.trim()){
   throw TypeError(`profile.json: projects[${i}] must provide "lines" or "caption"`)
  }
  if(checkFiles && !existsSync(rootPath(p.art))){
   throw Error(`profile.json: projects[${i}].art file not found: ${p.art}`)
  }
 })
 return data
}

export const profile=validateProfile(JSON.parse(readFileSync(rootPath('profile.json'),'utf8')),{checkFiles:true})
export const ink='#161122', paper='#fff9ff', gold='#ffda22', pink='#ff639f', blue='#59ebff'
export const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
export const escape=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const label=(x,y,size,s,color=ink,anchor='start')=>`<text x="${x}" y="${y}" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="${size}" fill="${color}" text-anchor="${anchor}">${escape(s)}</text>`
export const path=(d,c,stroke='none',w=0)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`
export function save(name,w,h,title,body,style=''){
 mkdirSync(rootPath('assets'),{recursive:true})
 writeFileSync(rootPath('assets',name+'.svg'),`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<title>${escape(title)}</title>
<defs><pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="${ink}" opacity=".24"/><circle cx="7" cy="7" r="1.6" fill="${ink}" opacity=".24"/></pattern></defs>
<style>${style} @media(prefers-reduced-motion:reduce){*{animation:none!important}.effect{display:none}}</style>
${body}
<rect x="4" y="4" width="${w-8}" height="${h-8}" stroke="${ink}" stroke-width="8" fill="none"/></svg>\n`)
}

const mimeTypes={'.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.svg':'image/svg+xml'}
const portraitCache=new Map()
export function portrait(file,x,y,w){
 const full=rootPath(file)
 let uri=portraitCache.get(full)
 if(!uri){
  const mime=mimeTypes[extname(full).toLowerCase()]||'image/webp'
  uri=`data:${mime};base64,${readFileSync(full).toString('base64')}`
  portraitCache.set(full,uri)
 }
 return `<image x="${x}" y="${y}" width="${w}" height="${w}" xlink:href="${uri}"/>`
}
export const star=(x,y,r,c=paper)=>`<g transform="translate(${x} ${y}) scale(${r/10})">${path('M0 -14Q1 -1 10 0Q1 1 0 14Q-1 1 -10 0Q-1 -1 0 -14',c)}</g>`
export function familiar(x,y,k,c,icon=''){
 const horns=path('M-39 -13Q-69 -21 -50 -53Q-47 -31 -23 -34'+'M39 -13Q69 -21 50 -53Q47 -31 23 -34',c,ink,5)
 return `<g transform="translate(${x} ${y}) scale(${k})" stroke-linejoin="round">
 ${path('M-25 21Q-43 10 -84 20L-64 28L-82 44Q-56 30 -30 39Z','#ff345c',ink,5)}
 ${horns}${path('M-44 0C-44 -55 44 -55 44 0L49 45L25 36L8 49L-10 38L-33 47L-32 30Q-46 21 -44 0Z',ink,paper,3)}
 ${path('M-42 -21Q0 -34 42 -21L45 -5Q0 -15 -45 -5Z',c)}
 ${path('M-31 0L-6 7Q-29 22 -31 0'+'M31 0L6 7Q29 22 31 0',blue)}
 ${path('M-40 16Q0 30 41 16L44 31Q0 45 -40 28Z',c,ink,3)}
 ${label(0,-11,19,icon,ink,'middle')}</g>`
}
