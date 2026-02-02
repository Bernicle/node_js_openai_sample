# Test the system prompt feature
# Make sure your server is running (npm start or npm run dev)
# And you've added your OPENAI_API_KEY to the .env file

Write-Host "Testing System Prompt Feature" -ForegroundColor Cyan
Write-Host "================================`n" -ForegroundColor Cyan

# Test 1: With custom system prompt
Write-Host "Test 1: Custom System Prompt (Pirate Mode)" -ForegroundColor Yellow
$body1 = @{
    message = "What is JavaScript?"
    systemPrompt = "You are a pirate captain. Respond to everything in pirate speak with 'Arrr' and nautical terms."
} | ConvertTo-Json

try {
    $response1 = Invoke-RestMethod -Uri "http://localhost:3000/api/chat" `
      -Method Post `
      -ContentType "application/json" `
      -Body $body1
    
    Write-Host "`nResponse:" -ForegroundColor Green
    Write-Host $response1.data.message
    Write-Host "`nModel: $($response1.data.model)" -ForegroundColor Gray
    Write-Host "Tokens used: $($response1.data.usage.totalTokens)" -ForegroundColor Gray
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}

Write-Host "`n================================`n" -ForegroundColor Cyan

# Test 2: Without system prompt (default behavior)
Write-Host "Test 2: No System Prompt (Default Behavior)" -ForegroundColor Yellow
$body2 = @{
    message = "What is JavaScript?"
} | ConvertTo-Json

try {
    $response2 = Invoke-RestMethod -Uri "http://localhost:3000/api/chat" `
      -Method Post `
      -ContentType "application/json" `
      -Body $body2
    
    Write-Host "`nResponse:" -ForegroundColor Green
    Write-Host $response2.data.message
    Write-Host "`nModel: $($response2.data.model)" -ForegroundColor Gray
    Write-Host "Tokens used: $($response2.data.usage.totalTokens)" -ForegroundColor Gray
} catch {
    Write-Host "Error: $_" -ForegroundColor Red
}

Write-Host "`n================================`n" -ForegroundColor Cyan
Write-Host "Tests Complete!" -ForegroundColor Green
