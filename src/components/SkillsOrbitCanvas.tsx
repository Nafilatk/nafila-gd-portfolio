import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei/core/Float";
import { useEffect, useMemo, useRef, useState } from "react";
import type { MutableRefObject } from "react";
import * as THREE from "three";
import { skills } from "../data/skills";

type PointerPosition = {
  x: number;
  y: number;
};

type SkillsOrbitCanvasProps = {
  activeIndex: number;
  onActiveChange: (index: number) => void;
  onOrbitReady: (invalidate: () => void) => void;
  onSelect: (index: number) => void;
  orbitRef: MutableRefObject<{ rotation: number }>;
  pointerRef: MutableRefObject<PointerPosition>;
  reducedMotion: boolean;
};

type OrbitCardProps = {
  index: number;
  onSelect: (index: number) => void;
  materialRef: (material: THREE.MeshStandardMaterial | null) => void;
  hoveredRef: MutableRefObject<number>;
};

function roundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}

function drawToolMark(context: CanvasRenderingContext2D, index: number) {
  const tool = skills[index];
  context.save();
  context.fillStyle = "#FFF8CA";
  context.strokeStyle = "#C5DED8";
  context.lineWidth = 5;

  if (tool.brandIcon) {
    const mark = new Path2D(tool.brandIcon.path);
    context.translate(168, 188);
    context.scale(7.3, 7.3);
    context.fill(mark);
  } else if (tool.iconType === "adobe") {
    roundedRect(context, 166, 173, 180, 180, 25);
    context.stroke();
    context.fillStyle = "#FFF8CA";
    context.font = "600 82px Arial, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(tool.monogram ?? "", 256, 268);
  } else if (tool.iconType === "canva") {
    context.fillStyle = "#FFF8CA";
    context.font = "italic 74px 'Brush Script MT', 'Segoe Script', cursive";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("Canva", 256, 268);
  } else {
    context.beginPath();
    context.moveTo(163, 194);
    context.lineTo(349, 194);
    context.lineTo(219, 267);
    context.lineTo(349, 340);
    context.lineTo(163, 340);
    context.lineTo(293, 267);
    context.closePath();
    context.stroke();
  }

  context.restore();
}

