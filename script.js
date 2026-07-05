// Gift Button

const giftButton = document.getElementById("giftButton");
const closeButton = document.getElementById("closeButton");
const message = document.getElementById("message");
const birthdayMusic = document.getElementById("birthdayMusic");

function playMusic() {
    if (!birthdayMusic) return;

    birthdayMusic.volume = 0.35;
    birthdayMusic.play().catch(() => {});
}

window.addEventListener("load", playMusic);
document.addEventListener("click", playMusic, { once: true });

giftButton.addEventListener("click", () => {
    message.classList.add("show");
    createConfetti();
});

closeButton.addEventListener("click", () => {
    message.classList.remove("show");
});

message.addEventListener("click", (e) => {
    if (e.target === message) {
        message.classList.remove("show");
    }
});


// ===========================
// Canvas Confetti
// ===========================

const canvas = document.createElement("canvas");
document.body.appendChild(canvas);

canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.pointerEvents = "none";
canvas.style.zIndex = "999";

const ctx = canvas.getContext("2d");

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


let confetti = [];

function createConfetti() {

    confetti = [];

    for (let i = 0; i < 250; i++) {

        confetti.push({

            x: Math.random() * canvas.width,

            y: Math.random() * canvas.height - canvas.height,

            size: Math.random() * 8 + 3,

            speed: Math.random() * 4 + 2,

            color: `hsl(${Math.random()*360},100%,60%)`

        });

    }

}

function animateConfetti() {

    ctx.clearRect(0,0,canvas.width,canvas.height);

    confetti.forEach(c=>{

        c.y += c.speed;

        ctx.fillStyle = c.color;

        ctx.fillRect(c.x,c.y,c.size,c.size);

        if(c.y>canvas.height){

            c.y=-20;

        }

    });

    requestAnimationFrame(animateConfetti);

}

animateConfetti();


// ===========================
// Floating Hearts
// ===========================

function heart(){

    const h=document.createElement("div");

    h.innerHTML="💖";

    h.style.position="fixed";

    h.style.left=Math.random()*100+"vw";

    h.style.bottom="-50px";

    h.style.fontSize=(20+Math.random()*20)+"px";

    h.style.pointerEvents="none";

    h.style.animation="floatHeart 6s linear";

    document.body.appendChild(h);

    setTimeout(()=>{

        h.remove();

    },6000);

}

setInterval(heart,800);


// ===========================
// Floating Stars
// ===========================

function star(){

    const s=document.createElement("div");

    s.innerHTML="✨";

    s.style.position="fixed";

    s.style.left=Math.random()*100+"vw";

    s.style.top=Math.random()*100+"vh";

    s.style.opacity=Math.random();

    s.style.fontSize=(10+Math.random()*20)+"px";

    document.body.appendChild(s);

    setTimeout(()=>{

        s.remove();

    },4000);

}

setInterval(star,700);


// ===========================
// Typewriter Effect
// ===========================

const title=document.querySelector(".hero h2");

const text=title.innerText;

title.innerText="";

let i=0;

function type(){

    if(i<text.length){

        title.innerHTML+=text.charAt(i);

        i++;

        setTimeout(type,120);

    }

}

type();


// ===========================
// Auto Scroll Glow
// ===========================

window.addEventListener("scroll",()=>{

    document.querySelectorAll(".card").forEach(card=>{

        const top=card.getBoundingClientRect().top;

        if(top<window.innerHeight-100){

            card.style.transform="translateY(0px)";

            card.style.opacity="1";

        }

    });

});
