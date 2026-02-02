// Test the lesson generator endpoint
// Run with: node test-lesson.js

const testLessonGenerator = async () => {
    try {
        console.log('Testing Lesson Generator API...\n');

        // Test 1: Simple lesson
        console.log('Test 1: Basic Lesson');
        const response1 = await fetch('http://localhost:3000/api/generate-lesson', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                task_name: 'Introduction to JavaScript Functions'
            })
        });

        const data1 = await response1.json();

        if (data1.success) {
            console.log('✅ Success!\n');
            console.log('Generated Lesson:');
            console.log('-----------------------------------');
            console.log(data1.data.lesson);
            console.log('-----------------------------------\n');
            console.log(`Tokens used: ${data1.data.usage.totalTokens}\n`);
        } else {
            console.log('❌ Error:', data1.error.message);
        }

        // Test 2: With description and metadata
        console.log('\nTest 2: Advanced Lesson with Context');
        const metadata = `Course Outline:
- Chapter 1: Variables
- Chapter 2: Control Flow
- Chapter 3: Functions (current)
- Chapter 4: Objects

Target Audience: Beginners`;

        const response2 = await fetch('http://localhost:3000/api/generate-lesson', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                task_name: 'JavaScript Functions Deep Dive',
                description: 'Comprehensive guide covering all function types',
                metadata: metadata,
                temperature: 0.8,
                maxTokens: 2000
            })
        });

        const data2 = await response2.json();

        if (data2.success) {
            console.log('✅ Success!\n');
            console.log('Generated Lesson:');
            console.log('-----------------------------------');
            console.log(data2.data.lesson);
            console.log('-----------------------------------\n');
            console.log(`Tokens used: ${data2.data.usage.totalTokens}\n`);
        } else {
            console.log('❌ Error:', data2.error.message);
        }

        console.log('Tests complete!');
    } catch (error) {
        console.error('Error:', error.message);
        console.error('\nMake sure:');
        console.error('1. Server is running (npm start)');
        console.error('2. OPENAI_API_KEY is set in .env file');
    }
};

testLessonGenerator();
