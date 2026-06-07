import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { Scenario } from "../types";

interface ThreeSceneProps {
  scenario: Scenario;
  isPaused: boolean;
  timeSpeed: number;
  showOrbits: boolean;
  selectedBody: string;
  onSelectBody: (name: string) => void;
}

// Procedural texture generator to craft beautiful custom textured celestial bodies at runtime
function createPlanetTexture(type: "sun" | "stripes" | "earth" | "moon" | "mars" | "solid" | "jupiter", baseColor: string, accentColor?: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Solid background
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 512, 256);

  if (type === "sun") {
    // Glowing noise sun surface
    const gradient = ctx.createLinearGradient(0, 0, 512, 0);
    gradient.addColorStop(0, "#ffcf00");
    gradient.addColorStop(0.5, "#ff3b00");
    gradient.addColorStop(1, "#ff9900");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 256);
    
    // Solar flares / granular convection cells
    for (let i = 0; i < 150; i++) {
      ctx.fillStyle = "rgba(255, 230, 0, 0.25)";
      ctx.fillRect(Math.random() * 512, Math.random() * 256, Math.random() * 25 + 5, Math.random() * 15 + 5);
      ctx.fillStyle = "rgba(180, 20, 0, 0.15)";
      ctx.fillRect(Math.random() * 512, Math.random() * 256, Math.random() * 20, Math.random() * 20);
    }
  } else if (type === "earth") {
    // Deep blue oceans
    ctx.fillStyle = "#122a61";
    ctx.fillRect(0, 0, 512, 256);

    // Dynamic lands
    ctx.fillStyle = "#1e5e2f"; // Dark green forests
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * 512,
        Math.random() * 256,
        Math.random() * 60 + 30,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
    // High pasture areas
    ctx.fillStyle = "#8a7d4e"; 
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * 512,
        Math.random() * 256,
        Math.random() * 30 + 10,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
    // White gaseous atmospheric cloud loops
    ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    for (let i = 0; i < 20; i++) {
      ctx.beginPath();
      ctx.ellipse(
        Math.random() * 512,
        Math.random() * 256,
        Math.random() * 50 + 20,
        Math.random() * 15 + 5,
        Math.random() * Math.PI,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  } else if (type === "jupiter" || type === "stripes") {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, 512, 256);

    // Paint bands
    const bands = [
      { y: 20, h: 15, color: "#9c7653" },
      { y: 35, h: 10, color: "#dfc4aa" },
      { y: 45, h: 30, color: "#b07c58" },
      { y: 75, h: 8, color: "#83624c" },
      { y: 83, h: 25, color: "#e1cebe" },
      { y: 108, h: 12, color: "#b87c53" },
      { y: 120, h: 22, color: "#d2bca8" },
      { y: 142, h: 32, color: "#8f5e3e" },
      { y: 174, h: 15, color: "#e8dac9" },
      { y: 189, h: 28, color: "#a57d59" },
    ];

    bands.forEach((b) => {
      ctx.fillStyle = b.color;
      ctx.fillRect(0, (b.y / 200) * 256, 512, (b.h / 200) * 256);
    });

    // Jupiter's Great Red Spot (storm)
    if (baseColor === "#cca47c" || type === "jupiter") {
      ctx.fillStyle = "#bd311a";
      ctx.beginPath();
      // Draw standard ellipsoidal storm
      ctx.ellipse(320, 160, 28, 16, 0.05, 0, Math.PI * 2);
      ctx.fill();
      // Highlight inside Spot
      ctx.fillStyle = "#da5139";
      ctx.beginPath();
      ctx.ellipse(322, 160, 16, 8, 0.05, 0, Math.PI * 2);
      ctx.fill();
    }

    // Add turbulence / marbling noise
    for (let i = 0; i < 80; i++) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
      ctx.fillRect(Math.random() * 512, Math.random() * 256, Math.random() * 40 + 10, Math.random() * 6 + 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
      ctx.fillRect(Math.random() * 512, Math.random() * 256, Math.random() * 30 + 10, Math.random() * 4 + 1);
    }
  } else if (type === "moon") {
    // Cratered body
    ctx.fillStyle = "#aaaaaa";
    ctx.fillRect(0, 0, 512, 256);

    // Craters / Lunar Maria
    ctx.fillStyle = "#7a7a7a"; // dark basaltic plains
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * 512,
        Math.random() * 256,
        Math.random() * 40 + 15,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    // Impact bright ray craters
    for (let i = 0; i < 35; i++) {
      const cx = Math.random() * 512;
      const cy = Math.random() * 256;
      const r = Math.random() * 6 + 2;
      
      // Center highlight
      ctx.fillStyle = "#e0e0e0";
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // Border shadow
      ctx.strokeStyle = "#555555";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  } else if (type === "mars") {
    ctx.fillStyle = "#c25531"; // rusty base
    ctx.fillRect(0, 0, 512, 256);

    // Dark volcanic provinces (Syrtis Major)
    ctx.fillStyle = "#692915";
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * 512, Math.random() * 256, Math.random() * 50 + 20, 0, Math.PI * 2);
      ctx.fill();
    }

    // White ice polar caps (placed at top & bottom boundaries of equirectangular mapping)
    ctx.fillStyle = "#fefefe";
    ctx.fillRect(0, 0, 512, 15);
    ctx.fillRect(0, 241, 512, 15);
  }

  const texture = new THREE.CanvasTexture(canvas);
  // Enhance wrapping to wrap perfectly on spheres
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export const ThreeScene: React.FC<ThreeSceneProps> = ({
  scenario,
  isPaused,
  timeSpeed,
  showOrbits,
  selectedBody,
  onSelectBody,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  
  // Keep live react props in refs to avoid rebuilding WebGL scene on toggles
  const isPausedRef = useRef(isPaused);
  const timeSpeedRef = useRef(timeSpeed);
  const showOrbitsRef = useRef(showOrbits);
  const selectedBodyRef = useRef(selectedBody);
  const scenarioRef = useRef(scenario);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    timeSpeedRef.current = timeSpeed;
  }, [timeSpeed]);

  useEffect(() => {
    showOrbitsRef.current = showOrbits;
  }, [showOrbits]);

  useEffect(() => {
    selectedBodyRef.current = selectedBody;
  }, [selectedBody]);

  // Handle Scenario transition in 3D
  useEffect(() => {
    scenarioRef.current = scenario;
    
    // Create new scene setup
    setupScene();

    return () => {
      cleanupScene();
    };
  }, [scenario]);

  const cleanupScene = () => {
    if (rendererRef.current && mountRef.current) {
      try {
        mountRef.current.removeChild(rendererRef.current.domElement);
      } catch (err) {}
    }
  };

  const setupScene = () => {
    cleanupScene();

    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth || window.innerWidth;
    const height = mountRef.current.clientHeight || window.innerHeight;

    // SCENE
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // CAMERA
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    cameraRef.current = camera;
    
    // Position cameras beautifully depending on chosen scenario
    if (scenario === Scenario.SOLAR_SYSTEM) {
      camera.position.set(0, 45, 60);
    } else if (scenario === Scenario.JUPITER_MOONS) {
      camera.position.set(0, 16, 25);
    } else if (scenario === Scenario.MARS_MOONS) {
      camera.position.set(0, 12, 18);
    } else if (scenario === Scenario.GALAXY_COLLISION) {
      camera.position.set(0, 48, 65);
    } else {
      camera.position.set(0, 10, 18);
    }

    // RENDERER
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // CONTROLS
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxDistance = 250;
    controls.minDistance = 2;
    controlsRef.current = controls;

    // LIGHTS
    const ambientLight = new THREE.AmbientLight(0x555a6d, 2.2);
    scene.add(ambientLight);

    let sunLight: THREE.PointLight | null = null;
    if (scenario === Scenario.SOLAR_SYSTEM) {
      // In solar system, Sun is the point light source!
      sunLight = new THREE.PointLight(0xffffff, 5.0, 300, 0.2);
      sunLight.position.set(0, 0, 0);
      scene.add(sunLight);
    } else if (scenario === Scenario.JUPITER_MOONS) {
      // In Jupiter scene, we can place a high intensity directional/point light to illuminate Jupiter from a nice angle
      const dirLight = new THREE.DirectionalLight(0xfff7e6, 2.8);
      dirLight.position.set(50, 15, 30);
      scene.add(dirLight);
    } else if (scenario === Scenario.MARS_MOONS) {
      // Mars warm dusty light
      const dirLight = new THREE.DirectionalLight(0xfff1e0, 3.2);
      dirLight.position.set(40, 10, 20);
      scene.add(dirLight);
    } else if (scenario === Scenario.GALAXY_COLLISION) {
      // Celestial glow lighting with twin colors
      const dirLight = new THREE.DirectionalLight(0xa5b4fc, 3.8);
      dirLight.position.set(20, 40, 20);
      scene.add(dirLight);
      const blueLight = new THREE.PointLight(0x38bdf8, 4.0, 150);
      blueLight.position.set(-15, 0, 0);
      scene.add(blueLight);
      const violetLight = new THREE.PointLight(0xc084fc, 4.0, 150);
      violetLight.position.set(15, 0, 0);
      scene.add(violetLight);
    } else {
      // Earth-Moon system, add a nice direction light representing Solar rays
      const dirLight = new THREE.DirectionalLight(0xffffff, 3.2);
      dirLight.position.set(40, 10, 20);
      scene.add(dirLight);
    }

    // COSMIC STARS DEPTH FIELD
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 2000;
    const starPositions = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i += 3) {
      // Generate stars uniformly on a sphere shell
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 280 + Math.random() * 150; // far away
      starPositions[i] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i + 2] = r * Math.cos(phi);
    }
    starsGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.9,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.85,
    });
    const starCloud = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starCloud);

    // SYSTEM SETUP DATAS
    interface RenderBody {
      name: string;
      id: string;
      mesh: THREE.Mesh;
      ringMesh?: THREE.Mesh;
      semiMajorAxis: number;
      eccentricity: number;
      inclination: number;
      orbitalPeriod: number;
      startAngle: number;
      type: "star" | "planet" | "moon" | "barycenter" | "point";
      orbitLine?: THREE.Line;
      orbitPointsCount: number;
    }

    let mwPoints: THREE.Points | null = null;
    let andPoints: THREE.Points | null = null;
    const mwStarsCount = 750;
    const andStarsCount = 850;
    const mwStarsMeta: { radius: number; angle: number; speed: number; yOffset: number }[] = [];
    const andStarsMeta: { radius: number; angle: number; speed: number; yOffset: number }[] = [];

    const renderBodies: RenderBody[] = [];

    // Helper to generate orbit ellipse visual lines dynamically
    const drawOrbitLine = (a: number, e: number, inc: number, colorHex: string): THREE.Line => {
      const points: THREE.Vector3[] = [];
      const numSegments = 128;
      
      // Compute points using analytical Kepler polar equation: r = a*(1-e^2)/(1 + e*cos(theta))
      for (let k = 0; k <= numSegments; k++) {
        const theta = (k / numSegments) * Math.PI * 2;
        const r = (a * (1 - e * e)) / (1 + e * Math.cos(theta));
        
        // Orbital coordinate uninclined
        const xp = r * Math.cos(theta);
        const zp = r * Math.sin(theta);
        
        // Tilt along inclination angle inc around x axis
        const x = xp;
        const y = zp * Math.sin(inc);
        const z = zp * Math.cos(inc);

        points.push(new THREE.Vector3(x, y, z));
      }

      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({
        color: new THREE.Color(colorHex),
        transparent: true,
        opacity: 0.35,
        linewidth: 1,
      });

      const line = new THREE.Line(geometry, material);
      scene.add(line);
      return line;
    };

    if (scenario === Scenario.SOLAR_SYSTEM) {
      // SUN
      const sunGeo = new THREE.SphereGeometry(3.5, 32, 32);
      const sunTex = createPlanetTexture("sun", "#ffb400");
      const sunMat = new THREE.MeshBasicMaterial({
        map: sunTex || undefined,
        color: 0xffe600,
      });
      const sunMesh = new THREE.Mesh(sunGeo, sunMat);
      scene.add(sunMesh);
      renderBodies.push({
        name: "Sun",
        id: "sun",
        mesh: sunMesh,
        semiMajorAxis: 0,
        eccentricity: 0,
        inclination: 0,
        orbitalPeriod: 1,
        startAngle: 0,
        type: "star",
        orbitPointsCount: 128,
      });

      // 8 PLANETS DATAS
      const planetsData = [
        { name: "Mercury", id: "mercury", radius: 0.45, sma: 6.5, ecc: 0.206, inc: 0.12, period: 0.24, color: "#9e9e9e", textureType: "moon" as const },
        { name: "Venus", id: "venus", radius: 0.82, sma: 9.8, ecc: 0.007, inc: 0.06, period: 0.62, color: "#e8c9a3", textureType: "solid" as const },
        { name: "Earth", id: "earth", radius: 0.90, sma: 14.5, ecc: 0.017, inc: 0.00, period: 1.00, color: "#2d7f8a", textureType: "earth" as const },
        { name: "Mars", id: "mars", radius: 0.52, sma: 19.5, ecc: 0.093, inc: 0.03, period: 1.88, color: "#cf6748", textureType: "mars" as const },
        { name: "Jupiter", id: "jupiter", radius: 2.10, sma: 28.0, ecc: 0.048, inc: 0.02, period: 11.86, color: "#dfc6ab", textureType: "jupiter" as const },
        { name: "Saturn", id: "saturn", radius: 1.70, sma: 39.0, ecc: 0.054, inc: 0.04, period: 29.46, color: "#ebdcb4", textureType: "stripes" as const },
        { name: "Uranus", id: "uranus", radius: 1.25, sma: 50.0, ecc: 0.047, inc: 0.01, period: 84.01, color: "#baffe8", textureType: "stripes" as const },
        { name: "Neptune", id: "neptune", radius: 1.20, sma: 60.0, ecc: 0.009, inc: 0.03, period: 164.79, color: "#427ae2", textureType: "solid" as const },
      ];

      planetsData.forEach((p) => {
        const geo = new THREE.SphereGeometry(p.radius, 32, 32);
        const tex = createPlanetTexture(p.textureType, p.color, "#5a3a1f");
        const mat = new THREE.MeshStandardMaterial({
          map: tex || undefined,
          roughness: 0.8,
          metalness: 0.1,
        });
        const mesh = new THREE.Mesh(geo, mat);
        scene.add(mesh);

        let ringMesh: THREE.Mesh | undefined;
        // Saturn Rings (THREE.RingGeometry)
        if (p.id === "saturn") {
          // Flatten Ring Geometry representing Saturn signature
          const ringGeo = new THREE.RingGeometry(2.4, 4.6, 64);
          
          // Rotate ring to lie in XZ plane
          ringGeo.rotateX(Math.PI / 2);
          
          const ringMat = new THREE.MeshStandardMaterial({
            color: 0xdcb88a,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.75,
            roughness: 0.9,
          });
          ringMesh = new THREE.Mesh(ringGeo, ringMat);
          // tilt ring slightly independently
          ringMesh.rotation.x = 0.25;
          ringMesh.rotation.z = 0.1;
          scene.add(ringMesh);
        }

        // Draw orbital path
        const orbitLine = drawOrbitLine(p.sma, p.ecc, p.inc, p.color);

        renderBodies.push({
          name: p.name,
          id: p.id,
          mesh: mesh,
          ringMesh: ringMesh,
          semiMajorAxis: p.sma,
          eccentricity: p.ecc,
          inclination: p.inc,
          orbitalPeriod: p.period,
          startAngle: Math.random() * Math.PI * 2, // randomized dynamic starts
          type: "planet",
          orbitLine: orbitLine,
          orbitPointsCount: 128,
        });
      });

    } else if (scenario === Scenario.JUPITER_MOONS) {
      // JUPITER - striping textures
      const jupGeo = new THREE.SphereGeometry(3.6, 32, 32);
      const jupTex = createPlanetTexture("jupiter", "#cca47c");
      const jupMat = new THREE.MeshStandardMaterial({
        map: jupTex || undefined,
        roughness: 0.7,
        metalness: 0.05,
      });
      const jupMesh = new THREE.Mesh(jupGeo, jupMat);
      scene.add(jupMesh);
      renderBodies.push({
        name: "Jupiter",
        id: "jupiter",
        mesh: jupMesh,
        semiMajorAxis: 0,
        eccentricity: 0,
        inclination: 0,
        orbitalPeriod: 1,
        startAngle: 0,
        type: "planet",
        orbitPointsCount: 128,
      });

      // LAPLACE RESONANT GALILEAN MOONS: Io (4:1 relative freq), Europa (2:1 relative freq), Ganymede (1:1 relative freq)
      // Callisto listed for completeness. We program periods to accurately showcase the 1:2:4 resonance mechanism!
      const moonsData = [
        { name: "Io", id: "io", radius: 0.42, sma: 5.6, ecc: 0.043, inc: 0.01, period: 1.0, color: "#e3cc24", textureType: "solid" as const }, // relative period 1.0 -> Io completes 4 orbits as Ganymede completes 1
        { name: "Europa", id: "europa", radius: 0.36, sma: 8.8, ecc: 0.038, inc: 0.05, period: 2.0, color: "#a9b9bd", textureType: "moon" as const }, // relative period 2.0 -> Europa completes 2 orbits
        { name: "Ganymede", id: "ganymede", radius: 0.58, sma: 14.0, ecc: 0.025, inc: 0.02, period: 4.0, color: "#bfa07e", textureType: "stripes" as const }, // relative period 4.0 -> Ganymede completes 1 orbit
        { name: "Callisto", id: "callisto", radius: 0.54, sma: 22.0, ecc: 0.057, inc: 0.03, period: 9.43, color: "#54463d", textureType: "moon" as const }, // non-resonant Galilean baseline
      ];

      moonsData.forEach((m) => {
        const geo = new THREE.SphereGeometry(m.radius, 16, 16);
        const tex = createPlanetTexture(m.textureType, m.color, "#333");
        const mat = new THREE.MeshStandardMaterial({
          map: tex || undefined,
          roughness: 0.9,
          metalness: 0.1,
        });
        const mesh = new THREE.Mesh(geo, mat);
        scene.add(mesh);

        const orbitLine = drawOrbitLine(m.sma, m.ecc, m.inc, m.color);

        renderBodies.push({
          name: m.name,
          id: m.id,
          mesh: mesh,
          semiMajorAxis: m.sma,
          eccentricity: m.ecc,
          inclination: m.inc,
          orbitalPeriod: m.period,
          startAngle: 0, // aligning start angles makes the resonance visualization perfectly obvious!
          type: "moon",
          orbitLine: orbitLine,
          orbitPointsCount: 128,
        });
      });

    } else if (scenario === Scenario.EARTH_MOON) {
      // 3. EARTH-MOON SYSTEM DUAL BARYCENTRIC ORBITS
      // Common Barycenter sit fixed at (0, 0, 0)
      const baryGeo = new THREE.SphereGeometry(0.12, 16, 16);
      const baryMat = new THREE.MeshBasicMaterial({
        color: 0xef4444, // Glowing active physical Barycenter point
        toneMapped: false,
      });
      const baryMesh = new THREE.Mesh(baryGeo, baryMat);
      scene.add(baryMesh);

      // Labeling support on barycenter can be simulated or visualized
      renderBodies.push({
        name: "Earth-Moon Barycenter",
        id: "barycenter",
        mesh: baryMesh,
        semiMajorAxis: 0,
        eccentricity: 0,
        inclination: 0,
        orbitalPeriod: 1,
        startAngle: 0,
        type: "barycenter",
        orbitPointsCount: 128,
      });

      // Earth mass = 81 units, Moon mass = 1 unit.
      // Total orbital separation d = 11.5 units.
      // Earth dist from Barycenter = 11.5 * 1 / (81 + 1) = 0.14 units.
      // Moon dist from Barycenter = 11.5 * 81 / (81 + 1) = 11.36 units.
      // Because Earth radius is large (1.5 units) and its Barycenter distance is tiny (0.14),
      // the Barycenter sits inside Earth's crust (just below Earth's surface!) showing physical fidelity.
      const d = 11.5;
      const emRatio = 1 / 82; // Moon mass / Total mass
      const earthDist = d * emRatio; // 0.14
      const moonDist = d * (1 - emRatio); // 11.36

      // EARTH
      const eGeo = new THREE.SphereGeometry(1.4, 32, 32);
      const eTex = createPlanetTexture("earth", "#1c60ea");
      const eMat = new THREE.MeshStandardMaterial({
        map: eTex || undefined,
        roughness: 0.6,
        metalness: 0.1,
      });
      const eMesh = new THREE.Mesh(eGeo, eMat);
      scene.add(eMesh);

      // Draw Earth small orbit around the shared Barycenter!
      const eOrbitLine = drawOrbitLine(earthDist, 0, 0.09, "#0ea5e9");

      renderBodies.push({
        name: "Earth",
        id: "earth",
        mesh: eMesh,
        semiMajorAxis: earthDist,
        eccentricity: 0, // Circular Barycentric component
        inclination: 0.09, // Earth-Moon orbital plane is inclined by 5.1 degrees (0.09 rad)
        orbitalPeriod: 2.73, // Scale orbital period representing Lunar month unit
        startAngle: Math.PI, // Opposite sides! Earth and Moon are separated 180 deg
        type: "planet",
        orbitLine: eOrbitLine,
        orbitPointsCount: 128,
      });

      // MOON
      const mGeo = new THREE.SphereGeometry(0.38, 32, 32);
      const mTex = createPlanetTexture("moon", "#ababab");
      const mMat = new THREE.MeshStandardMaterial({
        map: mTex || undefined,
        roughness: 0.85,
        metalness: 0.15,
      });
      const mMesh = new THREE.Mesh(mGeo, mMat);
      scene.add(mMesh);

      // Draw Moon circular orbit around the Barycenter!
      const mOrbitLine = drawOrbitLine(moonDist, 0, 0.09, "#9ca3af");

      renderBodies.push({
        name: "Moon",
        id: "moon",
        mesh: mMesh,
        semiMajorAxis: moonDist,
        eccentricity: 0,
        inclination: 0.09, // Moon's 5.1 degree inclined orbital plane relative to the ecliptic plane!
        orbitalPeriod: 2.73, // Locked orbital period
        startAngle: 0.0, // Opposite side of Earth
        type: "moon",
        orbitLine: mOrbitLine,
        orbitPointsCount: 128,
      });
    } else if (scenario === Scenario.MARS_MOONS) {
      // 4. MARS AND ITS PORTABLE POTATO MOONS: PHOBOS & DEIMOS
      // MARS
      const marsGeo = new THREE.SphereGeometry(1.5, 32, 32);
      const marsTex = createPlanetTexture("mars", "#c25531");
      const marsMat = new THREE.MeshStandardMaterial({
        map: marsTex || undefined,
        roughness: 0.75,
        metalness: 0.05,
      });
      const marsMesh = new THREE.Mesh(marsGeo, marsMat);
      scene.add(marsMesh);

      renderBodies.push({
        name: "Mars",
        id: "mars",
        mesh: marsMesh,
        semiMajorAxis: 0,
        eccentricity: 0,
        inclination: 0,
        orbitalPeriod: 1,
        startAngle: 0,
        type: "planet",
        orbitPointsCount: 128,
      });

      // Moons: Phobos & Deimos
      const marsMoonsData = [
        { name: "Phobos", id: "phobos", radius: 0.18, sma: 3.1, ecc: 0.015, inc: 0.018, period: 0.32, color: "#9c8e82" },
        { name: "Deimos", id: "deimos", radius: 0.12, sma: 7.6, ecc: 0.005, inc: 0.031, period: 1.26, color: "#bfae9e" },
      ];

      marsMoonsData.forEach((m) => {
        const geo = new THREE.SphereGeometry(m.radius, 16, 16);
        const tex = createPlanetTexture("moon", m.color, "#3a2e26");
        const mat = new THREE.MeshStandardMaterial({
          map: tex || undefined,
          roughness: 0.95,
          metalness: 0.05,
        });
        const mesh = new THREE.Mesh(geo, mat);

        // Apply custom scale for potato shapes
        if (m.name === "Phobos") {
          mesh.scale.set(1.4, 0.9, 0.82); // Phobos is heavily elongated
        } else {
          mesh.scale.set(1.2, 1.0, 0.88); // Deimos is slightly lumpy
        }

        scene.add(mesh);

        const orbitLine = drawOrbitLine(m.sma, m.ecc, m.inc, m.color);

        renderBodies.push({
          name: m.name,
          id: m.id,
          mesh: mesh,
          semiMajorAxis: m.sma,
          eccentricity: m.ecc,
          inclination: m.inc,
          orbitalPeriod: m.period,
          startAngle: Math.random() * Math.PI * 2,
          type: "moon",
          orbitLine: orbitLine,
          orbitPointsCount: 128,
        });
      });
    } else if (scenario === Scenario.GALAXY_COLLISION) {
      // 5. MILKY WAY & ANDROMEDA GALACTIC COLLISION
      // Milky Way Core (Sagittarius A*)
      const mwCoreGeo = new THREE.SphereGeometry(1.6, 32, 32);
      const mwCoreTex = createPlanetTexture("sun", "#0ea5e9");
      const mwCoreMat = new THREE.MeshBasicMaterial({
        map: mwCoreTex || undefined,
        color: 0x38bdf8,
      });
      const mwCoreMesh = new THREE.Mesh(mwCoreGeo, mwCoreMat);
      scene.add(mwCoreMesh);

      renderBodies.push({
        name: "Milky Way Core (Sagittarius A*)",
        id: "milkyway_core",
        mesh: mwCoreMesh,
        semiMajorAxis: 0.1, // small off-center helper
        eccentricity: 0,
        inclination: 0,
        orbitalPeriod: 1,
        startAngle: 0,
        type: "star",
        orbitPointsCount: 128,
      });

      // Andromeda Core (M31*)
      const andCoreGeo = new THREE.SphereGeometry(1.6, 32, 32);
      const andCoreTex = createPlanetTexture("sun", "#a855f7");
      const andCoreMat = new THREE.MeshBasicMaterial({
        map: andCoreTex || undefined,
        color: 0xc084fc,
      });
      const andCoreMesh = new THREE.Mesh(andCoreGeo, andCoreMat);
      scene.add(andCoreMesh);

      renderBodies.push({
        name: "Andromeda Core (M31*)",
        id: "andromeda_core",
        mesh: andCoreMesh,
        semiMajorAxis: 0.1,
        eccentricity: 0,
        inclination: 0,
        orbitalPeriod: 1,
        startAngle: 0,
        type: "star",
        orbitPointsCount: 128,
      });

      // Initialize Points geometries
      const mwGeo = new THREE.BufferGeometry();
      const andGeo = new THREE.BufferGeometry();

      const mwPositions = new Float32Array(mwStarsCount * 3);
      const mwColors = new Float32Array(mwStarsCount * 3);

      const andPositions = new Float32Array(andStarsCount * 3);
      const andColors = new Float32Array(andStarsCount * 3);

      // Generate Milky Way Stars
      for (let i = 0; i < mwStarsCount; i++) {
        const arm = i % 2;
        const radius = 1.8 + Math.random() * 11.5;
        const angle = arm * Math.PI + radius * 0.42 + (Math.random() - 0.5) * 0.45;
        const speed = 1.5 / (radius + 2.0);
        const yOffset = (Math.random() - 0.5) * (1.1 / (radius + 1.0));

        mwStarsMeta.push({ radius, angle, speed, yOffset });

        // Colors: blazing cyan-blue to light cyan
        const r = 0.2 + 0.4 * (1 - radius / 13.3);
        const g = 0.5 + 0.4 * (radius / 13.3);
        const b = 0.95;

        mwColors[i * 3] = r;
        mwColors[i * 3 + 1] = g;
        mwColors[i * 3 + 2] = b;
      }

      // Generate Andromeda Stars
      for (let i = 0; i < andStarsCount; i++) {
        const arm = i % 3;
        const radius = 1.5 + Math.random() * 13.0;
        const angle = arm * (Math.PI * 2 / 3) + radius * 0.38 + (Math.random() - 0.5) * 0.45;
        const speed = -1.3 / (radius + 2.0); // opposite swirl
        const yOffset = (Math.random() - 0.5) * (1.3 / (radius + 1.0));

        andStarsMeta.push({ radius, angle, speed, yOffset });

        // Colors: shocking violet and deep rose
        const r = 0.85;
        const g = 0.2 + 0.5 * (1 - radius / 14.5);
        const b = 0.8 + 0.2 * (radius / 14.5);

        andColors[i * 3] = r;
        andColors[i * 3 + 1] = g;
        andColors[i * 3 + 2] = b;
      }

      mwGeo.setAttribute("position", new THREE.BufferAttribute(mwPositions, 3));
      mwGeo.setAttribute("color", new THREE.BufferAttribute(mwColors, 3));

      andGeo.setAttribute("position", new THREE.BufferAttribute(andPositions, 3));
      andGeo.setAttribute("color", new THREE.BufferAttribute(andColors, 3));

      const mwMat = new THREE.PointsMaterial({
        size: 0.28,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
      });

      const andMat = new THREE.PointsMaterial({
        size: 0.26,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
      });

      mwPoints = new THREE.Points(mwGeo, mwMat);
      andPoints = new THREE.Points(andGeo, andMat);

      scene.add(mwPoints);
      scene.add(andPoints);
    }

    // ANIMATION VARIABLE
    let simTime = 0;
    let lastClockTime = performance.now();

    // CLICK EVENT TARGET SELECTOR
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onCanvasClick = (event: MouseEvent) => {
      // Find canvas bounds relative to container
      if (!rendererRef.current) return;
      const rect = rendererRef.current.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      
      const targetMeshes = renderBodies.map(rb => rb.mesh);
      const intersects = raycaster.intersectObjects(targetMeshes);

      if (intersects.length > 0) {
        const foundMesh = intersects[0].object;
        const bodyClicked = renderBodies.find(rb => rb.mesh === foundMesh);
        if (bodyClicked) {
          onSelectBody(bodyClicked.id);
        }
      }
    };

    renderer.domElement.addEventListener("click", onCanvasClick);

    // LOOP
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const now = performance.now();
      const deltaTime = (now - lastClockTime) / 1000.0; // seconds
      lastClockTime = now;

      // Update Keplerian Position
      if (!isPausedRef.current) {
        simTime += deltaTime * timeSpeedRef.current;
      }

      // Compute moving galaxy coordinates
      const coordMW = { x: 0, y: 0, z: 0 };
      const coordAnd = { x: 0, y: 0, z: 0 };

      if (scenario === Scenario.GALAXY_COLLISION) {
        // Slow down simulation rate specifically for galaxies to look majestic
        const gTime = simTime * 0.28; 
        const cycleTime = gTime % 50;
        
        if (cycleTime < 18) {
          // First approach: t = 0 to 18
          const frac = cycleTime / 18;
          const tCoord = frac;
          // Milky Way approach
          coordMW.x = -24 * (1 - tCoord) + 1.2 * tCoord;
          coordMW.y = -2 * tCoord * (1 - tCoord);
          coordMW.z = 4 * tCoord * (1 - tCoord);

          // Andromeda approach
          coordAnd.x = 24 * (1 - tCoord) - 1.2 * tCoord;
          coordAnd.y = 2 * tCoord * (1 - tCoord);
          coordAnd.z = -4 * tCoord * (1 - tCoord);
        } else if (cycleTime < 34) {
          // Swing back and orbit: t = 18 to 34
          const frac = (cycleTime - 18) / 16;
          const angle = frac * Math.PI * 1.4;
          const radius = 10 * (1 - frac) + 1.5; 
          
          coordMW.x = radius * Math.cos(angle + Math.PI);
          coordMW.y = 1.0 * Math.sin(angle * 2) * (1 - frac);
          coordMW.z = radius * Math.sin(angle + Math.PI);

          coordAnd.x = radius * Math.cos(angle);
          coordAnd.y = -1.0 * Math.sin(angle * 2) * (1 - frac);
          coordAnd.z = radius * Math.sin(angle);
        } else {
          // Tight spiraling merger into a single cloud core: t = 34 to 50
          const frac = (cycleTime - 34) / 16;
          const angle = frac * Math.PI * 6.0; // intense spin
          const radius = 1.5 * Math.max(0, 1 - frac);

          coordMW.x = radius * Math.cos(angle + Math.PI);
          coordMW.y = 0;
          coordMW.z = radius * Math.sin(angle + Math.PI);

          coordAnd.x = radius * Math.cos(angle);
          coordAnd.y = 0;
          coordAnd.z = radius * Math.sin(angle);
        }
      }

      // Update coordinates
      renderBodies.forEach((body) => {
        // Toggle orbital tracks dynamically
        if (body.orbitLine) {
          body.orbitLine.visible = showOrbitsRef.current;
        }

        // Self-spin of planets
        if (body.type !== "barycenter") {
          body.mesh.rotation.y += 0.008;
        }

        // Custom positioning for Galaxy cores!
        if (body.id === "milkyway_core") {
          body.mesh.position.set(coordMW.x, coordMW.y, coordMW.z);
          return;
        }
        if (body.id === "andromeda_core") {
          body.mesh.position.set(coordAnd.x, coordAnd.y, coordAnd.z);
          return;
        }

        if (body.semiMajorAxis === 0) {
          // Stationary at origin focus
          body.mesh.position.set(0, 0, 0);
          return;
        }

        // KEPLERIAN MATH: Position along elliptical orbit focus
        // Angle corresponding to mean anomaly
        const M = body.startAngle + (Math.PI * 2 * simTime) / body.orbitalPeriod;
        
        // Keplerian approximation of True Anomaly θ ≈ M + 2e sin(M) for low eccentricity
        const eccentricity = body.eccentricity;
        const theta = M + 2 * eccentricity * Math.sin(M);

        // Distance r along ellipse
        const r = (body.semiMajorAxis * (1 - eccentricity * eccentricity)) / (1 + eccentricity * Math.cos(theta));

        // 3D elliptical coordinates accounting for inclinations
        const x_uninclined = r * Math.cos(theta);
        const z_uninclined = r * Math.sin(theta);

        const x = x_uninclined;
        const y = z_uninclined * Math.sin(body.inclination);
        const z = z_uninclined * Math.cos(body.inclination);

        body.mesh.position.set(x, y, z);

        // Position rings attached to planets (i.e. Saturn ring follows Saturn)
        if (body.ringMesh) {
          body.ringMesh.position.set(x, y, z);
        }
      });

      // Update positions of Milky Way and Andromeda stars
      if (scenario === Scenario.GALAXY_COLLISION && mwPoints && andPoints) {
        const mwPositionsAttr = mwPoints.geometry.getAttribute("position") as THREE.BufferAttribute;
        const andPositionsAttr = andPoints.geometry.getAttribute("position") as THREE.BufferAttribute;

        const gTime = simTime * 0.28;
        const cycleTime = gTime % 50;

        const dx = coordAnd.x - coordMW.x;
        const dy = coordAnd.y - coordMW.y;
        const dz = coordAnd.z - coordMW.z;
        const distCores = Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.1;
        const pullStrength = Math.min(2.5, 32.0 / (distCores * distCores));

        // Update Milky Way star positions
        for (let i = 0; i < mwStarsCount; i++) {
          const m = mwStarsMeta[i];
          const currentAngle = m.angle + m.speed * gTime * 5.5;
          
          let lx = m.radius * Math.cos(currentAngle);
          let ly = m.yOffset;
          let lz = m.radius * Math.sin(currentAngle);

          if (cycleTime > 12) {
            const pullFactor = Math.min(1.0, (cycleTime - 12) / 38);
            const relativePullDirectionX = dx / distCores;
            const relativePullDirectionZ = dz / distCores;

            const alignment = (lx * relativePullDirectionX + lz * relativePullDirectionZ) / m.radius;
            const outerFactor = (m.radius / 11.5) * pullStrength * pullFactor;
            
            lx += relativePullDirectionX * outerFactor * 2.8 * (1.2 + alignment);
            ly += (Math.random() - 0.5) * outerFactor * 0.4;
            lz += relativePullDirectionZ * outerFactor * 2.8 * (1.2 + alignment);
          }

          mwPositionsAttr.setXYZ(i, coordMW.x + lx, coordMW.y + ly, coordMW.z + lz);
        }

        // Update Andromeda star positions
        for (let i = 0; i < andStarsCount; i++) {
          const m = andStarsMeta[i];
          const currentAngle = m.angle + m.speed * gTime * 5.5;
          
          let lx = m.radius * Math.cos(currentAngle);
          let ly = m.yOffset;
          let lz = m.radius * Math.sin(currentAngle);

          if (cycleTime > 12) {
            const pullFactor = Math.min(1.0, (cycleTime - 12) / 38);
            const relativePullDirectionX = -dx / distCores;
            const relativePullDirectionZ = -dz / distCores;
            
            const alignment = (lx * relativePullDirectionX + lz * relativePullDirectionZ) / m.radius;
            const outerFactor = (m.radius / 12.5) * pullStrength * pullFactor;

            lx += relativePullDirectionX * outerFactor * 2.8 * (1.2 + alignment);
            ly += (Math.random() - 0.5) * outerFactor * 0.4;
            lz += relativePullDirectionZ * outerFactor * 2.8 * (1.2 + alignment);
          }

          andPositionsAttr.setXYZ(i, coordAnd.x + lx, coordAnd.y + ly, coordAnd.z + lz);
        }

        mwPositionsAttr.needsUpdate = true;
        andPositionsAttr.needsUpdate = true;
      }

      // CAMERA TRACKING MECHANISM (follows active selected body)
      const activeId = selectedBodyRef.current;
      const targetBody = renderBodies.find((b) => b.id === activeId);

      if (targetBody && activeId !== "none" && activeId !== "sun" && activeId !== "barycenter") {
        const bodyPos = targetBody.mesh.position;
        // Shift camera/controls focus instantly to position
        controls.target.copy(bodyPos);
      } else {
        controls.target.set(0, 0, 0); // focus origin (Sun/Jupiter/Barycenter)
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // WINDOW RESIZE OBSERVER
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (rendererRef.current && cameraRef.current) {
          cameraRef.current.aspect = width / height;
          cameraRef.current.updateProjectionMatrix();
          rendererRef.current.setSize(width, height);
        }
      }
    });

    resizeObserver.observe(mountRef.current);

    // CLEANUP POINTER
    return () => {
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement) {
        renderer.domElement.removeEventListener("click", onCanvasClick);
      }
      resizeObserver.disconnect();
      cleanupScene();
    };
  };

  return (
    <div
      ref={mountRef}
      id="space-simulator-viewport"
      className="w-full h-full relative cursor-grab active:cursor-grabbing bg-[#010103] overflow-hidden"
    />
  );
};
