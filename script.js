/* =====================================================
   A. YOUR CONTENT — edit everything in this block
   ===================================================== */

/* Text for the "No" answer, and how long it shows (milliseconds) */
const NO_TEXT = "ikaw yan e, sus";
const NO_DELAY = 2200;

/* PHOTOS (Part 3)
   - src:    path or link to the picture, e.g. "photos/us1.jpg". Leave "" to show the emoji placeholder.
   - emoji:  shown while src is empty
   - title / letter: the mini letter that opens when the photo is tapped
   Add or remove lines freely. Use \n for a new line in a letter. */
const PHOTOS = [
  { src: "images/12.png", emoji: "🌸", 
    title: "December 08, 2025", 
    letter: "Hi? prettyyy" },

  { src: "images/13.png", emoji: "🎀", 
    title: "December 08, 2025",       
    letter: "Happy Debut, Teyaa" },

  { src: "images/9.png", emoji: "🍰", 
    title: "December 08, 2025",         
    letter: "Mukha kang naiyakkk, soafer saya mo siguro nung time na 'to" },

  { src: "images/14.png", emoji: "🌻", 
    title: "December 08, 2025",            
    letter: "Mga day ones!!" },

  { src: "images/11.png", emoji: "✨", 
    title: "March 30, 2026",    
    letter: "You look so beautiful here! kaya sinama ko dito ehehe. Happy Graduation day!" },

  { src: "images/3.jpeg", emoji: "💛", 
    title: "Coffee & Beyond",         
    letter: "Nakita ko sa gallery ko, di ko tanda context HAHAHAH, miss ko na SHS" },

  { src: "images/8.png", emoji: "🎈", 
    title: "With High Honors💜\n 2nd Sem 1st Quarter",           
    letter: "panahong kinakaya pa ang acads" },

  { src: "images/10.png", emoji: "💜", 
    title: "Grade 12 Honors ✨ 1st Sem 1st Quarter",               
    letter: "Unang certificate with honors Grade 12 💜" },

  { src: "images/5.jpg", emoji: "🎀", 
    title: "Retreat 🌻 August 2025",       
    letter: "Tanda mo 'to? yung lahat tayo walang phone kasi kinuha ni milborn, pero natago ko yung other phone ko HAHAHAHAH, the only picture we have during that trip btw (also the day that I confessed (3rd time) HAHAHAHHA" },

  { src: "images/6.jpeg", emoji: "🍰", 
    title: "Random(?)",
    letter: "di ko rin alam bat ko nilagay here, pero ang cute tignan kahit 'di yan yung final" },

  { src: "images/2.jpeg", emoji: "🌻", 
    title: "Pangasinan 🚗",            
    letter: "I remember you sending this pic hehehe, nakita ko lang rin sa gallery ko. cute ng puppies(eh ikaw? AHHAHAHA EME syempre maganduh)" },

  { src: "images/4.jpeg", emoji: "✨", 
    title: "April 09, 2026 🏦 INTRAMUROS",    
    letter: "Mga days ones ko ✨. kahit sobrang lalayo ng lakad natin during that time, I really enjoyed it kasi kasama kayong dalawa, pare-parehas nagdusa tapos late na nakauwi. super memorable" },

  { src: "images/1.jpeg", emoji: "💛", 
    title: "Best friends(?)",
    letter: "Grabe sa heels, 'te ha. But still, I really love this pic" },

  { src: "images/7.jpg", emoji: "🎈", 
    title: "Mr. & Ms. Teen Paru-Paro 🦋 \n Novermber 27, 2026",
    letter: "recent pic of us. sana sa susunod manonood ako, tapos isa kana sa candidates 🙃. Pero legit, I hope someday you'll have the courage to do things you want to do. We only live once, sana ma-enjoy mo ang college life mo po" },

  { src: "images/15.jpg", emoji: "💜", 
    title: "Favorite thing I have 🎓 March 30, 2026",
    letter: "Pag nakita mo ID ko -- nasa likod lang 'to, i'll forever cherish this photo" },
];

