import {
  AmbientLight, BoxGeometry, CanvasTexture, Color, CylinderGeometry, DirectionalLight,
  EdgesGeometry, Group, HemisphereLight, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MeshStandardMaterial, OrthographicCamera,
  PCFShadowMap, PlaneGeometry, Raycaster, Scene, SphereGeometry, SRGBColorSpace,
  Vector2, Vector3, WebGLRenderer,
} from './vendor/three.module.min.js';
import { rooms } from './home-state.js';

const START_ANGLE = .62;
const START_ELEVATION = .90;
const GROUND = .03;

function material(color, settings = {}) {
  return new MeshStandardMaterial({ color, roughness: .83, ...settings });
}

const palette = {
  ceramic: material('#f6eee5'),
  wall: material('#eee3d9'),
  frame: material('#b8a6c7'),
  glass: material('#a9cadd', { transparent: true, opacity: .73, roughness: .3 }),
  wood: material('#b67557'),
  tan: material('#d7ac83'),
  soft: material('#f8e6d4'),
  paper: material('#f8f3ec'),
  lilac: material('#9c83d3'),
  deepLilac: material('#6f54a5'),
  teal: material('#4c9c90'),
  mint: material('#abd7c3'),
  amber: material('#da9c68'),
  dark: material('#65516a'),
  green: material('#719a76'),
  tree: material('#4c715f'),
};

function box(parent, dimensions, surface, position, shadows = true) {
  const mesh = new Mesh(new BoxGeometry(...dimensions), surface);
  mesh.position.set(...position);
  mesh.castShadow = shadows;
  mesh.receiveShadow = shadows;
  parent.add(mesh);
  return mesh;
}

