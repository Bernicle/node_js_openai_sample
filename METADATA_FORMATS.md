# Metadata Format Examples

The `metadata` parameter now accepts **4 different formats**:

## 1. String (Simple Text)

```javascript
{
  "task_name": "Introduction to Arrays",
  "metadata": "Arrays are ordered collections. They can store multiple values."
}
```

## 2. Object/Dictionary

```javascript
{
  "task_name": "JavaScript Objects",
  "metadata": {
    "difficultyLevel": "Beginner",
    "prerequisites": ["Variables", "Data types"],
    "topics": ["Object creation", "Properties", "Methods"],
    "estimatedTime": "45 minutes"
  }
}
```

**Auto-formatted to:**
```json
{
  "difficultyLevel": "Beginner",
  "prerequisites": [
    "Variables",
    "Data types"
  ],
  "topics": [
    "Object creation",
    "Properties",
    "Methods"
  ],
  "estimatedTime": "45 minutes"
}
```

## 3. Array of Strings (List)

```javascript
{
  "task_name": "CSS Flexbox",
  "metadata": [
    "Display: flex enables flexbox",
    "flex-direction controls the main axis",
    "justify-content aligns items on main axis",
    "align-items aligns items on cross axis"
  ]
}
```

**Auto-formatted to:**
```
1. Display: flex enables flexbox

2. flex-direction controls the main axis

3. justify-content aligns items on main axis

4. align-items aligns items on cross axis
```

## 4. Array of Objects (List of Dictionaries)

```javascript
{
  "task_name": "REST API Design",
  "metadata": [
    {
      "endpoint": "GET /users",
      "description": "Retrieve all users",
      "response": { "users": [] }
    },
    {
      "endpoint": "POST /users",
      "description": "Create a new user",
      "body": { "name": "string", "email": "string" }
    }
  ]
}
```

**Auto-formatted to:**
```
1. {
  "endpoint": "GET /users",
  "description": "Retrieve all users",
  "response": {
    "users": []
  }
}

2. {
  "endpoint": "POST /users",
  "description": "Create a new user",
  "body": {
    "name": "string",
    "email": "string"
  }
}
```

## Test All Formats

```bash
node test-metadata-formats.js
```

This will test all 4 metadata formats and show you they all work!

## Real-World Examples

### From JSON Report
```javascript
fetch('http://localhost:3000/api/generate-lesson', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    task_name: 'Sales Report Analysis',
    metadata: {
      reportData: {
        totalSales: 150000,
        topProducts: ['Product A', 'Product B'],
        regions: { north: 50000, south: 60000, east: 40000 }
      },
      analysisGoals: ['Identify trends', 'Compare regions']
    }
  })
});
```

### From CSV Data
```javascript
const csvRows = [
  { name: 'Alice', score: 95, grade: 'A' },
  { name: 'Bob', score: 87, grade: 'B' },
  { name: 'Charlie', score: 92, grade: 'A' }
];

fetch('http://localhost:3000/api/generate-lesson', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    task_name: 'Student Performance Analysis',
    description: 'Create a lesson analyzing student grades',
    metadata: csvRows
  })
});
```

### From Course Outline
```javascript
const outline = [
  'Module 1: Introduction to Python',
  'Module 2: Variables and Data Types',
  'Module 3: Control Structures',
  'Module 4: Functions',
  'Module 5: Object-Oriented Programming'
];

fetch('http://localhost:3000/api/generate-lesson', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    task_name: 'Python Programming Course',
    metadata: outline
  })
});
```

---

**The API automatically converts all these formats into a readable text format that the AI can understand!** 🎉
