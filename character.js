/* شخصية بيكي — بورتريه مرسوم + طبقة حركة فوقه
   الصورة: becky-portrait.jpg (خلفية المسرح) — والـSVG ده للحركة بس:
   رمش (lid) / كلام (mouth) / نور الوش (light)
   إحداثيات الرمش والفم بالبكسل على صورة 1024×1024 — أي صورة جديدة تحتاج ضبط تاني.
   أي شخصية تانية: نفس الشكل، وأجزاؤها متعلّمة بـ data-part
   © جمال أيمن */
window.CHARACTERS = {
  becky: {
    id: 'becky',
    name: { ar: 'بيكي', en: 'Becky' },
    author: 'جمال أيمن',
    langs: ['ar-EG', 'en-US'],
    tier: 'free',
    portrait: 'becky-portrait.jpg',
    svg: `
      <svg viewBox="0 0 1024 1024" preserveAspectRatio="xMidYMid meet" role="img" aria-label="بيكي">
        <defs>
          <filter id="lidBlur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>
          <filter id="mouthBlur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.5"/></filter>
          <radialGradient id="faceLight" cx="40%" cy="26%" r="58%">
            <stop offset="0%" stop-color="#FFE0AE" stop-opacity=".5"/>
            <stop offset="55%" stop-color="#FFC489" stop-opacity=".1"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="coolShade" cx="80%" cy="72%" r="58%">
            <stop offset="0%" stop-color="#2A1B22" stop-opacity=".32"/>
            <stop offset="100%" stop-color="#2A1B22" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <!-- إضاءة الوش: بتزيد لما تتكلم -->
        <g data-part="light">
          <rect width="1024" height="1024" fill="url(#faceLight)" opacity="var(--light,0.22)" style="mix-blend-mode:screen"/>
          <rect width="1024" height="1024" fill="url(#coolShade)" opacity=".5"/>
        </g>

        <!-- جفون: كل جفن متمركز على عينه، بيقفل لتحت لما يرمش -->
        <g data-part="lid">
          <ellipse cx="568" cy="338" rx="56" ry="29" fill="#C87C4C" opacity=".97" filter="url(#lidBlur)"/>
          <ellipse cx="712" cy="333" rx="58" ry="29" fill="#C87C4C" opacity=".97" filter="url(#lidBlur)"/>
        </g>

        <!-- فم: يفتح ويقفل مع الكلام -->
        <ellipse data-part="mouth" cx="645" cy="471" rx="41" ry="0" fill="#3B0A08" opacity=".55" filter="url(#mouthBlur)"/>
        <ellipse data-part="mouthGlow" cx="645" cy="486" rx="27" ry="0" fill="#C04A46" opacity=".3" filter="url(#mouthBlur)"/>
      </svg>
    `
  }
};
