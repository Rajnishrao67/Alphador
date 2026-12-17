import * as THREE from "three";
import type { Perfume } from "@/data/perfumes";

export function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const studio = new THREE.Scene();
  const panels: Array<[number, number, number, number, number, number, number, number]> = [
    [-5.5, 1.5, 4.0, 1.4, 10, 4.4, 4.0, 3.6], // Warm champagne key strip left
    [5.5, 2.2, 2.5, 0.9, 9, 3.4, 3.5, 3.8],   // Crisp silver fill strip right
    [0, 6.5, 0.5, 8.0, 2.4, 3.2, 2.9, 2.4],   // Overhead softbox
    [2.5, 0, -6.5, 5.5, 6.5, 0.7, 0.65, 0.55],// Rear separation glow
    [-3.2, -1.5, 6.2, 0.6, 6.0, 2.4, 2.1, 1.7],// Front specular catchlight
    [0, -5.5, 1.5, 7.0, 4.0, 0.45, 0.35, 0.2],// Warm gold floor bounce
  ];

  panels.forEach(([x, y, z, w, h, r, g, b]) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(r, g, b),
        side: THREE.DoubleSide,
      })
    );
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    studio.add(mesh);
  });

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(studio, 0.03).texture;
  pmrem.dispose();
  return envTex;
}

function drawLionCrest(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number, color: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 4;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  // Outer stylized royal mane crown
  const spikes = 12;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const angle = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? 92 : 68;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r * 1.06;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.globalAlpha = 0.22;
  ctx.fill();
  ctx.globalAlpha = 0.95;
  ctx.stroke();

  // Inner sculpted lion visage shield
  ctx.beginPath();
  ctx.moveTo(0, -60);
  ctx.bezierCurveTo(46, -56, 62, -16, 48, 28);
  ctx.bezierCurveTo(36, 58, 14, 72, 0, 76);
  ctx.bezierCurveTo(-14, 72, -36, 58, -48, 28);
  ctx.bezierCurveTo(-62, -16, -46, -56, 0, -60);
  ctx.closePath();
  ctx.fillStyle = "#080706";
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4.5;
  ctx.stroke();

  // Brow & fierce eyes
  ctx.beginPath();
  ctx.moveTo(-34, -18);
  ctx.lineTo(-10, -8);
  ctx.lineTo(-28, -4);
  ctx.closePath();
  ctx.moveTo(34, -18);
  ctx.lineTo(10, -8);
  ctx.lineTo(28, -4);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();

  // Nose bridge & muzzle crest
  ctx.beginPath();
  ctx.moveTo(-12, 16);
  ctx.lineTo(12, 16);
  ctx.lineTo(0, 32);
  ctx.closePath();
  ctx.fill();

  // Signature Scar line across right eye
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.5;
  ctx.moveTo(-26, -34);
  ctx.lineTo(-14, 6);
  ctx.stroke();

  // Chin/jaw beard lines
  ctx.beginPath();
  ctx.moveTo(-22, 42);
  ctx.quadraticCurveTo(0, 56, 22, 42);
  ctx.stroke();

  ctx.restore();
}

export function createFlaconLabelTexture(
  title: string,
  subtitle: string,
  volume: string,
  accentColor: string,
  options?: { lionCrest?: boolean; bgHex?: string; goldHex?: string }
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const gold = options?.goldHex ?? "#d9b468";
  const bg = options?.bgHex ?? "rgba(8,7,6,0.92)";

  const draw = () => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, 1024, 1024);

    // Rich satin plaque backdrop
    const grad = ctx.createLinearGradient(0, 0, 0, 1024);
    grad.addColorStop(0, bg);
    grad.addColorStop(0.5, "#060504");
    grad.addColorStop(1, bg);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle double gold foil border
    ctx.strokeStyle = gold;
    ctx.lineWidth = 5;
    ctx.strokeRect(36, 36, 952, 952);
    ctx.strokeStyle = accentColor;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 2;
    ctx.strokeRect(54, 54, 916, 916);
    ctx.globalAlpha = 1;

    ctx.textAlign = "center";
    ctx.fillStyle = gold;
    ctx.font = "600 72px 'Bodoni Moda', Georgia, serif";
    ctx.fillText("ALPHADOR", 512, 180);

    if (options?.lionCrest) {
      drawLionCrest(ctx, 512, 410, 1.35, gold);
    }

    // Main fragrance name
    const nameY = options?.lionCrest ? 670 : 495;
    let fontSize = 112;
    do {
      ctx.font = `italic 500 ${fontSize--}px 'Bodoni Moda', Georgia, serif`;
    } while (ctx.measureText(title).width > 820 && fontSize > 44);

    ctx.fillStyle = "#f4efe4";
    ctx.fillText(title, 512, nameY);

    // Divider hairline
    ctx.strokeStyle = gold;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(312, nameY + 46);
    ctx.lineTo(712, nameY + 46);
    ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.fillStyle = gold;
    ctx.font = "400 38px 'Bodoni Moda', Georgia, serif";
    ctx.fillText(subtitle, 512, nameY + 115);

    ctx.fillStyle = "#bfb6a6";
    ctx.font = "400 30px 'Jost', system-ui, sans-serif";
    ctx.fillText(`Net Content ${volume}`, 512, nameY + 170);

    tex.needsUpdate = true;
  };

  draw();
  if (typeof document !== "undefined" && document.fonts) {
    document.fonts.ready.then(draw);
  }
  return tex;
}

