import { FastifyRequest, FastifyReply } from 'fastify';
import Perplexity from '@perplexity-ai/perplexity_ai';
import {
  ChatRequestBody,
  ChatResponseBody,
  ErrorResponseBody,
} from '@/types/app.types';
import { SYSTEM_PROMPT } from '@/utils/prompt';
import { sanitizeMessages } from '@/utils/sanitizeMessages';

//conversao filtro do ar 71368961

function validateMessages(
  messages: Array<{ role: string; content: string }>,
): string | null {
  if (messages[0]?.role !== 'user') {
    return 'A primeira mensagem deve ser do usuário.';
  }
  for (let i = 1; i < messages.length; i++) {
    if (messages[i].role === messages[i - 1].role) {
      return `Mensagens consecutivas com o mesmo role na posição ${i}.`;
    }
  }
  return null;
}

export async function chatController(
  request: FastifyRequest<{ Body: ChatRequestBody }>,
  reply: FastifyReply,
): Promise<ChatResponseBody | ErrorResponseBody> {
  console.log(process.env.PERPLEXITY_API_KEY);

  if (!process.env.PERPLEXITY_API_KEY) {
    reply.status(500);
    return { error: 'PERPLEXITY_API_KEY não configurada no servidor.' };
  }

  const client = new Perplexity();

  const { messages } = request.body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    reply.status(400);
    return { error: 'Campo "messages" é obrigatório e deve ser um array.' };
  }

  const validationError = validateMessages(messages);
  if (validationError) {
    request.log.warn({ messages }, `Histórico inválido: ${validationError}`);
    reply.status(400);
    return { error: `Histórico de mensagens inválido: ${validationError}` };
  }

  try {
    const response = await client.chat.completions.create({
      model: 'sonar-pro',
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      // max_tokens: 1024,
      temperature: 0.1,
      web_search_options: {
        search_type: 'pro',
      },
      // search_domain_filter: [
      //   'agrotrator.com',
      //   'mann-filter',
      //   'wendtparts.com',
      //   'mann-filter',
      //   'makine.com',
      //   'airfilter-crossreference.com',
      //   'tecconstore.com',
      //   'excofilter',
      //   'masseyparts',
      //   'tratoraco.com',
      //   'filterdiscounters.com',
      //   'en.wikipedia',
      //   'wincongen',
      //   'mgpecas.com',
      // ],
    });

    const replyContent = response.choices?.[0]?.message?.content ?? '';

    const citations: string[] =
      (response as unknown as { citations?: string[] }).citations ?? [];

    return { reply: replyContent as string, citations };
  } catch (err) {
    if (err instanceof Perplexity.APIError) {
      request.log.error(
        { status: err.status, name: err.name },
        'Perplexity API error',
      );
      reply.status(err.status ?? 500);
      return { error: `Erro na API Perplexity: ${err.message}` };
    }

    request.log.error(err, 'Unexpected error');
    reply.status(500);
    return { error: 'Erro interno ao consultar a API Perplexity.' };
  }
}
