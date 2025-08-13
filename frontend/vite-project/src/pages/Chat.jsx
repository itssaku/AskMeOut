import { useState, useRef } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import { ScrollArea } from "../components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import convertImageToBase64  from "../../../../backend/utils/imageToBase64.js";
import { useEffect } from "react";


import { normalizeMath } from "../lib/Mathutil.js";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";






import axios from "../lib/axios.js" 


import {
  Brain,
  MessageSquare,
  Camera,
  Mic,
  Send,
  Plus,
  Search,
  Filter,
  ArrowLeft,
  User,
  Calendar,
  Tag,
} from "lucide-react";


/*
async function uploadImageToCloudinary(file) {
  if (!file) {
    console.error("No file selected for upload");
    return null;
  }

  const url = `https://api.cloudinary.com/v1_1/dbtmavf8d/upload`; // replace with your cloud name

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "AskMeDoubt"); // replace with your preset

  try {
    const response = await fetch(url, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (response.ok) {
      // data.secure_url has the uploaded image URL
      return data.secure_url;
    } else {
      console.error("Cloudinary upload failed:", data);
      return null;
    }
  } catch (error) {
    console.error("Error uploading to Cloudinary:", error);
    return null;
  }
}

*/

/*

async function uploadImageToCloudinary(file) {
  if (!file) {
    console.error("No file selected for upload");
    return null;
  }

  const url = "https://api.cloudinary.com/v1_1/dbtmavf8d/upload";

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "AskMeDoubt");

  try {
    const response = await fetch(url, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Cloudinary upload failed:", JSON.stringify(data, null, 2));
      return null;
    }

    return data.secure_url;
  } catch (error) {
    console.error("Error uploading to Cloudinary:", error);
    return null;
  }
}

*/

async function uploadImageToCloudinary(file) {
  if (!file) {
    console.error("No file selected for upload");
    return null;
  }

  const url = "https://api.cloudinary.com/v1_1/dbtmavf8d/upload";
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "AskMeDoubt");

  try {
    const response = await fetch(url, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    console.log("Cloudinary response:", data); // 👈 Check the exact response

    if (!response.ok) {
      console.error("Cloudinary upload failed:", data);
      return null;
    }

    if (!data.secure_url) {
      console.error("No secure_url returned by Cloudinary!");
      return null;
    }

    return data.secure_url;
  } catch (error) {
    console.error("Error uploading to Cloudinary:", error);
    return null;
  }
}



let baseTo64;

let mimeType;