function createToolTexture(index: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 640;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Unable to create the software card texture.");

  roundedRect(context, 5, 5, 502, 630, 34);
  const background = context.createLinearGradient(36, 16, 472, 622);
  background.addColorStop(0, "#171B22");
  background.addColorStop(0.56, "#090B10");
  background.addColorStop(1, "#101622");
  context.fillStyle = background;
  context.fill();

  const glow = context.createRadialGradient(256, 90, 2, 256, 150, 360);
  glow.addColorStop(0, "rgba(71, 123, 255, 0.13)");
  glow.addColorStop(1, "rgba(71, 123, 255, 0)");
  context.fillStyle = glow;
  context.fill();

  roundedRect(context, 5, 5, 502, 630, 34);
  context.strokeStyle = "rgba(197, 222, 216, 0.22)";
  context.lineWidth = 2;
  context.stroke();

  context.fillStyle = "rgba(197, 222, 216, 0.72)";
  context.font = "500 18px Arial, sans-serif";
  context.textAlign = "left";
  context.textBaseline = "alphabetic";
  context.fillText(`${String(index + 1).padStart(2, "0")}  /  ${String(skills.length).padStart(2, "0")}`, 42, 63);

  drawToolMark(context, index);

  context.fillStyle = "#FFF8CA";
  context.font = "42px Georgia, 'Times New Roman', serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(skills[index].name, 256, 464, 430);

  context.fillStyle = "rgba(197, 222, 216, 0.46)";
  context.beginPath();
  context.arc(256, 567, 4, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "rgba(71, 123, 255, 0.62)";
  roundedRect(context, 217, 596, 78, 3, 2);
  context.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function OrbitCard({ index, onSelect, materialRef, hoveredRef }: OrbitCardProps) {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const nextTexture = createToolTexture(index);
    setTexture(nextTexture);
    invalidate();
    return () => nextTexture.dispose();
  }, [index, invalidate]);

  return (
    <group>
      <mesh position={[0, 0, -0.055]} scale={[1.06, 1.04, 1]}>
        <planeGeometry args={[2.45, 3.05]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.22} depthWrite={false} />
      </mesh>
      <mesh
        onClick={(event) => {
          event.stopPropagation();
          onSelect(index);
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          hoveredRef.current = index;
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(event) => {
          event.stopPropagation();
          if (hoveredRef.current === index) hoveredRef.current = -1;
          document.body.style.cursor = "";
        }}
      >
        <planeGeometry args={[2.45, 3.05]} />
        <meshStandardMaterial
          ref={materialRef}
          map={texture ?? undefined}
          color="#FFFFFF"
          emissive="#477BFF"
          emissiveIntensity={0}
          metalness={0.12}
          roughness={0.52}
          transparent
          opacity={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function OrbitScene({
  onActiveChange,
  onOrbitReady,
  onSelect,
  orbitRef,
  pointerRef,
  reducedMotion,
}: SkillsOrbitCanvasProps) {
  const parallaxRef = useRef<THREE.Group>(null);
  const cardRefs = useRef<(THREE.Group | null)[]>([]);
  const materialRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const hoveredRef = useRef(-1);
  const currentActiveRef = useRef(-1);
  const { camera, size } = useThree();
  const invalidate = useThree((state) => state.invalidate);
  const radiusX = size.width < 600 ? 1.3 : size.width < 900 ? 3 : 4.55;
  const radiusY = size.width < 600 ? 0.85 : size.width < 900 ? 1.2 : 1.45;
  const radiusZ = size.width < 600 ? 0.65 : size.width < 900 ? 1.45 : 2.05;
  const angleStep = (Math.PI * 2) / skills.length;

  const orbitPoints = useMemo(() => {
    return Array.from({ length: 129 }, (_, index) => {
      const angle = (index / 128) * Math.PI * 2;
      return new THREE.Vector3(
        Math.sin(angle) * radiusX,
        radiusY * (1 - Math.cos(angle)),
        Math.cos(angle) * radiusZ,
      );
    });
  }, [radiusX, radiusY, radiusZ]);
  const orbitGeometry = useMemo(
    () => new THREE.BufferGeometry().setFromPoints(orbitPoints),
    [orbitPoints],
  );
  const orbitLine = useMemo(
    () => new THREE.Line(orbitGeometry, new THREE.LineBasicMaterial({
      color: "#477BFF",
      transparent: true,
      opacity: 0.2,
    })),
    [orbitGeometry],
  );

  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.position.z = size.width < 600 ? 15.5 : size.width < 900 ? 13.5 : 12.5;
      camera.updateProjectionMatrix();
    }
  }, [camera, size.width]);

  useEffect(() => {
    onOrbitReady(invalidate);
  }, [invalidate, onOrbitReady]);

  useEffect(() => () => {
    orbitGeometry.dispose();
    orbitLine.material.dispose();
  }, [orbitGeometry, orbitLine]);

  useFrame(({ clock }, delta) => {
    const environment = parallaxRef.current;
    const orbitRotation = orbitRef.current?.rotation ?? 0;

    if (environment && !reducedMotion) {
      environment.rotation.x = THREE.MathUtils.damp(environment.rotation.x, -pointerRef.current.y * 0.035, 3.2, delta);
      environment.rotation.y = THREE.MathUtils.damp(environment.rotation.y, pointerRef.current.x * 0.055, 3.2, delta);
    }

    let frontIndex = 0;
    let frontDepth = -Infinity;

    cardRefs.current.forEach((card, index) => {
      const material = materialRefs.current[index];
      if (!card || !material) return;

      const angle = index * angleStep + orbitRotation + (environment?.rotation.y ?? 0);
      const depth = Math.cos(angle);
      const foreground = Math.max(0, depth);
      const prominence = foreground * foreground;
      const hovered = hoveredRef.current === index;
      const targetScale = 0.7 + prominence * 0.3 + (hovered ? 0.035 : 0);
      const motionFactor = reducedMotion ? 1 : 1 - Math.exp(-delta * 5);
      const targetX = Math.sin(angle) * radiusX;
      const targetY = radiusY * (1 - Math.cos(angle));
      const targetZ = Math.cos(angle) * radiusZ;

      card.scale.setScalar(THREE.MathUtils.lerp(card.scale.x, targetScale, motionFactor));
      card.position.x = THREE.MathUtils.lerp(card.position.x, targetX, motionFactor);
      card.position.y = THREE.MathUtils.lerp(
        card.position.y,
        targetY + Math.sin(clock.elapsedTime * 0.7 + index * 1.15) * (reducedMotion ? 0 : 0.035),
        motionFactor,
      );
      card.position.z = THREE.MathUtils.lerp(card.position.z, targetZ, motionFactor);
      card.rotation.y = Math.sin(angle) * 0.07;
      card.rotation.x = -Math.sin(angle) * 0.025;

      material.opacity = THREE.MathUtils.lerp(material.opacity, 0.12 + prominence * 0.88, motionFactor);
      material.color.setRGB(
        0.38 + prominence * 0.62,
        0.4 + prominence * 0.6,
        0.45 + prominence * 0.55,
      );
      material.emissiveIntensity = 0.003 + prominence * 0.018 + (hovered ? 0.01 : 0);
      material.roughness = 0.78 - prominence * 0.3;

      if (depth > frontDepth) {
        frontDepth = depth;
        frontIndex = index;
      }
    });

    if (frontIndex !== currentActiveRef.current) {
      currentActiveRef.current = frontIndex;
      onActiveChange(frontIndex);
    }
  });

  return (
    <group ref={parallaxRef}>
      <primitive object={orbitLine} />
      <pointLight position={[0, 0, 3]} color="#477BFF" intensity={0.15} distance={10} decay={2} />
      <Float speed={0.45} rotationIntensity={0.02} floatIntensity={0.08} floatingRange={[-0.04, 0.04]}>
      <mesh position={[0, 0, 3]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshBasicMaterial color="#477BFF" transparent opacity={0.48} />
      </mesh>
      </Float>
      {skills.map((_, index) => {
      const angle = index * angleStep;
      return (
        <group
          key={skills[index].name}
          ref={(element) => { cardRefs.current[index] = element; }}
          position={[
            Math.sin(angle) * radiusX,
            radiusY * (1 - Math.cos(angle)),
            Math.cos(angle) * radiusZ,
          ]}
        >
          <OrbitCard
            index={index}
            onSelect={onSelect}
            hoveredRef={hoveredRef}
            materialRef={(material) => { materialRefs.current[index] = material; }}
          />
        </group>
      );
      })}
    </group>
  );
}

function FallbackCards({ activeIndex, onSelect }: Pick<SkillsOrbitCanvasProps, "activeIndex" | "onSelect">) {
  return (
    <div className="skills-orbit-fallback" aria-label="Creative software tools">
      {skills.map((tool, index) => (
        <div className="skills-fallback-item" key={tool.name}>
          <button
            type="button"
            className={`skills-html-card${activeIndex === index ? " is-active" : ""}`}
            onClick={() => onSelect(index)}
            aria-label={`Select ${tool.name}`}
            aria-pressed={activeIndex === index}
          >
            <span className="skills-card-index">
              {String(index + 1).padStart(2, "0")} <span>/</span> {String(skills.length).padStart(2, "0")}
            </span>
            <span className="skills-card-icon">
              {tool.brandIcon ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={tool.brandIcon.path} /></svg>
              ) : tool.iconType === "adobe" ? (
                <span className="skills-adobe-mark">{tool.monogram}</span>
              ) : tool.iconType === "canva" ? (
                <span className="skills-canva-mark">Canva</span>
              ) : (
                <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
                  <path d="M9 17h46L26 32l29 15H9l23-15L9 17Z" stroke="currentColor" strokeWidth="4.5" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className="skills-card-title">{tool.name}</span>
          </button>
        </div>
      ))}
    </div>
  );
}

export default function SkillsOrbitCanvas(props: SkillsOrbitCanvasProps) {
  const fallback = <FallbackCards activeIndex={props.activeIndex} onSelect={props.onSelect} />;

  return (
    <Canvas
      camera={{ position: [0, 0, 12.5], fov: 36, near: 0.1, far: 60 }}
      dpr={[1, 1.5]}
      frameloop={props.reducedMotion ? "demand" : "always"}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      fallback={fallback}
      aria-label="Three-dimensional orbit of Photoshop, Illustrator, Figma, Canva, Lightroom, and CapCut"
    >
      <ambientLight color="#C5DED8" intensity={0.35} />
      <OrbitScene {...props} />
    </Canvas>
  );
}
