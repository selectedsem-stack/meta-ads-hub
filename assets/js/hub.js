(function () {
  var root = document.documentElement;

  var btn = document.getElementById('themer');
  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('mah-theme', next); } catch (err) {}
    });
  }

  var bar = document.getElementById('progress');
  if (bar) {
    var tick = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ')';
    };
    addEventListener('scroll', tick, { passive: true });
    addEventListener('resize', tick);
    tick();
  }

  if (document.body.dataset.toc) {
    var main = document.querySelector('main');
    var hs = Array.prototype.slice.call(main.querySelectorAll('h2'));
    if (hs.length > 2) {
      hs.forEach(function (h, i) { if (!h.id) h.id = 's' + i; });
      var box = document.createElement('nav');
      box.className = 'toc';
      box.innerHTML = '<b>בעמוד הזה</b><ol>' + hs.map(function (h) {
        return '<li><a href="#' + h.id + '">' + h.textContent + '</a></li>';
      }).join('') + '</ol>';
      var anchor = main.querySelector('.callout') || main.querySelector('.lede');
      if (anchor) anchor.parentNode.insertBefore(box, anchor.nextSibling);
    }
  }
})();
