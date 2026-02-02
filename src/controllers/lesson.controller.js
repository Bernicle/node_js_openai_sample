import { generateLesson } from '../services/openai.service.js';

/**
 * Generate a lesson from structured inputs
 * @route POST /api/generate-lesson
 */
export const createLesson = async (req, res) => {
    try {
        const { task_name, description, metadata, temperature, maxTokens } = req.body;

        // Validation - task_name is mandatory
        if (!task_name || typeof task_name !== 'string') {
            return res.status(400).json({
                success: false,
                error: {
                    message: 'task_name is required and must be a string',
                    code: 'MISSING_TASK_NAME',
                },
            });
        }

        if (task_name.trim().length === 0) {
            return res.status(400).json({
                success: false,
                error: {
                    message: 'task_name cannot be empty',
                    code: 'EMPTY_TASK_NAME',
                },
            });
        }

        // Optional parameter validation
        if (description !== undefined && typeof description !== 'string') {
            return res.status(400).json({
                success: false,
                error: {
                    message: 'description must be a string',
                    code: 'INVALID_DESCRIPTION',
                },
            });
        }

        if (metadata !== undefined && typeof metadata !== 'string') {
            return res.status(400).json({
                success: false,
                error: {
                    message: 'metadata must be a string',
                    code: 'INVALID_METADATA',
                },
            });
        }

        if (temperature !== undefined && (temperature < 0 || temperature > 2)) {
            return res.status(400).json({
                success: false,
                error: {
                    message: 'temperature must be between 0 and 2',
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

        // Call lesson generation service
        const result = await generateLesson(
            {
                task_name,
                description,
                metadata,
            },
            {
                temperature,
                maxTokens,
            }
        );

        // Format and send response
        res.json({
            success: true,
            data: {
                task_name,
                lesson: result.lesson,
                model: result.model,
                usage: {
                    promptTokens: result.usage.prompt_tokens,
                    completionTokens: result.usage.completion_tokens,
                    totalTokens: result.usage.total_tokens,
                },
            },
        });
    } catch (error) {
        console.error('Lesson generation error:', error.message);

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
