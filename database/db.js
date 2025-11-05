const { MongoClient } = require('mongodb');
 const url = 'mongodb+srv://khushi:khushi1234@student.lfwvm0p.mongodb.net/'; 
//  const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

let db;
async function main() {
  try {
    await client.connect();
    console.log('✅Connected to MongoDB');
      // db = client.db('local');
      db = client.db('khushiDB');
      return db;
  }
   catch (err) {
    console.error(' Error connecting to MongoDB:', err);
  }

  }

  module.exports=main