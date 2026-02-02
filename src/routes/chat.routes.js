import express from 'express';
import { chatWithAI } from '../controllers/chat.controller.js';

const router = express.Router();

/**
 * POST /api/chat
 * Send a message to OpenAI GPT-4-mini and get a response
 * 
 * Request body:
 * {
 *   "message": "Your question here",
 *   "systemPrompt": "You are a helpful coding assistant.",  // Optional
 *   "temperature": 0.7,  // Optional
 *   "maxTokens": 500     // Optional
 * }
 */
router.post('/chat', chatWithAI);

export default router;
