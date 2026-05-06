const { openai } = require('../config/openai');

const SYSTEM_PROMPT = `You are Nexa AI, a professional productivity and workplace assistant.
You help users with:
- Writing professional emails, messages, and documents
- Summarizing meeting notes and documents
- Drafting leave requests, proposals, and reports
- Explaining technical concepts in simple terms
- Answering work-related and organizational questions

Guidelines:
- Keep responses clear, structured, and professional
- Use bullet points or numbered lists when presenting multiple items
- Be concise but thorough
- Adapt your tone to the request (formal for emails, clear for explanations)`;

async function generateResponse(message, history = []) {
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...history.slice(-10),
    { role: 'user', content: message },
  ];

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages,
    max_tokens: 1024,
    temperature: 0.7,
  });

  return completion.choices[0].message.content;
}

module.exports = { generateResponse };
