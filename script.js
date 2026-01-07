const startScreen = document.getElementById("startScreen");
const scene = document.getElementById("scene");
const bg = document.getElementById("bg");
const text = document.getElementById("text");
const music = document.getElementById("music");
const cake = document.getElementById("cake");

const shivW = document.getElementById("shivWrap");
const kushW = document.getElementById("kushWrap");
const cousinW = document.getElementById("cousinWrap");
const catW = document.getElementById("catWrap");

const shiv = document.getElementById("shiv");
const kush = document.getElementById("kush");
const cousin = document.getElementById("cousin");
const cat = document.getElementById("cat");
const jai = document.getElementById("jai");

const shivB = document.getElementById("shivBubble");
const kushB = document.getElementById("kushBubble");
const cousinB = document.getElementById("cousinBubble");
const catB = document.getElementById("catBubble");

/* IMAGE SOURCES */
shiv.src = "Shiv.jpg";
kush.src = "Kush.jpg";
cousin.src = "Cousin.jpg";
cat.src = "Cat.jpg";
jai.src = "Jai.jpg";

/* TYPEWRITER TEXT */
function typeText(msg, speed = 90) {
  text.innerText = "";
  text.style.opacity = 1;
  let i = 0;
  const t = setInterval(() => {
    text.innerText += msg[i++];
    if (i >= msg.length) clearInterval(t);
  }, speed);
}

function hideText() { text.style.opacity = 0; }
function show(w, l) { w.style.left = l; w.classList.add("show"); }
function hide(w) { w.classList.remove("show"); }

function speak(b, m) {
  b.innerText = m;
  b.style.display = "block";
  setTimeout(() => b.style.display = "none", 2200);
}

/* CONFETTI */
function confetti() {
  for (let i = 0; i < 120; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = `hsl(${Math.random()*360},100%,50%)`;
    c.style.animationDuration = 2 + Math.random() * 3 + "s";
    document.body.appendChild(c);
  }
}

/* RESET FOR LOOP */
function resetScene() {
  hide(shivW); hide(kushW); hide(cousinW); hide(catW);
  jai.style.left = "-450px";
  jai.style.opacity = 0;
  cake.style.display = "none";
  hideText();
  bg.style.opacity = 1;
}

/* START */
startScreen.onclick = () => {
  startScreen.style.display = "none";
  scene.classList.remove("hidden");
  music.volume = 0.7;
  music.play();
  flow();
};

function flow() {
  resetScene();
  bg.src = "Bg1.jpg";

  setTimeout(() => typeText("INTRODUCTION"), 800);
  setTimeout(hideText, 3200);

  setTimeout(() => { show(shivW, "40%"); speak(shivB, "I'M SHIV"); }, 3600);
  setTimeout(() => hide(shivW), 5600);

  setTimeout(() => { show(kushW, "40%"); speak(kushB, "I'M GANDUBILLA"); }, 6000);
  setTimeout(() => hide(kushW), 8000);

  setTimeout(() => { show(cousinW, "40%"); speak(cousinB, "I'M LIL BROTHER"); }, 8400);
  setTimeout(() => hide(cousinW), 10400);

  setTimeout(() => bg.style.opacity = 0, 11000);
  setTimeout(() => { bg.src = "Bg2.jpg"; bg.style.opacity = 1; }, 13000);

  setTimeout(() => {
    show(catW, "55%");
    show(cousinW, "65%");
    show(kushW, "75%");
    show(shivW, "85%");
  }, 14500);

  setTimeout(() => {
    jai.style.opacity = 1;
    let x = -450;
    const walk = setInterval(() => {
      x += 8;
      jai.style.left = x + "px";
      if (x > innerWidth / 2 - 200) clearInterval(walk);
    }, 30);
  }, 15500);

  setTimeout(() => {
    cake.style.display = "block";
    speak(catB, "HAPPY BIRTHDAY!");
    speak(cousinB, "HAPPY BIRTHDAY!");
    speak(kushB, "HAPPY BIRTHDAY!");
    speak(shivB, "HAPPY BIRTHDAY!");
    typeText("HAPPY BIRTHDAY!!!", 120);
    confetti();
  }, 18000);

  /* AUTO RESTART */
  setTimeout(flow, 26000);
}
