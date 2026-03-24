'use strict';

// ============================================================
// 1. TYPING ANIMATION
// ============================================================
// Target: <h1 id="typing-text"></h1>
// Text: "インフラを守る、次のエンジニアへ"
// Start: 0.3s after page load
// Speed: 80ms per character
// After complete:
//   - Add class "typing-done" to h1 (removes cursor)
//   - Add class "revealed" to elements with class "initial-hidden"
//   - Use 200ms stagger between .hero-sub and .hero-cta-wrap
//
function initTypingAnimation() {
  const el = document.getElementById('typing-text');
  if (!el) return;
  const text = 'インフラを守る、次のエンジニアへ';
  let i = 0;
  setTimeout(() => {
    const timer = setInterval(() => {
      if (i < text.length) {
        el.textContent += text[i++];
      } else {
        clearInterval(timer);
        el.classList.add('typing-done');
        // Reveal hero sub and CTA with stagger
        const hiddenEls = document.querySelectorAll('.initial-hidden');
        hiddenEls.forEach((hiddenEl, index) => {
          setTimeout(() => hiddenEl.classList.add('revealed'), index * 200);
        });
      }
    }, 80);
  }, 300);
}

// ============================================================
// 2. INTERSECTION OBSERVER — scroll animations
// ============================================================
// Observes all .animate-on-scroll elements
// Adds .is-visible when they enter viewport (threshold: 0.15)
// Only adds once (unobserves after adding)
//
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });

  // Also observe about-timeline for line animation
  const timeline = document.querySelector('.about-timeline');
  if (timeline) {
    const tlObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          tlObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    tlObserver.observe(timeline);
  }
}

// ============================================================
// 3. COUNT-UP ANIMATION
// ============================================================
// Target: elements with [data-target] attribute (inside #numbers section)
// Start: when #numbers section enters viewport
// Duration: 1500ms
// Easing: easeOutCubic
// Stagger: 50ms between each counter
// Only runs once
//
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function animateCounter(el, target, duration, delay) {
  setTimeout(() => {
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      el.textContent = Math.round(eased * target);
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(update);
  }, delay);
}

function initCountUp() {
  const numbers = document.getElementById('numbers');
  if (!numbers) return;

  let triggered = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !triggered) {
        triggered = true;
        const counters = numbers.querySelectorAll('.number-value[data-target]');
        counters.forEach((counter, index) => {
          const target = parseInt(counter.dataset.target, 10);
          animateCounter(counter, target, 1500, index * 50);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(numbers);
}

// ============================================================
// 4. HAMBURGER MENU — close on nav link click
// ============================================================
function initHamburgerMenu() {
  const toggle = document.getElementById('hamburger-toggle');
  if (!toggle) return;

  // Close when clicking nav links
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.checked = false;
    });
  });

  // Close on overlay click (clicking outside nav area)
  document.addEventListener('click', (e) => {
    if (toggle.checked && !e.target.closest('#main-nav')) {
      toggle.checked = false;
    }
  });
}

// ============================================================
// 5. SMOOTH SCROLL for anchor links
// ============================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const navHeight = document.getElementById('main-nav')?.offsetHeight || 64;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

// ============================================================
// 6. ACTIVE NAV HIGHLIGHTING
// ============================================================
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(section => observer.observe(section));
}

// ============================================================
// 7. INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initTypingAnimation();
  initScrollAnimations();
  initCountUp();
  initHamburgerMenu();
  initSmoothScroll();
  initActiveNav();
});

// CSS needed for active nav links (add to style.css):
// .nav-links a.active { color: var(--white); font-weight: 700; }
