const tlist=require('../Teacher.json');
const database=require('../database/db')
const getTeacher=async(req,res)=> 
{
    try{
         const db=await database();
         const collection = db.collection('teacher');
         const result = await collection.find().toArray();
        res.send(result);
    }
    catch(err)
    {
        res.send(err)
    }
 
}
const insertTeacher=async(req,res)=>
{
    try{
         const db=await database();
         const collection = db.collection('teacher');
         const result = await collection.find().toArray();
        res.send(result);
       console.log(req.body)
     const newdata=req.body ;
    //  tlist.push(newdata)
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

const updateTeacher=async(req,res)=>
{
    try{
    //    tlist.push(req.body)
        console.log(req.params.name)
        const db=await database();
         const collection = db.collection('teacher');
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

const deleteTeacher=(req,res)=>
{
    try{
       tlist.push(req.body)
        console.log(tlist)
     res.send({
         "status":"Data deleted successfully......",
         "statuscode":200,
        // "data":req.body  //used to get sent in the body of the request (mainly used for PUT,POST)
          "data":req.params.name 
     })
     }
     catch(err)
     {

     }
 
}
module.exports={getTeacher,insertTeacher,updateTeacher,deleteTeacher}