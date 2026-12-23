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
function flaky(...failures){
 let calls=0
 const request=async()=>{
  const failure=failures[calls++]
  if(failure instanceof Error) throw failure
  if(failure) return new Response('',{status:failure})
  const calendar={totalContributions:90,weeks:[{contributionDays:days}]}
  return Response.json({data:{viewer:{login:'owner',contributionsCollection:{contributionCalendar:calendar}}}})
 }
 return {result:ownerCalendar('owner',dates.at(-1),'mock',request,{delay:0}),calls:()=>calls}
}
test('retries dropped connections and server errors',async()=>{
 const {result,calls}=flaky(new TypeError('fetch failed'),502)
 assert.deepEqual(await result,{week:days,total:90})
 assert.equal(calls(),3)
})
test('stops after three failed attempts',async()=>{
 const down=flaky(503,429,503,503)
 await assert.rejects(down.result,/HTTP 503 — GitHub is unavailable/)
 assert.equal(down.calls(),3)
 const offline=flaky(...Array.from({length:4},()=>new TypeError('fetch failed')))
 await assert.rejects(offline.result,/fetch failed/)
 assert.equal(offline.calls(),3)
})
test('does not retry a rejected token',async()=>{
 const {result,calls}=flaky(401)
 await assert.rejects(result,/HTTP 401 — check PROFILE_TOKEN/)
 assert.equal(calls(),1)
})
