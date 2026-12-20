/* شخصية بيكي — رسمة ومعلومات صاحبها
   أي شخصية تانية: نفس الشكل، وأجزاؤها متعلّمة بـ data-part="head|bust|lid|mouth|strand"
   © جمال أيمن */
window.CHARACTERS = {
  becky: {
    id: 'becky',
    name: { ar: 'بيكي', en: 'Becky' },
    author: 'جمال أيمن',
    langs: ['ar-EG', 'en-US'],
    tier: 'free',
    svg: `
<svg id="becky" viewBox="0 0 340 340" role="img" aria-label="بيكي">
        <defs>
          <radialGradient id="bgGlow" cx="50%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#7A5643" stop-opacity=".9"/>
            <stop offset="45%" stop-color="#3F2F2C" stop-opacity=".7"/>
            <stop offset="100%" stop-color="#1B171A" stop-opacity=".25"/>
          </radialGradient>
          <linearGradient id="skin" x1=".25" y1="0" x2=".85" y2="1">
            <stop offset="0%" stop-color="#F7D2AE"/>
            <stop offset="45%" stop-color="#E8B88F"/>
            <stop offset="100%" stop-color="#C68A61"/>
          </linearGradient>
          <linearGradient id="skinShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#C38765"/>
            <stop offset="100%" stop-color="#9E6646"/>
          </linearGradient>
          <linearGradient id="hair" x1=".15" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#513A3E"/>
            <stop offset="38%" stop-color="#2E2126"/>
            <stop offset="100%" stop-color="#171114"/>
          </linearGradient>
          <linearGradient id="hairLight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#A07365" stop-opacity=".8"/>
            <stop offset="100%" stop-color="#3A2A2E" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="linen" x1=".25" y1="0" x2=".75" y2="1">
            <stop offset="0%" stop-color="#F7EFE1"/>
            <stop offset="55%" stop-color="#E0D4BD"/>
            <stop offset="100%" stop-color="#B2A186"/>
          </linearGradient>
          <linearGradient id="iris" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#5E3618"/>
            <stop offset="48%" stop-color="#A96A31"/>
            <stop offset="100%" stop-color="#E3B26C"/>
          </linearGradient>
          <linearGradient id="lip" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#AE6060"/>
            <stop offset="100%" stop-color="#8B4747"/>
          </linearGradient>
          <radialGradient id="blush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#DE7A6B" stop-opacity=".3"/>
            <stop offset="100%" stop-color="#DE7A6B" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="rim" cx="26%" cy="14%" r="66%">
            <stop offset="0%" stop-color="#FFF2E0" stop-opacity=".5"/>
            <stop offset="55%" stop-color="#FFF2E0" stop-opacity="0"/>
          </radialGradient>
          <filter id="soft" x="-45%" y="-45%" width="190%" height="190%"><feGaussianBlur stdDeviation="9"/></filter>
          <filter id="soft2" x="-45%" y="-45%" width="190%" height="190%"><feGaussianBlur stdDeviation="4"/></filter>
          <filter id="soft3" x="-45%" y="-45%" width="190%" height="190%"><feGaussianBlur stdDeviation="1.8"/></filter>
        </defs>

        <rect width="340" height="340" fill="url(#bgGlow)"/>

        <g id="bust" data-part="bust">
          <!-- shoulders + blouse -->
          <path d="M-14 340 C-8 300 34 266 96 256 C130 250 210 250 244 256 C306 266 348 300 354 340 Z" fill="url(#linen)"/>
          <path d="M-14 340 C-8 300 34 266 96 256 C130 250 210 250 244 256 C306 266 348 300 354 340 Z" fill="url(#rim)" opacity=".45"/>
          <!-- sleeve seams -->
          <path d="M56 300 C74 276 96 264 122 260" fill="none" stroke="#A8957B" stroke-width="1.8" opacity=".35"/>
          <path d="M284 300 C266 276 244 264 218 260" fill="none" stroke="#A8957B" stroke-width="1.8" opacity=".35"/>
          <!-- collar scoop -->
          <path d="M136 258 C146 288 194 288 204 258" fill="#EAE0CD"/>
          <path d="M136 258 C146 288 194 288 204 258" fill="none" stroke="#BCAB92" stroke-width="2.4" opacity=".85"/>
          <path d="M136 258 C146 282 194 282 204 258" fill="none" stroke="#FFFFFF" stroke-width="1.2" opacity=".4"/>
          <!-- folds -->
          <path d="M104 320 C120 300 142 292 164 292" fill="none" stroke="#B0A086" stroke-width="1.5" opacity=".35"/>
          <path d="M236 320 C220 300 198 292 176 292" fill="none" stroke="#B0A086" stroke-width="1.5" opacity=".35"/>
          <circle cx="170" cy="300" r="3.8" fill="#D3FD37" opacity=".85"/>

          <!-- neck -->
          <path d="M155 190 h30 v48 c0 12 -30 12 -30 0 z" fill="url(#skin)"/>
          <path d="M155 190 h30 v9 c-8 10 -22 10 -30 0 z" fill="#8B5838" opacity=".38"/>
          <path d="M158 194 v40" stroke="#E4B08A" stroke-width="4" opacity=".18" stroke-linecap="round"/>
          <ellipse cx="170" cy="246" rx="19" ry="7" fill="#8B5838" opacity=".2" filter="url(#soft2)"/>

          <g id="head" data-part="head">
            <!-- hair mass -->
            <path d="M72 146 C68 74 108 26 170 26 C232 26 272 74 268 146
                     C266 194 278 244 294 288 C262 284 234 262 226 232 L114 232
                     C106 262 78 284 46 288 C62 244 74 194 72 146 Z" fill="url(#hair)"/>
            <!-- ears -->
            <ellipse cx="98" cy="152" rx="7" ry="11.5" fill="url(#skinShade)"/>
            <ellipse cx="242" cy="152" rx="7" ry="11.5" fill="url(#skinShade)"/>

            <!-- face -->
            <path d="M100 116 C100 80 130 52 170 52 C210 52 240 80 240 116 C240 160 232 192 212 214
                     C198 229 184 238 170 238 C156 238 142 229 128 214 C108 192 100 160 100 116 Z" fill="url(#skin)"/>
            <path d="M100 116 C100 80 130 52 170 52 C210 52 240 80 240 116 C240 160 232 192 212 214
                     C198 229 184 238 170 238 C156 238 142 229 128 214 C108 192 100 160 100 116 Z" fill="url(#rim)"/>
            <!-- side shadow -->
            <path d="M222 120 C230 162 218 198 200 218 C216 196 224 162 222 120 Z" fill="#9E6646" opacity=".42" filter="url(#soft)"/>
            <path d="M124 204 C136 222 152 232 170 234 C152 234 136 224 124 204 Z" fill="#9E6646" opacity=".26" filter="url(#soft2)"/>
            <ellipse cx="170" cy="224" rx="24" ry="11" fill="#FFFFFF" opacity=".05" filter="url(#soft)"/>
            <!-- forehead shadow under fringe -->
            <path d="M104 104 C120 122 150 130 176 122 C196 116 208 104 214 90 C224 104 232 112 236 118
                     C226 132 206 140 182 140 C152 140 122 130 104 104 Z" fill="#A56C4B" opacity=".18" filter="url(#soft2)"/>

            <!-- fringe: sweep from right temple across -->
            <path d="M100 116 C102 78 130 50 170 50 C208 50 236 68 246 96
                     C240 82 226 72 210 72 C202 92 182 106 158 110 C138 113 118 108 106 98
                     C102 103 100 110 100 116 Z" fill="url(#hair)"/>
            <path d="M210 72 C198 94 176 108 152 110 C134 112 116 108 106 98
                     C122 116 146 120 166 114 C188 108 202 92 210 72 Z" fill="url(#hairLight)" opacity=".65"/>
            <path d="M120 66 C140 48 166 40 194 44" fill="none" stroke="url(#hairLight)" stroke-width="7" stroke-linecap="round" opacity=".5" filter="url(#soft2)"/>

            <!-- front strands -->
            <path data-part="strand" d="M102 122 C96 164 100 204 88 244 C108 230 116 194 114 156 C113 142 108 130 102 122 Z" fill="url(#hair)"/>
            <path data-part="strand" d="M238 120 C244 162 240 204 252 244 C232 230 224 194 226 156 C227 142 232 128 238 120 Z" fill="url(#hair)"/>

            <!-- brows -->
            <path d="M128 112 C138 105 154 105 162 110" fill="none" stroke="#2B1F24" stroke-width="4" stroke-linecap="round" opacity=".92"/>
            <path d="M178 110 C186 105 202 105 212 112" fill="none" stroke="#2B1F24" stroke-width="4" stroke-linecap="round" opacity=".92"/>

            <!-- eyes -->
            <g>
              <path d="M131 139 C134 131 141 127 148 128 C155 129 159 133 160 139 C157 147 150 150 143 149 C137 148 132 144 131 139 Z" fill="#FFF8F1"/>
              <path d="M209 139 C206 131 199 127 192 128 C185 129 181 133 180 139 C183 147 190 150 197 149 C203 148 208 144 209 139 Z" fill="#FFF8F1"/>
              <circle cx="146" cy="139" r="7.4" fill="url(#iris)"/>
              <circle cx="194" cy="139" r="7.4" fill="url(#iris)"/>
              <circle cx="146" cy="139" r="3.3" fill="#1B1316"/>
              <circle cx="194" cy="139" r="3.3" fill="#1B1316"/>
              <circle cx="143.6" cy="136.2" r="2.1" fill="#FFFFFF" opacity=".95"/>
              <circle cx="191.6" cy="136.2" r="2.1" fill="#FFFFFF" opacity=".95"/>
              <!-- lash line -->
              <path d="M129 139 C132 128 142 123 151 125" fill="none" stroke="#1E1518" stroke-width="4.2" stroke-linecap="round"/>
              <path d="M211 139 C208 128 198 123 189 125" fill="none" stroke="#1E1518" stroke-width="4.2" stroke-linecap="round"/>
              <!-- crease -->
              <path d="M131 130 C139 121 153 119 162 125" fill="none" stroke="#A56C4B" stroke-width="1.5" opacity=".3"/>
              <path d="M209 130 C201 121 187 119 178 125" fill="none" stroke="#A56C4B" stroke-width="1.5" opacity=".3"/>
              <!-- lower lid -->
              <path d="M135 145 C141 149 151 149 157 144" fill="none" stroke="#8B5838" stroke-width="1.1" opacity=".28"/>
              <path d="M205 145 C199 149 189 149 183 144" fill="none" stroke="#8B5838" stroke-width="1.1" opacity=".28"/>
              <ellipse class="lid" data-part="lid" cx="146" cy="139" rx="18" ry="12" fill="url(#skin)"/>
              <ellipse class="lid lidR" data-part="lid" cx="194" cy="139" rx="18" ry="12" fill="url(#skin)"/>
            </g>

            <!-- nose -->
            <path d="M170 148 C167 162 164 172 168 178" fill="none" stroke="#A56C4B" stroke-width="2" stroke-linecap="round" opacity=".35"/>
            <path d="M164 180 C167 183 173 183 176 180" fill="none" stroke="#8B5838" stroke-width="1.5" stroke-linecap="round" opacity=".4"/>
            <ellipse cx="170" cy="182" rx="7" ry="3" fill="#8B5838" opacity=".1" filter="url(#soft3)"/>

            <!-- blush -->
            <ellipse cx="130" cy="166" rx="15" ry="9" fill="url(#blush)"/>
            <ellipse cx="210" cy="166" rx="15" ry="9" fill="url(#blush)"/>

            <!-- lips -->
            <g id="mouthG">
              <path d="M157 194 C162 190 167 189 170 191 C173 189 178 190 183 194 C177 197 163 197 157 194 Z" fill="url(#lip)"/>
              <path d="M157 195 C163 202 177 202 183 195 C177 200 163 200 157 195 Z" fill="#C07070"/>
              <path d="M157 194 C164 197 176 197 183 194" fill="none" stroke="#783838" stroke-width="1.1" stroke-linecap="round" opacity=".7"/>
              <ellipse id="mouthOpen" data-part="mouth" cx="170" cy="196" rx="9" ry="0" fill="#5A2828"/>
            </g>
            <ellipse cx="170" cy="216" rx="19" ry="7" fill="#FFFFFF" opacity=".06" filter="url(#soft3)"/>
          </g>
        </g>
      </svg>
    `
  }
};
