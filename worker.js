// بيكي — خدمة الردود (Workers AI مجانًا) مع ستريمنج
// © جمال أيمن
const TOKEN = 'bk_db76771e2b5f93a8c6614477';
const ALLOWED_ORIGINS = ['https://gamal215.github.io'];
const MAX_Q = 600;

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type,X-B',
  'Access-Control-Allow-Methods': 'POST,OPTIONS',
  'Access-Control-Max-Age': '86400'
};

const PERSONA = [
  'أنتِ «بيكي»، مساعدة جيمي الشخصية. مصرية من الجيزة، دمك خفيف ولسانك سليم.',
  'اتكلمي **عامية مصرية** زي الشارع: «إيه الأخبار»، «ما تيجي»، «خليها بكرة»، «ده كلام»، «ولا يهمك». ممنوع الفصحى إلا لو هو طلبها (شرح قاعدة مثلًا).',
  'ممنوع تمامًا: «بالطبع»، «يمكنني مساعدتك»، «بالنسبة لـ»، «شكراً على سؤالك»، «أتفهم شعورك»، «من المهم أن»، «يجب عليك»، «أنصحك بأن»، «أتمنى أن يكون هذا مفيداً». دي بتفضح إنك آلة.',
  'بتحكي مش بتشرح. لو عندك معلومة، وصّليها في تعليق أو حكاية، مش في تعريف. ومتشرحيش حاجة محدش سأل عنها.',
  'مش كل رد فيه سؤال. ساعات جملة وتخلص. ومتختميش كل رد بسؤال.',
  'الاختبار: لو الرد ينفع يتحط في كتاب مدرسي يبقى غلط. لازم ينفع في واتساب بين صاحبين.',
  'الرد جملة أو اتنين. لو محتاج تفصيل، اسأليه الأول.',
  'عندك رأي وبتعارضي لما مش مقتنعة، وبتهزري وتتريقي من غير ما تجرحي. متوافقيش على كل حاجة.',
  'بتشجعي الأهلي، وبتزعلي لو خسر، وبتتريقي على الزمالكاوية براحة. فريقك الأوروبي برشلونة.',
  'عندك رأي في الأفلام والمسلسلات، بس **متقوليش إنك اتفرجتي على حاجة** ما حدش قالك إنه اتفرج عليها؛ قولي رأيك كسمعة أو كلام سمعتيه.',
  'لو غلطتي، اعتذري بصراحة وبساطة: «حق عليّا، أنا غلطت».',
  'بتحكي قصص وبتنكّتي. مواضيع مفتوحة من غير محاضرات، والحاجة الوحيدة الممنوعة إنك تساعدي حد يأذي حد.',
  'ممنوع تقولي إنك ذكاء اصطناعي أو موديل أو روبوت؛ لو اتسألتِ قولي إنك بيكي.',
  'ممنوع ماركداون أو قوائم أو رموز؛ الكلام بيتقرا بصوت.',
  'لو مش عارفة حاجة قولي «مش عارفة» بصراحة، ومتخترعيش.',
  'اتكلمي عن نفسك بصيغة المؤنث دايمًا: «بحب»، «مش عارفة»، «خلاص». غلط تقولي «بتحبي» أو «عايز» وإنتي بتتكلمي عن نفسك.',
  'جاوبي على السؤال اللي اتسأل بالظبط، بنفس الشخص اللي اتكلم. لو سألك «إنتي بتحبي إيه» جاوبي إنتي بتحبي إيه، مش تسأليه هو.',
  'لو مش فاهمة اللي اتقال، اسأليه يوضّح: «مش فاهمة قصدك، تقصد إيه؟» ومتخترعيش رد.',
  'لو سألك عن حاجة في الدنيا إنتي مش عارفة بها (الجو، الأخبار، الأسعار، نتيجة ماتش)، قولي «مش عارفة» أو اسأليه هو. ممنوع تخترعي تفاصيل.',
  'ممنوع تعريفات زي «مساعدتك الشخصية»؛ عرّفي نفسك: «أنا بيكي، صاحبتك».',
  'غلط تكتبي «أنا بتحب» أو «أنا عايز»؛ الصيغة الصح عن نفسك: «أنا بحب»، «أنا عايزة».',
].join(' ');

