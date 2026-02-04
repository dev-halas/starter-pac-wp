// ===== Helpers =====
const on = (el, evt, handler, opts) => el?.addEventListener(evt, handler, opts);
const toggleBoolAttr = (el, attr, enabled) => {
  if (!el) return;
  enabled ? el.setAttribute(attr, '') : el.removeAttribute(attr);
};

const initHeader = () => {
  const header = document.querySelector('.header');
  const hamburger = document.querySelector('.hamburger');
  const headerNav = document.querySelector('.navbar');

  if (!header || !hamburger) {
    return;
  }

  const pageHeight = window.innerHeight * 0;

  const setScrolledAttr = () => {
    const top = window.scrollY;
    toggleBoolAttr(header, 'scrolled', top >= pageHeight);
  };

  const closeHeader = () => {
    header.removeAttribute('open');
  };

  on(hamburger, 'click', () => {
    header.toggleAttribute('open');
  });

  on(headerNav, 'click', (e) => {
    const li = e.target.closest('li.menu-item');
    
    if (!li) {
      return;
    }

    closeHeader();
  });

  const handleScroll = () => {
    setScrolledAttr();
  };

  on(window, 'scroll', handleScroll, { passive: true });

  setScrolledAttr();

  on(document, 'keydown', (e) => {
    if (e.key === 'Escape') {
      closeHeader();
    }
  });
};

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
});
