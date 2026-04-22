document.addEventListener("DOMContentLoaded", () => {

  // ====== GSAP Animations ======
  if (typeof gsap !== "undefined") {

    // 1. Staggered card entrance on page load
    gsap.from(".card", {
      y: 40,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: "power3.out",
      delay: 0.15
    });

    // 2. Title block entrance
    gsap.from(".title-block", {
      x: -30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      delay: 0.4
    });

    // 3. Floating product images (mimics the 3D hovering in reference)
    gsap.to(".card-1-visual img", {
      y: -12,
      rotation: -8,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".card-3-visual img", {
      y: -10,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // 4. About character gentle float
    gsap.to(".about-char", {
      y: -12,
      duration: 2.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // 5. Arrow button pulse on card hover
    document.querySelectorAll(".card").forEach(card => {
      const arrow = card.querySelector(".arrow-btn");
      if (arrow) {
        card.addEventListener("mouseenter", () => {
          gsap.to(arrow, { scale: 1.12, duration: 0.25, ease: "power2.out" });
        });
        card.addEventListener("mouseleave", () => {
          gsap.to(arrow, { scale: 1, duration: 0.25, ease: "power2.in" });
        });
      }
    });
  }

});
