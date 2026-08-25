

function toggleMenu() {

    const navbar = document.getElementById("navbar");

    navbar.classList.toggle("active");

}




document.querySelectorAll("#navbar a").forEach(function(link) {

    link.addEventListener("click", function() {

        document.getElementById("navbar").classList.remove("active");

    });

});




const glow = document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "25px";
glow.style.height = "25px";
glow.style.borderRadius = "50%";
glow.style.pointerEvents = "none";
glow.style.zIndex = "9999";
glow.style.background =
    "radial-gradient(circle, #00eaff, #7c3aed, transparent)";
glow.style.transform = "translate(-50%, -50%)";
glow.style.filter = "blur(5px)";

document.body.appendChild(glow);


document.addEventListener("mousemove", function(event) {

    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";

});



const colors = [
    "#00eaff",
    "#ff00cc",
    "#7c3aed",
    "#00ff88",
    "#ffd700",
    "#ff5733"
];


for (let i = 0; i < 35; i++) {

    const particle = document.createElement("div");

    particle.style.position = "fixed";
    particle.style.width = Math.random() * 6 + 3 + "px";
    particle.style.height = particle.style.width;
    particle.style.borderRadius = "50%";
    particle.style.background =
        colors[Math.floor(Math.random() * colors.length)];

    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";

    particle.style.opacity = Math.random();

    particle.style.pointerEvents = "none";

    particle.style.zIndex = "0";

    document.body.appendChild(particle);


    function animateParticle() {

        particle.style.transform =
            `translateY(${Math.sin(Date.now() / 1000 + i) * 30}px)`;

        requestAnimationFrame(animateParticle);

    }

    animateParticle();

}



const serviceCards =
    document.querySelectorAll(".service-card");

serviceCards.forEach(function(card, index) {

    card.addEventListener("mouseenter", function() {

        const color =
            colors[index % colors.length];

        card.style.borderColor = color;

        card.style.boxShadow =
            `0 0 30px ${color}55`;

        card.style.transform =
            "translateY(-12px) scale(1.02)";

    });


    card.addEventListener("mouseleave", function() {

        card.style.borderColor =
            "rgba(255,255,255,0.06)";

        card.style.boxShadow = "none";

        card.style.transform =
            "translateY(0) scale(1)";

    });

});



const gallery =
    document.querySelectorAll(".gallery-item");

gallery.forEach(function(item, index) {

    item.addEventListener("mouseenter", function() {

        const color =
            colors[index % colors.length];

        item.style.borderColor = color;

        item.style.boxShadow =
            `0 0 35px ${color}66`;

        item.style.transform =
            "scale(1.05)";

    });


    item.addEventListener("mouseleave", function() {

        item.style.borderColor =
            "rgba(255,255,255,0.06)";

        item.style.boxShadow = "none";

        item.style.transform =
            "scale(1)";

    });

});


const welcomeText =
    document.querySelector(".welcome");

if (welcomeText) {

    const text = "WELCOME TO";

    welcomeText.textContent = "";

    let letter = 0;

    function typeWelcome() {

        if (letter < text.length) {

            welcomeText.textContent += text.charAt(letter);

            letter++;

            setTimeout(typeWelcome, 100);

        }

    }

    typeWelcome();

}




const heroTitle =
    document.querySelector(".hero h1 span");

if (heroTitle) {

    let colorIndex = 0;

    setInterval(function() {

        heroTitle.style.color =
            colors[colorIndex];

        heroTitle.style.textShadow =
            `0 0 20px ${colors[colorIndex]}`;

        colorIndex++;

        if (colorIndex >= colors.length) {

            colorIndex = 0;

        }

    }, 900);

}




const number =
    document.querySelector(".big-number");

if (number) {

    let count = 0;

    const target = 100;

    const counter = setInterval(function() {

        count++;

        number.textContent = count + "%";

        if (count >= target) {

            clearInterval(counter);

        }

    }, 20);

}



const revealElements =
    document.querySelectorAll(
        ".service-card, .cyber-card, .gallery-item, .testimonial, .why-grid > div"
    );


function revealOnScroll() {

    revealElements.forEach(function(element) {

        const position =
            element.getBoundingClientRect().top;

        const screenHeight =
            window.innerHeight;

        if (position < screenHeight - 80) {

            element.style.opacity = "1";

            element.style.transform =
                "translateY(0)";

        }

    });

}


revealElements.forEach(function(element) {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(40px)";

    element.style.transition =
        "all 0.8s ease";

});


window.addEventListener("scroll", revealOnScroll);

revealOnScroll();



const whatsapp =
    document.querySelector(".floating-whatsapp");

if (whatsapp) {

    setInterval(function() {

        whatsapp.style.transform =
            "scale(1.15)";

        setTimeout(function() {

            whatsapp.style.transform =
                "scale(1)";

        }, 300);

    }, 2000);

}




function sendMessage(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value;

    const email =
        document.getElementById("email").value;

    const subject =
        document.getElementById("subject").value;

    const message =
        document.getElementById("message").value;


    const whatsappMessage =
        `Hello MEGER TECHZONE PRINTHUB & CYBER!

Name: ${name}

Email: ${email}

Service Needed: ${subject}

Message:
${message}`;


    const whatsappURL =
        "https://wa.me/254727374133?text=" +
        encodeURIComponent(whatsappMessage);


    window.open(whatsappURL, "_blank");


    // Colorful confirmation

    showNotification(
        "🚀 Your message is being sent to MEGER TECHZONE!"
    );

}



function showNotification(message) {

    const notification =
        document.createElement("div");


    notification.textContent = message;


    notification.style.position = "fixed";

    notification.style.bottom = "100px";

    notification.style.left = "50%";

    notification.style.transform =
        "translateX(-50%)";

    notification.style.padding =
        "18px 30px";

    notification.style.borderRadius =
        "50px";

    notification.style.background =
        "linear-gradient(90deg, #00eaff, #7c3aed, #ff00cc)";

    notification.style.color = "white";

    notification.style.fontWeight = "bold";

    notification.style.boxShadow =
        "0 0 30px rgba(0,234,255,0.5)";

    notification.style.zIndex = "10000";


    document.body.appendChild(notification);


    setTimeout(function() {

        notification.style.opacity = "0";

        notification.style.transition =
            "opacity 0.5s";

        setTimeout(function() {

            notification.remove();

        }, 500);

    }, 3000);

}




const yearElements =
    document.querySelectorAll(".current-year");

yearElements.forEach(function(element) {

    element.textContent =
        new Date().getFullYear();

});


console.log(
    "%c🔥 MEGER TECHZONE PRINTHUB & CYBER 🔥",
    "color:#00eaff;font-size:20px;font-weight:bold;"
);

console.log(
    "%cCreated & Designed by Kigen Mutai",
    "color:#ff00cc;font-size:15px;font-weight:bold;"
);


const photoCards =
    document.querySelectorAll(".photo-card");

const photoModal =
    document.getElementById("photoModal");

const modalImage =
    document.getElementById("modalImage");

const modalCaption =
    document.getElementById("modalCaption");

const closeModal =
    document.querySelector(".close-modal");


photoCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const image =
            card.querySelector("img");

        const title =
            card.querySelector("h3");

        modalImage.src = image.src;

        modalImage.alt = image.alt;

        modalCaption.textContent =
            title.textContent;

        photoModal.classList.add("active");

    });

});


closeModal.addEventListener("click", function() {

    photoModal.classList.remove("active");

});


photoModal.addEventListener("click", function(event) {

    if (event.target === photoModal) {

        photoModal.classList.remove("active");

    }

});


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        photoModal.classList.remove("active");

    }

});