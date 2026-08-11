import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

// ----------------------------------------------------
// 3D CAMERA LENS SCULPTURE MODEL
// ----------------------------------------------------
const LensModel: React.FC<{
  mousePointer: React.MutableRefObject<{ x: number; y: number }>;
  isLensHovered: React.MutableRefObject<boolean>;
}> = ({ mousePointer, isLensHovered }) => {
  const groupRef = useRef<THREE.Group>(null);

  const darkMetalMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0x141418,
        metalness: 0.92,
        roughness: 0.22,
      }),
    []
  );

  const brushedMetalMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0x24242c,
        metalness: 0.88,
        roughness: 0.35,
      }),
    []
  );

  const goldAccentMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        metalness: 0.95,
        roughness: 0.18,
      }),
    []
  );

  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: 0x111c24,
        metalness: 0.1,
        roughness: 0.05,
        transmission: 0.9,
        thickness: 1.2,
        reflectivity: 0.9,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        ior: 1.52,
      }),
    []
  );

  const bladeMat = useMemo(() => new THREE.MeshBasicMaterial({ color: 0x08080a }), []);
  const redDotMat = useMemo(() => new THREE.MeshBasicMaterial({ color: 0xd93838 }), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const mx = mousePointer.current.x;
    const my = mousePointer.current.y;

    groupRef.current.rotation.y = -0.45 + t * 0.15 + mx * 0.6;
    groupRef.current.rotation.x = 0.35 + Math.sin(t * 0.8) * 0.08 - my * 0.4;
    groupRef.current.position.y = Math.sin(t * 1.2) * 0.18;
    groupRef.current.position.x = Math.cos(t * 0.9) * 0.08 + mx * 0.2;

    // Secondary proximity check for smooth hover activation when pointer is near central lens
    const dist = Math.hypot(mx, my);
    if (dist < 0.5) {
      isLensHovered.current = true;
    }
  });

  const gripCount = 36;
  const bladeCount = 8;

  return (
    <group
      ref={groupRef}
      rotation={[0.35, -0.45, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        isLensHovered.current = true;
      }}
      onPointerOut={() => {
        isLensHovered.current = false;
      }}
    >
      {/* Outer Barrel */}
      <mesh material={darkMetalMat} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.4, 1.35, 2.2, 48]} />
      </mesh>

      {/* Front Metallic Ring */}
      <mesh material={brushedMetalMat} position={[0, 0, 1.1]}>
        <torusGeometry args={[1.42, 0.08, 24, 48]} />
      </mesh>

      {/* Gold Accent Ring */}
      <mesh material={goldAccentMat} position={[0, 0, 1.02]}>
        <torusGeometry args={[1.38, 0.03, 16, 48]} />
      </mesh>

      {/* Knurled Focus Grip */}
      <group position={[0, 0, 0.1]}>
        {Array.from({ length: gripCount }).map((_, i) => {
          const angle = (i / gripCount) * Math.PI * 2;
          return (
            <mesh
              key={i}
              material={brushedMetalMat}
              position={[Math.cos(angle) * 1.41, Math.sin(angle) * 1.41, 0]}
              rotation={[0, 0, angle]}
            >
              <boxGeometry args={[0.04, 0.8, 0.05]} />
            </mesh>
          );
        })}
      </group>

      {/* Optical Convex Glass Front Element */}
      <mesh material={glassMat} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.85]}>
        <sphereGeometry args={[1.35, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.45]} />
      </mesh>

      {/* Inner Lens Glass Element */}
      <mesh material={glassMat} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.4]}>
        <sphereGeometry args={[1.0, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.35]} />
      </mesh>

      {/* Aperture Blades */}
      <group position={[0, 0, 0.2]}>
        {Array.from({ length: bladeCount }).map((_, i) => {
          const angle = (i / bladeCount) * Math.PI * 2;
          return (
            <mesh
              key={i}
              material={bladeMat}
              position={[Math.cos(angle) * 0.5, Math.sin(angle) * 0.5, 0]}
              rotation={[0, 0, angle + 0.5]}
            >
              <planeGeometry args={[0.5, 0.25]} />
            </mesh>
          );
        })}
      </group>

      {/* Lens Hood */}
      <mesh material={darkMetalMat} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 1.35]}>
        <cylinderGeometry args={[1.65, 1.42, 0.6, 32, 1, true]} />
      </mesh>

      {/* Red Signature Mount Accent */}
      <mesh material={redDotMat} position={[0, 1.38, -0.7]}>
        <sphereGeometry args={[0.06, 16, 16]} />
      </mesh>
    </group>
  );
};

