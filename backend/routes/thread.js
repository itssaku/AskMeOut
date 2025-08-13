const express=require("express");
const app=express();
const router = express.Router();
const Thread = require("../models/Thread.js");
const path=require("path")

const { execFile } = require("child_process");  //This lets Node.js run external programs (like your Python script= ML script ) as a separate process.

function getSubjectFromML(question) {
  return new Promise((resolve, reject) => {

    execFile("python", [path.join(__dirname, "../ml/predict_subject.py"), question],  
    { cwd: path.join(__dirname, "../ml") }, // ✅ set working directory  , change it to ml now
    (error, stdout, stderr) => {    
      console.log("STDOUT:", stdout);
      console.log("STDERR:", stderr);
      if (error) {
        console.error("ExecFile Error:", error);
        return reject(error);
      }
      try {
        const result = JSON.parse(stdout);
        resolve(result.subject);
      } catch (err) {
        console.error("JSON Parse Error:", err);
        reject(err);
      }
    });
    
  });
}

/*

function extractTextFromImage(image) {
  return new Promise((resolve, reject) => {

    execFile("python", [path.join(__dirname, "../ml/predict_subject.py"), image],  
    { cwd: path.join(__dirname, "../ml") }, // ✅ set working directory  , change it to ml now
    (error, stdout, stderr) => {    
      console.log("STDOUT:", stdout);
      console.log("STDERR:", stderr);
      if (error) {
        console.error("ExecFile Error:", error);
        return reject(error);
      }
      try {
        const result = JSON.parse(stdout);
        resolve(result.subject);
      } catch (err) {
        console.error("JSON Parse Error:", err);
        reject(err);
      }
    });
    
  });
}
*/
function extractTextFromImage(image) {
  return new Promise((resolve, reject) => {
    execFile(
      "python",
      [path.join(__dirname, "../ml/predict_subject.py"), image],
      { cwd: path.join(__dirname, "../ml") },
      (error, stdout, stderr) => {
        console.log("STDOUT:", stdout);
        console.log("STDERR:", stderr);
        if (error) {
          console.error("ExecFile Error:", error);
          return reject(error);
        }
        try {
          const result = JSON.parse(stdout);
          // Check if extracted_text exists, else fallback to subject
          if (result.extracted_text !== undefined) {
            resolve(result.extracted_text);
          } else if (result.subject !== undefined) {
            resolve(result.subject);
          } else {
            reject(new Error("No extracted_text or subject in response"));
          }
        } catch (err) {
          console.error("JSON Parse Error:", err);
          reject(err);
        }
      }
    );
  });
}




router.post('/addthreads',async (req,res)=>{


  const {userId,
    title,
    subject,
    lastMessage,
    messages}=req.body;

    try{

  const thread= await Thread.create({
    userId,
    title: req.body.title || "New Doubt",
    subject: req.body.subject||"General",
    lastMessage,
    messages

  })


  return res.status(201).json(thread);

}


  catch (error) {
    return res.status(500).json({ error: error.message });
  }


  

})


router.post("/:id/addmessages", async (req, res) => {

  const { id, type,
    content,
    image,localImagePath}=req.body;  //image : path of permanent storage i.e.  cloudnary when u have to show it (u can take from it),  localImagePath : onbrowser for shoort time  : so its easier for processing image i.e. ocr and all that (we cansendthis path directly =>no need to download from cloudhere)

    console.log("In thread messages");
    

    try {
      const thread = await Thread.findById(req.params.id);

      if (thread.messages.length === 0) { //this is the first message



        thread.title=content.substring(0,27);
    


        try{


          if(content.trim() && !image){  //no image

            console.log('Now  going to predict subject for text only');
    


          const predicted_subject=await getSubjectFromML(content);

          console.log('Predicted subject');
  
          thread.subject =predicted_subject;

           await thread.save();
          }

          else  if(content.trim()  &&  image){//image is there 
            
            console.log('Now  going to predict subject for image');
    
            console.log(' Extracting from image');

            let newContent=await extractTextFromImage(image);   //pass cloudnary path
            console.log('Extracted');

            newContent=content+newContent;

            console.log('New content');



            console.log(newContent);

            const predicted_subject=await getSubjectFromML(newContent);
  
            thread.subject =predicted_subject;
  
             await thread.save();


          }
    


        }

        catch (error) {
          console.log("Subject err");
          return res.status(500).json({ error: error.message });
        }

      }


   
     
      if (!thread) {
        return res.status(404).json({ error: "Thread not found" });
      }
  
      thread.messages.push(req.body);
      thread.lastMessage = req.body.text;
  
  
      await thread.save();
      return res.status(200).json(thread);
    } 
    catch (error) {
      return res.status(500).json({ error: error.message });
    }




})

// routes/threadRoutes.js
router.get("/:id/allthreads", async (req, res) => {  //dynamic routing
  try {
    const threads = await Thread.find({ userId: req.params.id })
      .sort({ timestamp: -1 }); // latest first

      console.log("Threads   in get all threads for a user ",threads);
    res.json(threads);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});





module.exports=router;