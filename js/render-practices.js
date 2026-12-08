// Renders PRACTICES (js/practices-data.js) into whichever containers are
// present on the current page: the homepage teaser grid (#practices-grid)
// and/or the Free Practices page panels (#slot-<practice.id>).
// Every thumbnail/card links straight out to the practice on Insight Timer
// in a new tab — no embedded player or on-site playback.
(function () {
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function firstSentence(text) {
    var m = text.match(/^[^.?!]*[.?!]/);
    return m ? m[0].trim() : text;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var grid = document.getElementById("practices-grid");
    if (grid) {
      grid.innerHTML = PRACTICES.map(function (p) {
        var title = escapeHtml(p.title);
        return (
          '<a class="card practice-card-link" href="' + p.url + '" target="_blank" rel="noopener noreferrer" ' +
          'aria-label="Listen to ' + title + ' on Insight Timer (opens in a new tab)">' +
            '<div class="practice-thumb"><img src="' + p.thumbnail + '" alt="Thumbnail for ' + title + '" loading="lazy"></div>' +
            '<div class="practice-card-body">' +
              '<span class="tag">' + p.tag + '</span>' +
              '<h3>' + title + '</h3>' +
              '<p>' + escapeHtml(firstSentence(p.description)) + '</p>' +
              '<span class="btn btn--secondary" style="padding:10px 20px; font-size:0.88rem;">Listen on Insight Timer</span>' +
            '</div>' +
          '</a>'
        );
      }).join("");
    }

    PRACTICES.forEach(function (p) {
      var slot = document.getElementById("slot-" + p.id);
      if (!slot) return;
      var title = escapeHtml(p.title);
      slot.innerHTML =
        '<a class="panel-details practice-panel-link" href="' + p.url + '" target="_blank" rel="noopener noreferrer" ' +
        'aria-label="Listen to ' + title + ' on Insight Timer (opens in a new tab)">' +
          '<div class="practice-panel-thumb"><img src="' + p.thumbnail + '" alt="Thumbnail for ' + title + '" loading="lazy"></div>' +
          '<div class="practice-panel-text">' +
            '<span class="tag">' + p.tag + '</span>' +
            '<h2>' + title + '</h2>' +
            '<p class="lead">' + escapeHtml(p.description) + '</p>' +
            '<span class="btn btn--primary" style="margin-top:4px;">Listen on Insight Timer &rarr;</span>' +
          '</div>' +
        '</a>';
    });
  });
})();
