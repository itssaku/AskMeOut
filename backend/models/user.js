const {createHmac,randomBytes}=require("crypto"); //build in package
const  mongoose=require('mongoose');

const UserSchema=new mongoose.Schema({

  name: {

    type:String, 
    required:true,

  },

  email:{
    type:String, 
    required:true,
    unique:true,

  },
  salt:{   //for hashing password this is req

    type:String, 

  },



  board:{
    type:String, 
    required:true,
    enum: ["cbse", "icse", "state", "ib"],    

  },

  
  class:{
    type:String, 
    enum: ["9", "10", "11", "12"],
    required:true,
    

  },

  preparingFor: {
    type: [String], // e.g., ["JEE", "NEET"], arr of strings
    default: [],
  },

  password:{

    type:String, 
    required:true,


  },

  profileImageUrl:{

    type:String,
    default:  "/assets/ProfilePhotoDefault.png",//if no profile photo added by user//

  },

  role:{

    type:String, 
    enum :["student", "admin","mentor"], //role can be either user or admin
    default:"student",


  }

},{timestamps: true});



//save karne se pehle do this:Hashing the password:  This is a Mongoose middleware that runs before saving a user document.

UserSchema.pre("save",function(next){

  const user=this;//this is pointing to curr user

  if(!user.isModified("password"))  return; //if user password is not modified  then return

  //if user passssword is modified

  //encrypt the passsword

  const salt= randomBytes(16).toString();  //secret key for hashing (We are creating randomBytes and converting to string)
  const hashedPassword=createHmac("sha256",salt).update(user.password).digest("hex");  //update the password and ive it in hex form

  /*
  createHmac("sha256", salt): Creates a HMAC hash function using SHA-256 and the generated salt.

.update(user.password): Feeds the original password into the hashing function.

.digest("hex"): Produces the final hashed password as a hexadecimal string.

*/

  this.salt=salt;
  this.password=hashedPassword;
  
  next();// This tells Mongoose to proceed with the actual save operation after password encryption is done.


});


const User=mongoose.model("user",UserSchema);//user named table or collection is created is created

module.exports=User;


