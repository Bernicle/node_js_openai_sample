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

        // Optional parameter validation and formatting
        if (description !== undefined && typeof description !== 'string') {
            return res.status(400).json({
                success: false,
                error: {
                    message: 'description must be a string',
                    code: 'INVALID_DESCRIPTION',
                },
            });
        }

        // Metadata can be: string, object, array of strings, or array of objects
        let formattedMetadata = metadata;

        if (metadata !== undefined) {
            if (typeof metadata === 'string') {
                // Already a string, use as-is
                formattedMetadata = metadata;
            } else if (typeof metadata === 'object') {
                if (Array.isArray(metadata)) {
                    // Array of strings or objects
                    formattedMetadata = metadata.map((item, index) => {
                        if (typeof item === 'string') {
                            return `${index + 1}. ${item}`;
                        } else if (typeof item === 'object') {
                            return `${index + 1}. ${JSON.stringify(item, null, 2)}`;
                        } else {
                            return `${index + 1}. ${String(item)}`;
                        }
                    }).join('\n\n');
                } else {
                    // Single object/dictionary
                    formattedMetadata = JSON.stringify(metadata, null, 2);
                }
            } else {
                return res.status(400).json({
                    success: false,
                    error: {
                        message: 'metadata must be a string, object, array of strings, or array of objects',
                        code: 'INVALID_METADATA',
                    },
                });
            }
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
                metadata: formattedMetadata, // Use formatted version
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
