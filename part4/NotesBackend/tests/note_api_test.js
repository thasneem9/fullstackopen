import {test,after} from 'node:test'
import assert  from 'node:assert'
import mongoose from 'mongoose'


import supertest from 'supertest'
import app from '../app.js'



const api=supertest(app)


test('getting notes',async()=>{
    await api.get('/api/notes').expect(200).expect('Content-Type',/application\/json/)

})

test('seeing if ALL notes r returned',async()=>{
    const response=await api.get('/api/notes')
    assert.deepStrictEqual(response.body.length,2)
})

//checking  particular note
test('checking specific note',async()=>{
    const response=await api.get('/api/notes')

    const contentsArray=response.body.map(n=>n.content)
    const noteExists=contentsArray.includes('i like tea')
    assert.strictEqual(noteExists,true)

})
after(async()=>{
    await mongoose.connection.close()
})