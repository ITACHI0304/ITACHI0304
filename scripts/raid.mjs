// Turn seven daily counts into a battle: who gets hit, how hard and when. Times are in seconds.
const round=t=>Math.round(t*100)/100

export function weekRank(total,activeDays){
 if(total>=50 || activeDays===7) return 'S'
 if(total>=25 || activeDays>=5) return 'A'
 if(total>=10 || activeDays>=3) return 'B'
 return 'C'
}

export function hitTier(count,peak){
 if(count<3 || count<peak*.25) return 'small'
 if(count<6 || count<peak*.6) return 'medium'
 return 'big'
}

const shotCount={small:1,medium:2,big:3}

export function planRaid(week){
 const counts=week.map(d=>d.contributionCount)
 const total=counts.reduce((sum,n)=>sum+n,0)
 const best=Math.max(0,...counts)
 const active=counts.flatMap((n,i)=>n?[i]:[])
 if(!active.length) return {total,best,boss:-1,rank:null,strikes:[],warning:null,finale:null,duration:9}

 // The best day is the boss. The most recent one wins a tie.
 const boss=counts.lastIndexOf(best)
 let clock=0
 const strike=(day,tier,shots,gap)=>{
  const start=clock
  const hits=Array.from({length:shots},(_,k)=>round(start+.95+k*gap))
  clock=round(hits.at(-1)+(tier==='boss'?1.5:.85))
  return {day,tier,start,hits,end:clock}
 }
 const strikes=active.filter(i=>i!==boss).map(i=>{
  const tier=hitTier(counts[i],best)
  return strike(i,tier,shotCount[tier],.4)
 })
 // The ship leaves, the alarm sounds, then it returns for the boss.
 const warning={start:clock,end:round(clock+1.7)}
 clock=warning.end
 strikes.push(strike(boss,'boss',Math.min(5,Math.max(2,best)),.44))
 const finale=clock
 return {total,best,boss,rank:weekRank(total,active.length),strikes,warning,finale,duration:round(finale+3.8)}
}
