// Smart header, shared by every page with a site or product header.
// The header hides while scrolling down and slides back in on scroll up.
// Hiding uses "top" instead of a transform so the fixed menu drawer inside the
// header keeps the viewport (not the header box) as its containing block, and a
// body placeholder stops the page from jumping when the header leaves the flow.
(() => {
  const header = document.querySelector('.site-header, .product-header');
  if (!header) return;
  const nav = header.querySelector('.nav, .product-nav');
  let last = window.scrollY;

  const setFixed = (on) => {
    if (on) {
      if (!header.classList.contains('scrolled')) {
        document.body.style.paddingTop = header.offsetHeight + 'px';
      }
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled', 'shown');
      document.body.style.paddingTop = '';
    }
  };

  const onScroll = () => {
    const y = window.scrollY;
    if (nav && nav.classList.contains('open')) {
      last = y;
      return;
    }
    if (y <= 2) {
      setFixed(false);
    } else if (y > header.offsetHeight + 60) {
      setFixed(true);
      if (y < last - 4) header.classList.add('shown');
      else if (y > last + 4) header.classList.remove('shown');
    } else if (header.classList.contains('scrolled')) {
      // Just above the trigger zone: always show, so a fast scroll up never
      // ends with a fixed-but-hidden header and a blank band at the top.
      header.classList.add('shown');
    }
    last = y;
  };

  const onResize = () => {
    if (header.classList.contains('scrolled')) {
      document.body.style.paddingTop = header.offsetHeight + 'px';
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
})();
