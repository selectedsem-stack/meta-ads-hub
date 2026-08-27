(function () {
  var q = document.getElementById('q');
  var list = document.getElementById('list');
  var count = document.getElementById('count');
  var items = Array.prototype.slice.call(list.querySelectorAll('.term'));
  var cat = 'all';
  var surface = 'all';

  function apply() {
    var s = q.value.trim().toLowerCase();
    var n = 0;
    items.forEach(function (el) {
      var okCat = cat === 'all' || el.dataset.cat === cat;
      var okSurf = surface === 'all' || el.dataset.surface === surface;
      var okTxt = !s || el.dataset.search.indexOf(s) !== -1;
      var show = okCat && okSurf && okTxt;
      el.style.display = show ? '' : 'none';
      if (show) n++;
    });
    count.textContent = n + ' מונחים' + (n !== items.length ? ' מתוך ' + items.length : '');
  }

  document.getElementById('surfaces').addEventListener('click', function (ev) {
    var b = ev.target.closest('button');
    if (!b) return;
    surface = b.dataset.surface;
    this.querySelectorAll('button').forEach(function (x) {
      x.setAttribute('aria-pressed', String(x === b));
    });
    apply();
  });

  q.addEventListener('input', apply);
  addEventListener('keydown', function (ev) {
    if (ev.key === '/' && document.activeElement !== q) { ev.preventDefault(); q.focus(); }
    if (ev.key === 'Escape' && document.activeElement === q) { q.value = ''; apply(); q.blur(); }
  });
  document.getElementById('filters').addEventListener('click', function (ev) {
    var b = ev.target.closest('button');
    if (!b) return;
    cat = b.dataset.cat;
    this.querySelectorAll('button').forEach(function (x) {
      x.setAttribute('aria-pressed', String(x === b));
    });
    apply();
  });

  if (location.hash) {
    var el = document.querySelector(location.hash);
    if (el) el.scrollIntoView();
  }
})();
