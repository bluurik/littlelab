/* Pasang tema & bahasa sebelum halaman dirender supaya tidak berkedip. */
(function () {
  try {
    var l = localStorage.getItem('littlelab.lang');
    var t = localStorage.getItem('littlelab.theme');
    var m = document.querySelector('meta[name="theme-color"]');
    l = l === 'en' ? 'en' : 'id';
    document.documentElement.lang = l;
    document.documentElement.dataset.lang = l;
    document.documentElement.dataset.theme = t === 'light' ? 'light' : 'dark';
    if (m) m.setAttribute('content', t === 'light' ? '#f7f3ea' : '#05081a');
  } catch (e) {
    document.documentElement.lang = 'id';
    document.documentElement.dataset.lang = 'id';
    document.documentElement.dataset.theme = 'dark';
  }
})();
