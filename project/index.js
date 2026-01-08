 gsap.registerPlugin(ScrollTrigger);

  gsap.from(".discount-text", {
    scrollTrigger: {
      trigger: ".discount-deals",
      start: "top 75%",
    },
    x: -100,
    opacity: 0,
    duration: 3,
    ease: "power3.out"
  });

  gsap.from(".discount-img img", {
    scrollTrigger: {
      trigger: ".discount-deals",
      start: "top 75%",
    },
    x: 100,
    opacity: 0,
    scale: 0.9,
    duration: 3,
    ease: "power3.out"
  });

  gsap.from(".discount-highlight", {
    scrollTrigger: {
      trigger: ".discount-deals",
      start: "top 75%",
    },
    scale: 0,
    rotation: 180,
    duration: 3,
    delay: 0.5,
    ease: "back.out(1.7)"
  });

gsap.registerPlugin(ScrollTrigger);

gsap.from(".about-fruitkha img", {
  scrollTrigger: {
    trigger: ".about-fruitkha",
    start: "top 100%",
  },
  y: 100,
  opacity: 0,
  duration: 3,
  ease: "power3.out"
});

gsap.from(".about-fruitkha .col-md-6:last-child", {
  scrollTrigger: {
    trigger: ".about-fruitkha",
    start: "top 80%",
  },
  x: 80,
  opacity: 0,
  duration: 3,
  delay: 0.2,
  ease: "power3.out"
});
