//server :

const express=require("express");
const { ConnectToMongoDB } = require("./dbConnection/connection");
const path=require("path");
const dotenv=require('dotenv')
const checkAuthenticatedOrNOt=require("./middlewares/auth")
const cors = require("cors"); // ✅ 1. Import cors
const cookieParser = require("cookie-parser");



const userRoute= require("./routes/user");
const apiRoute= require("./routes/api");
const ThreadRoute= require("./routes/thread");


const app=express();
app.use(cookieParser());

const port=3003;



app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json()); // To parse JSON bodies
app.use(express.urlencoded({ extended: true })) 




//connect mongodb

ConnectToMongoDB(); 


app.get("/check-auth", checkAuthenticatedOrNOt, (req, res) => {
  return res.json({ success: true, user: req.user });
});




// ✅ Now every route checks authnn //check whether logged in or not (so iflogged in directly dashboard else landing page)

app.use('/user',userRoute);
app.use('/api',apiRoute); //gemini
app.use('/threads',checkAuthenticatedOrNOt,ThreadRoute);



/*
app.use(express.static(path.join(__dirname, "../frontend/vite-project/dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/vite-project/dist/index.html"));
});
*/






app.listen(port,()=>{
  console.log(`Server started on port ${port}`);
})



/*

🔹 Static Pages
📌 What they are:
Pages that are pre-built and don't change unless you manually.

Ex :landing pages

2)Dynamic : changes by user data =>  Ex : Dashboard


*/