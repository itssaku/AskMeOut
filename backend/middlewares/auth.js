const {getUser}=require("../service/auth.js")



//middleware function
function  checkAuthenticatedOrNOt(req,res,next){

  //check whether log in or not (check cookies)

  const token=req.cookies?.uid;
  

  if(!token){

    return res.status(401).json({success: false,message: "Not authenticated or logged in"});
    //But you’re returning a successful 200 response, so .then() always runs, even when the token is invalid or missing.
    //401 : unathorized access 


    //NOTE :always use status codes


  }


  //take out user from token

  const user=getUser(token);

  if(!user){

    return res.status(401).json({success: false,message: "Not authenticated or logged in"});

  }
  console.log("Inside authentication middleware");

  req.user=user;
  console.log("Coming out of  authentication middleware");
  next();



  }


  module.exports= checkAuthenticatedOrNOt;