/* BIRTHDAY DIALOGS (Part 4) — each one appears as you scroll
   - type:  "h1" (huge title) or "h2" (normal message)
   - text:  the main words
   - sub:   optional smaller line under it
   - anim:  how it appears → "up", "left", "right" or "zoom" */
const DIALOGS = [
  { type: "h1", 
    text: "HAPPY BIRTHDAY!!",  
    sub: "Althea Lego <3", 
    anim: "zoom" },

  { type: "h2", 
    text: "Hi, Alteyaa!! First and foremost, before you start reading this, I just want to say na sorry na ganito ang ibibigay ko sayo, pangit pa tapos parang wala masyadong effort. For a long time I've always wanted to make something like this in the past, pero hindi ko kasi alam paano and ibigay sayo, tapos ito naman na nagawa ko hindi pa maganda hays. Next time, I'll make sure na maganda, pasok sa likings mo ang website na gagawin ko para sa iyo. So, without further ado, read well!",         
    anim: "up" },

  { type: "h2", 
    text: "Hi again! Story time muna tayo hehe. Tanda mo yung unang interaction natin? Ilang beses na natin na-topic 'to, but I'll say it again here anyway. Yun yung time sa subject ni ma'am Charlotte sa EmTech, by partner. Wala talaga me kilala noon,", 
    anim: "left" },
  
  { type: "h1", 
    text: "and then I saw you.",
    anim: "up" },

  { type: "h2", 
    text: "Hindi ko rin alam kung paano kita kinausap that time, but I'm really glad that I did. dahil sa interaction na yun, naging comfy na ako sa mga susunod na paguusap natin",
    anim: "right" },

  { type: "h2", 
    text: "tuwing nagc-chat tayo noon (grade 11), I realized na SOBRANG dami nating similarities. mahilig sa movies, yung favorite color na purple (ewan ko now hihi), mahilig sa spicy foods, tapos pag nagk-kwento ka ng buhay mo, sumisigaw nalang sa utak ko na 'HUY SAMEE!' HAHAHAHA. Anyway, hindi ko rin na-realize iba na pala nararamdaman ko towards you sa mga time na yon",
    anim: "up" },

  { type: "h2", 
    text: "kung nabasa mo man yung letter (nasa book (ata)), nandun naman na yung context nyan, I can't bring myself up to say it here. Hindi 'to confession letter eh. This is your special day, so let's focus on that",
    anim: "zoom" },

  { type: "h2", 
    text: "If ever na hindi pa. Don't go now and read it, isang taon na nakalipag feel ko cringe na nilalaman nun e AHAHAHAH WAG PLEASE IRRELEVANT NA SUPER, JANUARY 9 PA YUN E",
    anim: "right" },

  { type: "h2", 
    text: "Anyways, balik sa topic", 
    anim: "left" },

  { type: "h2", 
    text: "Happy birthdayyy, Teyaa. I really hope na maging masaya ka sa birthday mo, and I hope na maging masaya ka rin sa mga susunod na birthdays mo. I hope na maging masaya ka rin sa mga susunod na years mo, and I hope na maging masaya ka rin sa mga susunod na decades mo. HAHAHAHA. I just want you to be happy, Alteyaa. I really do. And I hope na kahit papaano, nakapagpasaya ako sayo kahit konti lang(eme)", 
    anim: "left" },
  
  { type: "h2", 
    text: "I loveee you alwaysss, thank you for being my friend, being everyone's friend, and being the best person I know. I hope we're still friends in the next years ahead of us, and I hope that all of your dreams come true.",
    anim: "up" },

  { type: "h2", 
    text: "Nomnom na HAHAHAHAHA <3 see you soonn po",
    anim: "right" },
];

