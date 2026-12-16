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
test('return all blogs',async()=>{
    const response=await api.get('/api/blogs')
    .expect(200)
    .expect('Content-Type',/application\/json/)

    assert.strictEqual(initialBlogs.length,response.body.length)

})
test('id field exists',async()=>{
    const response=await api.get('/api/blogs')
    .expect(200)
    .expect('Content-Type',/application\/json/)

    for(const blog of response.body){
      assert.ok(blog.id)
      assert.strictEqual(Object.hasOwn(blog,'_id'),false)
    }

})
test('new blog post',async ()=>{
  const newBlog=
  {
  "title": "testing blog ",
  "author": "jane",
  "url": "idk",
  "likes": 5
  }

  await api.post('/api/blogs')
  .send(newBlog)
  .expect(201)
  .expect('Content-Type',/application\/json/)

  const updatedBlogs=await api.get('/api/blogs')
                        .expect(200)
  assert.strictEqual(initialBlogs.length+1,updatedBlogs.body.length)

})
test('likes defaulting to 0',async()=>{
   const newBlog=
  {
  "title": "testing blog ",
  "author": "jane",
  "url": "idk",
  }
   const response=await api.post('/api/blogs')
  .send(newBlog)
  .expect(201)
  .expect('Content-Type',/application\/json/)

  assert.strictEqual(response.body.likes,0)

})
test('missing url,title',async()=>{
  const newBlog=
  {
  
  "author": "jane",
  "likes": "1",
  }
 await api.post('/api/blogs')
  .send(newBlog)
  .expect(400)

})
test('deleting blog',async()=>{
   const response=await api.get('/api/blogs')
    .expect(200)
    .expect('Content-Type',/application\/json/)

    const firstBlog=response.body[0]
console.log(firstBlog.id)
    await api.delete(`/api/blogs/${firstBlog.id}`)
    .expect(200)

     const updatedBlogs=await api.get('/api/blogs')
    .expect(200)
    .expect('Content-Type',/application\/json/)
    
    const exists=updatedBlogs.body.includes(firstBlog)
    assert.strictEqual(exists,false)

})
test('updating blog',async()=>{
   const response=await api.get('/api/blogs')
    .expect(200)
    .expect('Content-Type',/application\/json/)

    const firstBlog=response.body[0]
    const newBlog=
    { "title": "changed x",
    "author": "ali",
    "url": "xyz",
    "likes": 33}

    const updatedBlog=await api.put(`/api/blogs/${firstBlog.id}`)
    .send(newBlog)
    .expect(200)
    console.log("----",updatedBlog.body,newBlog)

    assert.strictEqual(updatedBlog.body.id, firstBlog.id)
  assert.strictEqual(updatedBlog.body.title, newBlog.title)
  assert.strictEqual(updatedBlog.body.author, newBlog.author)
  assert.strictEqual(updatedBlog.body.url, newBlog.url)
  assert.strictEqual(updatedBlog.body.likes, newBlog.likes)
 

  
  //asert equal updateobject and updatedbject
})
after(async()=>{
    await mongoose.connection.close()
})