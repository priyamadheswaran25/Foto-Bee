import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { HeroSpotlight } from './HeroSpotlight';

export { HeroSpotlight };

export const ThreeDHero: React.FC = () => {
  return <HeroSpotlight />;
};

export const LegacyThreeDHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [webGlSupported, setWebGlSupported] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // WebGL support test
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setWebGlSupported(false);
        return;
      }
    } catch {
      setWebGlSupported(false);
      return;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;

    // Scene creation
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0c, 0.08);

    // Camera setup
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.2 : 2));
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfffaed, 2.8);
    keyLight.position.set(5, 6, 6);
    keyLight.castShadow = !isMobile;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc5a880, 2.2);
    rimLight.position.set(-6, 3, -4);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x7090b0, 1.5, 10);
    fillLight.position.set(0, -3, 3);
    scene.add(fillLight);

    // ----------------------------------------------------
    // INTERACTIVE 3D SPOTLIGHT BEAM (MOUSE FOLLOWING)
    // ----------------------------------------------------
    const spotLight = new THREE.SpotLight(0xfff3db, 5.0);
    spotLight.position.set(0, 4.5, 5.5);
    spotLight.angle = Math.PI / 5;
    spotLight.penumbra = 0.75;
    spotLight.decay = 1.2;
    spotLight.distance = 22;
    spotLight.castShadow = !isMobile;
    if (spotLight.shadow) {
      spotLight.shadow.mapSize.width = 1024;
      spotLight.shadow.mapSize.height = 1024;
    }
    scene.add(spotLight);
    scene.add(spotLight.target);

    // Volumetric Cone Light Beam Mesh
    const baseBeamLength = 10;
    const beamGeo = new THREE.CylinderGeometry(0.12, 2.4, baseBeamLength, 32, 1, true);
    beamGeo.translate(0, -baseBeamLength / 2, 0); // Origin at top cone tip
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xc5a880,
      transparent: true,
      opacity: isMobile ? 0.08 : 0.16,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const beamMesh = new THREE.Mesh(beamGeo, beamMat);
    scene.add(beamMesh);

    // Glowing Light Bulb Source Orb at Spotlight Position
    const spotOrbGeo = new THREE.SphereGeometry(0.18, 16, 16);
    const spotOrbMat = new THREE.MeshBasicMaterial({
      color: 0xfff5e6,
      transparent: true,
      opacity: 0.85,
    });
    const spotOrb = new THREE.Mesh(spotOrbGeo, spotOrbMat);
    scene.add(spotOrb);

    // ----------------------------------------------------
    // BUILD LUXURY CAMERA LENS 3D MODEL
    // ----------------------------------------------------
    const lensGroup = new THREE.Group();

    // Materials
    const darkMetalMaterial = new THREE.MeshStandardMaterial({
      color: 0x141418,
      metalness: 0.92,
      roughness: 0.22,
    });

    const brushedMetalMaterial = new THREE.MeshStandardMaterial({
      color: 0x24242c,
      metalness: 0.88,
      roughness: 0.35,
    });

    const goldAccentMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.95,
      roughness: 0.18,
    });

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x111c24,
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.9,
      thickness: 1.2,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      ior: 1.52,
    });

    // Main Outer Lens Barrel (Cylinder)
    const barrelGeo = new THREE.CylinderGeometry(1.4, 1.35, 2.2, 48, 1, false);
    const barrelMesh = new THREE.Mesh(barrelGeo, darkMetalMaterial);
    barrelMesh.rotation.x = Math.PI / 2;
    lensGroup.add(barrelMesh);

    // Front Metallic Ring / Aperture Collar
    const frontRingGeo = new THREE.TorusGeometry(1.42, 0.08, 24, 48);
    const frontRingMesh = new THREE.Mesh(frontRingGeo, brushedMetalMaterial);
    frontRingMesh.position.z = 1.1;
    lensGroup.add(frontRingMesh);

    // Gold Luxury Accent Ring
    const goldRingGeo = new THREE.TorusGeometry(1.38, 0.03, 16, 48);
    const goldRingMesh = new THREE.Mesh(goldRingGeo, goldAccentMaterial);
    goldRingMesh.position.z = 1.02;
    lensGroup.add(goldRingMesh);

    // Knurled Focus Grip Ridges
    const gripCount = 36;
    const gripGroup = new THREE.Group();
    for (let i = 0; i < gripCount; i++) {
      const angle = (i / gripCount) * Math.PI * 2;
      const gripGeo = new THREE.BoxGeometry(0.04, 0.8, 0.05);
      const gripMesh = new THREE.Mesh(gripGeo, brushedMetalMaterial);
      gripMesh.position.x = Math.cos(angle) * 1.41;
      gripMesh.position.y = Math.sin(angle) * 1.41;
      gripMesh.position.z = 0.1;
      gripMesh.rotation.z = angle;
      gripGroup.add(gripMesh);
    }
    lensGroup.add(gripGroup);

    // Convex Optical Glass Front Lens Element
    const glassGeo = new THREE.SphereGeometry(1.35, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.45);
    const glassMesh = new THREE.Mesh(glassGeo, glassMaterial);
    glassMesh.rotation.x = -Math.PI / 2;
    glassMesh.position.z = 0.85;
    lensGroup.add(glassMesh);

    // Inner Lens Element Core (Secondary Glass Reflection)
    const innerGlassGeo = new THREE.SphereGeometry(1.0, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.35);
    const innerGlassMesh = new THREE.Mesh(innerGlassGeo, glassMaterial);
    innerGlassMesh.rotation.x = -Math.PI / 2;
    innerGlassMesh.position.z = 0.4;
    lensGroup.add(innerGlassMesh);

    // Aperture Blades Assembly (Inside Lens)
    const bladeGroup = new THREE.Group();
    const bladeCount = 8;
    const bladeMat = new THREE.MeshBasicMaterial({ color: 0x08080a });
    for (let i = 0; i < bladeCount; i++) {
      const angle = (i / bladeCount) * Math.PI * 2;
      const bladeGeo = new THREE.PlaneGeometry(0.5, 0.25);
      const blade = new THREE.Mesh(bladeGeo, bladeMat);
      blade.position.x = Math.cos(angle) * 0.5;
      blade.position.y = Math.sin(angle) * 0.5;
      blade.position.z = 0.2;
      blade.rotation.z = angle + 0.5;
      bladeGroup.add(blade);
    }
    lensGroup.add(bladeGroup);

    // Lens Hood (Front Flares)
    const hoodGeo = new THREE.CylinderGeometry(1.65, 1.42, 0.6, 32, 1, true);
    const hoodMesh = new THREE.Mesh(hoodGeo, darkMetalMaterial);
    hoodMesh.rotation.x = Math.PI / 2;
    hoodMesh.position.z = 1.35;
    lensGroup.add(hoodMesh);

    // Red Dot Signature Mount Accent
    const redDotGeo = new THREE.SphereGeometry(0.06, 16, 16);
    const redDotMat = new THREE.MeshBasicMaterial({ color: 0xd93838 });
    const redDotMesh = new THREE.Mesh(redDotGeo, redDotMat);
    redDotMesh.position.set(0, 1.38, -0.7);
    lensGroup.add(redDotMesh);

    // Position initial lens slightly tilted
    lensGroup.rotation.x = 0.35;
    lensGroup.rotation.y = -0.45;
    scene.add(lensGroup);

    // ----------------------------------------------------
    // DUST & BOKEH PARTICLES IN BACKGROUND (VOLUMETRIC & CAMERA REACTIVE)
    // ----------------------------------------------------
    const particleCount = isMobile ? 60 : 200;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const initialPositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount * 3);
    const particlePhase = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      let x = (Math.random() - 0.5) * 16;
      let y = (Math.random() - 0.5) * 12;
      let z = (Math.random() - 0.5) * 10 - 1;

      // Keep clearance zone around central camera lens focal point (r > 1.8)
      const distFromCenter = Math.sqrt(x * x + y * y);
      if (distFromCenter < 1.8) {
        x += x >= 0 ? 1.6 : -1.6;
        y += y >= 0 ? 1.6 : -1.6;
      }

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      initialPositions[i * 3] = x;
      initialPositions[i * 3 + 1] = y;
      initialPositions[i * 3 + 2] = z;

      particleSpeeds[i * 3] = (Math.random() - 0.5) * 0.002;
      particleSpeeds[i * 3 + 1] = Math.random() * 0.0025 + 0.001; // gentle upward float
      particleSpeeds[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
      particlePhase[i] = Math.random() * Math.PI * 2;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Particle texture
    const particleMat = new THREE.PointsMaterial({
      color: 0xd4af37,
      size: 0.12,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });

    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // ----------------------------------------------------
    // MOUSE & PARALLAX TRACKING
    // ----------------------------------------------------
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      targetMouseX = x * 2;
      targetMouseY = y * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // ----------------------------------------------------
    // PERFORMANCE MONITOR & DYNAMIC OPTIMIZATION
    // ----------------------------------------------------
    let frames = 0;
    let prevTime = performance.now();
    let isLowPerformance = false;
    let warmup = true;

    const warmupTimer = setTimeout(() => {
      warmup = false;
      prevTime = performance.now();
      frames = 0;
    }, 1500);

    // ----------------------------------------------------
    // ANIMATION LOOP
    // ----------------------------------------------------
    let clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // FPS Monitoring
      const currentTime = performance.now();
      frames++;

      if (!warmup && !isLowPerformance && currentTime >= prevTime + 1000) {
        const fps = (frames * 1000) / (currentTime - prevTime);
        frames = 0;
        prevTime = currentTime;

        if (fps < 55) {
          isLowPerformance = true;

          // 1. Disable real-time shadow calculations
          renderer.shadowMap.enabled = false;
          keyLight.castShadow = false;
          spotLight.castShadow = false;

          // 2. Dynamically reduce particle count (e.g., down to 30% count)
          const reducedCount = Math.max(15, Math.floor(particleCount * 0.3));
          particleGeo.setDrawRange(0, reducedCount);

          // 3. Lower renderer pixel ratio to cap workload
          renderer.setPixelRatio(1);
        }
      }

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerp
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Lens rotation & floating float wave
      lensGroup.rotation.y = -0.45 + elapsedTime * 0.15 + mouseX * 0.6;
      lensGroup.rotation.x = 0.35 + Math.sin(elapsedTime * 0.8) * 0.08 - mouseY * 0.4;
      lensGroup.position.y = Math.sin(elapsedTime * 1.2) * 0.18;
      lensGroup.position.x = Math.cos(elapsedTime * 0.9) * 0.08 + mouseX * 0.2;

      // Dust particle volumetric drift & camera parallax reaction
      const currentActiveParticles = isLowPerformance
        ? Math.max(20, Math.floor(particleCount * 0.3))
        : particleCount;
      const posAttr = particleGeo.attributes.position as THREE.BufferAttribute;
      const posArray = posAttr.array as Float32Array;

      const camParallaxX = camera.position.x * 0.35;
      const camParallaxY = camera.position.y * 0.35;

      for (let i = 0; i < currentActiveParticles; i++) {
        const i3 = i * 3;

        // Gentle upward drift
        initialPositions[i3 + 1] += particleSpeeds[i3 + 1];
        if (initialPositions[i3 + 1] > 6) {
          initialPositions[i3 + 1] = -6;
        }

        // Horizontal sinusoidal sway
        const sway = Math.sin(elapsedTime * 0.8 + particlePhase[i]) * 0.12;

        // Depth-based camera parallax factor
        const depthFactor = (initialPositions[i3 + 2] + 6) / 10;

        posArray[i3] = initialPositions[i3] + sway - camParallaxX * depthFactor;
        posArray[i3 + 1] = initialPositions[i3 + 1] - camParallaxY * depthFactor;
        posArray[i3 + 2] = initialPositions[i3 + 2];
      }
      posAttr.needsUpdate = true;

      // Gentle overall particle field tilt responding to mouse/camera
      particleSystem.rotation.y = mouseX * 0.05;
      particleSystem.rotation.x = -mouseY * 0.05;

      // Update 3D Spotlight Beam Position following mouse cursor
      const spotX = mouseX * 4.5;
      const spotY = -mouseY * 3.8 + 4.2;
      const spotZ = 5.5;

      spotLight.position.set(spotX, spotY, spotZ);
      spotOrb.position.set(spotX, spotY, spotZ);

      // Target spotlight directly onto center of lens sculpture
      spotLight.target.position.copy(lensGroup.position);
      spotLight.target.updateMatrixWorld();

      // Orient volumetric light beam from spotlight source to lens target
      const beamStart = spotLight.position;
      const beamEnd = lensGroup.position;
      const beamDir = new THREE.Vector3().subVectors(beamEnd, beamStart);
      const beamLength = beamDir.length();
      const beamDirNorm = beamDir.clone().normalize();

      beamMesh.position.copy(beamStart);
      beamMesh.scale.set(1, beamLength / baseBeamLength, 1);
      beamMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), beamDirNorm);

      // Camera parallax shift
      camera.position.x = mouseX * 0.4;
      camera.position.y = -mouseY * 0.4;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // ----------------------------------------------------
    // RESIZE OBSERVER
    // ----------------------------------------------------
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    return () => {
      clearTimeout(warmupTimer);
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      renderer.dispose();
      barrelGeo.dispose();
      glassGeo.dispose();
      particleGeo.dispose();
      beamGeo.dispose();
      beamMat.dispose();
      spotOrbGeo.dispose();
      spotOrbMat.dispose();
    };
  }, [isMobile]);

  if (!webGlSupported) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-[#f4f2ed] via-[#121218] to-[#1a1a24] p-8">
        <div className="relative group max-w-md text-center">
          <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border border-[#c5a880]/30 shadow-2xl relative">
            <img
              src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=800"
              alt="Foto Bee Lens"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#f4f2ed] via-transparent to-transparent opacity-60"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full h-full relative cursor-grab active:cursor-grabbing select-none overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
      
      {/* Floating 3D Badge Indicator */}
      <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 pointer-events-none hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#121216]/80 backdrop-blur-md border border-white/10 text-[11px] uppercase tracking-widest text-[#c5a880]/80">
        <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-ping"></span>
        Interactive 3D Studio Sculpture
      </div>
    </div>
  );
};
