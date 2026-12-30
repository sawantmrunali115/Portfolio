
const roles = ["Software Developer!", "UI/UX Designer!", "Open-Source Developer!", "Tech Enthusiast!"];
const roleEl = document.getElementById('role-typed');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

(function () {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');

  if (!toggle) return;

  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');

  if (initial === 'dark') root.setAttribute('data-theme', 'dark');

  toggle.addEventListener('click', function () {
    const isDark = root.getAttribute('data-theme') === 'dark';

    if (isDark) {
      root.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      root.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
  });
})();

(function () {
  const btn = document.getElementById('aboutBtn');
  const education = document.getElementById('education');

  if (!btn || !education) return;

  btn.addEventListener('click', function (e) {
    e.preventDefault();

    const isVisible = education.classList.toggle('is-visible');
    education.setAttribute('aria-hidden', String(!isVisible));

    const label = btn.querySelector('.about-btn-text');
    if (label) label.textContent = isVisible ? 'Show Less' : 'Know More';

    if (isVisible) {
      education.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
})();

(function () {
  const btn = document.getElementById('viewAllBtn');
  const extrasWrap = document.querySelector('.projects .proj-grid-placeholder');
  const extrasGrid = document.querySelector('.projects .proj-grid.more-projects');

  if (!btn || !extrasWrap || !extrasGrid) return;

  btn.addEventListener('click', function (e) {
    e.preventDefault();

    const isExpanded = !extrasWrap.classList.contains('is-visible');

    extrasWrap.classList.toggle('is-visible', isExpanded);
    extrasGrid.classList.toggle('show-more', isExpanded);

    const txt = isExpanded ? 'View Less' : 'View More';
    const label = btn.querySelector('.view-all-text');

    if (label) label.textContent = txt;

    btn.setAttribute('aria-expanded', String(isExpanded));
  });
})();

// Typed roles animation
if (roleEl) {
  if (reduceMotion) {
    roleEl.textContent = roles[0];
  } else {
    let ri = 0, ci = 0, deleting = false;

    function typeTick() {
      const word = roles[ri];

      if (!deleting) {
        ci++;
        roleEl.textContent = word.slice(0, ci);

        if (ci === word.length) {
          deleting = true;
          setTimeout(typeTick, 1500);
          return;
        }
      } else {
        ci--;
        roleEl.textContent = word.slice(0, ci);

        if (ci === 0) {
          deleting = false;
          ri = (ri + 1) % roles.length;
        }
      }
      setTimeout(typeTick, deleting ? 35 : 75);
    }

    typeTick();
  }
}

// Skills accordion
const accItems = document.querySelectorAll('.acc-item');

function setPanel(item, open) {
  const panel = item.querySelector('.acc-panel');

  if (!panel) return;

  item.classList.toggle('open', open);
  panel.style.maxHeight = open ? panel.scrollHeight + 'px' : '0px';
}

accItems.forEach(item => {
  const header = item.querySelector('.acc-header');

  if (!header) return;

  setPanel(item, item.classList.contains('open'));

  header.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    accItems.forEach(other => setPanel(other, false));
    setPanel(item, !isOpen);
  });
});

window.addEventListener('resize', () => {
  accItems.forEach(item => {
    if (item.classList.contains('open')) setPanel(item, true);
  });
});

// Scroll reveal animation
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');

        entry.target.querySelectorAll('.bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

(function () {
  const newsletter = document.querySelector('.foot-news .ml-embedded');

  if (!newsletter) return;

  const observedSuccessSections = new WeakSet();

  const observeSuccessMessage = (successSection) => {
    if (observedSuccessSections.has(successSection)) return;

    observedSuccessSections.add(successSection);

    const updateSuccessMessage = () => {
      if (getComputedStyle(successSection).display === 'none') return;

      const successHeading = successSection.querySelector('.ml-form-successContent h4');

      if (successHeading && successHeading.textContent !== 'Thanks for subscribing!') {
        successHeading.textContent = 'Thanks for subscribing!';
      }

      const successMessage = successSection.querySelector('.ml-form-successContent p');
      if (successMessage) successMessage.remove();

      successSection.setAttribute('role', 'status');
      successSection.setAttribute('aria-live', 'polite');
    };

    const successObserver = new MutationObserver(updateSuccessMessage);
    successObserver.observe(successSection, { attributes: true, attributeFilter: ['style', 'class'] });
    updateSuccessMessage();
  };

  const styleSubscribeButton = () => {
    const button = newsletter.querySelector('.ml-button-horizontal button.primary');

    if (!button) return false;

    button.setAttribute('aria-label', 'Subscribe');
    button.parentElement.style.setProperty('display', 'block', 'important');
    button.parentElement.style.setProperty('width', '44px', 'important');
    button.parentElement.style.setProperty('flex', '0 0 44px', 'important');
    button.style.setProperty('background-color', 'var(--indigo)', 'important');
    button.style.setProperty('border', '0', 'important');
    button.style.setProperty('padding', '0', 'important');
    button.style.setProperty('color', 'transparent', 'important');
    button.style.setProperty('font-size', '0', 'important');
  };

  const enhanceNewsletter = () => {
    styleSubscribeButton();

    const emailInput = newsletter.querySelector('input[name="fields[email]"]');

    if (emailInput) {
      emailInput.placeholder = 'Enter email address';
    }

    const successSection = newsletter.querySelector('.ml-form-successBody.row-success');

    if (successSection) {
      observeSuccessMessage(successSection);
    }
  };

  const observer = new MutationObserver(() => {
    enhanceNewsletter();
  });

  observer.observe(newsletter, { childList: true, subtree: true });
  enhanceNewsletter();
})();
