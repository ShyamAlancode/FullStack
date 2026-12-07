const Student = require("../models/student.model");

const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";

const chatWithGemini = async (req, res, next) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required.",
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: "GEMINI_API_KEY is missing in .env file.",
      });
    }

    let studentContext = "";
    try {
      const students = await Student.find().select("name course year -_id").limit(20);
      if (students.length > 0) {
        studentContext = `Current students in database: ${JSON.stringify(students)}. `;
      }
    } catch {
      // Continue even if student context cannot be loaded
    }

    const prompt =
      `You are a helpful assistant for a Student Management full-stack app. ` +
      `${studentContext}Keep answers concise and clear.\n\nUser: ${message}`;

    const response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        message: data.error?.message || "Failed to get response from Gemini.",
      });
    }

    const reply =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I could not generate a reply.";

    res.status(200).json({
      success: true,
      reply,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { chatWithGemini };
