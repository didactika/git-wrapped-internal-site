// Page of the service worker for a page load with no connection and nothing stored. A script of the site itself: the policy forbids inline ones.
(function () {
  var langs = navigator.languages || [navigator.language || 'en'];
  var pick = 'en';
  for (var i = 0; i < langs.length; i++) { var l = String(langs[i]).slice(0, 2).toLowerCase(); if (l === 'es' || l === 'en') { pick = l; break; } }
  document.documentElement.lang = pick;
  var sections = document.querySelectorAll('[data-lang]');
  for (var j = 0; j < sections.length; j++) sections[j].hidden = sections[j].getAttribute('data-lang') !== pick;
  document.title = pick === 'es' ? 'Sin conexión' : 'Offline';
  var buttons = document.querySelectorAll('[data-retry]');
  for (var k = 0; k < buttons.length; k++) buttons[k].addEventListener('click', function () { location.reload(); });
})();
