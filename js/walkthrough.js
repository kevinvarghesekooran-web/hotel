/* =========================================================
   Aurelia Haven - First-Person Entrance Walkthrough (No Text)
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const exploreBtn = document.getElementById('exploreRoomsBtn');
  const overlay = document.getElementById('walkthroughOverlay');
  const video = document.getElementById('wtVideo');
  const skipBtn = document.getElementById('wtSkipBtn');

  if (!exploreBtn || !overlay) return;

  let navTimer = null;
  let hasNavigated = false;

  function goToRooms() {
    if (hasNavigated) return;
    hasNavigated = true;
    clearTimeout(navTimer);
    window.location.href = exploreBtn.getAttribute('href') || 'rooms.html';
  }

  exploreBtn.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();

    overlay.setAttribute('aria-hidden', 'false');
    overlay.classList.add('is-active');
    document.body.style.overflow = 'hidden';

    // If a real MP4 video exists at assets/walkthrough.mp4, play it directly
    if (video) {
      video.currentTime = 0;
      video.addEventListener('ended', goToRooms, { once: true });
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            overlay.classList.add('has-video');
          })
          .catch(() => {
            // Fall back cleanly to the photorealistic CSS first-person walkthrough
            overlay.classList.remove('has-video');
            navTimer = setTimeout(goToRooms, 3950);
          });
        return;
      }
    }

    navTimer = setTimeout(goToRooms, 3950);
  });

  if (skipBtn) {
    skipBtn.addEventListener('click', goToRooms);
  }
});
