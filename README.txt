MADAM GIFT SITE  ->  https://madam.vercel.app

HOW IT WORKS
- Person enters birthday + last 4 digits of phone number.
- Before the unlock time: a countdown starts. It opens by itself when the time comes.
- After the unlock time: the page opens straight away.
- The unlock time is decided by the SERVER clock (not the phone), and the page content and video link
  are only sent by the server after that time. Changing phone time does nothing.
- Unlock time (default): Monday 7 Dec 2026, 12:00 PM (noon) Pakistan time. Change it without editing code:
  Vercel > Project > Settings > Environment Variables:  UNLOCK_AT = 2026-12-07T12:00:00+05:00   then redeploy.

DEPLOY
1. Unzip, open a terminal in this folder.
2. npm i -g vercel     then     vercel --prod      (project name: madam)
   Upload the WHOLE folder (api + public together). If you upload only "public", the countdown cannot work.
3. In Vercel > Settings > Deployment Protection, make sure protection is OFF for production, otherwise she will see a Vercel login.

TEST BEFORE THE REAL DAY
- Local:   node dev-server.js    then open http://localhost:3000   (do not open index.html by double click, it has no server)
  Countdown test:  UNLOCK_AT=2099-01-01T00:00:00Z node dev-server.js
  Opened page test: UNLOCK_AT=2020-01-01T00:00:00Z node dev-server.js
- Live: set UNLOCK_AT a few minutes ahead, redeploy, scan the QR, then put the real time back.

EDITING
- Words of the secret page: api/_content.js   (redeploy after editing)
- Video: public/v-k7q3x9m2.mp4   (replace the file, keep the same name)

RELOAD: after the right info is entered once, the device remembers it. Reloading keeps the countdown, and it opens by itself at the unlock time.
OPTIONAL "tell me when she opens it": install the free ntfy app, pick a secret topic name, then add Environment Variable NTFY_TOPIC = that name in Vercel and redeploy.

OWNER TEST MODE (no Vercel settings needed)
Open this on your own phone:  https://madam.vercel.app/?test=2&key=mdm-7Kq39xZ
It makes only YOUR browser think the unlock time is 2 minutes from your first try. Enter the info, watch the countdown, reload, and it opens by itself.
  ?test=0.5 = 30 seconds, ?test=10 = 10 minutes.
To go back to the real lock:  https://madam.vercel.app/?forget=1&test=off
The real time (Monday 7 Dec, 12 PM Pakistan) is inside api/gate.js and is not touched by test mode.

NOTE: all libraries (three, gsap, lenis, confetti) are now inside public/lib, so nothing depends on outside servers.
When updating GitHub, upload EVERYTHING from this folder again (api, public incl. public/lib, README, dev-server.js, package.json, vercel.json).
