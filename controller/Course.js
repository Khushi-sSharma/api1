const clist=require('../Courses.json');
const database=require('../database/db')
const getCourse=async(req,res)=> 
{
    try{
         const db=await database();
         const collection = db.collection('course');
         const result = await collection.find().toArray();
        res.send(result);
        
    }
    catch(err)
    {
        res.send(err)
    }
 
}
const insertCourse=async(req,res)=>
{
    try{
         const db=await database();
         const collection = db.collection('course');
         const result = await collection.insertOne(req.body);
       console.log(req.body)
     const newdata=req.body ;
    //  clist.push(newdata)
    if(result.acknowledged){
     res.send({
         "status":"Data inserted successfully......",
         "statuscode":200,
        // "data":req.body  //used to get sent in the body of the request (mainly used for PUT,POST)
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

const updateCourse=async(req,res)=>
{
    try{
    //    clist.push(req.body)
        console.log(req.params.name)
         const db=await database();
         const collection = db.collection('course');
         const result = await collection.updateOne({name:req.query.name},{$set:req.body});
         if(result.acknowledged==true)
     {
     res.send({
         "status":"Data updated successfully......",
         "statuscode":200,
        // "data":req.body  //used to get sent in the body of the request (mainly used for PUT,POST)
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

const deleteCourse=(req,res)=>
{
    try{
       clist.push(req.body)
        console.log(clist)
     res.send({
         "status":"Data deleted successfully......",
         "statuscode":200,
        // "data":req.body  //used to get sent in the body of the request (mainly used for PUT,POST)
          "data":req.params.id 
     })
     }
     catch(err)
     {

     }
 
}
module.exports={getCourse,insertCourse,updateCourse,deleteCourse}