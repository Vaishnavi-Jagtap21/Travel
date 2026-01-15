// ===============================
// GSAP SETUP
// ===============================
gsap.registerPlugin(ScrollTrigger);

// Navbar animation
gsap.from(".navbar", {
    y: -80,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});

// Hero animation
gsap.from(".hero-content h1", {
    y: 80,
    opacity: 0,
    duration: 1,
    delay: 0.3,
    ease: "power3.out"
});

gsap.from(".hero-content p", {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: 0.6,
    ease: "power3.out"
});

// Package cards animation
gsap.from(".package-card", {
    scrollTrigger: {
        trigger: ".packages",
        start: "top 80%"
    },
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: "power3.out"
});

// ===============================
// MODAL LOGIC
// ===============================
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const closeBtn = document.querySelector(".close");

// Open modal when Learn More clicked
document.querySelectorAll(".package-card button").forEach(button => {
    button.addEventListener("click", (e) => {
        e.stopPropagation();

        const card = button.closest(".package-card");
        modalTitle.innerText = card.dataset.title;

        modal.style.display = "flex";

        gsap.from(".modal-content", {
            scale: 0.8,
            opacity: 0,
            duration: 0.4,
            ease: "power3.out"
        });
    });
});

// Close modal
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// Close when clicking outside
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// ===============================
// BOOK NOW FUNCTION
// ===============================
function bookNow() {

    const userId = localStorage.getItem("userId");

    // If not logged in → login page
    if (!userId) {
        window.location.href = "auth.html";
        return;
    }

    // Save selected package
    const place = modalTitle.innerText;
    localStorage.setItem("selectedPlace", place);

    // Go to booking page
    window.location.href = "bookings.html";
}
