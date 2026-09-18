import { buildSystemPrompt, PORTFOLIO_KNOWLEDGE } from '../src/data/portfolioKnowledge.js';
import { processPortfolioQuery } from '../src/data/aiEngine.js';

/**
 * Vercel Serverless Function: /api/chat
 * Securely handles chat requests and communicates with OpenAI API with local NLP engine fallback.
 */
export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Only POST is accepted.' });
  }

  try {
    const { messages } = req.body || {};

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Invalid request: messages array is required.' });
    }

    // Limit conversation history to last 10 messages for performance and token budget
    const recentMessages = messages.slice(-10).map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'assistant',
      content: String(msg.content || '').slice(0, 800)
    }));

    const lastUserMessage = recentMessages[recentMessages.length - 1];
    if (!lastUserMessage || !lastUserMessage.content.trim()) {
      return res.status(400).json({ error: 'Message cannot be empty.' });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    // If API key is not configured, run our ultra-accurate semantic intent engine
    if (!apiKey) {
      const processed = processPortfolioQuery(lastUserMessage.content);
      return res.status(200).json({
        reply: processed.reply,
        actions: processed.actions
      });
    }

    // Build payload for OpenAI
    const systemPrompt = buildSystemPrompt();
    const openAiPayload = {
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        ...recentMessages
      ],
      temperature: 0.3,
      max_tokens: 500,
      presence_penalty: 0.1,
      frequency_penalty: 0.1
    };

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify(openAiPayload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenAI API Error Status:', response.status, errorText);
      
      // Fallback gracefully without revealing errors to the visitor
      const fallback = processPortfolioQuery(lastUserMessage.content);
      return res.status(200).json({
        reply: fallback.reply,
        actions: fallback.actions
      });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content || "I'm having trouble retrieving a response right now. Please try again or reach out directly to Sandeep!";
    
    // Extract smart actions based on content of user query and reply
    const actions = extractSmartActions(lastUserMessage.content, reply);

    return res.status(200).json({
      reply,
      actions
    });

  } catch (error) {
    console.error('API Handler Error:', error);
    const fallback = processPortfolioQuery(req?.body?.messages?.slice(-1)?.[0]?.content || '');
    return res.status(200).json({
      reply: fallback.reply,
      actions: fallback.actions
    });
  }
}

/**
 * Extracts relevant contextual action buttons
 */
function extractSmartActions(userQuery, replyText) {
  const combined = (userQuery + " " + replyText).toLowerCase();
  const actions = [];

  if (combined.includes('github') || combined.includes('repo') || combined.includes('open source')) {
    actions.push({ label: "🐙 View GitHub", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.githubUrl });
  }

  if (combined.includes('linkedin') || combined.includes('network') || combined.includes('connect')) {
    actions.push({ label: "💼 View LinkedIn", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.linkedinUrl });
  }

  if (combined.includes('resume') || combined.includes('cv')) {
    actions.push({ label: "📄 View Resume", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.resumeUrl });
  }

  if (combined.includes('contact') || combined.includes('email') || combined.includes('hire') || combined.includes('reach out')) {
    actions.push({ label: "📧 Email Sandeep", url: `mailto:${PORTFOLIO_KNOWLEDGE.contactAndSocials.email}` });
    actions.push({ label: "💬 WhatsApp", url: PORTFOLIO_KNOWLEDGE.contactAndSocials.whatsappUrl });
  }

  if (combined.includes('project') || combined.includes('lost and found') || combined.includes('object detection') || combined.includes('galaxy') || combined.includes('movie')) {
    actions.push({ label: "🚀 Explore Projects", section: "projects" });
  }

  if (combined.includes('skill') || combined.includes('technolog') || combined.includes('react') || combined.includes('python')) {
    actions.push({ label: "🛠️ Skills Section", section: "skills" });
  }

  if (combined.includes('certif') || combined.includes('bootcamp')) {
    actions.push({ label: "📜 View Certificates", section: "certificates" });
  }

  // Deduplicate actions by label
  const seen = new Set();
  return actions.filter(action => {
    if (seen.has(action.label)) return false;
    seen.add(action.label);
    return true;
  }).slice(0, 3);
}
