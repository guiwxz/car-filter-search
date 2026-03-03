export function sanitizeMessages(
  messages: Array<{ role: string; content: string }>,
) {
  const result: Array<{ role: string; content: string }> = [];
  for (const msg of messages) {
    const last = result[result.length - 1];
    if (last && last.role === msg.role) {
      last.content += '\n\n' + msg.content;
    } else {
      result.push({ ...msg });
    }
  }
  if (result.length > 0 && result[0].role !== 'user') {
    result.shift();
  }
  return result;
}
