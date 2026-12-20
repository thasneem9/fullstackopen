import User from '../models/user.js'
import Blog from '../models/blog.js'
import {test,after,before,beforeEach} from 'node:test'
import assert from 'node:assert'
import mongoose from 'mongoose'
import supertest from 'supertest'
import app from '../app.js'

before(async () => {
  if (mongoose.connection.readyState !== 1) {
    await new Promise((resolve, reject) => {
      mongoose.connection.once('connected', resolve)
      mongoose.connection.once('error', reject)
    })
  }
})

const api=supertest(app)

const newUser={
  "username":"dummyUser",
  "name":"dummy",
  "password":"dummy123"
}
let loginDetails
let token

beforeEach(async()=>{
  //1.first deelete all users in test_db:

  await User.deleteMany({})
  await Blog.deleteMany({})
  await api.post('/api/users')
  .send(newUser)
  .expect(201)

  //2.make user login:
  const credentials={
     "username":"dummyUser",
  "password":"dummy123",

  }
    loginDetails=await api.post('/api/login')
  .send(credentials)
  .expect(201)
//3. extract token from the payload [liekcopyingin rest client]
 token=loginDetails.body.token

})


test('return all blogs',async()=>{
   const newBlog=
  {
  "title": "testing blog ",
  "author": "jane",
  "url": "idk",
  "likes": 5,
  "userId":loginDetails.body.id
  }
 
await api.post('/api/blogs')
  .send(newBlog)
  .set('Authorization',`Bearer ${token}`)
  .expect(201)

    const response=await api.get('/api/blogs')
    .expect(200)
    .expect('Content-Type',/application\/json/)


  console.log("length",response.body)
    assert.strictEqual(1,response.body.length)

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

test('likes defaulting to 0',async()=>{
   const newBlog=
  {
  "title": "testing blog ",
  "author": "jane",
  "url": "idk",
  "userId":loginDetails.body.id
  }
  
   const response=await api.post('/api/blogs')
  .send(newBlog)
  .set('Authorization',`Bearer ${token}`)
  .expect(201)
  .expect('Content-Type',/application\/json/)

  assert.strictEqual(response.body.likes,0)

})

test('missing url,title',async()=>{
  const newBlog=
  {
  
  "author": "jane",
  "likes": "1",
    "userId":loginDetails.body.id
  }

 await api.post('/api/blogs')
  .send(newBlog)
  .set('Authorization',`Bearer ${token}`)
  .expect(400)
})


test('deleting blog',async()=>{
   const newBlog=
  {
  "title": "testing blog ",
  "author": "jane",
  "url": "idk",
  "likes": 5,
  "userId":loginDetails.body.id
  }
 

 const createdBlog=  await api.post('/api/blogs')
  .send(newBlog)
  .set('Authorization',`Bearer ${token}`)
  .expect(201)

    await api.delete(`/api/blogs/${createdBlog.body.id}`)
    .set('Authorization',`Bearer ${token}`)
    .expect(200)

     const updatedBlogs=await api.get('/api/blogs')
    .expect(200)
    .expect('Content-Type',/application\/json/)
    
    assert.strictEqual(0,updatedBlogs.body.length)

})
test('new blog post',async ()=>{
     const newBlog=
  {
  "title": "testing blog ",
  "author": "jane",
  "url": "idk",
  "likes": 5,
  "userId":loginDetails.body.id
  }
 

 const createdBlog=  await api.post('/api/blogs')
  .send(newBlog)
  .set('Authorization',`Bearer ${token}`)
  .expect(201)

  await api.post('/api/blogs')
  .send(newBlog)
  .expect(401)

  const updatedBlogs=await api.get('/api/blogs')
                        .expect(200)
  const blogIds=updatedBlogs.body.map(b=>b.id)
  const newBlogExists=blogIds.includes(createdBlog.body.id)
  assert.strictEqual(newBlogExists,true)

})



test('updating blog',async()=>{
const newBlog=
  {
  "title": "testing blog ",
  "author": "jane",
  "url": "idk",
  "likes": 5,
  "userId":loginDetails.body.id
  }
 

 const createdBlog=  await api.post('/api/blogs')
  .send(newBlog)
  .set('Authorization',`Bearer ${token}`)
  .expect(201)

    const BlogToupdate=
    { "title": "changed x",
    "author": "ali",
    "url": "xyz",
    "likes": 33}

    const updatedBlog=await api.put(`/api/blogs/${createdBlog.body.id}`)
    .send(BlogToupdate)
   .set('Authorization',`Bearer ${token}`)
    .expect(200)


    assert.strictEqual(updatedBlog.body.id, createdBlog.body.id)
  assert.strictEqual(updatedBlog.body.title, BlogToupdate.title)
  assert.strictEqual(updatedBlog.body.author, BlogToupdate.author)
  assert.strictEqual(updatedBlog.body.url, BlogToupdate.url)
  assert.strictEqual(updatedBlog.body.likes, BlogToupdate.likes)
 

  

})

after(async()=>{
    await mongoose.connection.close()
})