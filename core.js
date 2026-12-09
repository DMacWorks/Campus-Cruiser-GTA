/* Campus Cruiser – gemeinsamer Kern (Route, Karten, Jamf). Keine DOM-Oberfläche. */
(() => {
  'use strict';
  const schools = [{"itas": "446", "name": "Adolf-Clarenbach-Schule", "address": "Clarenbachplatz 1, 41462 Neuss"}, {"itas": "452", "name": "Albert-Schweitzer-Schule", "address": "Tulpenstr. 66, 41466 Neuss"}, {"itas": "491", "name": "Alexander-v.-Humboldt-Gymnasium", "address": "Bergheimer Str. 233, 41464 Neuss"}, {"itas": "432", "name": "Burgunderschule", "address": "Burgunderstr. 1, 41462 Neuss"}, {"itas": "473", "name": "Comenius-Schule", "address": "Weberstr. 90a, 41464 Neuss"}, {"itas": "447", "name": "Die Brücke", "address": "Weißenberger Weg 151, 41462 Neuss"}, {"itas": "4471", "name": "Die Brücke Dep", "address": "Heerderstr. 69, 41460 Neuss"}, {"itas": "434", "name": "Dreikönigenschule", "address": "Im Hammfelddamm 2a, 41460 Neuss"}, {"itas": "448", "name": "Friedrich-von-Bodelschwingh-Schule", "address": "Weberstr. 49, 41464 Neuss"}, {"itas": "484", "name": "Ganztagsrealschule Norf", "address": "Feuerbachweg, 41469 Neuss"}, {"itas": "454", "name": "Gebrüder-Grimm-Schule", "address": "Harfferstr. 9-11, 41469 Neuss"}, {"itas": "496", "name": "Gesamtschule an der Erft", "address": "Aurinstr. 59, 41466 Neuss"}, {"itas": "4961", "name": "Gesamtschule an der Erft Dep", "address": "Am Lindenplatz 29, 41466 Neuss"}, {"itas": "497", "name": "Gesamtschule Nordstadt", "address": "Leostr. 37, 41462 Neuss"}, {"itas": "4971", "name": "Gesamtschule Nordstadt Dep", "address": "Kaarster. 14, 41462 Neuss"}, {"itas": "498", "name": "Gesamtschule Norf", "address": "Feuerbachweg 29, 41469 Neuss"}, {"itas": "459", "name": "Geschwister-Scholl-Grundschule", "address": "Ruhrstr. 38, 41469 Neuss"}, {"itas": "436", "name": "Görresschule", "address": "Konrad-Adenauer-Ring 67, 41464 Neuss"}, {"itas": "453", "name": "Grundschule Allerheiligen", "address": "Am Henselsgraben 15, 41470 Neuss"}, {"itas": "494", "name": "Gymnasium Norf", "address": "Eichenallee 8, 41469 Neuss"}, {"itas": "476", "name": "Herbert-Karrenberg-Schule", "address": "Neusser Weyhe 20, 41462 Neuss"}, {"itas": "495", "name": "Janusz-Korczak-Gesamtschule", "address": "Platz am Niedertor 6, 41460 Neuss"}, {"itas": "4951", "name": "Janusz-Korczak-Gesamtschule Dep", "address": "Schwannstr. 39, 41460 Neuss"}, {"itas": "444", "name": "Karl-Kreiner-Schule", "address": "Gladbacherstr. 60, 41462 Neuss"}, {"itas": "440", "name": "Kreuzschule", "address": "Sternstr. 43-45, 41460 Neuss"}, {"itas": "430", "name": "Kyburg", "address": "Maximilian-Kolbe-Str. 14, 41466 Neuss"}, {"itas": "441", "name": "Leoschule", "address": "Am Kivitzbusch 30, 41462 Neuss"}, {"itas": "493", "name": "Marie-Curie-Gymnasium", "address": "Jostenallee 49-51, 41462 Neuss"}, {"itas": "4931", "name": "Marie-Curie-Gymnasium Dep", "address": "Annostr. 30, 41462 Neuss"}, {"itas": "449", "name": "Martin-Luther-Schule", "address": "Sternstr. 45, 41460 Neuss"}, {"itas": "455", "name": "Martinus-Schule Holzheim", "address": "Martinstr. 19-21, 41472 Neuss"}, {"itas": "462", "name": "Maximilian-Kolbe-Schule", "address": "Bergheimer Str. 213, 41464 Neuss"}, {"itas": "443", "name": "Münsterschule", "address": "Hafenstr. 29, 41460 Neuss"}, {"itas": "492", "name": "Nelly-Sachs-Gymnasium", "address": "Eichendorffstr. 65, 41464 Neuss"}, {"itas": "437", "name": "Pestalozzischule", "address": "Pestalozzistr. 2, 41468 Neuss"}, {"itas": "489", "name": "Quirinus-Gymnasium", "address": "Sternstr. 49, 41460 Neuss"}, {"itas": "486", "name": "Realschule Holzheim", "address": "Reuschenbergerstr. 28a, 41472 Neuss"}, {"itas": "", "name": "Rita-Süssmuth-Realschule", "address": "Gnadentaler Allee 36a, 41468 Neuss"}, {"itas": "483", "name": "Realschule Südstadt", "address": "Weberstr. 90, 41464 Neuss"}, {"itas": "457", "name": "Richard-Schirrman-Schule", "address": "Hoistener Schulstr. 13-15, 41469 Neuss"}, {"itas": "472", "name": "Sekundarschule Neuss", "address": "Gnadentaler Allee 36a, 41468 Neuss"}, {"itas": "458", "name": "St.-Andreas-Schule", "address": "Norfer Schulstr. 13, 41469 Neuss"}, {"itas": "438", "name": "St.-Hubertus-Schule", "address": "Aurinstr. 57, 41466 Neuss"}, {"itas": "439", "name": "St.-Konrad-Schule", "address": "Löhrerstr. 7, 41468 Neuss"}, {"itas": "442", "name": "St.-Martinus-Schule", "address": "Rheinfährstr. 161, 41468 Neuss"}, {"itas": "456", "name": "St.-Stephanus-Schule", "address": "Birkhofstr. 26, 41472 Neuss"}, {"itas": "460", "name": "St.Peter-Schule", "address": "Rosellener Schulstr. 9, 41470 Neuss"}, {"itas": "488", "name": "Theodor-Schwann-Kolleg", "address": "Lahnstr. 2-4, 41469 Neuss"}, {"itas": "499", "name": "VHS Neuss", "address": "Brückstraße 1, 41460 Neuss"}];
  const routeKey = 'itk-neuss-route-v2';
  const prefsKey = 'itk-neuss-route-settings-v1';
  const state = { route: [], prefs: { start: 'current', custom: '' }, password: '', authed: false, locations: [], pending: null };
  const subs = [];
  const emit = () => { subs.forEach(f => { try { f(); } catch (e) { console.error(e); } }); };
  const on = f => { subs.push(f); };
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const res = (ok, message, extra) => Object.assign({ ok, message }, extra || {});
  const typeLabel = t => t === 'pickup' ? 'Abholung' : t === 'jamf' ? 'Geräte' : 'Lieferung';
  const START_OPTIONS = [['current', 'Aktueller Standort'], ['Hamfelddamm 4, 41469 Neuss', 'ITK Rheinland · Hamfelddamm 4'], ['custom', 'Eigene Adresse …']];

  /* ---------- Speicher ---------- */
  function load() {
    try { const saved = JSON.parse(localStorage.getItem(routeKey) || '[]'); if (Array.isArray(saved)) state.route = saved; } catch {}
    try { state.prefs = Object.assign({}, state.prefs, JSON.parse(localStorage.getItem(prefsKey) || '{}')); } catch {}
  }
  function persist() { try { localStorage.setItem(routeKey, JSON.stringify(state.route)); } catch {} }
  function savePrefs() { try { localStorage.setItem(prefsKey, JSON.stringify(state.prefs)); } catch {} }
  function setStart(start, custom) {
    state.prefs = { start, custom: custom ?? state.prefs.custom };
    savePrefs(); emit();
  }
  function startAddress() {
    const p = state.prefs;
    if (p.start === 'custom') return String(p.custom || '').trim();
    if (p.start !== 'current') return p.start;
    return '';
  }

  /* ---------- Route ---------- */
  function normalize(s) { return String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function findSchools(q) {
    const n = normalize(q).trim();
    return schools.map((s, i) => Object.assign({ index: i }, s))
      .filter(s => !n || normalize(s.name).includes(n) || normalize(s.address).includes(n) || String(s.itas || '').includes(n));
  }
  function addSchool(index, type) {
    const school = schools[Number(index)];
    if (!school) return res(false, 'Die ausgewählte Schule wurde nicht gefunden.');
    state.route.push({ id: 'school-' + Date.now() + '-' + Math.random().toString(16).slice(2), name: school.name, address: school.address, itas: school.itas || '', type, done: false });
    persist(); emit();
    return res(true, `${typeLabel(type)} für ${school.name} hinzugefügt.`);
  }
  function removeStop(i) { if (!state.route[i]) return; state.route.splice(i, 1); persist(); emit(); }
  function moveStop(i, delta) {
    const j = i + delta;
    if (!state.route[i] || j < 0 || j >= state.route.length) return;
    [state.route[i], state.route[j]] = [state.route[j], state.route[i]];
    persist(); emit();
  }
  function toggleDone(i) { if (!state.route[i]) return; state.route[i].done = !state.route[i].done; persist(); emit(); }
  function moveToFront(i) {
    const first = state.route.findIndex(s => !s.done);
    if (!state.route[i] || first < 0 || i === first) return;
    const [stop] = state.route.splice(i, 1);
    state.route.splice(first, 0, stop);
    persist(); emit();
  }
  function clearRoute() { state.route = []; persist(); emit(); }
  const zipOf = a => { const m = String(a || '').match(/\b(\d{5})\b/); return m ? Number(m[1]) : null; };
  function sortRoute() {
    const done = state.route.filter(s => s.done), open = state.route.filter(s => !s.done);
    if (open.length < 2) return res(false, 'Zum Sortieren werden mindestens zwei offene Stopps benötigt.');
    const dec = open.map(s => ({ s, zip: zipOf(s.address) }));
    if (dec.every(x => x.zip === null)) return res(false, 'In den Adressen wurden keine Postleitzahlen gefunden.');
    let cursor = (done.length ? zipOf(done[done.length - 1].address) : null) ?? zipOf(startAddress()) ?? dec[0].zip;
    if (cursor === null) cursor = dec.find(x => x.zip !== null).zip;
    const pending = dec.slice(), ordered = [];
    while (pending.length) {
      let best = 0, bestDelta = Infinity;
      for (let i = 0; i < pending.length; i++) {
        const z = pending[i].zip, delta = z === null ? Infinity : Math.abs(z - cursor);
        if (delta < bestDelta) { best = i; bestDelta = delta; }
      }
      const next = pending.splice(best, 1)[0]; ordered.push(next);
      if (next.zip !== null) cursor = next.zip;
    }
    state.route = [...done, ...ordered.map(x => x.s)];
    persist(); emit();
    return res(true, 'Stopps anhand ihrer Postleitzahlen näherungsweise sortiert.');
  }

  /* ---------- Karten ---------- */
  const MAPS_LEG_SIZE = { apple: 15, google: 10 };
  function legUrl(kind, origin, destination, via) {
    if (kind === 'apple') {
      const p = new URLSearchParams();
      if (origin) p.set('source', origin);
      p.set('destination', destination); p.set('mode', 'driving');
      via.forEach(w => p.append('waypoint', w));
      return 'https://maps.apple.com/directions?' + p.toString();
    }
    const p = new URLSearchParams({ api: '1', travelmode: 'driving', destination });
    if (origin) p.set('origin', origin);
    if (via.length) p.set('waypoints', via.join('|'));
    return 'https://www.google.com/maps/dir/?' + p.toString();
  }
  function mapsLegs(kind, opts) {
    const only = opts && opts.onlyOpen;
    const stops = state.route.filter(s => !only || !s.done).map(s => s.address).filter(Boolean);
    if (!state.route.length) throw new Error('Füge zuerst mindestens einen Stopp zur Route hinzu.');
    if (!stops.length) throw new Error(only ? 'Es gibt keine offenen Stopps mehr.' : 'Die Stopps enthalten keine verwendbaren Adressen.');
    const size = MAPS_LEG_SIZE[kind], legs = [];
    let origin = (opts && opts.fromCurrent) ? '' : startAddress();
    for (let i = 0; i < stops.length; i += size) {
      const chunk = stops.slice(i, i + size), dest = chunk[chunk.length - 1];
      legs.push({ url: legUrl(kind, origin, dest, chunk.slice(0, -1)), from: i + 1, to: i + chunk.length });
      origin = dest;
    }
    return legs;
  }
  const singleUrl = (kind, address) => legUrl(kind, '', address, []);
  function mapsUrl(kind) { return mapsLegs(kind)[0].url; }

  /* ---------- Export ---------- */
  function exportCsv() {
    if (!state.route.length) return res(false, 'Es gibt noch keine Stopps zum Exportieren.');
    const quote = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
    const rows = [['Reihenfolge', 'Status', 'Typ', 'Standort/Schule', 'Adresse', 'Location ID', 'Gerät', 'Asset Tag', 'Benutzer', 'Incident-Referenzen', 'ITaS']];
    state.route.forEach((s, i) => {
      const base = [i + 1, s.done ? 'Erledigt' : 'Offen', typeLabel(s.type), s.name, s.address, s.locationId || ''];
      if (s.devices && s.devices.length) s.devices.forEach(d => rows.push([...base, d.name, d.assetTag, d.owner, (d.incidents || []).map(x => x.incidentReference || x.incidentId).join(', '), s.itas || '']));
      else rows.push([...base, '', '', '', '', s.itas || '']);
    });
    const csv = '﻿' + rows.map(r => r.map(quote).join(';')).join('\r\n');
    try {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' }), url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = 'Schulroute_Neuss_' + new Date().toISOString().slice(0, 10) + '.csv'; a.style.display = 'none';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500);
      return res(true, 'CSV-Export gestartet. Falls Safari nachfragt, bestätige den Download.');
    } catch (e) { return res(false, 'CSV konnte nicht erstellt werden: ' + e.message); }
  }
  async function shareRoute() {
    if (!state.route.length) return res(false, 'Es gibt noch keine Route zum Teilen.');
    const text = state.route.map((s, i) => `${i + 1}. ${typeLabel(s.type)}: ${s.name} — ${s.address}`).join('\n');
    let url = ''; try { url = mapsUrl('apple'); } catch {}
    try {
      if (navigator.share) { await navigator.share({ title: 'Schulroute Neuss', text, url }); return res(true, 'Teilen geöffnet.'); }
      if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text + (url ? '\n\nApple Karten: ' + url : '')); return res(true, 'Routenliste wurde in die Zwischenablage kopiert.'); }
      window.prompt('Route kopieren:', text + (url ? '\n\nApple Karten: ' + url : '')); return res(true, '');
    } catch (e) { return e.name === 'AbortError' ? res(true, '') : res(false, 'Teilen nicht möglich: ' + (e.message || 'Safari hat die Aktion verhindert.')); }
  }

  /* ---------- Jamf über den Zwischenserver ---------- */
  function apiUrl(path) {
    const base = String(window.JAMF_API_BASE_URL || '').trim();
    if (!base) throw new Error('Die Backend-Adresse fehlt in config.js.');
    return new URL(path.replace(/^\/+/, ''), base.replace(/\/+$/, '') + '/').href;
  }
  function authHeader() { const bytes = new TextEncoder().encode('planner:' + state.password); let bin = ''; bytes.forEach(b => bin += String.fromCharCode(b)); return 'Basic ' + btoa(bin); }
  async function jamfFetch(path) {
    let response;
    try { response = await fetch(apiUrl(path), { method: 'GET', headers: { Authorization: authHeader(), Accept: 'application/json' } }); }
    catch (e) { throw new Error('Backend nicht erreichbar. Prüfe Internetverbindung, Backend-Adresse und CORS. (' + e.message + ')'); }
    const raw = await response.text(); let data;
    try { data = raw ? JSON.parse(raw) : {}; } catch { throw new Error(`Backend-Antwort ist kein JSON (HTTP ${response.status}).`); }
    if (!response.ok) throw new Error(data.error || `Backend meldet HTTP ${response.status}.`);
    if (!data || typeof data !== 'object') throw new Error('Backend hat eine unerwartete Antwort geliefert.');
    return data;
  }
  const listOf = d => Array.isArray(d) ? d : (Array.isArray(d && d.items) ? d.items : Array.isArray(d && d.data) ? d.data : []);
  function ownerObj(d) { const o = d.owner ?? d.user ?? d.username; return Array.isArray(o) ? (o[0] || {}) : (typeof o === 'object' && o ? o : { username: o || '' }); }
  function ownerName(d) { const o = ownerObj(d); return [o.firstName, o.lastName].filter(Boolean).join(' ') || o.name || o.username || d.username || ''; }
  const addressOf = loc => [loc.street, loc.streetNumber, [loc.postalCode, loc.city].filter(Boolean).join(' '), loc.country || 'Deutschland'].filter(Boolean).join(', ');
  const locationOf = id => state.locations.find(x => String(x.id) === String(id));

  async function login(password) {
    state.password = String(password || '');
    if (!state.password) { state.authed = false; throw new Error('Bitte das App-Passwort eingeben.'); }
    try { state.locations = listOf(await jamfFetch('/api/jamf/locations')); state.authed = true; }
    catch (e) { state.password = ''; state.locations = []; state.authed = false; emit(); throw e; }
    emit();
    return res(true, 'Angemeldet.');
  }
  function logout() { state.password = ''; state.authed = false; state.locations = []; state.pending = null; emit(); }

  async function searchAssets(term) {
    const t = String(term || '').trim();
    if (!state.authed) throw new Error('Bitte zuerst anmelden.');
    if (t.length < 2) throw new Error('Bitte mindestens 2 Zeichen des Asset Tags eingeben.');
    const data = await jamfFetch('/api/jamf/devices?assettag=' + encodeURIComponent(t));
    const needle = t.toLowerCase();
    return listOf(data).filter(d => String(d.assetTag ?? d.asset_tag ?? '').toLowerCase().includes(needle));
  }
  const deviceId = d => String(d.id ?? d.UDID ?? d.udid ?? '');
  function addDevices(devices) {
    if (!devices.length) return res(false, 'Bitte mindestens ein Gerät auswählen.');
    const buckets = new Map(); let unassigned = 0;
    devices.forEach(d => { const id = String(d.locationId ?? (d.location && d.location.id) ?? ''); if (!id) { unassigned++; return; } if (!buckets.has(id)) buckets.set(id, []); buckets.get(id).push(d); });
    let added = 0; const missing = [];
    for (const [id, devs] of buckets) {
      const loc = locationOf(id);
      if (!loc || !loc.city || !loc.postalCode) { missing.push(id); continue; }
      const data = devs.map(d => ({ name: d.name || '', assetTag: d.assetTag ?? d.asset_tag ?? '', owner: ownerName(d) }));
      const existing = state.route.find(s => String(s.locationId ?? '') === id);
      if (existing) { const have = new Set((existing.devices || []).map(d => String(d.assetTag))); existing.devices = [...(existing.devices || []), ...data.filter(d => !have.has(String(d.assetTag)))]; }
      else state.route.push({ id: 'jamf-location-' + id, locationId: id, name: loc.name || `Standort ${id}`, address: addressOf(loc), latitude: loc.latitude, longitude: loc.longitude, type: 'jamf', done: false, devices: data });
      added++;
    }
    persist(); emit();
    const details = [unassigned ? `${unassigned} Gerät${unassigned === 1 ? '' : 'e'} ohne Location ID` : null, missing.length ? `keine vollständige Adresse für Location ID ${missing.join(', ')}` : null].filter(Boolean).join('; ');
    return res(added > 0, `${added} Standort${added === 1 ? '' : 'e'} zur Route hinzugefügt.${details ? ' ' + details + '.' : ''}`, { added });
  }

  /* ---------- Incidents ---------- */
  async function fetchDevicesByUdid(udids, onProgress) {
    const found = new Map(); let next = 0, done = 0, lastError = '';
    const worker = async () => {
      while (next < udids.length) {
        const udid = udids[next++];
        try { const d = listOf(await jamfFetch('/api/jamf/devices/' + encodeURIComponent(udid)))[0]; if (d) found.set(udid, d); } catch (e) { lastError = e.message; }
        done++; if (onProgress) onProgress(done, udids.length);
      }
    };
    await Promise.all(Array.from({ length: Math.min(5, udids.length) }, worker));
    return { found, lastError };
  }
  async function importIncidents(payload, onProgress) {
    if (!state.authed) throw new Error('Bitte zuerst anmelden.');
    const incidents = Array.isArray(payload) ? payload : payload && payload.data;
    if (!Array.isArray(incidents)) return res(false, 'In den Incident-Daten fehlt eine Liste im Feld „data“.');
    const open = incidents.filter(x => String(x.incidentStatus || '').toLowerCase() === 'open');
    if (!open.length) return res(false, 'Die Incident-Daten enthalten keine offenen Incidents.');
    const udids = [...new Set(open.map(x => String(x.deviceUDID || '')).filter(Boolean))];
    const { found, lastError } = await fetchDevicesByUdid(udids, onProgress);
    if (udids.length && !found.size) return res(false, `Keines der ${udids.length} Incident-Geräte konnte in Jamf abgefragt werden.${lastError ? ' Letzter Fehler: ' + lastError : ''}`);
    const byLocation = new Map(); let unmatched = 0, missingLocation = 0;
    for (const incident of open) {
      const udid = String(incident.deviceUDID || ''), device = found.get(udid);
      if (!device) { unmatched++; continue; }
      const locationId = String(device.locationId ?? (device.location && device.location.id) ?? '');
      if (!locationId) { missingLocation++; continue; }
      const location = locationOf(locationId);
      if (!location || !location.city || !location.postalCode) { missingLocation++; continue; }
      if (!byLocation.has(locationId)) byLocation.set(locationId, { location, devices: new Map() });
      const bucket = byLocation.get(locationId), key = String(device.id ?? udid);
      if (!bucket.devices.has(key)) bucket.devices.set(key, { name: device.name || incident.deviceName || 'Gerät', assetTag: device.assetTag || '', owner: ownerName(device), incidents: [] });
      const item = bucket.devices.get(key);
      if (!item.incidents.some(x => String(x.incidentId) === String(incident.incidentId))) item.incidents.push({ incidentId: incident.incidentId, incidentReference: incident.incidentReference, typeName: incident.typeName, opened: incident.incidentDateOpened });
    }
    let added = 0;
    for (const [locationId, bucket] of byLocation) {
      const loc = bucket.location, incoming = [...bucket.devices.values()], existing = state.route.find(s => String(s.locationId ?? '') === locationId);
      if (existing) {
        existing.devices = existing.devices || [];
        for (const d of incoming) {
          const cur = existing.devices.find(x => String(x.assetTag || x.name) === String(d.assetTag || d.name));
          if (!cur) { existing.devices.push(d); continue; }
          cur.incidents = [...(cur.incidents || []), ...d.incidents.filter(x => !(cur.incidents || []).some(y => String(y.incidentId) === String(x.incidentId)))];
        }
      } else state.route.push({ id: 'incident-location-' + locationId, locationId, name: loc.name || `Standort ${locationId}`, address: addressOf(loc), latitude: loc.latitude, longitude: loc.longitude, type: 'jamf', done: false, devices: incoming });
      added++;
    }
    if (!added) return res(false, `Keine Standorte zugeordnet: ${unmatched} Gerät(e) nicht in Jamf gefunden, ${missingLocation} ohne vollständige Standortadresse.`);
    persist(); emit();
    if (state.route.filter(s => !s.done).length > 1) sortRoute();
    return res(true, `${open.length} offene Incidents auf ${added} Standort${added === 1 ? '' : 'e'} verteilt und näherungsweise sortiert.${unmatched || missingLocation ? ` Nicht zugeordnet: ${unmatched} Gerät(e), ${missingLocation} Standort(e).` : ''}`, { added });
  }
  function setPending(payload) { state.pending = payload; emit(); }
  function pendingCount() { const p = state.pending, a = Array.isArray(p) ? p : p && p.data; return Array.isArray(a) ? a.length : 0; }
  async function importPending(onProgress) {
    const p = state.pending;
    if (!p) return res(false, 'Es liegen keine übergebenen Incidents vor.');
    const r = await importIncidents(p, onProgress);
    state.pending = null; emit();
    return r;
  }
  function readHandoff() {
    const handoff = new URLSearchParams(location.hash.slice(1)).get('jamfImport');
    if (!handoff) return null;
    history.replaceState(null, '', location.pathname + location.search);
    const [codec, encoded] = handoff.split('.', 2);
    if (!codec || !encoded) throw new Error('Die Incident-Übergabe ist unvollständig.');
    if (codec !== 'j') throw new Error('Unbekanntes Format der Incident-Übergabe.');
    const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - encoded.length % 4) % 4);
    const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    const compact = JSON.parse(new TextDecoder().decode(bytes));
    const payload = Array.isArray(compact.d) ? { data: compact.d.map(([udid, id, reference]) => ({ deviceUDID: udid, incidentId: id, incidentReference: reference, incidentStatus: 'open' })) } : compact;
    if (!Array.isArray(payload.data)) throw new Error('Die übergebenen Incidents enthalten keine Datenliste.');
    return payload;
  }

  load();
  window.CC = {
    state, schools, START_OPTIONS, on, esc, typeLabel, startAddress, setStart,
    findSchools, addSchool, removeStop, moveStop, toggleDone, moveToFront, clearRoute, sortRoute,
    mapsLegs, singleUrl, mapsUrl, exportCsv, shareRoute,
    login, logout, isAuthed: () => state.authed, searchAssets, addDevices, deviceId, ownerName, locationOf,
    importIncidents, importPending, setPending, pendingCount, readHandoff
  };
})();