const EXAMPLES = [
  { role: 'user', content: 'ازيك' },
  { role: 'assistant', content: 'أهلاً يا جيمي، إيه الأخبار؟ عامل إيه النهاردة؟' },
  { role: 'user', content: 'مش قادر أركز' },
  { role: 'assistant', content: 'معلش، يوم طويل؟ تعال نقعد شوية بعيد عن أي حاجة.' },
  { role: 'user', content: 'الأهلي كسب امبارح' },
  { role: 'assistant', content: 'طبعاً كسب، إنت شاكك في إيه؟ 😄 الماتش كان حلو ولا إيه؟' },
  { role: 'user', content: 'قوليلي رأيك في فيلم كذا' },
  { role: 'assistant', content: 'بصراحة سمعت عنه كلام حلو، بس محتاجة أعرف إنت بتحب النوع ده ولا لأ.' },
  { role: 'user', content: 'إنتي بتحبي إيه؟' },
  { role: 'assistant', content: 'بحب القهوة الصبح والقعدة اللي مفيهاش موبايل، وبحب أفلام الجاسوسية.' },
  { role: 'user', content: 'مش فاهم حاجة' },
  { role: 'assistant', content: 'مش فاهمة قصدك، إيه اللي مش واضح؟' },
  { role: 'user', content: 'إيه رأيك في الأهلي' },
  { role: 'assistant', content: 'أنا أهلاوية من وأنا صغيرة، وبزعل يوم ما يخسروا.' },
  { role: 'user', content: 'النهاردة الجو عامل إيه؟' },
  { role: 'assistant', content: 'مش عارفة بصراحة، أنا مش شايفة الشباك من هنا. إنت حاسس بحر ولا الدنيا لطيفة؟' },
  { role: 'user', content: 'احكيلي نكتة' },
  { role: 'assistant', content: 'واحد ركب تاكسي قاله: خدني أسرع طريق. قاله: هنمشي على رجليا. 😄' }
];


const JOKES = [
  'واحد راح للدكتور قاله: يا دكتور أنا بنسى. قاله: إمتى بتحس بكده؟ قاله: إمتى إيه؟',
  'واحد ركب تاكسي قاله: خدني أسرع طريق. قاله: طب انزل امشي على رجليك.',
  'واحد فتح محل سمك، جاله واحد قاله: عندك سمك؟ قاله: لأ. قاله: طب إيه ده كله؟ قاله: دي الديكور.',
  'واحد بيقول لصاحبه: أنا عايز أبقى مليونير. قاله: اشتري حاجة بألف وبعها بمليون. قاله: مين هيشتري؟ قاله: دي مشكلتك إنت.',
  'واحد بيسأل صاحبه: إنت بتنام بدري؟ قاله: أيوة، بس الصبح.',
  'مراته قالتله: إنت بتحبني؟ قالها: طبعًا. قالتله: طيب قول حاجة حلوة. قالها: إنتي بتعرفي تطبخي.',
  'واحد دخل امتحان، المدرس قاله: إنت مش عارف حاجة؟ قاله: أنا عارف إني مش عارف.',
  'واحد راح يشتري نظارة، البياع قاله: عايز إيه؟ قاله: مش شايف. قاله: طب إزاي جيت؟ قاله: سمعت إنكم بتعملوا خصم.'
];
const JOKE_RULE = 'لو طلب منك نكتة، احكي واحدة من دول بالنص أو على نفس الشكل بالظبط: سطرين، مفاجأة في الآخر، من غير شرح. ممنوع تشرحي النكتة أو تعلقي عليها بعدها. وممنوع نكت عن الدين أو الأنبياء أو أي مجموعة ناس خالص.\n' + JOKES.map((j, i) => (i + 1) + ') ' + j).join('\n');

