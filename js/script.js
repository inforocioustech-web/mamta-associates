
// =========================================
// MAMTA ASSOCIATES — INTERACTIONS & ANIMATIONS
// =========================================

document.addEventListener("DOMContentLoaded", () => {

  // Register GSAP ScrollTrigger
  if (typeof gsap !== "undefined") {

    gsap.registerPlugin(ScrollTrigger);

    // HERO ENTRANCE ANIMATION
    const heroTimeline = gsap.timeline({
      defaults: {
        ease: "power3.out"
      }
    });

    heroTimeline
      .from(".site-header", {
        y: -30,
        opacity: 0,
        duration: 1
      })
      .from(".hero-eyebrow", {
        y: 20,
        opacity: 0,
        duration: 0.7
      }, "-=0.5")
      .from(".hero h1", {
        y: 80,
        opacity: 0,
        duration: 1.2
      }, "-=0.3")
      .from(".hero-bottom > *", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2
      }, "-=0.5")
      .from(".hero-image", {
        clipPath: "inset(15% 0 15% 0)",
        opacity: 0,
        duration: 1.4
      }, "-=0.4");

    // INTRO SECTION REVEAL
    gsap.from(".intro-content", {
      scrollTrigger: {
        trigger: ".intro",
        start: "top 75%"
      },
      y: 80,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out"
    });

    // FEATURED PROJECT REVEAL
    gsap.from(".project-card", {
      scrollTrigger: {
        trigger: ".featured-project",
        start: "top 70%"
      },
      y: 80,
      opacity: 0,
      duration: 1.1,
      ease: "power3.out"
    });

    // SERVICES REVEAL
    gsap.from(".services-content", {
      scrollTrigger: {
        trigger: ".services",
        start: "top 75%"
      },
      y: 70,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });

    // STAGGERED SERVICE ITEMS
    gsap.from(".service-item", {
      scrollTrigger: {
        trigger: ".service-list",
        start: "top 80%"
      },
      x: -40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power2.out"
    });

    // CLOSING SECTION REVEAL
    gsap.from(".closing-content > *", {
      scrollTrigger: {
        trigger: ".closing-section",
        start: "top 75%"
      },
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out"
    });

  }

  // MOBILE MENU
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");

  if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

      const isOpen = navigation.classList.toggle("nav-open");

      menuButton.setAttribute("aria-expanded", isOpen);

    });

  }

});

