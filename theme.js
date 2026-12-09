/* Light/dark switch.
   Default: the visitor's device setting.
   A click on the header button overrides it, and this browser remembers it. */
(function () {
  var root = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: dark)');

  function saved() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }
  function current() {
    return saved() || (system.matches ? 'dark' : 'light');
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);

    var button = document.querySelector('.theme-toggle');
    if (button) {
      var next = theme === 'dark' ? 'light' : 'dark';
      button.setAttribute('aria-label', 'Switch to ' + next + ' mode');
      button.title = 'Switch to ' + next + ' mode';
    }

    // Keep the embedded Gradio demo in the same mode
    document.querySelectorAll('iframe[data-gradio]').forEach(function (frame) {
      var url = frame.getAttribute('data-gradio') + '/?__theme=' + theme;
      if (frame.src !== url) frame.src = url;
    });
  }

  apply(current()); // runs in <head>, before the page is drawn, so there is no flash

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.querySelector('.theme-toggle');
    if (!button) return;
    button.hidden = false; // only shown when this script runs
    apply(current());
    button.addEventListener('click', function () {
      var theme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', theme); } catch (e) {}
      apply(theme);
    });
  });

  // If the visitor never clicked, follow the device when it changes
  system.addEventListener('change', function () {
    if (!saved()) apply(current());
  });
})();
