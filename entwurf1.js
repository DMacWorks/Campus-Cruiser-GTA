/* Campus Cruiser – Variante 1: Einstieg über Karten */
(() => {
  'use strict';
  const CC = window.CC, esc = CC.esc, $ = id => document.getElementById(id);
  const ui = { view: 'home', legs: null, startOpen: false };
  const TITLES = { school: 'Schule wählen', asset: 'Asset Tag eingeben', incidents: 'Incidents übernehmen' };
  function say(text, type) { const m = $('msg'); m.textContent = text || ''; m.className = 'msg ' + (type || 'info'); m.hidden = !text; }

  const asset = CCFlows.createAsset({ el: $('assetBox'), ownInput: true, say, onAdded: () => show('home') });
  const inc = CCFlows.createIncidents({ el: $('incBox'), say, helperHref: 'jamf-incidents-helper.html', onDone: () => show('home') });

  function show(v) {
    ui.view = v;
    $('home').hidden = v !== 'home'; $('panel').hidden = v === 'home';
    $('bar').hidden = v !== 'home';
    for (const [k, id] of [['school', 'pSchool'], ['asset', 'pAsset'], ['incidents', 'pInc']]) $(id).hidden = v !== k;
    if (v !== 'home') { say(''); $('ptitle').textContent = TITLES[v]; if (v === 'asset') { asset.render(); asset.focus(); } if (v === 'incidents') inc.render(); }
    try { window.scrollTo(0, 0); } catch {}
  }
  document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => show(b.dataset.open)));
  $('back').addEventListener('click', () => { say(''); show('home'); });

  $('schoolSel').innerHTML = CC.schools.map((s, i) => `<option value="${i}">${esc(s.name)}</option>`).join('');
  const addSchool = t => { const r = CC.addSchool(Number($('schoolSel').value), t); say(r.message, r.ok ? 'ok' : 'error'); if (r.ok) show('home'); };
  $('addPickup').addEventListener('click', () => addSchool('pickup'));
  $('addDelivery').addEventListener('click', () => addSchool('delivery'));

  const startLabel = () => { const o = CC.START_OPTIONS.find(x => x[0] === CC.state.prefs.start); return CC.state.prefs.start === 'custom' ? (CC.state.prefs.custom || 'Eigene Adresse') : (o ? o[1] : 'Aktueller Standort'); };
  function render() {
    const route = CC.state.route, n = route.length;
    $('cnt').textContent = n ? `${n} Stopp${n === 1 ? '' : 's'}` : '';
    $('routeList').innerHTML = n ? route.map((s, i) => `<div class="stop ${s.done ? 'done' : ''}"><span class="num">${i + 1}</span><span class="txt"><span class="nm">${esc(s.name)}</span><span class="ad">${esc(s.address || 'Keine Adresse hinterlegt')}</span>${(s.devices || []).map(d => `<span class="dev">${esc(d.name || 'Gerät')} (${esc(d.assetTag || 'ohne Asset Tag')})${d.incidents && d.incidents.length ? ' · ' + d.incidents.map(x => esc(x.incidentReference || x.incidentId)).join(', ') : ''}</span>`).join('')}</span><span class="tag ${s.type === 'jamf' ? 'g' : ''}">${esc(CC.typeLabel(s.type))}</span>
      <span class="acts"><button type="button" class="ic" data-act="up" data-i="${i}" aria-label="Nach oben">↑</button><button type="button" class="ic" data-act="down" data-i="${i}" aria-label="Nach unten">↓</button><button type="button" class="ic" data-act="done" data-i="${i}" aria-label="Erledigt umschalten">${s.done ? '↶' : '✓'}</button><button type="button" class="ic rm" data-act="rm" data-i="${i}" aria-label="Entfernen">×</button></span></div>`).join('') : '<p class="empty">Noch keine Stopps. Wähle oben einen Weg.</p>';
    $('tools').hidden = !n;
    document.querySelectorAll('.maps button').forEach(b => b.disabled = !n);
    $('startLbl').textContent = startLabel();
    const se = $('startEdit'); se.hidden = !ui.startOpen;
    if (ui.startOpen) se.innerHTML = `<select id="startSel" aria-label="Startpunkt">${CC.START_OPTIONS.map(o => `<option value="${esc(o[0])}" ${CC.state.prefs.start === o[0] ? 'selected' : ''}>${esc(o[1])}</option>`).join('')}</select>${CC.state.prefs.start === 'custom' ? `<input class="cc-input" id="startCustom" placeholder="Straße, PLZ, Ort" value="${esc(CC.state.prefs.custom)}">` : ''}`;
    const lg = $('legs'); lg.hidden = !ui.legs;
    if (ui.legs) lg.innerHTML = ui.legs.map((l, i) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">Etappe ${i + 1}/${ui.legs.length}: Stopp ${l.from}–${l.to} ↗</a>`).join('');
  }
  function openMaps(kind) {
    try {
      const legs = CC.mapsLegs(kind);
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
    else if (a === 'csv') { const r = CC.exportCsv(); say(r.message, r.ok ? 'ok' : 'error'); }
    else if (a === 'share') { const r = await CC.shareRoute(); say(r.message, r.ok ? 'ok' : 'error'); }
    else if (a === 'clear') { CC.clearRoute(); say('Route geleert.', 'ok'); }
    else if (a === 'apple' || a === 'google') openMaps(a);
  }
  $('home').addEventListener('click', act); $('bar').addEventListener('click', act);
  $('startBtn').addEventListener('click', () => { ui.startOpen = !ui.startOpen; render(); });
  $('startEdit').addEventListener('change', e => {
    if (e.target.id === 'startSel') CC.setStart(e.target.value);
    if (e.target.id === 'startCustom') CC.setStart('custom', e.target.value);
  });
  CC.on(() => { ui.legs = null; render(); });

  render();
  try { const p = CC.readHandoff(); if (p) { CC.setPending(p); show('incidents'); } }
  catch (e) { say('Incident-Übergabe fehlgeschlagen: ' + (e.message || e), 'error'); }
})();
