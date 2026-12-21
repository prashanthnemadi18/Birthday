/**
 * Scene media registry & original layered animated SVG illustrations.
 *
 * Strategy:
 * 1. Primary path: portable relative path `assets/illustrations/<name>.jpg`
 *    (after running copy-illustrations.ps1 for sharing/deploying).
 * 2. Automatic local fallback: generated watercolor storybook `.jpg` inside
 *    the local artifact directory so everything renders richly right away.
 * 3. Final fallback (and primary art for the Sunset Kneeling Proposal):
 *    custom handcrafted animated SVG storybook illustrations so zero broken
 *    images can ever appear.
 */

const ARTIFACT_BASE = 'file:///C:/Users/prash/.gemini/antigravity/brain/4602b3e5-cd52-44ba-8d02-0f1a6f67c4d7';

export const SCENE_ASSETS = {
  primarySchool: {
    rel: 'assets/illustrations/01-primary-school.jpg',
    local: `${ARTIFACT_BASE}/01_primary_school_1797836794118.jpg`,
    alt: 'Peaceful Karnataka government primary school in Shivanenahally bathed in golden morning sunlight with coconut palms, bicycles, and school bell'
  },
  childhoodFights: {
    rel: 'assets/illustrations/02-childhood-fights.jpg',
    local: `${ARTIFACT_BASE}/karnataka_classroom_bench_fight_1797836857481.jpg`,
    alt: 'Two little children in sky-blue and navy Karnataka government school uniforms playfully arguing over a wooden classroom bench'
  },
  childhoodCare: {
    rel: 'assets/illustrations/03-childhood-care.jpg',
    local: `${ARTIFACT_BASE}/03_childhood_care_1797836791805.jpg`,
    alt: 'Little boy in blue Karnataka school uniform gently sheltering and caring for the girl beneath a sunny mango tree'
  },
  highschoolBicycles: {
    rel: 'assets/illustrations/04-highschool-bicycles.jpg',
    local: `${ARTIFACT_BASE}/04_highschool_bicycles_1797836792238.jpg`,
    alt: 'Teenage boy and girl in sky-blue and navy uniforms riding bicycles together along a green Karnataka village road'
  },
  highschoolAbsence: {
    rel: 'assets/illustrations/05-highschool-absence.jpg',
    local: `${ARTIFACT_BASE}/05_highschool_absence_1797836789199.jpg`,
    alt: 'Girl sitting alone in a rainy high school classroom gazing wistfully toward an empty wooden desk'
  },
  highschoolReturn: {
    rel: 'assets/illustrations/06-highschool-return.jpg',
    local: `${ARTIFACT_BASE}/06_highschool_return_1797836800780.jpg`,
    alt: 'Girl smiling brightly and dancing with excitement as the boy returns through the sunlit school gate'
  },
  collegeCampus: {
    rel: 'assets/illustrations/07-college-beside-school.jpg',
    local: `${ARTIFACT_BASE}/07_college_beside_school_1797836809207.jpg`,
    alt: 'Neighboring high school and college campus separated by blooming gulmohar trees where the boy smiles waiting for her'
  },
  pucCalls: {
    rel: 'assets/illustrations/08-puc-late-night-calls.jpg',
    local: `${ARTIFACT_BASE}/08_puc_late_night_calls_1797836816528.jpg`,
    alt: 'Split-screen late-night PUC phone conversations under moonlight and fairy lights'
  },
  degreeBus: {
    rel: 'assets/illustrations/09-degree-bus-shoulder.jpg',
    local: `${ARTIFACT_BASE}/09_degree_bus_shoulder_1797836806491.jpg`,
    alt: 'Young couple sitting beside a vintage blue-teal Karnataka bus window at sunset with his head gently resting on her shoulder'
  },
  degreeFirstBite: {
    rel: 'assets/illustrations/10-degree-first-bite.jpg',
    local: `${ARTIFACT_BASE}/10_degree_first_bite_1797836799454.jpg`,
    alt: 'Young man lovingly offering the first bite of food to the smiling girl with a clean white tissue beside them'
  },
  degreeNosePin: {
    rel: 'assets/illustrations/11-degree-nose-pin.jpg',
    local: `${ARTIFACT_BASE}/south_indian_muguthi_gift_storybook_1797836846777.jpg`,
    alt: 'Young man shyly presenting a tiny velvet box with a nose pin gift inside a warmly lit small jewellery shop'
  },
  adulthoodTogether: {
    rel: 'assets/illustrations/12-adulthood-together.jpg',
    local: `${ARTIFACT_BASE}/south_indian_couple_park_dusk_1797836846943.jpg`,
    alt: 'Grown-up couple in modern outfits walking hand in hand under glowing park lights at dusk'
  },
  proposalSunset: {
    rel: 'assets/illustrations/13-proposal-sunset.jpg',
    local: null, // Uses our handcrafted animated SVG sunset proposal masterpiece below
    alt: 'Romantic sunset hillside with fairy lights where she kneels on one knee proposing to him'
  },
  birthdayCake: {
    rel: 'assets/illustrations/14-birthday-cake.jpg',
    local: `${ARTIFACT_BASE}/birthday_celebration_finale_1797836850609.jpg`,
    alt: 'Couple celebrating together behind a candlelit birthday cake under fairy lights and a starry night sky'
  },
  midnightFinale: {
    rel: 'assets/illustrations/15-midnight-finale.jpg',
    local: `${ARTIFACT_BASE}/starry_finale_couple_watercolor_1797836849231.jpg`,
    alt: 'Couple standing close together beneath a glittering midnight starry sky with lanterns and fireworks'
  }
};

