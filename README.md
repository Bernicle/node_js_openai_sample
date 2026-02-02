# OpenAI GPT-4-mini Integration Example

A simple Node.js/Express.js application demonstrating how to integrate OpenAI's GPT-4-mini API with a clean, modular file structure and secure API key management.

## 📁 Project Structure

```
NODE_OPENAI_TEST/
├── src/
│   ├── config/
│   │   └── openai.config.js       # OpenAI client configuration
│   ├── services/
│   │   └── openai.service.js      # OpenAI API interaction logic
│   ├── routes/
│   │   └── chat.routes.js         # Express route definitions
│   ├── controllers/
│   │   └── chat.controller.js     # Request/response handling
│   └── server.js                  # Express app setup and startup
├── .env.example                    # Template for environment variables
├── .gitignore                      # Git ignore file (includes .env)
├── package.json                    # Project dependencies
└── README.md                       # This file
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the example environment file and add your OpenAI API key:

```bash
copy .env.example .env
```

Then edit `.env` and add your OpenAI API key:

```env
OPENAI_API_KEY=sk-your-actual-api-key-here
PORT=3000
NODE_ENV=development
```

> **⚠️ Important:** Never commit your `.env` file to version control. It's already added to `.gitignore`.

### 3. Run the Server

**Development mode** (auto-restart on file changes):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will start on `http://localhost:3000`

## 📡 API Endpoints

### POST `/api/chat`

Send a message to OpenAI GPT-4-mini and receive a response.

**Request:**
```json
{
  "message": "What is the capital of France?",
  "temperature": 0.7,
  "maxTokens": 500
}
```

**Parameters:**
- `message` (required): Your question or prompt
- `temperature` (optional): Randomness of responses (0-2), default: 0.7
- `maxTokens` (optional): Maximum tokens in response (1-4000), default: 500

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "message": "The capital of France is Paris.",
    "model": "gpt-4o-mini",
    "usage": {
      "promptTokens": 15,
      "completionTokens": 8,
      "totalTokens": 23
    }
  }
}
```

**Error Response (400/500):**
```json
{
  "success": false,
  "error": {
    "message": "Error description",
    "code": "ERROR_CODE"
  }
}
```

### GET `/health`

Check server health status.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2026-02-02T12:47:10.000Z",
  "uptime": 123.456
}
```

### GET `/`

Get API information and available endpoints.

## 🧪 Testing the API

### Using cURL

```bash
curl -X POST http://localhost:3000/api/chat ^
  -H "Content-Type: application/json" ^
  -d "{\"message\": \"Hello, what can you help me with?\"}"
```

### Using PowerShell

```powershell
$body = @{
    message = "What is the capital of France?"
    temperature = 0.7
    maxTokens = 100
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/chat" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body
```

### Using Postman or Insomnia

1. Create a POST request to `http://localhost:3000/api/chat`
2. Set Content-Type header to `application/json`
3. Add request body:
   ```json
   {
     "message": "Your question here"
   }
   ```

## 🏗️ Architecture

This project follows a **layered architecture** pattern:

### 1. **Config Layer** (`src/config/`)
- Initializes external services (OpenAI client)
- Validates environment variables
- Single source of truth for configuration

### 2. **Service Layer** (`src/services/`)
- Contains business logic
- Handles external API calls
- Formats errors and responses
- Reusable across different controllers

### 3. **Controller Layer** (`src/controllers/`)
- Handles HTTP request/response
- Validates user input
- Calls service layer
- Returns formatted responses

### 4. **Route Layer** (`src/routes/`)
- Defines API endpoints
- Maps HTTP methods to controllers
- Groups related routes

### 5. **Server** (`src/server.js`)
- Express app configuration
- Middleware setup
- Server initialization

## 🔒 Security Best Practices

✅ **Environment variables** - API keys stored in `.env` file  
✅ **Git ignored** - `.env` file excluded from version control  
✅ **Input validation** - All user inputs validated before processing  
✅ **Error handling** - Graceful error messages without exposing internals  
✅ **CORS enabled** - Configure for specific origins in production

## 📦 Dependencies

- **express** - Web framework
- **openai** - Official OpenAI Node.js SDK
- **dotenv** - Environment variable management
- **cors** - Cross-Origin Resource Sharing
- **nodemon** (dev) - Auto-restart on file changes

## 🛠️ Extending the Example

### Add Streaming Responses

Modify `openai.service.js` to support streaming:

```javascript
export const streamChatCompletion = async (message, onChunk) => {
  const stream = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: message }],
    stream: true,
  });

  for await (const chunk of stream) {
    onChunk(chunk.choices[0]?.delta?.content || '');
  }
};
```

### Add Conversation History

Use the `generateChatWithHistory` function in `openai.service.js`:

```javascript
const messages = [
  { role: 'system', content: 'You are a helpful assistant.' },
  { role: 'user', content: 'Hello!' },
  { role: 'assistant', content: 'Hi! How can I help you?' },
  { role: 'user', content: 'What is 2+2?' }
];

const response = await generateChatWithHistory(messages);
```

### Add Rate Limiting

Install `express-rate-limit`:

```bash
npm install express-rate-limit
```

Add to `server.js`:

```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api', limiter);
```

## 📝 License

ISC

## 🤝 Contributing

Feel free to submit issues and enhancement requests!