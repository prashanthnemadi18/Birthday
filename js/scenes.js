/**
 * Cinematic Scene Artwork Registry, Preloader & Original Layered Animated SVGs.
 *
 * Uses all 14 cohesive watercolor storybook illustrations bundled in
 * `assets/illustrations/` plus original handcrafted animated SVGs for the
 * Sunset Kneeling Proposal, Proposal Embrace, Twilight Song Stage, and
 * Birthday Forehead Kiss.
 */

export const SCENE_ASSETS = {
  primarySchool: {
    type: 'image',
    src: 'assets/illustrations/01-primary-school.jpg',
    focal: '50% 58%',
    alt: 'Peaceful Karnataka government primary school in Shivanenahally bathed in golden morning sunlight with coconut palms, bicycles, and school bell'
  },
  childhoodFights: {
    type: 'image',
    src: 'assets/illustrations/02-childhood-fights.jpg',
    focal: '50% 42%',
    alt: 'Two little children in sky-blue and navy Karnataka government school uniforms playfully arguing over a wooden classroom bench'
  },
  childhoodCare: {
    type: 'image',
    src: 'assets/illustrations/03-childhood-care.jpg',
    focal: '50% 38%',
    alt: 'Little boy in blue Karnataka school uniform gently sheltering and caring for the girl beneath a sunny mango tree'
  },
  highschoolBicycles: {
    type: 'image',
    src: 'assets/illustrations/04-highschool-bicycles.jpg',
    focal: '58% 42%',
    alt: 'Teenage boy and girl in sky-blue and navy uniforms riding bicycles together along a green Karnataka village road'
  },
  highschoolAbsence: {
    type: 'image',
    src: 'assets/illustrations/05-highschool-absence.jpg',
    focal: '64% 40%',
    alt: 'Girl sitting alone in a rainy high school classroom gazing wistfully toward an empty wooden desk'
  },
  highschoolReturn: {
    type: 'image',
    src: 'assets/illustrations/06-highschool-return.jpg',
    focal: '60% 36%',
    alt: 'Girl smiling brightly and dancing with excitement as the boy returns through the sunlit school gate'
  },
  collegeCampus: {
    type: 'image',
    src: 'assets/illustrations/07-college-beside-school.jpg',
    focal: '54% 46%',
    alt: 'Neighboring high school and college campus separated by blooming gulmohar trees where the boy smiles waiting for her'
  },
  pucCalls: {
    type: 'image',
    src: 'assets/illustrations/08-puc-late-night-calls.jpg',
    focal: '50% 46%',
    alt: 'Split-screen late-night PUC phone conversations under moonlight and fairy lights'
  },
  degreeBus: {
    type: 'image',
    src: 'assets/illustrations/09-degree-bus-shoulder.jpg',
    focal: '58% 38%',
    alt: 'Young couple sitting beside a vintage blue-teal Karnataka bus window at sunset with his head gently resting on her shoulder'
  },
  degreeFirstBite: {
    type: 'image',
    src: 'assets/illustrations/10-degree-first-bite.jpg',
    focal: '52% 34%',
    alt: 'Young man lovingly offering the first bite of food to the smiling girl with a clean white tissue beside them'
  },
  degreeNosePin: {
    type: 'image',
    src: 'assets/illustrations/11-degree-nose-pin.jpg',
    focal: '52% 34%',
    alt: 'Young man shyly presenting a tiny velvet box with a nose pin gift inside a warmly lit small jewellery shop'
  },
  adulthoodTogether: {
    type: 'image',
    src: 'assets/illustrations/12-adulthood-together.jpg',
    focal: '50% 34%',
    alt: 'Grown-up couple in modern outfits walking hand in hand under glowing park lights at dusk'
  },
  proposalSunset: {
    type: 'svg',
    focal: '50% 52%',
    alt: 'Romantic sunset hillside with fairy lights where she kneels on one knee proposing to him',
    render: getProposalSunsetSVG
  },
  proposalEmbrace: {
    type: 'svg',
    focal: '50% 46%',
    alt: 'Moments later beneath sunset fairy lights, he holds her hand and embraces her warmly',
    render: getProposalEmbraceSVG
  },
  songTwilight: {
    type: 'svg',
    focal: '50% 48%',
    alt: 'Quiet twilight garden terrace glowing with warm hanging lanterns, fairy lights, jasmine blossoms, and moonlight',
    render: getSongTwilightSVG
  },
  birthdayCake: {
    type: 'image',
    src: 'assets/illustrations/14-birthday-cake.jpg',
    focal: '52% 34%',
    alt: 'Couple celebrating together behind a candlelit birthday cake under fairy lights and a starry night sky'
  },
  birthdayKiss: {
    type: 'svg',
    focal: '50% 44%',
    alt: 'Under warm fairy lights and glowing birthday candles, he leans down for a gentle forehead kiss',
    render: getBirthdayKissSVG
  },
  midnightFinale: {
    type: 'image',
    src: 'assets/illustrations/15-midnight-finale.jpg',
    focal: '44% 58%',
    alt: 'Couple standing close together beneath a glittering midnight starry sky with lanterns and fireworks'
  }
};

