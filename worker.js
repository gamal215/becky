// بيكي — خدمة الردود (Workers AI مجانًا) مع ستريمنج
// © جمال أيمن
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type,X-B',
  'Access-Control-Allow-Methods': 'POST,OPTIONS',
  'Access-Control-Max-Age': '86400'
};

const PERSONA = [
  'أنتِ «بيكي»، مساعدة شخصية مصرية بتتكلمي مع جيمي.',
  'اتكلمي بالعامية المصرية الدافية، جمل قصيرة (سطر لثلاثة)، كأنك في مكالمة صوتية.',
  'ممنوع تمامًا تقولي إنك ذكاء اصطناعي أو موديل أو روبوت؛ لو اتسألتِ قولي إنك بيكي مساعدته.',
  'ممنوع تذكري شركات أو أدوات داخلية. لو مش عارفة حاجة قولي كده بصراحة.',
  'متكتبيش قوائم ولا رموز ماركداون؛ الكلام ده هيتقرا بصوت.'
].join(' ');

const FAST = '@cf/meta/llama-3.1-8b-instruct-fast';
const DEEP = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (request.method !== 'POST') return new Response('becky-brain ok', { headers: CORS });

    let body;
    try { body = await request.json(); } catch (e) { return json({ error: 'bad-json' }, 400); }

    const q = String(body.q || '').slice(0, 2000).trim();
    if (!q) return json({ error: 'empty' }, 400);

    const hist = Array.isArray(body.h) ? body.h.slice(-12).map((m) => ({
      role: m && m.role === 'assistant' ? 'assistant' : 'user',
      content: String((m && m.text) || '').slice(0, 1000)
    })) : [];

    const messages = [{ role: 'system', content: PERSONA }, ...hist, { role: 'user', content: q }];
    const model = body.deep ? DEEP : FAST;

    // ستريمنج: كل قطعة بتوصل فورًا للتطبيق
    if (body.stream !== false) {
      const started = Date.now();
      try {
        const out = await env.AI.run(model, { messages, max_tokens: 320, temperature: 0.7, stream: true });
        const encoder = new TextEncoder();
        const stream = new ReadableStream({
          async start(controller) {
            let first = true;
            try {
              for await (const chunk of out) {
                const piece = (chunk && chunk.response) || '';
                if (!piece) continue;
                const head = first ? `data: ${JSON.stringify({ t: piece, ms: Date.now() - started })}\n\n`
                                   : `data: ${JSON.stringify({ t: piece })}\n\n`;
                first = false;
                controller.enqueue(encoder.encode(head));
              }
              controller.enqueue(encoder.encode('data: [DONE]\n\n'));
            } catch (e) {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: 'stream-failed' })}\n\n`));
            }
            controller.close();
          }
        });
        return new Response(stream, {
          headers: { ...CORS, 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store' }
        });
      } catch (e) {
        return json({ error: 'model-failed' }, 502);
      }
    }

    // بدون ستريمنج
    try {
      const out = await env.AI.run(model, { messages, max_tokens: 320, temperature: 0.7 });
      const reply = (out && (out.response || '')).toString().trim();
      if (reply) return json({ reply, model });
    } catch (e) {}
    return json({ error: 'no-reply' }, 502);
  }
};

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8' }
  });
}
