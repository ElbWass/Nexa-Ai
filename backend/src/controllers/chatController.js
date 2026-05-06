const { generateResponse } = require('../services/openaiService');

async function chat(req, res, next) {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== 'string' || message.trim() === '') {
      return res.status(400).json({ error: 'Message is required.' });
    }

    const response = await generateResponse(message.trim(), history);
    res.json({ message: response });
  } catch (error) {
    next(error);
  }
}

module.exports = { chat };
