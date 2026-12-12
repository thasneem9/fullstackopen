import {test} from 'node:test'
import assert from 'node:assert'
import { reverse} from '../utils/fileToTest.js'

//test #1  test('breif name',()=>{})
test('reverse of a',()=>{
    const result=reverse('a')
    assert.strictEqual(result,'a')
})
//test #2
test('reverse of thasneem',()=>{
    const result=reverse('thasneem')
    assert.strictEqual(result,'meensaht')
})
