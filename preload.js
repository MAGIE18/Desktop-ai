const { contextBridge } = require('electron');
const axios = require('axios');
require('dotenv').config();

contextBridge.exposeInMainWorld('api', {
  sendMessage: async (message) => {
    try {
      const response = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: "llama3-8b-8192",
          messages: [
            { role: "system", content: "You are a smart and helpful AI assistant." },
            { role: "user", content: message }
          ]
        },
        {
          headers: {
            "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
            "Content-Type": "application/json"
          }
        }
      );

      return response.data.choices[0].message.content;

    } catch (error) {
      return "Error connecting to Groq API.";
    }
  }
});