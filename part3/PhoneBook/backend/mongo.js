import mongoose from 'mongoose'

const password=process.argv[2]


const id_input=process.argv[3]
const name_input=process.argv[4]
const number_input=process.argv[5]


const mongo_uri=`mongodb+srv://testing:${password}@cluster0.dyqrfsi.mongodb.net/`

const noteSchema=mongoose.Schema({ 
    "name":String,
    "number":Number
})
const Note=new mongoose.model('Note',noteSchema)
//-----------------------------finaly connects:-----------------------
    mongoose.connect(mongo_uri,{'family':4})
    .then( ()=>{


    if(process.argv.length<=3){
        return Note.find({}).then(res=>{ //return!!!!!!keyword bcs .then is chained to it and then is a promise, hence need a closure to execute remiaing
            res.forEach(n=>{
                console.log(n)
            })
        })
    }else{
        console.log("len:",process.argv.length)
        const note=new Note({
        "id":id_input,
        "name":name_input,
        "number":number_input
    })                              
     return note.save().then(result=>{
        console.log("done...")
    })
    }
    }

    ).catch(err=>{
        console.log("error:",err)
    }).finally(()=>{
        mongoose.connection.close();
    }
    )




    
