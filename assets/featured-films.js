(() => {
  const gallery = document.querySelector('.cg-films');
  if (!gallery) return;

  const toggle = gallery.querySelector('.cg-toggle');
  const previews = [...gallery.querySelectorAll('.cg-preview')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const inView = new Set();
  let paused = motion.matches || !!navigator.connection?.saveData;
  const player = document.createElement('dialog');
  player.className = 'cg-player';
  player.innerHTML = '<button type="button" aria-label="Close video" autofocus>×</button><video controls playsinline preload="none"></video>';
  document.body.append(player);
  const film = player.querySelector('video');
  const playVideo = video => video.play()?.catch(() => {});
  function refresh() {
    toggle.textContent = paused ? 'Play' : 'Pause';
    toggle.setAttribute('aria-label', paused ? 'Play reel previews' : 'Pause reel previews');
    toggle.toggleAttribute('data-stopped', paused);
    previews.forEach(video => {
      if (paused || document.hidden || player.open || !inView.has(video)) {
        video.pause();
        return;
      }
      if (!video.hasAttribute('src')) video.src = video.dataset.src;
      video.muted = true;
      playVideo(video);
    });
  }
  toggle.addEventListener('click', () => {
    paused = !paused;
    refresh();
  });
  toggle.hidden = false;
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const item of entries) {
        if (item.isIntersecting) inView.add(item.target);
        else inView.delete(item.target);
      }
      refresh();
    });
    previews.forEach(video => observer.observe(video));
  } else {
    previews.forEach(video => inView.add(video));
  }
  refresh();
  document.addEventListener('visibilitychange', refresh);
  motion.addEventListener?.('change', () => { paused = motion.matches; refresh(); });

  // The links still play the original films if dialog support or JS is missing.
  if (typeof player.showModal !== 'function') return;
  const resume = new Set();
  gallery.querySelectorAll('a.cg-film').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
      event.preventDefault();
      document.querySelectorAll('video:not(.cg-preview)').forEach(video => {
        if (video.paused) return;
        if (video.muted && video.loop) resume.add(video);
        video.pause();
      });
      player.toggleAttribute('data-portrait', !!link.querySelector('.cg-preview'));
      player.setAttribute('aria-label', link.getAttribute('aria-label'));
      film.poster = link.querySelector('video')?.poster || link.querySelector('img').src;
      film.src = link.href;
      player.showModal();
      refresh();
      playVideo(film);
    });
  });
  player.addEventListener('click', event => {
    if (event.target === player || event.target.closest('button')) player.close();
  });
  player.addEventListener('close', () => {
    film.pause();
    film.removeAttribute('src');
    film.load();
    resume.forEach(video => {
      const rect = video.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < innerHeight) playVideo(video);
    });
    resume.clear();
    refresh();
  });
})();
