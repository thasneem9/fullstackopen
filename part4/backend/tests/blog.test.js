import listHelper from '../utils/list_helper.js'
import {test} from 'node:test'
import assert from 'node:assert'


test('tetsing blogs',()=>{
    const blogs=[]
    const result=listHelper.dummy(blogs)
    assert.strictEqual(result,1)
})
