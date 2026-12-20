const query=`query ProfileCalendar($end: DateTime!) {
 viewer {
  login
  contributionsCollection(to: $end) {
   contributionCalendar {
    totalContributions
    weeks { contributionDays { date contributionCount } }
   }
  }
 }
}`

// GitHub owns the date assignments. Read only day totals and the annual total.
export async function ownerCalendar(username,today,token,request=fetch){
 const response=await request('https://api.github.com/graphql',{
  method:'POST',redirect:'error',signal:AbortSignal.timeout(25000),
  headers:{Authorization:'Bearer '+token,'Content-Type':'application/json','User-Agent':'profile-calendar'},
  body:JSON.stringify({query,variables:{end:today+'T23:59:59Z'}})
 })
 if(!response.ok) throw Error('Owner calendar HTTP '+response.status+' — check PROFILE_TOKEN and its expiry')
 const scopes=response.headers.get('x-oauth-scopes')
 if(scopes!==null && !scopes.split(/,\s*/).some(s=>s==='read:user'||s==='user')){
  throw Error('PROFILE_TOKEN needs read:user')
 }
 const {data,errors}=await response.json()
 const viewer=data?.viewer
 if(errors?.length || viewer?.login?.toLowerCase()!==username.toLowerCase()){
  throw Error('GitHub query failed or PROFILE_TOKEN belongs to another account')
 }
 const calendar=viewer.contributionsCollection?.contributionCalendar
 const total=calendar?.totalContributions
 if(!Number.isSafeInteger(total)||total<0||!Array.isArray(calendar.weeks)) throw Error('Invalid annual calendar')
 const values=new Map()
 for(const {contributionDays} of calendar.weeks){
  for(const {date,contributionCount} of contributionDays){
   if(values.has(date)||!Number.isSafeInteger(contributionCount)||contributionCount<0) throw Error('Invalid calendar day')
   values.set(date,contributionCount)
  }
 }
 const week=Array.from({length:7},(_,i)=>{
  const date=new Date(Date.parse(today)-(6-i)*86400000).toISOString().slice(0,10)
  if(!values.has(date)) throw Error('Missing calendar day '+date)
  return {date,contributionCount:values.get(date)}
 })
 if(week.reduce((sum,d)=>sum+d.contributionCount,0)>total) throw Error('Inconsistent contribution totals')
 return {total,week}
}
