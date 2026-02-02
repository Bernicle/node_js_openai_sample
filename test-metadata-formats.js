// Test different metadata formats
// Run with: node test-metadata-formats.js

const testMetadataFormats = async () => {
    console.log('Testing Different Metadata Formats\n');
    console.log('====================================\n');

    // Test 1: String metadata (original format)
    console.log('Test 1: String Metadata');
    try {
        const response1 = await fetch('http://localhost:3000/api/generate-lesson', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                task_name: 'Introduction to Arrays',
                metadata: 'Arrays are ordered collections. They can store multiple values.'
            })
        });
        const data1 = await response1.json();
        console.log(data1.success ? '✅ String metadata works!' : '❌ Failed');
        console.log(`Tokens: ${data1.data?.usage.totalTokens || 'N/A'}\n`);
    } catch (error) {
        console.log('❌ Error:', error.message);
    }

    // Test 2: Object/Dictionary metadata
    console.log('Test 2: Object (Dictionary) Metadata');
    try {
        const response2 = await fetch('http://localhost:3000/api/generate-lesson', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                task_name: 'JavaScript Objects',
                description: 'Working with objects and properties',
                metadata: {
                    difficultyLevel: 'Beginner',
                    prerequisites: ['Variables', 'Data types'],
                    topics: ['Object creation', 'Properties', 'Methods'],
                    estimatedTime: '45 minutes',
                    targetAudience: 'New developers'
                }
            })
        });
        const data2 = await response2.json();
        console.log(data2.success ? '✅ Object metadata works!' : '❌ Failed');
        console.log(`Tokens: ${data2.data?.usage.totalTokens || 'N/A'}\n`);
    } catch (error) {
        console.log('❌ Error:', error.message);
    }

    // Test 3: Array of strings
    console.log('Test 3: Array of Strings Metadata');
    try {
        const response3 = await fetch('http://localhost:3000/api/generate-lesson', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                task_name: 'CSS Flexbox',
                description: 'Learn modern CSS layout',
                metadata: [
                    'Display: flex enables flexbox',
                    'flex-direction controls the main axis',
                    'justify-content aligns items on main axis',
                    'align-items aligns items on cross axis',
                    'flex-wrap allows items to wrap'
                ]
            })
        });
        const data3 = await response3.json();
        console.log(data3.success ? '✅ Array of strings works!' : '❌ Failed');
        console.log(`Tokens: ${data3.data?.usage.totalTokens || 'N/A'}\n`);
    } catch (error) {
        console.log('❌ Error:', error.message);
    }

    // Test 4: Array of objects/dictionaries
    console.log('Test 4: Array of Objects Metadata');
    try {
        const response4 = await fetch('http://localhost:3000/api/generate-lesson', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                task_name: 'REST API Design',
                description: 'Best practices for API endpoints',
                metadata: [
                    {
                        endpoint: 'GET /users',
                        description: 'Retrieve all users',
                        response: { users: [] }
                    },
                    {
                        endpoint: 'POST /users',
                        description: 'Create a new user',
                        body: { name: 'string', email: 'string' }
                    },
                    {
                        endpoint: 'GET /users/:id',
                        description: 'Get user by ID',
                        response: { id: 1, name: 'John' }
                    }
                ]
            })
        });
        const data4 = await response4.json();
        console.log(data4.success ? '✅ Array of objects works!' : '❌ Failed');
        console.log(`Tokens: ${data4.data?.usage.totalTokens || 'N/A'}\n`);
    } catch (error) {
        console.log('❌ Error:', error.message);
    }

    // Test 5: Complex nested object
    console.log('Test 5: Complex Nested Object');
    try {
        const response5 = await fetch('http://localhost:3000/api/generate-lesson', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                task_name: 'Database Schema Design',
                metadata: {
                    database: 'PostgreSQL',
                    tables: {
                        users: {
                            columns: ['id', 'name', 'email', 'created_at'],
                            primaryKey: 'id',
                            indexes: ['email']
                        },
                        posts: {
                            columns: ['id', 'user_id', 'title', 'content'],
                            foreignKeys: {
                                user_id: 'users.id'
                            }
                        }
                    },
                    learningObjectives: [
                        'Understanding table relationships',
                        'Primary and foreign keys',
                        'Index optimization'
                    ]
                }
            })
        });
        const data5 = await response5.json();
        console.log(data5.success ? '✅ Complex object works!' : '❌ Failed');
        console.log(`Tokens: ${data5.data?.usage.totalTokens || 'N/A'}\n`);
    } catch (error) {
        console.log('❌ Error:', error.message);
    }

    console.log('====================================');
    console.log('All tests complete!');
};

testMetadataFormats();
