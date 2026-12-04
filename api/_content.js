// The whole secret page lives here. Edit the words below, nothing else needed.
const photo = require('./_photo.js');

const html = `
<header class="hero" id="hero">
<div>
<p class="kick">for you</p>
<h2 class="sp"><span class="ln"><span class="w">madam.</span></span></h2>
<p class="nm sp"><span class="ln"><span class="w">Dr. Yashal Fakhar.</span></span></p>
<p class="sub">Scroll slowly. Everything here is for you.</p>
</div>
<div class="tilt"><div class="card3d" id="card">
<img src="%%PHOTO%%" alt="">
<svg viewBox="0 0 300 400" aria-hidden="true"><path class="ar2" pathLength="1" d="M92 62C150 18 238 52 203 140"/><path class="ar2" pathLength="1" d="M186 118L203 146L220 120"/><path class="ar" pathLength="1" d="M92 62C150 18 238 52 203 140"/><path class="ar" pathLength="1" d="M186 118L203 146L220 120"/></svg>
<span class="chip">madam</span>
<span class="spk s1">&#10022;</span><span class="spk s2">&#10022;</span><span class="spk s3">&#10022;</span>
</div></div>
<div class="cue">scroll &darr;</div>
</header>

<section class="big hl" id="hl">You have sense about everything, and you had it long before your age said you should.</section>

<section id="hs">
<div class="track" id="track">
<div class="pc"><small>nursery to class 12</small><b>First position. Almost every year.</b><p>Class after class, year after year.</p></div>
<div class="pc"><small>2026</small><b>DOW, on merit.</b><p>No recommendation, no shortcut. That seat is yours because you earned it.</p></div>
<div class="pc"><small>january 2027</small><b>Classes begin.</b><p>A new chapter starts here. Walk into it the way you have walked into every class so far.</p></div>
</div>
<div class="bar"><i id="barfill"></i></div>
</section>

<section class="food" id="food">
<div id="mq">burger burger burger burger burger burger</div>
<div class="tx">
<p class="sp"><span class="ln"><span class="w">And you love food. Really love it.</span></span></p>
<p class="sp b"><span class="ln"><span class="w">madam bhi. burger bhi.</span></span></p>
<p class="sm rv">That is where burger comes from.</p>
</div>
</section>

<section class="champ" id="champ">
<small>stand up for the champion</small>
<h2 class="sp"><span class="ln"><span class="w">Dr. Yashal Fakhar.</span></span></h2>
</section>

<section class="big line" id="line"><span class="ln"><span class="w">Lagi reh.</span></span> <span class="ln"><span class="w">Kar legi tu sab kuch acha.</span></span></section>

<section class="wrap end" id="end">
<p class="rv">I am very introverted, and honestly, I don't know how to express myself. Not to family, not to friends, not to anyone. So I did the one thing I do know how to do. I built this for you.</p>
<p class="rv">I could have given you anything. Even cash. But money gets spent one day, and anything I bought would wear out. I wanted to give you something you keep for the rest of your life. Cash and ordinary gifts are normal. And since we are one in a billion, a normal gift was never going to do.</p>
<p class="rv lead">A few things I want you to remember, madam.</p>
<p class="rv adv">Never be arrogant. Not about your marks, not about your seat, not about anything. Never look at anyone as lower than you, and never carry yourself with an attitude.</p>
<p class="rv adv">Stay humble, always. Help people whenever you can, and don't expect anything back.</p>
<p class="rv adv">Don't try to make anyone jealous, and don't be jealous of anyone. And never think you are less than anybody either.</p>
<p class="rv adv">Never get into the "I am the one, everything happens because of me, my this, my that" kind of talk. You are not less than anyone. You are not above anyone.</p>
<p class="rv big2">Mera hi asar aaya hai tujh par. Ye baat maan ya na maan.</p>
<p class="sign rv">- <a href="https://www.linkedin.com/in/hannanbuilds/" target="_blank" rel="noopener noreferrer">Abdul Hannan Ghaznavi</a>, signing off! | <span>one in a blood line!</span></p>
</section>

<section class="vsec" id="vsec">
<button class="pv" id="playv" data-src="/v-k7q3x9m2.mp4"><i></i>Play the video</button>
<div class="vbox" id="vbox" hidden><video id="vid" playsinline controls preload="none"></video></div>
</section>
`.replace('%%PHOTO%%', photo);

module.exports = { html };
