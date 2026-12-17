import * as THREE from "three";
import { PERFUMES, type Perfume, type WorldId } from "@/data/perfumes";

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

/**
 * Builds only the 3D atmospheric world (ribbons, spiral, astrolabe rings, shards, particles)
 * so the real transparent bottle cutout renders crisply in 3D perspective in front of it.
 */
export function buildAtmosphericWorld(
  worldId: WorldId,
  backdrop: THREE.Group
): WorldAnimator {
  const perfume: Perfume | undefined = PERFUMES.find((p) => p.id === worldId);
  if (!perfume) return () => {};

  switch (worldId) {
    case "scarface": {
      const crimson = new THREE.MeshStandardMaterial({ color: 0xd91e36, metalness: 0.9, roughness: 0.25 });
      const blades = [-1, 0, 1].map((k) => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 10, 0.06), crimson);
        bar.position.set(k * 1.7 + 1.4, 0, -2.6);
        bar.rotation.z = -0.32;
        backdrop.add(bar);
        return bar;
      });
      const embers = createParticles(460, 0xff3b52, 0.04, () => [rnd(14), rnd(9), rnd(5) - 1.2]);
      const whiteSparks = createParticles(200, 0xffffff, 0.024, () => [rnd(14), rnd(9), rnd(5) - 1.2], 0.55);
      backdrop.add(embers, whiteSparks);
      return (q, t) => {
        blades.forEach((bar, i) => {
          bar.position.x = (i - 1) * 1.75 + 2.6 - q * 4.0;
        });
        embers.position.y = ((t * 0.22 + q * 2.5) % 4) - 2;
        whiteSparks.rotation.y = t * 0.02;
      };
    }

    case "addyction": {
      const silkColors = [0xc8192e, 0x6b0816, 0xe82a45];
      const silks = silkColors.map((hex, k) => {
        const geo = new THREE.PlaneGeometry(16, 0.92, 110, 6);
        const mat = new THREE.MeshStandardMaterial({
          color: hex,
          metalness: 0.52,
          roughness: 0.28,
          side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(0, -1.6 + k * 0.55, -1.8 - k);
        mesh.rotation.z = (k - 1) * 0.14;
        backdrop.add(mesh);
        return { geo, base: geo.attributes.position.array.slice() as Float32Array, k };
      });
      const dust = createParticles(380, 0xffffff, 0.026, () => [rnd(14), rnd(8), rnd(5) - 1], 0.65);
      backdrop.add(dust);
      return (q, t) => {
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
        dust.rotation.y = t * 0.03;
      };
    }

    case "lethal": {
      const bubbleMat = new THREE.MeshStandardMaterial({
        color: 0xd91e36,
        metalness: 0.85,
        roughness: 0.08,
        transparent: true,
        opacity: 0.55,
      });
      const bubbles = Array.from({ length: 44 }, () => {
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.05 + Math.random() * 0.15, 18, 14), bubbleMat);
        mesh.position.set(rnd(12), rnd(8), rnd(4) - 1.6);
        mesh.userData.baseY = mesh.position.y;
        backdrop.add(mesh);
        return mesh;
      });
      const sparks = createParticles(240, 0xffffff, 0.025, () => [rnd(12), rnd(8), rnd(4) - 1.4], 0.5);
      backdrop.add(sparks);
      return (q, t) => {
        bubbles.forEach((m, i) => {
          m.position.y = ((m.userData.baseY + t * (0.25 + (i % 5) * 0.1) + q * 4 + 4) % 8) - 4;
        });
        sparks.rotation.y = t * 0.02;
      };
    }

    case "vortex": {
      const spiral = createParticles(
        2200,
        0x8a5cff,
        0.042,
        (i) => {
          const a = i * 0.095;
          const r = 1.85 + (i % 580) / 108;
          return [Math.cos(a) * r, Math.sin(a) * r, -i / 420];
        },
        0.78
      );
      backdrop.add(spiral);
      const ringMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.94, roughness: 0.18 });
      const rings = [2.25, 2.85, 3.55].map((r) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 10, 160), ringMat);
        ring.position.y = 0.25;
        backdrop.add(ring);
        return ring;
      });
      return (q, t) => {
        spiral.rotation.z = -t * 0.2 - q * 4;
        spiral.position.z = q * 1.8;
        rings.forEach((m, i) => {
          m.rotation.x = 1.2 + Math.sin(t * 0.4 + i) * 0.42;
          m.rotation.y = t * 0.28 * (i + 1) + q * 3;
        });
      };
    }

    case "regal": {
      const ringMat = new THREE.MeshStandardMaterial({ color: 0x53a7ff, metalness: 0.95, roughness: 0.18 });
      const rings = [2.2, 2.65, 3.1].map((r) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.014, 10, 180), ringMat);
        backdrop.add(ring);
        return ring;
      });
      const stars = createParticles(700, 0xffffff, 0.032, () => [rnd(18), rnd(11), rnd(5) - 2.8]);
      backdrop.add(stars);
      return (q, t) => {
        rings.forEach((r, i) => {
          r.rotation.x = 1.35 + i * 0.35 + Math.sin(t * 0.3 + i) * 0.15 + q * (i + 1);
          r.rotation.y = t * 0.2 * (i % 2 ? 1 : -1) + q * 2;
        });
        stars.rotation.z = q * 0.5 + t * 0.012;
      };
    }

    case "assassin": {
      const steel = new THREE.MeshStandardMaterial({ color: 0xb0b8c4, metalness: 0.96, roughness: 0.18 });
      const shards = Array.from({ length: 34 }, (_, i) => {
        const shard = new THREE.Mesh(new THREE.TetrahedronGeometry(0.12 + Math.random() * 0.24), steel);
        shard.scale.set(0.35, 2.6, 0.22);
        const a = (i / 34) * TAU;
        const r = 2.45 + Math.random() * 2.8;
        shard.userData = { a, r };
        shard.position.z = rnd(3) - 1;
        backdrop.add(shard);
        return shard;
      });
      return (q, t) => {
        shards.forEach((m) => {
          const { a, r } = m.userData as { a: number; r: number };
          const k = r * (0.62 + q * 0.78);
          m.position.x = Math.cos(a + q * 0.8) * k * 1.3;
          m.position.y = Math.sin(a + q * 0.8) * k * 0.75;
          m.rotation.z = a - 1.57 + q * 2;
          m.rotation.y = t * 0.4 + a;
        });
      };
    }

    default: {
      const accentNum = parseInt(perfume.visual.accent.replace("#", ""), 16) || 0xd91e36;
      const ringMat = new THREE.MeshStandardMaterial({ color: accentNum, metalness: 0.95, roughness: 0.2 });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.014, 10, 160), ringMat);
      ring.rotation.x = 1.3;
      backdrop.add(ring);
      const motes = createParticles(520, 0xffffff, 0.032, () => [rnd(12), rnd(9), rnd(5) - 1.5], 0.6);
      backdrop.add(motes);
      return (q, t) => {
        ring.rotation.z = t * 0.22 + q;
        ring.rotation.y = Math.sin(t * 0.35) * 0.3;
        motes.rotation.y = t * 0.03;
      };
    }
  }
}