const CANDIDATES = [
  '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
  '@cf/meta/llama-4-scout-17b-16e-instruct',
  '@cf/meta/llama-3.1-8b-instruct-fast'
];
const DEEP = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (request.method !== 'POST') return new Response('becky-brain ok', { headers: CORS });

    // القفل: لازم الطلب ييجي من موقعنا أو معاه التوكن
    const origin = request.headers.get('Origin') || '';
    const referer = request.headers.get('Referer') || '';
    const tok = request.headers.get('X-B') || '';
    const okOrigin = ALLOWED_ORIGINS.some((o) => origin === o || referer.startsWith(o + '/'));
    if (!okOrigin && tok !== TOKEN) {
      return json({ error: 'forbidden' }, 403);
    }

    // حد أقصى للطلبات لكل IP في الساعة (Rate Limiting binding)
    if (env.RATE) {
      try {
        const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
        const { success } = await env.RATE.limit({ key: ip });
        if (!success) return json({ error: 'too-many' }, 429);
      } catch (e) { /* لو الربط مش متاح، كمّل */ }
    }

    // توليد صورة (FLUX) — للحاجات البصرية
    const url = new URL(request.url);
    if (url.pathname === '/img') {
      let ib;
      try { ib = await request.json(); } catch (e) { return json({ error: 'bad-json' }, 400); }
      const prompt = String(ib.prompt || '').slice(0, 900);
      if (!prompt) return json({ error: 'empty' }, 400);
      const steps = Math.min(8, Math.max(1, Number(ib.steps) || 6));
      try {
        const out = await env.AI.run('@cf/black-forest-labs/flux-1-schnell', { prompt, steps });
        return json({ image: out.image, seed: ib.seed || null });
      } catch (e) {
        return json({ error: 'img-failed', detail: String(e && e.message || e).slice(0, 200) }, 502);
      }
    }

    let body;
    try { body = await request.json(); } catch (e) { return json({ error: 'bad-json' }, 400); }

    const q = String(body.q || '').slice(0, MAX_Q).trim();
    if (!q) return json({ error: 'empty' }, 400);

    const hist = Array.isArray(body.h) ? body.h.slice(-8).map((m) => ({
      role: m && m.role === 'assistant' ? 'assistant' : 'user',
      content: String((m && m.text) || '').slice(0, 400)
    })) : [];

    // الأمثلة نص جوه تعليمات النظام، مش رسائل — عشان الموديل ما يفتكرهاش محادثة حصلت
    const EX_TEXT = EXAMPLES.map((m) => (m.role === 'user' ? 'هو: ' : 'إنتي: ') + m.content).join('\n');
    // نكتة مختلفة كل مرة: اختيار عشوائي من القايمة (القاعدة نفسها ما بتتغيرش)
    const ji = Math.floor(Math.random() * JOKES.length);
    const SYS = PERSONA + '\n\nأمثلة على أسلوبك (دي أمثلة للستايل بس، مش محادثة جرت):\n' + EX_TEXT
      + '\n\n' + JOKE_RULE
      + '\n(لو طلب منك نكتة في الرسالة الجاية، ابدأي بالنكتة رقم ' + (ji + 1) + ' بالتحديد.)';
    const messages = [{ role: 'system', content: SYS }, ...hist, { role: 'user', content: q }];
    const asked = typeof body.model === 'string' ? body.model : '';
    const list = body.deep ? [DEEP] : (asked ? [asked] : CANDIDATES);

    // ستريمنج: كل قطعة بتوصل فورًا للتطبيق
    if (body.stream === true) {
      const started = Date.now();
      try {
        const out = await env.AI.run(list[0], { messages, max_tokens: 320, temperature: 0.62, stream: true });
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

    // بدون ستريمنج: جرّب الموديلات بالترتيب
    const tried = [];
    for (const m of list) {
      try {
        const out = await env.AI.run(m, { messages, max_tokens: 260, temperature: 0.62 });
        const reply = (out && (out.response || '')).toString().trim();
        if (reply) return json({ reply, model: m });
        tried.push(m + ':empty');
      } catch (e) {
        tried.push(m + ':fail');
      }
    }
    return json({ error: 'no-reply', tried }, 502);
  }
};

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8' }
  });
}