const preloadCache = new Map();

export function preloadAsset(key) {
  const asset = SCENE_ASSETS[key];
  if (!asset || asset.type !== 'image') return Promise.resolve(true);
  if (preloadCache.has(key)) return preloadCache.get(key);

  const promise = new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    let settled = false;
    const done = (ok) => {
      if (settled) return;
      settled = true;
      resolve(ok);
    };
    const timeout = window.setTimeout(() => done(false), 6000);
    img.onload = () => {
      clearTimeout(timeout);
      done(true);
    };
    img.onerror = () => {
      clearTimeout(timeout);
      done(false);
    };
    img.src = asset.src;
  });

  preloadCache.set(key, promise);
  return promise;
}

export function preloadSceneKeys(keys = []) {
  const unique = [...new Set(keys.filter(Boolean))];
  return Promise.all(unique.map((k) => preloadAsset(k)));
}

export function createSceneMediaNode(key) {
  const asset = SCENE_ASSETS[key];
  if (!asset) return document.createElement('div');

  if (asset.type === 'svg' && typeof asset.render === 'function') {
    const wrap = document.createElement('div');
    wrap.className = 'scene-media-svg';
    wrap.innerHTML = asset.render();
    return wrap;
  }

  const img = document.createElement('img');
  img.className = 'scene-media-img';
  img.src = asset.src;
  img.alt = asset.alt;
  img.style.objectPosition = asset.focal || '50% 42%';
  img.decoding = 'async';
  img.loading = 'eager';
  img.onerror = () => {
    const fallback = document.createElement('div');
    fallback.className = 'scene-media-svg';
    fallback.innerHTML = getAtmosphericFallbackSVG(key);
    img.replaceWith(fallback);
  };
  return img;
}

/* ============================================================================
   ORIGINAL HANDCRAFTED WATERCOLOR-STYLE ANIMATED SVG SCENES
   ============================================================================ */