// ----------------------------------------------------
// MOUSE-TRACKING VOLUMETRIC SPOTLIGHT BEAM
// ----------------------------------------------------
const SpotlightBeam: React.FC<{ mousePointer: React.MutableRefObject<{ x: number; y: number }> }> = ({
  mousePointer,
}) => {
  const spotLightRef = useRef<THREE.SpotLight>(null);
  const targetRef = useRef<THREE.Object3D>(null);
  const beamMeshRef = useRef<THREE.Mesh>(null);
  const spotOrbRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();

  const baseBeamLength = 10;

  const beamMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: 0xc5a880,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    []
  );

  const orbMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: 0xfff5e6,
        transparent: true,
        opacity: 0.85,
      }),
    []
  );

  useFrame(() => {
    const mx = mousePointer.current.x;
    const my = mousePointer.current.y;

    const spotX = mx * 4.5;
    const spotY = -my * 3.8 + 4.2;
    const spotZ = 5.5;

    if (spotLightRef.current) {
      spotLightRef.current.position.set(spotX, spotY, spotZ);
      if (targetRef.current) {
        spotLightRef.current.target = targetRef.current;
        spotLightRef.current.target.updateMatrixWorld();
      }
    }

    if (spotOrbRef.current) {
      spotOrbRef.current.position.set(spotX, spotY, spotZ);
    }

    if (beamMeshRef.current && targetRef.current) {
      const start = new THREE.Vector3(spotX, spotY, spotZ);
      const end = targetRef.current.position;
      const dir = new THREE.Vector3().subVectors(end, start);
      const len = dir.length();
      const normDir = dir.clone().normalize();

      beamMeshRef.current.position.copy(start);
      beamMeshRef.current.scale.set(1, len / baseBeamLength, 1);
      beamMeshRef.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), normDir);
    }

    // Camera subtle tilt
    camera.position.x = mx * 0.4;
    camera.position.y = -my * 0.4;
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <object3D ref={targetRef} position={[0, 0, 0]} />

      <spotLight
        ref={spotLightRef}
        color={0xfff3db}
        intensity={5.0}
        angle={Math.PI / 5}
        penumbra={0.75}
        decay={1.2}
        distance={22}
        castShadow
      />

      {/* Volumetric Beam Mesh Cone */}
      <mesh ref={beamMeshRef} material={beamMat}>
        <cylinderGeometry
          args={[0.12, 2.4, baseBeamLength, 32, 1, true]}
          onUpdate={(geo) => geo.translate(0, -baseBeamLength / 2, 0)}
        />
      </mesh>

      {/* Source Glowing Light Orb */}
      <mesh ref={spotOrbRef} material={orbMat}>
        <sphereGeometry args={[0.18, 16, 16]} />
      </mesh>
    </>
  );
};

