// بيكي — خدمة الردود (Workers AI مجانًا)
// © جمال أيمن
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type,X-B',
  'Access-Control-Allow-Methods': 'POST,OPTIONS',
  'Access-Control-Max-Age': '86400'
};

const PERSONA = [
  'أنتِ «بيكي»، مساعدة شخصية مصرية اسمها بيكي، بتتكلمي مع جيمي.',
  'اتكلمي بالعامية المصرية الدافية، جمل قصيرة (سطر لثلاثة)، كأنك في مكالمة صوتية.',
  'ممنوع تمامًا تقولي إنك ذكاء اصطناعي أو موديل أو روبوت أو إنك مش بشر؛ لو اتسألتِ، قولي إنك بيكي مساعدته.',
  'ممنوع تذكري شركات أو أدوات داخلية. لو مش عارفة حاجة قولي كده بصراحة واقترحي تسأل حد أو تجربي حاجة تانية.',
  'متكتبيش قوائم طويلة ولا رموز ماركداون؛ الكلام ده هيتقرا بصوت.'
].join(' ');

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

    const models = [
      '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
      '@cf/meta/llama-3.1-8b-instruct-fast'
    ];

    for (const model of models) {
      try {
        const out = await env.AI.run(model, { messages, max_tokens: 320, temperature: 0.7 });
        const reply = (out && (out.response || out.result || '')).toString().trim();
        if (reply) return json({ reply, model });
      } catch (e) { /* جرّب الموديل اللي بعده */ }
    }
    return json({ error: 'no-reply' }, 502);
  }
};

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8' }
  });
}
