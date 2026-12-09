/* Campus Cruiser – gemeinsame Abläufe (Asset-Tag-Suche, Incident-Übernahme) mit später Anmeldung. */
(() => {
  'use strict';
  const CC = window.CC, esc = CC.esc;
  let uid = 0;

  const loginForm = (ctx, hint, err) =>
    `<form class="cc-login" data-form="login" novalidate>
      <label class="cc-label" for="cc-pw-${ctx}">App-Passwort</label>
      <div class="cc-row"><input class="cc-input" id="cc-pw-${ctx}" name="pw" type="password" autocomplete="current-password" placeholder="Passwort eingeben"><button type="submit" class="cc-btn cc-primary">Anmelden</button></div>
      <p class="cc-hint">${esc(hint)}</p>${err ? `<p class="cc-err" role="alert">${esc(err)}</p>` : ''}
    </form>`;

  /* ---------- Asset-Tag-Suche ---------- */
  function createAsset(opts) {
    const el = opts.el, say = opts.say || (() => {}), id = ++uid;
    const st = { step: 'idle', term: '', draft: null, results: [], selected: new Set(), err: '', busy: false };

    function render() {
      const cur = el.querySelector('[name=term]'); if (cur) st.draft = cur.value;
      const authed = CC.isAuthed();
      let h = '';
      if (opts.ownInput && authed) {
        h += `<form class="cc-search" data-form="search" novalidate>
          <label class="cc-label" for="cc-term-${id}">Asset Tag</label>
          <div class="cc-row"><input class="cc-input" id="cc-term-${id}" name="term" value="${esc(st.draft ?? st.term)}" placeholder="ganz oder teilweise" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="submit" class="cc-btn cc-primary">Suchen</button></div>
        </form>`;
      }
      if (!authed && (st.step === 'login' || opts.ownInput)) h += loginForm('a' + id, 'Für die Asset-Tag-Suche ist eine Anmeldung nötig. Das Passwort wird nur für diese Sitzung gespeichert.', st.err);
      else if (st.step === 'loading') h += `<p class="cc-note" role="status">Suche nach „${esc(st.term)}“ …</p>`;
      else if (st.step === 'error') h += `<p class="cc-err" role="alert">${esc(st.err)}</p>`;
      else if (st.step === 'done') {
        const n = st.results.length;
        if (!n) h += `<p class="cc-note">Keine Geräte mit diesem Asset Tag gefunden.</p>`;
        else {
          const sel = st.selected.size;
          h += `<div class="cc-selrow"><span class="cc-hint" style="margin:0">${n} Gerät${n === 1 ? '' : 'e'} gefunden${n > 200 ? ' · es werden die ersten 200 gezeigt' : ''}</span><button type="button" class="cc-link" data-act="all">Alle auswählen</button></div>
          <div class="cc-devlist">${st.results.slice(0, 200).map(d => {
            const did = CC.deviceId(d), loc = CC.locationOf(d.locationId);
            return `<label class="cc-dev"><input type="checkbox" data-act="toggle" data-id="${esc(did)}" ${st.selected.has(did) ? 'checked' : ''}><span><span class="cc-dev-title">${esc(d.name || 'Gerät ohne Namen')} · ${esc(d.assetTag || 'Kein Asset Tag')}</span><span class="cc-dev-meta">${esc(CC.ownerName(d) || 'Ohne Benutzer')} · ${esc(loc ? loc.name : (d.locationId ? 'Location ID ' + d.locationId : 'Kein Standort'))}</span></span></label>`;
          }).join('')}</div>
          <button type="button" class="cc-btn cc-primary cc-wide" data-act="add" ${sel ? '' : 'disabled'}>${sel ? `${sel} Gerät${sel === 1 ? '' : 'e'} zur Route hinzufügen` : 'Zur Route hinzufügen'}</button>`;
        }
      }
      el.innerHTML = h;
    }
    function focus() { const f = el.querySelector('[name=term]') || el.querySelector('[name=pw]'); if (f) try { f.focus(); } catch {} }

    async function run(term) {
      const t = String(term || '').trim();
      st.term = t; st.draft = t; st.selected.clear(); st.results = [];
      if (!CC.isAuthed()) { st.step = 'login'; st.err = ''; render(); focus(); return; }
      if (t.length < 2) { st.step = 'error'; st.err = 'Bitte mindestens 2 Zeichen des Asset Tags eingeben.'; render(); return; }
      st.step = 'loading'; render();
      try {
        st.results = await CC.searchAssets(t);
        if (st.results.length === 1) st.selected.add(CC.deviceId(st.results[0]));
        st.step = 'done';
      } catch (e) { st.step = 'error'; st.err = e.message || 'Suche fehlgeschlagen.'; }
      render();
    }
    async function doLogin(pw) {
      if (st.busy) return; st.busy = true; st.err = '';
      try {
        await CC.login(pw); st.busy = false;
        if (st.term) await run(st.term); else { st.step = 'idle'; render(); focus(); }
      } catch (e) { st.busy = false; st.err = e.message || 'Anmeldung fehlgeschlagen.'; st.step = 'login'; render(); focus(); }
    }
    function reset() { st.step = 'idle'; st.term = ''; st.draft = null; st.results = []; st.selected.clear(); st.err = ''; render(); }

    el.addEventListener('submit', e => {
      const f = e.target.closest('form'); if (!f) return; e.preventDefault();
      if (f.dataset.form === 'login') doLogin(f.elements.pw.value);
      else if (f.dataset.form === 'search') run(f.elements.term.value);
    });
    el.addEventListener('change', e => {
      const b = e.target.closest('[data-act=toggle]'); if (!b) return;
      if (b.checked) st.selected.add(b.dataset.id); else st.selected.delete(b.dataset.id);
      render();
    });
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b || b.dataset.act === 'toggle') return;
      if (b.dataset.act === 'all') { st.results.slice(0, 200).forEach(d => st.selected.add(CC.deviceId(d))); render(); }
      if (b.dataset.act === 'add') {
        const r = CC.addDevices(st.results.filter(d => st.selected.has(CC.deviceId(d))));
        say(r.message, r.ok ? 'ok' : 'error');
        if (r.ok) { st.selected.clear(); render(); if (opts.onAdded) opts.onAdded(r); }
      }
    });
    render();
    return { render, run, reset, focus, step: () => st.step, term: () => st.term };
  }

  /* ---------- Incidents ---------- */
  function createIncidents(opts) {
    const el = opts.el, say = opts.say || (() => {}), id = ++uid;
    const st = { step: 'info', progress: '', result: null, err: '', busy: false };
    const stepsHtml = () => `<ol class="cc-steps">
      <li><b>Einmalig:</b> <a href="${esc(opts.helperHref || 'jamf-incidents-helper.html')}">Helfer-Seite öffnen</a> und das Lesezeichen anlegen.</li>
      <li>In Jamf School die <b>Incidents</b>-Seite öffnen und das Lesezeichen antippen.</li>
      <li>Du kommst hierher zurück, meldest dich an, und alle offenen Incidents landen automatisch in der Route.</li>
    </ol>${CC.isAuthed() ? '<p class="cc-hint">✓ Du bist bereits angemeldet.</p>' : ''}`;

    function render() {
      const authed = CC.isAuthed(), n = CC.pendingCount();
      let h = '';
      if (st.step === 'importing' || (n && authed)) h = `<p class="cc-note cc-prog" role="status">${esc(st.progress || 'Incidents werden übernommen …')}</p>`;
      else if (n && !authed) h = `<p class="cc-note cc-ok" role="status">${n} Incident${n === 1 ? '' : 's'} empfangen. Nach der Anmeldung werden sie automatisch zur Route hinzugefügt.</p>` + loginForm('i' + id, 'Das Passwort wird nur für diese Sitzung gespeichert.', st.err);
      else {
        if (st.step === 'done' && st.result) h += `<p class="cc-note ${st.result.ok ? 'cc-ok' : 'cc-err'}" role="status">${esc(st.result.message)}</p>`;
        h += stepsHtml();
      }
      el.innerHTML = h;
      if (n && authed && st.step !== 'importing') start();
    }
    async function start() {
      st.step = 'importing'; st.progress = ''; render();
      let r;
      try {
        r = await CC.importPending((done, total) => { st.progress = `Geräte der Incidents werden abgefragt … ${done}/${total}`; const p = el.querySelector('.cc-prog'); if (p) p.textContent = st.progress; });
      } catch (e) { r = { ok: false, message: e.message || 'Übernahme fehlgeschlagen.' }; }
      st.result = r; st.step = 'done'; render();
      say(r.message, r.ok ? 'ok' : 'error');
      if (r.ok && opts.onDone) opts.onDone(r);
    }
    async function doLogin(pw) {
      if (st.busy) return; st.busy = true; st.err = '';
      try { await CC.login(pw); st.busy = false; render(); }
      catch (e) { st.busy = false; st.err = e.message || 'Anmeldung fehlgeschlagen.'; render(); const f = el.querySelector('[name=pw]'); if (f) try { f.focus(); } catch {} }
    }
    el.addEventListener('submit', e => {
      const f = e.target.closest('form'); if (!f) return; e.preventDefault();
      if (f.dataset.form === 'login') doLogin(f.elements.pw.value);
    });
    render();
    return { render };
  }

  window.CCFlows = { createAsset, createIncidents };
})();
