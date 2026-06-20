gsap.registerPlugin(ScrollTrigger);

/* Intro Animation */

gsap.from(".headline", {
  opacity: 0,
  y: 60,
  duration: 1.2,
  ease: "power3.out"
});

gsap.from(".stat", {
  opacity: 0,
  y: 30,
  stagger: 0.2,
  delay: 0.5,
  duration: 1
});

/* Scroll Animation */

gsap.to(".hero-image", {
  y: -400,
  scale: 1.4,
  rotation: 12,

  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "+=1200",
    scrub: 1
  }
});