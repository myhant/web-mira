// =====================================
// MIRABELLE - WANDERING MASCOTS 2.0
// =====================================

const mascots = [...document.querySelectorAll(".mascot")];

const world = document.querySelector(".mascot-world");

if (!world || !mascots.length) {
    console.warn("Mascot world not found!");
} else {

// =====================================
// 1. PERSONALITIES
// =====================================

const greetings = [
    "Haloooo~ ♡",
    "Hihihi!",
    "Hehehe~",
    "Yayyyy!!",
    "Love youu ♡",
    "Boop boop!",
    "Mei Mei!",
    "Pipsqueak!",
    "Hehe bắt được anh hong?",
    "Đừng có kéo anhhh!",
    "Áaaaa chóng mặt!",
    "Ôm ôm ♡"
];

const clickEffects = [
    "💗", "💕", "♡", "✨", "⭐",
    "🌸", "🎀", "💫", "🩷", "✿"
];

const dragReactions = [
    "Áaaaa!",
    "Thả Trú Bélll raaa!",
    "Quay cuồng quá!",
    "Hông chịu đâu!",
    "Ủa đi đâu zậy?",
    "Huhu chóng mặt ♡",
    "Boing boing!",
    "Bắt được anh hông?"
];

const chaseReactions = [
    "Đợi Trú Bélll!",
    "Bắt được rùi!",
    "Chạy điiii!",
    "Hehehe!",
    "Tụi mình đi chơi nha!",
    "Lêu lêu ♡"
];

// =====================================
// 2. MOVER DATA
// =====================================

const movers = [];

mascots.forEach((mascot, index) => {

    const bubble = mascot.querySelector("span");

    const mover = {
        x: 0,
        y: 0,
        tx: 0,
        ty: 0,

        speed: 0.012 + Math.random() * 0.012,

        dragging: false,
        dx: 0,
        dy: 0,

        startX: 0,
        startY: 0,
        moved: false,

        nextMove: 0,
        chasing: false
    };

    movers.push(mover);

    mascot.style.left = "0";
    mascot.style.top = "0";
    mascot.style.animation = "none";

    // =================================
    // POSITION
    // =================================

    function updatePosition() {
        mascot.style.transform =
            `translate3d(${mover.x}px, ${mover.y}px, 0)`;
    }

    // =================================
    // MOVEMENT BOUNDS
    // =================================

    function getBounds() {
    return {
        minX: -mascot.offsetWidth,
        maxX: window.innerWidth,
        minY: -mascot.offsetHeight,
        maxY: window.innerHeight
    };
}

    // =================================
    // RANDOM DESTINATION
    // =================================

    function newDestination() {

        const bounds = getBounds();

        mover.tx =
            bounds.minX +
            Math.random() * (bounds.maxX - bounds.minX);

        mover.ty =
            bounds.minY +
            Math.random() * (bounds.maxY - bounds.minY);

        mover.nextMove =
            Date.now() + 2500 + Math.random() * 3500;
    }

    const bounds = getBounds();

    mover.x =
        bounds.minX +
        Math.random() * (bounds.maxX - bounds.minX);

    mover.y =
        bounds.minY +
        Math.random() * (bounds.maxY - bounds.minY);

    newDestination();
    updatePosition();

    // =================================
    // BUBBLE MESSAGE
    // =================================

    function say(message) {

        if (!bubble) return;

        bubble.textContent = message;

        mascot.classList.add("talking");

        clearTimeout(mascot.hideTimer);

        mascot.hideTimer = setTimeout(() => {
            mascot.classList.remove("talking");
        }, 2500);
    }

    // =================================
    // 3. CLICK PARTICLES
    // =================================

    function burstParticles() {

        const rect = mascot.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const amount = 12;

        for (let i = 0; i < amount; i++) {

            const particle = document.createElement("div");

            particle.className = "mascot-particle";

            particle.textContent =
                clickEffects[
                    Math.floor(Math.random() * clickEffects.length)
                ];

            particle.style.left = centerX + "px";
            particle.style.top = centerY + "px";

            const angle = Math.random() * Math.PI * 2;
            const distance = 45 + Math.random() * 65;

            particle.style.setProperty(
                "--move-x",
                Math.cos(angle) * distance + "px"
            );

            particle.style.setProperty(
                "--move-y",
                Math.sin(angle) * distance + "px"
            );

            world.appendChild(particle);

            setTimeout(() => particle.remove(), 1100);
        }

        // Pop animation
        mascot.classList.remove("pop");

        void mascot.offsetWidth;

        mascot.classList.add("pop");

        setTimeout(() => {
            mascot.classList.remove("pop");
        }, 450);

        say(
            greetings[Math.floor(Math.random() * greetings.length)]
        );
    }

    // =================================
    // 4. POINTER DOWN
    // =================================

    mascot.addEventListener("pointerdown", e => {

        if (e.button !== 0 && e.pointerType === "mouse") return;

        mover.dragging = true;
        mover.moved = false;

        mover.startX = e.clientX;
        mover.startY = e.clientY;

        mover.dx = e.clientX - mover.x;
        mover.dy = e.clientY - mover.y;

        mover.tx = mover.x;
        mover.ty = mover.y;

        mascot.classList.remove("chasing");
        mover.chasing = false;

        mascot.classList.add("dragging");

        mascot.setPointerCapture(e.pointerId);
    });

    // =================================
    // 5. POINTER MOVE
    // =================================

    mascot.addEventListener("pointermove", e => {

        if (!mover.dragging) return;

        const distance = Math.hypot(
            e.clientX - mover.startX,
            e.clientY - mover.startY
        );

        if (distance > 7) {
            mover.moved = true;
        }

        if (!mover.moved) return;

        const bounds = getBounds();

        mover.x = Math.max(
            bounds.minX,
            Math.min(bounds.maxX, e.clientX - mover.dx)
        );

        mover.y = Math.max(
            bounds.minY,
            Math.min(bounds.maxY, e.clientY - mover.dy)
        );

        mover.tx = mover.x;
        mover.ty = mover.y;

        updatePosition();
    });

    // =================================
    // 6. POINTER UP
    // =================================

    mascot.addEventListener("pointerup", () => {

        if (!mover.dragging) return;

        mover.dragging = false;

        mascot.classList.remove("dragging");

        if (mover.moved) {

            // Thả mascot
            say(
                dragReactions[
                    Math.floor(Math.random() * dragReactions.length)
                ]
            );

            burstSmallParticles();

        } else {

            // Click mascot
            burstParticles();
        }

        newDestination();
    });

    mascot.addEventListener("pointercancel", () => {

        mover.dragging = false;
        mover.moved = false;

        mascot.classList.remove("dragging");

        newDestination();
    });

    // =================================
    // SMALL PARTICLES WHEN DRAGGING
    // =================================

    function burstSmallParticles() {

        const rect = mascot.getBoundingClientRect();

        for (let i = 0; i < 5; i++) {

            const particle = document.createElement("div");

            particle.className = "mascot-particle";
            particle.textContent = ["💫", "⭐", "♡"][
                Math.floor(Math.random() * 3)
            ];

            particle.style.left =
                rect.left + Math.random() * rect.width + "px";

            particle.style.top =
                rect.top + Math.random() * rect.height + "px";

            particle.style.setProperty(
                "--move-x",
                (Math.random() - .5) * 70 + "px"
            );

            particle.style.setProperty(
                "--move-y",
                -Math.random() * 70 + "px"
            );

            world.appendChild(particle);

            setTimeout(() => particle.remove(), 1100);
        }
    }

    mover.newDestination = newDestination;
    mover.updatePosition = updatePosition;
    mover.say = say;
});

// =====================================
// 7. CHASE SYSTEM
// =====================================

let chaseTimer = null;

function startChase() {

    if (movers.length < 2) return;

    const available = movers
        .map((mover, index) => ({ mover, index }))
        .filter(item => !item.mover.dragging);

    if (available.length < 2) return;

    // Chọn hai bé ngẫu nhiên
    const firstIndex = Math.floor(
        Math.random() * available.length
    );

    const leader = available[firstIndex];

    const others = available.filter(
        item => item.index !== leader.index
    );

    const follower =
        others[Math.floor(Math.random() * others.length)];

    const leaderMascot = mascots[leader.index];
    const followerMascot = mascots[follower.index];

    const leaderMover = leader.mover;
    const followerMover = follower.mover;

    leaderMover.say(
        chaseReactions[
            Math.floor(Math.random() * chaseReactions.length)
        ]
    );

    leaderMascot.classList.add("chasing");
    followerMascot.classList.add("chasing");

    leaderMover.chasing = true;
    followerMover.chasing = true;

    // Bé thứ hai đuổi theo bé đầu tiên
    const chaseInterval = setInterval(() => {

        if (followerMover.dragging || leaderMover.dragging) return;

        followerMover.tx =
            leaderMover.x + (Math.random() - .5) * 80;

        followerMover.ty =
            leaderMover.y + (Math.random() - .5) * 80;

        followerMover.speed = .035;

    }, 450);

    setTimeout(() => {

        clearInterval(chaseInterval);

        [leader, follower].forEach(item => {

            item.mover.chasing = false;
            item.mover.speed = 0.012 + Math.random() * 0.012;

            item.mover.newDestination();

            mascots[item.index].classList.remove("chasing");
        });

        followerMover.say("Hahaha bắt được rùi! ♡");

    }, 4500 + Math.random() * 2000);
}

// =====================================
// 8. RANDOM CHASE TIMING
// =====================================

function scheduleChase() {

    chaseTimer = setTimeout(() => {

        startChase();

        scheduleChase();

    }, 9000 + Math.random() * 10000);
}

scheduleChase();

// =====================================
// 9. MAIN ANIMATION
// =====================================

function animateMascots() {

    const now = Date.now();

    movers.forEach((mover, index) => {

        if (mover.dragging) return;

        if (now >= mover.nextMove) {

            if (!mover.chasing) {
                mover.newDestination();
            }
        }

        mover.x += (mover.tx - mover.x) * mover.speed;
        mover.y += (mover.ty - mover.y) * mover.speed;

        mover.updatePosition();
    });

    requestAnimationFrame(animateMascots);
}

animateMascots();

// =====================================
// 10. RESPONSIVE
// =====================================

window.addEventListener("resize", () => {

    movers.forEach((mover, index) => {

        const mascot = mascots[index];

        const bounds = {
            maxX: Math.max(
                15,
                window.innerWidth - mascot.offsetWidth - 15
            ),

            maxY: Math.max(
                15,
                window.innerHeight - mascot.offsetHeight - 15
            )
        };

        mover.x = Math.min(mover.x, bounds.maxX);
        mover.y = Math.min(mover.y, bounds.maxY);

        mover.newDestination();
        mover.updatePosition();
    });
});

}

// =====================================
// MIRABELLE - MASCOT ON / OFF
// =====================================

const mascotToggle = document.getElementById("mascot-toggle");

if (mascotToggle && world) {

    let mascotEnabled = true;

    mascotToggle.addEventListener("click", () => {

        mascotEnabled = !mascotEnabled;

        if (mascotEnabled) {

            world.classList.remove("mascots-disabled");

            mascotToggle.classList.remove("is-off");

            mascotToggle.querySelector(".toggle-icon").textContent = "🐻";

            mascotToggle.querySelector(".toggle-text").textContent =
                "MASCOT ON";

            mascotToggle.setAttribute("aria-pressed", "true");

        } else {

            world.classList.add("mascots-disabled");

            mascotToggle.classList.add("is-off");

            mascotToggle.querySelector(".toggle-icon").textContent = "💤";

            mascotToggle.querySelector(".toggle-text").textContent =
                "MASCOT OFF";

            mascotToggle.setAttribute("aria-pressed", "false");
        }

    });

    mascotToggle.setAttribute("aria-pressed", "true");
}