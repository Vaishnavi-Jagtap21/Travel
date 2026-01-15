gsap.from(".page h1", {
  y: 50,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

gsap.from(".page p", {
  y: 30,
  opacity: 0,
  duration: 0.8,
  delay: 0.2,
  stagger: 0.15,
  ease: "power2.out"
});

gsap.from(".info-card", {
  scrollTrigger: {
    trigger: ".page",
    start: "top 70%"
  },
  y: 60,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out"
});
