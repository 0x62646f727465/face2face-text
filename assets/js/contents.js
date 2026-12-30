/* Search and filters of the contents. ES5, no dependency. */
(function () {
  'use strict';
  var form = document.getElementById('search'), toggle = document.getElementById('toggle'),
    nothing = document.getElementById('nothing'), query = document.getElementById('query'),
    original = document.getElementById('original'), translation = document.getElementById('translation'),
    volumes = document.getElementById('contents').querySelectorAll('.volume'),
    items = document.getElementById('contents').getElementsByTagName('li'),
    index = [], i,
    accents = [[/[àáâãäå]/g, 'a'], [/ç/g, 'c'], [/[èéêë]/g, 'e'], [/[ìíîï]/g, 'i'], [/ñ/g, 'n'],
      [/[òóôõö]/g, 'o'], [/[ùúûü]/g, 'u'], [/[ýÿ]/g, 'y'], [/œ/g, 'oe'], [/æ/g, 'ae'], [/ß/g, 'ss'], [/[’']/g, ' ']];

  /* Lets "Été" and "ete" find each other. */
  function fold(text) {
    text = text.toLowerCase();
    for (var k = 0; k < accents.length; k++) { text = text.replace(accents[k][0], accents[k][1]); }
    return text;
  }
  function key(name) { return 'f2f-' + name + '-' + location.pathname; }
  function load(name) { try { return sessionStorage.getItem(key(name)) || ''; } catch (e) { return ''; } }
  function save(name, value) { try { sessionStorage.setItem(key(name), value); } catch (e) { /* storage disabled */ } }
  function setHidden(element, hidden) {
    if (hidden) { element.setAttribute('hidden', ''); } else { element.removeAttribute('hidden'); }
  }

  function matches(item, words) {
    if (original.value && item.original !== original.value) { return false; }
    if (translation.value && item.translations.indexOf(translation.value) === -1) { return false; }
    for (var k = 0; k < words.length; k++) { if (item.words.indexOf(words[k]) === -1) { return false; } }
    return true;
  }
  function filter() {
    var words = fold(query.value).split(/\s+/), visible = 0, k;
    for (k = 0; k < index.length; k++) {
      setHidden(index[k].element, !matches(index[k], words));
      if (!index[k].element.hasAttribute('hidden')) { visible++; }
    }
    for (k = 0; k < volumes.length; k++) { setHidden(volumes[k], !volumes[k].querySelector('li:not([hidden])')); }
    nothing.textContent = visible ? '' : nothing.getAttribute('data-text');
    save('query', query.value); save('original', original.value); save('translation', translation.value);
  }
  function expand(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    setHidden(form, !open);
  }

  for (i = 0; i < items.length; i++) {
    index.push({
      element: items[i],
      words: fold(items[i].getAttribute('data-words')),
      original: items[i].getAttribute('data-original'),
      translations: items[i].getAttribute('data-translations').split(' ')
    });
  }

  /* Choices are kept when the reader comes back from a text. */
  query.value = load('query'); original.value = load('original'); translation.value = load('translation');
  if (original.selectedIndex < 0) { original.selectedIndex = 0; }
  if (translation.selectedIndex < 0) { translation.selectedIndex = 0; }

  query.addEventListener('input', filter);
  original.addEventListener('change', filter);
  translation.addEventListener('change', function () {
    filter();
    /* Texts will open with this translation. */
    if (translation.value) { try { localStorage.setItem('f2f-translation', translation.value); } catch (e) { /* storage disabled */ } }
  });
  form.addEventListener('submit', function (event) { event.preventDefault(); });
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') !== 'true';
    expand(open);
    if (open) { query.focus(); return; }
    /* Collapsing clears the search, so the list is never filtered out of sight. */
    query.value = ''; original.selectedIndex = 0; translation.selectedIndex = 0;
    filter();
  });

  filter();
  expand(!!(query.value || original.value || translation.value));
  toggle.removeAttribute('hidden');
}());
