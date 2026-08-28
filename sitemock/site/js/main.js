// 河内屋酒販 採用サイト モック — 共通スクリプト
document.addEventListener('DOMContentLoaded', () => {

  // ---- mobile nav ----
  const menuBtn = document.querySelector('[data-menu-btn]');
  const mobileNav = document.querySelector('[data-mobile-nav]');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
  }

  // ---- faq accordion ----
  document.querySelectorAll('[data-faq-item]').forEach(item => {
    const q = item.querySelector('[data-faq-q]');
    if (!q) return;
    q.addEventListener('click', () => {
      item.classList.toggle('open');
    });
  });

  // ---- faq tabs ----
  const faqTabs = document.querySelectorAll('[data-faq-tab]');
  if (faqTabs.length) {
    faqTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-faq-tab');
        faqTabs.forEach(t => t.classList.toggle('on', t === tab));
        document.querySelectorAll('[data-faq-group]').forEach(g => {
          g.classList.toggle('on', g.getAttribute('data-faq-group') === target);
        });
      });
    });
  }

  // ---- area tabs (parttime store search) ----
  const areaTabs = document.querySelectorAll('[data-area-tab]');
  if (areaTabs.length) {
    areaTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-area-tab');
        areaTabs.forEach(t => t.classList.toggle('on', t === tab));
        document.querySelectorAll('[data-area-group]').forEach(g => {
          g.style.display = (g.getAttribute('data-area-group') === target) ? 'flex' : 'none';
        });
      });
    });
  }

  // ---- search-mode chips (エリアから / 路線・駅から) ----
  const modeChips = document.querySelectorAll('[data-search-mode]');
  if (modeChips.length) {
    modeChips.forEach(chip => {
      chip.addEventListener('click', () => {
        modeChips.forEach(c => c.classList.toggle('on', c === chip));
      });
    });
  }

  // ---- apply-to-store links: carry store name into the entry form ----
  document.querySelectorAll('[data-store-apply]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const store = btn.getAttribute('data-store-apply');
      const url = new URL(btn.getAttribute('href'), window.location.href);
      url.searchParams.set('store', store);
      e.preventDefault();
      window.location.href = url.toString();
    });
  });

  // ---- prefill store field on part-time entry form ----
  const storeField = document.querySelector('[data-store-field]');
  if (storeField) {
    const params = new URLSearchParams(window.location.search);
    const store = params.get('store');
    if (store) {
      storeField.value = store;
      storeField.readOnly = true;
      storeField.style.background = '#eee9e2';
    }
  }

  // ---- multi-step form (full-time entry) ----
  const steps = document.querySelectorAll('[data-form-step]');
  if (steps.length) {
    let current = 0;
    const dots = document.querySelectorAll('[data-step-dot]');
    const show = (i) => {
      steps.forEach((s, idx) => s.classList.toggle('on', idx === i));
      dots.forEach((d, idx) => d.classList.toggle('done', idx <= i));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (i === steps.length - 1) fillConfirm();
    };
    document.querySelectorAll('[data-step-next]').forEach(btn => {
      btn.addEventListener('click', () => { if (current < steps.length - 1) { current++; show(current); } });
    });
    document.querySelectorAll('[data-step-prev]').forEach(btn => {
      btn.addEventListener('click', () => { if (current > 0) { current--; show(current); } });
    });
    const submitBtn = document.querySelector('[data-form-submit]');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        steps.forEach(s => s.classList.remove('on'));
        document.querySelectorAll('[data-step-dot]').forEach(d => d.classList.add('done'));
        document.querySelector('[data-done-panel]').classList.add('on');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    function fillConfirm() {
      document.querySelectorAll('[data-confirm]').forEach(el => {
        const src = document.querySelector(`[name="${el.getAttribute('data-confirm')}"]`);
        el.textContent = src && src.value ? src.value : '（未入力）';
      });
    }
    show(0);
  }

  // ---- simple one-screen part-time apply form ----
  const simpleForm = document.querySelector('[data-simple-apply]');
  if (simpleForm) {
    simpleForm.addEventListener('submit', (e) => {
      e.preventDefault();
      simpleForm.style.display = 'none';
      document.querySelector('[data-done-panel]').classList.add('on');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
