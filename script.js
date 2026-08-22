document.addEventListener("DOMContentLoaded", function () {

    const welcomeScreen = document.getElementById("welcomeScreen");
    const birthdayPage = document.getElementById("birthdayPage");

    const openButton = document.getElementById("openButton");
    const wishButton = document.getElementById("wishButton");

    const letter = document.getElementById("letter");
    const effects = document.getElementById("effects");


    // Kiểm tra HTML có đầy đủ không
    if (
        !welcomeScreen ||
        !birthdayPage ||
        !openButton ||
        !wishButton ||
        !letter ||
        !effects
    ) {
        console.error("❌ Không tìm thấy một phần tử HTML cần thiết.");
        return;
    }


    // =========================
    // MỞ QUÀ
    // =========================

    openButton.addEventListener("click", function () {

        welcomeScreen.style.opacity = "0";
        welcomeScreen.style.transition = "opacity 0.8s ease";

        setTimeout(function () {

            welcomeScreen.classList.add("hidden");

            birthdayPage.classList.remove("hidden");

            createConfetti(100);
            createHearts(15);

        }, 800);

    });


    // =========================
    // NHẬN LỜI CHÚC
    // =========================

    wishButton.addEventListener("click", function () {

        letter.classList.remove("hidden");

        setTimeout(function () {

            letter.scrollIntoView({
                behavior: "smooth"
            });

        }, 100);

        createConfetti(80);
        createHearts(25);

    });


    // =========================
    // CONFETTI
    // =========================

    function createConfetti(amount) {

        for (let i = 0; i < amount; i++) {

            const confetti = document.createElement("div");

            confetti.classList.add("confetti");

            confetti.style.left =
                Math.random() * 100 + "vw";

            const size =
                Math.random() * 8 + 5;

            confetti.style.width =
                size + "px";

            confetti.style.height =
                size + "px";

            if (Math.random() > 0.5) {

                confetti.style.borderRadius = "50%";

            }

            confetti.style.animationDuration =
                Math.random() * 3 + 3 + "s";

            confetti.style.animationDelay =
                Math.random() * 1 + "s";

            effects.appendChild(confetti);

            setTimeout(function () {

                confetti.remove();

            }, 7000);

        }

    }


    // =========================
    // TIM BAY
    // =========================

    function createHearts(amount) {

        for (let i = 0; i < amount; i++) {

            const heart = document.createElement("div");

            heart.classList.add("heart");

            heart.textContent =
                Math.random() > 0.5
                    ? "💖"
                    : "💕";

            heart.style.left =
                Math.random() * 100 + "vw";

            heart.style.fontSize =
                Math.random() * 20 + 15 + "px";

            heart.style.animationDuration =
                Math.random() * 2 + 3 + "s";

            effects.appendChild(heart);

            setTimeout(function () {

                heart.remove();

            }, 6000);

        }

    }


    // =========================
    // CONFETTI TỰ ĐỘNG
    // =========================

    setInterval(function () {

        if (!birthdayPage.classList.contains("hidden")) {

            createConfetti(15);

        }

    }, 8000);

});
