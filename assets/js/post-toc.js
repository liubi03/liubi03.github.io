(function () {
  'use strict';

  var article = document.querySelector('.blog-post');
  var toc = document.getElementById('post-toc');
  var list = document.getElementById('post-toc-list');
  if (!article || !toc || !list) return;

  var headings = Array.from(article.querySelectorAll('h1, h2, h3, h4, h5, h6'));
  if (!headings.length) return;

  var minLevel = Math.min.apply(null, headings.map(function (heading) {
    return Number(heading.tagName.slice(1));
  }));

  headings.forEach(function (heading, index) {
    if (!heading.id) {
      var id = 'post-section-' + (index + 1);
      while (document.getElementById(id)) id += '-section';
      heading.id = id;
    }

    var item = document.createElement('li');
    var link = document.createElement('a');
    item.style.setProperty('--toc-level', Number(heading.tagName.slice(1)) - minLevel + 1);
    link.href = '#' + encodeURIComponent(heading.id);
    link.textContent = heading.textContent.trim();
    item.appendChild(link);
    list.appendChild(item);
  });

  toc.hidden = false;
}());
