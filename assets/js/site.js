(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  // Close the Resources menu on an outside click or Escape
  var menu = document.querySelector('.nav details');
  document.addEventListener('click', function (e) {
    if (!menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') menu.open = false;
  });

  // Copy the BibTeX entry (home page)
  var copy = document.querySelector('.copy');
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', function () {
      navigator.clipboard.writeText(document.querySelector('.cite-box pre').textContent.trim()).then(function () {
        copy.textContent = 'Copied';
      }, function () {
        copy.textContent = 'Copy failed';
      }).then(function () {
        setTimeout(function () { copy.textContent = 'Copy'; }, 2000);
      });
    });
  }
})();
