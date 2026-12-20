import {test,after,beforeEach} from 'node:test'
import assert from 'node:assert'
import app from '../app.js'
import supertest from 'supertest'

const api=supertest(app)


test('invalid user rejected',async()=>{
    const newUser={
    "username": "abc",
    "name": "jane",
    "password": "1"
  }
const response=api.post('/api/users/')
.send(newUser)
.expect(400)

})