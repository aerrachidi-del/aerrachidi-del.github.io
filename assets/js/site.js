// © 2026 الأستاذ عزيز الراشيدي — جميع الحقوق محفوظة
(function () {
  var b = document.querySelector('.menu'), n = document.querySelector('.nav');
  if (b && n) b.addEventListener('click', function () {
    var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o);
  });
  // exam subjects filters
  var list = document.getElementById('subjects');
  if (list) {
    var state = { c: 'all', k: 'all' }, cnt = document.getElementById('count');
    function apply() {
      var shown = 0;
      list.querySelectorAll('.subj').forEach(function (s) {
        var ok = (state.c === 'all' || s.dataset.c === state.c) && (state.k === 'all' || s.dataset.k === state.k);
        s.hidden = !ok; if (ok) shown++;
      });
      if (cnt) cnt.textContent = shown + ' موضوعا';
    }
    document.querySelectorAll('.filters').forEach(function (f) {
      f.addEventListener('click', function (e) {
        var t = e.target.closest('button'); if (!t) return;
        f.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === t); });
        state[f.dataset.f] = t.dataset.v; apply();
      });
    });
    var h = location.hash.replace('#', '');
    if (h) { var t = document.querySelector('.filters[data-f=c] button[data-v="' + h + '"]'); if (t) t.click(); }
    apply();
  }
  // glossary search
  var g = document.getElementById('gsearch');
  if (g) g.addEventListener('input', function () {
    var q = g.value.trim().toLowerCase();
    document.querySelectorAll('.gl > div').forEach(function (d) { d.hidden = q && d.textContent.toLowerCase().indexOf(q) < 0; });
  });
})();
