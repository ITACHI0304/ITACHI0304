import test from 'node:test'
import assert from 'node:assert/strict'
import {escape,profile,validateProfile} from './art.mjs'
import {collectDays,getCalendarWindow,parseContributionHtml} from './calendar.mjs'

test('profile.json passes validation including artwork files',()=>{
 assert.doesNotThrow(()=>validateProfile(profile,{checkFiles:true}))
})

test('validateProfile rejects invalid timezone or missing fields',()=>{
 assert.throws(()=>validateProfile({...profile,timezone:'Mars/Olympus'}),/invalid IANA timezone/)
 assert.throws(()=>validateProfile({...profile,skills:[]}),/"skills"/)
 assert.throws(()=>validateProfile({...profile,projects:[]}),/"projects"/)
 assert.throws(()=>validateProfile({...profile,projects:[{title:'X',repo:'x',art:'day.webp'}]}),/"lines" or "caption"/)
})

test('escape encodes XML special characters safely',()=>{
 assert.equal(escape(`a & b < c > "d"`),'a &amp; b &lt; c &gt; &quot;d&quot;')
 assert.equal(escape(undefined),'')
})

test('getCalendarWindow covers all spanned years including 3-year New Year boundaries',()=>{
 // 2027-01-01 is a Friday (dow=5): 364+5 = 369 days back -> 2025-12-28 (spans 2025, 2026, 2027)
 const ny2027=getCalendarWindow('2027-01-01')
 assert.deepEqual(ny2027.years,[2025,2026,2027])
 assert.equal(new Date(ny2027.start).toISOString().slice(0,10),'2025-12-28')

 // Mid-year spans two calendar years
 const mid2026=getCalendarWindow('2026-06-15')
 assert.deepEqual(mid2026.years,[2025,2026])

 // Leap year end
 const leapEnd=getCalendarWindow('2024-12-31')
 assert.deepEqual(leapEnd.years,[2023,2024])
})

test('parseContributionHtml parses zero, singular, plural, and comma-formatted counts',()=>{
 const html=`
  <table>
   <td id="contribution-day-component-0-0" data-date="2026-12-18"></td>
   <td id="contribution-day-component-0-1" data-date="2026-12-19"></td>
   <td id="contribution-day-component-0-2" data-date="2026-12-20"></td>
   <td id="contribution-day-component-0-3" data-date="2026-12-21"></td>
  </table>
  <tool-tip for="contribution-day-component-0-0">No contributions on December 18th.</tool-tip>
  <tool-tip for="contribution-day-component-0-1">1 contribution on December 19th.</tool-tip>
  <tool-tip for="contribution-day-component-0-2">
   1,234 contributions on December 20th.
  </tool-tip>
  <tool-tip for="contribution-day-component-0-3">12 contributions on December 21st.</tool-tip>
 `
 const byDate=parseContributionHtml([html])
 assert.equal(byDate.get('2026-12-18'),0)
 assert.equal(byDate.get('2026-12-19'),1)
 assert.equal(byDate.get('2026-12-20'),1234)
 assert.equal(byDate.get('2026-12-21'),12)

 const days=collectDays(Date.parse('2026-12-18'),Date.parse('2026-12-21'),byDate)
 assert.deepEqual(days,[
  {date:'2026-12-18',contributionCount:0},
  {date:'2026-12-19',contributionCount:1},
  {date:'2026-12-20',contributionCount:1234},
  {date:'2026-12-21',contributionCount:12}
 ])
})

test('collectDays throws when a date is missing',()=>{
 const byDate=new Map([['2026-12-18',1],['2026-12-20',2]])
 assert.throws(()=>collectDays(Date.parse('2026-12-18'),Date.parse('2026-12-20'),byDate),/Incomplete GitHub calendar at 2026-12-19/)
})