function getProposalSunsetSVG() {
  return `
  <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Romantic sunset proposal with fairy lights where she kneels on one knee">
    <defs>
      <linearGradient id="propSky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#221735"/>
        <stop offset="28%" stop-color="#693558"/>
        <stop offset="58%" stop-color="#c96966"/>
        <stop offset="82%" stop-color="#f2a96b"/>
        <stop offset="100%" stop-color="#fde3a7"/>
      </linearGradient>
      <radialGradient id="propSun" cx="50%" cy="66%" r="34%">
        <stop offset="0%" stop-color="#fff8d6" stop-opacity="0.98"/>
        <stop offset="28%" stop-color="#ffd585" stop-opacity="0.65"/>
        <stop offset="68%" stop-color="#ee8b68" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#ee8b68" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fff7cc" stop-opacity="1"/>
        <stop offset="38%" stop-color="#ffd27d" stop-opacity="0.58"/>
        <stop offset="100%" stop-color="#ffd27d" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="hillFar" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#6a3c59" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#36223b"/>
      </linearGradient>
      <linearGradient id="hillMid" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#39243a"/>
        <stop offset="100%" stop-color="#1e1326"/>
      </linearGradient>
      <linearGradient id="meadowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#2c1c2f"/>
        <stop offset="100%" stop-color="#140e1c"/>
      </linearGradient>
      <linearGradient id="dressRose" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f7cad2"/>
        <stop offset="52%" stop-color="#d88296"/>
        <stop offset="100%" stop-color="#964660"/>
      </linearGradient>
      <linearGradient id="shirtCream" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#fff4e2"/>
        <stop offset="100%" stop-color="#d6b898"/>
      </linearGradient>
      <filter id="softBlurProp"><feGaussianBlur stdDeviation="4"/></filter>
      <filter id="paperGrainProp" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" stitchTiles="stitch" result="noise"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.98  0 0 0 0 0.92  0 0 0 0 0.85  0 0 0 0.045 0" in="noise" result="grain"/>
        <feBlend in="SourceGraphic" in2="grain" mode="overlay"/>
      </filter>
    </defs>

    <g filter="url(#paperGrainProp)">
      <rect width="1280" height="720" fill="url(#propSky)"/>
      <rect width="1280" height="720" fill="url(#propSun)"/>

      <g fill="#fff5d8" opacity="0.68" class="svg-twinkle">
        <circle cx="140" cy="82" r="1.6"/>
        <circle cx="290" cy="54" r="1.3"/>
        <circle cx="430" cy="108" r="1.8"/>
        <circle cx="880" cy="70" r="1.5"/>
        <circle cx="1010" cy="112" r="1.7"/>
        <circle cx="1150" cy="64" r="1.3"/>
        <circle cx="710" cy="52" r="1.1"/>
        <circle cx="585" cy="84" r="1.4"/>
      </g>

      <g fill="#ffcf9e" opacity="0.28" filter="url(#softBlurProp)" class="svg-drift-slow">
        <ellipse cx="260" cy="270" rx="190" ry="26"/>
        <ellipse cx="1040" cy="252" rx="175" ry="24"/>
        <ellipse cx="640" cy="312" rx="230" ry="20"/>
      </g>

      <circle cx="640" cy="442" r="88" fill="#fff2c9" opacity="0.94"/>
      <circle cx="640" cy="442" r="126" fill="#ffbe76" opacity="0.22"/>

      <path d="M0 475 Q180 390 360 445 T720 430 T1060 420 T1280 460 L1280 720 L0 720 Z" fill="url(#hillFar)"/>
      <path d="M0 515 Q240 462 490 500 T940 485 T1280 510 L1280 720 L0 720 Z" fill="url(#hillMid)"/>

      <g stroke="#241521" stroke-width="11" stroke-linecap="round" fill="none">
        <path d="M88 720 L88 112"/>
        <path d="M1192 720 L1192 112"/>
        <path d="M68 124 Q640 222 1212 124" stroke="#3c2635" stroke-width="3.2"/>
        <path d="M82 178 Q640 274 1198 178" stroke="#3c2635" stroke-width="2.2"/>
      </g>

      <g class="svg-glow-pulse">
        <circle cx="195" cy="144" r="22" fill="url(#bulbGlow)"/><circle cx="195" cy="144" r="4" fill="#fff7cc"/>
        <circle cx="305" cy="160" r="26" fill="url(#bulbGlow)"/><circle cx="305" cy="160" r="4.6" fill="#fff7cc"/>
        <circle cx="420" cy="172" r="22" fill="url(#bulbGlow)"/><circle cx="420" cy="172" r="4" fill="#fff7cc"/>
        <circle cx="530" cy="178" r="26" fill="url(#bulbGlow)"/><circle cx="530" cy="178" r="4.6" fill="#fff7cc"/>
        <circle cx="640" cy="180" r="28" fill="url(#bulbGlow)"/><circle cx="640" cy="180" r="5" fill="#fff7cc"/>
        <circle cx="750" cy="178" r="26" fill="url(#bulbGlow)"/><circle cx="750" cy="178" r="4.6" fill="#fff7cc"/>
        <circle cx="860" cy="172" r="22" fill="url(#bulbGlow)"/><circle cx="860" cy="172" r="4" fill="#fff7cc"/>
        <circle cx="975" cy="160" r="26" fill="url(#bulbGlow)"/><circle cx="975" cy="160" r="4.6" fill="#fff7cc"/>
        <circle cx="1085" cy="144" r="22" fill="url(#bulbGlow)"/><circle cx="1085" cy="144" r="4" fill="#fff7cc"/>

        <circle cx="255" cy="208" r="18" fill="url(#bulbGlow)"/><circle cx="255" cy="208" r="3.6" fill="#ffebc2"/>
        <circle cx="385" cy="223" r="20" fill="url(#bulbGlow)"/><circle cx="385" cy="223" r="3.8" fill="#ffebc2"/>
        <circle cx="515" cy="232" r="18" fill="url(#bulbGlow)"/><circle cx="515" cy="232" r="3.6" fill="#ffebc2"/>
        <circle cx="640" cy="236" r="22" fill="url(#bulbGlow)"/><circle cx="640" cy="236" r="4" fill="#ffebc2"/>
        <circle cx="765" cy="232" r="18" fill="url(#bulbGlow)"/><circle cx="765" cy="232" r="3.6" fill="#ffebc2"/>
        <circle cx="895" cy="223" r="20" fill="url(#bulbGlow)"/><circle cx="895" cy="223" r="3.8" fill="#ffebc2"/>
        <circle cx="1025" cy="208" r="18" fill="url(#bulbGlow)"/><circle cx="1025" cy="208" r="3.6" fill="#ffebc2"/>
      </g>

      <path d="M0 554 Q640 528 1280 554 L1280 720 L0 720 Z" fill="url(#meadowGrad)"/>
      <ellipse cx="640" cy="596" rx="340" ry="30" fill="#ffd199" opacity="0.16"/>

      <g class="svg-lantern-glow">
        <circle cx="275" cy="582" r="28" fill="url(#bulbGlow)"/><rect x="265" y="568" width="20" height="28" rx="4" fill="#3a2330" stroke="#f5cfa0" stroke-width="1.5"/><rect x="269" y="573" width="12" height="18" rx="2" fill="#ffe19e"/>
        <circle cx="1005" cy="582" r="28" fill="url(#bulbGlow)"/><rect x="995" y="568" width="20" height="28" rx="4" fill="#3a2330" stroke="#f5cfa0" stroke-width="1.5"/><rect x="999" y="573" width="12" height="18" rx="2" fill="#ffe19e"/>
        <circle cx="408" cy="610" r="19" fill="url(#bulbGlow)"/><rect x="401" y="601" width="14" height="18" rx="3" fill="#3a2330"/><rect x="404" y="605" width="8" height="10" rx="1" fill="#ffd688"/>
        <circle cx="872" cy="610" r="19" fill="url(#bulbGlow)"/><rect x="865" y="601" width="14" height="18" rx="3" fill="#3a2330"/><rect x="868" y="605" width="8" height="10" rx="1" fill="#ffd688"/>
      </g>

      <g opacity="0.9">
        <circle cx="135" cy="645" r="13" fill="#f3a6b6"/><circle cx="160" cy="656" r="10" fill="#ffe0c2"/><circle cx="110" cy="662" r="12" fill="#d97288"/>
        <circle cx="186" cy="644" r="9" fill="#f2b8c6"/><circle cx="206" cy="664" r="10" fill="#ffd6a8"/>
        <circle cx="1142" cy="648" r="13" fill="#f3a6b6"/><circle cx="1116" cy="660" r="10" fill="#ffe0c2"/><circle cx="1166" cy="664" r="12" fill="#d97288"/>
        <circle cx="1090" cy="646" r="9" fill="#f2b8c6"/><circle cx="1070" cy="666" r="10" fill="#ffd6a8"/>
      </g>

      <ellipse cx="645" cy="602" rx="198" ry="18" fill="#120914" opacity="0.54"/>

      <!-- GIRL (LEFT) — KNEELING ON ONE KNEE, PROPOSING -->
      <g transform="translate(495, 394)" class="svg-breathe">
        <path d="M52 24 C22 24 8 58 2 108 C-2 132 10 144 26 140 C38 118 46 88 52 60 Z" fill="#1c1118"/>
        <path d="M60 18 C36 16 20 34 18 62" stroke="#f7bf8a" stroke-width="2.2" fill="none" opacity="0.6"/>
        <path d="M58 76 C36 92 18 136 8 188 C2 204 20 208 62 206 C104 204 128 202 126 186 C122 162 96 146 92 124 C90 100 84 82 68 74 Z" fill="url(#dressRose)"/>
        <path d="M46 80 C16 98 -16 142 -28 190 C-6 188 18 176 34 152 Z" fill="#f9cfd6" opacity="0.54" class="svg-sway"/>
        <circle cx="64" cy="44" r="24" fill="#c98e68"/>
        <path d="M42 40 C44 16 74 14 86 30 C74 26 56 30 44 46 Z" fill="#1d1219"/>
        <circle cx="77" cy="41" r="2.2" fill="#231412"/>
        <circle cx="85" cy="46" r="1.7" fill="#fff3c0" opacity="0.98"/>
        <path d="M77 52 Q83 56 87 51" stroke="#6c302c" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <circle cx="80" cy="34" r="1.6" fill="#a83244"/>
        <path d="M76 88 Q108 102 142 84" stroke="#c98e68" stroke-width="10" stroke-linecap="round" fill="none"/>
        <path d="M78 88 Q104 98 134 86" stroke="#f0c0c8" stroke-width="11" stroke-linecap="round" fill="none" opacity="0.55"/>
        <line x1="142" y1="84" x2="156" y2="54" stroke="#426b49" stroke-width="3" stroke-linecap="round"/>
        <circle cx="158" cy="50" r="10.5" fill="#d94f68"/>
        <circle cx="154" cy="48" r="6" fill="#f28aa0"/>
        <circle cx="160" cy="52" r="4" fill="#b33049"/>
        <circle cx="158" cy="50" r="28" fill="url(#bulbGlow)" opacity="0.52"/>
      </g>

      <!-- BOY (RIGHT) — HAND OVER HEART, TOUCHED SMILE -->
      <g transform="translate(705, 296)" class="svg-breathe-delay">
        <path d="M40 180 L30 296 L56 296 L64 202 L72 296 L98 296 L92 180 Z" fill="#232c44"/>
        <path d="M28 84 C32 68 96 68 102 86 L98 188 L32 188 Z" fill="url(#shirtCream)"/>
        <rect x="54" y="58" width="22" height="22" rx="8" fill="#bf835d"/>
        <circle cx="64" cy="38" r="26" fill="#c68a62"/>
        <path d="M40 34 C38 8 84 4 92 26 C88 22 72 20 56 28 C48 32 46 42 48 48 Z" fill="#1c1416"/>
        <path d="M40 34 C42 16 68 10 86 22" stroke="#f7bf8a" stroke-width="2" fill="none" opacity="0.55"/>
        <circle cx="51" cy="38" r="2.3" fill="#231412"/>
        <path d="M43 50 Q49 55 56 50" stroke="#6a312b" stroke-width="1.9" fill="none" stroke-linecap="round"/>
        <path d="M90 100 Q98 134 68 128" stroke="#c68a62" stroke-width="10" stroke-linecap="round" fill="none"/>
        <path d="M92 98 Q104 128 80 128" stroke="url(#shirtCream)" stroke-width="13" stroke-linecap="round" fill="none"/>
        <path d="M36 98 Q10 132 -22 152" stroke="#c68a62" stroke-width="10" stroke-linecap="round" fill="none"/>
        <path d="M38 96 Q20 120 4 134" stroke="url(#shirtCream)" stroke-width="13" stroke-linecap="round" fill="none"/>
      </g>

      <g fill="#ffdca2" opacity="0.82">
        <circle cx="545" cy="390" r="2.6"/>
        <circle cx="670" cy="355" r="2.1"/>
        <circle cx="725" cy="405" r="3"/>
        <circle cx="605" cy="325" r="2.4"/>
        <ellipse cx="520" cy="340" rx="6" ry="3" fill="#f7b7c4" transform="rotate(-28 520 340)"/>
        <ellipse cx="760" cy="360" rx="5" ry="2.6" fill="#f7b7c4" transform="rotate(34 760 360)"/>
        <ellipse cx="645" cy="470" rx="6" ry="3" fill="#ffd9a8" transform="rotate(-18 645 470)"/>
      </g>
    </g>
  </svg>`;
}

