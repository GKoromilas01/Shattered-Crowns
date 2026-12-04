/* Parse only on first requested track/film. Do not convert every movie while one plays. */
(function () {
  let cache = null;
  function read() {
    if (cache) return cache;
    const el = document.getElementById('sc47Media');
    if (!el) return null;
    cache = JSON.parse(el.textContent);
    el.remove();
    return cache;
  }
  const none = {};
  Object.defineProperty(window, 'sc47Music', {get: () => (read() || {music: none}).music, configurable: true});
  Object.defineProperty(window, 'sc47Video', {get: () => (read() || {video: none}).video, configurable: true});
})();
