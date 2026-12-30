/* Runs in <head> to set the theme before the first paint. ES5, no dependency. */
(function () {
  'use strict';
  var root = document.documentElement, choice = null;
  try { choice = localStorage.getItem('f2f-theme'); } catch (e) { /* storage disabled */ }
  if (!choice && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) { choice = 'dark'; }
  if (choice === 'dark') { root.classList.add('dark'); }

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('theme');
    function label() {
      var text = button.getAttribute(root.classList.contains('dark') ? 'data-light' : 'data-dark');
      button.setAttribute('aria-label', text);
      button.title = text;
    }
    label();
    button.removeAttribute('hidden');
    button.addEventListener('click', function () {
      root.classList.toggle('dark');
      label();
      try { localStorage.setItem('f2f-theme', root.classList.contains('dark') ? 'dark' : 'light'); } catch (e) { /* storage disabled */ }
    });
  });
}());
