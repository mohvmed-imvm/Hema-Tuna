"use strict";

/* ===== غيّر القيم دي بس ===== */
const PASSWORD = "1312";                 // الباسوورد
const HINT = "Hint: 😉تاريخ مميز ف حياتنا"; // تلميح للباسوورد (سيبه "" لو مش عايزه)
const NAME = "هيما";                 // اسم صاحب الجواب
const SENDER = "تونا";                    // اسم المرسل
const MESSAGE = "Happy 8 years to us, Hema ❤️ النهارده مش يوم عادي بالنسبالي، النهارده بقاله ٨ سنين على أحلى يوم في حياتنا، اليوم اللي ليه مكانة خاصة جوا قلبي مهما عدّى وقت ومهما حصل بينا. ٨ سنين على ذكرى مش بنساها، وعلى مشاعر مهما حاولت أوصفها مش هعرف أديها حقها بالكلام. عارف يا هيما، في ناس بتعدّي في حياتنا وبتسيب ذكرى، وفي ناس بتسيب حتة من روحنا معاها، وإنت بالنسبالي من الناس اللي وجودها عمره ما كان عادي. ليك مكانة جوايا مش شبه أي حد، وليك ذكريات مهما حاولت الأيام تاخدني بعيد عنها بترجعني لنفس الإحساس ونفس اليوم ونفس الفرحة. أنا بدعي من كل قلبي إن ربنا يفضل مخليك في حياتي، وإن الأيام اللي جاية تكون أحنّ علينا من اللي فاتت، وإن ربنا يكتب لنا الخير والراحة ويفرح قلوبنا، ويبعد عننا أي زعل أو وجع. بدعي إنك تفضل بخير وناجح ومبسوط، وإن ضحكتك متغيبش، وإن كل حاجة نفسك فيها ربنا يحققهالك وأشوفك دايمًا في أحسن حال. يارب مهما اختلفت بينا الطرق، تفضل الذكرى الحلوة دي عايشة جوانا، ويفضل بينا الود والمحبة، ويكون لينا نصيب في أيام أحلى وذكريات أجمل. يارب ما يحرمنيش من وجودك، ولا من كلامك، ولا من إحساسي إنك موجود في الدنيا، ويجمعنا دايمًا على كل خ";
/* ============================ */

const $ = (id) => document.getElementById(id);
const lock = $("lock"), lockCard = $("lockCard"), pass = $("pass");
const err = $("err"), stage = $("stage"), envelope = $("envelope"), page = $("page");

$("name").textContent = NAME;
$("sign").textContent = "" + SENDER;
$("hintText").textContent = HINT;

/* ---------- قلوب طايرة في الخلفية ---------- */
const ICONS = ["♡"];
function spawnFloater() {
  const el = document.createElement("span");
  el.className = "floater";
  el.textContent = ICONS[Math.floor(Math.random() * ICONS.length)];
  el.style.left = Math.random() * 100 + "%";
  el.style.fontSize = 14 + Math.random() * 22 + "px";
  el.style.setProperty("--d", 7 + Math.random() * 6 + "s");
  el.style.setProperty("--x", (Math.random() * 120 - 60) + "px");
  el.style.setProperty("--r", (Math.random() * 120 - 60) + "deg");
  $("floaters").appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}
setInterval(spawnFloater, 700);

/* ---------- انفجار كونفيتي ---------- */
const BURST = ["♡"];
function burst(x, y, count = 28) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "fx";
    el.textContent = BURST[Math.floor(Math.random() * BURST.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist = 90 + Math.random() * 230;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.fontSize = 16 + Math.random() * 20 + "px";
    el.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    el.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    el.style.setProperty("--rot", Math.random() * 720 - 360 + "deg");
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}
function burstFrom(element, count) {
  const r = element.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, count);
}

/* ---------- الباسوورد ---------- */
function checkPassword() {
  if (pass.value.trim() === PASSWORD) {
    burstFrom($("passBtn"), 24);
    stage.hidden = false;
    setTimeout(() => {
      lock.classList.add("fade-out");
      setTimeout(() => { lock.hidden = true; }, 900);
    }, 500);
  } else {
    err.textContent = "انت نسيت التاريخ ده ولا ايه🤨";
    lockCard.classList.remove("shake");
    void lockCard.offsetWidth;
    lockCard.classList.add("shake");
    pass.select();
  }
}
$("passBtn").addEventListener("click", checkPassword);
pass.addEventListener("keydown", (e) => { if (e.key === "Enter") checkPassword(); });

/* ---------- فتح الجواب ---------- */
let opened = false;
envelope.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");

  const song = $("song");
  song.volume = 0.7;
  song.play().catch(() => {});
  burstFrom(envelope, 34);

  setTimeout(() => {
    burstFrom(envelope, 40);
    stage.classList.add("fade-out");
    page.classList.add("show");
    setTimeout(() => { stage.hidden = true; startTyping(); }, 900);
  }, 1900);
});

/* ---------- كتابة الرسالة ---------- */
function startTyping() {
  const p = $("msg");
  p.classList.add("typing");
  let i = 0;
  const timer = setInterval(() => {
    p.textContent = MESSAGE.slice(0, ++i);
    if (i >= MESSAGE.length) {
      clearInterval(timer);
      p.classList.remove("typing");
    }
  }, 45);
}

/* ---------- ظهور مع الاسكرول ---------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add("in"), idx * 150);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ---------- زرار المفاجأة ---------- */
$("surpriseBtn").addEventListener("click", (e) => {
  burstFrom(e.currentTarget, 60);
  setTimeout(() => burst(window.innerWidth * 0.2, window.innerHeight * 0.4, 30), 250);
  setTimeout(() => burst(window.innerWidth * 0.8, window.innerHeight * 0.4, 30), 450);
});

/* ---------- صور ناقصة تتخبي ---------- */
document.querySelectorAll(".photos img").forEach((img) => {
  img.addEventListener("error", () => { img.closest("figure").style.display = "none"; });
});
