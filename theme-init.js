/* Pasang tema & bahasa sebelum halaman dirender supaya tidak berkedip. */
(function () {
  try {
    var l = localStorage.getItem('littlelab.lang');
    var t = localStorage.getItem('littlelab.theme');
    var m = document.querySelector('meta[name="theme-color"]');
    l = l === 'id' ? 'id' : 'en';
    document.documentElement.lang = l;
    document.documentElement.dataset.lang = l;
    document.documentElement.dataset.theme = t === 'dark' ? 'dark' : 'light';
    if (m) m.setAttribute('content', t === 'dark' ? '#05081a' : '#f7f3ea');
  } catch (e) {
    document.documentElement.lang = 'en';
    document.documentElement.dataset.lang = 'en';
    document.documentElement.dataset.theme = 'light';
  }
})();
