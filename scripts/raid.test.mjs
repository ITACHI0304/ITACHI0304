import test from 'node:test'
import assert from 'node:assert/strict'
import {cheers,floorsLeft,hitTier,planRaid,splitDamage,weekRank} from './raid.mjs'

const week=counts=>counts.map((contributionCount,i)=>({date:'2027-01-0'+(i+1),contributionCount}))

test('the best day is the boss and is always fought last',()=>{
 const plan=planRaid(week([0,26,0,1,0,12,20]))
 assert.equal(plan.boss,1)
 assert.deepEqual(plan.strikes.map(s=>[s.day,s.tier,s.hits.length]),[[3,'small',1],[5,'medium',2],[6,'big',3],[1,'boss',5]])
 assert.deepEqual([plan.total,plan.best,plan.rank],[59,26,'S'])
})
test('the most recent day wins a tie for boss',()=>{
 assert.equal(planRaid(week([4,0,4,0,0,4,0])).boss,5)
})
test('every event is ordered and fits inside the loop',()=>{
 for(const counts of [[1,0,0,0,0,0,0],[9,9,9,9,9,9,9],[0,0,1,250,3,0,80],[1,2,3,4,5,6,7]]){
  const {strikes,warning,finale,duration}=planRaid(week(counts))
  let clock=0
  for(const s of strikes){
   if(s.tier==='boss'){ assert.equal(warning.start,clock); clock=warning.end }
   assert.equal(s.start,clock)
   assert.ok(s.hits.every((t,k)=>t>(s.hits[k-1]??s.start) && t<s.end))
   clock=s.end
  }
  assert.equal(finale,clock)
  assert.ok(duration>finale)
 }
})
test('damage numbers add up to the day and never show zero',()=>{
 for(const counts of [[1,0,0,0,0,0,0],[2,0,3,0,6,0,9],[1200,0,15,2340,0,880,410]]){
  for(const s of planRaid(week(counts)).strikes){
   assert.equal(s.damage.length,s.hits.length)
   assert.equal(s.damage.reduce((a,b)=>a+b),counts[s.day])
   assert.ok(s.damage.every(n=>n>0))
  }
 }
 assert.deepEqual(splitDamage(26,5),[5,5,5,5,6])
})
test('towers lose floors with every shot and end flat',()=>{
 for(const [floors,shots] of [[1,1],[3,2],[16,3],[13,5]]){
  const left=Array.from({length:shots+1},(_,k)=>floorsLeft(floors,k,shots))
  assert.equal(left[0],floors)
  assert.equal(left.at(-1),0)
  assert.ok(left.every((n,k)=>!k||n<=left[k-1]))
 }
})
test('the boss attacks after the ship arrives and before it is hit',()=>{
 const boss=planRaid(week([0,26,0,1,0,12,20])).strikes.at(-1)
 assert.equal(boss.attacks.length,2)
 assert.ok(boss.attacks[0]>boss.start+.6 && boss.attacks[1]>boss.attacks[0]+.6 && boss.hits[0]>boss.attacks[1]+1)
})
test('the victory lap fits between the last hit and the next loop',()=>{
 for(const counts of [[1,0,0,0,0,0,0],[9,9,9,9,9,9,9]]){
  const {finale,lap,duration}=planRaid(week(counts))
  assert.ok(finale<lap.start && lap.start<lap.rollStart && lap.rollStart<lap.rollEnd && lap.rollEnd<lap.end && lap.end+.5<duration)
 }
 assert.equal(planRaid(week([0,0,0,0,0,0,0])).lap,null)
})
test('Null has a cheer for every rank',()=>{
 for(const [total,days] of [[1,1],[10,1],[25,1],[50,1]]) assert.ok(cheers[weekRank(total,days)])
})
test('an empty week has no battle',()=>{
 const plan=planRaid(week([0,0,0,0,0,0,0]))
 assert.deepEqual([plan.boss,plan.rank,plan.strikes.length,plan.finale],[-1,null,0,null])
 assert.ok(plan.duration>0)
})
test('hit strength follows the size of the day',()=>{
 assert.deepEqual([1,2,8,12,20].map(n=>hitTier(n,26)),['small','small','medium','medium','big'])
 assert.equal(hitTier(1,1),'small')
})
test('rank rewards volume or consistency',()=>{
 assert.deepEqual([[1,1],[10,1],[4,3],[25,1],[5,5],[50,1],[7,7]].map(a=>weekRank(...a)),['C','B','B','A','A','S','S'])
})
