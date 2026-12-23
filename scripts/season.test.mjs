import test from 'node:test'
import assert from 'node:assert/strict'
import {seasonArt,seasonFor} from './season.mjs'

test('every date maps to the right season, including the edges',()=>{
 const expected={'2026-12-01':'winter','2026-12-30':'winter','2026-12-31':'newyear','2027-01-02':'newyear','2027-01-03':'winter',
  '2028-02-29':'winter','2027-03-01':'spring','2027-05-31':'spring','2027-06-01':'monsoon','2027-09-30':'monsoon','2027-10-01':'autumn','2027-11-30':'autumn'}
 for(const [date,name] of Object.entries(expected)) assert.equal(seasonFor(date).name,name,date)
})
test('New Year greets the year that is starting',()=>{
 assert.equal(seasonFor('2026-12-31').year,2027)
 assert.equal(seasonFor('2027-01-01').year,2027)
 assert.match(seasonArt(seasonFor('2026-12-31'),[]).banner,/2027/)
})
test('invalid dates are rejected',()=>{
 for(const date of ['','2027-13-01','today']) assert.throws(()=>seasonFor(date),RangeError)
})
test('season artwork never contains broken values',()=>{
 for(const month of ['01','04','07','10','12']){
  const {corner,...art}=seasonArt(seasonFor(`2027-${month}-15`),[[0,330],[28,398]])
  assert.doesNotMatch(JSON.stringify(art)+(corner?.(1170,375,1.6)??''),/NaN|undefined/)
 }
})
