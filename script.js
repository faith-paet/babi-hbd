
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const glow = $('.cursor-glow');
document.addEventListener('mousemove', (event) => {
  if (!glow) return;
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

const musicBtn = $('#musicBtn');
musicBtn?.addEventListener('click', () => {
  musicBtn.classList.toggle('playing');
  musicBtn.textContent = musicBtn.classList.contains('playing') ? '♫' : '♪';
});

const birthdayDate = new Date('2026-12-30T00:00:00').getTime();
function updateCountdown() {
  const countdown = $('#countdown');
  if (!countdown) return;

  const difference = Math.max(birthdayDate - Date.now(), 0);
  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference % 86400000) / 3600000);
  const minutes = Math.floor((difference % 3600000) / 60000);
  const seconds = Math.floor((difference % 60000) / 1000);

  $('#days').textContent = String(days).padStart(2, '0');
  $('#hours').textContent = String(hours).padStart(2, '0');
  $('#mins').textContent = String(minutes).padStart(2, '0');
  $('#secs').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

const reasons = [
  'Yung ngiti mo, parang sunshine sa araw ko.',
  'Pinaparamdam mo sa akin na safe ako palagi.',
  'Hinding-hindi ko makakalimutan yung tawa mo.',
  'Kahit simpleng araw lang, nagiging memorable pag kasama ka.',
  'Sobrang genuine ng pagmamahal at pag-aalaga mo bilang partner ko.',
  'Ang gaan at magical ng vibe mo.',
  'Totoo ka sa sarili mo, sa akin, at sa Panginoon.',
  'Nagiging golden ang bawat memory natin.',
  'Sobrang rare ng puso mo, Babi.',
  'Ikaw ang paborito kong asarin at kulitin.',
  'Ang pogi at ang linis ng aura mo kahit di ka nag-e-effort.',
  'Mas nagiging maayos ang lahat pag nandiyan ka sa tabi ko.',
  'Pag nakikinig ka sa akin, parang nasa bahay ako.',
  'Effortlessly classy at gentleman ka.',
  'Deserve mo ang pinakamagandang buhay at blessings mula kay Lord.',
  'Ikaw ang buong comfort place ko, laging masusumbungan.',
  'Sobrang peaceful ng presence mo.',
  'Ikaw talaga ang main character ng buhay ko.',
  'Ang sarap sa puso na mula sa magkaibigan, partner na kita ngayon.',
  'Mahal na mahal kita nang higit pa sa kaya kong sabihin.',
  'Nagdadala ka ng kalma sa gitna ng magulong mundo.',
  'Nagiging special ang bawat picture pag kasama ka.',
  'Ang cute ng mga maliliit mong habits.',
  'Kahit boring na araw, nagiging masaya dahil sa’yo.',
  'Gentle ka pero sobrang lakas at maaasahan bilang partner ko.',
  'Isang malaking answered prayer na magkasama tayong naglilingkod sa Lord.',
  'Naiintindihan mo ako kahit hindi ko pa sinasabi.',
  'Kahit tahimik lang tayo, sobrang komportable pa rin.',
  'May soft glow ka na nakakahawa.',
  'Pinapaniwala mo ako na may kabutihan pa sa mundo.',
  'Ang dali-dali mong mahalin.',
  'Mas nagiging masaya ang bawat celebration pag kasama ka.',
  'Dala-dala mo yung warmth kahit saan ka magpunta.',
  'Nagiging parang pelikula yung maliliit nating moments.',
  'Sobrang ganda ng kalooban mo.',
  'Pinapatawa mo ako sa mga random na oras.',
  'Honest ka sa pinaka-sweet na paraan.',
  'Ikaw ang paborito kong notification sa phone ko.',
  'Pinapagaan mo ang bigat ng mundo.',
  'Deserve mo ang lahat ng pagmamahal araw-araw.',
  'Pinapadali at pinapasimple mo ang pagmamahal.',
  'Soft, rare, at sobrang precious ka sa akin.',
  'Mas exciting ang bawat plano pag ikaw ang kasama.',
  'Naturally elegant at maayos kang dalhin ang sarili mo.',
  'Nag-aalaga ka kahit walang nakakakita.',
  'Puno ka ng magandang energy.',
  'Parang magic ang bawat Linggo at araw na sabay tayong nagse-serve sa church.',
  'Ikaw ang dahilan ng napakarami kong ngiti.',
  'Kahit simpleng chat lang natin, tumatatak sa akin.',
  'Ikaw ang safe place ko.',
  'Ang gwapo mo lalo pag naglilingkod ka kay Lord nang buong puso.',
  'Ang hirap laging mag-goodbye pag uwian na.',
  'Sobrang thoughtful mo sa maliliit na bagay.',
  'Mas nagiging mainit at masaya ang buhay ko dahil sa’yo.',
  'Ikaw ang paborito kong tao at partner sa buong mundo.',
  'Lahat ng memories natin, gusto kong itago habambuhay.',
  'Ikaw yung sunshine ko na may konting kulit.',
  'Mas nagiging makabuluhan ang bawat birthday dahil sa’yo.',
  'Ikaw ang pinakamagandang chapter ng buhay ko.',
  'Kahit saan tayo mapunta, feeling ko nasa bahay ako pag kasama ka.',
  'Ang cute mo kahit hindi mo sinasadya.',
  'Nasa sa’yo ang pinakamagandang puso na nagmamahal kay God.',
  'Pinaparamdam mo sa akin na nakikita at mahalaga ako.',
  'Nagbibigay ka ng sparkle sa mga simpleng bagay.',
  'Ramdam ko ang pagmamahal ni Lord sa paraan ng pagmamahal mo sa akin.',
  'Mas gumaganda ang bawat kwento ko pag kasama ka.',
  'Sobrang grateful ako kay Lord na ikaw ang ibinigay Niyang partner ko.',
  'Safe akong maglabas ng emosyon pag ikaw ang kausap ko.',
  'May kakaibang grace at kabaitan ka.',
  'Pinapagaan mo ang buong araw ko.',
  'Ikaw ang partner ko sa ministry, sa buhay, at panghabambuhay.',
  'Mas nagiging masaya ang lahat ng taong nakapaligid sa’yo.',
  'Parang golden hour ang vibe mo—warm at nakakagaan ng loob.',
  'Kahit maliliit na effort mo, sobrang laking bagay na sa akin.',
  'Ang cute mo kahit minsan nagtatampo o nagda-drama ka.',
  'Parang wattpad yung college life ko dahil sayo',
  'Ikaw ang paborito kong kasama mag-ipon ng memories.',
  'Kahit magulo ang paligid, nagiging maganda pag nandiyan ka.',
  'Special ka sa akin sa bawat season ng buhay at ministry natin.',
  'Sobrang proud ako na ikaw ang boyfriend ko.',
  'Ramdam na ramdam ang love mo sa bawat detalye.',
  'Mas malakas at mas masaya ang bawat tawa ko pag kasama ka.',
  'Para kang isang maliit na universe na puno ng warmth.',
  'Hindi ko kailanman naramdamang nag-iisa ako dahil sa’yo.',
  'Malakas ka kasi mangasar.',
  'Pinaparamdam mo sa akin na posible ang mga pangarap natin kay Lord.',
  'Ikaw ang pinakamagandang comfort zone ko.',
  'Sobrang sweet ng bawat message mo sa akin.',
  'Ginagawa mong keepsake ang bawat simpleng sandali.',
  'Lagi kang worth it i-celebrate.',
  'Pinapakita mo kung gaano kaganda ang maglingkod at maging mabuti.',
  'Isa kang malaking blessing mula kay Lord sa buhay ko.',
  'Mas gumaganda ang bawat pahina ng buhay ko dahil sa’yo.',
  'Mahal na mahal kita, sobra.',
  'Pinapangiti mo ang puso ko.',
  'Deserve mo ang lahat ng grace at blessings mula sa Panginoon.',
  'Ginagawa mong golden ang araw na ito.',
  'Hinding-hindi ka mapapalitan samahan ako.',
  'Happy 21st Birthday, my favorite birthday boy and forever partner!',
  'Mas mahal kita nang higit pa sa kayang sabihin ng 100 reasons na ito.'
];

const reasonGrid = $('#reasonGrid');
if (reasonGrid) {
  const imageFolder = reasonGrid.dataset.imageFolder || 'assets';
  const reasonImages = Array.from({ length: 100 }, (_, index) => `${imageFolder}/${index + 1}.jpg`);

  reasonGrid.innerHTML = reasons
    .map((reason, index) => {
      const image = reasonImages[index % reasonImages.length];
      return `
      <article class="reason-card reveal" tabindex="0">
        <div class="reason-inner">
          <div class="reason-front">
            <h3>${index + 1}</h3>
            <p>tap love note</p>
          </div>
          <div class="reason-back" style="background-image: linear-gradient(to bottom, rgba(62,50,50,.08), rgba(62,50,50,.18) 45%, rgba(62,50,50,.78)), url('${image}');">
            <p>${reason}</p>
          </div>
        </div>
      </article>`;
    })
    .join('');
}

$('#randomReasonBtn')?.addEventListener('click', () => {
  $('#randomReason').textContent = reasons[Math.floor(Math.random() * reasons.length)];
});

const envelope = $('#envelope');
const letterText = `you are one of those rare people who make the world feel gentler just by being in it. Your presence brings a kind of warmth, peace, and beauty that words can never fully explain.
On your birthday, I just want you to know how deeply you are loved, not just today, but every single day. You deserve happiness that feels real, dreams that slowly turn into reality, and moments so beautiful that your heart wants to keep them forever.
I hope this year gives you soft mornings, peaceful nights, unexpected smiles, and every little thing your soul has been waiting for.
Happy Birthday Babuuuuuuuuuuu You are special in ways you may never fully realize, and you deserve magic, love, and endless happiness in every chapter of your life. I Love You🫶`;
let hasTypedLetter = false;

envelope?.addEventListener('click', () => {
  envelope.classList.add('open');
  if (hasTypedLetter) return;

  hasTypedLetter = true;
  let index = 0;
  const typedLetter = $('#typedLetter');
  const typing = setInterval(() => {
    typedLetter.textContent += letterText[index] || '';
    index += 1;
    if (index > letterText.length) clearInterval(typing);
  }, 35);
});

const cake = $('#birthdayCake') || $('.cake');
const cutCakeBtn = $('.cut-cake-btn');
const cakeStageText = $('#cakeStageText');
let cakeAnimationStarted = false;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

cutCakeBtn?.addEventListener('click', async () => {
  if (!cake || cakeAnimationStarted) return;

  cakeAnimationStarted = true;
  cutCakeBtn.disabled = true;

  cakeStageText.textContent = 'blowing the candles... 🌬️';
  cutCakeBtn.textContent = 'Blowing Candles...';
  cake.classList.add('blow');
  await wait(1500);

  cakeStageText.textContent = ' cake is cutting 🔪';
  cutCakeBtn.textContent = '';
  cake.classList.add('knife-in');
  await wait(1200);

  cakeStageText.textContent = ' into a slice... 🍰';
  cutCakeBtn.textContent = 'Cutting Slice...';
  cake.classList.add('sliced');
  await wait(900);

  cakeStageText.textContent = 'first slice for my Babuuu 🎉';
  cutCakeBtn.textContent = 'Cake Cut 🎉';

  if (typeof confetti === 'function') {
    confetti({ particleCount: 280, spread: 115, origin: { y: 0.62 } });
  }
});

// Umuulan na candle, heart, at cake
const fallingRain = document.getElementById('fallingRain');
if (fallingRain) {
  const rainIcons = ['🕯️', '♥', '🎂','💕','⁠♡','²¹','🎉'];
  const totalItems = 45;

  for (let i = 0; i < totalItems; i++) {
    const item = document.createElement('span');
    item.className = 'rain-item';
    item.textContent = rainIcons[i % rainIcons.length];
    item.style.left = `${Math.random() * 100}vw`;
    item.style.fontSize = `${16 + Math.random() * 14}px`;
    item.style.animationDuration = `${6 + Math.random() * 6}s`;
    item.style.animationDelay = `${Math.random() * 6}s`;
    fallingRain.appendChild(item);
  }
}

const musicBDY = document.getElementById('musicBDY');
const bdyAudio = document.getElementById('bdyAudio');

musicBDY?.addEventListener('click', async () => {
  if (!bdyAudio) return;

  try {
    if (bdyAudio.paused) {
      await bdyAudio.play();
      musicBDY.classList.add('playing');
      musicBDY.textContent = '♫';
    } else {
      bdyAudio.pause();
      musicBDY.classList.remove('playing');
      musicBDY.textContent = '♪';
    }
  } catch (err) {
    console.error('Hindi ma-play ang bdy.mp3:', err);
  }
});
const portalOverlay = document.getElementById('portalOverlay');
const portalCount = document.getElementById('portalCount');

if (portalOverlay && portalCount) {
  let count = 3;
  
  const portalTimer = setInterval(() => {
    count -= 1;
    
    if (count > 0) {
      portalCount.textContent = count;
    } else if (count === 0) {
      portalCount.textContent = '✨';
    } else {
      clearInterval(portalTimer);
      portalOverlay.classList.add('hidden');
    }
  }, 1000);
}

const allGridVideos = document.querySelectorAll('.video-grid-6 video');
allGridVideos.forEach((vid) => {
  vid.addEventListener('play', () => {
    allGridVideos.forEach((other) => {
      if (other !== vid && !other.paused) {
        other.pause();
      }
    });
  });
});

const SIX_DIGIT_PASSWORD = '051426'; // Palitan ng 6-digit password mo

// Kapag pinindot ang <a href="music.html" id="tileMusicBtn"> sa final.html
const videoTileLink = document.getElementById('tileMusicBtn');
videoTileLink?.addEventListener('click', (e) => {
  const targetUrl = videoTileLink.getAttribute('href') || 'music.html';
  e.preventDefault();
  e.stopImmediatePropagation();
  window.location.href = targetUrl;
}, true);


// 2. Sa music.html: hihingi ng 6-digit password bago ipakita ang laman ng music.html
const pin6Overlay = document.getElementById('pin6Overlay');
const pin6Form = document.getElementById('pin6Form');
const pin6Input = document.getElementById('pin6Input');
const pin6Error = document.getElementById('pin6Error');
const pin6Card = document.querySelector('.pin6-card');
const musicUnlockedContent = document.getElementById('musicUnlockedContent');

if (pin6Overlay && musicUnlockedContent) {
  musicUnlockedContent.hidden = true;
  setTimeout(() => pin6Input?.focus(), 80);

  // Siguraduhing numero lang ang ma-type (hanggang 6 digits)
  pin6Input?.addEventListener('input', () => {
    pin6Input.value = pin6Input.value.replace(/\D/g, '').slice(0, 6);
  });

  pin6Form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const enteredPin = (pin6Input?.value || '').trim();

    if (enteredPin.length !== 6) {
      if (pin6Error) pin6Error.textContent = 'Kailangan eksaktong 6 digits.';
      return;
    }

    if (enteredPin === SIX_DIGIT_PASSWORD) {
      if (pin6Error) pin6Error.textContent = '';
      pin6Overlay.classList.add('is-hidden');
      musicUnlockedContent.hidden = false;
    } else {
      if (pin6Error) pin6Error.textContent = 'Mali ang 6-digit password. Subukan ulit.';
      pin6Card?.classList.remove('shake');
      void pin6Card?.offsetWidth;
      pin6Card?.classList.add('shake');
      if (pin6Input) {
        pin6Input.value = '';
        pin6Input.focus();
      }
    }
  });
}