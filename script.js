// MOVE TO THE MONEY QUESTION
function showMoney() {

    celebrateHearts();

    setTimeout(() => {

        document.getElementById("first").classList.add("hidden");

        document.getElementById("second").classList.remove("hidden");

    }, 1000);

}


// SHOW THE FINAL MESSAGE
function moneyYes() {

    document.getElementById("second").classList.add("hidden");

    document.getElementById("third").classList.remove("hidden");

    clearInterval(heartInterval);

    launchFireworks();

}



// MAKE THE NO BUTTON RUN AWAY
function runAway(button) {

    button.style.position = "fixed";

    const maxX = window.innerWidth - button.offsetWidth - 20;

    const maxY = window.innerHeight - button.offsetHeight - 20;

    const randomX = Math.random() * maxX;

    const randomY = Math.random() * maxY;

    button.style.left = Math.max(10, randomX) + "px";

    button.style.top = Math.max(10, randomY) + "px";

}
// CREATE FLOATING HEARTS

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");

    heart.innerHTML = ["❤️", "💕", "💗", "💖", "💘"][
        Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (Math.random() * 3 + 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// CREATE A NEW HEART EVERY 500 MILLISECONDS

let heartInterval = setInterval(createHeart, 500);
// HEART CELEBRATION EFFECT

function celebrateHearts() {

    for (let i = 0; i < 30; i++) {

        const heart = document.createElement("div");

        heart.className = "celebration-heart";

        heart.innerHTML = ["❤️", "💕", "💗", "💖"][
            Math.floor(Math.random() * 4)
        ];

        heart.style.left = "50%";
        heart.style.top = "50%";

        heart.style.setProperty("--x", (Math.random() * 500 - 250) + "px");

        heart.style.setProperty("--y", (Math.random() * 500 - 250) + "px");

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 1500);
    }
}
// FIREWORKS CELEBRATION

function launchFireworks() {

    const colors = [
        "#ff1493",
        "#ffd700",
        "#00ffff",
        "#ff4500",
        "#9400d3",
        "#ffffff"
    ];

    function burst() {

        const centerX = Math.random() * window.innerWidth;
        const centerY = Math.random() * (window.innerHeight * 0.6);

        for (let i = 0; i < 35; i++) {

            const spark = document.createElement("div");

            spark.className = "firework";

            spark.style.left = centerX + "px";
            spark.style.top = centerY + "px";

            spark.style.background =
                colors[Math.floor(Math.random() * colors.length)];

            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 150 + 50;

            spark.style.setProperty(
                "--x",
                Math.cos(angle) * distance + "px"
            );

            spark.style.setProperty(
                "--y",
                Math.sin(angle) * distance + "px"
            );

            document.body.appendChild(spark);

            setTimeout(() => spark.remove(), 1500);
        }
    }

    burst();
    const fireworks = setInterval(burst, 700);

    setTimeout(() => clearInterval(fireworks), 10000);
}

