gsap.registerPlugin(ScrollTrigger);

gsap.from(".card", {
  scrollTrigger: {
    trigger: ".card-grid",
    start: "top 80%"
  },
  y: 60,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out"
});
gsap.registerPlugin(ScrollTrigger);

/* HERO TEXT ANIMATION */
gsap.from(".hero-title", {
  y: 60,
  opacity: 0,
  duration: 1.2,
  ease: "power4.out"
});

gsap.from(".hero-subtitle", {
  y: 40,
  opacity: 0,
  duration: 2,
  delay: 0.3,
  ease: "power3.out"
});
document.querySelectorAll(".see-more").forEach(btn => {
  btn.addEventListener("click", () => {
    const place = btn.dataset.destination;
    const googleUrl =
      "https://www.google.com/search?q=" + encodeURIComponent(place);

    window.open(googleUrl, "_blank");
  });
});

