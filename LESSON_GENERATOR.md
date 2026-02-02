# Lesson Generator API

## Overview

The `/api/generate-lesson` endpoint is a **stateless function** that generates educational content in markdown format from structured inputs.

## Endpoint

**POST** `/api/generate-lesson`

## Request Format

```json
{
  "task_name": "Introduction to JavaScript",        // REQUIRED
  "description": "Basic concepts for beginners",    // OPTIONAL
  "metadata": "Course outline or reference text",   // OPTIONAL
  "temperature": 0.8,                               // OPTIONAL (default: 0.8)
  "maxTokens": 2000                                 // OPTIONAL (default: 2000)
}
```

### Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `task_name` | string | ✅ Yes | Title of the lesson, task, or activity |
| `description` | string | ❌ No | Additional details about what the lesson should cover |
| `metadata` | string | ❌ No | Context like lesson plans, outlines, OCR text, CSV, JSON data |
| `temperature` | number | ❌ No | Creativity level (0-2), default 0.8 |
| `maxTokens` | number | ❌ No | Max length (1-4000), default 2000 |

## Response Format

```json
{
  "success": true,
  "data": {
    "task_name": "Introduction to JavaScript",
    "lesson": "# Introduction to JavaScript\n\n## Overview\n...",
    "model": "gpt-4o-mini",
    "usage": {
      "promptTokens": 145,
      "completionTokens": 1234,
      "totalTokens": 1379
    }
  }
}
```

## Examples

### Example 1: Basic Lesson

```powershell
$body = @{
    task_name = "Introduction to Variables in Python"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/generate-lesson" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body

# Display the markdown lesson
Write-Host $response.data.lesson
```

### Example 2: With Description

```powershell
$body = @{
    task_name = "Understanding Async/Await"
    description = "Explain asynchronous programming in JavaScript for intermediate developers"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/generate-lesson" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body

Write-Host $response.data.lesson
```

### Example 3: With Metadata Context

```powershell
$metadata = @"
Course Outline:
1. What is machine learning?
2. Types of ML: Supervised, Unsupervised, Reinforcement
3. Common algorithms
4. Real-world applications
5. Getting started with Python libraries

Target Audience: Beginners with basic programming knowledge
"@

$body = @{
    task_name = "Machine Learning Fundamentals"
    description = "Comprehensive introduction to machine learning concepts"
    metadata = $metadata
    temperature = 0.7
    maxTokens = 2500
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/generate-lesson" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body

# Save lesson to file
$response.data.lesson | Out-File -FilePath "ml_lesson.md" -Encoding UTF8
Write-Host "Lesson saved to ml_lesson.md"
```

### Example 4: From JSON Data

```powershell
# Suppose you have JSON data from a report
$jsonData = @{
    topic = "React Hooks"
    concepts = @("useState", "useEffect", "useContext")
    difficulty = "intermediate"
} | ConvertTo-Json

$body = @{
    task_name = "React Hooks Tutorial"
    description = "Practical guide to React Hooks with examples"
    metadata = "Reference data: $jsonData"
    temperature = 0.8
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/generate-lesson" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body

Write-Host $response.data.lesson
```

### Example 5: From CSV/OCR Text

```powershell
# Example: You have OCR text from a PDF document
$ocrText = @"
Chapter 3: Data Structures
- Arrays: Sequential storage
- Linked Lists: Node-based storage  
- Trees: Hierarchical structure
- Graphs: Connected nodes
Performance comparison table shows...
"@

$body = @{
    task_name = "Data Structures Overview"
    description = "Create a comprehensive lesson on common data structures"
    metadata = $ocrText
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/generate-lesson" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body

Write-Host $response.data.lesson
```

## Using cURL

```bash
curl -X POST http://localhost:3000/api/generate-lesson ^
  -H "Content-Type: application/json" ^
  -d "{\"task_name\": \"Git Basics for Beginners\", \"description\": \"Introduction to version control with Git\"}"
```

## Error Responses

### Missing task_name

```json
{
  "success": false,
  "error": {
    "message": "task_name is required and must be a string",
    "code": "MISSING_TASK_NAME"
  }
}
```

### Invalid Parameters

```json
{
  "success": false,
  "error": {
    "message": "temperature must be between 0 and 2",
    "code": "INVALID_TEMPERATURE"
  }
}
```

## Key Features

✅ **Stateless** - No session management, each request is independent  
✅ **Flexible Input** - Accept various context formats (text, JSON, CSV, OCR)  
✅ **Markdown Output** - Ready for UI presentation  
✅ **Customizable** - Control creativity and length  
✅ **Structured** - AI generates well-organized lessons

## Use Cases

- **Educational Platforms** - Generate lessons from course outlines
- **Documentation** - Create tutorials from technical specifications
- **Training Materials** - Generate content from existing documents
- **Content Creation** - Transform raw data into formatted lessons
- **OCR Processing** - Convert scanned documents into structured lessons

## Tips for Best Results

1. **Be Specific in task_name** - Clear titles get better lessons
2. **Use Description** - Guide the AI on focus areas
3. **Provide Rich Metadata** - More context = better content
4. **Adjust Temperature**:
   - Lower (0.3-0.5) for factual, technical content
   - Higher (0.7-1.0) for creative, engaging lessons
5. **Set Appropriate maxTokens** - Longer lessons need more tokens
