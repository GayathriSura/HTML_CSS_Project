gsap.registerPlugin(ScrollTrigger);

window.addEventListener("load", () => {

gsap.from(".about-text", {
  scrollTrigger: {
    trigger: ".about-section",
    start: "top 75%",
  },
  x: -100,
  opacity: 0,
  duration: 3,
  ease: "power3.out"
});

gsap.from(".about-img img", {
  scrollTrigger: {
    trigger: ".about-section",
    start: "top 75%",
  },
  x: 100,
  opacity: 0,
  scale: 0.9,
  duration: 6,
  ease: "power3.out"
});

gsap.from(".about-highlight", {
  scrollTrigger: {
    trigger: ".about-section",
    start: "top 75%",
  },
  scale: 0,
  rotation: 180,
  duration: 8,
  delay: 0.4,
  ease: "back.out(1.7)"
});
gsap.registerPlugin(ScrollTrigger);

gsap.from(".our-team .card", {
  scrollTrigger: {
    trigger: ".our-team",
    start: "top 80%",
  },
  opacity: 0,
  y: 60,
  duration: 3,
  stagger: 0.2,
  ease: "power3.out"
});

gsap.utils.toArray(".our-team .card").forEach(card => {

  gsap.set(card, { transformOrigin: "center" });

  card.addEventListener("mouseenter", () => {
    gsap.to(card, {
      scale: 1.05,
      boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
      duration: 3,
      ease: "power3.out"
    });
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, {
      scale: 1,
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
      duration: 3,
      ease: "power3.out"
    });
  });

});

});
