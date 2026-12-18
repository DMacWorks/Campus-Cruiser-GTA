import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { timingSafeEqual } from 'node:crypto';

const root = path.dirname(fileURLToPath(import.meta.url));

// Load local secrets from .env; never commit that file.
try {
  const envText = await readFile(path.join(root, '.env'), 'utf8');
  for (const line of envText.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^(["'])(.*)\1$/, '$2');
  }
} catch {}

const port = Number(process.env.PORT || 8787);
const host = process.env.HOST || '127.0.0.1';
const jamfBase = process.env.JAMF_BASE_URL || '';
const networkId = process.env.JAMF_NETWORK_ID || '';
const apiKey = process.env.JAMF_API_KEY || '';
const appPassword = process.env.APP_PASSWORD || '';
const corsAllowedOrigin = process.env.CORS_ALLOWED_ORIGIN || '';

function send(res, status, body, type = 'application/json; charset=utf-8', extraHeaders = {}) {
  res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...extraHeaders });
  res.end(type.startsWith('application/json') ? JSON.stringify(body) : body);
}
// Fehler, deren Text bewusst an die Oberfläche gehen darf. Alles andere wird
// nur im Server-Log protokolliert und dem Browser generisch gemeldet.
const pub = msg => Object.assign(new Error(msg), { expose: true });

// Schutz gegen Passwort-Raten: nach zu vielen Fehlversuchen pro Adresse kurz sperren.
const MAX_FAILS = 8, FAIL_WINDOW_MS = 10 * 60 * 1000, LOCK_MS = 15 * 60 * 1000;
const attempts = new Map();
const clientIp = req => String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || 'unbekannt';
function lockedFor(ip) {
  const a = attempts.get(ip);
  return a && a.lockedUntil > Date.now() ? Math.ceil((a.lockedUntil - Date.now()) / 1000) : 0;
}
function registerFail(ip) {
  const now = Date.now(); let a = attempts.get(ip);
  if (!a || now - a.first > FAIL_WINDOW_MS) a = { first: now, count: 0, lockedUntil: 0 };
  a.count++; if (a.count >= MAX_FAILS) { a.lockedUntil = now + LOCK_MS; a.count = 0; a.first = now; }
  attempts.set(ip, a);
}
setInterval(() => { const now = Date.now(); for (const [ip, a] of attempts) if (a.lockedUntil < now && now - a.first > FAIL_WINDOW_MS) attempts.delete(ip); }, 60_000).unref();

