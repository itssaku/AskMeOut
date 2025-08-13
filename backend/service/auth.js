const jwt=require("jsonwebtoken");
const secret="$1243467&";

const User=require("../models/user.js")


function setUser(user){

  //creates token with user

  //token is created by signing user data with secret key

  //payload is user data= placee all data of user that  will require after login =lets take all data
  
  payload={
    _id: user._id,  // ✅ include th
  name: user.name, email: user.email,
  board: user.board, class: user.class,
  preparingFor: user.preparingFor,profileImageUrl: user.profileImageUrl,

  role:user.role,
  }

 const token=jwt.sign(payload,secret);

 return token;

}


async function getUser(token) {
  if (!token) return null;

  const user = jwt.verify(token, secret);
  const userx = await User.findById(user._id);
  return userx;
}

module.exports={
  setUser,getUser,
}