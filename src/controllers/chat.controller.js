import { generateChatCompletion } from '../services/openai.service.js';

/**
 * Handle chat requests to OpenAI
 * @route POST /api/chat
 */
export const chatWithAI = async (req, res) => {
    try {
        const { message, systemPrompt, temperature, maxTokens } = req.body;

        // Validation
        if (!message || typeof message !== 'string') {
            return res.status(400).json({
                success: false,
                error: {
                    message: 'Message is required and must be a string',
                    code: 'INVALID_INPUT',
                },
            });
        }

        if (message.trim().length === 0) {
            return res.status(400).json({
                success: false,
                error: {
                    message: 'Message cannot be empty',
                    code: 'EMPTY_MESSAGE',
                },
            });
        }

        // Optional parameter validation
        if (temperature !== undefined && (temperature < 0 || temperature > 2)) {
            return res.status(400).json({
                success: false,
                error: {
                    message: 'Temperature must be between 0 and 2',
                    code: 'INVALID_TEMPERATURE',
                },
            });
        }

        if (maxTokens !== undefined && (maxTokens < 1 || maxTokens > 4000)) {
            return res.status(400).json({
                success: false,
                error: {
                    message: 'maxTokens must be between 1 and 4000',
                    code: 'INVALID_MAX_TOKENS',
                },
            });
        }

        // Call OpenAI service
        const completion = await generateChatCompletion(message, {
            systemPrompt,
            temperature,
            maxTokens,
        });

        // Format and send response
        res.json({
            success: true,
            data: {
                message: completion.choices[0].message.content,
                model: completion.model,
                usage: {
                    promptTokens: completion.usage.prompt_tokens,
                    completionTokens: completion.usage.completion_tokens,
                    totalTokens: completion.usage.total_tokens,
                },
            },
        });
    } catch (error) {
        console.error('Chat controller error:', error.message);

        // Send error response
        res.status(500).json({
            success: false,
            error: {
                message: error.message || 'Internal server error',
                code: 'INTERNAL_ERROR',
            },
        });
    }
};