function corsHeaders(req) {
  const origin = req.headers.origin;
  if (!origin) return {};
  if (!corsAllowedOrigin || origin !== corsAllowedOrigin) return null;
  return {
    'access-control-allow-origin': corsAllowedOrigin,
    'access-control-allow-methods': 'GET, OPTIONS',
    'access-control-allow-headers': 'Authorization, Content-Type',
    'access-control-max-age': '600',
    'vary': 'Origin'
  };
}
function authorized(req) {
  if (!appPassword) return false;
  const header = req.headers.authorization || '';
  if (!header.startsWith('Basic ')) return false;
  let decoded;
  try { decoded = Buffer.from(header.slice(6), 'base64').toString('utf8'); } catch { return false; }
  const pass = decoded.slice(decoded.indexOf(':') + 1);
  const a = Buffer.from(pass), b = Buffer.from(appPassword);
  return a.length === b.length && timingSafeEqual(a, b);
}
function unwrap(payload, candidates) {
  if (Array.isArray(payload)) return payload;
  for (const key of candidates) if (Array.isArray(payload?.[key])) return payload[key];
  return [];
}
function ownerSummary(owner) {
  const user = Array.isArray(owner) ? owner[0] : owner;
  if (!user) return null;
  if (typeof user === 'string' || typeof user === 'number') return { id: String(user), name: String(user), username: '' };
  const name = [user.firstName, user.lastName].filter(Boolean).join(' ') || user.name || user.username || '';
  return { id: String(user.id ?? ''), name, username: user.username || '' };
}
function normalize(resource, payload) {
  if (resource === 'devices') {
    const listed = unwrap(payload, ['devices']);
    const records = listed.length ? listed : (payload?.device && typeof payload.device === 'object' ? [payload.device] : []);
    return records.map(d => ({
    id: String(d.UDID ?? d.udid ?? d.id ?? d.assetTag ?? ''),
    name: d.name || d.deviceName || '',
    assetTag: d.assetTag || d.asset_tag || '',
    serialNumber: d.serialNumber ?? d.serial_number ?? d.serialnumber ?? d.serial ?? d.SerialNumber ?? '',
    note: d.note ?? d.notes ?? d.description ?? d.deviceNote ?? d.deviceNotes ?? d.comments ?? d.comment ?? '',
    locationId: String(d.locationId ?? d.location_id ?? ''),
    owner: ownerSummary(d.owner ?? d.user ?? d.ownerName),
    groups: d.groups || d.deviceGroups || d.groupIds || d.deviceGroupIds || []
    }));
  }
  if (resource === 'locations') return unwrap(payload, ['locations']).map(x => ({
    id: String(x.id ?? x.locationId ?? ''), name: x.name || '', street: x.street || x.address || '',
    streetNumber: x.streetNumber || '', postalCode: x.postalCode || '', city: x.city || '', country: x.country || 'Deutschland',
    latitude: x.latitude ?? x.lat ?? null, longitude: x.longitude ?? x.lon ?? x.lng ?? null
  }));
  if (resource === 'device-groups') return unwrap(payload, ['DeviceGroups', 'deviceGroups', 'groups']).map(x => ({
    id: String(x.id ?? ''), name: x.name || '', locationId: String(x.locationId ?? ''), members: x.members ?? null
  }));
  return [];
}
const apiResources = {
  devices: '/devices?inTrash=false&includeApps=false',
  locations: '/locations/',
  'device-groups': '/devices/groups',
};
// Jamf has no notes search parameter. Build a short-lived device index with
// supported location filters; no group or owner scans are used.
let locationDeviceCache = { expiresAt: 0, devices: [] };
let locationDevicePromise = null;
function textOfNotes(d) {
  return [d.note, d.notes, d.description, d.deviceNote, d.deviceNotes, d.comments, d.comment]
    .flatMap(v => Array.isArray(v) ? v : [v])
    .map(v => typeof v === 'object' && v ? [v.text, v.note, v.name].filter(Boolean).join(' ') : v)
    .filter(v => typeof v === 'string' || typeof v === 'number').join(' ');
}
async function devicesFromLocations() {
  if (locationDeviceCache.expiresAt > Date.now()) return locationDeviceCache.devices;
  if (locationDevicePromise) return locationDevicePromise;
  locationDevicePromise = (async () => {
    const locations = await jamf('locations');
    const ids = [...new Set(locations.map(loc => String(loc.id || '').trim()).filter(id => id.length >= 2))];
    if (!ids.length) throw new Error('Jamf hat keine durchsuchbaren Standorte geliefert.');
    const devices = new Map(); let next = 0; const failures = [];
    const worker = async () => {
      while (next < ids.length) {
        const id = ids[next++];
        try {
          const list = await jamf('devices', { location: id });
          for (const d of list) devices.set(d.id || `${d.assetTag}|${d.name}|${d.locationId}`, d);
        } catch (e) { failures.push(e); }
      }
    };
    await Promise.all(Array.from({ length: Math.min(8, ids.length) }, worker));
    if (!devices.size && failures.length) throw new Error(`Jamf konnte keine Geräte über Standortfilter laden. ${failures[0].message}`);
    const result = [...devices.values()];
    if (!failures.length) locationDeviceCache = { expiresAt: Date.now() + 10 * 60 * 1000, devices: result };
    return result;
  })();
  try { return await locationDevicePromise; }
  finally { locationDevicePromise = null; }
}
async function searchDevices(term) {
  const query = String(term || '').trim();
  if (query.length < 2) throw pub('Bitte mindestens 2 Zeichen eingeben.');
  const needle = query.toLocaleLowerCase('de');
  // Asset tags have a direct Jamf filter, so return those without waiting for
  // the location index.
  const byAssetTag = await jamf('devices', { assettag: query });
  const tagMatches = byAssetTag.filter(d => String(d.assetTag || '').toLocaleLowerCase('de').includes(needle));
  if (tagMatches.length) return tagMatches;
  const [byName, indexed] = await Promise.all([
    jamf('devices', { name: query }),
    devicesFromLocations()
  ]);
  const devices = new Map();
  [...byName, ...indexed].forEach(d => devices.set(d.id || `${d.assetTag}|${d.name}|${d.locationId}`, d));
  return [...devices.values()].filter(d => [d.name, d.assetTag, textOfNotes(d)].filter(Boolean).join(' ').toLocaleLowerCase('de').includes(needle));
}
async function jamfDevice(udid) {
  if (!jamfBase || !networkId || !apiKey) throw pub('Jamf-Zugangsdaten fehlen auf dem Server.');
  let base;
  try { base = new URL(jamfBase); } catch { throw new Error('JAMF_BASE_URL ist ungültig.'); }
  if (base.protocol !== 'https:' || !base.hostname.endsWith('.jamfcloud.com')) throw new Error('JAMF_BASE_URL muss die HTTPS-Adresse deines Jamf-School-Tenants sein.');
  const basePath = base.pathname.replace(/\/+$/, '');
  const alternatePath = /(?:^|\/)api$/i.test(basePath) ? basePath.replace(/\/api$/i, '') : `${basePath}/api`;
  const candidateBases = [...new Set([basePath, alternatePath])];
  const auth = Buffer.from(`${networkId}:${apiKey}`).toString('base64');
  let lastReply = '';
  for (const candidateBase of candidateBases) {
    const prefix = candidateBase ? `${candidateBase}/` : '/';
    const url = new URL(`${prefix}devices/${encodeURIComponent(udid)}`, base.origin);
    url.searchParams.set('includeApps', 'false');
    const response = await fetch(url, { headers: { authorization: `Basic ${auth}`, accept: 'application/json' }, signal: AbortSignal.timeout(30_000) });
    const text = await response.text();
    const contentType = response.headers.get('content-type') || 'kein Content-Type';
    let data;
    try { data = JSON.parse(text); } catch {}
    if (response.ok && data !== undefined) return normalize('devices', data);
    lastReply = `GET ${url.pathname}: HTTP ${response.status}, ${contentType}`;
    if (response.status === 401 || response.status === 403) { console.error('Jamf verweigert den Geräteabruf:', lastReply); throw pub('Jamf verweigert den Zugriff. Prüfe den API-Schlüssel und die Leserechte (Details im Server-Log).'); };
  }
  throw new Error(`Jamf konnte das Incident-Gerät nicht abrufen (${lastReply}).`);
}
async function readJson(req) {
  let data = ''; for await (const chunk of req) { data += chunk; if (data.length > 100_000) throw pub('Request zu groß'); }
  return JSON.parse(data || '{}');
}
async function jamf(resource, filters = {}) {
  if (resource === 'devices' && filters.search) return searchDevices(filters.search);
  if (!jamfBase || !networkId || !apiKey) throw pub('Jamf-Zugangsdaten fehlen auf dem Server.');
  let base;
  try { base = new URL(jamfBase); } catch { throw new Error('JAMF_BASE_URL ist ungültig.'); }
  if (base.protocol !== 'https:' || !base.hostname.endsWith('.jamfcloud.com')) throw new Error('JAMF_BASE_URL muss die HTTPS-Adresse deines Jamf-School-Tenants sein.');
  const relativePath = apiResources[resource].replace(/^\/+/, '');
  const basePath = base.pathname.replace(/\/+$/, '');
  // Jamf's help page uses a base ending in /api, while the interactive API
  // reference also shows tenant-root paths. Try both using GET only.
  const alternatePath = /(?:^|\/)api$/i.test(basePath) ? basePath.replace(/\/api$/i, '') : `${basePath}/api`;
  const candidateBases = [...new Set([basePath, alternatePath])];
  const auth = Buffer.from(`${networkId}:${apiKey}`).toString('base64');
  let lastReply = '';
  for (const candidateBase of candidateBases) {
    const prefix = candidateBase ? `${candidateBase}/` : '/';
    const url = new URL(`${prefix}${relativePath}`, base.origin);
    if (resource === 'devices') {
      for (const key of ['owner', 'location', 'name', 'assettag', 'groups']) {
        const value = String(filters[key] || '').trim();
        if (value && value.length <= 200) url.searchParams.set(key, value);
      }
    }
    const response = await fetch(url, { headers: { authorization: `Basic ${auth}`, accept: 'application/json' }, signal: AbortSignal.timeout(30_000) });
    const text = await response.text();
    const contentType = response.headers.get('content-type') || 'kein Content-Type';
    let data;
    try { data = JSON.parse(text); } catch {}
    if (response.ok && data !== undefined) return normalize(resource, data);
    lastReply = `GET ${url.pathname}: HTTP ${response.status}, ${contentType}${response.url !== url.href ? `, Weiterleitung auf ${new URL(response.url).pathname}` : ''}`;
    if (response.status === 401 || response.status === 403) {
      { console.error('Jamf verweigert den Zugriff:', lastReply); throw pub('Jamf verweigert den Zugriff. Prüfe den API-Schlüssel und die Leserechte (Details im Server-Log).'); };
    }
  }
  throw new Error(`Jamf lieferte auf beiden API-Pfaden kein JSON (${lastReply}). Prüfe unter Organization > Settings > API die angezeigte Basis-URL und dass der API-Schlüssel für GET freigeschaltet ist.`);
}


