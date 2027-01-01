/* Sets the theme before the first paint, so there is no flash. A classic script of the site itself (the policy forbids inline ones).
   Keep it in step with src/theme.ts: the same key, the same rule. It is tested against it. */
(function () {
  var pref = 'system';
  try { var v = localStorage.getItem('git-wrapped:theme'); if (v === 'light' || v === 'dark') pref = v; } catch (e) { /* no storage */ }
  var dark = false;
  try { dark = matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) { /* light */ }
  var root = document.documentElement;
  root.setAttribute('data-theme', pref === 'system' ? (dark ? 'dark' : 'light') : pref);
  root.setAttribute('data-theme-pref', pref);
})();
