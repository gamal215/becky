/* شخصية بيكي — بورتريه مرسوم + طبقة حركة فوقه
   الصورة: becky-portrait.png (خلفية المسرح) — والـSVG ده للحركة بس:
   رمش (lid) / كلام (mouth) / نور الوش (light)
   أي شخصية تانية: نفس الشكل، وأجزاؤها متعلّمة بـ data-part
   © جمال أيمن */
window.CHARACTERS = {
  becky: {
    id: 'becky',
    name: { ar: 'بيكي', en: 'Becky' },
    author: 'جمال أيمن',
    langs: ['ar-EG', 'en-US'],
    tier: 'free',
    portrait: 'becky-portrait.png',
    svg: `
      <svg viewBox="0 0 1024 1024" preserveAspectRatio="xMidYMid meet" role="img" aria-label="بيكي">
        <defs>
          <filter id="lidBlur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="7"/></filter>
          <filter id="mouthBlur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4"/></filter>
          <radialGradient id="faceLight" cx="34%" cy="20%" r="62%">
            <stop offset="0%" stop-color="#FFE3B0" stop-opacity=".55"/>
            <stop offset="55%" stop-color="#FFC98A" stop-opacity=".12"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="coolShade" cx="78%" cy="70%" r="60%">
            <stop offset="0%" stop-color="#2A1B22" stop-opacity=".35"/>
            <stop offset="100%" stop-color="#2A1B22" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <!-- إضاءة الوش: بتزيد لما تتكلم -->
        <g data-part="light">
          <rect width="1024" height="1024" fill="url(#faceLight)" opacity="var(--light,0.25)" style="mix-blend-mode:screen"/>
          <rect width="1024" height="1024" fill="url(#coolShade)" opacity=".55"/>
        </g>

        <!-- جفون: تنزل ترمش -->
        <g data-part="lid">
          <ellipse cx="400" cy="408" rx="76" ry="44" fill="#D9A176" opacity=".97" filter="url(#lidBlur)"/>
          <ellipse cx="614" cy="402" rx="74" ry="43" fill="#D9A176" opacity=".97" filter="url(#lidBlur)"/>
          <path d="M330 408 C360 380 444 378 474 406" fill="none" stroke="#8A5238" stroke-width="7" opacity=".45" filter="url(#lidBlur)"/>
          <path d="M546 402 C576 374 660 372 688 400" fill="none" stroke="#8A5238" stroke-width="7" opacity=".45" filter="url(#lidBlur)"/>
        </g>

        <!-- فم: يفتح ويقفل مع الكلام -->
        <ellipse data-part="mouth" cx="520" cy="578" rx="48" ry="0" fill="#5B2222" opacity=".5" filter="url(#mouthBlur)"/>
        <ellipse data-part="mouthGlow" cx="520" cy="596" rx="34" ry="0" fill="#E9A9A2" opacity=".3" filter="url(#mouthBlur)"/>
      </svg>
    `
  }
};
