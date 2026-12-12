import listHelper from '../utils/list_helper.js'
import {test} from 'node:test'
import assert from 'node:assert'


test('tetsing blogs',()=>{
    const blogs=[]
    const result=listHelper.dummy(blogs)
    assert.strictEqual(result,1)
})
 const blogs=[
          {
    "title": "second blog ever",
    "author": "jane",
    "url": "idk",
    "likes": 14,
    "id": "6b1cbdc93e1b4d78e29f8fd1"
  },
  {
    "title": "third blog ever",
    "author": "jane",
    "url": "idk",
    "likes": 20,
    "id": "6b1cbdd7fb79e0cf74ca2349"
  },
  {
    "title": "4th blog ever",
    "author": "bob",
    "url": "idk",
    "likes": 2,
    "id": "6b1cbf42fcb5883a9ef153ff"
  },
  {
    "title": "7 blog ever",
    "author": "jane",
    "url": "idk",
    "likes": 10,
    "id": "6b1cc57361095bdd5a25436b"
  }
    ]

test('totalLikes',()=>{
   
    const result=listHelper.totalLikes(blogs)
    assert.strictEqual(result,46)
})

test('maximumLikes',()=>{
    const result=listHelper.favoriteBlogs(blogs)
    assert.deepStrictEqual(result, 
        {
        "title": "third blog ever",
        "author": "jane",
        "url": "idk",
        "likes": 20,
        "id": "6b1cbdd7fb79e0cf74ca2349"
        }                )
})

test('most blogs',()=>{
  const result=listHelper.mostBlogs(blogs)
  assert.deepStrictEqual(result,{
    'author':'jane',
    'blogs':3,
  })
})