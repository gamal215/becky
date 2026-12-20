/* شخصية بيكي — رسمة مرسومة بإيد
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
      <svg viewBox="0 0 340 340" role="img" aria-label="بيكي">
        <defs>
          <!-- إضاءة دافية من فوق شمال -->
          <radialGradient id="keyLight" cx="32%" cy="18%" r="72%">
            <stop offset="0%" stop-color="#FFD9AE" stop-opacity=".55"/>
            <stop offset="45%" stop-color="#FFC48A" stop-opacity=".14"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="bgGlow" cx="50%" cy="34%" r="74%">
            <stop offset="0%" stop-color="#6E4B38" stop-opacity=".95"/>
            <stop offset="42%" stop-color="#3B2B27" stop-opacity=".8"/>
            <stop offset="100%" stop-color="#151215" stop-opacity=".3"/>
          </radialGradient>
          <linearGradient id="skin" x1=".28" y1="0" x2=".82" y2="1">
            <stop offset="0%" stop-color="#F8D3AE"/>
            <stop offset="38%" stop-color="#EDBB93"/>
            <stop offset="72%" stop-color="#D89A6F"/>
            <stop offset="100%" stop-color="#BC7C55"/>
          </linearGradient>
          <linearGradient id="skinDeep" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#C2855F"/>
            <stop offset="100%" stop-color="#9A5F41"/>
          </linearGradient>
          <linearGradient id="hairBase" x1=".1" y1="0" x2=".95" y2="1">
            <stop offset="0%" stop-color="#5A3F41"/>
            <stop offset="34%" stop-color="#33242A"/>
            <stop offset="72%" stop-color="#221820"/>
            <stop offset="100%" stop-color="#150F13"/>
          </linearGradient>
          <linearGradient id="hairShine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#B98A73" stop-opacity=".55"/>
            <stop offset="55%" stop-color="#7A544C" stop-opacity=".18"/>
            <stop offset="100%" stop-color="#3A2A2E" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="linen" x1=".2" y1="0" x2=".8" y2="1">
            <stop offset="0%" stop-color="#FBF3E6"/>
            <stop offset="45%" stop-color="#E6DAC4"/>
            <stop offset="100%" stop-color="#B3A186"/>
          </linearGradient>
          <radialGradient id="iris" cx="40%" cy="30%" r="78%">
            <stop offset="0%" stop-color="#F2D49A"/>
            <stop offset="30%" stop-color="#D19A4E"/>
            <stop offset="62%" stop-color="#9C6527"/>
            <stop offset="88%" stop-color="#5E3A16"/>
            <stop offset="100%" stop-color="#2E1A0A"/>
          </radialGradient>
          <radialGradient id="cheek" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stop-color="#D9766A" stop-opacity=".34"/>
            <stop offset="60%" stop-color="#D9766A" stop-opacity=".16"/>
            <stop offset="100%" stop-color="#D9766A" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="lipTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#B96A67"/>
            <stop offset="100%" stop-color="#8E4746"/>
          </linearGradient>
          <linearGradient id="lipBot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#C77672"/>
            <stop offset="100%" stop-color="#9C5350"/>
          </linearGradient>
          <radialGradient id="blush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#D9766A" stop-opacity=".32"/>
            <stop offset="100%" stop-color="#D9766A" stop-opacity="0"/>
          </radialGradient>
          <!-- ورق/قماش: نويز خفيف يدي إحساس الرسم -->
          <filter id="paint" x="-12%" y="-12%" width="124%" height="124%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" result="n"/>
            <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" xChannelSelector="R" yChannelSelector="G"/>
          </filter>
          <filter id="grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3"/>
            <feColorMatrix type="saturate" values="0"/>
            <feComponentTransfer><feFuncA type="linear" slope="0.06"/></feComponentTransfer>
            <feComposite operator="in" in2="SourceGraphic"/>
          </filter>
          <filter id="soft4" x="-45%" y="-45%" width="190%" height="190%"><feGaussianBlur stdDeviation="4"/></filter>
          <filter id="soft8" x="-45%" y="-45%" width="190%" height="190%"><feGaussianBlur stdDeviation="8"/></filter>
          <filter id="soft14" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>
        </defs>

        <rect width="340" height="340" fill="url(#bgGlow)"/>
        <rect width="340" height="340" fill="url(#keyLight)" id="keyLightRect"/>

        <g id="bust" data-part="bust" filter="url(#paint)">
          <!-- كتفين وقماش كتان -->
          <path d="M-16 340 C-10 300 30 264 92 253 C128 247 212 247 248 253 C310 264 350 300 356 340 Z" fill="url(#linen)"/>
          <path d="M-16 340 C-10 300 30 264 92 253 C128 247 212 247 248 253 C310 264 350 300 356 340 Z" fill="url(#keyLight)" opacity=".5"/>
          <!-- طيّات القماش -->
          <path d="M64 300 C86 278 110 266 134 260" fill="none" stroke="#A28F73" stroke-width="2.2" opacity=".32" stroke-linecap="round"/>
          <path d="M276 300 C254 278 230 266 206 260" fill="none" stroke="#A28F73" stroke-width="2.2" opacity=".32" stroke-linecap="round"/>
          <path d="M118 318 C138 298 156 290 170 289" fill="none" stroke="#B5A488" stroke-width="1.6" opacity=".3" stroke-linecap="round"/>
          <path d="M222 318 C202 298 184 290 170 289" fill="none" stroke="#B5A488" stroke-width="1.6" opacity=".3" stroke-linecap="round"/>
          <!-- ياقة -->
          <path d="M134 256 C144 290 196 290 206 256" fill="#F0E6D4"/>
          <path d="M134 256 C144 290 196 290 206 256" fill="none" stroke="#B9A88D" stroke-width="2.6" opacity=".85"/>
          <path d="M137 258 C146 286 194 286 203 258" fill="none" stroke="#FFFFFF" stroke-width="1.1" opacity=".45"/>
          <circle cx="170" cy="300" r="3.6" fill="#D3FD37" opacity=".8"/>

          <!-- رقبة -->
          <path d="M155 186 C155 212 157 230 161 244 C166 250 174 250 179 244 C183 230 185 212 185 186 Z" fill="url(#skin)"/>
          <path d="M155 186 C155 200 156 210 158 220 C164 228 176 228 182 220 C184 210 185 200 185 186 Z" fill="#8B5637" opacity=".26"/>
          <path d="M159 190 C158 206 159 218 162 230" fill="none" stroke="#F8D3AE" stroke-width="5" opacity=".22" stroke-linecap="round"/>
          <path d="M160 194 C159 210 160 222 163 232" fill="none" stroke="#E7B58D" stroke-width="5" opacity=".25" stroke-linecap="round"/>
          <ellipse cx="170" cy="246" rx="20" ry="7" fill="#6E3F28" opacity=".3" filter="url(#soft4)"/>
          <path d="M150 250 C160 260 180 260 190 250" fill="none" stroke="#6E3F28" stroke-width="7" opacity=".16" filter="url(#soft8)"/>

          <g id="head" data-part="head">
            <!-- كتلة الشعر الخلفية -->
            <path d="M74 150 C68 76 106 24 170 24 C234 24 272 76 266 150 C264 200 276 248 292 292
                     C258 288 230 266 222 234 L118 234 C110 266 82 288 48 292 C64 248 76 200 74 150 Z" fill="url(#hairBase)"/>
            <!-- خصلات طويلة على الكتفين -->
            <path d="M78 150 C74 190 80 232 66 276 C92 262 100 220 96 176 C94 164 86 154 78 150 Z" fill="#241A1F"/>
            <path d="M262 150 C266 190 260 232 274 276 C248 262 240 220 244 176 C246 164 254 154 262 150 Z" fill="#241A1F"/>
            <!-- أذن -->
            <path d="M100 148 C94 142 88 146 88 154 C88 164 94 172 100 172 C104 164 104 154 100 148 Z" fill="url(#skinDeep)"/>
            <path d="M240 148 C246 142 252 146 252 154 C252 164 246 172 240 172 C236 164 236 154 240 148 Z" fill="url(#skinDeep)"/>

            <!-- الوش -->
            <path d="M100 118 C100 80 130 52 170 52 C210 52 240 80 240 118 C240 160 232 192 212 214
                     C198 229 184 238 170 238 C156 238 142 229 128 214 C108 192 100 160 100 118 Z" fill="url(#skin)"/>
            <!-- نور -->
            <path d="M100 118 C100 80 130 52 170 52 C210 52 240 80 240 118 C240 160 232 192 212 214
                     C198 229 184 238 170 238 C156 238 142 229 128 214 C108 192 100 160 100 118 Z" fill="url(#keyLight)"/>
            <!-- ظل الجنبة اليمين -->
            <path d="M218 116 C228 158 216 196 198 216 C214 194 222 158 220 118 Z" fill="#9A5F41" opacity=".45" filter="url(#soft8)"/>
            <!-- خد وعضم الوجنة -->
            <ellipse cx="126" cy="150" rx="16" ry="11" fill="#F8D3AE" opacity=".35" filter="url(#soft8)"/>
            <path d="M120 200 C132 218 148 228 170 230 C150 232 132 222 120 200 Z" fill="#9A5F41" opacity=".3" filter="url(#soft4)"/>
            <!-- ظل تحت الغرة -->
            <path d="M104 104 C122 124 150 132 176 124 C196 118 208 104 214 90 C226 104 234 112 238 118
                     C228 134 206 142 182 142 C152 142 122 132 104 104 Z" fill="#9A5F41" opacity=".22" filter="url(#soft8)"/>

            <!-- غرة: خصلات مرسومة، كل خصلة شكل مت tapered -->
            <path d="M100 118 C102 78 132 48 170 48 C206 48 234 66 245 94
                     C238 78 224 68 208 68 C200 88 182 102 158 106 C138 109 118 104 106 94
                     C102 100 100 110 100 118 Z" fill="url(#hairBase)"/>
            <path d="M208 68 C196 92 174 106 150 108 C132 110 114 106 104 96
                     C120 114 146 118 166 112 C188 106 202 90 208 68 Z" fill="url(#hairShine)" opacity=".8"/>
            <!-- خصلات فوق الجبهة -->
            <path d="M124 74 C140 58 164 50 188 52 C166 56 146 66 134 82 C130 78 127 76 124 74 Z" fill="#6E4A45" opacity=".55"/>
            <path d="M150 62 C168 54 188 54 204 62 C186 62 168 66 154 74 C152 70 151 66 150 62 Z" fill="#8A5F55" opacity=".4"/>
            <path d="M118 88 C132 72 152 62 174 60 C152 66 136 76 126 92 Z" fill="#7A534C" opacity=".45"/>
            <!-- خصلات جانبية -->
            <path data-part="strand" d="M102 120 C98 160 102 200 90 244 C110 230 116 194 114 158 C113 144 108 130 102 120 Z" fill="#2A1E24"/>
            <path d="M96 140 C92 176 96 214 84 252 C100 240 106 206 104 172 C103 158 100 148 96 140 Z" fill="#33242A" opacity=".85"/>
            <path d="M246 138 C250 174 246 212 258 250 C242 238 236 204 238 170 C239 156 242 146 246 138 Z" fill="#33242A" opacity=".8"/>
            <path d="M112 60 C126 44 148 34 172 32" fill="none" stroke="#C89A82" stroke-width="7" opacity=".26" stroke-linecap="round" filter="url(#soft4)"/>
            <path d="M84 128 C78 168 82 212 72 250" fill="none" stroke="#8A5F55" stroke-width="3.4" opacity=".28" stroke-linecap="round" filter="url(#soft4)"/>
            <path d="M106 130 C104 166 108 198 100 228" fill="none" stroke="#6E4A45" stroke-width="3" opacity=".35" stroke-linecap="round"/>
            <path data-part="strand" d="M238 118 C244 158 240 200 252 244 C232 230 226 194 228 158 C229 144 232 130 238 118 Z" fill="#2A1E24"/>
            <path d="M234 130 C236 166 232 198 240 228" fill="none" stroke="#6E4A45" stroke-width="3" opacity=".35" stroke-linecap="round"/>

            <!-- حواجب -->
            <path d="M126 111 C136 102.5 152 103 161 109" fill="none" stroke="#241A1F" stroke-width="4.6" stroke-linecap="round" opacity=".95"/>
            <path d="M179 110.5 C188 104.5 204 105 214 113.5" fill="none" stroke="#241A1F" stroke-width="4.1" stroke-linecap="round" opacity=".95"/>
            <path d="M127 110 C137 103 151 103 159 108" fill="none" stroke="#4A3138" stroke-width="1.6" opacity=".5"/>

            <!-- عيون -->
            <g>
              <path d="M130 139 C133 130 141 125 149 126 C156 127 161 132 162 139 C159 147 151 151 143 150 C136 149 132 145 130 139 Z" fill="#FFF6EE"/>
              <path d="M210 139 C207 130 199 125 191 126 C184 127 179 132 178 139 C181 147 189 151 197 150 C204 149 208 145 210 139 Z" fill="#FFF6EE"/>
              <circle cx="146" cy="138" r="8.4" fill="url(#iris)"/>
              <circle cx="146" cy="138" r="8.4" fill="none" stroke="#2A1708" stroke-width="1.1" opacity=".55"/>
              <circle cx="194" cy="138" r="7.9" fill="url(#iris)"/>
              <circle cx="194" cy="138" r="7.9" fill="none" stroke="#2A1708" stroke-width="1.1" opacity=".55"/>
              <path d="M138 133.5 C141 130 152 130 154 134 C149 132 142 132 138 133.5 Z" fill="#3A1F0C" opacity=".35"/>
              <circle cx="146" cy="138" r="3.4" fill="#150F13"/>
              <circle cx="194" cy="138" r="3.4" fill="#150F13"/>
              <circle cx="143" cy="134.4" r="2.5" fill="#FFFDF8" opacity=".95"/>
              <circle cx="191" cy="134.4" r="2.3" fill="#FFFDF8" opacity=".95"/>
              <circle cx="150.5" cy="141.5" r="1.25" fill="#FFFDF8" opacity=".55"/>
              <circle cx="197.5" cy="141.2" r="1.15" fill="#FFFDF8" opacity=".5"/>
              <circle cx="149.6" cy="141.4" r="1.2" fill="#FFFDF8" opacity=".5"/>
              <circle cx="197.6" cy="141.4" r="1.2" fill="#FFFDF8" opacity=".5"/>
              <!-- رموش سمكها بيتغير -->
              <path d="M128 139 C131 126 142 120 153 124" fill="none" stroke="#1A1215" stroke-width="4.6" stroke-linecap="round"/>
              <path d="M212 139 C209 126 198 120 187 124" fill="none" stroke="#1A1215" stroke-width="4.6" stroke-linecap="round"/>
              <path d="M128 139 C130 134 134 131 138 130" fill="none" stroke="#1A1215" stroke-width="2.1" stroke-linecap="round" opacity=".8"/>
              <path d="M129 137 C128 133 129 130 131 127" fill="none" stroke="#1A1215" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>
              <path d="M133 132.5 C132.5 129 133.5 126.5 135 124.5" fill="none" stroke="#1A1215" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>
              <path d="M212 139 C210 134 206 131 202 130" fill="none" stroke="#1A1215" stroke-width="2.1" stroke-linecap="round" opacity=".8"/>
              <path d="M211 137 C212 133 211 130 209 127" fill="none" stroke="#1A1215" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>
              <path d="M207 132.5 C207.5 129 206.5 126.5 205 124.5" fill="none" stroke="#1A1215" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>
              <path d="M132 137 C136 133 144 131 151 133" fill="none" stroke="#3A1F0C" stroke-width="3.4" opacity=".14" filter="url(#soft4)"/>
              <path d="M208 137 C204 133 196 131 189 133" fill="none" stroke="#3A1F0C" stroke-width="3.4" opacity=".14" filter="url(#soft4)"/>
              <!-- تجويف العين -->
              <path d="M131 130 C139 120 154 118 163 125" fill="none" stroke="#9A5F41" stroke-width="1.8" opacity=".35"/>
              <path d="M209 130 C201 120 186 118 177 125" fill="none" stroke="#9A5F41" stroke-width="1.8" opacity=".35"/>
              <!-- الجفن السفلي -->
              <path d="M134 146 C141 150 152 150 158 145" fill="none" stroke="#8B5637" stroke-width="1.3" opacity=".32"/>
              <path d="M206 146 C199 150 188 150 182 145" fill="none" stroke="#8B5637" stroke-width="1.3" opacity=".32"/>
              <ellipse class="lid" data-part="lid" cx="146" cy="138" rx="18" ry="12" fill="url(#skin)"/>
              <ellipse class="lid lidR" data-part="lid" cx="194" cy="138" rx="18" ry="12" fill="url(#skin)"/>
            </g>

            <!-- مناخير -->
            <path d="M170 146 C168 158 165 168 168 175" fill="none" stroke="#9A5F41" stroke-width="2.2" stroke-linecap="round" opacity=".35"/>
            <path d="M166 174 C167 172 169 171 170 172" fill="none" stroke="#FFF0DC" stroke-width="1.6" opacity=".35" stroke-linecap="round"/>
            <path d="M163 178 C167 182.5 173 182.5 177 178" fill="none" stroke="#8B5637" stroke-width="1.8" stroke-linecap="round" opacity=".45"/>
            <ellipse cx="165.4" cy="179.6" rx="1.9" ry="1.2" fill="#7A4629" opacity=".5"/>
            <ellipse cx="174.6" cy="179.2" rx="1.7" ry="1.1" fill="#7A4629" opacity=".45"/>
            <path d="M167 150 C164 162 162 172 165 178" fill="none" stroke="#7A4629" stroke-width="4" opacity=".12" stroke-linecap="round" filter="url(#soft4)"/>
            <ellipse cx="170" cy="180" rx="8" ry="3.4" fill="#8B5637" opacity=".12" filter="url(#soft4)"/>

            <!-- خدود -->
            <ellipse cx="128" cy="164" rx="19" ry="12" fill="url(#cheek)"/>
            <ellipse cx="212" cy="163" rx="18" ry="11.5" fill="url(#cheek)"/>
            <ellipse cx="124" cy="152" rx="9" ry="6" fill="#FFE7C9" opacity=".18" filter="url(#soft4)"/>

            <!-- شفايف -->
            <g id="mouthG">
              <path d="M154.5 191.5 C160 186 166.5 185 170 187.4 C173.5 185.4 180 186.4 185.5 192.2 C177 194.6 163 194.8 154.5 191.5 Z" fill="url(#lipTop)"/>
              <path d="M154.5 192.2 C161 201.6 178.5 201.2 185.5 192.2 C177 197.4 162.5 197.6 154.5 192.2 Z" fill="url(#lipBot)"/>
              <path d="M154.5 191.8 C163 195.6 177.5 195.2 185.5 192.2" fill="none" stroke="#5E2A2A" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>
              <path d="M160 194.6 C165 196.4 176 196 181 194.2" fill="none" stroke="#E7A49C" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>
              <ellipse cx="168.4" cy="197.4" rx="4" ry="1.6" fill="#F0B4AC" opacity=".32"/>
              <ellipse id="mouthOpen" data-part="mouth" cx="170" cy="194" rx="9.5" ry="0" fill="#5A2828"/>
            </g>
            <ellipse cx="170" cy="214" rx="18" ry="7" fill="#FFF0DC" opacity=".07" filter="url(#soft4)"/>
            <path d="M104 120 C104 152 110 180 122 202" fill="none" stroke="#FFE9C9" stroke-width="4" opacity=".28" stroke-linecap="round" filter="url(#soft4)"/>
            <path d="M214 108 C222 116 226 126 227 138" fill="none" stroke="#7A4A31" stroke-width="5" opacity=".16" stroke-linecap="round" filter="url(#soft4)"/>
          </g>
        </g>
        <!-- حبيبات خفيفة فوق كل حاجة -->
        <rect width="340" height="340" fill="#ffffff" filter="url(#grain)" opacity=".5" style="mix-blend-mode:overlay"/>
      </svg>
    `
  }
};
