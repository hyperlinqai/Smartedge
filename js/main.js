// SmartEdge Platform - Main Interactive Script
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');

  if (menuBtn && drawer) {
    const toggleDrawer = (forceClose = false) => {
      const isHidden = drawer.classList.contains('hidden');
      if (forceClose || !isHidden) {
        drawer.classList.add('hidden');
        drawer.classList.remove('flex');
        menuBtn.setAttribute('aria-expanded', 'false');
      } else {
        drawer.classList.remove('hidden');
        drawer.classList.add('flex');
        menuBtn.setAttribute('aria-expanded', 'true');
      }
    };

    menuBtn.addEventListener('click', () => toggleDrawer(false));

    // Close drawer automatically when any link inside it is clicked
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleDrawer(true));
    });
  }
});
