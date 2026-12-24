import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/* Public types                                                        */
/* ------------------------------------------------------------------ */

export type GlobeTheme = 'light' | 'dark';

/** A class string, or one string per theme (swapped when the theme changes). */
export type ThemeClass = string | Record<GlobeTheme, string>;

export type CreateGlobeOptions = {
  mount: HTMLElement;
  labelsEl: HTMLElement | null;
  theme?: GlobeTheme;
  /** classes for country-name labels */
  portClass: ThemeClass;
  /** classes for the VIETNAM label */
  vietnamLabelClass: ThemeClass;
};

export type GlobeHandle = {
  /** Stop animating and free every GPU resource. */
  dispose: () => void;
  /** Recolour the existing globe in place (no restart, planes keep flying). */
  setTheme: (theme: GlobeTheme) => void;
};

/* ------------------------------------------------------------------ */
/* Palettes: every colour that changes between light and dark          */
/* ------------------------------------------------------------------ */

const PALETTES = {
  light: {
    ocean: 0xdce8ed,
    oceanOpacity: 0.24,
    boundary: 0x8faab8,
    boundaryOpacity: 0.22,
    landNear: 0xd94f55, // Vietnam
    landMid: 0x399eaf, // neighbours
    landFar: 0x638596, // rest of the world
    landOpacity: 0.92,
    planeBody: 0x2b5670,
    planeWing: 0x1f4560,
    ambient: 1.8,
    sun: 1.4,
    fill: 0.45,
    exposure: 1.05,
  },
  dark: {
    ocean: 0x16384f,
    oceanOpacity: 0.5,
    boundary: 0x5ba8c6,
    boundaryOpacity: 0.32,
    landNear: 0xff6a70,
    landMid: 0x4cc2d8,
    landFar: 0x6f93a8,
    landOpacity: 0.95,
    planeBody: 0xe6eef1,
    planeWing: 0xc3d0d7,
    ambient: 1.25,
    sun: 1.1,
    fill: 0.5,
    exposure: 1.0,
  },
} as const;

type Polygon = [number, number][];
type Route = { name: string; lat: number; lon: number; type: 'export' | 'import' };
type Country = {
  name: string;
  lat: number;
  lon: number;
  el?: HTMLSpanElement;
  pos?: THREE.Vector3;
};
type Lane = {
  curve: THREE.CatmullRomCurve3;
  vehicle: THREE.Group;
  duration: number;
  startAt: number;
  phase: number;
};

/**
 * Builds the globe inside `mount`.
 * Returns a handle ({ dispose, setTheme }), or `null` when WebGL is unavailable.
 */
