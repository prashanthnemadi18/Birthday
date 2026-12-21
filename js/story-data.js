/**
 * Central declarative cinematic scene reel for
 * "From School Benchmates to Forever Soulmates".
 *
 * Every exact Kannada text, school name, funny conversation, proposal dialogue,
 * and final birthday letter from the original website is preserved verbatim.
 * No chapter numbers or chapter cards are displayed on screen.
 */

export const STORY_SCENES = [
  {
    id: 'opening-school',
    asset: 'primarySchool',
    duration: 11500,
    camera: 'kb-zoom-in-soft',
    mood: 'mood-golden-morning',
    particles: 'motes',
    bellCue: true,
    type: 'standard',
    beats: [
      { at: 700, kind: 'school-kn', text: 'ಸರ್ಕಾರಿ ಹಿರಿಯ ಪ್ರಾಥಮಿಕ ಶಾಲೆ ಶಿವನೇನಹಳ್ಳಿ' },
      { at: 2600, kind: 'quote-en', text: 'Every beautiful love story has a beginning. Ours began here...' }
    ]
  },
  {
    id: 'childhood-fights',
    asset: 'childhoodFights',
    duration: 15000,
    camera: 'kb-pan-left',
    mood: 'mood-classroom-warm',
    particles: 'motes',
    type: 'standard',
    beats: [
      { at: 600, kind: 'headline', text: "Two little kids who couldn't agree on anything" },
      { at: 2400, kind: 'line', text: 'Fighting over seats in the classroom.' },
      { at: 4300, kind: 'line', text: 'Arguing over silly little things.' },
      { at: 6200, kind: 'line', text: 'Teasing each other & making angry faces.' },
      { at: 8100, kind: 'line', text: 'Never agreeing with anything the other said!' },
      { at: 10100, kind: 'kn-highlight', text: 'ಮೊದಮೊದಲು ಇಬ್ಬರಿಗೂ ಆಗ್ತಾನೇ ಇರಲಿಲ್ಲ... ಯಾವಾಗಲೂ ಜಗಳವೇ!' }
    ]
  },
  {
    id: 'childhood-care',
    asset: 'childhoodCare',
    duration: 15500,
    camera: 'kb-zoom-in-right',
    mood: 'mood-golden-soft',
    particles: 'motes',
    type: 'standard',
    beats: [
      { at: 600, kind: 'headline', text: 'And then, without noticing, he began protecting her' },
      { at: 2500, kind: 'body', text: 'Slowly, those silly fights softened into quiet care. He started safeguarding her, looking after her, and making sure nobody ever troubled her.' },
      { at: 6200, kind: 'body', text: 'Even when she never thought of herself as special or pretty, he saw something magical in her. He loved her wholeheartedly, without ever caring about appearances.' },
      { at: 10200, kind: 'kn-highlight', text: 'ಅವಳಿಗೆ ಅವಳೇ ಅಷ್ಟೊಂದು ವಿಶೇಷ ಅಂತ ಅನಿಸಿರಲಿಲ್ಲ... ಆದರೆ ಅವನಿಗೆ ಅವಳೇ ಪ್ರಪಂಚವಾಗಿದ್ದಳು.' }
    ]
  },
  {
    id: 'highschool-bicycles',
    asset: 'highschoolBicycles',
    duration: 15000,
    camera: 'kb-pan-right',
    mood: 'mood-countryside-green',
    particles: 'leaves',
    type: 'standard',
    beats: [
      { at: 600, kind: 'school-kn', text: 'ಸರ್ಕಾರಿ ಪ್ರೌಢಶಾಲೆ, ಜಾವಗಲ್' },
      { at: 2600, kind: 'headline', text: 'Two bicycles along green fields' },
      { at: 4600, kind: 'body', text: 'Every morning to school and every evening back home, two bicycles rolled along the peaceful village road lined with lush green fields and swaying trees.' },
      { at: 8800, kind: 'body', text: 'He kept riding carefully beside her, glancing over to make sure she reached home safely. Simple, innocent school-life moments that felt like a warm song.' }
    ]
  },
  {
    id: 'highschool-absence',
    asset: 'highschoolAbsence',
    duration: 16500,
    camera: 'kb-zoom-in-left',
    mood: 'mood-monsoon-quiet',
    particles: 'rain',
    type: 'standard',
    beats: [
      { at: 600, kind: 'season-badge', text: 'Days  ·  Weeks  ·  6–7 Months' },
      { at: 2400, kind: 'headline', text: 'The unexpected disappearance' },
      { at: 4300, kind: 'body', text: 'One day, he suddenly stopped coming to school. Days stretched into weeks, and weeks turned into six to seven quiet months.' },
      { at: 7800, kind: 'body', text: 'She kept looking toward his usual spot in the classroom and toward the school entrance, wondering where he had gone — missing him deeply before even understanding how much his presence meant to her.' },
      { at: 11800, kind: 'kn-highlight', text: 'ಪ್ರತಿದಿನ ಕಾಣುತ್ತಿದ್ದ ಮುಖ... ಒಂದು ದಿನ ಇದ್ದಕ್ಕಿದ್ದಂತೆ ಕಾಣೆಯಾಗಿತ್ತು.' }
    ]
  },
  {
    id: 'highschool-return',
    asset: 'highschoolReturn',
    duration: 14500,
    camera: 'kb-zoom-out-bright',
    mood: 'mood-reunion-sun',
    particles: 'motes',
    type: 'standard',
    beats: [
      { at: 600, kind: 'headline', text: 'And then one bright morning, he came back!' },
      { at: 2600, kind: 'body', text: "She noticed him from a distance at the school gate. For one breathless second, she couldn't believe her eyes — and then her face lit up with the biggest smile!" },
      { at: 6800, kind: 'body', text: 'She became so impossibly happy that she literally started dancing with excitement. Joyful, silly, cute, and unforgettable.' },
      { at: 10200, kind: 'kn-highlight', text: 'ಅವನು ಮತ್ತೆ ಬಂದಿದ್ದ... ಅವಳ ಖುಷಿಗೆ ಕಾರಣವೂ ಮತ್ತೆ ಸಿಕ್ಕಿತ್ತು!' }
    ]
  },
  {
    id: 'college-nextdoor',
    asset: 'collegeCampus',
    duration: 14000,
    camera: 'kb-pan-left',
    mood: 'mood-pastel-college',
    particles: 'petals',
    type: 'standard',
    beats: [
      { at: 600, kind: 'headline', text: 'One year senior, same steady heart' },
      { at: 2600, kind: 'body', text: 'After high school, he joined the college right beside their high school, while she was still finishing school one year junior to him.' },
      { at: 6600, kind: 'body', text: 'He was growing older, taller, and stepping into a bigger world — yet his care remained completely unchanged. Waiting nearby, quietly looking out for her, and sharing those effortless smiles whenever their eyes met.' },
      { at: 10400, kind: 'quote-en', text: 'Different gates. Same reason to smile.' }
    ]
  },
  {
    id: 'puc-calls',
    asset: 'pucCalls',
    duration: 16500,
    camera: 'kb-zoom-in-soft',
    mood: 'mood-midnight-indigo',
    particles: 'stars',
    type: 'clock',
    clockTimes: ['09:15 PM', '10:08 PM', '10:52 PM', '11:37 PM', '12:14 AM', '12:49 AM', '01:22 AM'],
    beats: [
      { at: 600, kind: 'quote-en', text: 'Hours became minutes when we talked.' },
      { at: 3200, kind: 'kn-highlight', text: 'ಮಾತು ಶುರು ಮಾಡಿದ್ರೆ ಸಮಯ ಹೋಗೋದೇ ಗೊತ್ತಾಗ್ತಿರಲಿಲ್ಲ...' },
      { at: 6800, kind: 'body', text: 'Him smiling through his phone. Her curled up on her bed giggling into hers. Glancing at the clock only to realise hours had vanished — and neither of them ever wanting to say goodnight.' }
    ]
  },
  {
    id: 'degree-bus',
    asset: 'degreeBus',
    duration: 15500,
    camera: 'kb-bus-glide',
    mood: 'mood-amber-dusk',
    particles: 'motes',
    busLightSweep: true,
    type: 'standard',
    beats: [
      { at: 600, kind: 'headline', text: 'And then, he rested his head on her shoulder' },
      { at: 2800, kind: 'body', text: 'They sat beside each other near the open bus window while sunlit fields and trees moved slowly past. Everything in the noisy world suddenly turned soft and quiet.' },
      { at: 7200, kind: 'kn-highlight', text: 'ಆ ಒಂದು ಕ್ಷಣ... ಅವನ ತಲೆ ನನ್ನ ಭುಜದ ಮೇಲಿತ್ತು. ಆ ಕ್ಷಣಕ್ಕಿಂತ ಸುಂದರವಾದ ನೆನಪು ಮತ್ತೊಂದಿಲ್ಲ.' },
      { at: 11200, kind: 'quote-en', text: "Sometimes, home is not a place. It's a person." }
    ]
  },
  {
    id: 'degree-feeding',
    asset: 'degreeFirstBite',
    duration: 14500,
    camera: 'kb-zoom-in-soft',
    mood: 'mood-warm-cafe',
    particles: 'motes',
    type: 'standard',
    beats: [
      { at: 600, kind: 'headline', text: 'Feeding her, wiping her mouth & the very first bite' },
      { at: 2800, kind: 'body', text: 'Eating together became one of their sweetest rituals. He lovingly fed her food and gently took a tissue to wipe her mouth — naturally, respectfully, full of quiet affection.' },
      { at: 7000, kind: 'kn-highlight', text: 'ಅವನು ತಿನ್ನೋ ಮೊದಲು ಮೊದಲ ತುತ್ತು ಯಾವಾಗಲೂ ನನಗೇ...' },
      { at: 10500, kind: 'quote-en', text: "Not just food. It's his way of saying, 'You come first.'" }
    ]
  },
  {
    id: 'degree-first-bite-tradition',
    asset: 'degreeFirstBite',
    montage: [
      { at: 0, asset: 'degreeFirstBite', camera: 'kb-pan-right' },
      { at: 4400, asset: 'degreeBus', camera: 'kb-zoom-in-right' },
      { at: 8600, asset: 'adulthoodTogether', camera: 'kb-zoom-out-bright' }
    ],
    duration: 12800,
    camera: 'kb-pan-right',
    mood: 'mood-warm-rose',
    particles: 'petals',
    type: 'standard',
    beats: [
      { at: 400, kind: 'body', text: 'Wherever they are — every single meal begins with her taking the very first bite.' },
      { at: 4600, kind: 'body', text: 'The smallest gestures say the loudest things when someone truly loves you.' },
      { at: 8800, kind: 'quote-en', text: 'Every occasion, every meal, every birthday cake — she always comes first.' }
    ]
  },
  {
    id: 'degree-nosepin',
    asset: 'degreeNosePin',
    duration: 15500,
    camera: 'kb-zoom-in-right',
    mood: 'mood-gold-jewellery',
    particles: 'fireflies',
    type: 'standard',
    beats: [
      { at: 600, kind: 'headline', text: 'A tiny nose pin filled with so much love' },
      { at: 2800, kind: 'body', text: 'One day, he went to a small jewellery shop and carefully picked out a delicate nose pin — buying it for her with his very own money.' },
      { at: 6800, kind: 'body', text: 'When he placed it in her hands, her surprise turned into pure glowing happiness. It was tiny, yet it carried a whole heart inside it.' },
      { at: 10800, kind: 'kn-highlight', text: 'ತನ್ನ ದುಡ್ಡಿನಲ್ಲಿ ನನಗಾಗಿ ಮೂಗುತಿ ತಂದುಕೊಟ್ಟ ಆ ದಿನ... ಚಿಕ್ಕ ಉಡುಗೊರೆಯಲ್ಲೂ ಎಷ್ಟೊಂದು ಪ್ರೀತಿ ಇತ್ತು!' }
    ]
  },
  {
    id: 'growing-up',
    asset: 'adulthoodTogether',
    duration: 15500,
    camera: 'kb-zoom-out-bright',
    mood: 'mood-dusk-garden',
    particles: 'petals',
    type: 'evolution',
    evolutionPairs: [
      { at: 600, from: 'Blue school uniforms', to: 'College clothes' },
      { at: 2700, from: 'College days', to: 'Working days' },
      { at: 4800, from: 'Childhood fights', to: 'Endless conversations' },
      { at: 6900, from: 'Innocent affection', to: 'Deep, lasting love' }
    ],
    beats: [
      { at: 9100, kind: 'quote-en', text: 'For him, she is not just someone he loves. She is his entire world.' },
      { at: 12000, kind: 'body', text: 'She is one lucky girl in the world. Not because her life is perfect, but because she has someone who keeps choosing her.' }
    ]
  },
  {
    id: 'repeated-calls',
    asset: 'pucCalls',
    duration: 17500,
    camera: 'kb-pan-left',
    mood: 'mood-playful-night',
    particles: 'stars',
    type: 'calls',
    callTimeline: [
      { at: 0, state: 'ringing', title: 'Incoming Call — Your Idiot', sub: 'Ringing softly...', count: 'Calls cut: 0 · Redials: 0', chime: true },
      { at: 2900, state: 'cut', title: 'Call Declined...', sub: 'She cut the call... wait one second...', count: 'Calls cut: 1 · Redials: 0' },
      { at: 4300, state: 'ringing', title: 'Incoming Call — Your Idiot', sub: 'He smiled and tapped redial immediately!', count: 'Calls cut: 1 · Redials: 1', chime: true },
      { at: 7200, state: 'cut', title: 'Call Declined Again...', sub: 'She is getting slightly irritated now...', count: 'Calls cut: 2 · Redials: 1' },
      { at: 8600, state: 'ringing', title: 'Incoming Call — Your Idiot', sub: 'Ring ring again! Still grinning widely.', count: 'Calls cut: 2 · Redials: 2', chime: true },
      { at: 11100, state: 'ringing', title: 'Still Calling...', sub: 'Even after a thousand cuts, he calls again.', count: 'Calls cut: 3 · Redials: 3', kn: '"ನೀನು ಸಾವಿರ ಸಲ call cut ಮಾಡಿದ್ರೂ... ನಾನು ಮತ್ತೆ ಮತ್ತೆ call ಮಾಡ್ತೀನಿ!"' },
      { at: 14700, state: 'answered', title: 'Connected · 00:01', sub: 'He smiled the moment he heard her voice. "Finally answered, Kangi!"', count: 'Calls cut: 3 · Redials: 3' }
    ]
  },
  {
    id: 'proposal-kneeling',
    asset: 'proposalSunset',
    duration: 24500,
    camera: 'kb-zoom-in-soft',
    mood: 'mood-sunset-rose',
    particles: 'petals',
    type: 'proposal',
    beats: [
      { at: 1000, kind: 'proposal-line', text: 'ಲೂ ಇಡಿಯಟ್... ಯಾಕೆ ಅಷ್ಟು ಲವ್ ಮಾಡ್ತೀಯ ನನ್ನ?' },
      { at: 5800, kind: 'proposal-line', text: 'ನೀನು ಅಷ್ಟು ಲವ್ ಮಾಡಿದ್ರೆ ನನಗೆ ಕಷ್ಟ ಆಗುತ್ತೆ... ಯಾಕಂದ್ರೆ ತಿರುಗಿಸಿ ನಾನು ಅಷ್ಟು ಲವ್ ಕೊಡೋಕೆ ಆಗಲ್ಲ ಅನ್ಸುತ್ತೆ. 😌' },
      { at: 13000, kind: 'proposal-line', text: 'ನಿನ್ನಷ್ಟು ಲವ್ ಮಾಡಿಲ್ಲ ಅಂದ್ರೂ... ನಾನು ನಿನ್ನ ಲವ್ ಮಾಡ್ತೀನಿ.' },
      { at: 18400, kind: 'proposal-line', text: 'ಯಾವಾಗಲೂ ನನ್ನ ಜೊತೆ ಇರು... ಇರ್ತೀಯ ಅಲ್ವಾ?' }
    ]
  },
  {
    id: 'proposal-embrace',
    asset: 'proposalEmbrace',
    duration: 13000,
    camera: 'kb-zoom-out-bright',
    mood: 'mood-sunset-amber',
    particles: 'fireflies',
    type: 'standard',
    beats: [
      { at: 900, kind: 'eyebrow-soft', text: 'He smiles softly, holds her hand & pulls her into a warm embrace' },
      { at: 3600, kind: 'quote-en', text: `"Maybe I don't know how to love as loudly as you do... but I want to love you in my own way, every single day."` }
    ]
  },
  {
    id: 'her-song',
    asset: 'songTwilight',
    duration: 0,
    hold: 'song',
    camera: 'kb-zoom-in-soft',
    mood: 'mood-twilight-song',
    particles: 'fireflies',
    type: 'song',
    titleKn: 'ಒಂದು ಚಿಕ್ಕ ಹಾಡು... ನಿನಗಾಗಿ ಮಾತ್ರ ❤️',
    subtitleEn: 'Because sometimes, words are not enough.'
  },
  {
    id: 'birthday-cake',
    asset: 'birthdayCake',
    duration: 12000,
    camera: 'kb-zoom-in-soft',
    mood: 'mood-candlelight-night',
    particles: 'fireflies',
    type: 'standard',
    celebrationAt: 3200,
    celebrationKind: 'confetti-soft',
    beats: [
      { at: 700, kind: 'headline', text: 'Make a wish, my love' },
      { at: 3000, kind: 'body', text: 'Cutting the cake together beneath balloons, flowers, fairy lights, and the starry sky.' },
      { at: 6800, kind: 'quote-en', text: 'The very first bite, always for her — continuing our tradition forever.' }
    ]
  },
  {
    id: 'birthday-conversation',
    asset: 'birthdayKiss',
    montage: [
      { at: 0, asset: 'birthdayKiss', camera: 'kb-zoom-in-soft' },
      { at: 5500, asset: 'birthdayCake', camera: 'kb-pan-left' }
    ],
    duration: 28500,
    camera: 'kb-zoom-in-soft',
    mood: 'mood-birthday-gold',
    particles: 'stars',
    type: 'conversation',
    celebrationAt: 22200,
    celebrationKind: 'grand-finale',
    dialogueBeats: [
      { at: 600, role: 'action', text: '— A gentle forehead kiss beneath the fairy lights —' },
      { at: 3800, role: 'he', speaker: 'He', text: '"I love you more than anything, Kangi."' },
      { at: 6800, role: 'she', speaker: 'She (smiling)', text: '"I know."' },
      { at: 9100, role: 'action', text: '— He hugs her tightly —' },
      { at: 11200, role: 'he', speaker: 'He (playfully)', text: '"Neen love you helalva antha?"' },
      { at: 14100, role: 'she', speaker: 'She', text: '"Illa."' },
      { at: 16100, role: 'he', speaker: 'He (surprised)', text: '"Yaake? Love madalva neen nanna?"' },
      { at: 19200, role: 'she', speaker: 'She (mischievous smile)', text: '"Ninge en ansuthe adbidu... baa, uta madsthini."' },
      { at: 22200, role: 'action', text: '— He bursts into laughter, holding her close —' }
    ]
  },
  {
    id: 'midnight-letter',
    asset: 'midnightFinale',
    duration: 0,
    hold: 'letter',
    camera: 'kb-zoom-out-bright',
    mood: 'mood-midnight-gold',
    particles: 'stars',
    type: 'letter',
    celebrationAt: 800,
    celebrationKind: 'gentle-fireworks'
  }
];
