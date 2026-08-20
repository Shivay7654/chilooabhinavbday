/* ==========================================================================
   PARTICLES & CONFETTI ENGINE - CHILOO BIRTHDAY WEBSITE
   ========================================================================== */

(function () {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initStars();
  });

  // Starfield Particles
  let stars = [];
  const STAR_COUNT = Math.floor(Math.min(width, 1400) / 10);

  function initStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.8 + 0.5,
        alpha: Math.random(),
        speed: Math.random() * 0.015 + 0.005,
        color: ['#ffffff', '#fef08a', '#e9d5ff', '#fbcfe8'][Math.floor(Math.random() * 4)]
      });
    }
  }

  initStars();

  // Floating Ambient Glow Orbs
  const glowOrbs = [
    { x: width * 0.2, y: height * 0.3, radius: 250, color: 'rgba(168, 85, 247, 0.15)', dx: 0.3, dy: 0.2 },
    { x: width * 0.8, y: height * 0.7, radius: 300, color: 'rgba(236, 72, 153, 0.12)', dx: -0.2, dy: -0.3 },
    { x: width * 0.5, y: height * 0.8, radius: 220, color: 'rgba(251, 191, 36, 0.1)', dx: 0.2, dy: -0.2 }
  ];

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw Orbs
    glowOrbs.forEach(orb => {
      orb.x += orb.dx;
      orb.y += orb.dy;

      if (orb.x < 0 || orb.x > width) orb.dx *= -1;
      if (orb.y < 0 || orb.y > height) orb.dy *= -1;

      const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
      gradient.addColorStop(0, orb.color);
      gradient.addColorStop(1, 'rgba(8, 1, 20, 0)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw Stars
    stars.forEach(star => {
      star.alpha += star.speed;
      if (star.alpha > 1 || star.alpha < 0) {
        star.speed = -star.speed;
      }

      ctx.fillStyle = star.color;
      ctx.globalAlpha = Math.max(0, Math.min(1, star.alpha));
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1.0;
    requestAnimationFrame(animate);
  }

  animate();

  // Export Confetti Cannon Helper
  window.triggerConfettiBlast = function () {
    if (typeof confetti === 'function') {
      const count = 200;
      const defaults = {
        origin: { y: 0.7 }
      };

      function fire(particleRatio, opts) {
        confetti(Object.assign({}, defaults, opts, {
          particleCount: Math.floor(count * particleRatio)
        }));
      }

      fire(0.25, {
        spread: 26,
        startVelocity: 55,
        colors: ['#a855f7', '#ec4899', '#fbbf24']
      });
      fire(0.2, {
        spread: 60,
        colors: ['#ffffff', '#fef08a']
      });
      fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8
      });
      fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        colors: ['#fbbf24', '#f59e0b']
      });
      fire(0.1, {
        spread: 120,
        startVelocity: 45,
      });
    }
  };
})();
