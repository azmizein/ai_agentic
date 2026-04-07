const OpenAI = require('openai');
const Anthropic = require('@anthropic-ai/sdk');
const dotenv = require('dotenv');

dotenv.config();

// Initialize clients if keys are present
const openai = process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here' 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) 
  : null;

const anthropic = process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== 'your_anthropic_api_key_here'
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

/**
 * Intelligent Multi-Provider Analyst: 
 * Selects the best available model (Anthropic -> OpenAI -> Mock).
 */
async function analyzeCompany(companyName, description) {
  const prompt = `
    Analyze the following company description and provide a structured JSON response.
    Company: ${companyName}
    Description: ${description}

    The JSON should have these fields:
    - industry: A short tag (e.g., FinTech, AI, SaaS, HealthTech).
    - business_model: One or two words (e.g., SaaS, B2B, B2C, Marketplace).
    - summary: A single clear sentence summarizing exactly what the company does.
    - potential_use_case: A specific scenario where a customer would use this company's service.

    Return ONLY the JSON. No preamble or conversational filler.
  `.trim();

  // 1. Try Anthropic Claude (Premium choice)
  if (anthropic) {
    try {
      console.log('--- Proactive Agent: Using Anthropic Claude 3.5 Sonnet ---');
      const msg = await anthropic.messages.create({
        model: "claude-3-5-sonnet-20240620",
        max_tokens: 1024,
        messages: [{ role: "user", content: prompt + "\nNote: Return strictly JSON starting with {" }],
      });
      return JSON.parse(msg.content[0].text);
    } catch (err) {
      console.warn('Anthropic failed, falling back...');
    }
  }

  // 2. Try OpenAI (Standard choice)
  if (openai) {
    try {
      console.log('--- Proactive Agent: Using OpenAI GPT-4o-mini ---');
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a professional business analyst specializing in technology research.' },
          { role: 'user', content: prompt }
        ],
        response_format: { type: 'json_object' }
      });
      return JSON.parse(response.choices[0].message.content);
    } catch (err) {
      console.warn('OpenAI failed, falling back...');
    }
  }

  // 3. Fallback to Mock Analyst
  console.log('--- Proactive Agent: API keys not available. Using Mock Analyst. ---');
  return mockAnalysis(companyName, description);
}

function mockAnalysis(companyName, description) {
  return {
    industry: 'Technology',
    business_model: 'B2B/SaaS',
    summary: `A forward-thinking company focused on ${companyName}'s core mission.`,
    potential_use_case: 'Enhancing productivity through automation and intelligent workflows.',
    is_mock: true
  };
}

module.exports = {
  analyzeCompany
};
