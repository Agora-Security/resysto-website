// Product clips: lazy load, play only while visible, captions from WebVTT.
(function () {
  var videos = document.querySelectorAll('video[data-demo-video]');
  if (!videos.length) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function load(video) {
    if (video.dataset.loaded) return;
    video.querySelectorAll('source[data-src]').forEach(function (s) { s.src = s.dataset.src; });
    video.load();
    video.dataset.loaded = '1';
  }

  function wireCaptions(video) {
    var box = video.parentElement.querySelector('[data-demo-caption]');
    var track = video.textTracks && video.textTracks[0];
    if (!box || !track) return;
    track.mode = 'hidden';
    track.addEventListener('cuechange', function () {
      var cue = track.activeCues && track.activeCues[0];
      box.textContent = cue ? cue.text : '';
      box.classList.toggle('hidden', !cue);
    });
  }

  videos.forEach(function (video) {
    wireCaptions(video);
    if (reduced) { video.controls = true; load(video); return; }
    if (!('IntersectionObserver' in window)) { load(video); video.autoplay = true; return; }
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { load(video); video.play().catch(function () { video.controls = true; }); }
        else { video.pause(); }
      });
    }, { threshold: 0.35 }).observe(video);
  });
})();
