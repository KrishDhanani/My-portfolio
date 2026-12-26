import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/**
 * Loads a rigged GLB person and turns the head toward an HTML card.
 *
 * scene, camera, canvas : your existing Three.js objects (canvas = renderer.domElement)
 * getCard : returns the active card element, or null to look straight ahead
 * feet    : world position where the person stands
 * height  : person's height in world units
 *
 * Returns { update(deltaSeconds) }. Call it every frame before renderer.render().
 */
export async function createAvatar({
  scene, camera, canvas, getCard,
  url = './avatar.glb',
  feet = new THREE.Vector3(0, -1.2, 0),
  height = 2.4,
}) {
  const gltf = await new GLTFLoader().loadAsync(url);
  const model = gltf.scene;

  // Scale to the requested height and put the feet on the platform
  let box = new THREE.Box3().setFromObject(model);
  model.scale.multiplyScalar(height / (box.max.y - box.min.y));
  box = new THREE.Box3().setFromObject(model);
  const center = box.getCenter(new THREE.Vector3());
  model.position.add(new THREE.Vector3(feet.x - center.x, feet.y - box.min.y, feet.z - center.z));
  scene.add(model);

  // Lights for the person (remove if your scene already lights it well)
  const key = new THREE.DirectionalLight(0xffffff, 2);
  key.position.set(2, 3, 4);
  scene.add(key, new THREE.HemisphereLight(0xbfd4ff, 0x302040, 1.2));

  let head, neck;
  const boneByName = new Map();
  model.traverse((o) => {
    if (o.isBone) {
      boneByName.set(o.name.toLowerCase(), o);
      if (/head$/i.test(o.name)) head ??= o;
      if (/neck$/i.test(o.name)) neck ??= o;
    }
  });
  if (!head) {
    scene.remove(model);
    throw new Error('No head bone found. Export a rigged model.');
  }

  const bones = [[neck, 0.35], [head, neck ? 0.65 : 1]]
    .filter(([bone]) => bone)
    .map(([bone, share]) => ({ bone, share, rest: bone.quaternion.clone() }));

  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane();
  const headPos = new THREE.Vector3();
  const target = new THREE.Vector3();
  const normal = new THREE.Vector3();
  let yaw = 0;
  let pitch = 0;

  function lookAngles() {
    const card = getCard();
    if (!card || card.getClientRects().length === 0) return [0, 0];

    const c = card.getBoundingClientRect();
    const v = canvas.getBoundingClientRect();
    const pointer = new THREE.Vector2(
      ((c.left + c.width / 2 - v.left) / v.width) * 2 - 1,
      -((c.top + c.height / 2 - v.top) / v.height) * 2 + 1,
    );

    // Treat the card as floating one body height in front of the head
    head.getWorldPosition(headPos);
    camera.getWorldDirection(normal).negate();
    plane.setFromNormalAndCoplanarPoint(normal, headPos.clone().addScaledVector(normal, height));
    raycaster.setFromCamera(pointer, camera);
    if (!raycaster.ray.intersectPlane(plane, target)) return [0, 0];

    const d = target.sub(headPos);
    return [
      THREE.MathUtils.clamp(Math.atan2(d.x, d.z), -1.1, 1.1),
      THREE.MathUtils.clamp(-Math.atan2(d.y, Math.hypot(d.x, d.z)), -0.5, 0.5),
    ];
  }

  function update(delta) {
    const [wantYaw, wantPitch] = lookAngles();
    yaw = THREE.MathUtils.damp(yaw, wantYaw, 5, delta);
    pitch = THREE.MathUtils.damp(pitch, wantPitch, 5, delta);

    for (const { bone, rest } of bones) bone.quaternion.copy(rest);

    // Rotate in world space, so the rig's local bone axes don't matter
    for (const { bone, share } of bones) {
      bone.parent.updateWorldMatrix(true, false);
      const parent = bone.parent.getWorldQuaternion(new THREE.Quaternion());
      const turn = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(pitch * share, yaw * share, 0, 'YXZ'),
      );
      bone.quaternion.premultiply(parent).premultiply(turn).premultiply(parent.invert());
    }

  }

  return { update };
}
