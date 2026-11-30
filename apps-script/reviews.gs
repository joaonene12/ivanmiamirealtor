/**
 * Ivan Resciniti — client reviews API (Google Apps Script web app).
 *
 * Sheet "Reviews", row 1 headers:
 *   Timestamp | Name | Rating | Review | DealType | Lang | Permission | Hidden
 *
 * doPost  → saves a review submitted from the website (JSON sent as text/plain).
 * doGet   → returns visible reviews (Hidden empty), newest first, with count + average.
 *
 * To hide a review from the website, type anything in its "Hidden" cell.
 * See SETUP.md for deployment steps.
 */

const SHEET_NAME = 'Reviews';
const HEADERS = ['Timestamp', 'Name', 'Rating', 'Review', 'DealType', 'Lang', 'Permission', 'Hidden'];
const DEAL_TYPES = ['bought', 'sold', 'rented', 'invested'];
const LANGS = ['en', 'es', 'it'];
const RATE_LIMIT_PER_HOUR = 10;
const MIN_FILL_MS = 4000;

// ── Website submits a review ─────────────────────────────────────
function doPost(e) {
  let data;
  try {
    data = JSON.parse((e && e.postData && e.postData.contents) || '');
  } catch (err) {
    return json_({ ok: false, error: 'bad_request' });
  }
  if (!data || typeof data !== 'object') return json_({ ok: false, error: 'bad_request' });

  // Honeypot filled → a bot. Pretend it worked, save nothing.
  if (String(data.website || '').trim() !== '') return json_({ ok: true });

  const error = validate_(data);
  if (error) return json_({ ok: false, error: error });

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(5000);
  } catch (err) {
    return json_({ ok: false, error: 'busy' });
  }
  try {
    // Global limit: at most RATE_LIMIT_PER_HOUR saved reviews per clock hour.
    const cache = CacheService.getScriptCache();
    const key = 'reviews_rl_' + Math.floor(Date.now() / 3600000);
    const used = Number(cache.get(key) || 0);
    if (used >= RATE_LIMIT_PER_HOUR) return json_({ ok: false, error: 'rate_limited' });

    const lang = LANGS.indexOf(data.lang) >= 0 ? data.lang : 'en';
    getSheet_().appendRow([
      new Date(),
      safe_(clean_(data.name)),
      Number(data.rating),
      safe_(clean_(data.review)),
      data.dealType,
      lang,
      true,
      ''
    ]);
    cache.put(key, String(used + 1), 3700);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: 'server' });
  } finally {
    lock.releaseLock();
  }
}

// ── Website reads reviews ─────────────────────────────────────────
function doGet() {
  try {
    const rows = getSheet_().getDataRange().getValues().slice(1);
    const reviews = rows
      .filter(function (r) {
        const hidden = String(r[7] == null ? '' : r[7]).trim();
        const permission = r[6] === true || String(r[6]).toUpperCase() === 'TRUE';
        return hidden === '' && permission && r[0] && r[1] && r[3];
      })
      .map(function (r) {
        const d = r[0] instanceof Date ? r[0] : new Date(r[0]);
        const rating = Math.min(5, Math.max(1, Math.round(Number(r[2]) || 0)));
        return {
          t: d.getTime(),
          name: shortName_(unsafe_(String(r[1]))),
          rating: rating,
          review: unsafe_(String(r[3])),
          dealType: DEAL_TYPES.indexOf(r[4]) >= 0 ? r[4] : '',
          lang: LANGS.indexOf(r[5]) >= 0 ? r[5] : 'en',
          month: d.getMonth() + 1,
          year: d.getFullYear()
        };
      })
      .sort(function (a, b) { return b.t - a.t; })
      .map(function (r) { delete r.t; return r; });

    const sum = reviews.reduce(function (s, r) { return s + r.rating; }, 0);
    const average = reviews.length ? Math.round((sum / reviews.length) * 10) / 10 : 0;
    return json_({ ok: true, count: reviews.length, average: average, reviews: reviews });
  } catch (err) {
    return json_({ ok: false, error: 'server' });
  }
}

// ── Helpers ───────────────────────────────────────────────────────
function validate_(d) {
  const name = clean_(d.name);
  if (name.length < 2 || name.length > 60) return 'name';
  const rating = Number(d.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return 'rating';
  const review = clean_(d.review);
  if (review.length < 20 || review.length > 1000) return 'review';
  if (DEAL_TYPES.indexOf(d.dealType) < 0) return 'deal_type';
  if (d.permission !== true) return 'permission';
  const elapsed = Number(d.elapsedMs);
  if (!isFinite(elapsed) || elapsed < MIN_FILL_MS) return 'too_fast';
  return null;
}

// Trim and drop control characters (keeps normal line breaks in reviews).
function clean_(v) {
  return String(v == null ? '' : v)
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
    .trim();
}

// Prevent formula injection: values starting with = + - @ are stored as text.
function safe_(v) {
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
function unsafe_(v) {
  return /^'[=+\-@]/.test(v) ? v.slice(1) : v;
}

// "Maria Gonzalez Perez" → "Maria P."   ·   "Maria" → "Maria"
function shortName_(full) {
  const parts = String(full).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '';
  if (parts.length === 1) return parts[0];
  return parts[0] + ' ' + parts[parts.length - 1].charAt(0).toUpperCase() + '.';
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
