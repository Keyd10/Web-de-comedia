"use strict";


/* ==================================================
    ELEMENTOS
================================================== */

const header = document.getElementById("header");

const menuToggle = document.getElementById("menu-toggle");

const nav = document.getElementById("nav");

const navLinks = document.querySelectorAll(".nav-link");

const sections = document.querySelectorAll("main section[id]");

const revealElements = document.querySelectorAll(".reveal");



/* ==================================================
    NAVBAR AL HACER SCROLL
================================================== */

function updateHeader() {

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", updateHeader);

updateHeader();



/* ==================================================
    MENÚ MÓVIL
================================================== */

menuToggle.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuToggle.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        isOpen
    );

    document.body.style.overflow = isOpen
        ? "hidden"
        : "";

});


navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuToggle.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        document.body.style.overflow = "";

    });

});



/* ==================================================
    LINK ACTIVO SEGÚN SECCIÓN
================================================== */

const sectionObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) {
                return;
            }

            const id = entry.target.id;

            navLinks.forEach((link) => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") === `#${id}`
                ) {

                    link.classList.add("active");

                }

            });

        });

    },

    {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
    }

);


sections.forEach((section) => {

    sectionObserver.observe(section);

});



/* ==================================================
    ANIMACIÓN DE ENTRADA
================================================== */

const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        });

    },

    {
        threshold: 0.15
    }

);


revealElements.forEach((element) => {

    revealObserver.observe(element);

});



/* ==================================================
    SLIDER DE OPINIONES
================================================== */

const reviews = document.querySelectorAll(".review");

const previousButton = document.getElementById("review-prev");

const nextButton = document.getElementById("review-next");

const reviewCurrent = document.getElementById("review-current");

const progressBar = document.getElementById(
    "review-progress-bar"
);


let currentReview = 0;


function showReview(index) {

    reviews.forEach((review) => {

        review.classList.remove("active");

    });


    reviews[index].classList.add("active");


    reviewCurrent.textContent = String(
        index + 1
    ).padStart(2, "0");


    const progress =
        ((index + 1) / reviews.length) * 100;


    progressBar.style.width = `${progress}%`;

}


nextButton.addEventListener("click", () => {

    currentReview++;

    if (currentReview >= reviews.length) {

        currentReview = 0;

    }

    showReview(currentReview);

});


previousButton.addEventListener("click", () => {

    currentReview--;

    if (currentReview < 0) {

        currentReview = reviews.length - 1;

    }

    showReview(currentReview);

});


showReview(currentReview);



/* ==================================================
    PARALLAX MUY SUAVE DEL HERO
================================================== */

const heroImage = document.querySelector(
    ".hero-image img"
);


function heroParallax() {

    if (!heroImage) {
        return;
    }

    const scrollPosition = window.scrollY;

    if (scrollPosition < window.innerHeight) {

        const movement = scrollPosition * 0.06;

        heroImage.style.transform =
            `translateY(${movement}px) scale(1.05)`;

    }

}


window.addEventListener(
    "scroll",
    heroParallax,
    {
        passive: true
    }
);



/* ==================================================
    AÑO DEL FOOTER
================================================== */

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();