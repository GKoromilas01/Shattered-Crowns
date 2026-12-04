/* Local display preferences only. Rendering may be throttled; simulation time is not. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.sc94Performance = api.install(root);
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  const KEY = 'shattered-crowns-performance-v1';
  function recommend(fps, quality, options) {
    const rank = ['low', 'medium', 'high'];
    const tested = rank.includes(quality) ? quality : 'high';
    // A successful capped run does not prove that a more expensive setting is safe.
    if (options.lite) return {quality: tested, lite: true, fps: options.fps, measuredFps: Math.round(fps)};
    const level = fps < 28 ? 'low' : fps < 48 ? 'medium' : 'high';
    return {quality: rank[Math.min(rank.indexOf(tested), rank.indexOf(level))], lite: fps < 28,
      fps: fps < 20 ? 20 : 30, measuredFps: Math.round(fps)};
  }
  function createController({storage} = {}) {
    let pref = {lite: false, fps: 30}, lastDraw = -Infinity;
    try {const p = JSON.parse(storage?.getItem(KEY) || '{}'); pref = {lite: p.lite === true, fps: p.fps === 20 ? 20 : 30};} catch (_) {}
    let checking = false, result = null, sample = null;
    const save = () => {try {storage?.setItem(KEY, JSON.stringify(pref));} catch (_) {}};
    function resetSample() {sample = null;}
    return {
      options: () => ({...pref}),
      setLite(value) {pref.lite = value === true; lastDraw = -Infinity; checking = true; result = null; resetSample(); save();},
      setFps(value) {if (![20, 30].includes(value)) throw new RangeError('Choose 20 or 30 FPS'); pref.fps = value; lastDraw = -Infinity; checking = true; result = null; resetSample(); save();},
      shouldDraw(now, env) {
        if (env.hidden || env.film || env.loading) {lastDraw = -Infinity; return false;}
        if (!pref.lite) return true;
        const period = 1000 / pref.fps;
        if (now - lastDraw < period - .25) return false;
        // Preserve the phase at 60/120/144 Hz instead of drifting down to 24 FPS.
        lastDraw = Number.isFinite(lastDraw) ? lastDraw + Math.max(1, Math.floor((now - lastDraw + .25) / period)) * period : now;
        return true;
      },
      startCheck() {checking = true; result = null; resetSample();},
      observe(now, env) {
        if (!checking) return;
        if (!env.ready || env.hidden || env.film) {resetSample(); return;}
        const signature = env.quality + ':' + pref.lite + ':' + pref.fps;
        if (!sample || sample.signature !== signature) sample = {signature, warmUntil: now + 1500, start: null, frames: 0};
        if (now < sample.warmUntil) return;
        if (sample.start === null) {sample.start = now; return;}
        sample.frames++;
        const elapsed = now - sample.start;
        if (elapsed < 4000) return;
        result = recommend(sample.frames * 1000 / elapsed, env.quality, pref);
        checking = false;
      },
      status: () => ({checking, recommendation: result && {...result}, ...pref})
    };
  }
  function install(w) {
    let storage; try {storage = w.localStorage;} catch (_) {}
    const controller = createController({storage});
    const painters = new Set();
    const notify = () => {for (const paint of painters) paint();};
    let film = false, nextScan = 0, didAutoCheck = false;
    function filmVisible(now) {
      // These opaque overlays also cover the map while buffering or paused.
      const intro = w.document.getElementById('sc47Intro');
      if ((intro && intro.dataset?.phase !== 'handoff') || w.document.getElementById('sc62Scene')) return true;
      if (now >= nextScan) {
        nextScan = now + 200;
        film = [...w.document.querySelectorAll('video')].some(v => !v.paused && !v.ended &&
          v.getClientRects().length && v.getBoundingClientRect().width > 300);
      }
      return film;
    }
    const api = {
      ...controller,
      setLite(value) {controller.setLite(value); notify();},
      setFps(value) {controller.setFps(value); notify();},
      startCheck() {controller.startCheck(); notify();},
      shouldDraw(now) {
        const hidden = w.document.hidden, showingFilm = filmVisible(now);
        const loading = !!w.document.getElementById('sc74Boot') || w.document.documentElement.classList.contains('scStarting');
        if (hidden || showingFilm || loading) {
          controller.observe(now, {ready: false});
          return controller.shouldDraw(now, {hidden, film: showingFilm, loading});
        }
        const state = w.sc73?.status();
        const measuring = !didAutoCheck || controller.status().checking;
        const covered = measuring && (w.scCampaign?.status().overview ||
          w.document.getElementById('sc74StartSettings')?.style.display === 'flex' ||
          !!w.document.querySelector('#sc146Menu.open') ||
          [...w.document.querySelectorAll('[aria-modal="true"]')].some(el => el.getClientRects().length && w.getComputedStyle(el).visibility !== 'hidden'));
        const ready = !loading && !covered && state?.state === 'ready' && !!w.sc73?.last &&
          !w.document.getElementById('sc74Boot') && !w.scCitySave?.status().paused;
        if (ready && !didAutoCheck) {didAutoCheck = true; controller.startCheck();}
        controller.observe(now, {ready, hidden, film: showingFilm, quality: w.sc71Effective?.() || 'high'});
        return controller.shouldDraw(now, {hidden, film: showingFilm, loading});
      },
      profile(quality) {
        const lite = controller.options().lite;
        return {lite, shadows: !lite, pixelRatio: lite ? .65 : Math.min(w.devicePixelRatio || 1, 1.5) * ({high: 1, medium: .9, low: .8}[quality] || 1)};
      },
      applyRecommendation() {
        const r = controller.status().recommendation;
        if (!r || !w.sc71Display) return false;
        w.sc71Display.setQuality(r.quality);
        controller.setFps(r.fps); controller.setLite(r.lite); notify(); return true;
      },
      mount(container) {
        if (container.querySelector('[data-sc94-controls]')) return;
        const box = w.document.createElement('section'); box.dataset.sc94Controls = '';
        box.innerHTML = '<p><label><input type="checkbox" data-sc94-lite> Light test mode</label> <label>Map frame limit <select data-sc94-fps><option value="30">30 FPS</option><option value="20">20 FPS</option></select></label></p><p data-sc94-description>Light mode lowers map resolution and turns off shadows. Films remain available.</p><p><button type="button" data-sc94-check>Check performance</button><button type="button" data-sc94-apply disabled>Apply recommendation</button></p><p data-sc94-result role="status">A short check runs when your city is ready. Settings change only when you choose.</p>';
        container.append(box);
        const lite = box.querySelector('[data-sc94-lite]'), fps = box.querySelector('[data-sc94-fps]'),
          text = box.querySelector('[data-sc94-result]'), apply = box.querySelector('[data-sc94-apply]');
        lite.addEventListener('change', () => api.setLite(lite.checked));
        fps.addEventListener('change', () => api.setFps(Number(fps.value)));
        box.querySelector('[data-sc94-check]').addEventListener('click', () => api.startCheck());
        apply.addEventListener('click', () => {api.applyRecommendation(); paint();});
        function paint() {
          const s = controller.status(); lite.checked = s.lite; fps.value = String(s.fps); fps.disabled = !s.lite;
          apply.disabled = !s.recommendation;
          if (s.checking) text.textContent = 'Close Settings and play for about 6 seconds, then reopen Settings. Films and loading are excluded. Your settings stay unchanged.';
          else if (s.recommendation) {const r = s.recommendation;
            text.textContent = 'Recommended: ' + r.quality + (r.lite ? ' + Light test mode, ' + r.fps + ' FPS' : '') +
              '. Measured ' + r.measuredFps + ' browser FPS' + (s.lite ? ' with Light test mode' : '') + '. Apply it or keep your choices.';}
        }
        painters.add(paint); paint(); w.setInterval(() => {if (box.isConnected) paint();}, 1000);
      }
    };
    return api;
  }
  return {createController, recommend, install};
});
