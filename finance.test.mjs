import assert from 'node:assert/strict'
import {estimate} from './finance.js'
assert.deepEqual(estimate(0,118,18,0,true),[18,100,118])
assert.deepEqual(estimate(0,100,18,0,false),[18,100,118])
assert.deepEqual(estimate(1,12000,0,12),[1000,0,12000])
assert.equal(estimate(1,500000,9,36)[0].toFixed(2),'15899.87')
for(const [amount,value] of [[1200000,0],[1210000,10400],[1500000,109200],[2400000,312000],[5000000,1123200]])assert.equal(estimate(2,amount)[0],value)
console.log('9 calculator tests passed')
