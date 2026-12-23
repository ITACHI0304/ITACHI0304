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

// Whole-number damage per shot. It always adds up to the day's count, with the last shot hitting hardest.
export function splitDamage(count,shots){
 const each=Math.floor(count/shots)
 return Array.from({length:shots},(_,k)=>k===shots-1?count-each*(shots-1):each)
}

// Floors still standing after k shots. The last shot always levels the tower.
export function floorsLeft(floors,k,shots){
 return k>=shots?0:Math.max(1,Math.ceil(floors*(1-.7*k/shots)))
}

// What Null shouts when the rank lands.
export const cheers={S:'LEGENDARY!',A:'TOO EASY!',B:'NICE ONE!',C:'WARM-UP!'}

const shotCount={small:1,medium:2,big:3}

export function planRaid(week){
 const counts=week.map(d=>d.contributionCount)
 const total=counts.reduce((sum,n)=>sum+n,0)
 const best=Math.max(0,...counts)
 const active=counts.flatMap((n,i)=>n?[i]:[])
 if(!active.length) return {total,best,boss:-1,rank:null,strikes:[],warning:null,finale:null,lap:null,duration:9}

 // The best day is the boss. The most recent one wins a tie.
 const boss=counts.lastIndexOf(best)
 let clock=0
 const strike=(day,tier,shots,gap,lead=.95)=>{
  const start=clock
  const hits=Array.from({length:shots},(_,k)=>round(start+lead+k*gap))
  clock=round(hits.at(-1)+(tier==='boss'?1.5:.85))
  return {day,tier,start,hits,damage:splitDamage(counts[day],shots),end:clock}
 }
 const strikes=active.filter(i=>i!==boss).map(i=>{
  const tier=hitTier(counts[i],best)
  return strike(i,tier,shotCount[tier],.4)
 })
 // The ship leaves, the alarm sounds, then it returns for the boss.
 const warning={start:clock,end:round(clock+1.7)}
 clock=warning.end
 // The boss shoots twice before the ship gets above it.
 const attacks=[round(clock+1),round(clock+1.75)]
 strikes.push({...strike(boss,'boss',Math.min(5,best),.44,2.95),attacks})
 const finale=clock
 // The ship flies one victory lap across the whole sky, rolling twice on the way.
 const lap={start:round(finale+1),rollStart:round(finale+1.6),rollEnd:round(finale+2.8),end:round(finale+3.35)}
 return {total,best,boss,rank:weekRank(total,active.length),strikes,warning,finale,lap,duration:round(finale+4)}
}
