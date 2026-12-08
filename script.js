
/* OPEN WEBSITE */
function startWebsite() {
    const opening = document.getElementById("opening");
    const website = document.getElementById("mainWebsite");

    opening.classList.add("hide");

    setTimeout(() => {
        opening.style.display = "none";
        website.classList.add("show");

        // Mulai animasi foto setelah website dibuka
        startFallingPhotos();
    }, 800);
}

/* SECRET MESSAGE */
function openSecret() {
    const secret = document.getElementById("secretMessage");

    secret.classList.toggle("show");

    if (secret.classList.contains("show")) {
        secret.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}

/* FALLING PHOTOS */
const photoContainer = document.getElementById("fallingPhotos");

const photoList = [
    "img/a1.jpeg",
    "img/a2.jpeg",
    "img/a3.jpeg",
    "img/a4.jpeg"
];

let photoInterval;

function createFallingPhoto() {
    if (!photoContainer) return;

    const photo = document.createElement("div");
    photo.className = "falling-photo";

    const img = document.createElement("img");

    img.src = photoList[
        Math.floor(Math.random() * photoList.length)
    ];

    img.alt = "Little memory";

    img.onerror = function () {
        photo.remove();
    };

    photo.appendChild(img);

    photo.style.left = Math.random() * 90 + "%";

    const duration = 8 + Math.random() * 6;

    photo.style.animationDuration = duration + "s";

    photoContainer.appendChild(photo);

    setTimeout(() => {
        photo.remove();
    }, duration * 1000);
}

function startFallingPhotos() {
    if (photoInterval) return;

    // Foto pertama muncul bertahap
    for (let i = 0; i < 5; i++) {
        setTimeout(createFallingPhoto, i * 500);
    }

    // Foto terus berjatuhan
    photoInterval = setInterval(createFallingPhoto, 1300);
}

/* REVEAL ANIMATION */
const revealElements = document.querySelectorAll(
    ".message-card, .polaroid, .section-heading, .last-card"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});

/* FLOATING HEARTS */
function createHeart() {
    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.innerHTML = Math.random() > 0.5 ? "♡" : "✿";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";
    heart.style.fontSize = (12 + Math.random() * 15) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 1800);
