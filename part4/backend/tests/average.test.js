import {test,describe} from 'node:test'
import assert from 'node:assert'

import {average} from '../utils/fileToTest.js'

describe('averageTests',()=>{

        test('average of 1 to 5',()=>{
        const result=average([1,2,3,4,5])
        assert.strictEqual(result,3)
        })
        test('avg of empty arr',()=>{
            const result=average([])
            assert.strictEqual(result,0)
        })
})