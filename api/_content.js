// The whole secret page lives here. Edit the words below, nothing else needed.
const photo = require('./_photo.js');

const html = `
<header class="hero" id="hero">
<div>
<p class="kick">a letter for you</p>
<h2 class="sp"><span class="ln"><span class="w">madam.</span></span></h2>
<p class="nm sp"><span class="ln"><span class="w">Dr. Yashal Fakhar.</span></span></p>
<p class="sub">I wrote you a letter. Take your time with it.</p>
</div>
<div class="tilt"><div class="card3d" id="card">
<img src="%%PHOTO%%" alt="">
<svg viewBox="0 0 300 400" aria-hidden="true"><path class="ar2" pathLength="1" d="M92 62C150 18 238 52 203 140"/><path class="ar2" pathLength="1" d="M186 118L203 146L220 120"/><path class="ar" pathLength="1" d="M92 62C150 18 238 52 203 140"/><path class="ar" pathLength="1" d="M186 118L203 146L220 120"/></svg>
<span class="chip">madam</span>
<span class="spk s1">&#10022;</span><span class="spk s2">&#10022;</span><span class="spk s3">&#10022;</span>
</div></div>
<div class="cue">scroll &darr;</div>
</header>

<section class="hl" id="hl">
<p class="hq">Dear madam, I'm <span class="u">not good at this.</span></p>
<div class="lt rv"><p>I don't know how to express myself. Not to family, not to friends, not to anyone. So I did the one thing I do know how to do and built something. This is a letter, and it lives on a website because I am an engineer, and this is the only way I know how to speak.</p></div>
</section>

<section id="hs">
<p class="hsl">three things I noticed</p>
<div class="track" id="track">
<div class="pc"><small>nursery to class 12</small><b>First position, almost every year.</b><p>I keep the word "almost" because I would rather be accurate than dramatic. It is still absurd.</p></div>
<div class="pc"><small>2026</small><b>A merit seat at DOW.</b><p>No call was made for you. Your number on the list was high enough, and that is the whole story.</p></div>
<div class="pc"><small>what I noticed most</small><b>Sense.</b><p>You understand how things work, and you understood early. People call it maturity. I think the word is too small for it.</p></div>
</div>
<div class="bar"><i id="barfill"></i></div>
</section>

<section class="food" id="food">
<div id="mq">burger burger burger burger burger burger</div>
<div class="tx">
<p class="sp"><span class="ln"><span class="w">None of it made you boring.</span></span></p>
<p class="sp"><span class="ln"><span class="w">You love food, properly.</span></span></p>
<p class="sp b"><span class="ln"><span class="w">I call you burger. I call you madam. Those two names are mine.</span></span></p>
</div>
</section>

<section class="champ" id="champ">
<small>stand up for the champion</small>
<h2 class="sp"><span class="ln"><span class="w">Dr. Yashal Fakhar.</span></span></h2>
</section>

<section class="wrap" id="praise">
<div class="lt rv">
<p>I could have given you anything. Cash, even. But cash gets spent, and anything I bought would wear out in a few years. I wanted you to have something you remember your whole life. Cash is normal. Ordinary gifts are normal. And since we are one in a billion, a normal gift was never going to do.</p>
<p>One more thing, and I mean it. Stay humble, madam. Never be arrogant about your marks, your seat, or anything else. Never look down on anyone, and never stiffen up over what you have earned. Help people when you can, and don't expect anything back. Don't try to make anyone jealous, and don't be jealous of anyone either.</p>
<p>And never think you are less than anybody. Nobody gets anywhere alone, so skip the "I am the one, everything happens because of me, my this, my that" talk. You are not below anyone. You are not above anyone either.</p>
</div>
</section>

<section class="big line" id="line"><span class="ln"><span class="w">Lagi reh.</span></span> <span class="ln"><span class="w">Kar legi tu sab kuch acha.</span></span></section>

<section class="wrap end" id="end">
<p class="rv big2">Mera hi asar aaya hai tujh par. Ye baat maan ya na maan.</p>
<p class="sign rv">- <a href="https://www.linkedin.com/in/hannanbuilds/" target="_blank" rel="noopener noreferrer">Abdul Hannan Ghaznavi</a>, signing off! | <span>one in a blood line!</span></p>
</section>

<section class="vsec" id="vsec">
<button class="pv" id="playv" data-src="/v-k7q3x9m2.mp4"><i></i>Play the video</button>
<div class="vbox" id="vbox" hidden><video id="vid" playsinline controls preload="none"></video></div>
</section>
`.replace('%%PHOTO%%', photo);

module.exports = { html };
