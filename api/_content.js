// The whole secret page lives here. Edit the words below, nothing else needed.
const photo = require('./_photo.js');

const html = `
<header class="hero" id="hero">
<div>
<p class="kick">for you</p>
<h2 class="sp"><span class="ln"><span class="w">madam.</span></span></h2>
<p class="nm sp"><span class="ln"><span class="w">Dr. Yashal Fakhar.</span></span></p>
<p class="sub">Take your time with this one.</p>
</div>
<div class="tilt"><div class="card3d" id="card">
<img src="%%PHOTO%%" alt="">
<svg viewBox="0 0 300 400" aria-hidden="true"><path class="ar2" pathLength="1" d="M92 62C150 18 238 52 203 140"/><path class="ar2" pathLength="1" d="M186 118L203 146L220 120"/><path class="ar" pathLength="1" d="M92 62C150 18 238 52 203 140"/><path class="ar" pathLength="1" d="M186 118L203 146L220 120"/></svg>
<span class="chip">madam</span>
<span class="spk s1">&#10022;</span><span class="spk s2">&#10022;</span><span class="spk s3">&#10022;</span>
</div></div>
<div class="cue">scroll &darr;</div>
</header>

<section class="big hl" id="hl">You have sense about everything, and you had it long before your age said you should. People call that maturity. <span class="u">I think the word is too small for it.</span></section>

<section id="hs">
<div class="track" id="track">
<div class="pc"><small>nursery to class 12</small><b>First position. Almost every year.</b><p>Not one lucky exam. A whole school life of it.</p></div>
<div class="pc"><small>2026</small><b>A merit seat at DOW.</b><p>Nobody pulled a string for you. Your marks did the talking.</p></div>
<div class="pc"><small>january 2027</small><b>Classes begin.</b><p>The books get heavier and the days get longer. You will handle it.</p></div>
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

<section class="wrap" id="praise">
<p class="rv">Let me say it properly, because I rarely do.</p>
<p class="rv">Anyone can come first once. Coming first almost every year, from nursery to class 12, is a different thing. It is not luck, and it is not only intelligence. It means you kept doing the work, even in the boring months.</p>
<p class="rv">Then there is the sense you carry. Books are one part of it. You understand things, and you understood them early. That is rarer than marks, and it is why I think you will be a good doctor, not just a qualified one.</p>
<p class="rv">And with all of that, you still love food this much. I like that part the most. You never turned into a textbook.</p>
</section>

<section class="big line" id="line"><span class="ln"><span class="w">Lagi reh.</span></span> <span class="ln"><span class="w">Kar legi tu sab kuch acha.</span></span></section>

<section class="wrap end" id="end">
<p class="rv">I'm very introverted, and I don't know how to express myself. Not to family, not to friends, not to anyone. So I did what I do know how to do, and made this.</p>
<p class="rv">I could have given you anything. Cash, even. But money gets spent one day, and whatever I bought would have been used up too. I wanted you to have something you remember your whole life. Cash is normal. Ordinary gifts are normal. We are one in a billion, so a normal gift was never going to work.</p>
<p class="rv">Yashal, you never need to be arrogant. Not about your marks, not about your seat, not about anything. Don't look at anyone as lower than you, and don't get puffed up over anything. Stay humble, always.</p>
<p class="rv">Help people whenever you can, and don't expect anything back from them. Don't try to make anyone jealous, and don't be jealous of anyone. Never think you are less than anybody either.</p>
<p class="rv">And never start with the "I am the one, everything happens because of me, my this, my that" talk. You are not below anyone. You are not above anyone either.</p>
<p class="rv big2">Mera hi asar aaya hai tujh par. Ye baat maan ya na maan.</p>
<p class="sign rv">- <a href="https://www.linkedin.com/in/hannanbuilds/" target="_blank" rel="noopener noreferrer">Abdul Hannan Ghaznavi</a>, signing off! | <span>one in a blood line!</span></p>
</section>

<section class="vsec" id="vsec">
<button class="pv" id="playv" data-src="/v-k7q3x9m2.mp4"><i></i>Play the video</button>
<div class="vbox" id="vbox" hidden><video id="vid" playsinline controls preload="none"></video></div>
</section>
`.replace('%%PHOTO%%', photo);

module.exports = { html };