// ----------------------------------------------------
// FLOATING DUST PARTICLE FIELD
// ----------------------------------------------------
const ParticleField: React.FC<{ mousePointer: React.MutableRefObject<{ x: number; y: number }> }> = ({
  mousePointer,
}) => {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 180;

  const { positions, initialPositions, speeds, phases, particleMat } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const initPos = new Float32Array(particleCount * 3);
    const spd = new Float32Array(particleCount * 3);
    const ph = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      let x = (Math.random() - 0.5) * 16;
      let y = (Math.random() - 0.5) * 12;
      let z = (Math.random() - 0.5) * 10 - 1;

      if (Math.sqrt(x * x + y * y) < 1.8) {
        x += x >= 0 ? 1.6 : -1.6;
        y += y >= 0 ? 1.6 : -1.6;
      }

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      initPos[i * 3] = x;
      initPos[i * 3 + 1] = y;
      initPos[i * 3 + 2] = z;

      spd[i * 3] = (Math.random() - 0.5) * 0.002;
      spd[i * 3 + 1] = Math.random() * 0.0025 + 0.001;
      spd[i * 3 + 2] = (Math.random() - 0.5) * 0.002;

      ph[i] = Math.random() * Math.PI * 2;
    }

    const mat = new THREE.PointsMaterial({
      color: 0xd4af37,
      size: 0.12,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });

    return {
      positions: pos,
      initialPositions: initPos,
      speeds: spd,
      phases: ph,
      particleMat: mat,
    };
  }, [particleCount]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    const mx = mousePointer.current.x;
    const my = mousePointer.current.y;

    const geo = pointsRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    const posArr = posAttr.array as Float32Array;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      initialPositions[i3 + 1] += speeds[i3 + 1];
      if (initialPositions[i3 + 1] > 6) {
        initialPositions[i3 + 1] = -6;
      }

      const sway = Math.sin(t * 0.8 + phases[i]) * 0.12;
      const depthFactor = (initialPositions[i3 + 2] + 6) / 10;

      posArr[i3] = initialPositions[i3] + sway - mx * 0.4 * depthFactor;
      posArr[i3 + 1] = initialPositions[i3 + 1] - my * 0.4 * depthFactor;
      posArr[i3 + 2] = initialPositions[i3 + 2];
    }
    posAttr.needsUpdate = true;

    pointsRef.current.rotation.y = mx * 0.05;
    pointsRef.current.rotation.x = -my * 0.05;
  });

  return (
    <points ref={pointsRef} material={particleMat}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
    </points>
  );
};

