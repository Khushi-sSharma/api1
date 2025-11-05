
const database = require('../database/db')



const login = async (req, res) => {

    
    try 
    {
        console.log(req.body)


        const db = await database();
        const collection = db.collection('register');
        const user = await collection.findOne({ user: req.body.user });
      

        if (user)
        {
              if (user.password === req.body.password)
            {

                console.log("Login successful !!....")
                res.send({
                    "status": "Login successfully......",
                    "statuscode": 200,
                    "data": user
                })
            }
             else
            {
                console.log("Invalid password!")
                res.send({
                    "status": "oops password did not match, please check your password....",
                    "statuscode": 401,

                })
            }
        }
        else 
        {
            console.log("User Not found!")
            res.send({
                "status": "oops user does not exist , please check your username....",
                "statuscode": 404,
            })
        }
    }
    catch (err)
    {
        res.send(err)
    }

}

module.exports = { login }