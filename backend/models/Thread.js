// models/Thread.js
const  mongoose=require('mongoose');

const MessageSchema = new mongoose.Schema({
  type: { type: String, enum: ["user", "ai"], required: true },
  content: { type: String, default: "" },
  image: { type: String, default: "" },
  localImagePath: { type: String, default: "" },
  timestamp: { type: Date, default: Date.now },
});

// Virtual for message id (optional — helpful)
MessageSchema.virtual('id').get(function() {
  return this._id?.toString();
});

const ThreadSchema = new mongoose.Schema({

  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // optional
  title: { type: String, required: true, default: "New Doubt" },
  subject: { type: String, default: "General" },
  lastMessage: { type: String, default: "" },
  messages: [MessageSchema], // EMBEDDED ARRAY of messages
  timestamp: { type: Date, default: Date.now },
});


// Virtual for thread id
ThreadSchema.virtual('id').get(function() {
  return this._id?.toString();
});

// Ensure virtuals are included when docs are converted to JSON / objects
ThreadSchema.set('toJSON', { virtuals: true });
ThreadSchema.set('toObject', { virtuals: true });




const Thread=mongoose.model("thread",ThreadSchema);//user named table or collection is created is created

module.exports=Thread;