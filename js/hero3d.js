/* ============================================================
   GODPVR — 3D Hero Scene (Three.js r128)
   Floating capsules + juice orbs + leaf particles,
   mouse parallax + scroll-driven camera (igloo-style feel)
   ============================================================ */
(function () {
  const mount = document.getElementById("hero3d");
  if (!mount || typeof THREE === "undefined") return;

  /* lighter scene on phones / touch devices */
  const MOBILE = innerWidth < 760 || matchMedia("(pointer:coarse)").matches;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x06090f, 0.055);

  const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 100);
  camera.position.set(0, 0.2, 9);

  const renderer = new THREE.WebGLRenderer({ antialias: !MOBILE, alpha: true });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, MOBILE ? 1.5 : 2));
  mount.appendChild(renderer.domElement);

  /* ---------- lights ---------- */
  scene.add(new THREE.AmbientLight(0x223344, 1.1));
  const keyL = new THREE.PointLight(0x39e09b, 1.6, 40); keyL.position.set(6, 5, 6); scene.add(keyL);
  const goldL = new THREE.PointLight(0xffd166, 1.1, 35); goldL.position.set(-6, -3, 4); scene.add(goldL);
  const iceL = new THREE.PointLight(0x6ee7ff, 0.9, 30); iceL.position.set(0, 6, -6); scene.add(iceL);

  /* ---------- materials ---------- */
  const matGreen = new THREE.MeshStandardMaterial({ color: 0x123528, roughness: .25, metalness: .55, emissive: 0x0c5c3c, emissiveIntensity: .45 });
  const matGold = new THREE.MeshStandardMaterial({ color: 0x4a3508, roughness: .3, metalness: .7, emissive: 0x8a6a14, emissiveIntensity: .4 });
  const matIce = new THREE.MeshStandardMaterial({ color: 0x10242e, roughness: .15, metalness: .6, emissive: 0x16505e, emissiveIntensity: .5 });
  const matGlass = new THREE.MeshStandardMaterial({ color: 0x39e09b, roughness: .1, metalness: .2, transparent: true, opacity: .16 });

  /* ---------- capsule builder (r128 has no CapsuleGeometry) ---------- */
  function makeCapsule(r, len, mat1, mat2) {
    const g = new THREE.Group();
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 24, 1, true), mat1);
    const top = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat2);
    top.position.y = len / 2;
    const bot = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat1);
    bot.position.y = -len / 2;
    const half = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.002, r * 1.002, len / 2, 24, 1, true), mat2);
    half.position.y = len / 4;
    g.add(cyl, half, top, bot);
    return g;
  }

  /* ---------- floating objects ---------- */
  const floaters = new THREE.Group();
  const rng = (a, b) => a + Math.random() * (b - a);

  const N_CAPS = MOBILE ? 5 : 9, N_ORBS = MOBILE ? 4 : 7, N_LEAF = MOBILE ? 5 : 10;
  for (let i = 0; i < N_CAPS; i++) {
    const cap = makeCapsule(rng(.16, .3), rng(.5, .9), i % 2 ? matGreen : matIce, matGold);
    cap.position.set(rng(-7, 7), rng(-3.4, 3.6), rng(-6, 2));
    cap.rotation.set(rng(0, 3), rng(0, 3), rng(0, 3));
    cap.userData = { rs: rng(.15, .5), fs: rng(.4, 1), fa: rng(.15, .4), y0: cap.position.y, ph: rng(0, 6.3) };
    floaters.add(cap);
  }
  for (let i = 0; i < N_ORBS; i++) {
    const orb = new THREE.Mesh(new THREE.SphereGeometry(rng(.12, .34), 28, 22), i % 2 ? matGold : matGreen);
    orb.position.set(rng(-8, 8), rng(-3.5, 3.8), rng(-7, 1.5));
    orb.userData = { rs: rng(.1, .3), fs: rng(.3, .9), fa: rng(.2, .5), y0: orb.position.y, ph: rng(0, 6.3) };
    floaters.add(orb);
  }
  /* leaf-like flat shapes */
  for (let i = 0; i < N_LEAF; i++) {
    const leaf = new THREE.Mesh(new THREE.CircleGeometry(rng(.09, .2), 3), matGlass);
    leaf.position.set(rng(-9, 9), rng(-4, 4), rng(-8, 1));
    leaf.rotation.set(rng(0, 3), rng(0, 3), rng(0, 3));
    leaf.userData = { rs: rng(.4, 1), fs: rng(.5, 1.1), fa: rng(.3, .7), y0: leaf.position.y, ph: rng(0, 6.3) };
    floaters.add(leaf);
  }
  scene.add(floaters);

  /* ---------- hero centerpiece: glowing icosa + ring ---------- */
  const core = new THREE.Group();
  const icosa = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.5, 0),
    new THREE.MeshStandardMaterial({ color: 0x0c1a14, roughness: .2, metalness: .75, emissive: 0x39e09b, emissiveIntensity: .22, flatShading: true })
  );
  const wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.85, 1),
    new THREE.MeshBasicMaterial({ color: 0x39e09b, wireframe: true, transparent: true, opacity: .14 })
  );
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(2.6, .03, 14, 80),
    new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: .35 })
  );
  ring.rotation.x = Math.PI / 2.25;
  const ring2 = ring.clone(); ring2.scale.setScalar(1.22); ring2.material = new THREE.MeshBasicMaterial({ color: 0x6ee7ff, transparent: true, opacity: .18 });
  core.add(icosa, wire, ring, ring2);
  scene.add(core);

  /* responsive placement: keep centerpiece visible on portrait screens */
  let lookX = 1.1;
  function placeCore() {
    const a = innerWidth / innerHeight;
    if (a < 0.8) {        /* phones portrait */
      core.position.set(0, 1.9, -0.5); core.scale.setScalar(0.68); lookX = 0;
    } else if (a < 1.25) { /* tablets / small landscape */
      core.position.set(1.7, 0.5, 0.8); core.scale.setScalar(0.85); lookX = 0.6;
    } else {               /* desktop */
      core.position.set(2.9, 0.1, 1.5); core.scale.setScalar(1); lookX = 1.1;
    }
  }
  placeCore();

  /* ---------- particles ---------- */
  const N = MOBILE ? 550 : 1400;
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = rng(-16, 16); pos[i * 3 + 1] = rng(-9, 9); pos[i * 3 + 2] = rng(-12, 4);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x6ee7ff, size: .025, transparent: true, opacity: .65 }));
  scene.add(pts);
  const pts2 = new THREE.Points(pGeo.clone(), new THREE.PointsMaterial({ color: 0x39e09b, size: .04, transparent: true, opacity: .35 }));
  pts2.rotation.z = 1.3; scene.add(pts2);

  /* ---------- interaction ---------- */
  let mx = 0, my = 0, smx = 0, smy = 0;
  addEventListener("mousemove", e => {
    mx = (e.clientX / innerWidth - .5) * 2;
    my = (e.clientY / innerHeight - .5) * 2;
  }, { passive: true });

  let scrollP = 0;
  addEventListener("scroll", () => {
    scrollP = Math.min(1, scrollY / innerHeight);
  }, { passive: true });

  addEventListener("resize", () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    placeCore();
  });

  /* ---------- loop ---------- */
  const clock = new THREE.Clock();
  let raf;
  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    smx += (mx - smx) * .04; smy += (my - smy) * .04;

    core.rotation.y = t * .25 + smx * .35;
    core.rotation.x = Math.sin(t * .3) * .12 + smy * .22;
    wire.rotation.y = -t * .18; wire.rotation.z = t * .1;
    ring.rotation.z = t * .3; ring2.rotation.z = -t * .22;
    icosa.scale.setScalar(1 + Math.sin(t * 1.4) * .025);

    floaters.children.forEach(o => {
      const u = o.userData;
      o.rotation.x += u.rs * .004; o.rotation.y += u.rs * .006;
      o.position.y = u.y0 + Math.sin(t * u.fs + u.ph) * u.fa;
    });

    pts.rotation.y = t * .015 + smx * .04;
    pts2.rotation.y = -t * .01;

    /* scroll-driven dolly + drift (igloo feel) */
    camera.position.z = 9 - scrollP * 2.6;
    camera.position.y = .2 + scrollP * 1.4 + smy * -.25;
    camera.position.x = smx * .55;
    camera.lookAt(lookX, 0, 0);

    keyL.intensity = 1.6 + Math.sin(t * 2) * .25;

    renderer.render(scene, camera);
  }
  animate();

  /* pause when tab hidden */
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf); else animate();
  });
})();