// ----------------------------------------------------
// CINEMATIC POST-PROCESSING PIPELINE (SHIMMER + BOKEH DOF)
// ----------------------------------------------------
const CinematicPostProcessing: React.FC<{
  mousePointer: React.MutableRefObject<{ x: number; y: number }>;
  isLensHovered: React.MutableRefObject<boolean>;
}> = ({ mousePointer, isLensHovered }) => {
  const { gl, scene, camera, size } = useThree();
  const composerRef = useRef<EffectComposer | null>(null);
  const shimmerPassRef = useRef<ShaderPass | null>(null);
  const bokehPassRef = useRef<ShaderPass | null>(null);
  const hoverValRef = useRef(0);

  // Heat Shimmer Shader definition
  const shimmerShader = useMemo(
    () => ({
      uniforms: {
        tDiffuse: { value: null },
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uIntensity: { value: 1.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uIntensity;
        varying vec2 vUv;

        vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

        float snoise(vec2 v) {
          const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                             -0.577350269189626, 0.024390243902439);
          vec2 i  = floor(v + dot(v, C.yy) );
          vec2 x0 = v -   i + dot(i, C.xx);
          vec2 i1;
          i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
          vec4 x12 = x0.xyxy + C.xxzz;
          x12.xy -= i1;
          i = mod289(i);
          vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
            + i.x + vec3(0.0, i1.x, 1.0 ));
          vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
          m = m * m;
          m = m * m;
          vec3 x = 2.0 * fract(p * C.www) - 1.0;
          vec3 h = abs(x) - 0.5;
          vec3 ox = floor(x + 0.5);
          vec3 a0 = x - ox;
          m *= 1.79284291400159 - 0.85373472095314 * ( a0 * a0 + h * h );
          vec3 g;
          g.x  = a0.x  * x0.x  + h.x  * x0.y;
          g.yz = a0.yz * x12.xz + h.yz * x12.yw;
          return 130.0 * dot(m, g);
        }

        void main() {
          vec2 uv = vUv;
          vec2 centerUv = uv - vec2(0.5, 0.5);
          float distFromCenter = length(centerUv);
          float shimmerMask = smoothstep(0.65, 0.1, distFromCenter);

          float noiseX = snoise(vec2(uv.x * 12.0 + uMouse.x * 0.3, uv.y * 10.0 - uTime * 1.6));
          float noiseY = snoise(vec2(uv.x * 14.0 + 8.0, uv.y * 12.0 - uTime * 2.0 + uMouse.y * 0.3));

          vec2 distortion = vec2(noiseX, noiseY) * 0.005 * uIntensity * shimmerMask;
          vec4 color = texture2D(tDiffuse, uv + distortion);

          float r = texture2D(tDiffuse, uv + distortion * 1.3).r;
          float g = color.g;
          float b = texture2D(tDiffuse, uv + distortion * 0.7).b;

          vec3 finalColor = vec3(r, g, b) + vec3(0.03, 0.02, 0.01) * shimmerMask * abs(noiseX);
          gl_FragColor = vec4(finalColor, color.a);
        }
      `,
    }),
    []
  );

  // Depth-Aware Bokeh Blur DOF Shader definition
  const bokehShader = useMemo(
    () => ({
      uniforms: {
        tDiffuse: { value: null },
        uHover: { value: 0.0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uResolution: { value: new THREE.Vector2(1, 1) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float uHover;
        uniform vec2 uMouse;
        uniform vec2 uResolution;
        varying vec2 vUv;

        #define GOLDEN_ANGLE 2.39996323

        void main() {
          vec2 uv = vUv;
          vec2 aspect = vec2(1.0, uResolution.y / max(uResolution.x, 1.0));

          // Center focal point follows lens position
          vec2 focusPt = vec2(0.5, 0.5) + uMouse * 0.06;
          float distFromFocus = length((uv - focusPt) * aspect);

          // Focal mask: keep central lens crisp, smoothly blur background/periphery
          float focusRadius = 0.22;
          float blurFactor = smoothstep(focusRadius, focusRadius + 0.45, distFromFocus) * (0.2 + uHover * 0.85);

          if (blurFactor < 0.01) {
            gl_FragColor = texture2D(tDiffuse, uv);
            return;
          }

          vec4 colorAcc = vec4(0.0);
          float totalWeight = 0.0;
          float maxRadius = 0.016 * blurFactor;

          // Golden spiral tap sampling for physical optical bokeh discs
          for (int i = 0; i < 16; i++) {
            float fi = float(i);
            float r = sqrt((fi + 0.5) / 16.0) * maxRadius;
            float theta = fi * GOLDEN_ANGLE;
            vec2 sampleOffset = vec2(cos(theta), sin(theta)) * r * aspect;

            vec4 sampleCol = texture2D(tDiffuse, uv + sampleOffset);

            // Highlight extraction: specular sparkles bloom into circular bokeh shapes
            float luminance = dot(sampleCol.rgb, vec3(0.299, 0.587, 0.114));
            float weight = 1.0 + pow(max(0.0, luminance - 0.55), 2.2) * 3.5;

            colorAcc += sampleCol * weight;
            totalWeight += weight;
          }

          vec3 bokehColor = (colorAcc / totalWeight).rgb;

          // Subtle lens chromatic aberration on blur edges
          float caOffset = 0.0025 * blurFactor;
          bokehColor.r = texture2D(tDiffuse, uv + vec2(caOffset, 0.0)).r;
          bokehColor.b = texture2D(tDiffuse, uv - vec2(caOffset, 0.0)).b;

          gl_FragColor = vec4(bokehColor, 1.0);
        }
      `,
    }),
    []
  );

  useEffect(() => {
    const composer = new EffectComposer(gl);
    const renderPass = new RenderPass(scene, camera);
    const shimmerPass = new ShaderPass(shimmerShader);
    const bokehPass = new ShaderPass(bokehShader);

    shimmerPass.renderToScreen = false;
    bokehPass.renderToScreen = true;

    composer.addPass(renderPass);
    composer.addPass(shimmerPass);
    composer.addPass(bokehPass);

    composerRef.current = composer;
    shimmerPassRef.current = shimmerPass;
    bokehPassRef.current = bokehPass;

    return () => {
      composer.dispose();
    };
  }, [gl, scene, camera, shimmerShader, bokehShader]);

  useEffect(() => {
    if (composerRef.current) {
      composerRef.current.setSize(size.width, size.height);
    }
    if (bokehPassRef.current) {
      bokehPassRef.current.uniforms.uResolution.value.set(size.width, size.height);
    }
  }, [size]);

  useFrame((state, delta) => {
    // Smoothly interpolate hover state
    const targetHover = isLensHovered.current ? 1.0 : 0.0;
    hoverValRef.current += (targetHover - hoverValRef.current) * Math.min(delta * 6.0, 1.0);

    if (shimmerPassRef.current) {
      shimmerPassRef.current.uniforms.uTime.value += delta;
      shimmerPassRef.current.uniforms.uMouse.value.set(
        mousePointer.current.x,
        mousePointer.current.y
      );
    }

    if (bokehPassRef.current) {
      bokehPassRef.current.uniforms.uHover.value = hoverValRef.current;
      bokehPassRef.current.uniforms.uMouse.value.set(
        mousePointer.current.x,
        mousePointer.current.y
      );
    }

    if (composerRef.current) {
      composerRef.current.render();
    }
  }, 1);

  return null;
};

