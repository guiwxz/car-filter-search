import { FastifyInstance } from 'fastify';
import { chatController } from '@/controllers/chatController';
import { ChatRequestBody } from '@/types/app.types';

const chatBodySchema = {
  type: 'object',
  required: ['messages'],
  properties: {
    messages: {
      type: 'array',
      items: {
        type: 'object',
        required: ['role', 'content'],
        properties: {
          role: { type: 'string', enum: ['user', 'assistant'] },
          content: { type: 'string' },
        },
      },
    },
  },
};

export async function chatRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.post<{ Body: ChatRequestBody }>(
    '/api/chat',
    { schema: { body: chatBodySchema } },
    chatController,
  );
}
