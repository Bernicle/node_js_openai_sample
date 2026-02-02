import openai from '../config/openai.config.js';

/**
 * Generate a chat completion using OpenAI GPT-4-mini
 * @param {string} message - User message to send to the AI
 * @param {Object} options - Optional configuration
 * @param {string} options.systemPrompt - Custom system prompt (instructions for AI behavior)
 * @param {number} options.temperature - Randomness of responses (0-2), default 0.7
 * @param {number} options.maxTokens - Maximum tokens in response, default 500
 * @returns {Promise<Object>} OpenAI completion response
 */
export const generateChatCompletion = async (message, options = {}) => {
    try {
        const {
            systemPrompt = process.env.DEFAULT_SYSTEM_PROMPT || null,
            temperature = 0.7,
            maxTokens = 500
        } = options;

        // Build messages array
        const messages = [];

        // Add system prompt if provided
        if (systemPrompt) {
            messages.push({
                role: 'system',
                content: systemPrompt,
            });
        }

        // Add user message
        messages.push({
            role: 'user',
            content: message,
        });

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages,
            temperature,
            max_tokens: maxTokens,
        });

        return completion;
    } catch (error) {
        // Format OpenAI errors for better handling
        if (error.response) {
            throw new Error(`OpenAI API Error: ${error.response.data.error.message}`);
        } else if (error.request) {
            throw new Error('OpenAI API Error: No response received');
        } else {
            throw new Error(`OpenAI Error: ${error.message}`);
        }
    }
};

/**
 * Generate a lesson from structured inputs
 * This is a stateless function that creates educational content
 * @param {Object} inputs - Lesson generation inputs
 * @param {string} inputs.task_name - Title of the lesson/task/activity (required)
 * @param {string} inputs.description - Optional description of what needs to be done
 * @param {string} inputs.metadata - Optional context (lesson plans, outlines, OCR text, JSON/CSV data)
 * @param {Object} options - Optional configuration
 * @param {number} options.temperature - Randomness (0-2), default 0.8 for creative content
 * @param {number} options.maxTokens - Maximum response length, default 2000 for lessons
 * @returns {Promise<Object>} Response containing markdown-formatted lesson
 */
export const generateLesson = async (inputs, options = {}) => {
    try {
        const { task_name, description, metadata } = inputs;
        const { temperature = 0.8, maxTokens = 2000 } = options;

        // Build the system prompt for lesson generation
        const systemPrompt = `You are an expert educational content creator and instructional designer.

Your task is to create comprehensive, well-structured lessons in markdown format.

Requirements:
- Use proper markdown formatting (headers, lists, code blocks, emphasis)
- Create clear, engaging, and educational content
- Structure lessons logically (introduction, main content, examples, summary)
- Use appropriate formatting for readability
- Include practical examples when relevant
- Make content accessible to learners

Output ONLY the lesson content in markdown format. Do not include meta-commentary.`;

        // Build the user prompt with the provided inputs
        let userPrompt = `Create a lesson for: "${task_name}"`;

        if (description) {
            userPrompt += `\n\nDescription: ${description}`;
        }

        if (metadata) {
            userPrompt += `\n\nContext/Reference Material:\n${metadata}`;
        }

        userPrompt += `\n\nGenerate a complete, well-formatted lesson in markdown.`;

        // Build messages array
        const messages = [
            {
                role: 'system',
                content: systemPrompt,
            },
            {
                role: 'user',
                content: userPrompt,
            },
        ];

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages,
            temperature,
            max_tokens: maxTokens,
        });

        return {
            lesson: completion.choices[0].message.content,
            model: completion.model,
            usage: completion.usage,
        };
    } catch (error) {
        // Format OpenAI errors for better handling
        if (error.response) {
            throw new Error(`OpenAI API Error: ${error.response.data.error.message}`);
        } else if (error.request) {
            throw new Error('OpenAI API Error: No response received');
        } else {
            throw new Error(`OpenAI Error: ${error.message}`);
        }
    }
};

/**
 * Example: Generate multiple chat completions with conversation history
 * This demonstrates how to maintain context across multiple messages
 */
export const generateChatWithHistory = async (messages, options = {}) => {
    try {
        const { temperature = 0.7, maxTokens = 500 } = options;

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages,
            temperature,
            max_tokens: maxTokens,
        });

        return completion;
    } catch (error) {
        if (error.response) {
            throw new Error(`OpenAI API Error: ${error.response.data.error.message}`);
        } else if (error.request) {
            throw new Error('OpenAI API Error: No response received');
        } else {
            throw new Error(`OpenAI Error: ${error.message}`);
        }
    }
};