const server = http.createServer(async (req, res) => {
  let requestCorsHeaders = {};
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    if (url.pathname.startsWith('/api/')) {
      const cors = corsHeaders(req);
      if (cors === null) return send(res, 403, { error: 'CORS-Quelle nicht freigeschaltet.' });
      requestCorsHeaders = cors;
      if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
      const ip = clientIp(req), wait = lockedFor(ip);
      if (wait) return send(res, 429, { error: `Zu viele Fehlversuche. Bitte in ${Math.ceil(wait / 60)} Min. erneut versuchen.` }, 'application/json; charset=utf-8', { ...cors, 'retry-after': String(wait) });
      if (!authorized(req)) {
        if (appPassword && req.headers.authorization) registerFail(ip);
        return send(res, appPassword ? 401 : 503, { error: appPassword ? 'Bitte App-Passwort eingeben.' : 'APP_PASSWORD ist nicht konfiguriert.' }, 'application/json; charset=utf-8', cors);
      }
      if (req.method === 'GET' && url.pathname === '/api/status') return send(res, 200, { jamfConfigured: !!(jamfBase && networkId && apiKey) }, 'application/json; charset=utf-8', cors);
      const deviceMatch = url.pathname.match(/^\/api\/jamf\/devices\/([^/]+)$/);
      if (req.method === 'GET' && deviceMatch) {
        const udid = decodeURIComponent(deviceMatch[1]);
        if (!/^[A-Za-z0-9._:-]{1,200}$/.test(udid)) return send(res, 400, { error: 'Ungültige Geräte-UDID.' }, 'application/json; charset=utf-8', cors);
        return send(res, 200, { items: await jamfDevice(udid) }, 'application/json; charset=utf-8', cors);
      }
      const match = url.pathname.match(/^\/api\/jamf\/(devices|locations|device-groups)$/);
      if (req.method === 'GET' && match) return send(res, 200, { items: await jamf(match[1], Object.fromEntries(url.searchParams)) }, 'application/json; charset=utf-8', cors);
      return send(res, 404, { error: 'API-Endpunkt nicht gefunden.' }, 'application/json; charset=utf-8', cors);
    }
    // Die Oberfläche liegt auf GitHub Pages. Dieser Server liefert nur die API aus
    // und gibt bewusst keine Dateien aus dem Projektordner heraus (z. B. .env).
    if (url.pathname === '/' && (req.method === 'GET' || req.method === 'HEAD')) return send(res, 200, 'Campus Cruiser API läuft.', 'text/plain; charset=utf-8');
    return send(res, 404, { error: 'Nicht gefunden.' });
  } catch (err) {
    console.error('Fehler bei', req.method, String(req.url).split('?')[0], '-', err?.message || err);
    send(res, 502, { error: err?.expose ? err.message : 'Die Anfrage an Jamf ist fehlgeschlagen. Details stehen im Server-Log.' }, 'application/json; charset=utf-8', requestCorsHeaders);
  }
});
server.listen(port, host, () => console.log(`Campus Cruiser API läuft auf http://${host}:${port}`));
