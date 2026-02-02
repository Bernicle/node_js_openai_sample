# Test the Lesson Generator
# Make sure your server is running and OPENAI_API_KEY is in .env

Write-Host "===================================" -ForegroundColor Cyan
Write-Host "Lesson Generator Test" -ForegroundColor Cyan
Write-Host "===================================`n" -ForegroundColor Cyan

# Test 1: Simple lesson with just task_name
Write-Host "Test 1: Basic Lesson Generation" -ForegroundColor Yellow
Write-Host "Generating lesson for: 'Introduction to Functions in JavaScript'`n" -ForegroundColor Gray

$body1 = @{
    task_name = "Introduction to Functions in JavaScript"
} | ConvertTo-Json

try {
    $response1 = Invoke-RestMethod -Uri "http://localhost:3000/api/generate-lesson" `
      -Method Post `
      -ContentType "application/json" `
      -Body $body1
    
    Write-Host "✅ Success!" -ForegroundColor Green
    Write-Host "`nGenerated Lesson:" -ForegroundColor Cyan
    Write-Host "-----------------------------------" -ForegroundColor Gray
    Write-Host $response1.data.lesson
    Write-Host "-----------------------------------" -ForegroundColor Gray
    Write-Host "`nTokens used: $($response1.data.usage.totalTokens)" -ForegroundColor Gray
    
    # Save to file
    $response1.data.lesson | Out-File -FilePath "lesson_test1.md" -Encoding UTF8
    Write-Host "💾 Saved to: lesson_test1.md" -ForegroundColor Green
} catch {
    Write-Host "❌ Error: $_" -ForegroundColor Red
}

Write-Host "`n===================================" -ForegroundColor Cyan
Write-Host "`n" 

# Test 2: With description and metadata
Write-Host "Test 2: Advanced Lesson with Context" -ForegroundColor Yellow
Write-Host "Generating lesson with description and metadata`n" -ForegroundColor Gray

$metadata = @"
Course Outline:
- Chapter 1: Variables and Data Types
- Chapter 2: Control Flow (if/else, loops)
- Chapter 3: Functions (current topic)
- Chapter 4: Objects and Arrays
- Chapter 5: Async Programming

Target Audience: Beginners who completed chapters 1-2
Prerequisites: Understanding of variables and basic control flow
"@

$body2 = @{
    task_name = "JavaScript Functions - From Basics to Advanced"
    description = "Comprehensive lesson covering function declarations, expressions, arrow functions, and callbacks"
    metadata = $metadata
    temperature = 0.8
    maxTokens = 2500
} | ConvertTo-Json

try {
    $response2 = Invoke-RestMethod -Uri "http://localhost:3000/api/generate-lesson" `
      -Method Post `
      -ContentType "application/json" `
      -Body $body2
    
    Write-Host "✅ Success!" -ForegroundColor Green
    Write-Host "`nGenerated Lesson:" -ForegroundColor Cyan
    Write-Host "-----------------------------------" -ForegroundColor Gray
    Write-Host $response2.data.lesson
    Write-Host "-----------------------------------" -ForegroundColor Gray
    Write-Host "`nTokens used: $($response2.data.usage.totalTokens)" -ForegroundColor Gray
    
    # Save to file
    $response2.data.lesson | Out-File -FilePath "lesson_test2.md" -Encoding UTF8
    Write-Host "💾 Saved to: lesson_test2.md" -ForegroundColor Green
} catch {
    Write-Host "❌ Error: $_" -ForegroundColor Red
}

Write-Host "`n===================================" -ForegroundColor Cyan
Write-Host "Tests Complete!" -ForegroundColor Green
Write-Host "===================================" -ForegroundColor Cyan
