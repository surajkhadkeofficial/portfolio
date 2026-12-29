import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = async (): Promise<GLTF | null> => {
    let blobUrl: string | null = null;
    try {
      const encryptedBlob = await decryptFile(
        "/models/character.enc",
        "Character3D#@"
      );
      blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

      const gltf = await new Promise<GLTF>((resolve, reject) => {
        loader.load(blobUrl!, resolve, undefined, reject);
      });

      const character = gltf.scene;
      await renderer.compileAsync(character, camera, scene);
      character.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.castShadow = false;
          mesh.receiveShadow = false;
          mesh.frustumCulled = true;
          if (mesh.material && !Array.isArray(mesh.material)) {
            (mesh.material as THREE.ShaderMaterial).precision = "mediump";
          }
        }
      });
      setCharTimeline(character, camera);
      setAllTimeline();
      const footR = character.getObjectByName("footR");
      const footL = character.getObjectByName("footL");
      if (footR) footR.position.y = 3.36;
      if (footL) footL.position.y = 3.36;
      return gltf;
    } catch (err) {
      console.error("Error loading GLTF model:", err);
      throw err;
    } finally {
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
      }
      dracoLoader.dispose();
    }
  };

  return { loadCharacter };
};

export default setCharacter;
