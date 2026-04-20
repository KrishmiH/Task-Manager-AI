const { generateSuggestion } = require("../services/aiService");

// POST /api/ai/suggest
const suggestTaskDetails = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }

    const suggestion = generateSuggestion(title);

    res.status(200).json(suggestion);
  } catch (error) {
    res.status(500).json({
      message: "AI suggestion failed",
      fallback: {
        description: "Please add a detailed description manually.",
        priority: "MEDIUM"
      }
    });
  }
};

module.exports = {
  suggestTaskDetails
};