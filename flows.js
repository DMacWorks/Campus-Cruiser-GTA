/* Campus Cruiser – gemeinsame Abläufe (Asset-Tag-Suche, Incident-Übernahme) mit später Anmeldung. */
(() => {
  'use strict';
  const CC = window.CC, esc = CC.esc;
  let uid = 0;

  const loginForm = (ctx, hint, err, busy = false) =>
    `<form class="cc-login" data-form="login" novalidate>
      <div class="cc-row"><input aria-label="Passwort" class="cc-input cc-password" id="cc-pw-${ctx}" name="pw" type="password" autocomplete="current-password" placeholder="Passwort eingeben" ${busy ? 'disabled' : ''}><button type="submit" class="cc-btn cc-primary" ${busy ? 'disabled' : ''}>${busy ? '<span class="cc-spinner" aria-hidden="true"></span> Anmeldung läuft …' : 'Anmelden'}</button></div>
      <p class="cc-hint">${esc(hint)}</p>${err ? `<p class="cc-err" role="alert">${esc(err)}</p>` : ''}
    </form>`;

  /* ---------- Asset-Tag-Suche ---------- */
  function createAsset(opts) {
    const el = opts.el, say = opts.say || (() => {}), id = ++uid;
    const st = { step: 'idle', term: '', draft: null, results: [], selected: new Set(), err: '', busy: false, page: 1, controller: null };

    function render() {
      const cur = el.querySelector('[name=term]'); if (cur) st.draft = cur.value;
      const authed = CC.isAuthed();
      let h = '';
      if (opts.ownInput && authed) {
        h += `<form class="cc-search" data-form="search" novalidate>
          <label class="cc-label" for="cc-term-${id}">Geräte suchen</label>
          <div class="cc-row cc-search-row"><input class="cc-input" id="cc-term-${id}" name="term" value="${esc(st.draft ?? st.term)}" placeholder="Gerätename, Asset Tag oder Notiz" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="submit" class="cc-btn cc-primary" ${st.step === 'loading' ? 'disabled' : ''}>Suchen</button>${st.step === 'loading' ? '<button type="button" class="cc-btn cc-cancel" data-act="cancel-search">Abbrechen</button>' : ''}</div>
        </form>`;
      }
      if (!authed && (st.step === 'login' || opts.ownInput)) h += loginForm('a' + id, 'Das Passwort wird nur für diese Sitzung gespeichert.', st.err, st.busy);
      else if (st.step === 'loading') h += `<div class="cc-note cc-prog" role="status"><span>Suche nach „${esc(st.term)}“ in Namen, Asset Tags und Notizen …</span></div>`;
      else if (st.step === 'error') h += `<p class="cc-err" role="alert">${esc(st.err)}</p>`;
      else if (st.step === 'done') {
        const n = st.results.length;
        if (!n) h += `<p class="cc-note">Keine passenden Geräte gefunden.</p>`;
        else {
          const sel = st.selected.size, pageSize = 100, totalPages = Math.ceil(n / pageSize);
          st.page = Math.max(1, Math.min(st.page, totalPages));
          const first = (st.page - 1) * pageSize, shown = st.results.slice(first, first + pageSize);
          const pageNumbers = [...new Set([1, ...Array.from({ length: 5 }, (_, i) => st.page + i - 2).filter(p => p > 1 && p < totalPages), totalPages])];
          let lastPage = 0;
          const pageButtons = pageNumbers.map(p => { const gap = lastPage && p > lastPage + 1 ? '<span class="cc-page-gap" aria-hidden="true">…</span>' : ''; lastPage = p; return gap + `<button type="button" class="cc-page ${p === st.page ? 'is-current' : ''}" data-act="page" data-page="${p}" aria-label="Seite ${p}" ${p === st.page ? 'aria-current="page"' : ''}>${p}</button>`; }).join('');
          const pager = totalPages > 1 ? `<nav class="cc-pager" aria-label="Suchergebnisseiten"><button type="button" class="cc-page" data-act="page" data-page="${st.page - 1}" aria-label="Vorherige Seite" ${st.page === 1 ? 'disabled' : ''}>‹</button>${pageButtons}<button type="button" class="cc-page" data-act="page" data-page="${st.page + 1}" aria-label="Nächste Seite" ${st.page === totalPages ? 'disabled' : ''}>›</button></nav><p class="cc-page-info">Seite ${st.page} von ${totalPages}</p>` : '';
          const pageSelected = shown.length > 0 && shown.every(d => st.selected.has(CC.deviceId(d)));
          h += `<div class="cc-selrow"><span class="cc-hint" style="margin:0">${n} Gerät${n === 1 ? '' : 'e'} gefunden · Seite ${st.page} von ${totalPages}</span><button type="button" class="cc-link" data-act="all">${pageSelected ? 'Markierung auf dieser Seite aufheben' : 'Alle auf dieser Seite auswählen'}</button></div>
          <div class="cc-devlist">${shown.map(d => {
            const did = CC.deviceId(d), loc = CC.locationOf(d.locationId);
            const note = [d.note, d.notes, d.description, d.deviceNote, d.deviceNotes, d.comment, d.comments].flatMap(v => Array.isArray(v) ? v : [v]).map(v => typeof v === 'object' && v ? [v.text, v.note, v.name].filter(Boolean).join(' ') : v).filter(v => typeof v === 'string' || typeof v === 'number').join(' ');
            return `<label class="cc-dev"><input type="checkbox" data-act="toggle" data-id="${esc(did)}" ${st.selected.has(did) ? 'checked' : ''}><span><span class="cc-dev-title">${esc(d.name || 'Gerät ohne Namen')} · ${esc(d.assetTag || 'Kein Asset Tag')}</span><span class="cc-dev-meta">${esc(CC.ownerName(d) || 'Ohne Benutzer')} · ${esc(loc ? loc.name : (d.locationId ? 'Location ID ' + d.locationId : 'Kein Standort'))}${note ? ' · Notiz: ' + esc(note) : ''}</span></span></label>`;
          }).join('')}</div>${pager}${sel ? `<div class="school-selection cc-device-selection" role="status" aria-live="polite"><span>${sel} Gerät${sel === 1 ? '' : 'e'} ausgewählt</span><button type="button" class="cc-btn cc-primary" data-act="add">Zur Route hinzufügen</button></div>` : ''}`;
        }
      }
      el.innerHTML = h;
    }
    function focus() { const f = el.querySelector('[name=term]') || el.querySelector('[name=pw]'); if (f) try { f.focus(); } catch {} }

    async function run(term) {
      const t = String(term || '').trim();
      st.term = t; st.draft = t; st.selected.clear(); st.results = []; st.page = 1;
      if (!CC.isAuthed()) { st.step = 'login'; st.err = ''; render(); focus(); return; }
      if (t.length < 2) { st.step = 'error'; st.err = 'Bitte mindestens 2 Zeichen eingeben.'; render(); return; }
      st.step = 'loading'; const controller = new AbortController(); st.controller = controller; render();
      try {
        st.results = await CC.searchAssets(t, { signal: controller.signal });
        if (st.results.length === 1) st.selected.add(CC.deviceId(st.results[0]));
        st.step = 'done';
      } catch (e) {
        if (e.name === 'AbortError') { st.step = 'idle'; say('Suche abgebrochen.', 'info'); }
        else { st.step = 'error'; st.err = e.message || 'Suche fehlgeschlagen.'; }
      } finally { if (st.controller === controller) st.controller = null; }
      render();
    }
    async function doLogin(pw) {
      if (st.busy) return; st.busy = true; st.err = ''; render();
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
      if (b.dataset.act === 'cancel-search') { if (st.controller) st.controller.abort(); return; }
      if (b.dataset.act === 'page') { st.page = Number(b.dataset.page); render(); return; }
      if (b.dataset.act === 'all') {
        const first = (st.page - 1) * 100, pageItems = st.results.slice(first, first + 100);
        const clearPage = pageItems.length > 0 && pageItems.every(d => st.selected.has(CC.deviceId(d)));
        pageItems.forEach(d => clearPage ? st.selected.delete(CC.deviceId(d)) : st.selected.add(CC.deviceId(d)));
        render();
      }
      if (b.dataset.act === 'add') {
        const r = CC.addDevices(st.results.filter(d => st.selected.has(CC.deviceId(d))));
        say(r.message, r.ok ? 'ok' : 'error');
        if (r.ok) { st.selected.clear(); render(); if (opts.onAdded) opts.onAdded(r); }
      }
    });
    render();
    return { render, run, reset, focus, step: () => st.step, term: () => st.term };
  }

  /* ---------- Lesezeichen für die Incident-Übergabe (direkt in der App) ---------- */
  const bookmarkletHref = () => {
    const plannerUrl = new URL('./', location.href).href;
    const source = String.raw`(async()=>{let target=null;function showBanner(message){const old=document.getElementById('cc-jamf-handoff-banner');if(old)old.remove();const box=document.createElement('div');box.id='cc-jamf-handoff-banner';box.setAttribute('role','status');box.style.cssText='position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:2147483647;width:calc(100% - 24px);max-width:760px;display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid #087a70;border-radius:12px;background:#f0faf8;color:#075e56;font:14px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;box-shadow:0 6px 24px #0003;';const text=document.createElement('span');text.textContent=message;text.style.flex='1';const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','Meldung schließen');close.style.cssText='flex:none;width:32px;height:32px;border:0;border-radius:50%;background:#dceeea;color:#075e56;font:700 22px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;cursor:pointer;';close.addEventListener('click',()=>box.remove());box.appendChild(text);box.appendChild(close);document.body.appendChild(box);}try{if(!/\.(jamfcloud|itascloud)\.com$/i.test(location.hostname)||!location.pathname.includes('incidents')){alert('Bitte zuerst die Jamf-Incidents-Seite öffnen und dort das Lesezeichen anklicken.');return;}const plannerUrl0='${plannerUrl}',plannerOrigin=new URL(plannerUrl0).origin;const hasOpener=!!(window.opener&&!window.opener.closed);if(!hasOpener)target=window.open('','campus-cruiser');showBanner('Vorfälle werden abgefragt …');const selectors=['meta[name="csrf-token"]','meta[name="_csrf"]','meta[name="X-CSRF-TOKEN"]','input[name="_csrf"]','input[name="csrf-token"]','input[name="csrfToken"]'];let token='';for(const s of selectors){const el=document.querySelector(s);if(el){token=el.content||el.value||'';if(token)break;}}if(!token){for(const k of ['csrfToken','CSRF_TOKEN','_csrf','csrf']){try{token=window[k]||'';if(typeof token==='object')token=token.token||token.value||'';if(token)break;}catch{}}}if(!token){const m=document.cookie.match(/(?:^|;\s*)(?:XSRF-TOKEN|CSRF-TOKEN|csrfToken)=([^;]+)/i);if(m)token=decodeURIComponent(m[1]);}if(!token)token=prompt('Jamf hat den CSRF-Token nicht automatisch gefunden. Füge den aktuellen X-CSRF-TOKEN aus der Safari-Netzwerkanfrage ein. Der Wert bleibt lokal in Safari.');if(!token){showBanner('Übergabe abgebrochen.');return;}const response=await fetch('/incidents/datasource.html',{method:'POST',credentials:'same-origin',headers:{'Accept':'application/json, text/javascript, */*; q=0.01','Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest','X-CSRF-TOKEN':token},body:'reference=&name=&serialnumber=&type=1&status=-1&dateFrom=&dateTo=&escape=true'});const raw=await response.text();let json;try{json=JSON.parse(raw)}catch{throw new Error('Jamf antwortete nicht mit JSON (HTTP '+response.status+'). Prüfe die Sitzung.')}if(!response.ok||json.success===false)throw new Error(json.message||('Jamf meldet HTTP '+response.status+'.'));if(!Array.isArray(json.data))throw new Error('In der Jamf-Antwort wurde kein data-Array gefunden.');const compact={d:json.data.filter(x=>String(x.incidentStatus||'').toLowerCase()==='open').map(x=>[String(x.deviceUDID||''),x.incidentId,x.incidentReference||'']).filter(x=>x[0])};if(!compact.d.length)throw new Error('Jamf hat keine offenen Incidents zurückgegeben.');const bytes=new TextEncoder().encode(JSON.stringify(compact));let binary='';for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));const encoded=btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');if(encoded.length>150000)throw new Error('Die Incident-Liste ist zu groß für die direkte Safari-Übergabe. Bitte Jamf Support um einen API-Endpunkt bitten.');const msg={type:'cc-incidents',d:compact.d};const deliver=w=>new Promise(res=>{let done=false,t=0;const fin=v=>{if(done)return;done=true;clearTimeout(t);removeEventListener('message',on);res(v)};const on=e=>{if(e.source===w&&e.data&&e.data.type==='cc-incidents-ack')fin(true)};t=setTimeout(()=>fin(false),900);addEventListener('message',on);try{w.postMessage(msg,plannerOrigin)}catch{fin(false)}});let ok=false,used=null;if(hasOpener){used=window.opener;ok=await deliver(used);}if(!ok){if(!target)target=window.open('','campus-cruiser');if(!target){showBanner('Safari hat den neuen Tab blockiert. Erlaube Pop-ups für Jamf und versuche es erneut.');return;}used=target;ok=await deliver(target);if(!ok)target.location.replace(plannerUrl0+'#jamfImport=j.'+encoded);}try{used.focus()}catch{}showBanner(compact.d.length+' offene Vorfälle wurden an Campus Cruiser übergeben. Wechsle zum Campus-Cruiser-Tab.');}catch(e){try{if(target&&!target.closed&&target.location.href==='about:blank')target.close()}catch{}showBanner('Direkte Übergabe fehlgeschlagen: '+(e.message||e));}})()`;
    return 'javascript:' + encodeURIComponent('void ' + source);
  };

  /* ---------- Incidents ---------- */
  function createIncidents(opts) {
    const el = opts.el, say = opts.say || (() => {}), id = ++uid;
    const st = { step: 'info', progress: '', result: null, err: '', busy: false, replaying: false, replayProgress: '' };
    const getOrigin = () => { let o = ''; try { o = localStorage.getItem('cc-jamf-origin') || ''; } catch {} return o || 'https://neuss.itascloud.com'; };
    const bmReady = () => { try { return localStorage.getItem('cc-bm-ready') === '1'; } catch { return false; } };
    const setBmReady = v => { try { v ? localStorage.setItem('cc-bm-ready', '1') : localStorage.removeItem('cc-bm-ready'); } catch {} };
    const ico = p => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
    const I_GRIP = ico('<path d="M5 9h14M5 15h14"/>'), I_BM = ico('<path d="M6 3h12v18l-6-4-6 4z"/>'), I_OPEN = ico('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'), I_COPY = ico('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>');
    const hostOf = () => { try { return new URL(getOrigin()).hostname; } catch { return getOrigin(); } };
    const okLine = () => CC.isAuthed() ? '<span class="cc-ok-pill">✓ Angemeldet</span>' : '';
    const setupHtml = () => `<div class="cc-howto">
      <div class="cc-step"><span class="cc-n">1</span><div class="cc-step-body"><b>Lesezeichen anlegen</b> <span class="cc-tag">einmalig</span>
        <div class="cc-actions"><a class="cc-btn cc-primary cc-bookmark" id="cc-bm-${id}" href="#" draggable="true" title="In die Lesezeichenleiste ziehen">${I_BM}<span>Campus Cruiser · Vorfälle</span></a></div>
        <p class="cc-hint" id="cc-bm-help-${id}">Ziehe diesen Button in die Lesezeichenleiste. Leiste einblenden: ⇧⌘B (Mac) · Strg+⇧+B (Windows).</p>
        <details class="cc-more"><summary>Ziehen klappt nicht?</summary>
          <p class="cc-hint">Kopiere die Adresse, lege mit ⌘D ein normales Lesezeichen an und ersetze dessen Adresse (Lesezeichen bearbeiten) durch den kopierten Text.</p>
          <div class="cc-actions"><button type="button" class="cc-btn" data-act="copy-bm">${I_COPY}<span>Adresse kopieren</span></button></div></details></div></div>
      <div class="cc-step"><span class="cc-n">2</span><div class="cc-step-body"><b>Jamf öffnen</b> und dort das Lesezeichen anklicken
        <div class="cc-actions"><button type="button" class="cc-btn" data-act="open-jamf">${I_OPEN}<span>Jamf Vorfälle öffnen</span></button><button type="button" class="cc-link" data-act="change-jamf" title="Jamf-Adresse ändern">${esc(hostOf())} · ändern</button></div></div></div>
      <div class="cc-step"><span class="cc-n">3</span><div class="cc-step-body">Die offenen Vorfälle landen hier in der Route. ${okLine()}
        <div class="cc-actions"><button type="button" class="cc-link" data-act="bm-done">Lesezeichen ist schon angelegt</button></div></div></div>
    </div>`;
    const readyHtml = () => `<div class="cc-howto cc-ready">
      <p class="cc-ready-t">Klicke in Jamf auf das Lesezeichen <b>„Campus Cruiser · Vorfälle“</b>. Die offenen Vorfälle landen hier in der Route. ${okLine()}</p>
      <div class="cc-actions"><button type="button" class="cc-btn cc-primary" data-act="open-jamf">${I_OPEN}<span>Jamf Vorfälle öffnen</span></button></div>
      <div class="cc-actions cc-small"><button type="button" class="cc-link" data-act="change-jamf" title="Jamf-Adresse ändern">${esc(hostOf())} · ändern</button><button type="button" class="cc-link" data-act="bm-reset">Lesezeichen neu einrichten</button></div>
    </div>`;
    const stepsHtml = () => bmReady() ? readyHtml() : setupHtml();

    function render() {
      const authed = CC.isAuthed(), n = CC.pendingCount();
      if (n || CC.lastIncidentMessage()) setBmReady(true);
      let h = '';
      if (st.replaying) h = `<p class="cc-note cc-prog" role="status">Vorfälle werden erneut hinzugefügt … ${esc(st.replayProgress)}</p>`;
      else if (st.step === 'importing' || (n && authed)) h = `<p class="cc-note cc-prog" role="status">${esc(st.progress || 'Vorfälle werden übernommen …')}</p>`;
      else if (n && !authed) h = `<p class="cc-note cc-ok" role="status">${n} ${n === 1 ? 'Vorfall' : 'Vorfälle'} empfangen. Nach der Anmeldung werden sie automatisch zur Route hinzugefügt.</p>` + loginForm('i' + id, 'Das Passwort wird nur für diese Sitzung gespeichert.', st.err, st.busy);
      else {
        if (st.step === 'done' && st.result && !st.result.ok) h += `<p class="cc-note cc-err" role="alert">${esc(st.result.message)}</p>`;
        h += stepsHtml();
        const replayMessage = CC.lastIncidentMessage();
        if (replayMessage) h += `<button type="button" class="msg ok incident-replay" data-act="repeat-incidents" ${st.replaying ? 'disabled' : ''}>${st.replaying ? 'Vorfälle werden erneut hinzugefügt … ' + esc(st.replayProgress) : esc(replayMessage)}</button>`;
      }
      el.innerHTML = h;
      const bm = el.querySelector('.cc-bookmark'); if (bm) bm.setAttribute('href', bookmarkletHref());
      if (n && authed && st.step !== 'importing') start();
    }
    async function start() {
      st.step = 'importing'; st.progress = ''; render();
      let r;
      try {
        r = await CC.importPending((done, total) => { st.progress = `Geräte der Vorfälle werden abgefragt … ${done}/${total}`; const p = el.querySelector('.cc-prog'); if (p) p.textContent = st.progress; });
      } catch (e) { r = { ok: false, message: e.message || 'Übernahme fehlgeschlagen.' }; }
      st.result = r; st.step = 'done'; render();
      say(r.message, r.ok ? 'ok' : 'error');
      if (r.ok && opts.onDone) opts.onDone(r);
    }
    async function doLogin(pw) {
      if (st.busy) return; st.busy = true; st.err = ''; render();
      try { await CC.login(pw); st.busy = false; render(); }
      catch (e) { st.busy = false; st.err = e.message || 'Anmeldung fehlgeschlagen.'; render(); const f = el.querySelector('[name=pw]'); if (f) try { f.focus(); } catch {} }
    }
    async function replay() {
      if (st.replaying) return;
      if (!CC.isAuthed()) { CC.setPending(CC.lastIncidentPayload()); render(); return; }
      st.replaying = true; st.replayProgress = ''; st.result = null; render();
      try {
        st.result = await CC.reimportIncidents((done, total) => { st.replayProgress = `${done}/${total}`; render(); });
      } catch (e) { st.result = { ok: false, message: e.message || 'Die Vorfälle konnten nicht erneut hinzugefügt werden.' }; }
      st.replaying = false; st.replayProgress = ''; st.step = 'done'; render();
      if (st.result.ok && opts.onDone) opts.onDone(st.result);
    }
    el.addEventListener('click', e => {
      if (e.target.closest('[data-act=repeat-incidents]')) { replay(); return; }
      if (e.target.closest('[data-act=bm-done]')) { setBmReady(true); render(); return; }
      if (e.target.closest('[data-act=bm-reset]')) { setBmReady(false); render(); return; }
      if (e.target.closest('[data-act=copy-bm]')) {
        const help = el.querySelector('[id^=cc-bm-help-]');
        navigator.clipboard.writeText(bookmarkletHref()).then(
          () => say('Adresse kopiert. Lege ein Lesezeichen an (⌘D) und füge sie dort als Adresse ein.', 'ok'),
          () => say('Kopieren wurde blockiert. Ziehe stattdessen den Button in die Lesezeichenleiste.', 'error'));
        return;
      }
      if (e.target.closest('[data-act=open-jamf],[data-act=change-jamf]')) {
        const change = !!e.target.closest('[data-act=change-jamf]');
        let origin = ''; try { origin = localStorage.getItem('cc-jamf-origin') || ''; } catch {}
        if (!origin) origin = 'https://neuss.itascloud.com';
        if (change) {
          const typed = prompt('Adresse deiner Jamf-School-Seite, z. B. https://neuss.itascloud.com', origin);
          if (!typed) return;
          try { const u = new URL(typed.trim()); if (u.protocol !== 'https:' || !/\.(jamfcloud|itascloud)\.com$/i.test(u.hostname)) throw 0; origin = u.origin; localStorage.setItem('cc-jamf-origin', origin); }
          catch { say('Bitte eine Adresse wie https://neuss.itascloud.com eingeben.', 'error'); return; }
          render(); return;
        }
        window.open(origin + '/incidents', 'cc-jamf');
        return;
      }
      if (e.target.closest('.cc-bookmark')) { e.preventDefault(); if (el.querySelector('[id^=cc-bm-help-]')) el.querySelector('[id^=cc-bm-help-]').textContent = 'Nicht hier anklicken: Ziehe den Link in die Favoritenleiste und klicke ihn dann auf der Jamf-Vorfälle-Seite.'; return; }
    });
    el.addEventListener('submit', e => {
      const f = e.target.closest('form'); if (!f) return; e.preventDefault();
      if (f.dataset.form === 'login') doLogin(f.elements.pw.value);
    });
    render();
    return { render };
  }

  window.CCFlows = { createAsset, createIncidents };
})();
