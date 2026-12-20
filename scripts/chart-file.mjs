import {copyFileSync,readdirSync,unlinkSync} from 'node:fs'
import {dirname,join} from 'node:path'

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
