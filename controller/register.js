
const database = require('../database/db')



const insertUser = async (req, res) => {
     try
      {
          console.log(req.body)

          const db = await database();
          const collection = db.collection('register');
          const result = await collection.insertOne(req.body);

          if (result.acknowledged == true) 
          {
               res.send({
                    "status": "Data inserted successfully......",
                    "statuscode": 200,

                    "data": result
               })
          }
          else
         {
               res.send({
                    "status": "oops some issue occur, please try again....",
                    "statuscode": 400,

               })
          }
     }

      catch (err)
    {
          res.send(err)
    }

}
module.exports = { insertUser }