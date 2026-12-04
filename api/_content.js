// The whole secret page lives here. Edit the words below, nothing else needed.
const photo = require('./_photo.js');

const html = `
<header class="hero" id="hero">
<div>
<p class="kick">for you</p>
<h2 class="sp"><span class="ln"><span class="w">madam.</span></span></h2>
<p class="nm sp"><span class="ln"><span class="w">Dr. Yashal Fakhar.</span></span></p>
<p class="sub">Scroll slowly. All of this is yours.</p>
</div>
<div class="tilt"><div class="card3d" id="card">
<img src="%%PHOTO%%" alt="">
<svg viewBox="0 0 300 400" aria-hidden="true"><path class="ar2" pathLength="1" d="M92 62C150 18 238 52 203 140"/><path class="ar2" pathLength="1" d="M186 118L203 146L220 120"/><path class="ar" pathLength="1" d="M92 62C150 18 238 52 203 140"/><path class="ar" pathLength="1" d="M186 118L203 146L220 120"/></svg>
<span class="chip">madam</span>
</div></div>
<div class="cue">scroll &darr;</div>
</header>

<section class="big hl" id="hl">Intelligent. You know your way around everything, even at your age. Isko maturity nahi kehte, <span class="u">isko kuch aur kehte hain.</span></section>

<section id="hs">
<div class="track" id="track">
<div class="pc"><small>nursery to class 12</small><b>First position in almost every class.</b><p>Almost every single one.</p></div>
<div class="pc"><small>2026</small><b>Admission to DOW, on merit.</b><p>No recommendation. No shortcut. Just your own work.</p></div>
<div class="pc"><small>january 2027</small><b>Classes begin.</b><p>This is where your real journey starts, madam.</p></div>
</div>
<div class="bar"><i id="barfill"></i></div>
</section>

<section class="food" id="food">
<div id="mq">burger burger burger burger burger burger</div>
<div class="tx">
<p class="sp"><span class="ln"><span class="w">You love food. A lot.</span></span></p>
<p class="sp b"><span class="ln"><span class="w">madam bhi. burger bhi.</span></span></p>
</div>
</section>

<section class="champ" id="champ">
<small>stand up for the champion</small>
<h2 class="sp"><span class="ln"><span class="w">Dr. Yashal Fakhar.</span></span></h2>
</section>

<section class="big line" id="line"><span class="ln"><span class="w">Lagi reh.</span></span> <span class="ln"><span class="w">Kar legi tu sab kuch acha.</span></span></section>

<section class="wrap end" id="end">
<p class="rv">I am a very introverted person, and I honestly don't know how to express myself. Not to family, not to friends, not to anyone. So I did the one thing I do know how to do. I built this.</p>
<p class="rv">I could have given you anything. Even cash. But money gets spent one day, and anything I bought would have been used up. I wanted a gift that stays with you your whole life. Cash is normal. Common gifts are normal. And since we are one in a billion, a normal gift was never going to do.</p>
<p class="rv">One more thing, and I mean it. You never need to be arrogant, madam. Not about your marks, not about your seat, not about anything. Never look at anyone as lower than you. Never get stiff-necked over anything. Stay humble, always.</p>
<p class="rv">Try to help other people whenever you can, and don't expect anything back from them. Don't try to make anyone jealous, and don't be jealous of anyone either. Never think you are less than anybody. And never start the "I am the one, everything happens because of me, my this, my that" talk. You are not less than anyone. You are not above anyone either.</p>
<p class="rv big2">Mera hi asar aaya hai tujh par. Ye baat maan ya na maan.</p>
<p class="sign rv">- <a href="https://www.linkedin.com/in/hannanbuilds/" target="_blank" rel="noopener noreferrer">Abdul Hannan Ghaznavi</a>, signing off! | <span>one in a blood line!</span></p>
</section>

<section class="vsec" id="vsec">
<button class="pv" id="playv" data-src="/v-k7q3x9m2.mp4"><i></i>Play the video</button>
<div class="vbox" id="vbox" hidden><video id="vid" playsinline controls preload="none"></video></div>
</section>
`.replace('%%PHOTO%%', photo);

module.exports = { html };