function cylinder(parent, radius, height, surface, position, sides = 24) {
  const mesh = new Mesh(new CylinderGeometry(radius, radius, height, sides), surface);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function ball(parent, size, surface, position, scale = [1, 1, 1]) {
  const mesh = new Mesh(new SphereGeometry(size, 12, 8), surface);
  mesh.position.set(...position);
  mesh.scale.set(...scale);
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

function group(parent, x = 0, z = 0) {
  const node = new Group();
  node.position.set(x, 0, z);
  parent.add(node);
  return node;
}

function plant(parent, x, z, size = 1) {
  const node = group(parent, x, z);
  node.scale.setScalar(size);
  cylinder(node, .24, .3, palette.wood, [0, .16, 0]);
  cylinder(node, .027, .44, palette.tree, [0, .46, 0], 8);
  const leaves = [
    [-.16, .57, .02], [.13, .65, .1], [-.07, .78, -.15], [.14, .87, -.055], [0, 1, .01],
  ];
  for (const [lx, y, lz] of leaves) ball(node, .17, y < .8 ? palette.green : palette.tree, [lx, y, lz], [1, .66, .9]);
}

function windowWall(home, x, z, width) {
  box(home, [width, .49, .155], palette.wall, [x, .245, z]);
  box(home, [width, .13, .155], palette.wall, [x, 1.69, z]);
  box(home, [width - .15, 1.22, .055], palette.glass, [x, 1.055, z], false);
  for (const fraction of [-.5, 0, .5]) {
    box(home, [.075, 1.24, .13], palette.frame, [x + fraction * (width - .12), 1.05, z]);
  }
  box(home, [width + .07, .07, .27], palette.paper, [x, .49, z + .06]);
}

function bookStack(parent, x, y, z) {
  box(parent, [.30, .047, .23], palette.teal, [x, y, z]);
  const book = box(parent, [.23, .038, .21], palette.amber, [x + .02, y + .044, z]);
  book.rotation.y = -.15;
}

function bed(parent, x, z, accent) {
  box(parent, [1.42, .18, 2.03], palette.dark, [x, .18, z]);
  box(parent, [1.49, .22, 2.07], palette.wood, [x, .33, z]);
  box(parent, [1.52, .87, .12], palette.tan, [x, .53, z - 1.03]);
  box(parent, [1.38, .23, 1.94], palette.paper, [x, .52, z]);
  box(parent, [1.39, .10, 1.27], accent, [x, .65, z + .34]);
  box(parent, [1.38, .09, .16], palette.soft, [x, .68, z - .22]);
  for (const side of [-.3, .3]) {
    box(parent, [.48, .145, .35], palette.ceramic, [x + side, .67, z - .66]);
  }
}

function shelves(parent, x, z, width, tint) {
  box(parent, [width, .82, .47], tint, [x, .43, z]);
  box(parent, [width + .05, .08, .51], palette.soft, [x, .88, z]);
  for (const side of [-.28, .28]) box(parent, [.22, .03, .042], palette.dark, [x + width * side, .62, z + .249]);
}

function makeKitchen(home) {
  const kitchen = group(home, -4.1, -2.57);
  for (const i of [-1.34, -.68, -.02, .64, 1.30]) {
    box(kitchen, [.64, .82, .65], palette.teal, [i, .44, -.98]);
    box(kitchen, [.20, .025, .04], palette.paper, [i, .64, -.638]);
  }
  box(kitchen, [3.32, .09, .76], palette.paper, [-.02, .9, -.95]);
  box(kitchen, [.64, .035, .56], palette.dark, [-.72, .97, -.98]);
  for (const dx of [-.15, .15]) {
    for (const dz of [-.14, .14]) cylinder(kitchen, .091, .026, palette.frame, [-.72 + dx, .993, -.98 + dz], 18);
  }
  box(kitchen, [.50, .032, .41], palette.frame, [.38, .97, -.96]);
  cylinder(kitchen, .026, .26, palette.dark, [.38, 1.1, -1.1], 10);
  box(kitchen, [.035, .034, .17], palette.dark, [.38, 1.23, -1.05]);
  box(kitchen, [.71, 1.63, .68], palette.ceramic, [1.31, .87, -1]);
  box(kitchen, [.045, .49, .05], palette.dark, [1.53, 1.26, -.639]);
  box(kitchen, [.69, .025, .036], palette.frame, [1.31, .60, -.644]);
  box(kitchen, [1.31, .13, .69], palette.tan, [-.33, .73, .33]);
  for (const x of [-.83, .16]) for (const z of [.07, .59]) cylinder(kitchen, .035, .62, palette.wood, [x, .35, z], 8);
  for (const x of [-.66, .03]) {
    cylinder(kitchen, .24, .12, palette.amber, [x, .39, .99], 20);
    cylinder(kitchen, .038, .33, palette.wood, [x, .2, .99], 8);
  }
  cylinder(kitchen, .135, .062, palette.teal, [-.28, .83, .27]);
}

function makeLounge(home) {
  const lounge = group(home, -4.04, 1.83);
  box(lounge, [2.47, .024, 2.55], palette.soft, [.03, .052, .06], false);
  for (const side of [-1, 1]) {
    box(lounge, [2.32, .027, .024], palette.wood, [.03, .056, .06 + side * 1.2], false);
  }
  box(lounge, [.89, .44, 2.14], palette.deepLilac, [-.98, .27, -.06]);
  box(lounge, [.23, .64, 2.22], palette.lilac, [-1.37, .57, -.06]);
  for (const z of [-.56, .45]) box(lounge, [.69, .15, .96], palette.lilac, [-.87, .53, z]);
  for (const z of [-1.13, 1.01]) box(lounge, [.88, .27, .19], palette.lilac, [-.98, .61, z]);
  const cushion = box(lounge, [.24, .27, .34], palette.amber, [-1.11, .67, .58]);
  cushion.rotation.x = .25;
  const cushion2 = box(lounge, [.27, .23, .29], palette.soft, [-1.1, .67, -.64]);
  cushion2.rotation.z = -.15;
  cylinder(lounge, .53, .105, palette.tan, [.13, .42, -.02]);
  cylinder(lounge, .097, .34, palette.wood, [.13, .23, -.02]);
  bookStack(lounge, .21, .50, -.02);
  shelves(lounge, 1.38, -.83, .69, palette.wood);
  box(lounge, [.67, .43, .074], palette.dark, [1.38, 1.145, -.8]);
  plant(lounge, 1.19, .98, .93);
  cylinder(lounge, .26, .52, palette.mint, [.74, .29, .95]);
}

function makeStudy(target) {
  box(target, [2.72, .025, 2.67], palette.soft, [-.03, .052, -.06], false);
  box(target, [2.68, .14, .89], palette.tan, [.0, .79, -.7]);
  for (const x of [-1.16, 1.16]) for (const z of [-1.04, -.36]) {
    box(target, [.09, .70, .09], palette.dark, [x, .40, z]);
  }
  for (const x of [-.69, .7]) {
    box(target, [.63, .36, .066], palette.dark, [x, 1.18, -.92]);
    box(target, [.57, .30, .051], palette.deepLilac, [x, 1.18, -.874]);
    box(target, [.17, .11, .12], palette.frame, [x, .924, -.92]);
    box(target, [.39, .03, .16], palette.paper, [x, .885, -.58]);
    cylinder(target, .26, .11, palette.lilac, [x, .48, .05]);
    cylinder(target, .047, .42, palette.dark, [x, .24, .05], 8);
    box(target, [.39, .31, .10], palette.deepLilac, [x, .67, .25]);
  }
  box(target, [.9, .92, .17], palette.wall, [1.36, .86, .76]);
  box(target, [.77, .7, .027], palette.paper, [1.36, .88, .85]);
  for (let i = 0; i < 3; i++) box(target, [.47 - i * .09, .025, .028], i === 1 ? palette.teal : palette.lilac, [1.31, .68 + i * .17, .87]);
  plant(target, -1.39, 1.08, .84);
}

function personMarker(home, x, z, color) {
  const node = group(home, x, z);
  const shirt = material(color);
  cylinder(node, .28, .045, shirt, [0, .067, 0], 24);
  ball(node, .164, shirt, [0, .36, 0], [.87, 1.27, .67]);
  ball(node, .109, palette.ceramic, [0, .59, 0]);
  return node;
}

function groundShadow(scene) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const gradient = ctx.createRadialGradient(64, 64, 12, 64, 64, 64);
  gradient.addColorStop(0, '#140e2288');
  gradient.addColorStop(.62, '#140e2268');
  gradient.addColorStop(1, '#140e2200');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  const shadow = new Mesh(new PlaneGeometry(17.8, 13.2),
    new MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(.3, -.69, .48);
  scene.add(shadow);
}

function apartment(scene) {
  const home = group(scene);
  groundShadow(scene);
  box(home, [12.09, .23, 8.43], material('#725a9b'), [0, -.48, 0]);
  box(home, [12.18, .26, 8.52], material('#bdaace'), [0, -.294, 0]);
  box(home, [12.04, .19, 8.38], material('#f1e4df'), [0, -.095, 0]);
  const floors = {};
  const picking = [];
  for (const [key, room] of Object.entries(rooms)) {
    const [x, z, width, depth] = room.bounds;
    const tile = material(room.color);
    floors[key] = box(home, [width, .043, depth], tile, [x, .020, z], false);
    floors[key].receiveShadow = true;
    floors[key].userData.room = key;
    picking.push(floors[key]);
    const grooves = material(room.color, { transparent: true, opacity: .54 });
    grooves.color.multiplyScalar(.80);
    for (let offset = .39; offset < width; offset += .42) {
      box(home, [.016, .008, depth-.08], grooves, [x - width / 2 + offset, GROUND + .016, z], false);
    }
  }

  windowWall(home, -4.19, -4.02, 3.46);
  windowWall(home, -.27, -4.02, 3.75);
  windowWall(home, 3.79, -4.02, 4.01);
  box(home, [.13, 1.39, 4.04], palette.wall, [-5.89, .70, -2.04]);
  box(home, [.13, .59, 4.15], palette.wall, [-5.89, .30, 2.07]);
  box(home, [.14, .47, 8.13], palette.wall, [5.84, .24, -.01]);
  box(home, [4.18, .54, .138], palette.wall, [-3.69, .28, 4.07]);
  box(home, [4.73, .54, .138], palette.wall, [3.45, .28, 4.07]);
  const step = box(home, [1.08,.09,.37], palette.paper, [-.29,.041,3.99]);
  step.castShadow = false;
  for (const [x, height, depth] of [[-2.19, .82, 2.63], [1.52, .9, 2.66]]) {
    box(home, [.115, height, depth], palette.wall, [x, height/2, -2.69]);
    box(home, [.125, .058, depth+.02], palette.paper, [x, height+.018, -2.69]);
  }
  box(home, [2.10, .58, .13], palette.wall, [-.65, .3, -.78]);
  box(home, [2.18, .58, .13], palette.wall, [-4.72, .3, -.77]);
  box(home, [.11, .68, 2.65], palette.wall, [-2.08, .345, 2.74]);

  makeKitchen(home);
  makeLounge(home);
  const privateRoom = group(home, -.14, -2.39);
  bed(privateRoom, .32, -.12, palette.lilac);
  shelves(privateRoom, -1.16, -.64, .77, palette.wood);
  plant(privateRoom, -.98, .78, .69);
  box(home, [.61, .045, .63], palette.soft, [-.45,.066,3.31], false);
  box(home, [.47, .42, 1.17], palette.tan, [.24,.24,3.05]);

  const reserve = group(home, 3.64, -2.44);
  shelves(reserve, 1.24, -.71, .68, palette.tan);
  box(reserve, [.86, .27, .79], palette.paper, [-.62,.157,.40]);
  box(reserve, [.62, .14, .55], palette.soft, [-.62,.35,.40]);
  plant(reserve, 1.14, .76, .81);
  const friendRoom = group(home, 3.64, -2.44);
  bed(friendRoom, .12, -.08, palette.teal);
  shelves(friendRoom, 1.32, -.66, .74, palette.wood);
  plant(friendRoom, -.99, .6, .74);
  const guestPartition = box(home, [1.61, .91, .12], palette.mint, [4.86,.48,-.77]);
  box(home, [3.83, .09, .145], palette.frame, [3.64,.10,-.77]);

  const flexBase = group(home, 3.60, 1.61);
  box(flexBase, [2.56, .025, 2.38], palette.soft, [.01,.049,-.1], false);
  box(flexBase, [1.47, .36, .57], palette.lilac, [.15,.21,-.78]);
  box(flexBase, [1.49, .12, .59], palette.paper, [.15,.43,-.78]);
  bookStack(flexBase, -.18,.51,-.78);
  plant(flexBase, 1.17, .71, 1.04);
  const studio = group(home, 3.60, 1.61);
  makeStudy(studio);
  box(home, [.17,.06,3.5], palette.frame, [1.33,.09,1.94]);
  const flexPartition = box(home, [.12, .96, 1.62], palette.amber, [1.33,.51,3.14]);

  personMarker(home, -2.85, 2.85, '#8a69e3');
  const friendMarker = personMarker(home, 4.83, -1.60, '#52b19f');
  const teamMarker = personMarker(home, 4.78, 1.47, '#d89464');
  return { floors, picking, reserve, friendRoom, guestPartition, flexBase, studio, flexPartition, friendMarker, teamMarker };
}

function createSketchMaterials(scene, floors) {
  const edges = [];
  const surfaces = new Map();
  const floorMeshes = new Set(Object.values(floors));
  const ink = new LineBasicMaterial({ color: '#4b4156', transparent: true, opacity: .44 });
  const objects = [];
  scene.traverse((object) => { if (object.isMesh && object.material.isMeshStandardMaterial) objects.push(object); });
  for (const object of objects) {
    if (!floorMeshes.has(object) && !surfaces.has(object.material)) {
      surfaces.set(object.material, object.material.color.clone());
    }
    const geometry = object.geometry;
    geometry.computeBoundingBox();
    const extent = geometry.boundingBox.getSize(new Vector3());
    // Omit tile grooves, small trim and other secondary geometry from the ink layer.
    if (Math.min(extent.x, extent.y, extent.z) < .031 || object.material === palette.glass) continue;
    const geometryEdges = new EdgesGeometry(geometry, 27);
    const positions = geometryEdges.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i), y = positions.getY(i), z = positions.getZ(i);
      positions.setXYZ(i, x + Math.sin(x * 29 + z * 19) * .004,
        y + Math.sin(y * 23 + x * 17) * .005, z + Math.sin(z * 21 + y * 17) * .004);
    }
    const line = new LineSegments(geometryEdges, ink);
    line.visible = false;
    line.scale.setScalar(1.005);
    object.add(line);
    edges.push(line);
  }
  const paper = new Color('#efe3ca');
  return (visible) => {
    for (const edge of edges) edge.visible = visible;
    for (const [surface, base] of surfaces) {
      surface.color.copy(base);
      if (visible) surface.color.lerp(paper, .32);
    }
  };
}

