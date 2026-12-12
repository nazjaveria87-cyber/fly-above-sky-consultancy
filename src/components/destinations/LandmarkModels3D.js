import * as THREE from "three";

/**
 * Builds floating academic objects (graduation cap, books, diploma, passport)
 * and a destination-specific miniature 3D architectural landmark in navy & gold.
 */
export function createDestinationLandmark3D(landmarkType, { navyMat, goldMat, whiteMat }) {
  const group = new THREE.Group();

  if (landmarkType === "colosseum") {
    // Semicircular tiered Colosseum ring
    const tier1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.34, 0.2, 24, 1, true, 0, Math.PI * 1.65),
      navyMat
    );
    tier1.material = navyMat.clone();
    tier1.material.side = THREE.DoubleSide;
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.024, 8, 28, Math.PI * 1.65),
      goldMat
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.1;
    group.add(tier1, rim);
    for (let i = 0; i < 8; i++) {
      const a = (i / 7) * Math.PI * 1.5;
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.22, 0.03), goldMat);
      pil.position.set(Math.sin(a) * 0.32, 0, Math.cos(a) * 0.32);
      group.add(pil);
    }
  } else if (landmarkType === "pagoda") {
    // Multi-tiered Chinese architectural pagoda
    [0, 1, 2].forEach((tier) => {
      const y = tier * 0.16;
      const size = 0.32 - tier * 0.07;
      const body = new THREE.Mesh(new THREE.BoxGeometry(size * 0.72, 0.13, size * 0.72), navyMat);
      body.position.y = y;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(size * 0.72, 0.09, 4), goldMat);
      roof.rotation.y = Math.PI / 4;
      roof.position.y = y + 0.09;
      group.add(body, roof);
    });
  } else if (landmarkType === "burj-khalifa") {
    // Stepped Burj Khalifa spire
    const stages = [
      [0.16, 0.22, 0],
      [0.11, 0.24, 0.2],
      [0.07, 0.24, 0.42],
      [0.035, 0.22, 0.62]
    ];
    stages.forEach(([r, h, y]) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.7, r, h, 6), navyMat);
      m.position.y = y;
      group.add(m);
    });
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.22, 8), goldMat);
    spire.position.y = 0.82;
    group.add(spire);
  } else if (landmarkType === "doha-tower") {
    // Rounded Doha tower with spire + lattice gold ring
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.56, 20), navyMat);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
    dome.position.y = 0.28;
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.18, 8), goldMat);
    spire.position.y = 0.48;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.015, 8, 24), goldMat);
    ring.rotation.x = Math.PI / 2;
    group.add(body, dome, spire, ring);
  } else if (landmarkType === "kingdom-centre") {
    // Kingdom Centre Riyadh two-pillar inverted arch
    const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.68, 0.16), navyMat);
    leftPillar.position.set(-0.11, 0.2, 0);
    leftPillar.rotation.z = 0.06;
    const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.68, 0.16), navyMat);
    rightPillar.position.set(0.11, 0.2, 0);
    rightPillar.rotation.z = -0.06;
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.18), goldMat);
    bridge.position.set(0, 0.54, 0);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.18), navyMat);
    base.position.set(0, -0.14, 0);
    group.add(leftPillar, rightPillar, bridge, base);
  } else if (landmarkType === "istanbul-dome") {
    // Ottoman central dome + twin slender minarets
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.36), navyMat);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
    dome.position.y = 0.11;
    group.add(base, dome);
    [-0.24, 0.24].forEach((mx) => {
      const minaret = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.03, 0.56, 10), navyMat);
      minaret.position.set(mx, 0.18, 0);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.1, 10), goldMat);
      cap.position.set(mx, 0.5, 0);
      group.add(minaret, cap);
    });
  } else {
    // Europe Gothic university spire & hall
    const hall = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.24), navyMat);
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.52, 0.18), navyMat);
    tower.position.y = 0.18;
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.26, 4), goldMat);
    spire.rotation.y = Math.PI / 4;
    spire.position.y = 0.56;
    group.add(hall, tower, spire);
  }

  // Pedestal disc
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.4, 0.04, 24), whiteMat);
  disc.position.y = -0.28;
  group.add(disc);

  return group;
}

export function createFloatingAcademicObjects({ navyMat, goldMat, whiteMat }) {
  // 1. Graduation Cap
  const capGroup = new THREE.Group();
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.12, 16), navyMat);
  const board = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.025, 0.34), navyMat);
  board.position.y = 0.07;
  board.rotation.y = Math.PI / 4;
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.012, 0.36), goldMat);
  trim.position.y = 0.065;
  trim.rotation.y = Math.PI / 4;
  const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 8), goldMat);
  tassel.position.set(0.14, -0.01, 0.14);
  capGroup.add(crown, board, trim, tassel);

  // 2. Stacked Books + Diploma
  const booksGroup = new THREE.Group();
  const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.07, 0.24), navyMat);
  const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.065, 0.22), goldMat);
  b2.position.y = 0.075;
  b2.rotation.y = 0.18;
  const diploma = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.3, 14), whiteMat);
  diploma.rotation.z = Math.PI / 2;
  diploma.position.set(0.02, 0.145, 0.02);
  const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.05, 14), goldMat);
  ribbon.rotation.z = Math.PI / 2;
  ribbon.position.set(0.02, 0.145, 0.02);
  booksGroup.add(b1, b2, diploma, ribbon);

  // 3. Decorative Passport
  const passportGroup = new THREE.Group();
  const cover = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, 0.04), navyMat);
  const emblem = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.01, 8, 20), goldMat);
  emblem.position.set(0, 0.02, 0.024);
  passportGroup.add(cover, emblem);

  return { capGroup, booksGroup, passportGroup };
}
