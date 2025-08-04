gsap.from(".headline", {
  duration: 1,
  y: -50,
  opacity: 0,
  ease: "power3.out"
});

gsap.from(".subtext", {
  duration: 1,
  y: 30,
  opacity: 0,
  delay: 0.5,
  ease: "power3.out"
});

gsap.from(".btn", {
  duration: 1,
  scale: 0.8,
  opacity: 0,
  delay: 1,
  ease: "back.out(1.7)"
});

gsap.to(".hero-img", {
  duration: 1.5,
  opacity: 1,
  x: 0,
  delay: 1.2,
  ease: "power2.out"
});
