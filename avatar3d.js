import * as THREE from './vendor/three.module.js';
import { createAvatar } from './avatar.js';

const mount = document.querySelector('.digital-person');

if (mount) {
  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(29, 480 / 720, 0.1, 100);
    camera.position.set(0, 0, 9.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(340, 510, false);
    mount.append(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xbde9ff, 0x15162f, 2.1));
    const key = new THREE.DirectionalLight(0xffffff, 3.8);
    key.position.set(-2, 4, 5);
    scene.add(key);
    const pink = new THREE.PointLight(0xff65d5, 26, 8);
    pink.position.set(2, 1.7, -1);
    scene.add(pink);
    const teal = new THREE.PointLight(0x58f6e1, 20, 7);
    teal.position.set(-2, -0.1, 2);
    scene.add(teal);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(0.65, 32),
      new THREE.MeshBasicMaterial({ color: 0x79aaff, transparent: true, opacity: 0.22, depthWrite: false }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.92;
    scene.add(floor);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.012, 8, 56),
      new THREE.MeshBasicMaterial({ color: 0x7cf5ed, transparent: true, opacity: 0.55 }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -1.9;
    scene.add(ring);

    const getCard = () => {
      if (!document.body.classList.contains('exploring') || document.querySelector('#detail')?.open) return null;
      const card = document.querySelector('.network-preview .network-card.active');
      return card?.getClientRects().length ? card : null;
    };

    let avatar = null;
    createAvatar({
      scene,
      camera,
      canvas: renderer.domElement,
      getCard,
      url: './avatar.glb',
      feet: new THREE.Vector3(0, -1.9, 0),
      height: 3.7,
    }).then(controller => { avatar = controller; })
      .catch(error => console.error('Failed to load avatar/model.glb:', error));

    const clock = new THREE.Clock();
    let running = true;
    const tick = () => {
      if (!running) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      avatar?.update(delta);
      if (document.body.classList.contains('exploring')) renderer.render(scene, camera);
      requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('pagehide', () => { running = false; renderer.dispose(); }, { once: true });
  } catch (error) {
    console.error('3D avatar scene could not start:', error);
  }
}
