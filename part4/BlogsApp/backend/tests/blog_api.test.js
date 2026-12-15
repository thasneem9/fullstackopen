import Blog from '../models/blog.js'
import {test,after,beforeEach} from 'node:test'
import assert from 'node:assert'
import mongoose from 'mongoose'
import supertest from 'supertest'
import app from '../app.js'

const api=supertest(app)
const initialBlogs=[{
  "title": "first blog ever",
  "author": "jane",
  "url": "idk",
  "likes": 14
},
{
  "title": "second blog ",
  "author": "doe",
  "url": "abc",
  "likes": 2
}
]

beforeEach(async()=>{
    await Blog.deleteMany({})
    await Blog.insertMany(initialBlogs)  
})
test.only('return all blogs',async()=>{
    const response=await api.get('/api/blogs')
    .expect(200)
    .expect('Content-Type',/application\/json/)

    assert.strictEqual(initialBlogs.length,response.body.length)

})
after(async()=>{
    await mongoose.connection.close()
})