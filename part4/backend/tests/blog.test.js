import listHelper from '../utils/list_helper.js'
import {test} from 'node:test'
import assert from 'node:assert'


test('tetsing blogs',()=>{
    const blogs=[]
    const result=listHelper.dummy(blogs)
    assert.strictEqual(result,1)
})

test('totalLikes',()=>{
    const blogs=[
          {
    "title": "second blog ever",
    "author": "user404",
    "url": "idk",
    "likes": 4,
    "id": "6b1cbdc93e1b4d78e29f8fd1"
  },
  {
    "title": "third blog ever",
    "author": "user404",
    "url": "idk",
    "likes": 2,
    "id": "6b1cbdd7fb79e0cf74ca2349"
  },
  {
    "title": "4th blog ever",
    "author": "user404",
    "url": "idk",
    "likes": 2,
    "id": "6b1cbf42fcb5883a9ef153ff"
  },
  {
    "title": "7 blog ever",
    "author": "user4004",
    "url": "idk",
    "likes": 1,
    "id": "6b1cc57361095bdd5a25436b"
  }
    ]
    const result=listHelper.totalLikes(blogs)
    assert.strictEqual(result,9)
})