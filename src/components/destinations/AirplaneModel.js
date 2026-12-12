import * as THREE from "three";

/**
 * Builds a sleek, optimized 3D airplane oriented forward along +Z
 * for natural tangent alignment along curved 3D flight routes.
 */
export function createAirplaneModel({ whiteMat, goldMat, navyMat }) {
  const plane = new THREE.Group();

  // Fuselage along Z axis (nose at +Z)
  const fuselageGeom = new THREE.CylinderGeometry(0.032, 0.048, 0.48, 16);
  fuselageGeom.rotateX(Math.PI / 2);
  const fuselage = new THREE.Mesh(fuselageGeom, whiteMat);
  plane.add(fuselage);

  // Tapered Nose Cone (+Z)
  const noseGeom = new THREE.ConeGeometry(0.032, 0.13, 16);
  noseGeom.rotateX(Math.PI / 2);
  const nose = new THREE.Mesh(noseGeom, goldMat);
  nose.position.z = 0.305;
  plane.add(nose);

  // Tail Cone (-Z)
  const tailConeGeom = new THREE.ConeGeometry(0.048, 0.14, 14);
  tailConeGeom.rotateX(-Math.PI / 2);
  const tailCone = new THREE.Mesh(tailConeGeom, whiteMat);
  tailCone.position.z = -0.31;
  plane.add(tailCone);

  // Swept Main Wings
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0.12);
  wingShape.lineTo(0.38, -0.1);
  wingShape.lineTo(0.35, -0.18);
  wingShape.lineTo(0, -0.04);
  wingShape.lineTo(-0.35, -0.18);
  wingShape.lineTo(-0.38, -0.1);
  wingShape.closePath();

  const wingGeom = new THREE.ExtrudeGeometry(wingShape, {
    depth: 0.014,
    bevelEnabled: false
  });
  wingGeom.rotateX(-Math.PI / 2);
  const mainWings = new THREE.Mesh(wingGeom, goldMat);
  mainWings.position.set(0, -0.005, 0.04);
  plane.add(mainWings);

  // Horizontal Tail Stabilizers
  const hTailGeom = new THREE.BoxGeometry(0.24, 0.012, 0.065);
  const hTail = new THREE.Mesh(hTailGeom, goldMat);
  hTail.position.set(0, 0.01, -0.27);
  plane.add(hTail);

  // Vertical Tail Fin
  const vFinShape = new THREE.Shape();
  vFinShape.moveTo(0, 0);
  vFinShape.lineTo(-0.11, 0);
  vFinShape.lineTo(-0.15, 0.13);
  vFinShape.lineTo(-0.08, 0.13);
  vFinShape.closePath();
  const vFinGeom = new THREE.ExtrudeGeometry(vFinShape, { depth: 0.012, bevelEnabled: false });
  vFinGeom.rotateY(Math.PI / 2);
  const vFin = new THREE.Mesh(vFinGeom, goldMat);
  vFin.position.set(-0.006, 0.02, -0.2);
  plane.add(vFin);

  // Cockpit Accent & Engine Nacelles
  const cockpit = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.02, 0.06), navyMat);
  cockpit.position.set(0, 0.025, 0.21);
  plane.add(cockpit);

  [-0.14, 0.14].forEach((ex) => {
    const engine = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.09, 10), navyMat);
    engine.rotation.x = Math.PI / 2;
    engine.position.set(ex, -0.03, 0.03);
    plane.add(engine);
  });

  return plane;
}
