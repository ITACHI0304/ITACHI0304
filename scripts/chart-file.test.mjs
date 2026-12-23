import test from 'node:test'
import assert from 'node:assert/strict'
import {chartAlt} from './chart-file.mjs'

const day=(date,n)=>`<g><title>${date} · ${n}</title></g>`
const week=[['2026-12-28',0],['2026-12-29',3],['2026-12-30',0],['2026-12-31',12],['2027-01-01',1],['2027-01-02',0],['2027-01-03',2]]
const svg=(total,days=week)=>`<svg><title>Owner • ${total} contributions in the last year</title>${days.map(d=>day(...d)).join('')}</svg>`

test('chart alt text states every daily count and the annual total',()=>{
 assert.equal(chartAlt(svg(1234)),
  'Daily contributions for the last 7 days: Dec 28: 0, Dec 29: 3, Dec 30: 0, Dec 31: 12, Jan 1: 1, Jan 2: 0, Jan 3: 2. Total in the last year: 1234.')
})
test('chart alt text rejects a chart without readable counts',()=>{
 assert.throws(()=>chartAlt(svg(5,week.slice(1))),/daily counts/)
 assert.throws(()=>chartAlt('<svg></svg>'),/daily counts/)
})
