gsap.from(".products .card", {
  scrollTrigger: {
    trigger: ".products",
    start: "top 75%",
  },
  y: 60,
  opacity: 0,
  scale: 0.95,
  duration: 1.2,
  stagger: 0.2,
  ease: "power3.out"
});

gsap.utils.toArray(".products .card").forEach(card => {

  const tl = gsap.timeline({ paused: true });

  tl.to(card, {
    y: -10,
    boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
    duration: 0.3,
    ease: "power2.out"
  })
  .to(card.querySelector("img"), {
    scale: 1.08,
    duration: 0.4,
    ease: "power2.out"
  }, 0)
  .to(card.querySelector("button"), {
    scale: 1.05,
    duration: 0.2,
    ease: "power2.out"
  }, "-=0.2");

  Observer.create({
    target: card,
    type: "pointer",
    onHover: () => tl.play(),
    onHoverEnd: () => tl.reverse()
  });

});
