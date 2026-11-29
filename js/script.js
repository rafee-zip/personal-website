const bottomTabs = document.querySelector('.bottom-tabs');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (bottomTabs && !prefersReducedMotion) {
  let previousScrollY = window.scrollY;
  let framePending = false;

  const updateTabsVisibility = () => {
    const currentScrollY = window.scrollY;
    const scrollDelta = currentScrollY - previousScrollY;

    if (currentScrollY < 48 || scrollDelta < -4) {
      bottomTabs.classList.remove('tabs-hidden');
    } else if (currentScrollY > 96 && scrollDelta > 4) {
      bottomTabs.classList.add('tabs-hidden');
    }

    previousScrollY = currentScrollY;
    framePending = false;
  };

  window.addEventListener('scroll', () => {
    if (!framePending) {
      window.requestAnimationFrame(updateTabsVisibility);
      framePending = true;
    }
  }, { passive: true });
}
