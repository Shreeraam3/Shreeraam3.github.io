// ============================================================
// Shreeraam Janarthan — Portfolio shared behavior
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  // Nav scroll state
  const nav = document.querySelector('.site-nav');
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('mobile-open');
      toggle.textContent = links.classList.contains('mobile-open') ? '✕' : '☰';
    });
  }

  // Role ticker (hero, home page only)
  const ticker = document.querySelector('[data-role-ticker]');
  if (ticker) {
    const roles = [
      'building Salesforce CRM solutions on Apex + LWC',
      'training AI models for real-world diagnostics',
      'shipping full-stack web applications',
      'automating workflows that used to take hours'
    ];
    let i = 0, char = 0, deleting = false;
    const cursor = document.createElement('span');
    cursor.className = 'role-cursor';
    const textSpan = document.createElement('span');
    ticker.textContent = '';
    ticker.appendChild(textSpan);
    ticker.appendChild(cursor);

    const tick = () => {
      const full = roles[i];
      if (!deleting) {
        char++;
        textSpan.textContent = full.slice(0, char);
        if (char === full.length) {
          deleting = true;
          setTimeout(tick, 1600);
          return;
        }
      } else {
        char--;
        textSpan.textContent = full.slice(0, char);
        if (char === 0) {
          deleting = false;
          i = (i + 1) % roles.length;
        }
      }
      setTimeout(tick, deleting ? 28 : 42);
    };
    tick();
  }

  // Mouse-reactive orb (hero, home page only)
  const orb = document.querySelector('.orb');
  const heroSection = document.querySelector('.hero');
  if (orb && heroSection && window.matchMedia('(pointer: fine)').matches) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.06;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.06;
      orb.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }
});
