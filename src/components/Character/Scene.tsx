import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { setAllTimeline, setCharTimeline } from "../utils/GsapScroll";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const [loadError, setLoadError] = useState<Error | null>(null);
  const { setLoading } = useLoading();

  useEffect(() => {
    const containerEl = canvasDiv.current;
    if (!containerEl) return;

    let disposed = false;
    let removeHover: (() => void) | undefined;
    const animationsContext = gsap.context(() => {});
    let introTimer: number | undefined;

    const scene = new THREE.Scene();

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: window.devicePixelRatio < 2 && !window.matchMedia("(pointer: coarse)").matches,
      powerPreference: "high-performance",
    });
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    containerEl.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(14.5, 1, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
    const resize = () => handleResize(renderer, camera, containerEl);
    resize();
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(containerEl);

    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer | undefined;

    const clock = new THREE.Clock();

    const light = setLighting(scene);
    const progress = setProgress((value) => setLoading(value));
    const { loadCharacter } = setCharacter(renderer, scene, camera);

    loadCharacter()
      .then((gltf) => {
        if (disposed || !gltf) return;
        const animations = setAnimations(gltf);
        if (hoverDivRef.current) {
          removeHover = animations.hover(gltf, hoverDivRef.current);
        }
        mixer = animations.mixer;
        const character = gltf.scene;
        scene.add(character);
        animationsContext.add(() => {
          setAllTimeline();
          return setCharTimeline(character, camera);
        });
        headBone = character.getObjectByName("spine006") || null;
        screenLight = character.getObjectByName("screenlight") || null;
        progress.loaded().then(() => {
          if (disposed) return;
          introTimer = window.setTimeout(() => {
            if (disposed) return;
            animationsContext.add(() => light.turnOnLights());
            animations.startIntro();
          }, 2500);
        });
      })
      .catch((error) => {
        if (!disposed) setLoadError(error);
      });

    let mouse = { x: 0, y: 0 };
    let interpolation = { x: 0.1, y: 0.2 };

    const onMouseMove = (event: MouseEvent) => {
      handleMouseMove(event, (x, y) => (mouse = { x, y }));
    };

    const onTouchMove = (e: TouchEvent) => {
      handleTouchMove(e, (x, y) => (mouse = { x, y }));
    };

    const onTouchEnd = () => {
      handleTouchEnd((x, y, interpolationX, interpolationY) => {
        mouse = { x, y };
        interpolation = { x: interpolationX, y: interpolationY };
      });
    };

    document.addEventListener("mousemove", onMouseMove);
    const landingDiv = document.getElementById("landingDiv");
    if (landingDiv) {
      landingDiv.addEventListener("touchmove", onTouchMove, { passive: true });
      landingDiv.addEventListener("touchcancel", onTouchEnd);
      landingDiv.addEventListener("touchend", onTouchEnd);
    }

    let animationFrame = 0;
    const animate = () => {
      animationFrame = requestAnimationFrame(animate);
      if (headBone) {
        handleHeadRotation(
          headBone,
          mouse.x,
          mouse.y,
          interpolation.x,
          interpolation.y,
          THREE.MathUtils.lerp
        );
        light.setPointLight(screenLight);
      }
      const delta = clock.getDelta();
      if (mixer) {
        mixer.update(delta);
      }
      renderer.render(scene, camera);
    };
    // Stop WebGL work when the character has scrolled out of view.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(animationFrame);
      if (entry.intersectionRatio > 0 && !disposed) {
        clock.start();
        animate();
      }
    }, { threshold: 0.001 });
    visibilityObserver.observe(containerEl);

    return () => {
      disposed = true;
      progress.cancel();
      visibilityObserver.disconnect();
      sizeObserver.disconnect();
      removeHover?.();
      animationsContext.revert();
      window.clearTimeout(introTimer);
      cancelAnimationFrame(animationFrame);
      document.removeEventListener("mousemove", onMouseMove);
      if (landingDiv) {
        landingDiv.removeEventListener("touchmove", onTouchMove);
        landingDiv.removeEventListener("touchcancel", onTouchEnd);
        landingDiv.removeEventListener("touchend", onTouchEnd);
      }
      scene.clear();
      renderer.dispose();
      if (containerEl.contains(renderer.domElement)) {
        containerEl.removeChild(renderer.domElement);
      }
    };
  }, [setLoading]);

  if (loadError) throw loadError;

  return (
    <>
      <div className="character-container">
        <div className="character-model" ref={canvasDiv}>
          <div className="character-rim"></div>
          <div className="character-hover" ref={hoverDivRef}></div>
        </div>
      </div>
    </>
  );
};

export default Scene;
