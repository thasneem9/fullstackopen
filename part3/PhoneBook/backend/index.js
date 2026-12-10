import express, { request, response } from 'express'
import persons from './persons.js'
import morgan from 'morgan'
import cors from 'cors'
import dotenv from 'dotenv'

import Person from './models/person.js'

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



app.get('/api/persons',(request,response,next)=>{ // console.log("sending...",persons) response.send(persons)

      Person.find({}).then(res=>{
            console.log("fetched persons:",res)
            response.json(res)
      }).catch(error=>next(error))
})

//to be refractored
app.get('/api/persons/info',(request,response,next)=>{
      const persons=Person.countDocuments({}).then(count=>{
            response.json({'count':count})
      }).catch(error=>next(error))


})

app.get('/api/persons/:idx',(request,response,next)=>{
    
      const id=request.params.idx
      console.log("id:",id)   
     const person=Person.findById(id).then(result=>{
      console.log("found id person:",result)
      response.json(result)

     }).catch(error=>next(error))

})


app.delete('/api/persons/:id',(request,response,next)=>{
      const id=request.params.id
     Person.findByIdAndDelete(id)
     .then( deletedPerson=>{
      console.log("deleted:",deletedPerson)
      response.send(deletedPerson)
     }
     ).catch(error=>next(error))
})
app.put('/api/persons',(request,response,next)=>{
      //update mongodb database with give personon'snnumber
      Person.findOneAndUpdate(
            {'name':request.body.name},
            {'number':request.body.number},
            {new:true,runValidators:true}
      ).then(result=>{
            response.send(result)
      }).catch(error=>next(error))

})

app.post('/api/persons',(request,response,next)=>{

     const newPerson= new Person({
      "name":request.body.name,
      "number":request.body.number
     })

     newPerson.save().then(res=>{
      console.log("sending:",res)
      response.json(res)
     }).catch(error=>next(error))



})
//after all routes and midlwares:
const errorHandler=(error,request,response,next)=>{
      
      if(error.name==='CastError'){
            
            return response.status(400).json({error:'malformatted id'}) //dont forget return!
      }else if(error.name==='ValidationError'){
            return response.status(400).json({"error":error.message})
      }
      next(error) //if other errorhandelrs defined ...
      

}

app.use(errorHandler)

app.listen(PORT,()=>{
      console.log("app listening on port 3001")
})