// Message interface
const Chat = () => {
  const [currentThread, setCurrentThread] = useState(null);
  const [message, setMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [uploadedImage, setUploadedImage] = useState(null);  //image file

  //whenever any state  changes re rendering takes place - see down diff between re rendering and reload?
  

  // Sample threads (mock data)
  /*
  const [threads, setThreads] = useState([
    {
      id: "1",
      title: "Projectile Motion Question",
      subject: "Physics",
      lastMessage: "Here's the solution for the projectile motion problem...",
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      messages: [
        {
          id: "1",
          type: "user",
          content: "Can you help me solve this projectile motion problem?",
          timestamp: new Date(Date.now() - 1000 * 60 * 31),
        },
        {
          id: "2",
          type: "ai",
          content:
            "I'd be happy to help you with projectile motion! Please share the specific problem or question you're working on.",
          timestamp: new Date(Date.now() - 1000 * 60 * 30),
        },
      ],
    },
    {
      id: "2",
      title: "Organic Chemistry Reactions",
      subject: "Chemistry",
      lastMessage: "The mechanism involves nucleophilic substitution...",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      messages: [
        {
          id: "1",
          type: "user",
          content: "What's the mechanism for SN2 reactions?",
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
        },
      ],
    },
  ]);
  
  */

  const [threads, setThreads] = useState([])


  useEffect(() => {
    const fetchThreads = async () => {
      try {
        // 1. Get logged-in user
        const resUser = await axios.get("/user/getuser", { withCredentials: true });
        const user = resUser.data.user;
        console.log(user);
  
        // 2. Fetch threads for that user
        const resThreads = await axios.get(`/threads/${user._id}/allthreads`, { withCredentials: true });

      
        setThreads(resThreads.data);

     
      } catch (error) {
        console.error("Error fetching threads:", error);
      }
    };
  
    fetchThreads();
  }, []); //runs only on first render

  const fileInputRef = useRef(null);

  const filteredThreads = threads.filter((thread) => {
    const matchesSearch =
      thread.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thread.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject =
      selectedSubject === "all" || thread.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const currentThreadData = threads.find((t) => t.id === currentThread);

  // Start a new chat thread
  const startNewChat = async () => {

    const res = await axios.get("/user/getuser", { withCredentials: true });



const user = res.data.user; // ✅

console.log(user);
   

    
  

    try {
      const res = await axios.post("/threads/addthreads", {
        userId: user._id, // pass te logged-in user's ID
        title: "New Doubt",
        subject: "General",
        lastMessage: "",
        timestamp: new Date(),
        messages: [],
      });
      const newThread = res.data;

      setThreads((prev) => [newThread, ...prev]);
      setCurrentThread(newThread.id);

    }

    catch (error) {
      console.error("Error creating thread:", error);
    }
      
    
   
   
  };

  // Send message and simulate AI response
  const sendMessage = async() => {
    if ((!message.trim() && !uploadedImage) || !currentThread) return;

    let uploadedImageUrl = null;
    let  localImagePath = null;

 
  
if (uploadedImage) {
  uploadedImageUrl  = await uploadImageToCloudinary(uploadedImage);
  

 
}
 

const newMessage = {
  type: "user",
  content: message || "Shared an image",
  timestamp: new Date(),
  image: uploadedImageUrl ,  // **Store the image URL  at cloudnary(permanent storage)
  localImagePath: localImagePath,   //temp img is  stored on browser (for immediate processing after upload)
};

   

  // 1️⃣ Save user message to DB
  await axios.post(`/threads/${currentThread}/addmessages`, newMessage);
  

    let aiAns;
    if(message.trim() &&!uploadedImage){//text-only doubt

      //check the subject of the message 

      

      //const aiAns=await axios.post("/api/AskOnlyTextDoubt",{message:message}, { withCredentials: true }); // ✅ CRITICAL);
      aiAns=await axios.post("api/askText", { message });
      
      
    }

    if(message.trim() &&  uploadedImage  ||  !message.trim()  &&uploadedImage){



       aiAns=await axios.post("/api/askTextImage",{message:message?message: "Explain the ans for the image shared",image:  uploadedImageUrl, mimeType :mimeType}, { withCredentials: true });//when cookies areused

    }

    const raw = aiAns?.data?.answer || "";
const preparedAiAns = normalizeMath(raw); // to the form if it include  mathematical equation make it $ equation form


    


    const aiResponse = {
      id: (Date.now() + 1).toString(),
      type: "ai",
      content:  preparedAiAns|| "Sorry, I couldn't understand.",
      timestamp: new Date(Date.now() + 1000),
    };
    

    // 3️⃣ Save AI message to DB
  const res=await axios.post(`/threads/${currentThread}/addmessages`, aiResponse); //updated threads data 

    setThreads((prev) =>
      prev.map((thread) => {
        if (thread.id === currentThread) {
          const updatedMessages = [...thread.messages, newMessage, aiResponse];
          return {
            ...thread,
            messages: updatedMessages,
            lastMessage: aiResponse.content,
            timestamp: aiResponse.timestamp,
            title: thread.title === "New Doubt"
                ? message.slice(0, 30) + "..."
                : thread.title,
            subject: res.data.subject? res.data.subject :"General",  //whenever state changes re rendering takes place 
          };
        }
        return thread;
      })
    );

    setMessage("");
    setUploadedImage(null);
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();//if file is selected click it so imageUpload is called
  };

  const handleImageUpload =async (event) => {
    const file = event.target.files?.[0];
    if (file) {
     
       baseTo64=await convertImageToBase64(file);//this is asyncronous (wait then go)
       mimeType=file.type;
      setUploadedImage(file);//uploaded image as  file
    }
  };

  
  

  const removeUploadedImage = () => {
    setUploadedImage(null);
  };

  const goBack = () => {
    window.location.href = "/dashboard";
  };


  const handleVoiceInput = () => {
    //This checks if the browser supports the SpeechRecognition API. If not, it tries the WebKit-prefixed version (webkitSpeechRecognition)  api for older Chrome-based browsers, ensuring broader compatibility.
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  
    //if browser doesntsupport speechRecognition then
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }
  
    const recognition = new SpeechRecognition(); //create an instance 
    recognition.lang = "en-US"; //choose the lang

    
    recognition.interimResults = false;  //If true, it gives partial (interim) results while you're still speaking.Here it's set to false, so it waits until you finish speaking and then gives the final result.

    recognition.maxAlternatives = 1;//It tells the browser's speech recognition engine to return only one best match (i.e., the most confident transcription) for what the user said.
  
    recognition.start();//sstart listening
  
    recognition.onstart = () => {
      console.log("Voice recognition started. Speak now...");
    };
  
    //after speech is recognized by browser  then event is triggered
    recognition.onresult = (event) => {
      
      const transcript = event.results[0][0].transcript;  //turns recognized to text

      //  result[0][0] ="vector of vector of guesses, and results[0][0] has the highest probability"(Go down for example)                   ,
      //transcript: gives you the actual recognized text from what the user said.


      setMessage((prev) => prev + " " + transcript); // Append to current message shown on input 
      console.log("Voice input result:", transcript);
    };
  
    recognition.onerror = (event) => {
      console.error("Voice input error:", event.error);
    };
  };
  
  return (
    <div className="h-screen bg-muted flex">
      {/* Sidebar */}
      <div className="w-80 border-r bg-card flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" onClick={goBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center space-x-2">
              <Brain className="h-6 w-6 text-gradient" />
              <span className="font-bold text-gradient">DoubtSolver</span>
            </div>
          </div>

          {/* Start New Chat */}
          <Button
            onClick={startNewChat}
            className="w-full mb-4"
            variant="gradient"
          >
            <Plus className="h-4 w-4 mr-2" />
            Start New Chat
          </Button>

          {/* Search & Subject Filter */}
          <div className="space-y-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search chats..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <select
              className="w-full p-2 border rounded-md bg-background"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              <option value="all">All Subjects</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Biology">Biology</option>
            </select>
          </div>
        </div>



{/* Chat Threads List */}
<ScrollArea className="flex-1 p-4">
  <div className="space-y-2">

    {filteredThreads.map((thread) => {
      const threadId = thread._id; // always use MongoDB _id
      

      return (
        <Card
          key={threadId}
          className={`cursor-pointer transition-all hover:shadow-medium ${
            currentThread === threadId ? "ring-2 ring-primary" : ""
          }`}
          onClick={() => setCurrentThread(threadId)}
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-medium text-sm truncate flex-1">
                {thread.title}
              </h3>
              <span className="text-xs text-muted-foreground ml-2">
                {new Date(thread.timestamp).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                {thread.subject}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-2 truncate">
              {thread.lastMessage}
            </p>
          </CardContent>
        </Card>
      );
    })}
  </div>
</ScrollArea>
</div>





      {/* Main Chat Window */}
      <div className="flex-1 flex flex-col">
        {currentThread ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b bg-card">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-lg font-semibold">
                    {currentThreadData?.title || "New Chat"}
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    {currentThreadData?.subject} • AI Assistant
                  </p>
                </div>
                <Button variant="outline" onClick={startNewChat}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Chat
                </Button>
              </div>
            </div>

           

             {/* Chat Messages */}
             <ScrollArea className="flex-1 p-6">
              <div className="space-y-6 max-w-4xl mx-auto">
                {currentThreadData?.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3 ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    {/* Avatar */}
                    <div className="flex-shrink-0">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className={msg.type === 'ai' ? 'bg-gray-600 text-white' : 'bg-blue-600 text-white'}>
                          {msg.type === 'user' ? <User className="h-4 w-4" /> : <Brain className="h-4 w-4" />}
                        </AvatarFallback>
                      </Avatar>
                    </div>

                    {/* Message Content */}
                    <div className={`flex flex-col max-w-[75%] ${msg.type === 'user' ? 'items-end' : 'items-start'}`}>
                      <div
                        className={`rounded-2xl px-4 py-3 ${
                          msg.type === 'user'
                            ? 'bg-blue-600 text-white rounded-br-sm'
                            : 'bg-white border border-gray-200 rounded-bl-sm shadow-sm'
                        }`}
                      >
                        {/*
                        {msg.images && msg.images.length > 0 && (
                          <div className="grid grid-cols-2 gap-2 mb-3">
                            {msg.images.map((image, index) => (
                              <img 
                                key={index}
                                src={image} 
                                alt={`Uploaded doubt ${index + 1}`} 
                                className="max-w-full h-auto rounded-lg"
                              />
                            ))}
                          </div>
                        )}
                            */}

{msg.image && (
  <div className="mb-3">
    <img 
      src={msg.image} 
      alt="Uploaded doubt" 
      className="max-w-full h-auto rounded-lg"
    />
  </div>
)}

                        <div className={`prose prose-sm max-w-none ${msg.type === 'user' ? 'prose-invert' : 'prose-gray'}`}>

                       
                          <ReactMarkdown 
                      
                            remarkPlugins={[remarkGfm, remarkMath]}
                            rehypePlugins={[rehypeKatex]}
                            
                            components={{
                              p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                              ul: ({ children }) => <ul className="mb-2 pl-4 list-disc">{children}</ul>,
                              ol: ({ children }) => <ol className="mb-2 pl-4 list-decimal">{children}</ol>,
                              li: ({ children }) => <li className="mb-1">{children}</li>,
                              h1: ({ children }) => <h1 className="text-lg font-bold mb-2">{children}</h1>,
                              h2: ({ children }) => <h2 className="text-base font-bold mb-2">{children}</h2>,
                              h3: ({ children }) => <h3 className="text-sm font-bold mb-1">{children}</h3>,
                              code: ({ children, className }) => {
                                const isInline = !className;
                                return isInline ? (
                                  <code className={`px-1 py-0.5 rounded text-xs font-mono ${
                                    msg.type === 'user' 
                                      ? 'bg-white/20 text-white' 
                                      : 'bg-gray-100 text-gray-800'
                                  }`}>
                                    {children}
                                  </code>
                                ) : (
                                  <code className={`block p-2 rounded text-xs font-mono overflow-x-auto ${
                                    msg.type === 'user' 
                                      ? 'bg-white/20 text-white' 
                                      : 'bg-gray-100 text-gray-800'
                                  }`}>
                                    {children}
                                  </code>
                                );
                              },
                              pre: ({ children }) => <pre className="mb-2">{children}</pre>,
                              blockquote: ({ children }) => (
                                <blockquote className={`border-l-2 pl-3 italic mb-2 ${
                                  msg.type === 'user' 
                                    ? 'border-white/30' 
                                    : 'border-gray-300'
                                }`}>
                                  {children}
                                </blockquote>
                              ),
                              strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                              em: ({ children }) => <em className="italic">{children}</em>,
                            }}
                          >
                            {msg.content}
                          </ReactMarkdown>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500 mt-1 px-1">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}

                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>


                      
            

           

            
            {/* Input Footer */}
            <div className="p-4 border-t bg-card">
              {/* Preview image before sending */}
              {uploadedImage && (
               
                <div className="mb-3 relative inline-block">
            
                  <img
                    src={ URL.createObjectURL(uploadedImage)}   //image path of  uploadedImage which has exact file ofimage
                    alt="Uploaded preview"
                    className="max-w-40 max-h-32 rounded-lg border"
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
                    onClick={removeUploadedImage}
                  >
                    ×
                  </Button>
                </div>
              )}

              {/* Input row */}
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="icon" onClick={handleFileUpload}>
                  <Camera className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon"  onClick={handleVoiceInput}>
                  <Mic className="h-4 w-4" />
                </Button>
                <Input
                  placeholder="Type your doubt here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                  className="flex-1"
                />
                <Button
                  onClick={sendMessage}
                  disabled={!message.trim() && !uploadedImage}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>

              {/* Hidden file input for image upload */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          </>
        ) : (
          // Welcome screen if no chat selected
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Brain className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Welcome to DoubtSolver Chat</h2>
              <p className="text-muted-foreground mb-6">
                Select a previous chat or start a new conversation to begin solving doubts!
              </p>
              <Button onClick={startNewChat} variant="gradient">
                <Plus className="h-4 w-4 mr-2" />
                Start New Chat
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;




{/*

HOW IMAGE UPLOAD  IS HANDLED HERE ??


ref={fileInputRef} → connects the <input> to the useRef() hook.
fileInputRef is a reference to the hidden file input field.
This allows us to programmatically trigger its click event from a custom button — effectively hiding the native file input and replacing it with a better-looking UI button.


type="file" → allows selecting files.

accept="image/*" → restricts to only image file types (like .jpg, .png).

className="hidden" → it’s visually hidden, but we can trigger it using .click().

onChange={handleImageUpload} → runs a function when the user selects a file.





*/


/* 
 event.results[0][0]:
This accesses the first alternative (most confident) result for that segment.

Each segment can have multiple alternative transcriptions, like:


event.results[0] = [
  { transcript: "hello world", confidence: 0.94 },
  { transcript: "yellow world", confidence: 0.60 }
];
[0] → "hello world" (highest confidence)

[1] → "yellow world" (less likely)

🔹 event.results[0][0].transcript:
This gives you the actual text: "hello world".

*/



/*


Re rendering vs Reload in react  ?

1️⃣ Reload
What it is: The browser refreshes the whole page.

What happens:

The JavaScript bundle is reloaded from scratch.

All state (React state, Redux store, variables) is lost.

The whole app re-initializes.

Triggers:

Pressing browser refresh

Navigating to the same page via full <a href>

Calling window.location.reload()

Think of reload as "throw everything away and start from zero".

2️⃣ Re-render
What it is: React runs your component function again to produce updated JSX.

What happens:

Only the components whose state/props changed are re-rendered.

React builds a new Virtual DOM for them.

React diffs the new Virtual DOM vs the old one, and only updates the parts of the real DOM that changed.

State persists unless you explicitly reset it.

Triggers:

Calling a state updater (setState / setX)

Receiving new props from a parent

Context values changing

Think of re-render as "redraw the screen, but keep the current state in memory".


Re-rendering is fast and surgical compared to a full reload because:




//Signed vs unsigned  upload in cloudinary 
Imagine you want to send a package to a warehouse (Cloudinary):
Unsigned Upload — Like dropping your package at an open public dropbox
You put your package (image) in a public dropbox.

Anyone who knows the dropbox location (upload preset name) can drop packages.

No special permission or ID needed.

Easy and fast, but anyone can use it if they know the dropbox address.

You rely on rules set for that dropbox (upload preset) to keep things safe — e.g., only allow certain types of packages, max size, etc.

Signed Upload — Like needing a signed authorization letter to send a package
Before sending your package, you must get a signed permission letter from the warehouse office (your backend server).

This letter proves you are allowed to send packages and it’s legit.

The letter is created using a secret known only to you and the warehouse (API secret).

The warehouse checks the letter before accepting your package.

More secure because not everyone can send packages—only those with signed permission.

Requires an extra step: your app talks to your backend to get the signed letter, then uploads the package.


*/
}