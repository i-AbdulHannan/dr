// Server side gate. The secret page content is only sent from here, after the unlock time.
// Change the time with the UNLOCK_AT env variable in Vercel if you ever need to.
const crypto = require('crypto');
const content = require('./_content.js');

const HASH = '102eb5f8fe82cf454509d88ef64141a399e0d1194727dfa6b2570852ac3f7baf'; // sha256 of "DDMMYYYY:last4"
const TEST_KEY_HASH = '27069585391b0c543c07a4a0d5a4b4ab6a87433fdb13441163b4c9d1a3ae64e1'; // owner only test mode, see README
const UNLOCK_AT = Date.parse(process.env.UNLOCK_AT || '2026-12-07T12:00:00+05:00'); // Monday 7 Dec 2026, 12:00 PM (noon) Pakistan time

function readBody(req) {
  return new Promise((resolve) => {
    let d = '';
    req.on('data', (c) => (d += c));
    req.on('end', () => { try { resolve(JSON.parse(d || '{}')); } catch (e) { resolve({}); } });
  });
}

// Optional phone notification: set NTFY_TOPIC in Vercel (see README). Does nothing if not set.
async function notify(msg) {
  const t = process.env.NTFY_TOPIC;
  if (!t) return;
  try {
    const c = new AbortController(); const id = setTimeout(() => c.abort(), 1500);
    await fetch('https://ntfy.sh/' + encodeURIComponent(t), { method: 'POST', body: msg, signal: c.signal });
    clearTimeout(id);
  } catch (e) {}
}
const pk = (ms) => new Date(ms).toLocaleString('en-GB', { timeZone: 'Asia/Karachi' });

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json');
  if (req.method !== 'POST') { res.statusCode = 405; return res.end('{}'); }
  const b = req.body && typeof req.body === 'object' ? req.body : await readBody(req);
  const dob = String(b.dob || '').replace(/\D/g, '');
  const ph = String(b.ph || '').replace(/\D/g, '');
  const h = crypto.createHash('sha256').update(dob + ':' + ph).digest('hex');
  const ok = crypto.timingSafeEqual(Buffer.from(h), Buffer.from(HASH));
  if (!ok) {
    await new Promise((r) => setTimeout(r, 700));
    res.statusCode = 401;
    return res.end(JSON.stringify({ ok: false }));
  }
  const now = Date.now(); // the server clock decides, never the phone
  // Owner test mode: only works with the secret key. Unlock = (first test request time) + t minutes, for that test only.
  let unlockAt = UNLOCK_AT, testStart;
  const T = b.test;
  if (T && typeof T === 'object') {
    const kh = crypto.createHash('sha256').update(String(T.k || '')).digest('hex');
    const t = Number(T.t);
    if (crypto.timingSafeEqual(Buffer.from(kh), Buffer.from(TEST_KEY_HASH)) && t >= 0 && t <= 1440) {
      const s = Number(T.s);
      testStart = s > now - 86400000 && s <= now ? s : now;
      unlockAt = testStart + Math.round(t * 60000);
    }
  }
  if (now < unlockAt) {
    if (b.manual) await notify('She entered the info. Countdown started. ' + pk(now));
    return res.end(JSON.stringify({ ok: true, open: false, now, unlockAt, testStart }));
  }
  await notify('Gift page OPENED. ' + pk(now));
  return res.end(JSON.stringify({ ok: true, open: true, now, html: content.html }));
};
