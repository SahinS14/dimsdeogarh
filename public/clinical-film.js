(() => {
  const section = document.querySelector('.clinical-film');
  if (!section) return;
  const stage = section.querySelector('.film-stage');
  const video = stage.querySelector('video');
  const button = stage.querySelector('.film-toggle');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const scrollArea = section.querySelector('.film-scroll');
  let userPaused = reduced.matches;
  let visible = false;
  let frame = 0;
  const updateButton = () => {
    button.textContent = video.paused ? '▶ Play video' : 'Ⅱ Pause video';
    button.setAttribute('aria-label', video.paused ? 'Play clinical video' : 'Pause clinical video');
  };
  const updateMotion = () => {
    frame = 0;
    if (!visible || reduced.matches) return;
    const rect = stage.getBoundingClientRect();
    const entrance = Math.max(0, Math.min(1, (window.innerHeight * .96 - rect.top) / (window.innerHeight * .72)));
    const band = value => (Math.max(0, Math.min(1, value)) * 100).toFixed(2) + '%';
    stage.style.setProperty('--reveal-top', band(entrance * 1.7));
    stage.style.setProperty('--reveal-mid', band((entrance - .2) * 2));
    stage.style.setProperty('--reveal-low', band((entrance - .5) * 2.6));
    stage.style.setProperty('--reveal-bottom', band((entrance - .4) * 3.3));
    const progress = Math.max(-1, Math.min(1, (window.innerHeight / 2 - (rect.top + rect.height / 2)) / window.innerHeight * 2));
    stage.style.setProperty('--film-shift', (progress * rect.height * .055).toFixed(2) + 'px');
  };
  const schedule = () => {
    if (visible && !frame) frame = requestAnimationFrame(updateMotion);
  };
  const syncPlayback = () => {
    if (visible && !userPaused) video.play().catch(updateButton);
    else video.pause();
    updateButton();
  };
  video.muted = true;
  if (!reduced.matches) stage.classList.add('has-step-reveal');
  video.addEventListener('play', updateButton);
  video.addEventListener('pause', updateButton);
  button.addEventListener('click', () => {
    userPaused = !video.paused;
    syncPlayback();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      syncPlayback();
      schedule();
    }, { threshold: .01 }).observe(scrollArea);
  } else {
    visible = true;
    syncPlayback();
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      userPaused = true;
      stage.classList.remove('has-step-reveal');
      stage.style.removeProperty('--film-shift');
      syncPlayback();
    } else {
      stage.classList.add('has-step-reveal');
      schedule();
    }
  });
})();
