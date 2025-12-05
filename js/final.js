
document.addEventListener('DOMContentLoaded', () => {
  // Check if IntersectionObserver is supported
  if (!('IntersectionObserver' in window)) {
    // Fallback: just show everything immediately
    document.querySelectorAll('.lite-animate').forEach(el => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        // Unobserve after triggering to save resources
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null, // viewport
    threshold: 0.1, // Trigger when 10% visible
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before bottom
  });

  document.querySelectorAll('.lite-animate').forEach(el => {
    observer.observe(el);
  });
});

// Custom Webflow Tabs Implementation
document.addEventListener('DOMContentLoaded', () => {
  const tabLinks = document.querySelectorAll('.w-tab-link');

  tabLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();

      // 1. Identify the tab container (closest .w-tabs)
      const tabContainer = link.closest('.w-tabs');
      if (!tabContainer) return;

      // 2. Identify the target tab ID
      const targetTab = link.getAttribute('data-w-tab');
      if (!targetTab) return;

      // 3. Remove active class from all links in this container
      const allLinks = tabContainer.querySelectorAll('.w-tab-link');
      allLinks.forEach(l => l.classList.remove('w--current'));

      // 4. Add active class to the clicked link
      link.classList.add('w--current');

      // 5. Remove active class from all panes in this container
      const allPanes = tabContainer.querySelectorAll('.w-tab-pane');
      allPanes.forEach(pane => {
        pane.classList.remove('w--tab-active');
      });

      // 6. Add active class to the target pane
      const targetPane = tabContainer.querySelector(`.w-tab-pane[data-w-tab="${targetTab}"]`);
      if (targetPane) {
        targetPane.classList.add('w--tab-active');
      }
    });
  });
});
