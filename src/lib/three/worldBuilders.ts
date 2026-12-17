import * as THREE from "three";
import { PERFUMES, type Perfume, type WorldId } from "@/data/perfumes";
import { buildCrownFlacon, buildMonolithFlacon } from "./flaconFactory";

const TAU = Math.PI * 2;
const rnd = (s: number) => (Math.random() - 0.5) * s;

function createParticles(
  count: number,
  color: number,
  size: number,
  placer: (i: number) => [number, number, number],
  opacity = 0.78
) {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr.set(placer(i), i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
  const mat = new THREE.PointsMaterial({
    color,
    size,
    transparent: true,
    opacity,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return new THREE.Points(geo, mat);
}

export type WorldAnimator = (q: number, t: number) => void;

export function buildPerfumeWorld(
  worldId: WorldId | "intro",
  bottle: THREE.Group,
  backdrop: THREE.Group
): WorldAnimator {
  if (worldId === "intro") {
    buildCrownFlacon(bottle, {
      title: "ONE SPRAY",
      subtitle: "Total Obsession",
      volume: "100 ml",
      accent: "#c9a45c",
      bodyColor: 0x0b0a09,
      liquidColor: 0x805a1b,
      capFinish: "gold",
      lionCrest: true,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd9b366,
      metalness: 0.96,
      roughness: 0.2,
    });
    const haloA = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.014, 10, 180), goldMat);
    const haloB = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.01, 10, 180), goldMat);
    haloA.rotation.x = 1.25;
    haloB.rotation.x = 1.65;
    backdrop.add(haloA, haloB);

    const dust = createParticles(650, 0xd8b263, 0.032, () => [rnd(15), rnd(10), rnd(6) - 1.5]);
    backdrop.add(dust);

    return (q, t) => {
      bottle.rotation.y = Math.sin(t * 0.45) * 0.32 + q * 1.15;
      bottle.position.y = Math.sin(t * 1.1) * 0.06;
      haloA.rotation.z = t * 0.18 + q;
      haloA.rotation.y = Math.sin(t * 0.3) * 0.35;
      haloB.rotation.z = -t * 0.12 - q * 0.8;
      dust.rotation.y = t * 0.025 + q * 0.35;
    };
  }

  const perfume: Perfume | undefined = PERFUMES.find((p) => p.id === worldId);
  if (!perfume) {
    return () => {};
  }

  const { visual } = perfume;
  const flaconOpts = {
    title: perfume.name,
    subtitle: "Extrait de Parfum",
    volume: perfume.volume,
    accent: visual.accent,
    bodyColor: visual.bodyColor,
    liquidColor: visual.liquidColor,
    capFinish: visual.capFinish,
    lionCrest: visual.lionCrest,
  };

  if (visual.flaconType === "crown") {
    buildCrownFlacon(bottle, flaconOpts);
  } else {
    buildMonolithFlacon(bottle, flaconOpts);
  }

  // World-specific atmospheric sculptures
  switch (worldId) {
    case "scarface": {
      const gold = new THREE.MeshStandardMaterial({ color: 0xe3a84a, metalness: 0.95, roughness: 0.22 });
      const blades = [-1, 0, 1].map((k) => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 10, 0.07), gold);
        bar.position.set(k * 1.7 + 1.4, 0, -2.6);
        bar.rotation.z = -0.32;
        backdrop.add(bar);
        return bar;
      });
      const embers = createParticles(420, 0xffad42, 0.04, () => [rnd(14), rnd(9), rnd(5) - 1.2]);
      backdrop.add(embers);
      return (q, t) => {
        bottle.rotation.y = -0.55 + q * 1.35 + Math.sin(t * 0.5) * 0.1;
        bottle.rotation.x = 0.06 - q * 0.12;
        blades.forEach((bar, i) => {
          bar.position.x = (i - 1) * 1.75 + 2.6 - q * 4.0;
        });
        embers.position.y = ((t * 0.22 + q * 2.5) % 4) - 2;
      };
    }

    case "addyction": {
      const silkColors = [0xa8112b, 0x620918, 0xc72a42];
      const silks = silkColors.map((hex, k) => {
        const geo = new THREE.PlaneGeometry(16, 0.95, 110, 6);
        const mat = new THREE.MeshStandardMaterial({
          color: hex,
          metalness: 0.52,
          roughness: 0.28,
          side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(0, -1.6 + k * 0.55, -1.6 - k);
        mesh.rotation.z = (k - 1) * 0.14;
        backdrop.add(mesh);
        return { geo, base: geo.attributes.position.array.slice() as Float32Array, k };
      });
      const roseDust = createParticles(350, 0xe88a96, 0.028, () => [rnd(14), rnd(8), rnd(5) - 1]);
      backdrop.add(roseDust);

      return (q, t) => {
        bottle.rotation.y = q * TAU + Math.sin(t * 0.55) * 0.2;
        bottle.rotation.z = 0.1 - q * 0.2;
        silks.forEach(({ geo, base, k }) => {
          const pos = geo.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const x = base[i * 3];
            const w = x * 0.65 + t * 0.95 + k * 2 + q * 4.8;
            pos.setZ(i, Math.sin(w) * 0.72);
            pos.setY(i, base[i * 3 + 1] * (1 + Math.sin(w * 0.6) * 0.45) + Math.sin(w * 0.8) * 0.4);
          }
          pos.needsUpdate = true;
          geo.computeVertexNormals();
        });
        roseDust.rotation.y = t * 0.03;
      };
    }

    case "lethal": {
      const bubbleMat = new THREE.MeshStandardMaterial({
        color: 0x9eff6e,
        metalness: 0.88,
        roughness: 0.06,
        transparent: true,
        opacity: 0.58,
      });
      const bubbles = Array.from({ length: 46 }, () => {
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.05 + Math.random() * 0.16, 18, 14), bubbleMat);
        mesh.position.set(rnd(12), rnd(8), rnd(4) - 1.6);
        mesh.userData.baseY = mesh.position.y;
        backdrop.add(mesh);
        return mesh;
      });
      return (q, t) => {
        bottle.rotation.y = Math.sin(t * 0.65) * 0.3 + (q - 0.5) * 1.4;
        bottle.position.y = Math.sin(t * 1.35) * 0.08;
        bubbles.forEach((m, i) => {
          m.position.y = ((m.userData.baseY + t * (0.25 + (i % 5) * 0.1) + q * 4 + 4) % 8) - 4;
        });
      };
    }

    case "vortex": {
      const spiral = createParticles(
        2200,
        0x6db7ff,
        0.042,
        (i) => {
          const a = i * 0.095;
          const r = 1.65 + (i % 580) / 108;
          return [Math.cos(a) * r, Math.sin(a) * r, -i / 420];
        },
        0.82
      );
      backdrop.add(spiral);
      const ringMat = new THREE.MeshStandardMaterial({ color: 0x8cc6ff, metalness: 0.94, roughness: 0.18 });
      const rings = [2.05, 2.65, 3.35].map((r) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.014, 10, 160), ringMat);
        ring.position.y = 0.25;
        backdrop.add(ring);
        return ring;
      });
      return (q, t) => {
        bottle.rotation.y = q * TAU * 1.8 + t * 0.18;
        spiral.rotation.z = -t * 0.2 - q * 4;
        spiral.position.z = q * 1.8;
        rings.forEach((m, i) => {
          m.rotation.x = 1.2 + Math.sin(t * 0.4 + i) * 0.42;
          m.rotation.y = t * 0.28 * (i + 1) + q * 3;
        });
      };
    }

    case "regal": {
      const brass = new THREE.MeshStandardMaterial({ color: 0xdcbd72, metalness: 0.95, roughness: 0.18 });
      const rings = [2.15, 2.52, 2.9].map((r) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.018, 10, 180), brass);
        bottle.add(ring);
        return ring;
      });
      const stars = createParticles(700, 0xe9dcff, 0.032, () => [rnd(18), rnd(11), rnd(5) - 2.8]);
      backdrop.add(stars);
      return (q, t) => {
        bottle.rotation.y = Math.sin(t * 0.4) * 0.2 + (q - 0.5) * 0.55;
        rings.forEach((r, i) => {
          r.rotation.x = 1.35 + i * 0.35 + Math.sin(t * 0.3 + i) * 0.15 + q * (i + 1);
          r.rotation.y = t * 0.2 * (i % 2 ? 1 : -1) + q * 2;
        });
        stars.rotation.z = q * 0.5 + t * 0.012;
      };
    }

    case "assassin": {
      const steel = new THREE.MeshStandardMaterial({ color: 0x9aa4b2, metalness: 0.96, roughness: 0.18 });
      const shards = Array.from({ length: 34 }, (_, i) => {
        const shard = new THREE.Mesh(new THREE.TetrahedronGeometry(0.12 + Math.random() * 0.24), steel);
        shard.scale.set(0.35, 2.6, 0.22);
        const a = (i / 34) * TAU;
        const r = 2.3 + Math.random() * 2.8;
        shard.userData = { a, r };
        shard.position.z = rnd(3) - 1;
        backdrop.add(shard);
        return shard;
      });
      return (q, t) => {
        bottle.rotation.y = (1 - q) * -1.4 + q * 0.95 + Math.sin(t * 0.5) * 0.1;
        bottle.rotation.z = -0.32 + q * 0.32;
        shards.forEach((m) => {
          const { a, r } = m.userData as { a: number; r: number };
          const k = r * (0.58 + q * 0.78);
          m.position.x = Math.cos(a + q * 0.8) * k * 1.3;
          m.position.y = Math.sin(a + q * 0.8) * k * 0.75;
          m.rotation.z = a - 1.57 + q * 2;
          m.rotation.y = t * 0.4 + a;
        });
      };
    }

    default: {
      // Dedicated luxury ambient aura for Velvet Vanilla, Eclipse, Adrenaline Oud, Aura
      const accentNum = parseInt(visual.accent.replace("#", ""), 16);
      const ringMat = new THREE.MeshStandardMaterial({ color: accentNum, metalness: 0.95, roughness: 0.2 });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.015, 10, 160), ringMat);
      ring.rotation.x = 1.3;
      backdrop.add(ring);
      const motes = createParticles(500, accentNum, 0.035, () => [rnd(12), rnd(9), rnd(5) - 1.5]);
      backdrop.add(motes);
      return (q, t) => {
        bottle.rotation.y = Math.sin(t * 0.5) * 0.3 + q * TAU;
        bottle.position.y = Math.sin(t * 1.1) * 0.05;
        ring.rotation.z = t * 0.22 + q;
        ring.rotation.y = Math.sin(t * 0.35) * 0.3;
        motes.rotation.y = t * 0.03;
      };
    }
  }
}
