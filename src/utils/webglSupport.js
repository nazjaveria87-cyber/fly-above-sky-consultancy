/**
 * Checks whether the current browser environment supports WebGL rendering.
 */
export function isWebGLAvailable() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

/**
 * Recursively disposes geometries, materials, textures, and renderer resources
 * to prevent memory leaks on route transitions or component unmounts.
 */
export function disposeThreeResources(scene, renderer) {
  if (scene) {
    scene.traverse((obj) => {
      if (obj.geometry && typeof obj.geometry.dispose === "function") {
        obj.geometry.dispose();
      }
      if (obj.material) {
        const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
        materials.forEach((mat) => {
          if (!mat) return;
          Object.keys(mat).forEach((prop) => {
            const val = mat[prop];
            if (val && typeof val === "object" && typeof val.dispose === "function") {
              val.dispose();
            }
          });
          if (typeof mat.dispose === "function") {
            mat.dispose();
          }
        });
      }
    });
  }

  if (renderer) {
    renderer.dispose();
    if (renderer.domElement && renderer.domElement.parentNode) {
      renderer.domElement.parentNode.removeChild(renderer.domElement);
    }
  }
}
