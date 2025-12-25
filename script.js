/* =============================
   ELEMENTS
============================= */
const wrapper     = document.querySelector(".ribbon-wrapper");
const ribbonSVG   = document.querySelector(".ribbon-svg");
const ribbonPath  = document.querySelector("#ribbonPath");
const bow         = document.querySelector(".bow");
const ornaments   = document.querySelectorAll(".ornament");
const balls       = document.querySelectorAll(".ball-ornament");
const bellSound   = document.querySelector("#bellSound");

/* =============================
   PHYSICS SETTINGS
============================= */
let y = -320;
let velocity = 0;
const gravity = 1.3;
const damping = 0.55;
let settled = false;

/* =============================
   DROP + BOUNCE
============================= */
function dropBounce() {
    velocity += gravity;
    y += velocity;

    if (y >= 0) {
        y = 0;
        velocity *= -damping;

        if (Math.abs(velocity) < 0.6 && !settled) {
            settled = true;
            onRibbonStop();
        }
    }

    wrapper.style.transform = `translateY(${y}px)`;

    if (!settled) {
        requestAnimationFrame(dropBounce);
    }
}

/* =============================
   START ON LOAD / RELOAD
============================= */
window.addEventListener("load", () => {
    dropBounce();
});

/* =============================
   SAAT RIBBON BERHENTI
============================= */
function onRibbonStop() {

    /* glow ribbon */
    ribbonSVG.classList.add("ribbon-glow");

    /* swing bow + bells */
    bow.classList.add("swing");
    ornaments.forEach(o => o.classList.add("swing"));

    /* swing ball ornaments */
    balls.forEach(ball => {
        ball.classList.add("swing");
        ball.classList.add("glow");
    });

    /* animasi lengkung */
    animateRibbonCurve();

    /* audio lonceng */
    playBell();

    /* sparkle */
    startSparkleBeat();
}

/* =============================
   AUDIO BELL (AUTO ON LOAD)
============================= */
function playBell() {
    if (!bellSound) return;

    bellSound.volume = 0.4;
    bellSound.loop = true;

    bellSound.play().catch(() => {
        // fallback jika browser block autoplay
        document.addEventListener("click", () => {
            bellSound.play();
        }, { once: true });
    });
}

/* =============================
   RIBBON CURVE ANIMATION (SVG)
============================= */
let curvePhase = 0;

function animateRibbonCurve() {
    curvePhase += 0.03;

    const controlY = 120 + Math.sin(curvePhase) * 14;

    ribbonPath.setAttribute(
        "d",
        `M0,40 Q500,${controlY} 1000,40`
    );

    requestAnimationFrame(animateRibbonCurve);
}

/* =============================
   ✨ SPARKLE
============================= */
function createSparkle() {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";

    const rect = wrapper.getBoundingClientRect();
    sparkle.style.left = Math.random() * rect.width + "px";
    sparkle.style.top  = Math.random() * 120 + 30 + "px";

    wrapper.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 1800);
}

/* =============================
   🎵 SPARKLE BEAT SYNC
============================= */
function startSparkleBeat() {
    setInterval(() => {
        createSparkle();
        createSparkle();
    }, 900); // tempo lonceng
}
