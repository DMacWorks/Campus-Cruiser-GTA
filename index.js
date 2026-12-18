/* Campus Cruiser – Variante 1: Einstieg über Karten */
(() => {
  'use strict';
  const CC = window.CC, esc = CC.esc, $ = id => document.getElementById(id);
  const ui = { view: 'home', legs: null, startOpen: false, notes: new Set() };
  const title = (label, kind, svg) => `<span class="screen-title"><span class="screen-title-icon ${kind}" aria-hidden="true">${svg}</span><span>${label}</span></span>`;
  const TITLES = {
    school: title('Schule wählen', 'school', '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V8l7-5 7 5v13"/><path d="M9 21v-6h6v6"/></svg>'),
    asset: title('Bestand wählen', 'inventory', '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.2"/></svg>'),
    incidents: title('Vorfall wählen', 'incident', '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/></svg>')
  };
  let sayTimer;
  function say(text, type) { const m = $('msg'); clearTimeout(sayTimer); m.textContent = text || ''; m.className = 'msg ' + (type || 'info'); m.hidden = !text; if (text && type !== 'loading') sayTimer = setTimeout(() => { m.hidden = true; }, type === 'error' ? 9000 : 4500); }
  const asset = CCFlows.createAsset({ el: $('assetBox'), ownInput: true, say, onAdded: () => show('home') });
  const inc = CCFlows.createIncidents({ el: $('incBox'), say, helperHref: 'jamf-incidents-helper.html?v=20261215-linkhelper-diagnostic', onDone: r => { show('home'); if (r.ok) say(''); } });

  function show(v) {
    ui.view = v;
    $('home').hidden = v !== 'home'; $('panel').hidden = v === 'home';
    $('bar').hidden = v !== 'home' || !CC.state.route.length;
    for (const [k, id] of [['school', 'pSchool'], ['asset', 'pAsset'], ['incidents', 'pInc']]) $(id).hidden = v !== k;
    if (v === 'school') { sui.q = ''; $('schoolQ').value = ''; renderSchools(); }
    if (v !== 'home') { say(''); $('ptitle').innerHTML = TITLES[v]; if (v === 'asset') { asset.render(); asset.focus(); } if (v === 'incidents') inc.render(); }
    try { window.scrollTo(0, 0); } catch {}
  }
  document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => show(b.dataset.open)));
  $('back').addEventListener('click', () => { say(''); show('home'); });

  const kommunen = [...new Set(CC.schools.map(s => s.kommune))];
  const kommuneKuerzel = { Neuss: 'NE', Jüchen: 'JU', Grevenbroich: 'GV', Kaarst: 'KA', Meerbusch: 'ME' };
  const sui = { k: '', q: '', selected: new Set() };
  try { const l = localStorage.getItem('cc-kommune'); if (l && kommunen.includes(l)) sui.k = l; } catch {}
  function renderSchools() {
    const all = CC.findSchools(sui.q).filter(s => !sui.k || s.kommune === sui.k).sort((a, b) => a.label.localeCompare(b.label, 'de'));
    $('chips').innerHTML = ['', ...kommunen].map(k => `<button type="button" class="chip" data-k="${esc(k)}" aria-label="${k ? esc(k) : 'Alle Kommunen'}" title="${k ? esc(k) : 'Alle Kommunen'}" aria-pressed="${sui.k === k}">${k ? esc(k) : 'Alle'}</button>`).join('');
    const on = $('chips').querySelector('[aria-pressed="true"]'); if (on && on.scrollIntoView) { try { on.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch {} }
    $('slist').innerHTML = all.length ? all.map(s => {
      const phone = String(s.phone || s.telefon || s.telefonnummer || s.phoneNumber || '').replace(/[^+\d]/g, '');
      const email = String(s.email || s.eMail || '').trim();
      const selected = sui.selected.has(s.index);
      const tel = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1z"/></svg>`;
      const mailIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zM3 6l9 7 9-7"/></svg>';
      const hours = (s.hours || '').replace(/\s*\(Angabe 2025\/26\)/g, '');
      const sicons = (phone ? `<a class="sact" href="tel:${esc(phone)}" aria-label="Anrufen bei ${esc(s.label)}" title="${esc(hours ? 'Sekretariat: ' + hours : 'Anrufen')}">${tel}</a>` : '') + (email ? `<a class="sact" href="mailto:${esc(email)}" aria-label="E-Mail an ${esc(s.label)}" title="E-Mail">${mailIcon}</a>` : '');
      return `<div class="srow ${selected ? 'is-selected' : ''}"><button type="button" class="smain" data-select="${s.index}" aria-pressed="${selected}"><span class="select-mark" aria-hidden="true">${selected ? '✓' : ''}</span><span class="txt">${sui.k ? '' : `<span class="k">${esc(s.kommune)}</span>`}<span class="nm">${esc(s.label)}</span><span class="ad">${esc(s.address)}</span></span></button>${sicons ? `<span class="sicons">${sicons}</span>` : ''}</div>`;
    }).join('') : '<p class="sempty">Keine Schule gefunden.</p>';
    const n = sui.selected.size;
    $('schoolSelection').hidden = !n;
    $('selectionCount').textContent = `${n} ${n === 1 ? 'Schule' : 'Schulen'} ausgewählt`;
    $('createRoute').textContent = `Route erstellen (${n})`;
  }
  $('chips').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; sui.k = b.dataset.k; try { localStorage.setItem('cc-kommune', sui.k); } catch {} renderSchools(); });
  $('schoolQ').addEventListener('input', () => { sui.q = $('schoolQ').value; renderSchools(); });
  $('slist').addEventListener('click', e => {
    const m = e.target.closest('[data-select]'); if (!m) return;
    const i = Number(m.dataset.select);
    if (sui.selected.has(i)) sui.selected.delete(i); else sui.selected.add(i);
    renderSchools();
  });
  $('createRoute').addEventListener('click', () => {
    const selected = [...sui.selected];
    if (!selected.length) return;
    let added = 0;
    selected.forEach(i => { if (CC.addSchool(i, 'pickup').ok) added++; });
    sui.selected.clear(); renderSchools(); show('home'); try { window.scrollTo(0, 0); } catch {}
    say(`${added} ${added === 1 ? 'Schule' : 'Schulen'} zur Route hinzugefügt.`, 'ok');
  });
  renderSchools();

  const startLabel = () => { const o = CC.START_OPTIONS.find(x => x[0] === CC.state.prefs.start); return CC.state.prefs.start === 'custom' ? (CC.state.prefs.custom || 'Eigene Adresse') : (o ? o[1] : 'Aktueller Standort'); };
  function render() {
    const route = CC.state.route, n = route.length;
    $('cnt').textContent = n ? `${n} Stopp${n === 1 ? '' : 's'}` : '';
    $('home').classList.toggle('has-route', n > 0); $('bar').hidden = ui.view !== 'home' || !n;
    $('routeList').innerHTML = n ? route.map((s, i) => {
      const devices = (s.devices || []).map(d => `<span class="dev">${esc(d.name || 'Gerät')} (${esc(d.assetTag || 'ohne Asset Tag')})${d.incidents && d.incidents.length ? ' · ' + d.incidents.map(x => esc(x.incidentReference || x.incidentId)).join(', ') : ''}</span>`).join('');
      const compactStop = s.type === 'pickup' || s.type === 'jamf';
      const controls = compactStop
        ? `<button type="button" class="ic rm school-remove" data-act="rm" data-i="${i}" aria-label="Aus Route entfernen">×</button>`
        : `<button type="button" class="ic" data-act="up" data-i="${i}" aria-label="Nach oben">↑</button><button type="button" class="ic" data-act="down" data-i="${i}" aria-label="Nach unten">↓</button><button type="button" class="ic" data-act="done" data-i="${i}" aria-label="Erledigt umschalten">${s.done ? '↶' : '✓'}</button><button type="button" class="ic rm" data-act="rm" data-i="${i}" aria-label="Entfernen">×</button>`;
      const noteLabel = s.type === 'jamf' ? 'Notiz zum Standort' : 'Notiz zur Schule';
      const noteOpen = (s.note && String(s.note).trim()) || ui.notes.has(s.id);
      const note = !compactStop ? '' : noteOpen ? `<label class="stop-note"><textarea rows="1" maxlength="400" data-note="${i}" placeholder="${s.type === 'jamf' ? 'Notiz zum Standort' : 'Notiz zur Schule'}" aria-label="${s.type === 'jamf' ? 'Notiz zum Standort' : 'Notiz zur Schule'}">${esc(s.note || '')}</textarea></label>` : `<button type="button" class="note-add" data-act="note" data-i="${i}" aria-label="${noteLabel} hinzufügen"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>Notiz</button>`;
      const incidentDevices = (s.devices || []).filter(d => Array.isArray(d.incidents) && d.incidents.length);
      const inventoryDevices = (s.devices || []).filter(d => !Array.isArray(d.incidents) || !d.incidents.length);
      const type = s.type === 'pickup'
        ? '<span class="tag g">Schule</span>'
        : s.type === 'jamf'
          ? `${inventoryDevices.length ? '<span class="tag">Bestand</span>' : ''}${incidentDevices.length ? '<span class="tag">Vorfall</span>' : ''}${inventoryDevices.length || incidentDevices.length ? '' : '<span class="tag">Bestand</span>'}`
          : `<span class="tag">${esc(CC.typeLabel(s.type))}</span>`;
      return `<div class="stop ${compactStop ? 'school-stop ' : ''}${s.done ? 'done' : ''}"><span class="num">${i + 1}</span><div class="txt"><span class="nm">${esc(s.name)}</span><span class="ad">${esc(s.address || 'Keine Adresse hinterlegt')}</span>${devices}${note}</div>${type}<span class="acts ${compactStop ? 'school-acts' : ''}">${controls}</span></div>`;
    }).join('') + `<div class="return-stop"><span aria-hidden="true">↩</span><span>Rückfahrt zum Ausgangspunkt: ${esc(startLabel())}</span></div>` : '<p class="empty">Noch keine Stopps. Wähle oben einen Weg.</p>';
    $('tools').hidden = !n;
    document.querySelectorAll('.maps button').forEach(b => b.disabled = !n);
    $('startLbl').textContent = startLabel();
    const se = $('startEdit'); se.hidden = !ui.startOpen; $('startBtn').setAttribute('aria-expanded', String(ui.startOpen));
    $('startBtn').textContent = ui.startOpen ? 'Fertig' : 'Ändern';
    if (ui.startOpen) {
      const cur = CC.state.prefs.start, sub = { current: 'Per GPS vom Gerät', custom: 'Straße, PLZ, Ort eingeben' };
      se.innerHTML = CC.START_OPTIONS.map(o => `<button type="button" class="sopt" role="radio" aria-checked="${cur === o[0]}" data-start="${esc(o[0])}"><span class="radio"></span><span><b>${esc(o[1])}</b>${sub[o[0]] ? `<small>${sub[o[0]]}</small>` : ''}</span></button>`).join('')
        + (cur === 'custom' ? `<input class="cc-input" id="startCustom" placeholder="Straße Nr., PLZ Ort" value="${esc(CC.state.prefs.custom)}" style="min-height:50px" autocomplete="street-address">` : '');
    }
    const lg = $('legs'); lg.hidden = !ui.legs;
    if (ui.legs) lg.innerHTML = ui.legs.map((l, i) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">Etappe ${i + 1}/${ui.legs.length}: Stopp ${l.from}–${l.to}${l.returnsHome ? ' · Rückfahrt zum Ausgangspunkt' : ''} ↗</a>`).join('');
  }
  async function openMaps(kind) {
    try {
      const returnTo = CC.startAddress() || await CC.getCurrentCoordinates();
      const legs = CC.mapsLegs(kind, { returnTo });
      if (legs.length === 1) { window.location.assign(legs[0].url); return; }
      ui.legs = legs; render(); say('Die Route passt nicht in einen Karten-Link. Öffne die Etappen nacheinander.', 'info');
    } catch (e) { say(e.message, 'error'); }
  }
  async function act(e) {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act, i = Number(b.dataset.i);
    if (a === 'up') CC.moveStop(i, -1); else if (a === 'down') CC.moveStop(i, 1);
    else if (a === 'done') CC.toggleDone(i); else if (a === 'rm') CC.removeStop(i);
    else if (a === 'sort') { const r = CC.sortRoute(); say(r.message, r.ok ? 'ok' : 'error'); }
    else if (a === 'pdf') { const r = CC.exportPdf(); say(r.message, r.ok ? 'ok' : 'error'); }
    else if (a === 'share') { const r = await CC.shareRoute(); say(r.message, r.ok ? 'ok' : 'error'); }
    else if (a === 'note') { const st = CC.state.route[i]; if (st) { ui.notes.add(st.id); render(); const f = document.querySelector(`[data-note="${i}"]`); if (f) f.focus(); } }
    else if (a === 'cal') exportIcs();
    else if (a === 'clear') { CC.clearRoute(); say('Route gelöscht.', 'ok'); }
    else if (a === 'apple' || a === 'google') openMaps(a);
  }
  // ---- Termin-Export: sofort .ics (jetzt, heute) ----
  function exportIcs() {
    const stops = CC.state.route.filter(x => !x.done);
    if (!stops.length) return say('Es gibt keine offenen Stopps.', 'error');
    const pad = n => String(n).padStart(2, '0');
    const utc = d => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
    const esc2 = t => String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
    const fold = l => { const o = []; while (l.length > 73) { o.push(l.slice(0, 73)); l = ' ' + l.slice(73); } o.push(l); return o.join('\r\n'); };
    const start = new Date(), end = new Date(start.getTime() + 2 * 3600000);
    const title = `Campus Cruiser: ${stops.length} ${stops.length === 1 ? 'Stopp' : 'Stopps'}`;
    const desc = stops.map((x, i) => `${i + 1}. ${x.name} – ${x.address}${x.note ? ' (' + x.note + ')' : ''}`).join('\n');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Campus Cruiser//DE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
      'UID:cc-' + Date.now() + '@campus-cruiser', 'DTSTAMP:' + utc(start), 'DTSTART:' + utc(start), 'DTEND:' + utc(end),
      'SUMMARY:' + esc2(title), 'LOCATION:' + esc2(stops[0].address || ''), 'DESCRIPTION:' + esc2(desc), 'END:VEVENT', 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'campus-cruiser-tour.ics'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000); say('Termin erstellt. Öffne die Datei, um ihn zu speichern.', 'ok');
  }
  $('home').addEventListener('click', act); $('bar').addEventListener('click', act);
  $('routeList').addEventListener('input', e => {
    const field = e.target.closest('[data-note]'); if (!field) return;
    CC.setStopNote(Number(field.dataset.note), field.value);
  });
  $('startBtn').addEventListener('click', () => { ui.startOpen = !ui.startOpen; render(); });
  $('startEdit').addEventListener('click', e => {
    const b = e.target.closest('[data-start]'); if (!b) return;
    const v = b.dataset.start; CC.setStart(v);
    if (v !== 'custom') { ui.startOpen = false; render(); } else { const f = $('startCustom'); if (f) f.focus(); }
  });
  $('startEdit').addEventListener('change', e => { if (e.target.id === 'startCustom') CC.setStart('custom', e.target.value); });
  CC.on(() => { ui.legs = null; render(); });

  /* Übergabe aus der Jamf-Seite in dieses bereits geöffnete Fenster (kein zweiter Tab, keine neue Anmeldung). */
  try { window.name = 'campus-cruiser'; } catch {}
  function takeIncidents(payload) { CC.setPending(payload); show('incidents'); }
  window.addEventListener('message', e => {
    let host = ''; try { const u = new URL(e.origin); if (u.protocol !== 'https:') return; host = u.hostname; } catch { return; }
    if (!/\.(jamfcloud|itascloud)\.com$/i.test(host)) return;
    const m = e.data;
    if (!m || m.type !== 'cc-incidents' || !Array.isArray(m.d) || !m.d.length || m.d.length > 5000) return;
    const data = [];
    for (const x of m.d) {
      if (!Array.isArray(x) || typeof x[0] !== 'string' || !/^[A-Za-z0-9._:-]{1,200}$/.test(x[0])) return;
      data.push({ deviceUDID: x[0], incidentId: x[1], incidentReference: String(x[2] ?? '').slice(0, 100), incidentStatus: 'open' });
    }
    try { localStorage.setItem('cc-jamf-origin', e.origin); } catch {}
    takeIncidents({ data });
    try { e.source.postMessage({ type: 'cc-incidents-ack', n: data.length }, e.origin); } catch {}
  });
  window.addEventListener('hashchange', () => {
    try { const p = CC.readHandoff(); if (p) takeIncidents(p); } catch (err) { say('Incident-Übergabe fehlgeschlagen: ' + (err.message || err), 'error'); }
  });

  render();
  try { const p = CC.readHandoff(); if (p) { CC.setPending(p); show('incidents'); } }
  catch (e) { say('Incident-Übergabe fehlgeschlagen: ' + (e.message || e), 'error'); }
})();
