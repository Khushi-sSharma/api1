const express=require('express');
const app=express();
const port=3000;
//const slist=require('./data.json');
const fs = require('fs').promises;
let slist=[]

app.use(express.json());

//Get API
app.get('/getData',async(req,res)=> 
{
    // res.send(slist);

     const data = await fs.readFile('data.json', 'utf8');
    res.send(JSON.parse(data));
})

app.use(express.json());

//Insert API
 app.post('/insertData',async (req,res)=>
 {    console.log(req.body)

     const newdata=req.body ;
     
    if (!newdata || Object.keys(newdata).length === 0) {
         return res.send({ 
             status: "Failed! Empty body not allowed",
             statuscode: 400
         });
     }
      const data = await fs.readFile('data.json', 'utf8');
     const slist = JSON.parse(data);
     slist.push(newdata);
     await fs.writeFile('data.json', JSON.stringify(slist, null, 2), 'utf8');
     res.send({
         "status":"Data inserted successfully......",
         "statuscode":200,
        // "data":req.body  //used to get sent in the body of the request (mainly used for PUT,POST)
              data:newdata
     })
 })
 

//by doing this the existing data will overwritten by the new data 
// app.post('/insertData',async (req,res)=>
//     {
//     try{
//         slist.push(req.body)
//         console.log(slist)
//         await fs.writeFile('data.json', JSON.stringify(slist, null, 2), 'utf8');
//         res.send({
//             "status":"data is inserted sucessfully",
//             "statuscode":200,
//             "data":slist
//         });
//       console.log('data is inserted sucessfully');
//     }
//     catch(err){
//        console.error("error writing files:",err)
//     }
// })

//Update API
app.put('/updateData',(req,res)=>
{    console.log(req.body)
    res.send({
        "status":"Data updated successfully........",
        "statuscode":200,
        "data":req.query.name //used to get data from the query string (part after ? in the URL)
    })
})


//Delete API
app.delete('/deleteData/:name',(req,res)=>
{    console.log(req.body)
   // console.log(res.params); //{name:'khushi'}  params are part of the URL path(after /) Defined with : in the route
   // console.log(req.params.name); //khushi
    res.send({
        "status":"Data deleted successfully........",
        "statuscode":200,
         "data":req.params.name //used to get values from the URL (/deleteData/:name so anything that we write after the deleteData/... is hold in name )
    })
})
app.listen(port,()=>
{
    console.log(`server is running on http://localhost:${port}`)
})