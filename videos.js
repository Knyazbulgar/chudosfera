if (window.location.pathname.endsWith('/videos.html') && window.location.hash === '#clips') {
  window.location.replace('./clips.html');
}

const players = [...document.querySelectorAll('video')];
for (const player of players) {
  player.addEventListener('play', () => {
    for (const other of players) {
      if (other !== player && !other.paused) other.pause();
    }
  });
}
