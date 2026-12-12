import * as THREE from "three";

/**
 * Builds a premium sculpted 3D golden location pin with inner cutout accent,
 * base impact ripple rings, and an area illumination PointLight.
 */
export function createAnimatedLocationPin({ goldMat, deepNavyMat }) {
  const pinGroup = new THREE.Group();

  // Sculpted teardrop pin profile via LatheGeometry
  const lathePoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.1, 0.25),
    new THREE.Vector2(0.28, 0.62),
    new THREE.Vector2(0.42, 0.95),
    new THREE.Vector2(0.44, 1.18),
    new THREE.Vector2(0.36, 1.42),
    new THREE.Vector2(0.18, 1.56),
    new THREE.Vector2(0.0, 1.6)
  ];
  const bodyGeom = new THREE.LatheGeometry(lathePoints, 32);
  const bodyMesh = new THREE.Mesh(bodyGeom, goldMat);
  bodyMesh.castShadow = true;
  pinGroup.add(bodyMesh);

  // Recessed dark navy emblem ring on front & back of pin head
  const badgeRingGeom = new THREE.TorusGeometry(0.18, 0.045, 14, 28);
  const badgeRing = new THREE.Mesh(badgeRingGeom, deepNavyMat);
  badgeRing.position.set(0, 1.12, 0.34);
  pinGroup.add(badgeRing);

  const badgeCore = new THREE.Mesh(new THREE.SphereGeometry(0.11, 18, 18), deepNavyMat);
  badgeCore.position.set(0, 1.12, 0.31);
  pinGroup.add(badgeCore);

  // Ripple rings at landing base
  const rippleGroup = new THREE.Group();
  const rippleMat1 = new THREE.MeshBasicMaterial({
    color: 0xe9ae18,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide
  });
  const rippleMat2 = new THREE.MeshBasicMaterial({
    color: 0xffe082,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide
  });

  const ripple1 = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.42, 36), rippleMat1);
  ripple1.rotation.x = -Math.PI / 2;

  const ripple2 = new THREE.Mesh(new THREE.RingGeometry(0.48, 0.56, 36), rippleMat2);
  ripple2.rotation.x = -Math.PI / 2;

  rippleGroup.add(ripple1, ripple2);

  // Illumination PointLight around highlighted building
  const spotGlow = new THREE.PointLight(0xe9ae18, 0, 7.5);
  spotGlow.position.set(0, 1.1, 0);
  pinGroup.add(spotGlow);

  return {
    pinGroup,
    rippleGroup,
    ripple1,
    ripple2,
    rippleMat1,
    rippleMat2,
    spotGlow
  };
}
