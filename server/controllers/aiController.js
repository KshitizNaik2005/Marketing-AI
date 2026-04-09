const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateCaption = async (req, res) => {
  try {
    const { platform, idea } = req.body;

    if (!platform || !idea) {
      return res.status(400).json({
        error: "Platform and idea are required",
      });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash-001",
    });

    const prompt = `Generate a professional social media marketing caption for a business promoting: ${idea} on platform: ${platform}. Make it engaging, short, promotional, and include emojis.`;

    const result = await model.generateContent(prompt);

    const generatedText = result?.response?.text?.();
    const caption = generatedText?.trim()
      || `Discover the power of ${idea} on ${platform}! 🚀`;

    return res.json({ caption });
  } catch (error) {
    console.error("Gemini AI Error:", error);
    console.error("Request body:", req.body);
    console.error("GEMINI_API_KEY set:", !!process.env.GEMINI_API_KEY);

    const fallbackCaption = `Discover the power of ${req.body?.idea || 'your idea'} on ${req.body?.platform || 'your platform'}! 🚀`;

    return res.json({ caption: fallbackCaption });
  }
};

module.exports = { generateCaption };



// const { GoogleGenerativeAI } = require('@google/generative-ai');

// const generateCaption = async (req, res) => {
//   try {
//     const { platform, idea } = req.body;

//     if (!platform || !idea) {
//       return res.status(400).json({ error: 'Platform and idea are required' });
//     }

//     const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
//     const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

//     const prompt = `Generate a professional social media marketing caption for a business promoting: ${idea} on platform: ${platform}. Make it engaging, short, promotional, and include emojis.`;

//     const result = await model.generateContent(prompt);
//     const generatedText = result.response.text();

//     res.json({ caption: generatedText });
//   } catch (error) {
//     console.error('Error generating caption:', error);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// module.exports = { generateCaption };