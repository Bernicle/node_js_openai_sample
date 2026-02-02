# System Prompt Enhancement - Quick Guide

## ✅ What Changed

I've enhanced the OpenAI integration to support **custom system prompts**! Now you can control the AI's behavior and personality.

## 🎯 Three Ways to Use System Prompts

### 1. **Per-Request Custom Prompt** (Most Flexible)

Add `systemPrompt` to your API request:

```powershell
$body = @{
    message = "How do I reverse a string in JavaScript?"
    systemPrompt = "You are an expert programming tutor. Explain concepts clearly with code examples."
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/chat" -Method Post -ContentType "application/json" -Body $body
```

### 2. **Default Prompt via Environment Variable**

Add to your `.env` file:

```env
DEFAULT_SYSTEM_PROMPT=You are a helpful coding assistant specialized in Node.js and JavaScript.
```

This prompt will be used automatically when no `systemPrompt` is provided in requests.

### 3. **No System Prompt**

If you don't provide a `systemPrompt` in your request AND don't set `DEFAULT_SYSTEM_PROMPT` in `.env`, the AI will use its default behavior (no system message).

## 📝 Updated Files

- [.env.example](file:///c:/Users/Administrator/Desktop/node/NODE_OPENAI_TEST/.env.example) - Added `DEFAULT_SYSTEM_PROMPT` configuration
- [openai.service.js](file:///c:/Users/Administrator/Desktop/node/NODE_OPENAI_TEST/src/services/openai.service.js) - Accepts and uses `systemPrompt` parameter
- [chat.controller.js](file:///c:/Users/Administrator/Desktop/node/NODE_OPENAI_TEST/src/controllers/chat.controller.js) - Passes `systemPrompt` to service layer
- [chat.routes.js](file:///c:/Users/Administrator/Desktop/node/NODE_OPENAI_TEST/src/routes/chat.routes.js) - Updated API documentation
- [example-requests.md](file:///c:/Users/Administrator/Desktop/node/NODE_OPENAI_TEST/examples/example-requests.md) - Comprehensive examples

## 🚀 Quick Examples

### Coding Assistant
```json
{
  "message": "How does async/await work?",
  "systemPrompt": "You are an expert JavaScript instructor. Explain with clear examples."
}
```

### Creative Writer
```json
{
  "message": "Write a poem about programming",
  "systemPrompt": "You are a creative poet specializing in technology themes."
}
```

### Professional Analyst
```json
{
  "message": "Explain machine learning",
  "systemPrompt": "You are a technical writer. Use formal language and detailed explanations."
}
```

## 📚 More Examples

Check out [`examples/example-requests.md`](file:///c:/Users/Administrator/Desktop/node/NODE_OPENAI_TEST/examples/example-requests.md) for:
- 10+ ready-to-use system prompt templates
- PowerShell and cURL examples
- Different use cases (code review, debugging, documentation, etc.)

## 🎨 How It Works

When you send a request with a system prompt, the messages sent to OpenAI look like this:

```javascript
[
  {
    role: 'system',
    content: 'You are a helpful coding assistant.'  // Your custom prompt
  },
  {
    role: 'user',
    content: 'What is JavaScript?'  // Your question
  }
]
```

The system message sets the AI's behavior and tone!
