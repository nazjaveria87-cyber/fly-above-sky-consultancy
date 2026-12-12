import * as THREE from "three";

export function latLonToVector3(lat, lon, radius = 2.15) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

/**
 * Builds an elevated spherical great-circle flight route from Pakistan to target destination,
 * along with origin & destination beacons, glowing trail particles, and drawRange controls.
 */
export function createAnimatedFlightRoute({
  origin,
  destination,
  globeRadius = 2.15,
  goldMat
}) {
  const routeGroup = new THREE.Group();

  const startVec = latLonToVector3(origin.lat, origin.lon, globeRadius).normalize();
  const endVec = latLonToVector3(destination.lat, destination.lon, globeRadius).normalize();

  const angle = startVec.angleTo(endVec);
  const arcPoints = [];
  const numSamples = 72;
  const maxLift = Math.max(0.28, Math.min(0.68, angle * 0.42));

  for (let i = 0; i <= numSamples; i++) {
    const t = i / numSamples;
    const pt = new THREE.Vector3();
    if (angle < 0.001) {
      pt.copy(startVec);
    } else {
      const sinTotal = Math.sin(angle);
      const a = Math.sin((1 - t) * angle) / sinTotal;
      const b = Math.sin(t * angle) / sinTotal;
      pt.copy(startVec).multiplyScalar(a).addScaledVector(endVec, b).normalize();
    }
    const lift = globeRadius + 0.02 + Math.sin(t * Math.PI) * maxLift;
    pt.multiplyScalar(lift);
    arcPoints.push(pt);
  }

  const curve = new THREE.CatmullRomCurve3(arcPoints);
  const tubeGeom = new THREE.TubeGeometry(curve, 96, 0.022, 8, false);
  const totalDrawCount = tubeGeom.index ? tubeGeom.index.count : tubeGeom.attributes.position.count;
  tubeGeom.setDrawRange(0, 0);

  const routeMesh = new THREE.Mesh(tubeGeom, goldMat);
  routeGroup.add(routeMesh);

  // Subtle glowing particle dots along route
  const particlePositions = new Float32Array((numSamples + 1) * 3);
  arcPoints.forEach((p, idx) => {
    particlePositions[idx * 3] = p.x;
    particlePositions[idx * 3 + 1] = p.y;
    particlePositions[idx * 3 + 2] = p.z;
  });
  const particleGeom = new THREE.BufferGeometry();
  particleGeom.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
  particleGeom.setDrawRange(0, 0);
  const particleMat = new THREE.PointsMaterial({
    color: 0xffe082,
    size: 0.055,
    transparent: true,
    opacity: 0.9
  });
  const routeParticles = new THREE.Points(particleGeom, particleMat);
  routeGroup.add(routeParticles);

  // Origin Beacon (Pakistan)
  const createBeacon = (vec, colorHex) => {
    const bGroup = new THREE.Group();
    const surfacePos = vec.clone().multiplyScalar(globeRadius + 0.025);
    bGroup.position.copy(surfacePos);
    bGroup.lookAt(surfacePos.clone().multiplyScalar(2));

    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 14, 14),
      new THREE.MeshBasicMaterial({ color: colorHex })
    );
    const ringMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.085, 0.12, 24), ringMat);
    bGroup.add(dot, ring);
    return { bGroup, ring, ringMat };
  };

  const originBeacon = createBeacon(startVec, 0xfbbf24);
  const destBeacon = createBeacon(endVec, 0xffe082);
  routeGroup.add(originBeacon.bGroup, destBeacon.bGroup);

  return {
    routeGroup,
    curve,
    tubeGeom,
    totalDrawCount,
    particleGeom,
    particleCount: numSamples + 1,
    originBeacon,
    destBeacon
  };
}
