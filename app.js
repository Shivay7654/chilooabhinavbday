/* ==========================================================================
   MAIN APPLICATION LOGIC - HAPPY BIRTHDAY ABHINAV (CHILOO)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // --- AUDIO SYNTHESIZER ENGINE (Web Audio API) ---
  class BirthdayAudioEngine {
    constructor() {
      this.ctx = null;
      this.isPlaying = false;
      this.currentTimer = null;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
    }

    playChime() {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(1046.50, now + 0.3); // C6

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.5);
    }

    playPop() {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.1);

      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.12);
    }

    // 2nd Festive Birthday Music Track (Tune Synthesizer)
    playBirthdayTune() {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      this.stop();
      this.isPlaying = true;
      updateMusicButtonState(true);

      // Happy Birthday Melody Frequencies
      const notes = [
        { f: 264, d: 0.35 }, { f: 264, d: 0.25 }, { f: 297, d: 0.6 }, { f: 264, d: 0.6 }, { f: 352, d: 0.6 }, { f: 330, d: 1.1 },
        { f: 264, d: 0.35 }, { f: 264, d: 0.25 }, { f: 297, d: 0.6 }, { f: 264, d: 0.6 }, { f: 396, d: 0.6 }, { f: 352, d: 1.1 },
        { f: 264, d: 0.35 }, { f: 264, d: 0.25 }, { f: 528, d: 0.6 }, { f: 440, d: 0.6 }, { f: 352, d: 0.6 }, { f: 330, d: 0.6 }, { f: 297, d: 0.8 },
        { f: 466, d: 0.35 }, { f: 466, d: 0.25 }, { f: 440, d: 0.6 }, { f: 352, d: 0.6 }, { f: 396, d: 0.6 }, { f: 352, d: 1.2 }
      ];

      let startTime = this.ctx.currentTime + 0.1;
      let totalDuration = 0;

      notes.forEach((note) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(note.f, startTime);

        gain.gain.setValueAtTime(0.001, startTime);
        gain.gain.linearRampToValueAtTime(0.2, startTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + note.d - 0.05);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + note.d);

        startTime += note.d + 0.05;
        totalDuration += note.d + 0.05;
      });

      this.currentTimer = setTimeout(() => {
        if (this.isPlaying) {
          this.playBirthdayTune(); // Loop melody
        }
      }, totalDuration * 1000);
    }

    stop() {
      this.isPlaying = false;
      if (this.currentTimer) clearTimeout(this.currentTimer);
      updateMusicButtonState(false);
    }

    toggle() {
      if (this.isPlaying) {
        this.stop();
      } else {
        this.playBirthdayTune();
      }
    }
  }

  const audioSynth = new BirthdayAudioEngine();

  // Music Button Controller
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const pageMusicOne = document.getElementById('page-music-1');
  const pageMusicTwo = document.getElementById('page-music-2');

  function updateMusicButtonState(playing) {
    if (musicToggleBtn) {
      if (playing) {
        musicToggleBtn.classList.add('playing');
      } else {
        musicToggleBtn.classList.remove('playing');
      }
    }
  }

  function stopAllPageTracks() {
    if (pageMusicOne) {
      pageMusicOne.pause();
    }
    if (pageMusicTwo) {
      pageMusicTwo.pause();
    }
  }

  function playTrackForPage(pageNumber) {
    const page = Number(pageNumber);

    if (page >= 1 && page <= 3) {
      stopAllPageTracks();
      if (pageMusicOne) {
        pageMusicOne.volume = 0.8;
        if (pageMusicOne.paused) {
          pageMusicOne.play().catch(() => {});
        }
      }
      updateMusicButtonState(true);
      return;
    }

    if (page === 4) {
      stopAllPageTracks();
      if (pageMusicTwo) {
        pageMusicTwo.volume = 0.9;
        if (pageMusicTwo.paused) {
          pageMusicTwo.play().catch(() => {});
        }
      }
      updateMusicButtonState(true);
      return;
    }

    updateMusicButtonState(false);
  }

  function toggleTrackForCurrentPage() {
    const activePage = document.querySelector('.page-section.active');
    const pageNumber = activePage ? Number(activePage.id.replace('page-', '')) : 1;

    if (pageNumber >= 1 && pageNumber <= 3) {
      if (pageMusicOne && !pageMusicOne.paused) {
        pageMusicOne.pause();
        updateMusicButtonState(false);
      } else {
        playTrackForPage(1);
      }
      return;
    }

    if (pageNumber === 4) {
      if (pageMusicTwo && !pageMusicTwo.paused) {
        pageMusicTwo.pause();
        updateMusicButtonState(false);
      } else {
        playTrackForPage(4);
      }
    }
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', () => toggleTrackForCurrentPage());
  }

  // --- PAGE NAVIGATION ENGINE ---
  const sections = document.querySelectorAll('.page-section');
  const navLinks = document.querySelectorAll('.nav-link');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function switchPage(targetPageNum) {
    sections.forEach((sec) => {
      sec.classList.remove('active');
    });

    const targetSection = document.getElementById(`page-${targetPageNum}`);
    if (targetSection) {
      targetSection.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    playTrackForPage(targetPageNum);

    // Update active nav links
    navLinks.forEach((link) => {
      if (link.dataset.target === String(targetPageNum)) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    drawerLinks.forEach((link) => {
      if (link.dataset.target === String(targetPageNum)) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Close drawer if open
    closeMobileDrawer();

    // Auto open box on Page 4
    if (targetPageNum === 4 || targetPageNum === '4') {
      openGiftBox();
    }
  }

  // Bind Navbar links
  document.querySelectorAll('[data-target]').forEach((element) => {
    element.addEventListener('click', (e) => {
      e.preventDefault();
      const target = element.dataset.target;
      audioSynth.playPop();
      switchPage(target);
    });
  });

  // Page 1 CTA: "Chuwo Na Mughaye"
  const btnChuwo = document.getElementById('btn-chuwo');
  if (btnChuwo) {
    btnChuwo.addEventListener('click', () => {
      audioSynth.playChime();
      switchPage(2);
    });
  }

  // Page 2 CTA: "Go to Wishes"
  const btnNextWishes = document.getElementById('btn-next-wishes');
  if (btnNextWishes) {
    btnNextWishes.addEventListener('click', () => {
      audioSynth.playPop();
      switchPage(3);
    });
  }

  // Toggle Spotlights on Page 2
  const toggleSpotlightsBtn = document.getElementById('toggle-spotlights');
  const spotlightsRow = document.querySelector('.spotlights-row');
  if (toggleSpotlightsBtn && spotlightsRow) {
    toggleSpotlightsBtn.addEventListener('click', () => {
      audioSynth.playPop();
      spotlightsRow.querySelectorAll('.spotlight-lamp').forEach((lamp) => {
        lamp.classList.toggle('off');
      });
    });
  }

  // --- MOBILE DRAWER CONTROLLER ---
  const menuTrigger = document.getElementById('menu-trigger');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('drawer-close');

  function openMobileDrawer() {
    if (mobileDrawer) mobileDrawer.classList.add('open');
  }

  function closeMobileDrawer() {
    if (mobileDrawer) mobileDrawer.classList.remove('open');
  }

  if (menuTrigger) menuTrigger.addEventListener('click', openMobileDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeMobileDrawer);

  // --- PHOTO LIGHTBOX GALLERY ---
  const photoCards = document.querySelectorAll('.photo-card-item');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  photoCards.forEach((card) => {
    card.addEventListener('click', () => {
      const imgSrc = card.dataset.imgSrc;
      const caption = card.dataset.caption;

      if (lightboxImg && lightboxCaption && lightboxModal) {
        lightboxImg.src = imgSrc;
        lightboxCaption.textContent = caption || 'Chiloo Birthday Memory';
        lightboxModal.classList.remove('hidden');
        audioSynth.playPop();
      }
    });
  });

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener('click', () => {
      lightboxModal.classList.add('hidden');
    });
  }

  // --- ADD WISH MODAL CONTROLLER ---
  const openWishModalBtn = document.getElementById('open-wish-modal');
  const wishModal = document.getElementById('wish-modal');
  const closeWishModalBtn = document.getElementById('close-wish-modal');
  const wishForm = document.getElementById('wish-form');
  const timelineColumn = document.querySelector('.wishes-timeline-column');

  if (openWishModalBtn && wishModal) {
    openWishModalBtn.addEventListener('click', () => {
      wishModal.classList.remove('hidden');
    });
  }

  if (closeWishModalBtn && wishModal) {
    closeWishModalBtn.addEventListener('click', () => {
      wishModal.classList.add('hidden');
    });
  }

  if (wishForm) {
    wishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('wisher-name-input');
      const msgInput = document.getElementById('wisher-msg-input');

      if (nameInput && msgInput && nameInput.value.trim() && msgInput.value.trim()) {
        const name = nameInput.value.trim();
        const msg = msgInput.value.trim();

        // Create new wish element
        const newWish = document.createElement('div');
        newWish.className = 'wish-item';
        newWish.innerHTML = `
          <div class="wish-avatar-wrap">
            <div class="wish-avatar" style="background: linear-gradient(135deg, #a855f7, #ec4899); display:flex; align-items:center; justify-content:center; color:#fff; font-weight:700;">
              ${name.charAt(0).toUpperCase()}
            </div>
            <div class="node-dot"></div>
          </div>
          <div class="wish-text-content">
            <h3 class="wisher-name">${name}</h3>
            <p class="wisher-msg">${msg}</p>
          </div>
        `;

        const addRow = document.querySelector('.add-wish-row');
        if (timelineColumn && addRow) {
          timelineColumn.insertBefore(newWish, addRow);
        }

        audioSynth.playChime();
        wishForm.reset();
        wishModal.classList.add('hidden');
      }
    });
  }

  // --- PAGE 4: CANDLE BLOWING & GIFT SURPRISE ---
  const giftLid = document.querySelector('.gift-lid');
  const cakeContainer = document.querySelector('.birthday-cake-container');
  const btnBlow = document.getElementById('btn-blow');
  const flames = document.querySelectorAll('.flame');
  const surpriseCardModal = document.getElementById('surprise-card');
  const closeCardBtn = document.getElementById('close-card');

  let isBlownOut = false;

  function openGiftBox() {
    if (giftLid) giftLid.classList.add('open');
    if (cakeContainer) cakeContainer.classList.add('emerge');
  }

  function handleCandleBlow() {
    if (isBlownOut) return;
    isBlownOut = true;

    openGiftBox();

    // Extinguish flames
    flames.forEach((f) => f.classList.add('blown-out'));

    // Trigger Confetti Blast
    if (window.triggerConfettiBlast) {
      window.triggerConfettiBlast();
      setTimeout(window.triggerConfettiBlast, 600);
    }

    // Play the final-page song without resetting page 1-3 song
    playTrackForPage(4);

    // Reveal Birthday Card Modal
    setTimeout(() => {
      if (surpriseCardModal) {
        surpriseCardModal.classList.remove('hidden');
      }
    }, 1200);
  }

  if (btnBlow) {
    btnBlow.addEventListener('click', handleCandleBlow);
  }

  if (closeCardBtn && surpriseCardModal) {
    closeCardBtn.addEventListener('click', () => {
      surpriseCardModal.classList.add('hidden');
    });
  }

  // Microphone Blow Listener
  const micStatusHint = document.getElementById('mic-status');
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const micCtx = new AudioCtx();
        const micSource = micCtx.createMediaStreamSource(stream);
        const analyser = micCtx.createAnalyser();
        analyser.fftSize = 256;
        micSource.connect(analyser);

        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        function checkBlowVolume() {
          if (isBlownOut) return;
          analyser.getByteFrequencyData(dataArray);
          let sum = 0;
          for (let i = 0; i < dataArray.length; i++) {
            sum += dataArray[i];
          }
          const average = sum / dataArray.length;

          // If sound level spikes (blowing into mic threshold)
          if (average > 45) {
            handleCandleBlow();
          } else {
            requestAnimationFrame(checkBlowVolume);
          }
        }

        checkBlowVolume();
        if (micStatusHint) {
          micStatusHint.innerHTML = `<i data-lucide="mic"></i> Mic Active: Blow directly into your mic or click button!`;
          if (typeof lucide !== 'undefined') lucide.createIcons();
        }
      })
      .catch((err) => {
        console.log('Mic access optional:', err);
      });
  }

  // --- SEARCH MODAL ENGINE ---
  const searchTrigger = document.getElementById('search-trigger');
  const searchModal = document.getElementById('search-modal');
  const searchClose = document.getElementById('search-close');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  if (searchTrigger && searchModal) {
    searchTrigger.addEventListener('click', () => {
      searchModal.classList.remove('hidden');
      if (searchInput) searchInput.focus();
    });
  }

  if (searchClose && searchModal) {
    searchClose.addEventListener('click', () => {
      searchModal.classList.add('hidden');
    });
  }

  if (searchInput && searchResults) {
    const searchableItems = [
      { title: 'Page 1 - Home Hero', type: 'Page', page: 1 },
      { title: 'Page 2 - 3D Billboard Banner', type: 'Page', page: 2 },
      { title: 'Page 3 - Wishes & Memories', type: 'Page', page: 3 },
      { title: 'Page 4 - Surprise Gift Cake', type: 'Page', page: 4 },
      { title: 'Rohan Wish: Memories & adventures in Chiloo year ahead', type: 'Wish', page: 3 },
      { title: 'Priya Wish: Unforgettable coffee dates & smiles', type: 'Wish', page: 3 },
      { title: 'Rahul Wish: Bro trips & triumphs with Chiloo', type: 'Wish', page: 3 },
      { title: 'Sunset Golden Hour Photo', type: 'Photo', page: 3 },
      { title: 'Blow Candles & Play Music', type: 'Interactive', page: 4 }
    ];

    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase().trim();
      searchResults.innerHTML = '';

      if (!query) return;

      const filtered = searchableItems.filter((item) => item.title.toLowerCase().includes(query));

      if (filtered.length === 0) {
        searchResults.innerHTML = `<div style="padding:12px; color:#9ca3af;">No matching items found</div>`;
        return;
      }

      filtered.forEach((item) => {
        const div = document.createElement('div');
        div.style.cssText = 'padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.1); cursor: pointer; color: #fff;';
        div.innerHTML = `<strong>[${item.type}]</strong> ${item.title}`;
        div.addEventListener('click', () => {
          switchPage(item.page);
          searchModal.classList.add('hidden');
        });
        searchResults.appendChild(div);
      });
    });
  }
});