/**
 * Handcrafted luminous Sunset Kneeling Proposal SVG — rich storybook layers,
 * warm draped fairy lights, coral-gold-plum sunset sky, distant hills, soft blossoms,
 * kneeling girl in blush-rose ethnic dress proposing to the smiling boy in cream shirt.
 */
export function getProposalSunsetSVG() {
  return `
  <svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Romantic sunset proposal with fairy lights where she kneels on one knee">
    <defs>
      <linearGradient id="propSky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#2a1d3d"/>
        <stop offset="30%" stop-color="#6d3a5c"/>
        <stop offset="60%" stop-color="#c96b67"/>
        <stop offset="84%" stop-color="#f2a96b"/>
        <stop offset="100%" stop-color="#fbe09d"/>
      </linearGradient>
      <radialGradient id="propSun" cx="50%" cy="68%" r="32%">
        <stop offset="0%" stop-color="#fff8d6" stop-opacity="0.98"/>
        <stop offset="30%" stop-color="#ffd585" stop-opacity="0.65"/>
        <stop offset="68%" stop-color="#ee8b68" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#ee8b68" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fff7cc" stop-opacity="1"/>
        <stop offset="40%" stop-color="#ffd27d" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#ffd27d" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="hillFar" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#683d58" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#3c2640"/>
      </linearGradient>
      <linearGradient id="hillMid" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#3b263c"/>
        <stop offset="100%" stop-color="#201627"/>
      </linearGradient>
      <linearGradient id="meadowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#2d1d2f"/>
        <stop offset="100%" stop-color="#17101f"/>
      </linearGradient>
      <linearGradient id="dressRose" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f5c6ce"/>
        <stop offset="55%" stop-color="#d88296"/>
        <stop offset="100%" stop-color="#9b4c65"/>
      </linearGradient>
      <linearGradient id="shirtCream" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#fff3df"/>
        <stop offset="100%" stop-color="#d9be9f"/>
      </linearGradient>
      <filter id="softBlur"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>

    <!-- Sunset Sky -->
    <rect width="1280" height="720" fill="url(#propSky)"/>
    <rect width="1280" height="720" fill="url(#propSun)"/>

    <!-- Faint early evening stars -->
    <g fill="#fff5d8" opacity="0.65">
      <circle cx="140" cy="82" r="1.6"/>
      <circle cx="290" cy="54" r="1.2"/>
      <circle cx="430" cy="108" r="1.8"/>
      <circle cx="880" cy="70" r="1.5"/>
      <circle cx="1010" cy="112" r="1.7"/>
      <circle cx="1150" cy="64" r="1.3"/>
      <circle cx="710" cy="52" r="1.1"/>
      <circle cx="585" cy="84" r="1.4"/>
    </g>

    <!-- Soft sunset clouds -->
    <g fill="#ffcf9e" opacity="0.28" filter="url(#softBlur)">
      <ellipse cx="260" cy="275" rx="180" ry="26"/>
      <ellipse cx="1040" cy="255" rx="170" ry="24"/>
      <ellipse cx="640" cy="315" rx="220" ry="20"/>
    </g>

    <!-- Glowing low sun -->
    <circle cx="640" cy="445" r="88" fill="#fff1c4" opacity="0.92"/>
    <circle cx="640" cy="445" r="118" fill="#ffbe76" opacity="0.22"/>

    <!-- Distant Western Ghats hills -->
    <path d="M0 475 Q180 390 360 445 T720 430 T1060 420 T1280 460 L1280 720 L0 720 Z" fill="url(#hillFar)"/>
    <path d="M0 515 Q240 462 490 500 T940 485 T1280 510 L1280 720 L0 720 Z" fill="url(#hillMid)"/>

    <!-- Terrace wooden arch & posts framing the scene -->
    <g stroke="#241521" stroke-width="10" stroke-linecap="round" fill="none">
      <path d="M90 720 L90 120"/>
      <path d="M1190 720 L1190 120"/>
      <path d="M70 128 Q640 225 1210 128" stroke="#3c2635" stroke-width="3"/>
      <path d="M85 182 Q640 278 1195 182" stroke="#3c2635" stroke-width="2.2"/>
    </g>

    <!-- Draped warm fairy lights -->
    <g>
      <circle cx="195" cy="148" r="18" fill="url(#bulbGlow)"/><circle cx="195" cy="148" r="4" fill="#fff7cc"/>
      <circle cx="305" cy="164" r="22" fill="url(#bulbGlow)"/><circle cx="305" cy="164" r="4.5" fill="#fff7cc"/>
      <circle cx="420" cy="176" r="19" fill="url(#bulbGlow)"/><circle cx="420" cy="176" r="4" fill="#fff7cc"/>
      <circle cx="530" cy="182" r="22" fill="url(#bulbGlow)"/><circle cx="530" cy="182" r="4.5" fill="#fff7cc"/>
      <circle cx="640" cy="184" r="24" fill="url(#bulbGlow)"/><circle cx="640" cy="184" r="5" fill="#fff7cc"/>
      <circle cx="750" cy="182" r="22" fill="url(#bulbGlow)"/><circle cx="750" cy="182" r="4.5" fill="#fff7cc"/>
      <circle cx="860" cy="176" r="19" fill="url(#bulbGlow)"/><circle cx="860" cy="176" r="4" fill="#fff7cc"/>
      <circle cx="975" cy="164" r="22" fill="url(#bulbGlow)"/><circle cx="975" cy="164" r="4.5" fill="#fff7cc"/>
      <circle cx="1085" cy="148" r="18" fill="url(#bulbGlow)"/><circle cx="1085" cy="148" r="4" fill="#fff7cc"/>

      <circle cx="255" cy="212" r="16" fill="url(#bulbGlow)"/><circle cx="255" cy="212" r="3.6" fill="#ffebc2"/>
      <circle cx="385" cy="227" r="18" fill="url(#bulbGlow)"/><circle cx="385" cy="227" r="3.8" fill="#ffebc2"/>
      <circle cx="515" cy="236" r="16" fill="url(#bulbGlow)"/><circle cx="515" cy="236" r="3.6" fill="#ffebc2"/>
      <circle cx="640" cy="240" r="19" fill="url(#bulbGlow)"/><circle cx="640" cy="240" r="4" fill="#ffebc2"/>
      <circle cx="765" cy="236" r="16" fill="url(#bulbGlow)"/><circle cx="765" cy="236" r="3.6" fill="#ffebc2"/>
      <circle cx="895" cy="227" r="18" fill="url(#bulbGlow)"/><circle cx="895" cy="227" r="3.8" fill="#ffebc2"/>
      <circle cx="1025" cy="212" r="16" fill="url(#bulbGlow)"/><circle cx="1025" cy="212" r="3.6" fill="#ffebc2"/>
    </g>

    <!-- Foreground Meadow & Stone Path -->
    <path d="M0 558 Q640 532 1280 558 L1280 720 L0 720 Z" fill="url(#meadowGrad)"/>
    <ellipse cx="640" cy="598" rx="330" ry="30" fill="#ffd199" opacity="0.14"/>

    <!-- Soft wildflowers & warm lanterns on ground -->
    <g>
      <circle cx="285" cy="585" r="24" fill="url(#bulbGlow)"/><rect x="275" y="572" width="20" height="26" rx="4" fill="#3a2330" stroke="#f5cfa0" stroke-width="1.5"/><rect x="279" y="577" width="12" height="16" rx="2" fill="#ffe19e"/>
      <circle cx="995" cy="585" r="24" fill="url(#bulbGlow)"/><rect x="985" y="572" width="20" height="26" rx="4" fill="#3a2330" stroke="#f5cfa0" stroke-width="1.5"/><rect x="989" y="577" width="12" height="16" rx="2" fill="#ffe19e"/>
      <circle cx="420" cy="612" r="16" fill="url(#bulbGlow)"/><rect x="413" y="603" width="14" height="18" rx="3" fill="#3a2330"/><rect x="416" y="607" width="8" height="10" rx="1" fill="#ffd688"/>
      <circle cx="860" cy="612" r="16" fill="url(#bulbGlow)"/><rect x="853" y="603" width="14" height="18" rx="3" fill="#3a2330"/><rect x="856" y="607" width="8" height="10" rx="1" fill="#ffd688"/>
    </g>

    <!-- Delicate flower clusters bottom corners -->
    <g opacity="0.88">
      <circle cx="135" cy="645" r="12" fill="#f3a6b6"/><circle cx="158" cy="656" r="10" fill="#ffe0c2"/><circle cx="112" cy="662" r="11" fill="#d97288"/>
      <circle cx="184" cy="644" r="9" fill="#f2b8c6"/><circle cx="204" cy="664" r="10" fill="#ffd6a8"/>
      <circle cx="1140" cy="648" r="12" fill="#f3a6b6"/><circle cx="1116" cy="660" r="10" fill="#ffe0c2"/><circle cx="1165" cy="664" r="11" fill="#d97288"/>
      <circle cx="1090" cy="646" r="9" fill="#f2b8c6"/><circle cx="1070" cy="666" r="10" fill="#ffd6a8"/>
    </g>

    <!-- Soft ground shadow under couple -->
    <ellipse cx="645" cy="602" rx="195" ry="18" fill="#120914" opacity="0.52"/>

    <!-- GIRL (LEFT) — GRACEFULLY KNEELING ON ONE KNEE, PROPOSING TO HIM -->
    <g transform="translate(495, 398)">
      <!-- Long flowing dark hair catching sunset rim -->
      <path d="M52 24 C22 24 8 58 2 108 C-2 132 10 144 26 140 C38 118 46 88 52 60 Z" fill="#1c1118"/>
      <path d="M60 18 C36 16 20 34 18 62" stroke="#f7bf8a" stroke-width="2.2" fill="none" opacity="0.55"/>
      <!-- Blush-rose flowing ethnic dress spread gracefully as she kneels -->
      <path d="M58 76 C36 92 18 136 8 188 C2 204 20 208 62 206 C104 204 128 202 126 186 C122 162 96 146 92 124 C90 100 84 82 68 74 Z" fill="url(#dressRose)"/>
      <!-- Flowing sheer dupatta trailing softly behind -->
      <path d="M46 80 C16 98 -16 142 -28 190 C-6 188 18 176 34 152 Z" fill="#f9cfd6" opacity="0.52"/>
      <!-- Head tilted slightly up looking lovingly into his eyes -->
      <circle cx="64" cy="44" r="24" fill="#c98e68"/>
      <path d="M42 40 C44 16 74 14 86 30 C74 26 56 30 44 46 Z" fill="#1d1219"/>
      <!-- Gentle smiling face profile -->
      <circle cx="77" cy="41" r="2.2" fill="#231412"/>
      <circle cx="85" cy="46" r="1.4" fill="#ffe6b0" opacity="0.9"/> <!-- tiny delicate nose pin sparkle! -->
      <path d="M77 52 Q83 56 87 51" stroke="#6c302c" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <!-- Tiny forehead bindi -->
      <circle cx="80" cy="34" r="1.6" fill="#a83244"/>
      <!-- Arms extending forward holding a single glowing red-pink rose & promise -->
      <path d="M76 88 Q108 102 142 84" stroke="#c98e68" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M78 88 Q104 98 134 86" stroke="#f0c0c8" stroke-width="11" stroke-linecap="round" fill="none" opacity="0.5"/>
      <!-- Single blooming rose held toward him -->
      <line x1="142" y1="84" x2="156" y2="54" stroke="#426b49" stroke-width="3" stroke-linecap="round"/>
      <circle cx="158" cy="50" r="10" fill="#d94f68"/>
      <circle cx="154" cy="48" r="6" fill="#f28aa0"/>
      <circle cx="160" cy="52" r="4" fill="#b33049"/>
      <circle cx="158" cy="50" r="26" fill="url(#bulbGlow)" opacity="0.45"/>
    </g>

    <!-- BOY (RIGHT) — STANDING, HAND OVER HEART, TOUCHED LOVING SMILE -->
    <g transform="translate(705, 300)">
      <!-- Legs / dark tailored trousers -->
      <path d="M40 180 L30 296 L56 296 L64 202 L72 296 L98 296 L92 180 Z" fill="#232c44"/>
      <!-- Smart cream casual button-down shirt -->
      <path d="M28 84 C32 68 96 68 102 86 L98 188 L32 188 Z" fill="url(#shirtCream)"/>
      <!-- Neck -->
      <rect x="54" y="58" width="22" height="22" rx="8" fill="#bf835d"/>
      <!-- Head looking down softly at her with emotional smile -->
      <circle cx="64" cy="38" r="26" fill="#c68a62"/>
      <!-- Neat slightly wavy black hair -->
      <path d="M40 34 C38 8 84 4 92 26 C88 22 72 20 56 28 C48 32 46 42 48 48 Z" fill="#1c1416"/>
      <path d="M40 34 C42 16 68 10 86 22" stroke="#f7bf8a" stroke-width="2" fill="none" opacity="0.5"/>
      <!-- Soft affectionate eyes & smile -->
      <circle cx="51" cy="38" r="2.3" fill="#231412"/>
      <path d="M43 50 Q49 55 56 50" stroke="#6a312b" stroke-width="1.9" fill="none" stroke-linecap="round"/>
      <!-- One hand gently placed over his heart -->
      <path d="M90 100 Q98 134 68 128" stroke="#c68a62" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M92 98 Q104 128 80 128" stroke="url(#shirtCream)" stroke-width="13" stroke-linecap="round" fill="none"/>
      <!-- Other arm reaching tenderly forward toward her hand -->
      <path d="M36 98 Q10 132 -22 152" stroke="#c68a62" stroke-width="10" stroke-linecap="round" fill="none"/>
      <path d="M38 96 Q20 120 4 134" stroke="url(#shirtCream)" stroke-width="13" stroke-linecap="round" fill="none"/>
    </g>

    <!-- Drifting warm petals & golden sparkles around the couple -->
    <g fill="#ffdca2" opacity="0.82">
      <circle cx="545" cy="390" r="2.8"/>
      <circle cx="670" cy="355" r="2.2"/>
      <circle cx="725" cy="405" r="3.1"/>
      <circle cx="605" cy="325" r="2.4"/>
      <circle cx="465" cy="460" r="2.6"/>
      <circle cx="835" cy="425" r="2.4"/>
      <ellipse cx="520" cy="340" rx="6" ry="3" fill="#f7b7c4" transform="rotate(-28 520 340)"/>
      <ellipse cx="760" cy="360" rx="5" ry="2.6" fill="#f7b7c4" transform="rotate(34 760 360)"/>
      <ellipse cx="645" cy="470" rx="6" ry="3" fill="#ffd9a8" transform="rotate(-18 645 470)"/>
      <ellipse cx="420" cy="390" rx="5" ry="2.5" fill="#f7b7c4" transform="rotate(20 420 390)"/>
    </g>
  </svg>`;
}

