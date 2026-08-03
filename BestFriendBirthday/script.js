/* ==========================================================================
   HAPPY BIRTHDAY AQSA — SCRIPT
   Sections: 1.Loader 2.Cursor 3.Nav 4.Progress+ScrollReveal 5.Stars/Particles
   6.Ambient Floaters 7.Typing Animation 8.Parallax 9.Tilt 10.Ripple
   11.Timeline Fill 12.Hidden Hearts 13.Gift Box 14.Cake+Balloons+Confetti
   15.Fireworks 16.Envelope 17.Music Player 18.Init
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- 1. LOADER ---------------- */
  const loader = document.getElementById('loader');
  const loaderFill = document.getElementById('loaderFill');
  const loaderPercent = document.getElementById('loaderPercent');

  function runLoader(){
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 18 + 6;
      if(progress >= 100){
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          loader.classList.add('hide');
          document.body.style.overflow = '';
          startHeroReveal();
        }, 350);
      }
      loaderFill.style.width = progress + '%';
      loaderPercent.textContent = Math.floor(progress) + '%';
    }, 180);
  }
  document.body.style.overflow = 'hidden';
  runLoader();

  /* ---------------- 2. CUSTOM CURSOR ---------------- */
  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = window.innerWidth/2, mouseY = window.innerHeight/2;
  let ringX = mouseX, ringY = mouseY;
  const isTouch = window.matchMedia('(hover: none)').matches;

  if(!isTouch){
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });

    function animateRing(){
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    const hoverTargets = 'a, button, .gallery-card, .hidden-heart, .gift-box, .envelope, .polaroid';
    document.addEventListener('mouseover', (e) => {
      if(e.target.closest(hoverTargets)) cursorRing.classList.add('hovering');
    });
    document.addEventListener('mouseout', (e) => {
      if(e.target.closest(hoverTargets)) cursorRing.classList.remove('hovering');
    });
  }

  /* ---------------- 3. NAVIGATION ---------------- */
  const nav = document.getElementById('mainNav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  let lastScrollY = window.scrollY;

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }));

  /* ---------------- 4. PROGRESS BAR + NAV HIDE + SCROLL REVEAL ---------------- */
  const progressBar = document.getElementById('progressBar');
  const timelineFill = document.getElementById('timelineFill');
  const timelineList = document.getElementById('timelineList');

  function onScroll(){
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';

    // Hide nav on scroll down, show on scroll up
    if(scrollTop > lastScrollY && scrollTop > 140){
      nav.classList.add('nav-hidden');
    } else {
      nav.classList.remove('nav-hidden');
    }
    lastScrollY = scrollTop;

    // Timeline progress fill
    if(timelineList){
      const rect = timelineList.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const visible = Math.min(Math.max(viewportH - rect.top, 0), rect.height);
      const ratio = rect.height > 0 ? visible / rect.height : 0;
      timelineFill.style.height = Math.min(ratio * 100, 100) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Intersection Observer for reveal animations
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------- 5. STARS ---------------- */
  const starsLayer = document.getElementById('starsLayer');
  function buildStars(count){
    const frag = document.createDocumentFragment();
    for(let i=0; i<count; i++){
      const s = document.createElement('span');
      s.className = 'star';
      s.style.left = Math.random()*100 + '%';
      s.style.top = Math.random()*100 + '%';
      s.style.animationDelay = (Math.random()*3) + 's';
      const size = Math.random()*2 + 1;
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      frag.appendChild(s);
    }
    starsLayer.appendChild(frag);
  }
  buildStars(90);

  const nightSky = document.getElementById('nightSky');
  function buildNightStars(count){
    const frag = document.createDocumentFragment();
    for(let i=0; i<count; i++){
      const s = document.createElement('span');
      s.className = 'star';
      s.style.left = Math.random()*100 + '%';
      s.style.top = Math.random()*100 + '%';
      s.style.animationDelay = (Math.random()*3) + 's';
      frag.appendChild(s);
    }
    nightSky.appendChild(frag);
  }
  buildNightStars(70);

  /* ---------------- 6. PARTICLE CANVAS (ambient sparkles) ---------------- */
  const particleCanvas = document.getElementById('particleCanvas');
  const pctx = particleCanvas.getContext('2d');
  let particles = [];

  function resizeCanvases(){
    [particleCanvas].forEach(c => {
      c.width = window.innerWidth;
      c.height = document.documentElement.scrollHeight;
    });
  }
  resizeCanvases();

  function createParticles(count){
    particles = [];
    for(let i=0; i<count; i++){
      particles.push({
        x: Math.random() * particleCanvas.width,
        y: Math.random() * particleCanvas.height,
        r: Math.random() * 1.8 + 0.4,
        speedY: Math.random() * 0.3 + 0.05,
        drift: Math.random() * 0.4 - 0.2,
        alpha: Math.random() * 0.5 + 0.2
      });
    }
  }
  createParticles(120);

  function drawParticles(){
    pctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
    particles.forEach(p => {
      pctx.beginPath();
      pctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      pctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
      pctx.fill();
      p.y -= p.speedY;
      p.x += p.drift;
      if(p.y < -10){ p.y = particleCanvas.height + 10; p.x = Math.random()*particleCanvas.width; }
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();

  window.addEventListener('resize', debounce(() => {
    resizeCanvases();
  }, 250));

  /* ---------------- 7. AMBIENT FLOATERS (hearts, butterflies, petals) ---------------- */
  const ambientLayer = document.getElementById('ambientLayer');
  const emojiSets = ['💗','🦋','🌸','✨'];
  function spawnFloater(){
    const el = document.createElement('span');
    el.className = 'ambient-item';
    el.textContent = emojiSets[Math.floor(Math.random()*emojiSets.length)];
    const size = Math.random()*16 + 14;
    el.style.fontSize = size + 'px';
    el.style.left = Math.random()*100 + 'vw';
    const duration = Math.random()*10 + 12;
    el.style.animationDuration = duration + 's';
    ambientLayer.appendChild(el);
    setTimeout(() => el.remove(), duration*1000);
  }
  setInterval(spawnFloater, 1400);
  for(let i=0;i<6;i++) setTimeout(spawnFloater, i*400);

  /* ---------------- 8. TYPING ANIMATION (hero title) ---------------- */
  function startHeroReveal(){
    document.querySelectorAll('.hero .reveal-up').forEach(el => {
      revealObserver.observe(el);
      el.classList.add('in-view');
    });
    typeTitle();
  }

  function typeTitle(){
    const el = document.getElementById('typedTitle');
    const text = 'Happy Birthday AQSA ❤️';
    let i = 0;
    el.textContent = '';
    function type(){
      if(i <= text.length){
        el.textContent = text.slice(0, i);
        i++;
        setTimeout(type, 65);
      }
    }
    type();
  }

  /* ---------------- 9. MOUSE PARALLAX (hero) ---------------- */
  const heroContent = document.getElementById('heroContent');
  const auroraBlobs = document.querySelectorAll('.aurora-blob');
  const hero = document.getElementById('hero');
  if(hero && !isTouch){
    hero.addEventListener('mousemove', (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5);
      const y = (e.clientY / innerHeight - 0.5);
      heroContent.style.transform = `translate3d(${x*14}px, ${y*10}px, 0)`;
      auroraBlobs.forEach((blob, idx) => {
        const factor = (idx + 1) * 8;
        blob.style.transform = `translate3d(${x*factor}px, ${y*factor}px, 0)`;
      });
    });
    hero.addEventListener('mouseleave', () => {
      heroContent.style.transform = 'translate3d(0,0,0)';
    });
  }

  /* ---------------- 10. TILT EFFECT (gallery cards) ---------------- */
  const tiltCards = document.querySelectorAll('.tilt');
  if(!isTouch){
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y / rect.height) - 0.5) * -14;
        const rotateY = ((x / rect.width) - 0.5) * 14;
        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04,1.04,1.04)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)';
      });
    });
  }

  /* ---------------- 11. RIPPLE BUTTON EFFECT ---------------- */
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function(e){
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      circle.className = 'ripple-circle';
      circle.style.width = circle.style.height = size + 'px';
      circle.style.left = (e.clientX - rect.left - size/2) + 'px';
      circle.style.top = (e.clientY - rect.top - size/2) + 'px';
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 700);
    });
  });

  /* ---------------- 12. HIDDEN HEARTS ---------------- */
  const heartModal = document.getElementById('heartModal');
  const heartModalText = document.getElementById('heartModalText');
  const heartModalClose = document.getElementById('heartModalClose');
  const heartModalBackdrop = document.getElementById('heartModalBackdrop');
  let lastFocused = null;

  document.querySelectorAll('.hidden-heart').forEach(heart => {
    heart.addEventListener('click', () => {
      lastFocused = heart;
      heartModalText.textContent = heart.dataset.msg;
      heartModal.hidden = false;
      heartModalClose.focus();
      spawnMiniConfetti(heart);
    });
  });

  function closeHeartModal(){
    heartModal.hidden = true;
    if(lastFocused) lastFocused.focus();
  }
  heartModalClose.addEventListener('click', closeHeartModal);
  heartModalBackdrop.addEventListener('click', closeHeartModal);
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && !heartModal.hidden) closeHeartModal();
  });

  /* ---------------- 13. GIFT BOX ---------------- */
  const giftBox = document.getElementById('giftBox');
  const giftMessage = document.getElementById('giftMessage');

  function openGift(){
    if(giftBox.classList.contains('open')) return;
    giftBox.classList.add('open');
    giftMessage.hidden = false;
    fireConfettiBurst(window.innerWidth/2, window.innerHeight*0.55, 140);
  }
  giftBox.addEventListener('click', openGift);
  giftBox.addEventListener('keydown', (e) => {
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openGift(); }
  });

  /* ---------------- 14. CAKE + CANDLES + BALLOONS ---------------- */
  const cakeEl = document.getElementById('cakeEl');
  const wishBtn = document.getElementById('wishBtn');
  const wishText = document.getElementById('wishText');
  const balloonsWrap = document.getElementById('balloons');
  const balloonColors = ['#ff9ec7', '#c9b6ff', '#8ecbff', '#f3c6b0'];

  function spawnBalloons(count){
    for(let i=0; i<count; i++){
      const b = document.createElement('div');
      b.className = 'balloon';
      b.style.left = Math.random()*90 + '%';
      b.style.background = balloonColors[i % balloonColors.length];
      b.style.setProperty('--drift', (Math.random()*60 - 30) + 'px');
      b.style.animationDuration = (Math.random()*3 + 4) + 's';
      balloonsWrap.appendChild(b);
      setTimeout(() => b.remove(), 7500);
    }
  }

  let blown = false;
  function blowCandles(){
    if(blown) return;
    blown = true;
    cakeEl.classList.add('blown');
    wishText.hidden = false;
    spawnBalloons(10);
    fireConfettiBurst(window.innerWidth/2, window.innerHeight*0.6, 180);
    launchFireworks(4);
  }
  wishBtn.addEventListener('click', blowCandles);

  /* ---------------- CONFETTI ENGINE ---------------- */
  const confettiCanvas = document.getElementById('confettiCanvas');
  const cctx = confettiCanvas.getContext('2d');
  let confettiParticles = [];
  const confettiColors = ['#ff9ec7', '#c9b6ff', '#a06bff', '#8ecbff', '#f3c6b0', '#ffffff'];

  function sizeConfettiCanvas(){
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  sizeConfettiCanvas();
  window.addEventListener('resize', debounce(sizeConfettiCanvas, 250));

  function fireConfettiBurst(x, y, count){
    for(let i=0; i<count; i++){
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      confettiParticles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: Math.random() * 7 + 4,
        color: confettiColors[Math.floor(Math.random()*confettiColors.length)],
        rotation: Math.random() * 360,
        rotSpeed: Math.random() * 10 - 5,
        gravity: 0.18,
        life: 0,
        maxLife: Math.random() * 60 + 90
      });
    }
  }

  function drawConfetti(){
    cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiParticles.forEach(p => {
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.life++;
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      cctx.save();
      cctx.translate(p.x, p.y);
      cctx.rotate(p.rotation * Math.PI / 180);
      cctx.globalAlpha = alpha;
      cctx.fillStyle = p.color;
      cctx.fillRect(-p.size/2, -p.size/4, p.size, p.size/2);
      cctx.restore();
    });
    confettiParticles = confettiParticles.filter(p => p.life < p.maxLife && p.y < confettiCanvas.height + 40);
    requestAnimationFrame(drawConfetti);
  }
  drawConfetti();

  function spawnMiniConfetti(el){
    const rect = el.getBoundingClientRect();
    fireConfettiBurst(rect.left + rect.width/2, rect.top + rect.height/2, 26);
  }

  /* ---------------- 15. FIREWORKS ENGINE ---------------- */
  const fireworksCanvas = document.getElementById('fireworksCanvas');
  const fctx = fireworksCanvas.getContext('2d');
  let fireworkParticles = [];

  function sizeFireworksCanvas(){
    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;
  }
  sizeFireworksCanvas();
  window.addEventListener('resize', debounce(sizeFireworksCanvas, 250));

  function launchFireworks(count){
    for(let i=0; i<count; i++){
      setTimeout(() => {
        const x = Math.random() * fireworksCanvas.width * 0.7 + fireworksCanvas.width * 0.15;
        const y = Math.random() * fireworksCanvas.height * 0.35 + 60;
        explodeFirework(x, y);
      }, i * 350);
    }
  }

  function explodeFirework(x, y){
    const color = confettiColors[Math.floor(Math.random()*confettiColors.length)];
    const particleCount = 46;
    for(let i=0; i<particleCount; i++){
      const angle = (Math.PI * 2 * i) / particleCount;
      const speed = Math.random() * 4 + 2;
      fireworkParticles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        life: 0,
        maxLife: Math.random() * 40 + 50,
        size: Math.random() * 2 + 1.5
      });
    }
  }

  function drawFireworks(){
    fctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
    fireworkParticles.forEach(p => {
      p.vy += 0.03;
      p.x += p.vx;
      p.y += p.vy;
      p.life++;
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      fctx.beginPath();
      fctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
      fctx.fillStyle = p.color;
      fctx.globalAlpha = alpha;
      fctx.fill();
      fctx.globalAlpha = 1;
    });
    fireworkParticles = fireworkParticles.filter(p => p.life < p.maxLife);
    requestAnimationFrame(drawFireworks);
  }
  drawFireworks();

  /* ---------------- 16. ENVELOPE ---------------- */
  const envelopeEl = document.getElementById('envelopeEl');
  const envelopeHint = document.getElementById('envelopeHint');

  function toggleEnvelope(){
    const open = envelopeEl.classList.toggle('open');
    envelopeHint.textContent = open ? 'tap to close' : 'tap the envelope to open';
    if(open) fireConfettiBurst(window.innerWidth/2, window.innerHeight*0.4, 60);
  }
  envelopeEl.addEventListener('click', toggleEnvelope);
  envelopeEl.addEventListener('keydown', (e) => {
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggleEnvelope(); }
  });

  /* ---------------- 17. MUSIC PLAYER ---------------- */
  const musicToggle = document.getElementById('musicToggle');
  const musicLabel = document.getElementById('musicLabel');
  const bgMusic = document.getElementById('bgMusic');

  musicToggle.addEventListener('click', () => {
    if(bgMusic.paused){
      bgMusic.play().catch(() => {
        musicLabel.textContent = 'Add your song file';
      });
      musicToggle.classList.add('playing');
      musicToggle.setAttribute('aria-pressed', 'true');
      musicLabel.textContent = 'Pause our song';
    } else {
      bgMusic.pause();
      musicToggle.classList.remove('playing');
      musicToggle.setAttribute('aria-pressed', 'false');
      musicLabel.textContent = 'Play our song';
    }
  });

  /* ---------------- GALLERY VIDEO: CLICK-TO-PLAY (added) ---------------- */
  const chkfitVideo = document.getElementById('chkfitVideo');
  const chkfitPlayBtn = document.getElementById('chkfitPlayBtn');

  if(chkfitVideo && chkfitPlayBtn){
    chkfitPlayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      chkfitVideo.muted = false;
      chkfitVideo.play();
    });

    chkfitVideo.addEventListener('play', () => {
      chkfitPlayBtn.classList.add('is-hidden');
    });
    chkfitVideo.addEventListener('pause', () => {
      chkfitPlayBtn.classList.remove('is-hidden');
    });
    chkfitVideo.addEventListener('ended', () => {
      chkfitPlayBtn.classList.remove('is-hidden');
    });
  }

  /* ---------------- UTILITIES ---------------- */
  function debounce(fn, delay){
    let timer;
    return function(...args){
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  // Recalculate canvas heights once full page (images etc.) has loaded
  window.addEventListener('load', () => {
    resizeCanvases();
    createParticles(140);
  });

});
