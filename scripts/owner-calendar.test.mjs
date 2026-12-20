import test from 'node:test'
import assert from 'node:assert/strict'
import {ownerCalendar} from './owner-calendar.mjs'

const dates=['2028-12-28','2028-12-29','2028-12-30','2028-12-31','2029-01-01','2029-01-02','2029-01-03']
const counts=[9,0,5,1,29,0,2]
const days=dates.map((date,i)=>({date,contributionCount:counts[i]}))
function run({list=days,login='Owner',errors,scope='read:user',status=200,total=90}={}){
 return ownerCalendar('owner',dates.at(-1),'mock',async (url,options)=>{
  assert.equal(url,'https://api.github.com/graphql')
  assert.equal(JSON.parse(options.body).variables.end,dates.at(-1)+'T23:59:59Z')
  const weeks=[{contributionDays:list.slice(0,4)},{contributionDays:list.slice(4)}]
  const calendar={totalContributions:total,weeks}
  return Response.json({errors,data:{viewer:{login,contributionsCollection:{contributionCalendar:calendar}}}},
   {status,headers:{'x-oauth-scopes':scope}})
 })
}
test('uses exact owner dates across year boundaries and the API annual total',async()=>{
 assert.deepEqual(await run(),{week:days,total:90})
})
test('preserves new counts on their own dates',async()=>{
 const list=days.map((d,i)=>i===4?{...d,contributionCount:31}:d)
 assert.deepEqual(await run({list,total:92}),{week:list,total:92})
})
test('rejects incomplete, inconsistent and duplicate data',async()=>{
 for(const options of [{list:days.slice(1)},{list:days.concat(days[0])},{total:0},{errors:[{}]}]) await assert.rejects(run(options))
})
test('rejects invalid credentials, scope or owner',async()=>{
 for(const options of [{status:401},{scope:'public_repo'},{login:'someone-else'}]) await assert.rejects(run(options))
})
