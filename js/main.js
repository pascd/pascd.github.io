/* Scroll reveal */
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('on'); obs.unobserve(e.target); }
  });
}, { threshold: 0.07 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

/* Media swap */
function swap(containerId, src, thumb) {
  const container = document.getElementById(containerId);

  container.closest('.project-media')
    .querySelectorAll('.media-thumb')
    .forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');

  if (src.includes('youtube.com') || src.includes('youtu.be')) {
    container.innerHTML = `
      <iframe src="${src}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen></iframe>`;
  } else if (src.match(/\.(mp4|webm|ogg)$/i)) {
    container.innerHTML = `<video src="${src}" controls autoplay></video>`;
  } else if (src.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i)) {  // ← add jpeg here
    container.innerHTML = `<img src="${src}" alt="">`;
  }
}

/* Mobile nav: close panel after selecting a link */
document.querySelectorAll('.nav-mobile-panel a').forEach(a => {
  a.addEventListener('click', () => {
    document.querySelector('.nav-mobile-panel').classList.remove('open');
  });
});