export function createScene(host, onSelect, onError) {
  const root = host.closest('.scene-stage');
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  renderer.setClearColor(0, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const canvas = renderer.domElement;
  canvas.tabIndex = 0;
  canvas.setAttribute('aria-label', 'Three-dimensional home model. Use the arrow keys to rotate and plus or minus to zoom.');
  host.append(canvas);

  const scene = new Scene();
  const ambient = new HemisphereLight('#f9edff', '#8c6b9b', 2.2);
  scene.add(ambient);
  scene.add(new AmbientLight('#eadbf7', .31));
  const sun = new DirectionalLight('#fff0de', 2.1);
  sun.position.set(-4.8, 9.8, 5.8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  sun.shadow.camera.left = -10;
  sun.shadow.camera.right = 10;
  sun.shadow.camera.top = 9;
  sun.shadow.camera.bottom = -9;
  sun.shadow.normalBias = .026;
  sun.shadow.bias = -.00042;
  scene.add(sun);
  const model = apartment(scene);
  let inkLoaded;
  const camera = new OrthographicCamera(-8, 8, 6, -6, .1, 80);
  const ray = new Raycaster();
  const screen = new Vector2();
  const projected = new Vector3();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const color = new Color();
  const floorColors = Object.fromEntries(Object.entries(rooms).map(([key, room]) => [key, new Color(room.color)]));
  const focus = new Vector3(0, .10, 0);
  const labels = new Map();
  let theta = START_ANGLE, elevation = START_ELEVATION, zoom = 1;
  let targetTheta = theta, targetElevation = elevation, targetZoom = zoom;
  let friend = 0, crew = 0, targetFriend = 0, targetCrew = 0;
  let view = 'sketch', selected = 'flex', actorColor = '#8e6dfa', width = 1, height = 1;
  let frame = 0, lastTime = 0, pointer, failed = false;

  for (const [key, room] of Object.entries(rooms)) {
    const label = document.createElement('button');
    label.className = 'room-hotspot';
    label.type = 'button';
    label.dataset.room = key;
    label.textContent = room.label;
    label.addEventListener('click', () => onSelect(key));
    root.querySelector('.room-labels').append(label);
    labels.set(key, label);
  }

  function showVariant(node, fraction) {
    node.visible = fraction > .035;
    node.scale.setScalar(.80 + .20 * fraction);
    node.position.y = -.33 * (1 - fraction);
  }

  function draw(now = performance.now()) {
    frame = 0;
    if (failed) return;
    const elapsed = Math.min(50, now - (lastTime || now - 16));
    lastTime = now;
    const rate = reduced.matches ? 1 : 1 - Math.exp(-elapsed / 89);
    theta += (targetTheta - theta) * rate;
    elevation += (targetElevation - elevation) * rate;
    zoom += (targetZoom - zoom) * rate;
    friend += (targetFriend - friend) * rate;
    crew += (targetCrew - crew) * rate;
    const aspect = width / height;
    const vertical = Math.max(10.9, 14.0 / aspect) / zoom;
    camera.left = -vertical * aspect / 2;
    camera.right = -camera.left;
    camera.top = vertical / 2;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    const reach = Math.sin(elevation) * 20;
    camera.position.set(Math.sin(theta) * reach, Math.cos(elevation) * 20 + focus.y, Math.cos(theta) * reach);
    camera.lookAt(focus);
    camera.updateMatrixWorld();

    showVariant(model.reserve, 1 - friend);
    showVariant(model.friendRoom, friend);
    showVariant(model.friendMarker, friend);
    showVariant(model.flexBase, 1 - crew);
    showVariant(model.studio, crew);
    showVariant(model.teamMarker, crew);
    model.guestPartition.position.x = 4.86 - 1.22 * friend;
    model.guestPartition.position.y = .29 + .19 * friend;
    model.flexPartition.position.z = 3.14 - 1.30 * crew;
    model.flexPartition.position.y = .29 + .22 * crew;

    color.set(actorColor);
    for (const [key, mesh] of Object.entries(model.floors)) {
      mesh.material.color.copy(floorColors[key]);
      if (key === 'guest') mesh.material.color.lerp(palette.mint.color, friend * .58);
      if (key === 'flex') mesh.material.color.lerp(palette.amber.color, crew * .39);
      if (key === selected) mesh.material.color.lerp(color, .39);
    }
    renderer.render(scene, camera);

    for (const [key, label] of labels) {
      const [x, z] = rooms[key].point;
      projected.set(x, .19, z).project(camera);
      const sx = (projected.x + 1) * width * .5;
      const sy = (1 - projected.y) * height * .5;
      label.hidden = sx < 29 || sx > width - 29 || sy < 46 || sy > height - 43 || projected.z > 1;
      label.style.left = `${sx}px`;
      label.style.top = `${sy}px`;
    }
    const active = [[theta,targetTheta],[elevation,targetElevation],[zoom,targetZoom],[friend,targetFriend],[crew,targetCrew]]
      .some(([current, target]) => Math.abs(current - target) > .005);
    if (active) schedule();
    else lastTime = 0;
  }

  function schedule() {
    if (!frame && !failed) frame = requestAnimationFrame(draw);
  }

  function resize() {
    width = Math.max(1, host.clientWidth);
    height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    schedule();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);

  function setView(next) {
    const angleChanged = view === 'plan' || next === 'plan';
    view = next;
    const sketch = view === 'sketch';
    if (sketch && !inkLoaded) inkLoaded = createSketchMaterials(scene, model.floors);
    inkLoaded?.(sketch);
    ambient.intensity = sketch ? 2.6 : 2.2;
    sun.intensity = sketch ? 1.15 : 2.1;
    if (angleChanged) fit();
    schedule();
  }

  function fit() {
    targetTheta = view === 'plan' ? 0 : START_ANGLE;
    targetElevation = view === 'plan' ? .024 : START_ELEVATION;
    targetZoom = 1;
    schedule();
  }

  function changeZoom(delta) {
    targetZoom = Math.min(1.72, Math.max(.78, targetZoom + delta));
    schedule();
  }

  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || !event.isPrimary) return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, theta: targetTheta, elevation: targetElevation, drag: false };
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!pointer || event.pointerId !== pointer.id || view === 'plan') return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    if (!pointer.drag && Math.abs(dx) + Math.abs(dy) < 8) return;
    if (!pointer.drag) canvas.setPointerCapture(pointer.id);
    pointer.drag = true;
    canvas.classList.add('is-dragging');
    targetTheta = pointer.theta - dx * .0073;
    targetElevation = Math.max(.31, Math.min(1.24, pointer.elevation - dy * .0047));
    schedule();
  });
  function clearPointer() {
    pointer = undefined;
    canvas.classList.remove('is-dragging');
  }
  canvas.addEventListener('pointerup', (event) => {
    if (!pointer || pointer.id !== event.pointerId) return;
    if (!pointer.drag) {
      const rect = canvas.getBoundingClientRect();
      screen.set((event.clientX - rect.left) / rect.width * 2 - 1, -(event.clientY - rect.top) / rect.height * 2 + 1);
      ray.setFromCamera(screen, camera);
      const hit = ray.intersectObjects(model.picking, false)[0];
      if (hit) onSelect(hit.object.userData.room);
    }
    clearPointer();
  });
  canvas.addEventListener('pointercancel', clearPointer);
  canvas.addEventListener('pointerleave', () => { if (pointer && !pointer.drag) clearPointer(); });
  canvas.addEventListener('keydown', (event) => {
    if (event.key === '+' || event.key === '=') changeZoom(.16);
    else if (event.key === '-') changeZoom(-.16);
    else if (view !== 'plan' && event.key === 'ArrowLeft') targetTheta += .22;
    else if (view !== 'plan' && event.key === 'ArrowRight') targetTheta -= .22;
    else return;
    event.preventDefault();
    schedule();
  });
  canvas.addEventListener('webglcontextlost', () => {
    failed = true;
    observer.disconnect();
    cancelAnimationFrame(frame);
    onError();
  }, { once: true });

  resize();
  return {
    setView, changeZoom, fit,
    update({ friendActive, teamActive, room, personColor }) {
      targetFriend = Number(friendActive);
      targetCrew = Number(teamActive);
      selected = room;
      actorColor = personColor;
      schedule();
    },
  };
}