export function createGlobe({
  mount,
  labelsEl,
  theme: initialTheme = 'light',
  portClass,
  vietnamLabelClass,
}: CreateGlobeOptions): GlobeHandle | null {
  if (!('WebGLRenderingContext' in window)) return null;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = 1;

  let theme: GlobeTheme = initialTheme;
  let palette: (typeof PALETTES)[GlobeTheme] = PALETTES[theme];

  const pick = (value: ThemeClass) => (typeof value === 'string' ? value : value[theme]);

  // --------------------------------------------------
  // EASY SETTINGS
  // --------------------------------------------------

  const EXPORT_COLOR = 0x159eb5; // Vietnam -> world (teal)
  const IMPORT_COLOR = 0xd58b2d; // world -> Vietnam (amber)
  const PLANE_SCALE = 0.9; // bigger number = bigger planes
  const FLIGHT_BASE_TIME = 8; // seconds for a short flight
  const FLIGHT_GAP = 3; // seconds between take-offs (bigger = fewer planes in the air)

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(56, 1, 0.1, 40); // wider view so the globe and arcs are not cut
  camera.position.set(0, 0, 3.05);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = palette.exposure;

  mount.appendChild(renderer.domElement);

  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';

  const globe = new THREE.Group();
  scene.add(globe);

  const vietnam = { lat: 16, lon: 107.8 };

  let disposed = false;

  // --------------------------------------------------
  // HELPERS
  // --------------------------------------------------

  const toVec = (lat: number, lon: number, radius = R) => {
    const phi = THREE.MathUtils.degToRad(90 - lat);
    const theta = THREE.MathUtils.degToRad(lon + 180);

    return new THREE.Vector3(
      -radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta),
    );
  };

  const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

  const easeInOutSine = (u: number) => -(Math.cos(Math.PI * u) - 1) / 2;

  const smoothstep = (t: number) => t * t * (3 - 2 * t);

  // --------------------------------------------------
  // LIGHTING
  // --------------------------------------------------

  const ambientLight = new THREE.AmbientLight(0xffffff, palette.ambient);
  scene.add(ambientLight);

  const sun = new THREE.DirectionalLight(0xffffff, palette.sun);
  sun.position.set(-3, 4, 5);
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0xb8d7e2, palette.fill);
  fill.position.set(3, -2, -4);
  scene.add(fill);

  // --------------------------------------------------
  // SUBTLE GLOBE BACKGROUND
  // --------------------------------------------------

  // Soft tinted ocean surface.
  const oceanMaterial = new THREE.MeshBasicMaterial({
    color: palette.ocean,
    transparent: true,
    opacity: palette.oceanOpacity,
    depthWrite: true,
  });

  const ocean = new THREE.Mesh(new THREE.SphereGeometry(R, 96, 96), oceanMaterial);

  ocean.renderOrder = 0;
  globe.add(ocean);

  // A very fine outer boundary gives the globe a
  // separate 3D silhouette without an atmospheric glow.
  const boundaryMaterial = new THREE.MeshBasicMaterial({
    color: palette.boundary,
    transparent: true,
    opacity: palette.boundaryOpacity,
    side: THREE.BackSide,
    depthWrite: false,
  });

  const boundary = new THREE.Mesh(new THREE.SphereGeometry(1.012, 96, 96), boundaryMaterial);

  boundary.renderOrder = 3;
  globe.add(boundary);

  // --------------------------------------------------
  // DOTTED CONTINENTS
  // --------------------------------------------------

  const landPolygons: Polygon[] = [
    [
      [-168, 65],
      [-145, 72],
      [-125, 70],
      [-110, 75],
      [-90, 70],
      [-60, 50],
      [-80, 8],
      [-100, 15],
      [-118, 30],
      [-130, 48],
      [-168, 65],
    ],
    [
      [-82, 12],
      [-65, 10],
      [-48, -5],
      [-35, -10],
      [-50, -35],
      [-70, -55],
      [-78, -30],
      [-82, 12],
    ],
    [
      [-10, 36],
      [5, 55],
      [30, 70],
      [60, 75],
      [100, 72],
      [140, 60],
      [165, 50],
      [145, 35],
      [125, 20],
      [110, 5],
      [95, 5],
      [80, 20],
      [65, 25],
      [50, 35],
      [35, 30],
      [20, 40],
      [-10, 36],
    ],
    [
      [-17, 35],
      [10, 37],
      [35, 30],
      [50, 10],
      [40, -15],
      [25, -35],
      [12, -34],
      [-5, -5],
      [-17, 35],
    ],
    [
      [65, 25],
      [80, 30],
      [95, 22],
      [110, 20],
      [120, 5],
      [110, -10],
      [95, -5],
      [80, 8],
      [65, 25],
    ],
    [
      [112, -11],
      [130, -10],
      [150, -15],
      [154, -28],
      [140, -39],
      [115, -34],
      [112, -11],
    ],
    [
      [-55, 82],
      [-25, 80],
      [-20, 65],
      [-45, 58],
      [-60, 70],
      [-55, 82],
    ],
  ];

  function pointInPolygon(lon: number, lat: number, polygon: Polygon) {
    let inside = false;

    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const [xi, yi] = polygon[i];
      const [xj, yj] = polygon[j];

      const intersects = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;

      if (intersects) inside = !inside;
    }

    return inside;
  }

  function makeDotTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 64;

    const ctx = canvas.getContext('2d')!;

    ctx.beginPath();
    ctx.arc(32, 32, 29, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    return new THREE.CanvasTexture(canvas);
  }

  const dotTexture = makeDotTexture();

  const landMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 2.7,
    map: dotTexture,
    alphaTest: 0.5,
    transparent: true,
    opacity: palette.landOpacity,
    sizeAttenuation: false,
    vertexColors: true,
    depthWrite: false,
  });

  /**
   * Land dots remember which colour band they belong to
   * (0 = Vietnam, 1 = neighbours, 2 = rest), so a theme change only
   * has to refill the colour buffer, not rebuild the geometry.
   */
  function paintLand(geometry: THREE.BufferGeometry) {
    const bands = geometry.userData.bands as Uint8Array;

    const swatches = [
      new THREE.Color(palette.landNear),
      new THREE.Color(palette.landMid),
      new THREE.Color(palette.landFar),
    ];

    const values = new Float32Array(bands.length * 3);

    bands.forEach((band, i) => {
      const color = swatches[band];
      values[i * 3] = color.r;
      values[i * 3 + 1] = color.g;
      values[i * 3 + 2] = color.b;
    });

    const existing = geometry.getAttribute('color') as THREE.BufferAttribute | undefined;

    if (existing) {
      (existing.array as Float32Array).set(values);
      existing.needsUpdate = true;
    } else {
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(values, 3));
    }
  }

  function createLandGeometry(isLand: (lon: number, lat: number) => boolean) {
    const positions: number[] = [];
    const bands: number[] = [];

    const step = 1.15;

    for (let lat = -85; lat <= 85; lat += step) {
      for (let lon = -180; lon <= 180; lon += step) {
        if (!isLand(lon, lat)) continue;

        const point = toVec(lat, lon, 1.006);

        positions.push(point.x, point.y, point.z);

        const distance = Math.hypot(
          (lat - vietnam.lat) * 1.1,
          (lon - vietnam.lon) * Math.cos(THREE.MathUtils.degToRad(lat)),
        );

        bands.push(distance < 9 ? 0 : distance < 24 ? 1 : 2);
      }
    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.userData.bands = Uint8Array.from(bands);

    paintLand(geometry);

    return geometry;
  }

  let landPoints: THREE.Points | null = null;

  function setLandGeometry(geometry: THREE.BufferGeometry) {
    if (landPoints) {
      globe.remove(landPoints);
      landPoints.geometry.dispose();
    }

    landPoints = new THREE.Points(geometry, landMaterial);
    landPoints.renderOrder = 1;
    landPoints.frustumCulled = false;

    globe.add(landPoints);
  }

  // Fallback map.
  setLandGeometry(
    createLandGeometry((lon, lat) =>
      landPolygons.some((polygon) => pointInPolygon(lon, lat, polygon)),
    ),
  );

  // Use the Earth image only as a land/ocean mask.
  // It is never displayed as a texture on the globe.
  const mapImage = new Image();
  mapImage.crossOrigin = 'anonymous';

  mapImage.onload = () => {
    if (disposed) return;

    try {
      const canvas = document.createElement('canvas');

      canvas.width = mapImage.naturalWidth;
      canvas.height = mapImage.naturalHeight;

      const ctx = canvas.getContext('2d', {
        willReadFrequently: true,
      });

      if (!ctx) return;

      ctx.drawImage(mapImage, 0, 0);

      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

      const geometry = createLandGeometry((lon, lat) => {
        const x = Math.min(
          canvas.width - 1,
          Math.max(0, Math.floor(((lon + 180) / 360) * canvas.width)),
        );

        const y = Math.min(
          canvas.height - 1,
          Math.max(0, Math.floor(((90 - lat) / 180) * canvas.height)),
        );

        const index = (y * canvas.width + x) * 4;

        const r = pixels[index];
        const g = pixels[index + 1];
        const b = pixels[index + 2];

        return r > b * 0.82 && g > b * 0.78 && r > 45;
      });

      setLandGeometry(geometry);
    } catch (error) {
      console.warn('Using simplified continent dots.', error);
    }
  };

  mapImage.src = 'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg';

  // --------------------------------------------------
  // GLOBE ORIENTATION
  // --------------------------------------------------

  const focus = toVec(vietnam.lat, vietnam.lon);

  const baseY = Math.atan2(-focus.x, focus.z);

  const baseX = Math.atan2(focus.y, Math.sqrt(focus.x ** 2 + focus.z ** 2));

  globe.rotation.order = 'XYZ';
  globe.rotation.y = baseY;
  globe.rotation.x = baseX;

  // --------------------------------------------------
  // VIETNAM MARKER
  // --------------------------------------------------

  const vietnamPosition = toVec(vietnam.lat, vietnam.lon, 1.016);

  const markerGroup = new THREE.Group();
  markerGroup.position.copy(vietnamPosition);

  markerGroup.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 0, 1),
    vietnamPosition.clone().normalize(),
  );

  globe.add(markerGroup);

  const marker = new THREE.Mesh(
    new THREE.SphereGeometry(0.014, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xd94f55 }),
  );

  markerGroup.add(marker);

  const markerRing = new THREE.Mesh(
    new THREE.RingGeometry(0.023, 0.028, 40),
    new THREE.MeshBasicMaterial({
      color: 0xd94f55,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );

  markerRing.position.z = 0.002;
  markerGroup.add(markerRing);

  // --------------------------------------------------
  // TRADE PLACES
  // type 'export' = Vietnam -> place (teal)
  // type 'import' = place -> Vietnam (amber)
  // Add or remove lines here to change the routes.
  // --------------------------------------------------

  const routes: Route[] = [
    { name: 'Los Angeles', lat: 33.74, lon: -118.27, type: 'export' },
    { name: 'New York', lat: 40.71, lon: -74.0, type: 'export' },
    { name: 'Rotterdam', lat: 51.92, lon: 4.48, type: 'export' },
    { name: 'Tokyo', lat: 35.68, lon: 139.69, type: 'export' },
    { name: 'Dubai', lat: 25.2, lon: 55.27, type: 'export' },
    { name: 'Sydney', lat: -33.87, lon: 151.21, type: 'export' },
    { name: 'Shanghai', lat: 31.23, lon: 121.47, type: 'import' },
    { name: 'Seoul', lat: 37.56, lon: 126.98, type: 'import' },
    { name: 'Singapore', lat: 1.29, lon: 103.85, type: 'import' },
    { name: 'Mumbai', lat: 19.08, lon: 72.88, type: 'import' },
  ];

  // --------------------------------------------------
  // AIRPLANE MODEL
  // Nose points toward local +Z, up is local +Y,
  // left wing is local +X.
  // Geometries and materials are shared by all planes.
  // --------------------------------------------------

  // Flat swept surface (wing or tail plane) from a list of
  // [x, z] points. Thickness goes slightly below and above y = 0.
  function flatSurface(points: [number, number][], thickness: number) {
    const shape = new THREE.Shape();

    points.forEach(([x, z], i) => {
      if (i === 0) shape.moveTo(x, z);
      else shape.lineTo(x, z);
    });

    shape.closePath();

    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: thickness,
      bevelEnabled: false,
    });

    // Shape y becomes +Z, extrusion goes down along -Y.
    geometry.rotateX(Math.PI / 2);
    geometry.translate(0, thickness / 2, 0);

    return geometry;
  }

  function buildPlaneGeometries() {
    const fuselage = new THREE.CapsuleGeometry(0.0062, 0.07, 6, 14);
    fuselage.rotateX(Math.PI / 2);

    // Tapered tail cone, apex points backward (-Z).
    const tailCone = new THREE.ConeGeometry(0.0062, 0.03, 14);
    tailCone.rotateX(-Math.PI / 2);
    tailCone.translate(0, 0, -0.055);

    // Swept wings, one for each side.
    const wingPoints = (s: number): [number, number][] => [
      [0.004 * s, 0.014],
      [0.066 * s, -0.012],
      [0.066 * s, -0.024],
      [0.004 * s, -0.01],
    ];

    const wingLeft = flatSurface(wingPoints(1), 0.003);
    const wingRight = flatSurface(wingPoints(-1), 0.003);

    wingLeft.translate(0, -0.002, 0.006);
    wingRight.translate(0, -0.002, 0.006);

    // Small horizontal tail planes.
    const tailPoints = (s: number): [number, number][] => [
      [0.003 * s, -0.034],
      [0.027 * s, -0.05],
      [0.027 * s, -0.057],
      [0.003 * s, -0.05],
    ];

    const tailLeft = flatSurface(tailPoints(1), 0.0022);
    const tailRight = flatSurface(tailPoints(-1), 0.0022);

    // Vertical fin.
    const finShape = new THREE.Shape();
    finShape.moveTo(-0.03, 0.004);
    finShape.lineTo(-0.052, 0.026);
    finShape.lineTo(-0.06, 0.026);
    finShape.lineTo(-0.055, 0.004);
    finShape.closePath();

    const fin = new THREE.ExtrudeGeometry(finShape, {
      depth: 0.0026,
      bevelEnabled: false,
    });

    fin.rotateY(-Math.PI / 2);
    fin.translate(0.0013, 0, 0);

    // Engine pods under the wings.
    const engine = new THREE.CylinderGeometry(0.0045, 0.0038, 0.022, 10);
    engine.rotateX(Math.PI / 2);

    return { fuselage, tailCone, wingLeft, wingRight, tailLeft, tailRight, fin, engine };
  }

  const planeGeometries = buildPlaneGeometries();

  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: palette.planeBody,
    roughness: 0.38,
    metalness: 0.16,
  });

  const wingMaterial = new THREE.MeshStandardMaterial({
    color: palette.planeWing,
    roughness: 0.42,
    metalness: 0.12,
  });

  const accentMaterials = new Map<number, THREE.MeshStandardMaterial>();

  function accentFor(color: number) {
    let material = accentMaterials.get(color);

    if (!material) {
      material = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.4,
        metalness: 0.12,
        emissive: color,
        emissiveIntensity: 0.18,
      });

      accentMaterials.set(color, material);
    }

    return material;
  }

  function makePlane(color: number) {
    const plane = new THREE.Group();
    const accent = accentFor(color);

    plane.add(
      new THREE.Mesh(planeGeometries.fuselage, bodyMaterial),
      new THREE.Mesh(planeGeometries.tailCone, bodyMaterial),
      new THREE.Mesh(planeGeometries.wingLeft, wingMaterial),
      new THREE.Mesh(planeGeometries.wingRight, wingMaterial),
      new THREE.Mesh(planeGeometries.tailLeft, wingMaterial),
      new THREE.Mesh(planeGeometries.tailRight, wingMaterial),
      new THREE.Mesh(planeGeometries.fin, accent),
    );

    [-1, 1].forEach((dir) => {
      const engine = new THREE.Mesh(planeGeometries.engine, accent);
      engine.position.set(dir * 0.027, -0.0075, 0.012);
      plane.add(engine);
    });

    return plane;
  }

  // --------------------------------------------------
  // ROUTES + ANIMATED PLANES
  // Arcs follow the globe's curve and always stay above it.
  // --------------------------------------------------

  const lanes: Lane[] = [];

  const startDir = toVec(vietnam.lat, vietnam.lon, 1);

  // Point on the great-circle between two unit vectors.
  function arcPoint(a: THREE.Vector3, b: THREE.Vector3, angle: number, u: number, radius: number) {
    const s = Math.sin(angle);

    return new THREE.Vector3()
      .addScaledVector(a, Math.sin((1 - u) * angle) / s)
      .addScaledVector(b, Math.sin(u * angle) / s)
      .setLength(radius);
  }

  // Export and import take turns, so teal and amber planes alternate.
  const exportRoutes = routes.filter((r) => r.type === 'export');
  const importRoutes = routes.filter((r) => r.type === 'import');
  const ordered: Route[] = [];

  for (let i = 0; i < Math.max(exportRoutes.length, importRoutes.length); i++) {
    if (exportRoutes[i]) ordered.push(exportRoutes[i]);
    if (importRoutes[i]) ordered.push(importRoutes[i]);
  }

  // One full loop of take-offs.
  const CYCLE = ordered.length * FLIGHT_GAP;

  ordered.forEach((route, laneNumber) => {
    const isExport = route.type === 'export';
    const color = isExport ? EXPORT_COLOR : IMPORT_COLOR;

    const endDir = toVec(route.lat, route.lon, 1);
    const angle = startDir.angleTo(endDir);

    // Marker at the other end of the route.
    const destination = new THREE.Mesh(
      new THREE.SphereGeometry(0.009, 12, 12),
      new THREE.MeshBasicMaterial({ color }),
    );

    destination.position.copy(toVec(route.lat, route.lon, 1.018));
    globe.add(destination);

    const from = isExport ? startDir : endDir;
    const to = isExport ? endDir : startDir;

    // Higher for longer trips.
    const altitude = 0.04 + angle * 0.12;

    const controlPoints: THREE.Vector3[] = [];
    const CONTROL = 48;

    for (let i = 0; i <= CONTROL; i++) {
      const u = i / CONTROL;
      controlPoints.push(arcPoint(from, to, angle, u, 1.018 + altitude * Math.sin(Math.PI * u)));
    }

    const curve = new THREE.CatmullRomCurve3(controlPoints, false, 'centripetal');

    const vehicle = makePlane(color);
    vehicle.visible = false;
    globe.add(vehicle);

    lanes.push({
      curve,
      vehicle,
      duration: FLIGHT_BASE_TIME + angle * 2.4,
      startAt: laneNumber * FLIGHT_GAP,
      phase: laneNumber * 1.3,
    });
  });

  // --------------------------------------------------
  // VIETNAM LABEL
  // --------------------------------------------------

  // Country names shown on the globe. Add or remove lines to change them.
  const countries: Country[] = [
    { name: 'United States', lat: 39, lon: -98 },
    { name: 'Netherlands', lat: 52.2, lon: 5.3 },
    { name: 'Japan', lat: 36.5, lon: 138.5 },
    { name: 'UAE', lat: 24, lon: 54 },
    { name: 'Australia', lat: -25.5, lon: 134 },
    { name: 'China', lat: 34, lon: 104 },
    { name: 'South Korea', lat: 36.3, lon: 127.9 },
    { name: 'Singapore', lat: 1.3, lon: 103.8 },
    { name: 'India', lat: 21.5, lon: 78.5 },
  ];

  let vietnamLabel: HTMLSpanElement | null = null;

  if (labelsEl) {
    labelsEl.innerHTML = '';

    vietnamLabel = document.createElement('span');
    vietnamLabel.className = pick(vietnamLabelClass);
    vietnamLabel.textContent = 'VIETNAM';

    labelsEl.appendChild(vietnamLabel);

    // Country names.
    countries.forEach((country) => {
      const el = document.createElement('span');
      el.className = pick(portClass);
      el.textContent = country.name;
      el.style.opacity = '0';

      labelsEl.appendChild(el);

      country.el = el;
      country.pos = toVec(country.lat, country.lon, 1.0);
    });
  }

  // --------------------------------------------------
  // THEME (light / dark), applied in place
  // --------------------------------------------------

  function setTheme(next: GlobeTheme) {
    if (disposed || next === theme) return;

    theme = next;
    palette = PALETTES[next];

    oceanMaterial.color.setHex(palette.ocean);
    oceanMaterial.opacity = palette.oceanOpacity;

    boundaryMaterial.color.setHex(palette.boundary);
    boundaryMaterial.opacity = palette.boundaryOpacity;

    landMaterial.opacity = palette.landOpacity;
    if (landPoints) paintLand(landPoints.geometry);

    bodyMaterial.color.setHex(palette.planeBody);
    wingMaterial.color.setHex(palette.planeWing);

    ambientLight.intensity = palette.ambient;
    sun.intensity = palette.sun;
    fill.intensity = palette.fill;
    renderer.toneMappingExposure = palette.exposure;

    // Label classes carry the theme colours; inline transform/opacity are kept.
    if (vietnamLabel) vietnamLabel.className = pick(vietnamLabelClass);
    countries.forEach((country) => {
      if (country.el) country.el.className = pick(portClass);
    });
  }

  // --------------------------------------------------
  // RESIZE
  // --------------------------------------------------

  let width = 1;
  let height = 1;
  let rimPx = 400; // globe radius on screen, in pixels

  const resize = () => {
    width = mount.clientWidth || 1;
    height = mount.clientHeight || 1;

    renderer.setSize(width, height, false);

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    rimPx = (1 / Math.sqrt(camera.position.z ** 2 - 1) / tanHalf) * (height / 2);
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(mount);
  resize();

  // --------------------------------------------------
  // VISIBILITY
  // --------------------------------------------------

  let visible = true;

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });

  observer.observe(mount);

  // --------------------------------------------------
  // ANIMATION
  // --------------------------------------------------
  const timer = new THREE.Timer();

  const position = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const side = new THREE.Vector3();
  const up = new THREE.Vector3();
  const forward = new THREE.Vector3();
  const zAxis = new THREE.Vector3(0, 0, 1);

  const basis = new THREE.Matrix4();
  const targetQuat = new THREE.Quaternion();
  const swayQuat = new THREE.Quaternion();

  function updateRoutes(time: number) {
    lanes.forEach((lane) => {
      const { curve, vehicle, duration, startAt, phase } = lane;

      // Seconds since this route's last take-off.
      const phaseTime = (((time - startAt) % CYCLE) + CYCLE) % CYCLE;

      if (phaseTime < duration) {
        const u = phaseTime / duration;

        // Mostly steady speed, a little slower at take-off and landing.
        const progress = u * 0.75 + easeInOutSine(u) * 0.25;

        curve.getPointAt(progress, position);
        curve.getTangentAt(progress, tangent);

        normal.copy(position).normalize();

        // Nose follows the path, with half of the climb/descent
        // angle so the plane does not look too steep.
        forward
          .copy(tangent)
          .addScaledVector(normal, -tangent.dot(normal) * 0.5)
          .normalize();

        // Right-handed frame: X = left wing, Y = up, Z = nose.
        side.crossVectors(normal, forward).normalize();
        up.crossVectors(forward, side).normalize();

        basis.makeBasis(side, up, forward);
        targetQuat.setFromRotationMatrix(basis);

        // Very gentle, slow roll so it feels alive (no jitter).
        swayQuat.setFromAxisAngle(zAxis, Math.sin(time * 0.9 + phase) * 0.035);
        targetQuat.multiply(swayQuat);

        vehicle.position.copy(position);
        vehicle.quaternion.copy(targetQuat);

        // Plane grows in at take-off and shrinks out at landing.
        const appear = smoothstep(clamp01(u / 0.07)) * smoothstep(clamp01((1 - u) / 0.07));

        vehicle.scale.setScalar(PLANE_SCALE * Math.max(0.001, appear));
        vehicle.visible = appear > 0.01;
      } else {
        vehicle.visible = false;
      }
    });
  }

  const projected = new THREE.Vector3();
  let rafId = 0;

  function animate() {
    rafId = requestAnimationFrame(animate);

    if (!visible) return;

    timer.update();
    const time = timer.getElapsed();

    if (!reduceMotion) {
      // Constant gentle globe rotation.
      globe.rotation.y = baseY + time * 0.035;

      // Slight independent tilt.
      globe.rotation.x = baseX + Math.sin(time * 0.16) * 0.01;

      // Marker pulse.
      const pulse = 1 + Math.sin(time * 2.2) * 0.12;
      marker.scale.setScalar(pulse);
    }

    updateRoutes(reduceMotion ? 4 : time);

    if (vietnamLabel) {
      projected.copy(vietnamPosition);
      globe.localToWorld(projected);

      const worldX = projected.x;
      const worldY = projected.y;
      const worldZ = projected.z;

      projected.project(camera);

      // Normal place: next to the red pin.
      const pinX = (projected.x * 0.5 + 0.5) * width + 15;
      const pinY = (-projected.y * 0.5 + 0.5) * height - 15;

      // When Vietnam turns to the back, the label stays on screen,
      // sitting just inside the rim of the globe in Vietnam's direction.
      const labelW = vietnamLabel.offsetWidth || 70;
      const labelH = vietnamLabel.offsetHeight || 22;

      const len = Math.hypot(worldX, worldY) || 1;
      const edgeRadius = rimPx - labelH * 1.4;

      const edgeX = width / 2 + (worldX / len) * edgeRadius - labelW / 2;
      const edgeY = height / 2 - (worldY / len) * edgeRadius - labelH / 2;

      // 0 = facing us (use pin), 1 = on the back (use rim).
      const back = smoothstep(clamp01((0.35 - worldZ) / 0.5));

      const x = pinX + (edgeX - pinX) * back;
      const y = pinY + (edgeY - pinY) * back;

      vietnamLabel.style.transform = `translate(${x}px, ${y}px)`;
      vietnamLabel.style.opacity = '1';
    }

    // Country names: fade in when facing the camera, only in the visible upper half.
    countries.forEach((country) => {
      if (!country.el || !country.pos) return;

      projected.copy(country.pos);
      globe.localToWorld(projected);

      const facing = clamp01((projected.z - 0.15) / 0.3);

      projected.project(camera);

      const x = (projected.x * 0.5 + 0.5) * width;
      const y = (-projected.y * 0.5 + 0.5) * height;

      country.el.style.transform = `translate(${x}px, ${y}px)`;
      country.el.style.opacity = y > height * 0.5 + 10 ? '0' : String(facing);
    });

    renderer.render(scene, camera);
  }

  animate();

  // --------------------------------------------------
  // CLEANUP
  // --------------------------------------------------

  function dispose() {
    if (disposed) return;
    disposed = true;

    cancelAnimationFrame(rafId);
    observer.disconnect();
    resizeObserver.disconnect();

    scene.traverse((object) => {
      const item = object as THREE.Mesh;

      if (item.geometry) item.geometry.dispose();

      if (item.material) {
        const materials = Array.isArray(item.material) ? item.material : [item.material];

        materials.forEach((material) => material.dispose());
      }
    });

    accentMaterials.forEach((material) => material.dispose());
    dotTexture.dispose();

    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();

    if (labelsEl) labelsEl.innerHTML = '';
  }

  return { dispose, setTheme };
}
