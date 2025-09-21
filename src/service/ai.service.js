const { GoogleGenAI } = require("@google/genai");

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({});

async function generateCaption(base64ImageFile){
const contents = [
  {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64ImageFile,
    },
  },
  { text: "Caption this image." },
];

const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: contents,
  config: {systemInstruction:`you are an expert image caption generator. make it flirty . the caption should be in dark humor. you use cool asthetic hashtag and emojis. you will be given an image and you have to generate a short and witty caption for the image in maximum 10 words. be creative and dont be too generic.`}
});
return response.text;
}

module.exports = generateCaption;