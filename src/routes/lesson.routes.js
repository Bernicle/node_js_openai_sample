import express from 'express';
import { createLesson } from '../controllers/lesson.controller.js';

const router = express.Router();

/**
 * POST /api/generate-lesson
 * Generate a formatted lesson from structured inputs
 * 
 * This is a stateless function that creates educational content.
 * 
 * Request body:
 * {
 *   "task_name": "Introduction to JavaScript",     // Required
 *   "description": "Basic concepts for beginners", // Optional
 *   "metadata": "Course outline: variables, functions, loops...", // Optional
 *   "temperature": 0.8,  // Optional, default 0.8 for creative content
 *   "maxTokens": 2000    // Optional, default 2000 for longer lessons
 * }
 * 
 * Response:
 * {
 *   "success": true,
 *   "data": {
 *     "task_name": "Introduction to JavaScript",
 *     "lesson": "# Introduction to JavaScript\n\n...", // Markdown formatted lesson
 *     "model": "gpt-4o-mini",
 *     "usage": { ... }
 *   }
 * }
 */
router.post('/generate-lesson', createLesson);

export default router;
