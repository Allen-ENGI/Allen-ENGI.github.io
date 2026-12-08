/* =====================================================================
   THEME TOGGLE — adds a sun/moon button to the nav and remembers the choice.
   Loaded in the <head> of every page so the saved theme is applied before
   the page paints (no flash).

   Colors live in style.css:
     :root                      = dark theme (the default)
     :root[data-theme="light"]  = light theme
   ===================================================================== */
(function () {
  var KEY = 'theme';
  var root = document.documentElement;

  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function current() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }

  // Dark unless the visitor has picked light before.
  // To follow the visitor's system setting on first visit instead, use:
  //   var start = saved() || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  root.setAttribute('data-theme', saved() === 'light' ? 'light' : 'dark');

  var SUN  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  function label(btn) {
    var next = current() === 'light' ? 'dark' : 'light';
    btn.innerHTML = next === 'light' ? SUN : MOON;   // shows what you will switch TO
    btn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    btn.title = 'Switch to ' + next + ' theme';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var row = document.querySelector('.nav-row');
    if (!row) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle';
    label(btn);
    btn.addEventListener('click', function () {
      var next = current() === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      save(next);
      label(btn);
    });
    row.appendChild(btn);
  });
})();
