(() => {
  const section = document.querySelector('.dims-partners-section');
  if (!section) return;
  const title = section.querySelector('h2');
  const pause = section.querySelector('.recruiter-pause');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!reduced.matches && 'IntersectionObserver' in window) {
    const windowEl = section.querySelector('.recruiter-window');
    windowEl.classList.add('recruiter-enter');
    new IntersectionObserver((entries, observer) => {
      if (!entries[0].isIntersecting) return;
      windowEl.classList.add('recruiter-entered');
      observer.disconnect();
    }, { threshold: .12 }).observe(windowEl);
    const label = title.textContent.trim();
    title.setAttribute('aria-label', label);
    title.replaceChildren();
    let index = 0;
    label.split(/\s+/).forEach((word, wordIndex) => {
      if (wordIndex) title.append(' ');
      const group = document.createElement('span');
      group.className = 'recruiter-letter-word';
      group.setAttribute('aria-hidden', 'true');
      for (const character of word) {
        const letter = document.createElement('span');
        letter.className = 'recruiter-letter';
        letter.style.setProperty('--letter-index', index++);
        letter.textContent = character;
        group.append(letter);
      }
      title.append(group);
    });
    new IntersectionObserver((entries, observer) => {
      if (entries[0].isIntersecting) {
        title.classList.add('recruiter-title-visible');
        observer.disconnect();
      }
    }, { threshold: .15 }).observe(title);
  }
  pause.addEventListener('click', () => {
    const paused = section.classList.toggle('is-paused');
    pause.setAttribute('aria-pressed', String(paused));
    pause.textContent = paused ? 'Resume logos' : 'Pause logos';
  });
})();
