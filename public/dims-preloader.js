(() => {
  const loader = document.querySelector('.dims-preloader');
  if (!loader) return;
  const start = performance.now();
  let dismissed = false;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    const delay = Math.max(0, 350 - (performance.now() - start));
    setTimeout(() => {
      loader.classList.add('is-leaving');
      setTimeout(() => loader.remove(), 400);
    }, delay);
  };
  if (document.readyState === 'complete') dismiss();
  else window.addEventListener('load', dismiss, { once: true });
  setTimeout(dismiss, 1400);
})();
