const mongoose=require("mongoose");
require("dotenv").config();



async function ConnectToMongoDB(){
  
  await mongoose.connect(process.env.MONGO_URL)
  .then(()=>console.log("MongoDB Conncted"))// if sucesful
  .catch((err)=>console.log("MongoDB  Connction ERR",err));  //else
  
  
  }

  module.exports={ConnectToMongoDB};


/*A mongodb atlas cluster can have many dbs which are not connected to each other

ex:

For an e-learning platform:

studentsDB

coursesDB

paymentsDB


*/