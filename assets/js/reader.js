/* Language of each page, and highlighting of the matching line. ES5, no dependency. */
(function () {
  'use strict';
  var book = document.getElementById('book'),
    left = document.getElementById('left'), right = document.getElementById('right'),
    before = { left: left.value, right: right.value }, highlighted = [];

  function has(select, code) {
    for (var i = 0; i < select.options.length; i++) { if (select.options[i].value === code) { return true; } }
    return false;
  }
  function show(page, code) {
    var versions = book.querySelectorAll(page + ' .version');
    for (var i = 0; i < versions.length; i++) {
      versions[i].classList[versions[i].getAttribute('lang') === code ? 'add' : 'remove']('active');
    }
  }
  function update() {
    show('.left', left.value);
    show('.right', right.value);
    before = { left: left.value, right: right.value };
  }

  /* Choosing the language already shown on the other page swaps both pages. */
  left.addEventListener('change', function () {
    if (left.value === right.value) { right.value = before.left; }
    update();
  });
  right.addEventListener('change', function () {
    if (right.value === left.value) { left.value = before.right; }
    update();
    try { localStorage.setItem('f2f-translation', right.value); } catch (e) { /* storage disabled */ }
  });

  /* A text opens with the original on the left and the last chosen translation on the right. */
  (function () {
    var code = null;
    try { code = localStorage.getItem('f2f-translation'); } catch (e) { /* storage disabled */ }
    if (code && code !== left.value && has(right, code)) { right.value = code; }
    update();
    document.getElementById('languages').removeAttribute('hidden');
  }());

  function highlight(event) {
    var line = event.target, position = 0, stanzas, sibling, i;
    while (highlighted.length) { highlighted.pop().classList.remove('highlight'); }
    if (!line.classList || !line.classList.contains('line')) { return; }
    for (sibling = line.previousElementSibling; sibling; sibling = sibling.previousElementSibling) { position++; }
    stanzas = line.parentNode.parentNode.parentNode.querySelectorAll('.stanza');
    for (i = 0; i < stanzas.length; i++) {
      if (stanzas[i].children[position]) {
        stanzas[i].children[position].classList.add('highlight');
        highlighted.push(stanzas[i].children[position]);
      }
    }
  }
  book.addEventListener('mouseover', highlight);
  book.addEventListener('mouseleave', highlight);
  book.addEventListener('click', highlight);
}());
