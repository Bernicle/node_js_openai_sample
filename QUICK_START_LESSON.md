# Quick Start: Lesson Generator

## 🎯 What You Asked For

A **stateless function** that generates formatted lessons from structured inputs - NOT a chat interface!

## 📡 New Endpoint

**POST** `/api/generate-lesson`

### Request (only task_name is required):

```json
{
  "task_name": "Introduction to JavaScript",
  "description": "Optional - what the lesson should cover",
  "metadata": "Optional - course outline, OCR text, JSON, CSV, etc."
}
```

### Response (Markdown lesson):

```json
{
  "success": true,
  "data": {
    "task_name": "Introduction to JavaScript",
    "lesson": "# Introduction to JavaScript\n\n## Overview\n...",
    "usage": { ... }
  }
}
```

## 🚀 Try It Now

### Simple Example

```powershell
$body = @{
    task_name = "Git Basics for Beginners"
} | ConvertTo-Json

$result = Invoke-RestMethod -Uri "http://localhost:3000/api/generate-lesson" `
  -Method Post -ContentType "application/json" -Body $body

# Display the generated lesson
Write-Host $result.data.lesson

# Save to file
$result.data.lesson | Out-File "lesson.md" -Encoding UTF8
```

### With Description & Context

```powershell
$metadata = @"
Course Outline:
1. Variables and data types
2. Functions
3. Classes and OOP
4. Async programming

Target: Intermediate developers
"@

$body = @{
    task_name = "Object-Oriented Programming in JavaScript"
    description = "Comprehensive guide to classes, inheritance, and prototypes"
    metadata = $metadata
} | ConvertTo-Json

$result = Invoke-RestMethod -Uri "http://localhost:3000/api/generate-lesson" `
  -Method Post -ContentType "application/json" -Body $body

$result.data.lesson | Out-File "oop_lesson.md" -Encoding UTF8
```

## 🧪 Test It

Run the test script:

```powershell
.\test-lesson-generator.ps1
```

This will generate two lessons and save them to `lesson_test1.md` and `lesson_test2.md`

## 📝 Key Differences from Chat API

| Feature | Chat API | Lesson Generator |
|---------|----------|------------------|
| **Endpoint** | `/api/chat` | `/api/generate-lesson` |
| **Purpose** | Interactive Q&A | Educational content creation |
| **Input** | `message` + `systemPrompt` | `task_name` + `description` + `metadata` |
| **Output** | Conversational response | Structured markdown lesson |
| **System Prompt** | User-defined | Built-in educational expert |

## 📚 Full Documentation

See [LESSON_GENERATOR.md](file:///c:/Users/Administrator/Desktop/node/NODE_OPENAI_TEST/LESSON_GENERATOR.md) for:
- Complete API documentation
- 5 detailed examples
- Use cases
- Tips for best results

## 🔧 Files Changed

- **NEW**: [lesson.controller.js](file:///c:/Users/Administrator/Desktop/node/NODE_OPENAI_TEST/src/controllers/lesson.controller.js) - Handles lesson generation requests
- **NEW**: [lesson.routes.js](file:///c:/Users/Administrator/Desktop/node/NODE_OPENAI_TEST/src/routes/lesson.routes.js) - Defines `/api/generate-lesson` endpoint
- **UPDATED**: [openai.service.js](file:///c:/Users/Administrator/Desktop/node/NODE_OPENAI_TEST/src/services/openai.service.js) - Added `generateLesson()` function
- **UPDATED**: [server.js](file:///c:/Users/Administrator/Desktop/node/NODE_OPENAI_TEST/src/server.js) - Registered lesson routes

---

**This is exactly what you described - a stateless function approach for generating lessons!** 🎉