/* ==========================================
   MAMTA ASSOCIATES - 3D BUILDING ANIMATION
   5 Second Architectural Construction
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const canvas = document.getElementById("architectureCanvas");

    if (!canvas || typeof THREE === "undefined") {
        console.error("Three.js or architecture canvas not found.");
        return;
    }

    // SCENE
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#eae6dc");

    // CAMERA
    const camera = new THREE.PerspectiveCamera(
        35,
        canvas.clientWidth / canvas.clientHeight,
        0.1,
        100
    );

    camera.position.set(9, 7, 11);
    camera.lookAt(0, 1.5, 0);

    // RENDERER
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: false
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    // LIGHTING
    const ambientLight = new THREE.HemisphereLight(
        "#ffffff",
        "#b6a991",
        1.8
    );
    scene.add(ambientLight);

    const sunlight = new THREE.DirectionalLight("#fff5df", 3);
    sunlight.position.set(5, 10, 7);
    sunlight.castShadow = true;
    sunlight.shadow.mapSize.set(2048, 2048);
    scene.add(sunlight);

    const fillLight = new THREE.DirectionalLight("#ffffff", 1.1);
    fillLight.position.set(-7, 5, -5);
    scene.add(fillLight);

    // MATERIALS
    const materials = {
        concrete: new THREE.MeshStandardMaterial({
            color: "#d8d0c0",
            roughness: 0.85
        }),

        wall: new THREE.MeshStandardMaterial({
            color: "#eee9df",
            roughness: 0.8
        }),

        stone: new THREE.MeshStandardMaterial({
            color: "#b9ad98",
            roughness: 0.9
        }),

        glass: new THREE.MeshPhysicalMaterial({
            color: "#9aafa9",
            metalness: 0.25,
            roughness: 0.18,
            transparent: true,
            opacity: 0.78
        }),

        dark: new THREE.MeshStandardMaterial({
            color: "#716e63",
            roughness: 0.55
        }),

        wood: new THREE.MeshStandardMaterial({
            color: "#a98b68",
            roughness: 0.8
        })
    };

    // GROUND
    const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(200, 200),
        new THREE.MeshStandardMaterial({
            color: "#eae6dc",
            roughness: 1
        })
    );

    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.12;
    ground.receiveShadow = true;
    scene.add(ground);

    // BUILDING GROUP
    const building = new THREE.Group();
    scene.add(building);

    const animatedParts = [];

    // CREATE 3D BUILDING COMPONENTS
    function addPart(width, height, depth, x, y, z, material, delay) {

        const geometry = new THREE.BoxGeometry(width, height, depth);
        const mesh = new THREE.Mesh(geometry, material);

        mesh.position.set(x, y - 1.8, z);
        mesh.scale.set(0.001, 0.001, 0.001);

        mesh.castShadow = true;
        mesh.receiveShadow = true;

        building.add(mesh);

        animatedParts.push({
            mesh: mesh,
            x: x,
            y: y,
            z: z,
            delay: delay,
            duration: 0.85
        });

        return mesh;
    }

    // BLUEPRINT WIREFRAME
    const blueprintGeometry = new THREE.EdgesGeometry(
        new THREE.BoxGeometry(6.8, 3.5, 5.2)
    );

    const blueprintMaterial = new THREE.LineBasicMaterial({
        color: "#a99570",
        transparent: true,
        opacity: 0.85
    });

    const blueprint = new THREE.LineSegments(
        blueprintGeometry,
        blueprintMaterial
    );

    blueprint.position.set(0, 2.0, 0);
    building.add(blueprint);

    // 1. FOUNDATION
    addPart(7, 0.22, 5.5, 0, 0.12, 0, materials.stone, 0.2);
    addPart(6.5, 0.18, 5, 0, 0.32, 0, materials.concrete, 0.55);

    // 2. MAIN WALLS
    addPart(3.3, 2.7, 0.2, -1.65, 1.75, 2.15, materials.wall, 1.0);
    addPart(0.2, 2.7, 4.3, -3.2, 1.75, 0, materials.wall, 1.15);
    addPart(0.2, 2.7, 4.3, 3.2, 1.75, 0, materials.wall, 1.35);
    addPart(6.4, 0.2, 0.2, 0, 3.0, 2.15, materials.stone, 1.45);

    // 3. PILLARS
    addPart(0.24, 2.7, 0.24, -2.7, 1.75, 2.1, materials.stone, 1.65);
    addPart(0.24, 2.7, 0.24, 2.7, 1.75, 2.1, materials.stone, 1.8);
    addPart(0.24, 2.7, 0.24, 0, 1.75, 2.1, materials.wall, 1.95);

    // 4. GLASS FACADE
    addPart(2.0, 2.25, 0.09, -1.4, 1.75, 2.05, materials.glass, 2.15);
    addPart(2.0, 2.25, 0.09, 1.4, 1.75, 2.05, materials.glass, 2.35);

    // GLASS DIVIDERS
    addPart(0.07, 2.3, 0.12, -2.4, 1.75, 2.0, materials.dark, 2.5);
    addPart(0.07, 2.3, 0.12, -0.4, 1.75, 2.0, materials.dark, 2.6);
    addPart(0.07, 2.3, 0.12, 0.5, 1.75, 2.0, materials.dark, 2.7);
    addPart(0.07, 2.3, 0.12, 2.5, 1.75, 2.0, materials.dark, 2.8);

    // 5. UPPER ARCHITECTURAL VOLUME
    addPart(3.8, 1.15, 3.5, -1.1, 3.55, -0.45, materials.wall, 2.9);
    addPart(3.9, 0.12, 3.6, -1.1, 4.18, -0.45, materials.stone, 3.1);

    // UPPER WINDOWS
    addPart(2.6, 0.75, 0.08, -1.1, 3.55, 1.33, materials.glass, 3.35);
    addPart(0.06, 0.8, 0.1, -1.1, 3.55, 1.3, materials.dark, 3.5);

    // 6. ROOF
    addPart(7.2, 0.2, 5.7, 0, 4.35, -0.1, materials.concrete, 3.7);

    // 7. ENTRANCE STEPS
    addPart(2.5, 0.16, 0.7, 0, 0.28, 2.85, materials.stone, 3.9);
    addPart(2.1, 0.16, 0.55, 0, 0.18, 3.35, materials.concrete, 4.05);

    // ANIMATION
    const clock = new THREE.Clock();

    function easeOut(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    function animate() {
        requestAnimationFrame(animate);

        const elapsed = clock.getElapsedTime();

        animatedParts.forEach(function (part) {

            const progress = Math.max(
                0,
                Math.min(1, (elapsed - part.delay) / part.duration)
            );

            const eased = easeOut(progress);

            part.mesh.scale.set(
                eased,
                eased,
                eased
            );

            part.mesh.position.set(
                part.x,
                part.y - 1.8 * (1 - eased),
                part.z
            );

        });

        // Blueprint fades as the building is constructed
        blueprintMaterial.opacity = Math.max(
            0,
            0.85 - Math.max(0, elapsed - 1.1) * 0.65
        );

        blueprint.visible = blueprintMaterial.opacity > 0.01;

        // Gentle camera movement
        if (elapsed < 5) {
            camera.position.x = 9 - elapsed * 0.25;
            camera.lookAt(0, 1.5, 0);
        }

        renderer.render(scene, camera);
    }

    animate();

    // RESPONSIVE CANVAS
    window.addEventListener("resize", function () {

        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    });

});
