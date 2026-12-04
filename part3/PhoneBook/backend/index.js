import express from 'express'
import persons from './persons.js'
import morgan from 'morgan'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config();
const app=express()

app.use(express.static('dist'))
//app.use(cors())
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



app.get('/api/persons',(request,response)=>{
      console.log("sending...",persons)
response.send(persons)
})


app.get('/api/persons/info',(request,response)=>{
      response.send(`<h1>Phone Book has ${persons.length} Entries</h1>`)

})

app.get('/api/persons/:id',(request,response)=>{
      const id=request.params.id
      console.log("id:",id)
      const p=persons.filter(p=>p.id==id)
      console.log("p:",p)
      if(p.length==0){
            response.status(404).json({'error':'not found'})
      }
      response.send(p)

})

app.delete('/api/persons/:id',(request,response)=>{
      const id=request.params.id
      console.log("id:",id)
      //reset persons
      const updatedNotes=persons.filter(p=>p.id!=id)

      console.log('updatedNotes:',updatedNotes)
      response.send(updatedNotes)
})

app.post('/api/persons',(request,response)=>{
      const newPerson=request.body
     
      const personExists=persons.find(p=>p.name==newPerson.name||p.number==newPerson.number)
      if(!newPerson.number || !newPerson.number){
            response.status(400).json({'error':'name numb cant be empty'})
      }else if(personExists){
            response.status(400).json({'error':'person already exists'})

      }else{
      console.log(newPerson)
      persons.push(newPerson)

      
      response.send(persons)
      }


})


app.listen(PORT,()=>{
      console.log("app listening on port 3001")
})


console.log("hii")
