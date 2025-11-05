const slist=require('../student.json');
const database=require('../database/db')
const  getStudent=async (req,res)=> 
{
    try{
        const db=await database();
         const collection = db.collection('student');
         const result = await collection.find().toArray();
        res.send(result);
    }
    catch(err)
    {
        res.send(err)
    }
 
}
const insertStudent=async(req,res)=>
{
    try{
       console.log(req.body)
     const newdata=req.body ;
      const db=await database();
         const collection = db.collection('student');
         const result = await collection.insertOne(req.body);
     //slist.push(newdata)
     if(result.acknowledged==true)
     {
     res.send({
         "status":"Data inserted successfully......",
         "statuscode":200,
        // "data":req.body  //used to get sent in the body of the request (mainly used for PUT,POST)
          "data":result
     })
    }
    else{
         res.send({
         "status":"oops some issue occur, please try again....",
         "statuscode":400,
        
     })
    }
     }
     catch(err)
     {
          res.send(err)
     }
 
}
const { ObjectId } = require('mongodb');
const updateStudent=async(req,res)=>
{
    try{
    const id = req.params.id;
        console.log(req.params.name);
          const db=await database();
         const collection = db.collection('student');
         const result = await collection.updateOne({_id:new ObjectId(id)},{$set:req.body});
         if(result.acknowledged==true)
     {
     res.send({
         "status":"Data updated successfully......",
         "statuscode":200,
        // "data":req.body  //used to get sent in the body of the request (mainly used for PUT,POST)
        //   "data":req.params.name
        "data":result
     })
    
     }
     else{
         res.send({
         "status":"opps something went wrong......",
         "statuscode":400,
        
     })
    }
}
     catch(err)
     {
         res.send(err)
     }
    
}

const deleteStudent=async(req,res)=>
{
    try{
        //  const name = req.params.name;
         const id = req.params.id;
        const db=await database();
         const collection = db.collection('student');
         const result = await collection.deleteOne({  _id: new ObjectId(id)  });

    //    slist.push(req.body)
    //     console.log(slist)

     res.send({
         "status":"Data deleted successfully......",
         "statuscode":200,
        // "data":req.body  //used to get sent in the body of the request (mainly used for PUT,POST)
          "data":name
     })
     }
     catch(err)
     {
        res.send(err)
     }
 
}
module.exports={getStudent,insertStudent,updateStudent,deleteStudent}