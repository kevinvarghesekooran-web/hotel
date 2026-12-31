/* =========================================================
   Aurelia Haven v2 - Room Video, Angle Switcher & Lightbox
   ========================================================= */
let tourTimer = null;
let tourPlaying = true;
let activeAngleIdx = 0;

function renderRoomTour(room) {
  const viewer = document.getElementById('tourViewer');
  const switcher = document.getElementById('angleSwitcher');
  if (!viewer || !switcher) return;

  stopTourTimer();
  activeAngleIdx = 0;
  tourPlaying = true;

  if (room.videoUrl) {
    viewer.innerHTML = `
      <video class="tour-video" controls autoplay muted loop poster="${room.angles[0].url}">
        <source src="${room.videoUrl}" type="video/mp4" />
        Your browser does not support video playback.
      </video>
    `;
  } else {
    viewer.innerHTML = room.angles.map((a, i) => `
      <img src="${a.url}" alt="${a.label}" class="tour-slide ${i === 0 ? 'active' : ''}" onclick="openLightbox('${a.url}')" />
    `).join('');
    startTourTimer(room);
  }

  switcher.innerHTML = room.angles.map((a, i) => `
    <button type="button" class="angle-btn ${i === 0 ? 'active' : ''}" onclick="selectTourAngle(${i}, '${room.id}')">${a.label}</button>
  `).join('') + (room.videoUrl ? '' : `<button type="button" id="toggleTourBtn" class="angle-btn" style="margin-left:auto;" onclick="toggleTourAuto('${room.id}')">Pause Loop</button>`);
}

function selectTourAngle(idx, roomId) {
  const room = ROOMS.find(r => r.id === roomId);
  if (!room) return;
  activeAngleIdx = idx;
  document.querySelectorAll('#tourViewer .tour-slide').forEach((el, i) => el.classList.toggle('active', i === idx));
  document.querySelectorAll('#angleSwitcher .angle-btn').forEach((el, i) => {
    if (el.id !== 'toggleTourBtn') el.classList.toggle('active', i === idx);
  });
}

function startTourTimer(room) {
  stopTourTimer();
  tourTimer = setInterval(() => {
    if (!tourPlaying) return;
    activeAngleIdx = (activeAngleIdx + 1) % room.angles.length;
    selectTourAngle(activeAngleIdx, room.id);
  }, 3400);
}

function stopTourTimer() {
  if (tourTimer) clearInterval(tourTimer);
}

function toggleTourAuto(roomId) {
  tourPlaying = !tourPlaying;
  const btn = document.getElementById('toggleTourBtn');
  if (btn) btn.textContent = tourPlaying ? 'Pause Loop' : 'Play Loop';
  if (tourPlaying) {
    const room = ROOMS.find(r => r.id === roomId);
    if (room) startTourTimer(room);
  }
}

function openLightbox(url) {
  const lb = document.getElementById('photoLightbox');
  const img = document.getElementById('lightboxImg');
  if (!lb || !img) return;
  img.src = url;
  lb.classList.add('open');
}

function closeLightbox() {
  const lb = document.getElementById('photoLightbox');
  if (lb) lb.classList.remove('open');
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
