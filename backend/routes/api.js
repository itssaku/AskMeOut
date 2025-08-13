const express = require('express');

const router = express.Router();

require('dotenv').config();  // Load .env variables

const { OpenAI } = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});


// Express route (example)
router.post("/askText", async (req, res) => {
  const { message } = req.body;
  const response = await openai.chat.completions.create({
    model:  "gpt-3.5-turbo",
    messages: [{ role: "user", content: message }],
  });

  res.json({ answer: response.choices[0].message.content });
});


router.post("/askTextImage", async (req, res) => {
  const { message, image, mimeType } = req.body;   //imge  is cloudnay url

  console.log(`MimeType :${mimeType}`);

  const response = await openai.chat.completions.create({
    model:  "gpt-4o",
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: message },
          {
            type: "image_url",
            image_url: {
              url: image,
            },
          },
        ],
      },
    ],
  });

  res.json({ answer: response.choices[0].message.content });
});


module.exports= router;