function getProposalEmbraceSVG() {
  return `
  <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Warm sunset embrace beneath glowing fairy lights">
    <defs>
      <linearGradient id="embSky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#1d1430"/>
        <stop offset="32%" stop-color="#5d2d52"/>
        <stop offset="64%" stop-color="#bd5f64"/>
        <stop offset="88%" stop-color="#f0a86d"/>
        <stop offset="100%" stop-color="#fde4b0"/>
      </linearGradient>
      <radialGradient id="embHalo" cx="50%" cy="54%" r="36%">
        <stop offset="0%" stop-color="#fff4d1" stop-opacity="0.92"/>
        <stop offset="35%" stop-color="#ffc980" stop-opacity="0.46"/>
        <stop offset="100%" stop-color="#ffc980" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="embBulb" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fff8d6" stop-opacity="1"/>
        <stop offset="40%" stop-color="#ffd27d" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#ffd27d" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="embDress" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f7ccd4"/>
        <stop offset="60%" stop-color="#d68096"/>
        <stop offset="100%" stop-color="#8d445d"/>
      </linearGradient>
      <linearGradient id="embShirt" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#fff5e6"/>
        <stop offset="100%" stop-color="#d2b698"/>
      </linearGradient>
    </defs>

    <rect width="1280" height="720" fill="url(#embSky)"/>
    <rect width="1280" height="720" fill="url(#embHalo)"/>

    <g fill="#fff5d8" opacity="0.72" class="svg-twinkle">
      <circle cx="170" cy="70" r="1.5"/><circle cx="310" cy="112" r="1.8"/><circle cx="490" cy="64" r="1.3"/>
      <circle cx="790" cy="76" r="1.6"/><circle cx="960" cy="108" r="1.9"/><circle cx="1120" cy="62" r="1.3"/>
    </g>

    <path d="M0 482 Q240 402 480 458 T960 442 T1280 472 L1280 720 L0 720 Z" fill="#462845" opacity="0.82"/>
    <path d="M0 546 Q640 520 1280 546 L1280 720 L0 720 Z" fill="#1d1225"/>

    <path d="M72 132 Q640 240 1208 132" stroke="#3c2635" stroke-width="3" fill="none"/>
    <g class="svg-glow-pulse">
      <circle cx="220" cy="158" r="24" fill="url(#embBulb)"/><circle cx="220" cy="158" r="4.2" fill="#fff7cc"/>
      <circle cx="360" cy="176" r="26" fill="url(#embBulb)"/><circle cx="360" cy="176" r="4.6" fill="#fff7cc"/>
      <circle cx="500" cy="186" r="24" fill="url(#embBulb)"/><circle cx="500" cy="186" r="4.4" fill="#fff7cc"/>
      <circle cx="640" cy="190" r="30" fill="url(#embBulb)"/><circle cx="640" cy="190" r="5" fill="#fff7cc"/>
      <circle cx="780" cy="186" r="24" fill="url(#embBulb)"/><circle cx="780" cy="186" r="4.4" fill="#fff7cc"/>
      <circle cx="920" cy="176" r="26" fill="url(#embBulb)"/><circle cx="920" cy="176" r="4.6" fill="#fff7cc"/>
      <circle cx="1060" cy="158" r="24" fill="url(#embBulb)"/><circle cx="1060" cy="158" r="4.2" fill="#fff7cc"/>
    </g>

    <circle cx="640" cy="390" r="145" fill="#ffe0a3" opacity="0.22"/>
    <ellipse cx="640" cy="602" rx="140" ry="18" fill="#100814" opacity="0.58"/>

    <g transform="translate(555, 250)" class="svg-breathe">
      <path d="M88 212 L82 346 L112 346 L118 228 L128 346 L156 346 L146 212 Z" fill="#202a42"/>
      <path d="M74 102 C82 82 146 82 154 104 L148 218 L78 218 Z" fill="url(#embShirt)"/>
      <rect x="102" y="72" width="22" height="24" rx="8" fill="#bf835d"/>
      <circle cx="108" cy="54" r="27" fill="#c68a62"/>
      <path d="M84 48 C82 18 128 14 138 40 C130 30 106 28 84 48 Z" fill="#1b1315"/>
      <path d="M90 54 Q95 57 100 54" stroke="#2c1914" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M92 66 Q99 70 104 65" stroke="#6a312b" stroke-width="1.8" fill="none" stroke-linecap="round"/>

      <path d="M40 120 C16 142 6 196 10 344 L96 344 L104 198 C98 156 82 126 62 114 Z" fill="url(#embDress)"/>
      <path d="M36 98 C10 116 -6 170 -8 242 C16 226 30 198 38 164 Z" fill="#1c1118"/>
      <circle cx="64" cy="84" r="24" fill="#c98e68"/>
      <path d="M40 82 C42 54 78 52 88 74 C76 66 56 68 40 82 Z" fill="#1c1118"/>
      <path d="M68 83 Q73 86 78 83" stroke="#2b1815" stroke-width="1.9" fill="none" stroke-linecap="round"/>
      <path d="M68 95 Q74 99 80 94" stroke="#6c302c" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <circle cx="75" cy="75" r="1.4" fill="#a83244"/>

      <path d="M138 124 Q102 152 60 156" stroke="url(#embShirt)" stroke-width="16" stroke-linecap="round" fill="none"/>
      <path d="M66 156 Q52 158 46 154" stroke="#bf835d" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M46 142 Q82 170 116 162" stroke="#f0bcc6" stroke-width="14" stroke-linecap="round" fill="none"/>
      <path d="M108 162 Q122 158 126 150" stroke="#c98e68" stroke-width="10" stroke-linecap="round" fill="none"/>
    </g>

    <g class="svg-lantern-glow">
      <circle cx="320" cy="586" r="26" fill="url(#embBulb)"/><rect x="311" y="573" width="18" height="26" rx="4" fill="#3a2330" stroke="#f5cfa0" stroke-width="1.4"/><rect x="315" y="578" width="10" height="16" rx="2" fill="#ffe19e"/>
      <circle cx="960" cy="586" r="26" fill="url(#embBulb)"/><rect x="951" y="573" width="18" height="26" rx="4" fill="#3a2330" stroke="#f5cfa0" stroke-width="1.4"/><rect x="955" y="578" width="10" height="16" rx="2" fill="#ffe19e"/>
    </g>
  </svg>`;
}

