const express=require("express");
const app=express();
const router = express.Router();
const {createHmac,randomBytes}=require("crypto"); //build in package
const {setUser,getUser}=require("../service/auth.js")

const User=require("../models/user.js");



router.post('/signup',async (req,res)=>{

  const { name, email, password, board, class: userClass, preparingFor } = req.body;

  const user=await User.create({name, email, password, board, class: userClass, preparingFor});
  console.log(user);

  if(user){
    return res.status(201).json({ message: "User created", user });

  }

   
  return res.status(500).json({ message: "Internal server error", error: err.message }); 


})



router.post('/login',async (req,res)=>{

  const {email,password}=req.body; //login data


  
  const user=await User.findOne({email});//seacrh user corresponding to email

       
  //if user is invalid again render login page
  if(!user){

   return res.json({success: false,error: "Invalid Email"});

  } 

  //NOTE : hashedPassword atual paasword me convert nhi kar sakte


  const salt=user.salt;//sal5t of user

  const hashedPassword=createHmac("sha256",salt).update(password).digest("hex");  //hash  the loginpasssword

  if(hashedPassword!=user.password){  


   return res.json({success: false,error: "Invalid password"});

  }



  //if user is available hai (VALID HAI), create a  token 

  const token =setUser(user);

  res.user=user;

  res.cookie("uid",token);   //cookie named uid  ke under token daalo

  
 return res.json({success: true,message: "Login successful"});  //authenticate



})





router.get('/logout',  (req, res) => {
   
  res.clearCookie("uid", {
    httpOnly: true,
    sameSite: "Lax",
    secure: false, // only for HTTPS
  });
  return res.status(200).json({ success:true,message: 'Logged out successfully' });
 /*
  200 OK
  “The request has succeeded.”
  */
});


router.get('/getuser',async(req,res)=>{

  console.log("Inside getuser");


 
  const token=req.cookies?.uid;

  const user= await getUser(token);

  console.log("User from token:", user);

  return res.json({user:user});

})



module.exports=router;