// Loads data/<course>-<unit>.js synchronously (works from file:// and http://).
// Missing files are simply skipped (a harmless 404 in the console).
(function () {
  KC.courses.forEach(function (c) {
    c.units.forEach(function (t, i) {
      document.write('<script src="data/' + c.id + '-' + (i + 1) + '.js"><\/script>');
    });
  });
})();