function getCapMaterial(finish: Perfume["visual"]["capFinish"]): THREE.MeshStandardMaterial {
  switch (finish) {
    case "rose-gold":
      return new THREE.MeshStandardMaterial({
        color: 0xe4a796,
        metalness: 0.96,
        roughness: 0.16,
      });
    case "obsidian":
      return new THREE.MeshStandardMaterial({
        color: 0x151517,
        metalness: 0.92,
        roughness: 0.18,
      });
    case "steel":
      return new THREE.MeshStandardMaterial({
        color: 0xb6c0cc,
        metalness: 0.96,
        roughness: 0.18,
      });
    case "gold":
    case "black-gold":
    default:
      return new THREE.MeshStandardMaterial({
        color: 0xd9b366,
        metalness: 0.96,
        roughness: 0.17,
      });
  }
}

function buildDiamondCrownCap(parent: THREE.Group, finish: Perfume["visual"]["capFinish"], yBottom: number) {
  const capGroup = new THREE.Group();
  capGroup.position.y = yBottom;
  const mat = getCapMaterial(finish);

  const capHeight = 0.78;
  const capRadius = 0.43;

  // Inner metallic drum
  const core = new THREE.Mesh(new THREE.CylinderGeometry(capRadius, capRadius, capHeight, 48), mat);
  core.position.y = capHeight / 2;
  capGroup.add(core);

  // Top & bottom trim rings
  const ringGeo = new THREE.TorusGeometry(capRadius + 0.015, 0.024, 12, 48);
  [0.03, capHeight - 0.03].forEach((ry) => {
    const ring = new THREE.Mesh(ringGeo, mat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    capGroup.add(ring);
  });

  // Sculpted diamond-quilted studs (4 rows x 12 around)
  const studGeo = new THREE.OctahedronGeometry(0.088, 0);
  const rows = 4;
  const cols = 12;
  for (let r = 0; r < rows; r++) {
    const y = 0.13 + (r / (rows - 1)) * (capHeight - 0.26);
    const offset = r % 2 === 0 ? 0 : Math.PI / cols;
    for (let c = 0; c < cols; c++) {
      const a = (c / cols) * Math.PI * 2 + offset;
      const stud = new THREE.Mesh(studGeo, mat);
      stud.position.set(Math.cos(a) * (capRadius - 0.005), y, Math.sin(a) * (capRadius - 0.005));
      stud.lookAt(Math.cos(a) * 2, y, Math.sin(a) * 2);
      stud.scale.set(0.9, 1.05, 0.65);
      capGroup.add(stud);
    }
  }

  parent.add(capGroup);
}

function createChamferedOctagonShape(w: number, h: number, c: number): THREE.Shape {
  const hw = w / 2;
  const hh = h / 2;
  const s = new THREE.Shape();
  s.moveTo(-hw + c, -hh);
  s.lineTo(hw - c, -hh);
  s.lineTo(hw, -hh + c);
  s.lineTo(hw, hh - c);
  s.lineTo(hw - c, hh);
  s.lineTo(-hw + c, hh);
  s.lineTo(-hw, hh - c);
  s.lineTo(-hw, -hh + c);
  s.closePath();
  return s;
}

export function buildCrownFlacon(
  bottle: THREE.Group,
  options: {
    title: string;
    subtitle: string;
    volume: string;
    accent: string;
    bodyColor: number;
    liquidColor: number;
    capFinish: Perfume["visual"]["capFinish"];
    lionCrest?: boolean;
  }
) {
  // 1. Inner faceted elixir body
  const innerShape = createChamferedOctagonShape(1.88, 1.98, 0.44);
  const innerGeo = new THREE.ExtrudeGeometry(innerShape, {
    depth: 0.72,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.13,
    bevelSegments: 4,
  });
  innerGeo.center();

  const innerMat = new THREE.MeshStandardMaterial({
    color: options.bodyColor,
    metalness: 0.45,
    roughness: 0.14,
    emissive: new THREE.Color(options.liquidColor),
    emissiveIntensity: 0.22,
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  innerMesh.position.y = -0.22;
  bottle.add(innerMesh);

  // 2. Outer refractive crystal shell
  const outerShape = createChamferedOctagonShape(2.14, 2.24, 0.5);
  const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.92,
    bevelEnabled: true,
    bevelThickness: 0.16,
    bevelSize: 0.15,
    bevelSegments: 5,
  });
  outerGeo.center();

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.24,
    roughness: 0.04,
    metalness: 0.08,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    ior: 1.54,
    reflectivity: 1,
    envMapIntensity: 2.3,
    depthWrite: false,
  });
  const outerMesh = new THREE.Mesh(outerGeo, glassMat);
  outerMesh.position.y = -0.22;
  bottle.add(outerMesh);

  // 3. Neck collar & Diamond Crown Cap
  const collarMat = getCapMaterial(options.capFinish);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.14, 48), collarMat);
  collar.position.y = 1.07;
  bottle.add(collar);

  buildDiamondCrownCap(bottle, options.capFinish, 1.14);

  // 4. Front & back foil label
  const tex = createFlaconLabelTexture(
    options.title,
    options.subtitle,
    options.volume,
    options.accent,
    { lionCrest: options.lionCrest }
  );
  const labelGeo = new THREE.PlaneGeometry(1.42, 1.42);
  const labelMat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    toneMapped: false,
  });
  const frontLabel = new THREE.Mesh(labelGeo, labelMat);
  frontLabel.position.set(0, -0.22, 0.635);
  bottle.add(frontLabel);

  const backLabel = new THREE.Mesh(labelGeo, labelMat);
  backLabel.position.set(0, -0.22, -0.635);
  backLabel.rotation.y = Math.PI;
  bottle.add(backLabel);
}