// ----------------------------------------------------
// MAIN EXPORTED HERO SPOTLIGHT COMPONENT
// ----------------------------------------------------
export const HeroSpotlight: React.FC = () => {
  const mousePointer = useRef({ x: 0, y: 0 });
  const targetPointer = useRef({ x: 0, y: 0 });
  const isLensHovered = useRef(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    targetPointer.current = { x, y };
  };

  // Smooth pointer interpolation loop
  React.useEffect(() => {
    let frameId: number;
    const updateMouse = () => {
      mousePointer.current.x += (targetPointer.current.x - mousePointer.current.x) * 0.08;
      mousePointer.current.y += (targetPointer.current.y - mousePointer.current.y) * 0.08;
      frameId = requestAnimationFrame(updateMouse);
    };
    frameId = requestAnimationFrame(updateMouse);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <div
      onPointerMove={handlePointerMove}
      className="w-full h-full relative cursor-grab active:cursor-grabbing select-none overflow-hidden"
    >
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        shadows
        className="w-full h-full block"
      >
        <color attach="background" args={[0xffffff]} />
        <fogExp2 attach="fog" args={[0xffffff, 0.08]} />
        <ambientLight intensity={0.4} color={0xffffff} />
        <directionalLight position={[5, 6, 6]} intensity={2.8} color={0xfffaed} castShadow />
        <directionalLight position={[-6, 3, -4]} intensity={2.2} color={0xc5a880} />
        <pointLight position={[0, -3, 3]} intensity={1.5} distance={10} color={0x7090b0} />

        <LensModel mousePointer={mousePointer} isLensHovered={isLensHovered} />
        <SpotlightBeam mousePointer={mousePointer} />
        <ParticleField mousePointer={mousePointer} />
        <CinematicPostProcessing mousePointer={mousePointer} isLensHovered={isLensHovered} />
      </Canvas>

      {/* Floating Badge Indicator */}
      <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 pointer-events-none hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#121216]/80 backdrop-blur-md border border-white/10 text-[11px] uppercase tracking-widest text-[#c5a880]/80">
        <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-ping" />
        Depth-Aware Bokeh & Spotlight Shader
      </div>
    </div>
  );
};

