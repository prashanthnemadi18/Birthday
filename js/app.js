/**
 * Main interactive engine for "From School Benchmates to Forever Soulmates"
 */
import { hydrateIcons, icon } from './icons.js';
import { hydrateScenes } from './scenes.js';
import { ParticleEngine } from './effects.js';
import { SongPlayer, AmbientMusicBox } from './audio.js';

const CHAPTERS = [
  { id: 'chapter-1', num: '01', title: 'Our Story Begins', sub: 'Primary School · Shivanenahally', mode: 'motes' },
  { id: 'chapter-2', num: '02', title: 'Govt High School', sub: 'Javagal · Bicycles & Return', mode: 'leaves' },
  { id: 'chapter-3', num: '03', title: 'College Beside School', sub: 'One Year Junior · Same Care', mode: 'motes' },
  { id: 'chapter-4', num: '04', title: 'PUC Conversations', sub: 'Hours Became Minutes', mode: 'stars' },
  { id: 'chapter-5', num: '05', title: 'Degree Memories', sub: 'Bus · First Bite · Nose Pin', mode: 'petals' },
  { id: 'chapter-6', num: '06', title: 'Growing Up Together', sub: 'Still Choosing Each Other', mode: 'petals' },
  { id: 'chapter-7', num: '07', title: 'Her Turn to Propose', sub: 'At Sunset, On One Knee', mode: 'petals' },
  { id: 'chapter-8', num: '08', title: 'Her Song For Him', sub: 'ಒಂದು ಚಿಕ್ಕ ಹಾಡು... ನಿನಗಾಗಿ', mode: 'stars' },
  { id: 'chapter-9', num: '09', title: 'Birthday Cake Cutting', sub: 'First Bite & Our Forever', mode: 'stars' },
  { id: 'chapter-10', num: '10', title: 'Final Birthday Letter', sub: 'Happy Birthday, My Idiot', mode: 'stars' }
];