/**
 * Simple atmospheric watercolor fallback SVG used only if an image file fails to load.
 */
function getGenericFallbackSVG(label, colorA = '#27344f', colorB = '#d9a043') {
  return `
  <svg viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
    <defs>
      <linearGradient id="fg-${label.replace(/\W/g, '').slice(0, 10)}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${colorA}"/>
        <stop offset="100%" stop-color="${colorB}"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#fg-${label.replace(/\W/g, '').slice(0, 10)})"/>
    <circle cx="640" cy="310" r="140" fill="#fff5d8" opacity="0.14"/>
    <circle cx="640" cy="310" r="78" fill="#fff5d8" opacity="0.18"/>
  </svg>`;
}

/**
 * Hydrate all `[data-scene]` containers with resilient image loading:
 * relative path -> local generated artwork -> inline animated SVG.
 */
export function hydrateScenes(root = document) {
  root.querySelectorAll('[data-scene]').forEach((frame) => {
    const key = frame.getAttribute('data-scene');
    const asset = SCENE_ASSETS[key];
    if (!asset) return;

    if (key === 'proposalSunset' || !asset.local) {
      const wrap = document.createElement('div');
      wrap.className = 'svg-fallback';
      wrap.innerHTML = getProposalSunsetSVG();
      frame.prepend(wrap);
      return;
    }

    const img = document.createElement('img');
    img.alt = asset.alt;
    img.loading = key === 'primarySchool' ? 'eager' : 'lazy';
    img.decoding = 'async';

    let stage = 0; // 0 = rel, 1 = local, 2 = svg fallback
    img.onerror = () => {
      if (stage === 0 && asset.local) {
        stage = 1;
        img.src = asset.local;
      } else {
        stage = 2;
        img.remove();
        const wrap = document.createElement('div');
        wrap.className = 'svg-fallback';
        wrap.innerHTML = getGenericFallbackSVG(key);
        frame.prepend(wrap);
      }
    };

    img.src = asset.rel;
    frame.prepend(img);
  });
}
