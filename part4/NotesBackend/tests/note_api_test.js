import {test,after,beforeEach} from 'node:test'
import assert  from 'node:assert'
import mongoose from 'mongoose'



import supertest from 'supertest'
import app from '../app.js'
import Note from '../models/note.js'



const api=supertest(app)
const initialNotes=[
{
    "title":"my first testdata",
    "content":"i like coffee",
    "imp":false

},

{
    "title":"my second testdata",
    "content":"i like tea",
    "imp":true

}

]
beforeEach(async()=>{
    await Note.deleteMany({})
    await Note.insertMany(initialNotes)
})

test('getting notes',async()=>{
    await api.get('/api/notes').expect(200).expect('Content-Type',/application\/json/)

})


test('seeing if ALL notes r returned',async()=>{
    const response=await api.get('/api/notes')
    assert.deepStrictEqual(response.body.length,initialNotes.length)
})

//checking  particular note
test('checking specific note',async()=>{
    const response=await api.get('/api/notes')

    const contentsArray=response.body.map(n=>n.content)
    const noteExists=contentsArray.includes('i like tea')
    assert.strictEqual(noteExists,true)

})

test('adding new note',async()=>{
    const currLen=initialNotes.length
    const newNote={
    "title":"third data",
    "content":"abcdefgh ijk lorem i psum",
    "imp":true
    }
    //test post api itself----------
    api.post('/api/notes')
    await api.post('/api/notes') 
    .send(newNote)
    .expect(201)
    .expect('Content-Type',/application\/json/)
    //fetch updated notes----------------------------------------------------
    const response=await api.get('/api/notes')

    //test new content exists--------------------------------------------------
    const contents=response.body.map(n=>n.content)
    const exists=contents.includes(newNote.content)

    assert.strictEqual(true,exists)
    assert.strictEqual(contents.length,currLen+1)

})

test.only('note without content is not saved',async()=>{
    const newNote={
        "title":"sample title abc",
        "content":null,
        "imp":"false"
    }
    await api.post('/api/notes')
    .send(newNote)
    .expect(400)
    //fetch notes
    const response=await api.get('/api/notes')

    assert.strictEqual(initialNotes.length,response.body.length)

})
after(async()=>{
    await mongoose.connection.close()
})