/* Button labels */
const LAST_BUTTON_TEXT = "FOR YOU PO 💜";   // big button at the bottom of Part 4
const FREEZE_TEXT = "Freeze photos 📌";   // button text while photos are floating
const FLOAT_TEXT  = "Let them float ✨";  // button text while photos are frozen

/* MUSIC — one song that plays on the whole website
   - Put your song in a "music" folder next to this file and write its path below.
   - Use "" (empty) for no music.
   - .mp3 works on every phone. Keep the file under a few MB so it loads fast.
   - Browsers don't allow sound before the first tap, so the music begins when she taps "Enter". */
const MUSIC = "music/Ed Sheeran - Lego House (Lyric Video).mp3";   // path to the song file
const MUSIC_VOLUME = 0.1;   // 0 = silent, 1 = full volume
const FADE_MS = 1000;       // how long the song fades in at the start

/* =====================================================
   B. SCREEN SWITCHING — shows one screen at a time
   ===================================================== */
const $ = (s) => document.querySelector(s);
let currentScreen = "enter";

function showScreen(name) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  $("#screen-" + name).classList.add("active");
  currentScreen = name;
}

/* =====================================================
   C. PART 1 & 2 — ENTER + QUESTION
   ===================================================== */
$("#enter-btn").onclick = () => showScreen("question");
$("#yes-btn").onclick = () => showScreen("photos");
$("#no-btn").onclick = () => {
  $("#no-text").textContent = NO_TEXT;
  $("#no-btn").disabled = $("#yes-btn").disabled = true;
  setTimeout(() => showScreen("photos"), NO_DELAY);
};

/* =====================================================
   D. PART 3 — FLOATING PHOTOS + POPUP LETTER
   ===================================================== */
const rand = (a, b) => Math.random() * (b - a) + a;
const floaters = [];
let modalOpen = false;
let frozen = false;   // true = photos stay in a fixed spot

/* Freeze / float toggle button */
$("#freeze-btn").textContent = FREEZE_TEXT;
$("#freeze-btn").onclick = () => {
  frozen = !frozen;
  $("#screen-photos").classList.toggle("frozen", frozen);   // CSS lines the photos up in a column
  $("#floaters").scrollTop = 0;                              // start at the first photo
  $("#freeze-btn").textContent = frozen ? FLOAT_TEXT : FREEZE_TEXT;
};

PHOTOS.forEach((p) => {
  const el = document.createElement("button");
  el.className = "float";
  el.innerHTML = p.src ? `<img src="${p.src}" alt="">` : p.emoji;
  const size = rand(84, 132);
  el.style.width = el.style.height = size + "px";
  const f = {
    el, size,
    x: rand(0, innerWidth - size), y: rand(0, innerHeight - size),
    vx: rand(0.25, 0.7) * (Math.random() < .5 ? -1 : 1),   // ← speed: change these numbers
    vy: rand(0.25, 0.7) * (Math.random() < .5 ? -1 : 1),
    rot: rand(-14, 14),
  };
  el.onclick = () => openLetter(p);
  $("#floaters").appendChild(el);
  floaters.push(f);
});

function floatLoop() {
  if (currentScreen === "photos" && !modalOpen && !frozen) {
    floaters.forEach((f) => {
      f.x += f.vx; f.y += f.vy;
      if (f.x < 0 || f.x > innerWidth - f.size)  { f.vx *= -1; f.x = Math.max(0, Math.min(f.x, innerWidth - f.size)); }
      if (f.y < 0 || f.y > innerHeight - f.size) { f.vy *= -1; f.y = Math.max(0, Math.min(f.y, innerHeight - f.size)); }
      f.el.style.transform = `translate(${f.x}px, ${f.y}px) rotate(${f.rot}deg)`;
    });
  }
  requestAnimationFrame(floatLoop);
}
floatLoop();

