// GitHub rejects files >100 MB, so the repo stores the game split under web/. Tests and the release tooling
// expect the single-file index.html at the repo root: rebuild it here when it is missing (same result as scripts/join-web.py).
const fs = require('node:fs'), path = require('node:path');
module.exports = function ensureIndex(root = path.resolve(__dirname, '..')) {
  const out = path.join(root, 'index.html'), dir = path.join(root, 'web');
  if (fs.existsSync(out) || !fs.existsSync(path.join(dir, 'index.html'))) return false;
  let h = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  for (const [id, fn] of [['sc73Glb', 'glb.txt'], ['sc73People', 'people.txt'], ['sc47Media', 'media.json']]) {
    const re = new RegExp('(<script id="' + id + '"[^>]*>)</script><script>\\(function\\(i,u\\)[\\s\\S]*?</script>');
    const m = re.exec(h);
    if (!m && id === 'sc47Media') continue; // v0.94 has a small inline URL catalogue.
    if (!m) throw new Error('web/index.html: missing split block ' + id);
    const data = fs.readFileSync(path.join(dir, 'data', fn), 'utf8');
    h = h.slice(0, m.index) + m[1] + data + '</script>' + h.slice(m.index + m[0].length);
  }
  h = h.replace(/(<script id="sc47Media"[^>]*>)([\s\S]*?)(<\/script>)/, (_,open,raw,close) => {
    const media=JSON.parse(raw);
    for (const [kind,entries] of Object.entries(media)) for (const [key,url] of Object.entries(entries)) {
      if (url.startsWith('data:')) continue;
      if (!/^media\/(music|video)\/[A-Za-z0-9_-]+\.(mp3|webm)$/.test(url)) throw new Error('Unexpected media path');
      const bytes=fs.readFileSync(path.join(dir,url));
      entries[key]='data:'+(kind==='video'?'video/webm':'audio/mpeg')+';base64,'+bytes.toString('base64');
    }
    return open+JSON.stringify(media)+close;
  });
  fs.writeFileSync(out, h); console.log('ensure-index: rebuilt index.html from web/'); return true;
};
if (require.main === module) module.exports();
