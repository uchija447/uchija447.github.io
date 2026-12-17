(function () {
  var root = document.documentElement;
  var intro = document.getElementById('intro');

  // Reveal elements as they enter the viewport, staggered within each group.
  var revealing = false;
  function startReveal() {
    if (revealing) return;
    revealing = true;
    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      var batch = entries.filter(function (e) { return e.isIntersecting; });
      batch.forEach(function (e, i) {
        e.target.style.setProperty('--i', i);
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  function finishIntro() {
    if (!intro || intro.classList.contains('done')) return;
    intro.classList.add('done');
    root.classList.remove('intro-on');
    try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
    startReveal();
  }

  if (root.classList.contains('intro-on') && intro) {
    // Content starts rising while the curtain lifts, not after it.
    intro.addEventListener('animationstart', function (e) {
      if (e.target === intro && e.animationName === 'curtain') startReveal();
    });
    // The curtain animation is the last one; when it ends the page takes over.
    intro.addEventListener('animationend', function (e) {
      if (e.target === intro && e.animationName === 'curtain') finishIntro();
    });
    // Let visitors skip it.
    intro.addEventListener('click', finishIntro);
    window.addEventListener('keydown', finishIntro, { once: true });
    // Safety net in case an animation event never fires.
    setTimeout(finishIntro, 4200);
  } else {
    startReveal();
  }
})();
