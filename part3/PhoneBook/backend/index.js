import express from 'express'
import persons from './persons.js'
import morgan from 'morgan'
import cors from 'cors'
import dotenv from 'dotenv'

import Person from './models/person.js'

dotenv.config();
const app=express()

//app.use(express.static('dist'))
app.use(cors())
app.use(express.json())

const PORT=process.env.PORT 

morgan.token('type',(req, res)=>{
      if(req.method==="POST"){
       return JSON.stringify(req.body)
      }else{
            return ""
      }
       })

app.use(morgan(':method :url :status :response-time[digits] :type'))



app.get('/api/persons',(request,response)=>{ // console.log("sending...",persons) response.send(persons)

      Person.find({}).then(res=>{
            console.log("fetched persons:",res)
            response.json(res)
      }).catch(err=>console.log("error fetching persons:",err))
})

//to be refractored
app.get('/api/persons/info',(request,response)=>{
      response.send(`<h1>Phone Book has ${persons.length} Entries</h1>`)

})

app.get('/api/persons/:idx',(request,response)=>{
    
      const id=request.params.idx
      console.log("id:",id)
     const person=Person.findById(id).then(result=>{
      console.log("found id person:",result)
      response.json(result)

     }).catch(err=>console.log("err fetching id",err))

})

app.delete('/api/persons/:id',(request,response)=>{
      const id=request.params.id
      console.log("id:",id)
     Person.findByIdAndDelete(id).then(
      deletedPerson=>console.log("deleted:",deletedPerson)
     )
})

app.post('/api/persons',(request,response)=>{

     const newPerson= new Person({
      "name":request.body.name,
      "number":request.body.number
     })

     newPerson.save().then(res=>{
      console.log("sending:",res)
      response.json(res)
     }).catch(err=>console.log("error fetching persons:",err))



})


app.listen(PORT,()=>{
      console.log("app listening on port 3001")
})


console.log("hii")