function openLetter(p) {
  $("#m-pic").innerHTML = p.src ? `<img src="${p.src}" alt="">` : p.emoji;
  $("#m-title").textContent = p.title;
  $("#m-letter").textContent = p.letter;
  $("#modal").classList.add("open");
  modalOpen = true;
}
function closeLetter() { $("#modal").classList.remove("open"); modalOpen = false; }
$("#m-close").onclick = closeLetter;
$("#modal").onclick = (e) => { if (e.target.id === "modal") closeLetter(); };
$("#photos-next").onclick = () => showScreen("birthday");

/* =====================================================
   E. PART 4 — BIRTHDAY DIALOGS (scroll animations)
   ===================================================== */
const scroller = $("#scroller");

DIALOGS.forEach((d) => {
  const box = document.createElement("div");
  box.className = "dialog";
  box.innerHTML = `<div class="inner anim-${d.anim || "up"}">
      <${d.type}></${d.type}>${d.sub ? '<p class="sub"></p>' : ""}</div>`;
  box.querySelector(d.type).textContent = d.text;
  if (d.sub) box.querySelector(".sub").textContent = d.sub;
  scroller.appendChild(box);
});

/* last section: the big button to the next part */
const last = document.createElement("div");
last.className = "dialog";
last.innerHTML = `<div class="inner anim-zoom"><button class="btn btn-big" id="last-btn"></button></div>`;
scroller.appendChild(last);
$("#last-btn").textContent = LAST_BUTTON_TEXT;
$("#last-btn").onclick = () => showScreen("canvas");

/* reveal each dialog when it scrolls into view */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => e.target.classList.toggle("show", e.isIntersecting));
}, { root: scroller, threshold: 0.5 });
scroller.querySelectorAll(".inner").forEach((el) => io.observe(el));

/* hide the little arrow once she starts scrolling */
scroller.addEventListener("scroll", () => { $("#scroll-arrow").style.opacity = scroller.scrollTop > 40 ? 0 : 1; });

/* =====================================================
   E2. BACKGROUND MUSIC (the song is set by MUSIC at the top of the script)
   ===================================================== */
const bgm = $("#bgm");
bgm.volume = 0;
let started = false;     // becomes true after her first tap (browsers block sound before that)
let muted = false;
let fadeTimer;

/* smoothly change the volume (note: iPhones ignore volume changes, so there the song simply starts/stops) */
function fadeTo(target, ms, done) {
  clearInterval(fadeTimer);
  const start = bgm.volume, steps = 20;
  let i = 0;
  fadeTimer = setInterval(() => {
    i++;
    bgm.volume = Math.max(0, Math.min(1, start + (target - start) * (i / steps)));
    if (i >= steps) { clearInterval(fadeTimer); if (done) done(); }
  }, ms / steps);
}

/* start the song (it loops until the site is closed) */
function startMusic() {
  if (started || !MUSIC) return;
  started = true;
  bgm.src = MUSIC;
  bgm.play().then(() => fadeTo(MUSIC_VOLUME, FADE_MS)).catch(() => {});   // if the file is missing, the site just stays silent
}

/* the first tap anywhere unlocks sound and starts the music */
window.addEventListener("pointerdown", startMusic, { once: true });

/* mute / unmute button — the song keeps its place while muted */
$("#mute-btn").onclick = () => {
  muted = !muted;
  bgm.muted = muted;
  $("#mute-btn").textContent = muted ? "🔇" : "🔊";
  $("#mute-btn").setAttribute("aria-label", muted ? "Unmute music" : "Mute music");
  $("#mute-btn").setAttribute("aria-pressed", String(muted));
};

/* pause the music when she leaves the page or locks her phone, resume when she comes back */
document.addEventListener("visibilitychange", () => {
  if (document.hidden) bgm.pause();
  else if (started) bgm.play().catch(() => {});
});

/* =====================================================
   F. PART 5 — FINAL SCREEN
   The GIF lives inside <section id="screen-canvas"> above,
   and its styling is under "8. PART 5" in the <style> block.
   ===================================================== */