document.addEventListener('DOMContentLoaded', () => {
  hydrateIcons();
  hydrateScenes();

  const canvas = document.getElementById('ambient-canvas');
  const particles = new ParticleEngine(canvas);
  const ambientMusic = new AmbientMusicBox();
  const toastEl = document.getElementById('story-toast');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  /* -----------------------------------------------------------------------
     Hero Opening Button
     ----------------------------------------------------------------------- */
  const startBtn = document.getElementById('start-story-btn');
  startBtn?.addEventListener('click', () => {
    const ch1 = document.getElementById('chapter-1');
    ch1?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    particles.burstConfetti(window.innerWidth / 2, window.innerHeight * 0.55, 45);
    showToast('Welcome to our story — scroll gently and enjoy every moment.');
  });

  /* -----------------------------------------------------------------------
     Top Bar, Ambient Music Toggle, Scroll Progress & Timeline Drawer
     ----------------------------------------------------------------------- */
  const topbar = document.getElementById('story-topbar');
  const progressBar = document.getElementById('scroll-progress');
  const activeChapterLabel = document.getElementById('topbar-chapter-label');
  const ambientBtn = document.getElementById('ambient-music-btn');
  const drawer = document.getElementById('timeline-drawer');
  const drawerOpenBtn = document.getElementById('open-timeline-btn');
  const drawerCloseBtn = document.getElementById('close-timeline-btn');
  const drawerBackdrop = document.getElementById('timeline-backdrop');
  const timelineList = document.getElementById('timeline-list');
  const sideDots = document.getElementById('timeline-dots');

  // Populate timeline drawer & desktop side dots
  CHAPTERS.forEach((ch, idx) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <button type="button" class="timeline-item-btn" data-target="${ch.id}">
        <span class="timeline-num">${ch.num}</span>
        <span>
          <span class="timeline-item-title">${ch.title}</span><br>
          <span class="timeline-item-sub">${ch.sub}</span>
        </span>
      </button>`;
    timelineList.appendChild(li);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'timeline-dot' + (idx === 0 ? ' active' : '');
    dot.setAttribute('data-label', `${ch.num}. ${ch.title}`);
    dot.setAttribute('data-target', ch.id);
    dot.setAttribute('aria-label', `Jump to chapter ${ch.num}: ${ch.title}`);
    sideDots.appendChild(dot);
  });

  function setDrawerOpen(open) {
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('locked', open);
  }

  drawerOpenBtn?.addEventListener('click', () => setDrawerOpen(true));
  drawerCloseBtn?.addEventListener('click', () => setDrawerOpen(false));
  drawerBackdrop?.addEventListener('click', () => setDrawerOpen(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) setDrawerOpen(false);
  });

  document.querySelectorAll('[data-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-target');
      const target = document.getElementById(id);
      setDrawerOpen(false);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  ambientBtn?.addEventListener('click', () => {
    const active = ambientMusic.toggle();
    ambientBtn.classList.toggle('active', active);
    ambientBtn.innerHTML = icon(active ? 'volume2' : 'volumeX', { size: 17 });
    ambientBtn.setAttribute('aria-label', active ? 'Mute soft background melody' : 'Play soft background melody');
    showToast(active ? 'Soft background chimes turned on.' : 'Background chimes muted.');
  });

  function updateScrollUI() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct}%`;
    topbar.classList.toggle('scrolled', scrollTop > 80);
  }
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* -----------------------------------------------------------------------
     IntersectionObserver: Scroll Reveals & Active Chapter Tracking
     ----------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const chapterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        const ch = CHAPTERS.find((c) => c.id === id);
        if (!ch) return;

        particles.setMode(ch.mode);
        activeChapterLabel.textContent = `${ch.num} · ${ch.title}`;

        document.querySelectorAll('.timeline-dot').forEach((d) => {
          d.classList.toggle('active', d.getAttribute('data-target') === id);
        });
        document.querySelectorAll('.timeline-item-btn').forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-target') === id);
        });
      });
    },
    { threshold: 0.28 }
  );
  CHAPTERS.forEach((c) => {
    const el = document.getElementById(c.id);
    if (el) chapterObserver.observe(el);
  });

  /* -----------------------------------------------------------------------
     Chapter 4: Living Late-Night PUC Clock
     ----------------------------------------------------------------------- */
  const clockEl = document.getElementById('puc-clock');
  const times = ['09:15 PM', '10:08 PM', '10:52 PM', '11:37 PM', '12:14 AM', '12:49 AM', '01:22 AM'];
  let tIdx = 0;
  setInterval(() => {
    if (clockEl) {
      tIdx = (tIdx + 1) % times.length;
      clockEl.textContent = times[tIdx];
    }
  }, 2400);

  /* -----------------------------------------------------------------------
     Chapter 5: Degree Memory Interactive Deck
     ----------------------------------------------------------------------- */
  const tabs = Array.from(document.querySelectorAll('.memory-tab'));
  const panels = Array.from(document.querySelectorAll('.memory-panel'));
  const prevBtn = document.getElementById('mem-prev-btn');
  const nextBtn = document.getElementById('mem-next-btn');
  let activeMemIdx = 0;

  function setMemory(idx) {
    activeMemIdx = Math.max(0, Math.min(tabs.length - 1, idx));
    tabs.forEach((t, i) => t.classList.toggle('active', i === activeMemIdx));
    panels.forEach((p, i) => p.classList.toggle('active', i === activeMemIdx));
    if (prevBtn) prevBtn.disabled = activeMemIdx === 0;
    if (nextBtn) nextBtn.disabled = activeMemIdx === tabs.length - 1;
  }

  tabs.forEach((tab, idx) => tab.addEventListener('click', () => setMemory(idx)));
  prevBtn?.addEventListener('click', () => setMemory(activeMemIdx - 1));
  nextBtn?.addEventListener('click', () => setMemory(activeMemIdx + 1));
  setMemory(0);

  /* -----------------------------------------------------------------------
     Chapter 6: Playful Repeated Phone-Call Simulator
     ----------------------------------------------------------------------- */
  const callBadge = document.getElementById('call-badge');
  const callStatus = document.getElementById('call-status');
  const callSub = document.getElementById('call-sub');
  const callCounter = document.getElementById('call-counter');
  const cutBtn = document.getElementById('call-cut-btn');
  const acceptBtn = document.getElementById('call-accept-btn');
  let cutCount = 0;

  const cutResponses = [
    'She cut the call... wait 1 second... he is calling again!',
    'Cut #2! Nope, he smiled and tapped redial immediately.',
    'Cut #3! She is slightly irritated now... ring ring again!',
    'Cut #4! "ನೀನು ಸಾವಿರ ಸಲ call cut ಮಾಡಿದ್ರೂ... ನಾನು ಮತ್ತೆ ಮತ್ತೆ call ಮಾಡ್ತೀನಿ!"',
    'Still ringing with the biggest smile. Maybe just answer him this time?'
  ];

  cutBtn?.addEventListener('click', () => {
    cutCount++;
    callBadge.classList.remove('ringing');
    callStatus.textContent = 'Call Declined...';
    callSub.textContent = 'Just a second...';
    callCounter.textContent = `Calls cut: ${cutCount} · Redials: ${cutCount}`;
    setTimeout(() => {
      callBadge.classList.add('ringing');
      callStatus.textContent = 'Incoming Call — Your Idiot';
      callSub.textContent = cutResponses[Math.min(cutCount - 1, cutResponses.length - 1)];
    }, 650);
  });

  acceptBtn?.addEventListener('click', () => {
    callBadge.classList.remove('ringing');
    callStatus.textContent = 'Connected · 00:01';
    callSub.textContent = 'He smiled the moment he heard your voice. "Finally answered, Kangi!"';
    particles.burstConfetti(window.innerWidth / 2, window.innerHeight * 0.55, 36);
    showToast('Even after a thousand cuts, he always chooses to call again.');
  });

  /* -----------------------------------------------------------------------
     Chapter 7: Sunset Proposal Line-by-Line Reveal
     ----------------------------------------------------------------------- */
  const proposalLines = Array.from(document.querySelectorAll('.proposal-line'));
  const revealProposalBtn = document.getElementById('reveal-proposal-btn');
  const proposalAfterglow = document.getElementById('proposal-afterglow');
  let proposalStep = 1; // Line 0 is already revealed on entry

  revealProposalBtn?.addEventListener('click', () => {
    if (proposalStep < proposalLines.length) {
      proposalLines[proposalStep].classList.add('revealed');
      proposalStep++;
      if (proposalStep < proposalLines.length) {
        revealProposalBtn.innerHTML = `${icon('heart', { size: 17, filled: true })} <span>Read next line (${proposalStep}/${proposalLines.length})</span>`;
      } else {
        revealProposalBtn.innerHTML = `${icon('sparkles', { size: 17 })} <span>And then he smiled & held her close...</span>`;
        setTimeout(() => {
          proposalAfterglow.classList.add('visible');
          revealProposalBtn.style.display = 'none';
          particles.burstConfetti(window.innerWidth / 2, window.innerHeight * 0.5, 50);
        }, 700);
      }
    }
  });

  /* -----------------------------------------------------------------------
     Chapter 8: Dedicated Personal Song Player (Real Upload)
     ----------------------------------------------------------------------- */
  new SongPlayer(
    {
      fileInput: document.getElementById('song-file-input'),
      playBtn: document.getElementById('song-play-btn'),
      seek: document.getElementById('song-seek'),
      volume: document.getElementById('song-volume'),
      muteBtn: document.getElementById('song-mute-btn'),
      current: document.getElementById('song-current'),
      duration: document.getElementById('song-duration'),
      trackName: document.getElementById('song-track-name'),
      uploadNotice: document.getElementById('song-upload-notice'),
      vinyl: document.getElementById('vinyl-disc'),
      visualizer: document.getElementById('song-visualizer')
    },
    showToast
  );

  /* -----------------------------------------------------------------------
     Chapter 9: Birthday Cake Cutting & Cute Funny Kannada Dialogue
     ----------------------------------------------------------------------- */
  const cutCakeBtn = document.getElementById('cut-cake-btn');
  const firstBiteCakeBtn = document.getElementById('first-bite-cake-btn');
  const dialogueBtn = document.getElementById('play-dialogue-btn');
  const bubbles = Array.from(document.querySelectorAll('#cake-dialogue .bubble, #cake-dialogue .bubble-action'));
  let dialogueIdx = 0;

  cutCakeBtn?.addEventListener('click', () => {
    cutCakeBtn.classList.add('completed');
    cutCakeBtn.innerHTML = `${icon('partyPopper', { size: 17 })} <span>Cake Cut Together!</span>`;
    particles.burstConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 95);
    showToast('Make a wish! Happy Birthday!');
  });

  firstBiteCakeBtn?.addEventListener('click', () => {
    firstBiteCakeBtn.classList.add('completed');
    firstBiteCakeBtn.innerHTML = `${icon('heart', { size: 17, filled: true })} <span>First Bite & Forehead Kiss</span>`;
    particles.burstConfetti(window.innerWidth / 2, window.innerHeight * 0.42, 60);
    showToast('Continuing the first-bite tradition forever.');
  });

  function revealNextBubble() {
    if (dialogueIdx >= bubbles.length) return;
    bubbles[dialogueIdx].classList.add('shown');
    dialogueIdx++;
    if (dialogueIdx < bubbles.length) {
      dialogueBtn.innerHTML = `${icon('sparkles', { size: 17 })} <span>Next line (${dialogueIdx}/${bubbles.length})</span>`;
    } else {
      dialogueBtn.classList.add('completed');
      dialogueBtn.innerHTML = `${icon('heart', { size: 17, filled: true })} <span>Both bursting into laughter!</span>`;
      particles.burstConfetti(window.innerWidth / 2, window.innerHeight * 0.5, 70);
    }
  }

  dialogueBtn?.addEventListener('click', revealNextBubble);

  /* -----------------------------------------------------------------------
     Chapter 10: Hidden Heart Surprise, Fireworks & Replay
     ----------------------------------------------------------------------- */
  const secretBtn = document.getElementById('secret-heart-btn');
  const secretCard = document.getElementById('secret-reveal-card');
  const fireworksBtn = document.getElementById('launch-fireworks-btn');
  const replayBtn = document.getElementById('replay-story-btn');

  secretBtn?.addEventListener('click', () => {
    const opening = !secretCard.classList.contains('open');
    secretCard.classList.toggle('open', opening);
    if (opening) {
      particles.celebrateFireworksSequence();
      showToast('A little hidden promise, just for you.');
    }
  });

  fireworksBtn?.addEventListener('click', () => {
    particles.celebrateFireworksSequence();
    showToast('Happy Birthday! Wishing you a sky full of bright tomorrows.');
  });

  replayBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Rewinding back to Shivanenahally primary school...');
  });
});
