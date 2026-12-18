(() => {
  const home = document.querySelector('app-home');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!home || !('IntersectionObserver' in window) || motion.matches) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      entry.target.classList.remove('is-waiting');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

  const headings = [...home.querySelectorAll('h2')].slice(1);
  for (const heading of headings) {
    if (heading.children.length || heading.closest('.review-track, .dims-partners-section')) continue;
    const label = heading.textContent.trim();
    if (!label) continue;
    heading.setAttribute('aria-label', label);
    heading.classList.add('motion-heading');
    heading.replaceChildren();
    label.split(/\s+/).forEach((word, index) => {
      if (index) heading.append(' ');
      const span = document.createElement('span');
      span.className = 'motion-word';
      span.style.setProperty('--word-index', Math.min(index, 9));
      span.setAttribute('aria-hidden', 'true');
      span.textContent = word;
      heading.append(span);
    });
    observer.observe(heading);
  }

  const cards = home.querySelectorAll('.home-content-section article, .dims-partner-grid figure');
  for (const card of cards) {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight) continue;
    card.classList.add('motion-card', 'is-waiting');
    observer.observe(card);
  }
})();
