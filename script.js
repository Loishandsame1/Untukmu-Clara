// Ganti bagian ini sesuai nama & isi hati kamu
const NAMA_PANGGILAN = "Clara Izabel Suciadi";
const ISI_SURAT = "Nda jago ka buat kata-kata manis, tapi seperti apa kata Tulus di lagunya 'Bila kau berkenan biarkanku di sampingmu, berkuranglah satu jiwa yang sepi, ini semua bukan salahmu, punya magis perekat yang sekuat itu, dari lahir sudah begitu, maafkan ini semua bukan salahmu, punya magis perekat yang sekuat itu, dari lahir sudah begitu, maafkan, aku jatuh suka.'"

// Petals background
const petalEmojis = ["🌸","💮","🌷","🌹"];
const petalContainer = document.body;
for(let i=0;i<18;i++){
  const p = document.createElement('div');
  p.className = 'petal';
  p.textContent = petalEmojis[Math.floor(Math.random()*petalEmojis.length)];
  p.style.left = Math.random()*100 + 'vw';
  p.style.animationDuration = (8 + Math.random()*10) + 's';
  p.style.animationDelay = (Math.random()*10) + 's';
  p.style.fontSize = (14 + Math.random()*14) + 'px';
  petalContainer.appendChild(p);
}

const envelope = document.getElementById('envelope');
const envelopeScene = document.getElementById('envelope-scene');
const letterScene = document.getElementById('letter-scene');
const questionScene = document.getElementById('question-scene');
const finalScene = document.getElementById('final-scene');
const salutationEl = document.getElementById('salutation');
const letterTextEl = document.getElementById('letter-text');
const signatureEl = document.getElementById('signature');

function openEnvelope(){
  envelope.classList.add('open');
  setTimeout(()=>{
    envelopeScene.style.display = 'none';
    letterScene.classList.add('show');
    typeLetter();
  }, 650);
}

envelope.addEventListener('click', openEnvelope);
envelope.addEventListener('keypress', (e)=>{ if(e.key === 'Enter') openEnvelope(); });

function typeLetter(){
  salutationEl.textContent = "Untuk " + NAMA_PANGGILAN + ",";
  let i = 0;
  const cursor = document.createElement('span');
  cursor.className = 'cursor';
  letterTextEl.textContent = '';
  letterTextEl.appendChild(cursor);

  function step(){
    if(i < ISI_SURAT.length){
      cursor.insertAdjacentText('beforebegin', ISI_SURAT.charAt(i));
      i++;
      setTimeout(step, 22);
    } else {
      cursor.remove();
      signatureEl.style.transition = 'opacity 0.8s ease';
      signatureEl.style.opacity = '1';
      btnNext.style.display = 'inline-block';
      requestAnimationFrame(()=> btnNext.classList.add('ready'));
    }
  }
  step();
}

const btnNext = document.getElementById('btnNext');
btnNext.addEventListener('click', ()=>{
  letterScene.classList.remove('show');
  letterScene.style.display = 'none';
  questionScene.classList.add('show');
});

// Playful "Nanti dulu" button dodges the cursor
const btnNo = document.getElementById('btnNo');
const btnYes = document.getElementById('btnYes');
const counterNote = document.getElementById('counterNote');
let dodgeCount = 0;

function dodge(){
  dodgeCount++;
  if(dodgeCount === 1){
    counterNote.style.transition = 'opacity 0.5s ease';
    counterNote.style.opacity = '1';
  }
  const margin = 60;
  const maxX = window.innerWidth - margin*2;
  const maxY = window.innerHeight - margin*2;
  const newX = margin + Math.random()*maxX;
  const newY = margin + Math.random()*maxY;
  btnNo.classList.add('runaway');
  btnNo.style.left = newX + 'px';
  btnNo.style.top = newY + 'px';

  // shrink it slightly each time, gently teasing
  const scale = Math.max(0.6, 1 - dodgeCount*0.06);
  btnNo.style.fontSize = (15*scale) + 'px';
  btnNo.style.padding = (14*scale) + 'px ' + (28*scale) + 'px';
}

btnNo.addEventListener('mouseenter', dodge);
btnNo.addEventListener('touchstart', (e)=>{ e.preventDefault(); dodge(); });

btnYes.addEventListener('click', ()=>{
  questionScene.classList.remove('show');
  questionScene.style.display = 'none';
  finalScene.classList.add('show');
  burstHearts();
});

function burstHearts(){
  const hearts = ["💖","💕","✨","🌸"];
  for(let i=0;i<24;i++){
    const h = document.createElement('div');
    h.className = 'petal';
    h.textContent = hearts[Math.floor(Math.random()*hearts.length)];
    h.style.left = Math.random()*100 + 'vw';
    h.style.top = '-5vh';
    h.style.animationDuration = (4 + Math.random()*4) + 's';
    h.style.animationDelay = (Math.random()*1.5) + 's';
    h.style.fontSize = (16 + Math.random()*16) + 'px';
    document.body.appendChild(h);
    setTimeout(()=> h.remove(), 9000);
  }
}