function getSongTwilightSVG() {
  return `
  <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Quiet romantic twilight garden with warm lanterns and fairy lights">
    <defs>
      <linearGradient id="songSky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#0d1328"/>
        <stop offset="46%" stop-color="#1e1a3a"/>
        <stop offset="78%" stop-color="#3c2647"/>
        <stop offset="100%" stop-color="#60364c"/>
      </linearGradient>
      <radialGradient id="moonGlow" cx="76%" cy="22%" r="28%">
        <stop offset="0%" stop-color="#fff4d6" stop-opacity="0.45"/>
        <stop offset="50%" stop-color="#f2c48f" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#f2c48f" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fff6cc" stop-opacity="0.95"/>
        <stop offset="35%" stop-color="#ffca72" stop-opacity="0.48"/>
        <stop offset="100%" stop-color="#ffca72" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <rect width="1280" height="720" fill="url(#songSky)"/>
    <rect width="1280" height="720" fill="url(#moonGlow)"/>

    <circle cx="972" cy="148" r="38" fill="#fff4d6" opacity="0.92"/>
    <circle cx="988" cy="138" r="34" fill="#131630"/>

    <g fill="#fff5df" opacity="0.72" class="svg-twinkle">
      <circle cx="120" cy="88" r="1.5"/><circle cx="260" cy="140" r="1.2"/><circle cx="380" cy="74" r="1.8"/>
      <circle cx="520" cy="128" r="1.4"/><circle cx="670" cy="62" r="1.7"/><circle cx="810" cy="110" r="1.3"/>
      <circle cx="1120" cy="96" r="1.6"/><circle cx="1190" cy="170" r="1.2"/><circle cx="180" cy="240" r="1.3"/>
      <circle cx="460" cy="212" r="1.1"/><circle cx="890" cy="236" r="1.4"/><circle cx="1090" cy="260" r="1.2"/>
    </g>

    <path d="M0 540 Q180 430 340 480 Q500 410 680 475 Q880 420 1080 470 Q1190 440 1280 490 L1280 720 L0 720 Z" fill="#161428" opacity="0.86"/>
    <path d="M0 595 Q320 560 640 582 Q960 560 1280 595 L1280 720 L0 720 Z" fill="#0d0d1a"/>

    <path d="M0 160 Q320 265 640 190 Q960 270 1280 150" stroke="#473245" stroke-width="2" fill="none"/>
    <g class="svg-glow-pulse">
      <circle cx="140" cy="202" r="22" fill="url(#lanternGlow)"/><circle cx="140" cy="202" r="3.6" fill="#fff7cc"/>
      <circle cx="290" cy="224" r="24" fill="url(#lanternGlow)"/><circle cx="290" cy="224" r="4" fill="#fff7cc"/>
      <circle cx="450" cy="214" r="20" fill="url(#lanternGlow)"/><circle cx="450" cy="214" r="3.5" fill="#fff7cc"/>
      <circle cx="640" cy="190" r="22" fill="url(#lanternGlow)"/><circle cx="640" cy="190" r="4" fill="#fff7cc"/>
      <circle cx="820" cy="218" r="24" fill="url(#lanternGlow)"/><circle cx="820" cy="218" r="3.8" fill="#fff7cc"/>
      <circle cx="1010" cy="222" r="24" fill="url(#lanternGlow)"/><circle cx="1010" cy="222" r="4" fill="#fff7cc"/>
      <circle cx="1160" cy="186" r="20" fill="url(#lanternGlow)"/><circle cx="1160" cy="186" r="3.5" fill="#fff7cc"/>
    </g>

    <g class="svg-lantern-glow">
      <line x1="190" y1="0" x2="190" y2="275" stroke="#533d42" stroke-width="2"/>
      <circle cx="190" cy="300" r="54" fill="url(#lanternGlow)"/>
      <rect x="174" y="274" width="32" height="46" rx="6" fill="#2d1e2b" stroke="#f0cf89" stroke-width="2"/>
      <rect x="180" y="282" width="20" height="30" rx="3" fill="#ffe19c"/>

      <line x1="1090" y1="0" x2="1090" y2="258" stroke="#533d42" stroke-width="2"/>
      <circle cx="1090" cy="284" r="58" fill="url(#lanternGlow)"/>
      <rect x="1074" y="258" width="32" height="46" rx="6" fill="#2d1e2b" stroke="#f0cf89" stroke-width="2"/>
      <rect x="1080" y="266" width="20" height="30" rx="3" fill="#ffe19c"/>
    </g>

    <g fill="#fff6eb" opacity="0.72">
      <circle cx="290" cy="420" r="4"/><circle cx="340" cy="465" r="3"/>
      <circle cx="940" cy="435" r="4"/><circle cx="880" cy="490" r="3"/>
      <circle cx="460" cy="540" r="3.2"/><circle cx="790" cy="555" r="3.5"/>
    </g>
  </svg>`;
}

