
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
  'Ang gaan ng vibe mo.',
  'Sobrang rare ng puso mo, Babi.',
  'Ikaw ang paborito kong asarin at kulitin.',
  'Ang pogi at ang linis ng aura mo kahit di ka nag-e-effort.',
  'Mas nagiging maayos ang lahat pag nandiyan ka.',
  'Pag nakikinig ka sa akin, parang nasa bahay ako.',
  'Deserve mo ang magandang buhay at blessings mula kay Lord.',
  'Ikaw ang comfort place ko, laging masusumbungan.',
  'Sobrang peaceful ng presence mo.',
  'Ang sarap sa puso na mula sa magkaibigan, partner na kita ngayon.',
  'Nagdadala ka ng kalma pag magulo ang araw ko.',
  'Nagiging special ang bawat picture pag kasama ka.',
  'Ang cute ng mga maliliit mong habits.',
  'Kahit boring na araw, nagiging masaya dahil sa’yo.',
  'Gentle ka pero maaasahan bilang partner.',
  'Answered prayer na magkasama tayong naglilingkod sa Lord.',
  'Naiintindihan mo ako kahit hindi ko pa sinasabi.',
  'Kahit tahimik lang tayo, komportable pa rin.',
  'Ang dali-dali mong mahalin.',
  'Mas masaya ang bawat celebration pag kasama ka.',
  'Sobrang ganda ng kalooban mo.',
  'Pinapatawa mo ako sa mga random na oras.',
  'Ikaw ang paborito kong notification sa phone ko.',
  'Pinapadali mo ang pagmamahal.',
  'Mas exciting ang bawat plano pag ikaw ang kasama.',
  'Nag-aalaga ka kahit walang nakakakita.',
  'Puno ka ng magandang energy.',
  'Ang saya tuwing sabay tayong nagse-serve sa church.',
  'Ikaw ang dahilan ng marami kong ngiti.',
  'Kahit simpleng chat lang, tumatatak sa akin.',
  'Ang gwapo mo lalo pag naglilingkod ka kay Lord.',
  'Ang hirap laging mag-goodbye pag uwian na.',
  'Sobrang thoughtful mo sa maliliit na bagay.',
  'Ikaw ang paborito kong tao sa mundo.',
  'Gusto kong itago habambuhay ang memories natin.',
  'Ikaw yung sunshine ko na may konting kulit.',
  'Mas makabuluhan ang birthday dahil sa’yo.',
  'Pinaparamdam mo na nakikita at mahalaga ako.',
  'Safe akong maglabas ng emosyon pag kausap ka.',
  'Kahit maliliit na effort mo, malaking bagay na sa akin.',
  'Ang cute mo kahit minsan nagtatampo ka.',
  'Parang wattpad yung college life ko dahil sa’yo.',
  'Hindi ko naramdamang nag-iisa ako dahil sa’yo.',
  'Malakas ka kasi mangasar.',
  'Sobrang sweet ng bawat message mo.',
  'Happy 21st Birthday, my favorite birthday boy and forever partner!',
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
const letterText = `Hi, Babii Happy 21th Birthday, salamat sa Panginoon sa another life ng buhay mo, na nakikita kita malakas, maayos, healthy ka at ngayon nasa Panginoon kana kasama ko. I wish sa karaawan mo na toh, ay bigyan ka ng ating Panginoon ng wisdom, knowledge, i guide ka sa bawat pangarap mo, matupad yung mga prayers mo sa magulang mo kay tita arnie at also makagraduate tayo na magkasama. I hope this year may magandang plano ang Lord sayo, tutulungan ka niya sa ladas ng iyong buhay, basta i glorify mo lang ang Panginoon sa bawat blessings na natatangap mo sa buhay mo. I know na madami pang hamon na paparating sayo, sa atin dalawa but patuloy lang tayo at umasang gagabayan tayo ng nasa taas. Babii "Special" ka sa buhay ko, kase alam mo nagagawa mo para mapasaya ako, HAHAHHAA nabigyan ako ng kaibigan na nga cacare sa akin, patner sa mga kalokohan ko at ka dedeluluhan, pero masaya talaga ako kase alam mo yun nakikita ko sayo yung katangian na unexpected na bago lang sa mga pananaw ko. Thank you for having you sa Buhay ko, pinaranas mo lahat ng bago at di malilimutang mga sandali ng buhay ko. Babii i love you po!! di ka madamot sa Love, lagi mong pinaparanas at pinaalala sakin na wort it ako. Babii you're the best boyfriend i ever have. Ayun Happy Happy 21 birthday babii, my boyfriend, soon my fiancé and my soon future husband. I Love you!

🫶`;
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
