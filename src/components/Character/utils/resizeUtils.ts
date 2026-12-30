import * as THREE from "three";

export default function handleResize(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  container: HTMLDivElement
) {
  const { clientWidth: width, clientHeight: height } = container;
  if (!width || !height) return;

  const compact = window.matchMedia("(max-width: 1024px), (pointer: coarse)").matches;
  const pixelRatio = Math.min(window.devicePixelRatio, compact ? 1.5 : 2);
  renderer.setDrawingBufferSize(width, height, pixelRatio);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