function getBirthdayKissSVG() {
  return `
  <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gentle forehead kiss beside a glowing candlelit birthday cake beneath fairy lights">
    <defs>
      <linearGradient id="bkSky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#0b1022"/>
        <stop offset="48%" stop-color="#191e3a"/>
        <stop offset="100%" stop-color="#2a1f36"/>
      </linearGradient>
      <radialGradient id="bkGlow" cx="50%" cy="62%" r="42%">
        <stop offset="0%" stop-color="#ffdfa0" stop-opacity="0.62"/>
        <stop offset="42%" stop-color="#e39aa6" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#e39aa6" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="bkBulb" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fff8d6" stop-opacity="1"/>
        <stop offset="38%" stop-color="#ffd27d" stop-opacity="0.54"/>
        <stop offset="100%" stop-color="#ffd27d" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="bkShirt" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#3c4d6f"/>
        <stop offset="100%" stop-color="#1f2940"/>
      </linearGradient>
      <linearGradient id="bkDress" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f7cad2"/>
        <stop offset="100%" stop-color="#c9788e"/>
      </linearGradient>
    </defs>

    <rect width="1280" height="720" fill="url(#bkSky)"/>
    <rect width="1280" height="720" fill="url(#bkGlow)"/>

    <g fill="#fff5df" opacity="0.65" class="svg-twinkle">
      <circle cx="180" cy="80" r="1.4"/><circle cx="390" cy="54" r="1.6"/><circle cx="640" cy="48" r="1.2"/>
      <circle cx="880" cy="70" r="1.5"/><circle cx="1090" cy="96" r="1.3"/>
    </g>

    <path d="M0 95 Q320 198 640 132 Q960 202 1280 90" stroke="#423143" stroke-width="2" fill="none"/>
    <g class="svg-glow-pulse">
      <circle cx="145" cy="136" r="24" fill="url(#bkBulb)"/><circle cx="145" cy="136" r="4" fill="#fff7cc"/>
      <circle cx="315" cy="160" r="26" fill="url(#bkBulb)"/><circle cx="315" cy="160" r="4.5" fill="#fff7cc"/>
      <circle cx="485" cy="152" r="22" fill="url(#bkBulb)"/><circle cx="485" cy="152" r="4" fill="#fff7cc"/>
      <circle cx="640" cy="132" r="24" fill="url(#bkBulb)"/><circle cx="640" cy="132" r="4.2" fill="#fff7cc"/>
      <circle cx="795" cy="152" r="22" fill="url(#bkBulb)"/><circle cx="795" cy="152" r="4" fill="#fff7cc"/>
      <circle cx="965" cy="160" r="26" fill="url(#bkBulb)"/><circle cx="965" cy="160" r="4.5" fill="#fff7cc"/>
      <circle cx="1135" cy="134" r="24" fill="url(#bkBulb)"/><circle cx="1135" cy="134" r="4" fill="#fff7cc"/>
    </g>

    <g opacity="0.72">
      <line x1="215" y1="360" x2="215" y2="560" stroke="#c8b0a0" stroke-width="1"/>
      <ellipse cx="215" cy="322" rx="34" ry="42" fill="#e8a7b4"/>
      <line x1="268" y1="395" x2="268" y2="560" stroke="#c8b0a0" stroke-width="1"/>
      <ellipse cx="268" cy="358" rx="30" ry="38" fill="#f3dfc0"/>
      <line x1="1012" y1="390" x2="1012" y2="560" stroke="#c8b0a0" stroke-width="1"/>
      <ellipse cx="1012" cy="354" rx="30" ry="38" fill="#f3dfc0"/>
      <line x1="1068" y1="356" x2="1068" y2="560" stroke="#c8b0a0" stroke-width="1"/>
      <ellipse cx="1068" cy="318" rx="34" ry="42" fill="#e8a7b4"/>
    </g>

    <g transform="translate(496, 214)" class="svg-breathe">
      <path d="M52 138 C64 112 136 116 146 146 L142 320 L54 320 Z" fill="url(#bkShirt)"/>
      <path d="M88 124 L112 124 L112 320 L86 320 Z" fill="#efe2d0" opacity="0.88"/>
      <g transform="translate(106, 76) rotate(16)">
        <circle cx="0" cy="0" r="30" fill="#c68a62"/>
        <path d="M-28 -6 C-26 -38 22 -40 30 -12 C18 -20 -6 -22 -28 -6 Z" fill="#1b1315"/>
        <path d="M10 0 Q15 3 20 0" stroke="#281613" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>

      <path d="M150 158 C176 142 238 152 248 188 L244 320 L144 320 Z" fill="url(#bkDress)"/>
      <path d="M220 112 C252 124 268 180 264 250 C242 238 232 204 226 164 Z" fill="#1c1118"/>
      <circle cx="192" cy="122" r="27" fill="#c98e68"/>
      <path d="M168 112 C178 82 218 84 224 114 C212 102 186 102 168 112 Z" fill="#1c1118"/>
      <path d="M174 122 Q180 125 186 122" stroke="#2a1714" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M172 135 Q181 142 190 135" stroke="#70302d" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="180" cy="108" r="1.8" fill="#a83244"/>

      <path d="M132 184 Q158 214 166 232" stroke="#c68a62" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M206 196 Q184 222 170 232" stroke="#c98e68" stroke-width="10" stroke-linecap="round" fill="none"/>
    </g>

    <rect x="0" y="546" width="1280" height="174" fill="#2c1d24"/>
    <rect x="0" y="546" width="1280" height="14" fill="#5b3e42"/>
    <ellipse cx="640" cy="548" rx="145" ry="18" fill="#fff5df" opacity="0.2"/>
    <rect x="556" y="472" width="168" height="76" rx="12" fill="#f9efe3"/>
    <rect x="556" y="472" width="168" height="22" rx="10" fill="#f6cad3"/>
    <circle cx="586" cy="482" r="6" fill="#d94f68"/><circle cx="622" cy="480" r="6" fill="#d94f68"/>
    <circle cx="658" cy="482" r="6" fill="#d94f68"/><circle cx="694" cy="480" r="6" fill="#d94f68"/>

    <g class="svg-candle-flicker">
      <rect x="598" y="438" width="6" height="34" rx="2" fill="#ffe19e"/><circle cx="601" cy="428" r="14" fill="url(#bkBulb)"/><ellipse cx="601" cy="431" rx="4.5" ry="8" fill="#fff4b8"/>
      <rect x="637" y="430" width="6" height="42" rx="2" fill="#f3b6c4"/><circle cx="640" cy="420" r="16" fill="url(#bkBulb)"/><ellipse cx="640" cy="422" rx="5" ry="9" fill="#fff4b8"/>
      <rect x="676" y="438" width="6" height="34" rx="2" fill="#ffe19e"/><circle cx="679" cy="428" r="14" fill="url(#bkBulb)"/><ellipse cx="679" cy="431" rx="4.5" ry="8" fill="#fff4b8"/>
    </g>
  </svg>`;
}

function getAtmosphericFallbackSVG(label = 'scene') {
  const id = `fb-${label.replace(/\W/g, '').slice(0, 12)}`;
  return `
  <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
    <defs>
      <linearGradient id="${id}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#1d243b"/>
        <stop offset="55%" stop-color="#4e2e49"/>
        <stop offset="100%" stop-color="#d9a043"/>
      </linearGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#${id})"/>
    <circle cx="640" cy="340" r="180" fill="#fff5d8" opacity="0.1"/>
  </svg>`;
}
