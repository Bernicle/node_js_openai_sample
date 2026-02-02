# Example API Requests

This file contains various examples of how to use the `/api/chat` endpoint with different configurations.

## Basic Request (No System Prompt)

```bash
curl -X POST http://localhost:3000/api/chat ^
  -H "Content-Type: application/json" ^
  -d "{\"message\": \"What is the capital of France?\"}"
```

## With Custom System Prompt

### Example 1: Coding Assistant

```bash
curl -X POST http://localhost:3000/api/chat ^
  -H "Content-Type: application/json" ^
  -d "{\"message\": \"How do I reverse a string?\", \"systemPrompt\": \"You are an expert programming tutor. Explain concepts clearly with code examples.\"}"
```

### Example 2: Creative Writer

```bash
curl -X POST http://localhost:3000/api/chat ^
  -H "Content-Type: application/json" ^
  -d "{\"message\": \"Write a short poem about coding\", \"systemPrompt\": \"You are a creative poet who specializes in technology-themed poetry.\"}"
```

### Example 3: Professional Tone

```bash
curl -X POST http://localhost:3000/api/chat ^
  -H "Content-Type: application/json" ^
  -d "{\"message\": \"Explain machine learning\", \"systemPrompt\": \"You are a professional technical writer. Use formal language and provide detailed explanations.\"}"
```

### Example 4: Casual Tone

```bash
curl -X POST http://localhost:3000/api/chat ^
  -H "Content-Type: application/json" ^
  -d "{\"message\": \"What is JavaScript?\", \"systemPrompt\": \"You are a friendly teacher. Explain things in simple terms like talking to a beginner.\"}"
```

## With Temperature Control

### Creative (Higher Temperature)

```bash
curl -X POST http://localhost:3000/api/chat ^
  -H "Content-Type: application/json" ^
  -d "{\"message\": \"Tell me a story\", \"systemPrompt\": \"You are a creative storyteller.\", \"temperature\": 1.2}"
```

### Precise (Lower Temperature)

```bash
curl -X POST http://localhost:3000/api/chat ^
  -H "Content-Type: application/json" ^
  -d "{\"message\": \"What is 2+2?\", \"temperature\": 0.1}"
```

## PowerShell Examples

### Basic Request

```powershell
$body = @{
    message = "What is the capital of France?"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/chat" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body
```

### With System Prompt

```powershell
$body = @{
    message = "Explain recursion"
    systemPrompt = "You are a computer science professor teaching programming fundamentals."
    temperature = 0.7
    maxTokens = 300
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/chat" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body
```

### JSON Expert Assistant

```powershell
$body = @{
    message = "Convert this data to JSON: name is John, age is 30, city is New York"
    systemPrompt = "You are a data formatting expert. Always respond with properly formatted JSON code."
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/chat" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body

Write-Host $response.data.message
```

## Using Default System Prompt from .env

If you set `DEFAULT_SYSTEM_PROMPT` in your `.env` file:

```env
DEFAULT_SYSTEM_PROMPT=You are a helpful and friendly assistant.
```

Then this prompt will be used automatically when no `systemPrompt` is provided in the request:

```bash
# This will use the default prompt from .env
curl -X POST http://localhost:3000/api/chat ^
  -H "Content-Type: application/json" ^
  -d "{\"message\": \"Hello!\"}"
```

## Popular System Prompt Templates

### Code Review Assistant
```json
{
  "systemPrompt": "You are an expert code reviewer. Analyze code for bugs, performance issues, and best practices. Provide constructive feedback."
}
```

### Documentation Writer
```json
{
  "systemPrompt": "You are a technical documentation specialist. Write clear, comprehensive documentation with examples."
}
```

### Debugging Helper
```json
{
  "systemPrompt": "You are a debugging expert. Help identify issues in code and suggest solutions step-by-step."
}
```

### API Designer
```json
{
  "systemPrompt": "You are a REST API design expert. Suggest well-structured, RESTful API endpoints following industry best practices."
}
```

### Data Analyst
```json
{
  "systemPrompt": "You are a data analysis expert. Interpret data, identify patterns, and provide insights in clear language."
}
```
