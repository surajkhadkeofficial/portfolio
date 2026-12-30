import * as THREE from "three";
import gsap from "gsap";

export function setCharTimeline(
  character: THREE.Object3D,
  camera: THREE.PerspectiveCamera
) {
  let screenLight: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> | undefined;
  let monitor: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> | undefined;

  character.children.forEach((object) => {
    if (object.name === "Plane004") {
      object.children.forEach((child) => {
        const mesh = child as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
        if (!mesh.material) return;
        mesh.material.transparent = true;
        mesh.material.opacity = 0;
        if (mesh.material.name === "Material.027") {
          monitor = mesh;
          mesh.material.color.set("#FFFFFF");
        }
      });
    }
    if (object.name === "screenlight") {
      const mesh = object as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
      if (!mesh.material) return;
      mesh.material.transparent = true;
      mesh.material.opacity = 0;
      mesh.material.emissive.set("#C8BFFF");
      gsap.timeline({ repeat: -1, repeatRefresh: true }).to(mesh.material, {
        emissiveIntensity: () => Math.random() * 8,
        duration: () => Math.random() * 0.6,
        delay: () => Math.random() * 0.1,
      });
      screenLight = mesh;
    }
  });

  const neckBone = character.getObjectByName("spine005");
  function showDesk(timeline: gsap.core.Timeline) {
    timeline
      .to(
        camera.position,
        { z: 75, y: 8.4, duration: 6, delay: 2, ease: "power3.inOut" },
        0
      )
      .to(character.rotation, { y: 0.92, x: 0.12, delay: 3, duration: 3 }, 0);

    if (neckBone) {
      timeline.to(neckBone.rotation, { x: 0.6, delay: 2, duration: 3 }, 0);
    }
    if (monitor) {
      timeline
        .to(monitor.material, { opacity: 1, duration: 0.8, delay: 3.2 }, 0)
        .fromTo(
          monitor.position,
          { y: -10, z: 2 },
          { y: 0, z: 0, delay: 1.5, duration: 3 },
          0
        );
    }
    if (screenLight) {
      timeline.to(screenLight.material, { opacity: 1, duration: 0.8, delay: 4.5 }, 0);
    }

    timeline
      .fromTo(
        ".character-rim",
        { opacity: 1, scaleX: 1.4 },
        { opacity: 0, scale: 0, y: "-70%", duration: 5, delay: 2 },
        0.3
      );
  }

  const media = gsap.matchMedia();
  media.add("(min-width: 1025px)", () => {
    const tl1 = gsap.timeline({
      scrollTrigger: {
        trigger: ".landing-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: ".about-section",
        start: "center 55%",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
    const tl3 = gsap.timeline({
      scrollTrigger: {
        trigger: ".whatIDO",
        start: "top top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    tl1
      .fromTo(character.rotation, { y: 0 }, { y: 0.7, duration: 1 }, 0)
      .to(camera.position, { z: 22 }, 0)
      .fromTo(".character-model", { x: 0 }, { x: "-25%", duration: 1 }, 0)
      .to(".landing-container", { opacity: 0, duration: 0.4 }, 0)
      .to(".landing-container", { y: "40%", duration: 0.8 }, 0)
      .fromTo(".about-me", { y: "-50%" }, { y: "0%" }, 0);

    showDesk(tl2);
    tl2
      .to(".about-section", { y: "30%", duration: 6 }, 0)
      .to(".about-section", { opacity: 0, delay: 3, duration: 2 }, 0)
      .fromTo(
        ".character-model",
        { pointerEvents: "inherit" },
        { pointerEvents: "none", x: "-12%", delay: 2, duration: 5 },
        0
      )
      .fromTo(
        ".what-box-in",
        { display: "none" },
        { display: "flex", duration: 0.1, delay: 6 },
        0
      );

    tl3
      .fromTo(
        ".character-model",
        { y: "0%" },
        { y: "-100%", duration: 4, ease: "none", delay: 1 },
        0
      )
      .fromTo(".whatIDO", { y: 0 }, { y: "15%", duration: 2 }, 0)
      .to(character.rotation, { x: -0.04, duration: 2, delay: 1 }, 0);
  });

  media.add("(max-width: 1024px)", () => {
    // Fit the same desk reveal into the visible part of the first swipe.
    const reveal = gsap.timeline({
      scrollTrigger: {
        trigger: ".landing-section",
        start: "top top",
        end: "top -18%",
        scrub: true,
      },
    });
    reveal.to(character.rotation, { y: 0.7, duration: 3 }, 0);
    showDesk(reveal);
    // Center the desk as the camera pulls back on narrow screens.
    reveal.to(camera.position, {
      x: 2.8,
      duration: 3,
      ease: "power3.inOut",
    }, 3);
  });
  return () => media.revert();
}

export function setAllTimeline() {
  const careerTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".career-section",
      start: "top 50%",
      end: "bottom 30%",
      scrub: 1.5,
      invalidateOnRefresh: true,
    },
  });
  careerTimeline
    .fromTo(
      ".career-timeline",
      { maxHeight: "0%" },
      { maxHeight: "100%", duration: 1, ease: "none" },
      0
    )
    .fromTo(
      ".career-timeline",
      { opacity: 0 },
      { opacity: 1, duration: 0.2 },
      0
    )
    .fromTo(
      ".career-info-box",
      { opacity: 0 },
      { opacity: 1, stagger: 0.1, duration: 0.5 },
      0
    )
    .fromTo(
      ".career-dot",
      { animationIterationCount: "infinite" },
      {
        animationIterationCount: "1",
        delay: 0.3,
        duration: 0.1,
      },
      0
    );

  careerTimeline.fromTo(
    ".career-section",
    { y: 0 },
    { y: () => window.innerWidth > 1024 ? "20%" : "0%", duration: 0.5, delay: 0.2 },
    0
  );
}
