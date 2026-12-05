// TIB & Partners Ship — menus, onglets et filtres
(function () {
  var header = document.querySelector('.header');
  var items = document.querySelectorAll('.nav-item');
  var desktop = function () { return window.matchMedia('(min-width: 1101px)').matches; };

  function closeAll(except) {
    items.forEach(function (it) {
      if (it !== except) {
        it.classList.remove('open');
        var b = it.querySelector('.nav-top');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    });
  }

  items.forEach(function (it) {
    var btn = it.querySelector('.nav-top');
    if (!btn || !it.querySelector('.mega')) return;
    btn.addEventListener('click', function () {
      var open = !it.classList.contains('open');
      closeAll(it);
      it.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    it.addEventListener('mouseenter', function () {
      if (!desktop()) return;
      closeAll(it);
      it.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    });
  });
  if (header) header.addEventListener('mouseleave', function () { if (desktop()) closeAll(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

  // Menu mobile
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var show = !nav.classList.contains('show');
      nav.classList.toggle('show', show);
      burger.setAttribute('aria-expanded', show ? 'true' : 'false');
    });
  }

  // Onglets (avec ancre #nom pour ouvrir un onglet précis)
  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    var tabs = group.querySelectorAll('[role="tab"]');
    function select(id) {
      tabs.forEach(function (t) {
        var on = t.getAttribute('aria-controls') === id;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        var p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
    }
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        var id = t.getAttribute('aria-controls');
        select(id);
        if (history.replaceState) history.replaceState(null, '', '#' + id);
      });
    });
    var hash = location.hash.replace('#', '');
    if (hash && document.getElementById(hash)) select(hash);
  });

  // Filtres des réalisations
  var chips = document.querySelectorAll('[data-filter]');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var f = c.getAttribute('data-filter');
      chips.forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
      document.querySelectorAll('.work').forEach(function (w) {
        w.hidden = !(f === 'Tous' || w.getAttribute('data-cat') === f);
      });
    });
  });
})();