export function buildMonolithFlacon(
  bottle: THREE.Group,
  options: {
    title: string;
    subtitle: string;
    volume: string;
    accent: string;
    bodyColor: number;
    liquidColor: number;
    capFinish: Perfume["visual"]["capFinish"];
  }
) {
  // 1. Inner jewel-toned elixir core
  const innerShape = createChamferedOctagonShape(1.46, 2.08, 0.12);
  const innerGeo = new THREE.ExtrudeGeometry(innerShape, {
    depth: 0.64,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.08,
    bevelSegments: 3,
  });
  innerGeo.center();

  const innerMat = new THREE.MeshStandardMaterial({
    color: options.bodyColor,
    metalness: 0.55,
    roughness: 0.1,
    emissive: new THREE.Color(options.liquidColor),
    emissiveIntensity: 0.25,
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  innerMesh.position.y = -0.2;
  bottle.add(innerMesh);

  // 2. Heavy crystal outer prism
  const outerShape = createChamferedOctagonShape(1.74, 2.42, 0.16);
  const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.84,
    bevelEnabled: true,
    bevelThickness: 0.11,
    bevelSize: 0.1,
    bevelSegments: 5,
  });
  outerGeo.center();

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.22,
    roughness: 0.03,
    metalness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    ior: 1.56,
    envMapIntensity: 2.4,
    depthWrite: false,
  });
  const outerMesh = new THREE.Mesh(outerGeo, glassMat);
  outerMesh.position.y = -0.24;
  bottle.add(outerMesh);

  // 3. Flared golden lathe neck collar (like Lethal Dose / Vortex / Regal Voyage)
  const goldMat = new THREE.MeshStandardMaterial({
    color: options.capFinish === "steel" ? 0xbcc6d4 : 0xdcb464,
    metalness: 0.96,
    roughness: 0.16,
  });
  const lathePoints = [
    new THREE.Vector2(0.32, 0.0),
    new THREE.Vector2(0.29, 0.14),
    new THREE.Vector2(0.34, 0.26),
    new THREE.Vector2(0.46, 0.36),
    new THREE.Vector2(0.46, 0.44),
  ];
  const collar = new THREE.Mesh(new THREE.LatheGeometry(lathePoints, 48), goldMat);
  collar.position.y = 1.07;
  bottle.add(collar);

  // 4. Architectural two-tier rectangular cap
  const capShape = createChamferedOctagonShape(1.06, 0.38, 0.08);
  const capGeo = new THREE.ExtrudeGeometry(capShape, {
    depth: 0.56,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 3,
  });
  capGeo.center();

  const lowerTier = new THREE.Mesh(capGeo, goldMat);
  lowerTier.scale.set(0.98, 0.55, 0.96);
  lowerTier.position.y = 1.56;
  bottle.add(lowerTier);

  const blackLacquerMat = new THREE.MeshStandardMaterial({
    color: options.capFinish === "steel" ? 0x1e2228 : 0x09090a,
    metalness: 0.88,
    roughness: 0.14,
  });
  const upperTier = new THREE.Mesh(capGeo, blackLacquerMat);
  upperTier.position.y = 1.84;
  bottle.add(upperTier);

  // 5. Front gold-foil label
  const tex = createFlaconLabelTexture(
    options.title,
    options.subtitle,
    options.volume,
    options.accent
  );
  const labelMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false });
  const frontLabel = new THREE.Mesh(new THREE.PlaneGeometry(1.22, 1.48), labelMat);
  frontLabel.position.set(0, -0.22, 0.545);
  bottle.add(frontLabel);

  const backLabel = new THREE.Mesh(new THREE.PlaneGeometry(1.22, 1.48), labelMat);
  backLabel.position.set(0, -0.22, -0.545);
  backLabel.rotation.y = Math.PI;
  bottle.add(backLabel);
}
