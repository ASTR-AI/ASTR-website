/**
 * ASTR AI — Hardware & Infrastructure Interactive Engine
 * Turnkey Facility Deployments, 3D Isometric Viewport, Live Engineering Simulators
 */

export function initHeroConsole() {
  // --- 5 Solutions Data with Detailed Telemetry & 3D Hotspots ---
  const solutions = [
    {
      tag: 'Computing Infrastructure',
      title: 'High-Performance Workstations & Servers',
      desc: 'Enterprise GPU clusters (H100, A100, L40S), high-throughput engineering workstations, and full-campus Wi-Fi 6 mesh built for deep learning and 3D simulation.',
      img: '/Pictures/hardware/core-infra.png',
      badge: 'Turnkey On-Site Deployment',
      jumpAnchor: '#compute',
      bullets: [
        {
          label: 'Engineering Workstations',
          text: 'Dual-display desktop workstations with multi-core CPUs and dedicated AI acceleration.',
          metric: 'Dual 4K · 64GB',
          cameraYaw: 0.72,
        },
        {
          label: 'Enterprise GPU Server Racks',
          text: 'High-density 42U rack enclosures housing H100, A100, and L40S PCIe server nodes.',
          metric: '400 TFLOPS',
          cameraYaw: 0.85,
        },
        {
          label: 'Campus Mesh Wi-Fi & Routing',
          text: 'Zero-deadzone Wi-Fi 6 roaming paired with enterprise structured fiber spine switching.',
          metric: '10 GbE Spine',
          cameraYaw: 0.60,
        },
      ],
      hotspots: [
        {
          id: 'gpu',
          name: '4x NVIDIA GPU AI Blade (H100/A100)',
          tag: 'AI COMPUTE NODE',
          desc: 'Local AI graphics accelerators to train and serve deep-learning models without renting cloud servers.',
          metric: '400 TFLOPS',
          color: '#10b981',
          x: 48,
          y: -36,
          z: 0,
        },
        {
          id: 'optical',
          name: '10 GbE High-Speed Routing Switch',
          tag: 'FIBER SPINE',
          desc: 'Fast 10 Gbps structured fiber trunk connecting all engineering desktops with zero latency.',
          metric: '10 Gbps',
          color: '#38bdf8',
          x: 48,
          y: -10,
          z: 0,
        },
        {
          id: 'nas',
          name: 'Fast NVMe Storage & Liquid Cooling',
          tag: 'CENTRAL STORAGE',
          desc: 'Central team storage with silent liquid cooling to keep high-speed drives running cold.',
          metric: '128 TB NVMe',
          color: '#818cf8',
          x: 48,
          y: 16,
          z: 0,
        },
        {
          id: 'ups',
          name: 'Dual Backup Battery Power',
          tag: 'BACKUP POWER',
          desc: 'Uninterruptible battery power ensures servers and network stay online during blackouts.',
          metric: 'Dual 3kVA',
          color: '#f59e0b',
          x: 48,
          y: 44,
          z: 0,
        },
      ],
    },
    {
      tag: 'Displays and Wayfinding',
      title: 'Seamless LED Video Walls & Touch Kiosks',
      desc: 'Daylight-visible seamless video walls for auditoriums, paired with interactive steel touchscreen kiosks for guest wayfinding and lobby check-in.',
      img: '/Pictures/hardware/led-walls.png',
      badge: 'Daylight Readable 5000 Nits',
      jumpAnchor: '#visual-command',
      bullets: [
        {
          label: 'Curved Modular Video Wall',
          text: 'Custom curved or flat auditorium display arrays with zero visible seam lines.',
          metric: '5000 Nits',
          cameraYaw: 0.35,
        },
        {
          label: 'Interactive Touch Kiosks',
          text: 'Commercial steel touchscreen stands with anti-glare glass for maps and check-ins.',
          metric: '4K Multi-Touch',
          cameraYaw: 0.95,
        },
        {
          label: '24/7 Enterprise Reliability',
          text: '100,000+ hour operational lifespan with redundant power modules and diagnostics.',
          metric: '100k Hours',
          cameraYaw: 0.55,
        },
      ],
      hotspots: [
        {
          id: 'led',
          name: 'Seamless Modular LED Panel Array',
          tag: 'DAYLIGHT DISPLAY',
          desc: 'Sunlight-readable LED screen panels that lock together with no visible border seams.',
          metric: '5000 Nits',
          color: '#e6cd99',
          x: 0,
          y: -15,
          z: 40,
        },
        {
          id: 'kiosk',
          name: 'Commercial Interactive Touch Kiosk',
          tag: 'TOUCH TERMINAL',
          desc: 'Durable steel touchscreen stand with scratch-proof glass for maps and check-ins.',
          metric: '4K Multi-Touch',
          color: '#38bdf8',
          x: 62,
          y: 18,
          z: -20,
        },
      ],
    },
    {
      tag: 'Acoustic and Operations Hubs',
      title: 'Smart Meeting Rooms & 24/7 Control Hubs',
      desc: 'Single-touch Zoom and Teams conference rooms, grand auditorium acoustic sound systems, and multi-monitor operations walls with CCTV surveillance feeds.',
      img: '/Pictures/hardware/control-centre.png',
      badge: 'Mission Critical 24/7 Operations',
      jumpAnchor: '#command-control',
      bullets: [
        {
          label: 'Curved Operations Matrix Wall',
          text: 'Multi-screen video wall matrix for 24/7 CCTV security surveillance and emergency monitoring.',
          metric: '12-Feed Matrix',
          cameraYaw: 0.45,
        },
        {
          label: 'Auto-Framing 4K PTZ Camera',
          text: 'AI camera dynamically frames active speakers with zero camera operator needed.',
          metric: '4K AI PTZ',
          cameraYaw: 0.85,
        },
        {
          label: 'Beamforming Acoustic Ceiling Mic',
          text: 'Even hall auditorium acoustic coverage with real-time room echo and noise cancellation.',
          metric: 'Echo Cancel',
          cameraYaw: 0.62,
        },
      ],
      hotspots: [
        {
          id: 'matrix',
          name: 'Curved CCTV Surveillance & Operations Wall',
          tag: '24/7 MONITORING',
          desc: 'Multi-screen display wall for security cameras, building alarms, and live data.',
          metric: '12-Feed Matrix',
          color: '#38bdf8',
          x: 0,
          y: -22,
          z: 15,
        },
        {
          id: 'speaker',
          name: 'Auto-Tracking Conference AV Pod',
          tag: 'SPEAKER TRACKING',
          desc: 'Camera turns to whoever is speaking while ceiling mics cancel out room echo and noise.',
          metric: '4K AI Camera',
          color: '#10b981',
          x: 0,
          y: 35,
          z: 22,
        },
      ],
    },
    {
      tag: 'Smart Learning Technology',
      title: 'Interactive 4K Digital Classrooms',
      desc: 'Anti-glare touch whiteboards that feel natural to write on, one-tap wireless student screen casting from any device, and smart cameras that record lessons automatically.',
      img: '/Pictures/hardware/smart-classroom.png',
      badge: 'Hybrid and Cloud Ready',
      jumpAnchor: '#education',
      bullets: [
        {
          label: '85" 4K Interactive Whiteboard',
          text: 'Anti-glare touch board with 1ms latency stylus feel and instant PDF class note export.',
          metric: '85" 4K · 1ms',
          cameraYaw: 0.38,
        },
        {
          label: 'One-Tap Wireless Screen Casting',
          text: 'One-click screen mirror from laptops or tablets with zero app installation needed.',
          metric: 'AirPlay / Miracast',
          cameraYaw: 0.70,
        },
        {
          label: 'AI Auto-Tracking PTZ Lecture Camera',
          text: 'PTZ cameras track the teacher across the classroom for hybrid and remote learners.',
          metric: 'Auto-PTZ AI',
          cameraYaw: 1.05,
        },
      ],
      hotspots: [
        {
          id: 'board',
          name: '4K Interactive Touch Board',
          tag: 'DIGITAL BOARD',
          desc: 'Smooth pen-on-paper feel with zero lag and one-click PDF class export.',
          metric: '85" 4K UHD',
          color: '#e6cd99',
          x: 0,
          y: -15,
          z: 15,
        },
        {
          id: 'lecture_cam',
          name: 'Smart Teacher-Tracking Camera',
          tag: 'AUTO-RECORDING',
          desc: 'Follows the teacher across the classroom and records clear lessons automatically.',
          metric: 'Auto-PTZ AI',
          color: '#10b981',
          x: 58,
          y: 18,
          z: -22,
        },
      ],
    },
    {
      tag: 'Drone and Robotics Facilities',
      title: 'Turnkey Drone Arenas & Robotics Labs',
      desc: 'Indoor flight safety net cages with training quadcopters, paired with student robotics workbenches, Arduino and Raspberry Pi kits, and 3-year lesson plans.',
      img: '/Pictures/hardware/robotics-lab.png',
      badge: 'DGCA and STEM Aligned',
      jumpAnchor: '#laboratories',
      bullets: [
        {
          label: 'Enclosed Indoor Flight Arena',
          text: 'Heavy-duty impact safety netting enclosure for crash-safe drone pilot training.',
          metric: 'Netted Arena',
          cameraYaw: 0.45,
        },
        {
          label: 'Autonomous Vision Robot Kits',
          text: '6-Axis programmable arms, autonomous rovers, and Raspberry Pi AI vision sensors.',
          metric: '6-Axis & Vision',
          cameraYaw: 0.82,
        },
        {
          label: 'STEM Robotics Curriculum',
          text: 'Step-by-step teacher guides, DGCA-aligned drone coursework, and hands-on project labs.',
          metric: '3-Year Syllabi',
          cameraYaw: 0.60,
        },
      ],
      hotspots: [
        {
          id: 'cage',
          name: 'Indoor Protective Flight Cage',
          tag: 'SAFETY CAGE',
          desc: 'Heavy-duty safety netting enclosure allows students to learn drone piloting safely.',
          metric: 'Netted Arena',
          color: '#e6cd99',
          x: 0,
          y: -30,
          z: 0,
        },
        {
          id: 'drone',
          name: 'Training Quadcopter with Guards',
          tag: 'TRAINING DRONE',
          desc: 'Equipped with propeller guards, auto-hover hold, and PC flight simulators.',
          metric: 'Guarded Drone',
          color: '#10b981',
          x: 0,
          y: 6,
          z: 0,
        },
        {
          id: 'robot_arm',
          name: '6-Axis Robotics Workbench',
          tag: 'ROBOTICS BENCH',
          desc: 'Anti-static worktables with programmable robotic arms and safe soldering exhaust.',
          metric: '6-Axis Arm',
          color: '#38bdf8',
          x: 64,
          y: 18,
          z: -20,
        },
      ],
    },
  ];

  // --- DOM Elements ---
  const pills = document.querySelectorAll('.hero-console-pill');
  const tagEl = document.getElementById('heroConsoleTag');
  const titleEl = document.getElementById('heroConsoleTitle');
  const descEl = document.getElementById('heroConsoleDesc');
  const imgEl = document.getElementById('heroConsoleImg');
  const badgeEl = document.getElementById('heroConsoleBadge');
  const jumpBtn = document.getElementById('heroConsoleJumpBtn');
  const bulletsContainer = document.getElementById('heroConsoleBullets');

  const storyProgressBadge = document.getElementById('storyProgressBadge');
  const storySegmentBars = document.getElementById('storySegmentBars');
  const storyPrevBtn = document.getElementById('storyPrevBtn');
  const storyNextBtn = document.getElementById('storyNextBtn');
  const hardwareStageContainer = document.getElementById('hardwareStageContainer');

  const hero3DViewport = document.getElementById('hero3DViewport');
  const heroPhotoViewport = document.getElementById('heroPhotoViewport');
  const viewMode3DBtn = document.getElementById('viewMode3DBtn');
  const viewModePhotoBtn = document.getElementById('viewModePhotoBtn');
  const resetOrbitBtn = document.getElementById('resetOrbitBtn');
  const canvasModeLabel = document.getElementById('canvasModeLabel');

  const drawerIndicator = document.getElementById('drawerIndicator');
  const drawerTitle = document.getElementById('drawerTitle');
  const drawerTag = document.getElementById('drawerTag');
  const drawerDesc = document.getElementById('drawerDesc');
  const drawerMetric = document.getElementById('drawerMetric');

  const canvas = document.getElementById('hardwareIsometricCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let currentIndex = 0;
  let activeStepIndex = 0;
  let isUserInteracting = false;
  let autoplayTimer = null;

  // --- GSAP Vector CAD Morphing State ---
  let morphState = {
    progress: 1, // 0 to 1 during transition
    fromIndex: 0,
    toIndex: 0,
  };

  // --- 3D Isometric Engine State ---
  let angleX = -0.42;
  let angleY = 0.65;
  let targetAngleX = -0.42;
  let targetAngleY = 0.65;
  let isDragging = false;
  let prevMouseX = 0;
  let prevMouseY = 0;
  let tick = 0;
  let activeHotspot = null;
  let hoveredHotspot = null;
  let currentPillarHotspots = solutions[0].hotspots;
  let isRunning = true;

  // Resize Canvas with DPR for crisp retina lines
  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // 3D Isometric projection
  function project(x, y, z, cx, cy) {
    // Rotate Y (yaw)
    const cosY = Math.cos(angleY);
    const sinY = Math.sin(angleY);
    const x1 = x * cosY - z * sinY;
    const z1 = z * cosY + x * sinY;

    // Rotate X (pitch)
    const cosX = Math.cos(angleX);
    const sinX = Math.sin(angleX);
    const y2 = y * cosX - z1 * sinX;
    const z2 = z1 * cosX + y * sinX;

    // Perspective scaling
    const fov = 320;
    const scale = fov / (fov + z2);
    return {
      x: cx + x1 * scale,
      y: cy + y2 * scale,
      z: z2,
      scale: scale,
    };
  }

  // Draw 3D Box Wireframe / Faces
  function drawBox(
    cx,
    cy,
    bx,
    by,
    bz,
    w,
    h,
    d,
    strokeColor = 'rgba(230,205,153,0.4)',
    fillColor = 'rgba(230,205,153,0.04)',
    lineWidth = 1.2
  ) {
    const hw = w / 2;
    const hh = h / 2;
    const hd = d / 2;

    const p = [
      project(bx - hw, by - hh, bz - hd, cx, cy),
      project(bx + hw, by - hh, bz - hd, cx, cy),
      project(bx + hw, by + hh, bz - hd, cx, cy),
      project(bx - hw, by + hh, bz - hd, cx, cy),
      project(bx - hw, by - hh, bz + hd, cx, cy),
      project(bx + hw, by - hh, bz + hd, cx, cy),
      project(bx + hw, by + hh, bz + hd, cx, cy),
      project(bx - hw, by + hh, bz + hd, cx, cy),
    ];

    // Faces to shade
    if (fillColor && fillColor !== 'transparent') {
      const faces = [
        [0, 1, 2, 3], // Front
        [4, 5, 6, 7], // Back
        [0, 1, 5, 4], // Top
        [2, 3, 7, 6], // Bottom
        [0, 3, 7, 4], // Left
        [1, 2, 6, 5], // Right
      ];

      ctx.fillStyle = fillColor;
      faces.forEach((f) => {
        ctx.beginPath();
        ctx.moveTo(p[f[0]].x, p[f[0]].y);
        ctx.lineTo(p[f[1]].x, p[f[1]].y);
        ctx.lineTo(p[f[2]].x, p[f[2]].y);
        ctx.lineTo(p[f[3]].x, p[f[3]].y);
        ctx.closePath();
        ctx.fill();
      });
    }

    // Wireframe edges
    if (strokeColor && strokeColor !== 'transparent') {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = lineWidth;
      const edges = [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 4],
        [0, 4],
        [1, 5],
        [2, 6],
        [3, 7],
      ];
      edges.forEach(([i, j]) => {
        ctx.beginPath();
        ctx.moveTo(p[i].x, p[i].y);
        ctx.lineTo(p[j].x, p[j].y);
        ctx.stroke();
      });
    }

    return p;
  }

  // Draw 3D floor grid with radial pulse
  function drawFloorGrid(cx, cy) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;

    for (let i = -140; i <= 140; i += 35) {
      const p1 = project(i, 80, -140, cx, cy);
      const p2 = project(i, 80, 140, cx, cy);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();

      const p3 = project(-140, 80, i, cx, cy);
      const p4 = project(140, 80, i, cx, cy);
      ctx.beginPath();
      ctx.moveTo(p3.x, p3.y);
      ctx.lineTo(p4.x, p4.y);
      ctx.stroke();
    }

    // Expanding radar pulse ring
    const pulseR = (tick * 15) % 130;
    ctx.strokeStyle = `rgba(230, 205, 153, ${Math.max(0, 0.25 - pulseR / 130)})`;
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2; a += 0.2) {
      const px = Math.cos(a) * pulseR;
      const pz = Math.sin(a) * pulseR;
      const pt = project(px, 80, pz, cx, cy);
      if (a === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.closePath();
    ctx.stroke();
  }

  // --- MODEL 0: 42U AI SERVER RACK & OPTICAL SPINE ---
  function renderComputeRack(cx, cy) {
    // Main 42U Server Rack Outer Enclosure
    drawBox(
      cx,
      cy,
      0,
      0,
      0,
      92,
      148,
      92,
      'rgba(230, 205, 153, 0.45)',
      'rgba(8, 10, 14, 0.75)',
      1.5
    );

    // Top Fan Exhaust Grille with spinning cooling fan icons
    drawBox(
      cx,
      cy,
      0,
      -74,
      0,
      88,
      6,
      88,
      'rgba(230, 205, 153, 0.6)',
      'rgba(20, 25, 35, 0.8)'
    );
    const fanAngle = tick * 8;
    const f1 = project(-20, -78, 0, cx, cy);
    const f2 = project(20, -78, 0, cx, cy);
    [f1, f2].forEach((fp) => {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(fp.x, fp.y, 6 * fp.scale, 0, Math.PI * 2);
      ctx.stroke();
      // Fan blades
      ctx.beginPath();
      ctx.moveTo(fp.x, fp.y);
      ctx.lineTo(
        fp.x + Math.cos(fanAngle) * 5 * fp.scale,
        fp.y + Math.sin(fanAngle) * 5 * fp.scale
      );
      ctx.moveTo(fp.x, fp.y);
      ctx.lineTo(
        fp.x - Math.cos(fanAngle) * 5 * fp.scale,
        fp.y - Math.sin(fanAngle) * 5 * fp.scale
      );
      ctx.stroke();
    });

    // Shelf 1: 4U Deep Learning GPU Compute Blade
    drawBox(
      cx,
      cy,
      0,
      -36,
      0,
      82,
      18,
      80,
      'rgba(16, 185, 129, 0.55)',
      'rgba(16, 185, 129, 0.12)'
    );
    // 4 GPU Modules side by side
    for (let gx = -28; gx <= 28; gx += 18) {
      drawBox(
        cx,
        cy,
        gx,
        -36,
        2,
        12,
        14,
        72,
        'rgba(16, 185, 129, 0.35)',
        'rgba(16, 185, 129, 0.08)'
      );
    }

    // Shelf 2: 1U 10 GbE Optical SDN Switch
    drawBox(
      cx,
      cy,
      0,
      -10,
      0,
      82,
      10,
      80,
      'rgba(56, 189, 248, 0.6)',
      'rgba(56, 189, 248, 0.15)'
    );
    // Blinking optical port indicators
    for (let px = -30; px <= 30; px += 10) {
      const optP = project(px, -10, 42, cx, cy);
      const isFlicker = Math.sin(tick * 10 + px) > 0;
      ctx.fillStyle = isFlicker ? '#38bdf8' : 'rgba(56, 189, 248, 0.2)';
      ctx.beginPath();
      ctx.arc(optP.x, optP.y, 2 * optP.scale, 0, Math.PI * 2);
      ctx.fill();
    }

    // Shelf 3: 2U NVMe Flash Storage & Liquid Loop
    drawBox(
      cx,
      cy,
      0,
      16,
      0,
      82,
      16,
      80,
      'rgba(129, 140, 248, 0.55)',
      'rgba(129, 140, 248, 0.1)'
    );
    // Drive bays
    for (let dx = -30; dx <= 30; dx += 12) {
      drawBox(
        cx,
        cy,
        dx,
        16,
        4,
        8,
        12,
        68,
        'rgba(129, 140, 248, 0.35)',
        'rgba(129, 140, 248, 0.05)'
      );
    }

    // Shelf 4: 3U Redundant Modular UPS Array
    drawBox(
      cx,
      cy,
      0,
      46,
      0,
      84,
      22,
      82,
      'rgba(245, 158, 11, 0.55)',
      'rgba(245, 158, 11, 0.12)'
    );
    // Battery status LED bars
    const upsP1 = project(-22, 46, 42, cx, cy);
    const upsP2 = project(22, 46, 42, cx, cy);
    [upsP1, upsP2].forEach((up) => {
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(up.x - 4, up.y - 3, 8 * up.scale, 6 * up.scale);
    });

    // Optical Fiber Light Trails flowing down side cable ladder
    const pulseProgress = (tick * 1.5) % 1;
    const py = -60 + pulseProgress * 110;
    const fiberP = project(43, py, 40, cx, cy);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(fiberP.x, fiberP.y, 3 * fiberP.scale, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- MODEL 1: CURVED MODULAR LED WALL & TOUCH KIOSK ---
  function renderVideoWalls(cx, cy) {
    // Curved LED Wall - 7 Curved Facets
    const segments = 7;
    for (let i = 0; i < segments; i++) {
      const norm = i / (segments - 1) - 0.5; // -0.5 to 0.5
      const angle = norm * 1.35;
      const radius = 95;
      const px = Math.sin(angle) * radius;
      const pz = Math.cos(angle) * radius - 70;

      const isCenter = Math.abs(norm) < 0.2;
      const glow = (Math.sin(tick * 3 + i * 0.8) + 1) / 2;
      const stroke = isCenter
        ? 'rgba(230, 205, 153, 0.75)'
        : 'rgba(230, 205, 153, 0.4)';
      const fill = `rgba(230, 205, 153, ${0.06 + glow * 0.08})`;

      drawBox(cx, cy, px, -15, pz, 26, 105, 8, stroke, fill);

      // Matrix pixel gridline on panel
      const midP1 = project(px, -45, pz + 4, cx, cy);
      const midP2 = project(px, 15, pz + 4, cx, cy);
      ctx.strokeStyle = 'rgba(230, 205, 153, 0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(midP1.x, midP1.y);
      ctx.lineTo(midP2.x, midP2.y);
      ctx.stroke();
    }

    // Freestanding Touch Kiosk to the right
    drawBox(
      cx,
      cy,
      62,
      18,
      -20,
      18,
      70,
      24,
      'rgba(56, 189, 248, 0.55)',
      'rgba(10, 15, 25, 0.85)'
    );
    // Tilted interactive touch screen
    drawBox(
      cx,
      cy,
      62,
      2,
      -18,
      14,
      28,
      4,
      'rgba(56, 189, 248, 0.85)',
      'rgba(56, 189, 248, 0.25)'
    );
  }

  // --- MODEL 2: COMMAND & CONTROL HUBS ---
  function renderCommandCenter(cx, cy) {
    // Curved operator command desk base
    drawBox(
      cx,
      cy,
      0,
      36,
      15,
      120,
      24,
      60,
      'rgba(230, 205, 153, 0.4)',
      'rgba(12, 15, 20, 0.85)'
    );

    // Center Main Surveillance Screen
    drawBox(
      cx,
      cy,
      0,
      -18,
      20,
      56,
      42,
      6,
      'rgba(56, 189, 248, 0.65)',
      'rgba(56, 189, 248, 0.15)'
    );

    // Left Curved Wing Screen
    drawBox(
      cx,
      cy,
      -48,
      -16,
      8,
      42,
      36,
      6,
      'rgba(56, 189, 248, 0.5)',
      'rgba(56, 189, 248, 0.1)'
    );

    // Right Curved Wing Screen
    drawBox(
      cx,
      cy,
      48,
      -16,
      8,
      42,
      36,
      6,
      'rgba(56, 189, 248, 0.5)',
      'rgba(56, 189, 248, 0.1)'
    );

    // Overhead Auxiliary Matrix Bar
    drawBox(
      cx,
      cy,
      0,
      -48,
      12,
      110,
      14,
      6,
      'rgba(16, 185, 129, 0.5)',
      'rgba(16, 185, 129, 0.12)'
    );

    // Auto-tracking PTZ Camera pod on ceiling mount
    drawBox(
      cx,
      cy,
      0,
      -72,
      22,
      14,
      10,
      14,
      'rgba(16, 185, 129, 0.7)',
      'rgba(16, 185, 129, 0.2)'
    );
    const camP = project(0, -66, 28, cx, cy);
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(camP.x, camP.y, 3 * camP.scale, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- MODEL 3: 4K SMART CLASSROOM (CONCEPT 1: INTERACTIVE STORYTELLING & TELEMETRY) ---
  function renderSmartClassroom(cx, cy) {
    const isWbActive = activeStepIndex === 0;
    const isCastActive = activeStepIndex === 1;
    const isCamActive = activeStepIndex === 2;

    // 85-Inch Touch Interactive Whiteboard Display
    drawBox(
      cx,
      cy,
      0,
      -16,
      15,
      105,
      68,
      6,
      isWbActive ? 'rgba(230, 205, 153, 0.95)' : 'rgba(230, 205, 153, 0.65)',
      isWbActive ? 'rgba(22, 28, 40, 0.95)' : 'rgba(15, 20, 28, 0.88)',
      isWbActive ? 2.0 : 1.4
    );

    // Whiteboard Stand Legs
    drawBox(
      cx,
      cy,
      -40,
      42,
      15,
      6,
      48,
      28,
      'rgba(230, 205, 153, 0.35)',
      'rgba(230, 205, 153, 0.05)'
    );
    drawBox(
      cx,
      cy,
      40,
      42,
      15,
      6,
      48,
      28,
      'rgba(230, 205, 153, 0.35)',
      'rgba(230, 205, 153, 0.05)'
    );

    // Simulated math / geometry diagram drawn on whiteboard
    const cP1 = project(-30, -25, 18, cx, cy);
    const cP2 = project(0, -5, 18, cx, cy);
    const cP3 = project(30, -30, 18, cx, cy);
    ctx.strokeStyle = isWbActive ? '#e6cd99' : 'rgba(56, 189, 248, 0.7)';
    ctx.lineWidth = isWbActive ? 2.0 : 1.5;
    ctx.beginPath();
    ctx.moveTo(cP1.x, cP1.y);
    ctx.lineTo(cP2.x, cP2.y);
    ctx.lineTo(cP3.x, cP3.y);
    ctx.stroke();

    // Whiteboard Step 0: Live Stylus Writing Simulation
    if (isWbActive) {
      const penProgress = (tick * 1.8) % 14;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.9)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let s = -35; s <= Math.min(35, -35 + penProgress * 5); s += 3) {
        const wy = Math.sin(s * 0.14 + tick * 3) * 8 - 14;
        const pt = project(s, wy, 18.5, cx, cy);
        if (s === -35) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Glowing stylus tip
      const curX = Math.min(35, -35 + penProgress * 5);
      const curY = Math.sin(curX * 0.14 + tick * 3) * 8 - 14;
      const tipPt = project(curX, curY, 19, cx, cy);
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(tipPt.x, tipPt.y, 4.5 * tipPt.scale, 0, Math.PI * 2);
      ctx.fill();
    }

    // Teacher Smart Interactive Podium
    drawBox(
      cx,
      cy,
      58,
      24,
      -22,
      22,
      52,
      22,
      isCastActive ? 'rgba(56, 189, 248, 0.85)' : 'rgba(16, 185, 129, 0.55)',
      'rgba(12, 18, 24, 0.85)',
      isCastActive ? 1.8 : 1.2
    );
    // Tilted presenter tablet
    drawBox(
      cx,
      cy,
      58,
      1,
      -20,
      16,
      12,
      4,
      isCastActive ? '#38bdf8' : 'rgba(16, 185, 129, 0.8)',
      isCastActive ? 'rgba(56, 189, 248, 0.35)' : 'rgba(16, 185, 129, 0.25)',
      isCastActive ? 1.8 : 1.0
    );

    // Step 1: Wireless Screen Casting Wave Telemetry
    if (isCastActive) {
      const castDist = (tick * 22) % 90;
      for (let r = 0; r < 3; r++) {
        const cr = (castDist + r * 30) % 90;
        const alpha = Math.max(0, 0.8 - cr / 90);
        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let a = -0.6; a <= 0.6; a += 0.2) {
          const rx = 58 - Math.cos(a) * cr * 0.7;
          const ry = 1 - Math.sin(a) * cr * 0.25;
          const rz = -20 + Math.sin(a + 0.4) * cr * 0.5;
          const p = project(rx, ry, rz, cx, cy);
          if (a === -0.6) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
    }

    // Ceiling / Wall Mount PTZ Auto-Recording Camera
    drawBox(
      cx,
      cy,
      45,
      -55,
      -20,
      14,
      12,
      14,
      isCamActive ? '#10b981' : 'rgba(16, 185, 129, 0.5)',
      'rgba(16, 185, 129, 0.2)',
      isCamActive ? 1.8 : 1.2
    );
    // Lens barrel
    const lensP = project(45, -50, -20, cx, cy);
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(lensP.x, lensP.y, (isCamActive ? 4.5 : 3) * lensP.scale, 0, Math.PI * 2);
    ctx.fill();

    // Step 2: Auto-Recording Laser Tracking Frustum & Targeting Lock
    if (isCamActive) {
      const targetX = 58 + Math.sin(tick * 2) * 6;
      const targetZ = -22 + Math.cos(tick * 2) * 6;
      const targetPt = project(targetX, 15, targetZ, cx, cy);

      ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(lensP.x, lensP.y);
      ctx.lineTo(targetPt.x - 14, targetPt.y - 12);
      ctx.moveTo(lensP.x, lensP.y);
      ctx.lineTo(targetPt.x + 14, targetPt.y - 12);
      ctx.moveTo(lensP.x, lensP.y);
      ctx.lineTo(targetPt.x, targetPt.y + 12);
      ctx.stroke();
      ctx.setLineDash([]);

      // Auto-tracking targeting box
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(targetPt.x - 12, targetPt.y - 12, 24, 24);
      ctx.fillStyle = '#10b981';
      ctx.font = 'bold 9px monospace';
      ctx.fillText('AI PTZ LOCK', targetPt.x - 22, targetPt.y - 15);
    }
  }

  // --- MODEL 4: DRONE FLIGHT CAGE & ROBOTICS LAB ---
  function renderDroneLab(cx, cy) {
    // Safety Flight Netting Cage Enclosure
    drawBox(
      cx,
      cy,
      0,
      -2,
      0,
      120,
      120,
      120,
      'rgba(230, 205, 153, 0.35)',
      'rgba(230, 205, 153, 0.02)',
      1.2
    );

    // Helipad Target on floor
    const padP = project(0, 58, 0, cx, cy);
    ctx.strokeStyle = 'rgba(230, 205, 153, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(padP.x, padP.y, 24 * padP.scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.font = `${Math.floor(12 * padP.scale)}px monospace`;
    ctx.fillStyle = 'rgba(230, 205, 153, 0.7)';
    ctx.textAlign = 'center';
    ctx.fillText('H', padP.x, padP.y + 4 * padP.scale);

    // Hovering Quadcopter Drone inside cage with sinusoidal hover motion
    const hoverY = 4 + Math.sin(tick * 3.5) * 8;
    // Drone central body
    drawBox(
      cx,
      cy,
      0,
      hoverY,
      0,
      20,
      6,
      20,
      'rgba(16, 185, 129, 0.8)',
      'rgba(16, 185, 129, 0.3)'
    );

    // 4 Motor Arms and Spinning Propellers
    const armOffsets = [
      [-18, -18],
      [18, -18],
      [18, 18],
      [-18, 18],
    ];
    const rotorSpin = tick * 22;

    armOffsets.forEach(([ax, az], idx) => {
      // Motor Arm
      const pArmCenter = project(0, hoverY, 0, cx, cy);
      const pMotor = project(ax, hoverY - 1, az, cx, cy);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(pArmCenter.x, pArmCenter.y);
      ctx.lineTo(pMotor.x, pMotor.y);
      ctx.stroke();

      // Motor Pod
      ctx.fillStyle = idx < 2 ? '#ef4444' : '#10b981'; // Red front, Green rear nav lights
      ctx.beginPath();
      ctx.arc(pMotor.x, pMotor.y, 3 * pMotor.scale, 0, Math.PI * 2);
      ctx.fill();

      // Spinning Propeller Disc
      ctx.strokeStyle = 'rgba(230, 205, 153, 0.4)';
      ctx.beginPath();
      ctx.ellipse(
        pMotor.x,
        pMotor.y - 2,
        9 * pMotor.scale,
        3 * pMotor.scale,
        rotorSpin + idx,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    });

    // Robotics Assembly Bench to the right
    drawBox(
      cx,
      cy,
      64,
      28,
      -20,
      24,
      46,
      32,
      'rgba(56, 189, 248, 0.5)',
      'rgba(10, 14, 20, 0.85)'
    );
  }

  // --- Render Interactive Hotspots & Hit Testing ---
  // --- Render Interactive Hotspots & Holographic Technical Callouts (Option B) ---
  function renderHotspots(cx, cy) {
    let newHovered = null;

    currentPillarHotspots.forEach((h, idx) => {
      const pt = project(h.x, h.y, h.z, cx, cy);
      h.screenX = pt.x;
      h.screenY = pt.y;

      // Hit test against mouse position
      if (canvas.mouseX !== undefined && canvas.mouseY !== undefined) {
        const dist = Math.hypot(canvas.mouseX - pt.x, canvas.mouseY - pt.y);
        if (dist <= 22) {
          newHovered = h;
        }
      }

      const isSelected = activeHotspot && activeHotspot.id === h.id;
      const isHover = hoveredHotspot && hoveredHotspot.id === h.id;
      const isHighlighted = isHover || isSelected;

      // Outer pulsing radar ring
      const rPulse = 6 + Math.sin(tick * 3 + (h.x || 0)) * 2;
      ctx.strokeStyle = h.color;
      ctx.lineWidth = isHighlighted ? 1.8 : 1.0;
      ctx.globalAlpha = isHighlighted ? 0.95 : 0.45;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, (rPulse + 4) * pt.scale, 0, Math.PI * 2);
      ctx.stroke();

      if (isHighlighted) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, (rPulse + 9) * pt.scale, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Inner solid core
      ctx.globalAlpha = 1.0;
      ctx.fillStyle = h.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, (isHighlighted ? 5 : 3.5) * pt.scale, 0, Math.PI * 2);
      ctx.fill();

      // Technical Holographic Callout Badge
      if (isHighlighted || (!activeHotspot && idx === 0)) {
        const lineLen = 38;
        const calloutY = pt.y - 18;

        ctx.strokeStyle = h.color;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 2]);
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(pt.x + 18, calloutY);
        ctx.lineTo(pt.x + 18 + lineLen, calloutY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Micro Pill Badge
        const tagText = `${h.tag} • ${h.metric}`;
        ctx.font = 'bold 9.5px monospace';
        const textWidth = ctx.measureText(tagText).width;
        const badgeW = textWidth + 12;
        const badgeH = 18;
        const badgeX = pt.x + 18;
        const badgeY = calloutY - badgeH / 2;

        ctx.fillStyle = 'rgba(7, 10, 15, 0.9)';
        ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
        ctx.strokeStyle = h.color;
        ctx.lineWidth = 1;
        ctx.strokeRect(badgeX, badgeY, badgeW, badgeH);

        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'left';
        ctx.fillText(tagText, badgeX + 6, badgeY + 12);
      }
    });

    hoveredHotspot = newHovered;
    canvas.style.cursor = hoveredHotspot
      ? 'pointer'
      : isDragging
        ? 'grabbing'
        : 'grab';
  }

  // --- Render Model with Morph Jitter and Alpha ---
  function renderModel(modelIdx, cx, cy, alpha = 1.0, jitter = 0) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    if (jitter > 0) {
      ctx.translate(
        Math.sin(tick * 24 + modelIdx) * jitter,
        Math.cos(tick * 24 + modelIdx) * jitter
      );
    }
    if (modelIdx === 0) renderComputeRack(cx, cy);
    else if (modelIdx === 1) renderVideoWalls(cx, cy);
    else if (modelIdx === 2) renderCommandCenter(cx, cy);
    else if (modelIdx === 3) renderSmartClassroom(cx, cy);
    else if (modelIdx === 4) renderDroneLab(cx, cy);
    ctx.restore();
  }

  // --- Main 3D Render Loop with Vector Shape Morphing ---
  function render() {
    if (!isRunning) return;

    const rect = canvas.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    ctx.clearRect(0, 0, rect.width, rect.height);
    tick += 0.035;

    // Smooth angle interpolation
    angleX += (targetAngleX - angleX) * 0.12;
    angleY += (targetAngleY - angleY) * 0.12;

    // Idle slow orbit when user is not dragging
    if (!isDragging && !hoveredHotspot) {
      targetAngleY += 0.0022;
    }

    // Draw ground coordinate grid
    drawFloorGrid(cx, cy);

    // Concept 1: GSAP Vector Morphing between 3D Schematics
    if (morphState.progress < 1) {
      const p = morphState.progress;
      if (p < 0.5) {
        // Phase 1: Deconstruct old model with digital dispersion
        const outAlpha = 1 - p * 2;
        const jitter = p * 6;
        renderModel(morphState.fromIndex, cx, cy, outAlpha, jitter);

        // Holographic grid sweep line
        const scanY = cy - 70 + p * 2 * 140;
        ctx.strokeStyle = 'rgba(230, 205, 153, 0.7)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(cx - 110, scanY);
        ctx.lineTo(cx + 110, scanY);
        ctx.stroke();
      } else {
        // Phase 2: Construct new model with neon assembly ring
        const inAlpha = (p - 0.5) * 2;
        const jitter = (1 - inAlpha) * 4;
        renderModel(morphState.toIndex, cx, cy, inAlpha, jitter);

        // Assembly radial wavefront
        const ringR = (p - 0.5) * 150;
        ctx.strokeStyle = `rgba(16, 185, 129, ${1 - (p - 0.5) * 2})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else {
      // Normal render of active model
      renderModel(currentIndex, cx, cy, 1.0, 0);
    }

    // Render interactive hotspots
    renderHotspots(cx, cy);

    requestAnimationFrame(render);
  }
  render();

  // --- Update Hotspot Telemetry Drawer ---
  function updateDrawer(h) {
    if (!h) return;
    activeHotspot = h;
    if (drawerIndicator) drawerIndicator.style.backgroundColor = h.color;
    if (drawerTitle) drawerTitle.textContent = h.name;
    if (drawerTag) {
      drawerTag.textContent = h.tag;
      drawerTag.style.color = h.color;
    }
    if (drawerDesc) drawerDesc.textContent = h.desc;
    if (drawerMetric) drawerMetric.textContent = h.metric;
  }

  // --- Interaction Listeners for Canvas ---
  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    isUserInteracting = true;
    prevMouseX = e.clientX;
    prevMouseY = e.clientY;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    canvas.mouseX = e.clientX - rect.left;
    canvas.mouseY = e.clientY - rect.top;

    if (isDragging) {
      const dx = e.clientX - prevMouseX;
      const dy = e.clientY - prevMouseY;
      targetAngleY += dx * 0.012;
      targetAngleX += dy * 0.012;
      targetAngleX = Math.max(-1.1, Math.min(0.25, targetAngleX));
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    } else if (hoveredHotspot) {
      updateDrawer(hoveredHotspot);
    }
  });

  canvas.addEventListener('mouseleave', () => {
    isDragging = false;
    canvas.mouseX = undefined;
    canvas.mouseY = undefined;
    hoveredHotspot = null;
  });

  canvas.addEventListener('click', () => {
    if (hoveredHotspot) {
      updateDrawer(hoveredHotspot);
    }
  });

  // Touch event support for mobile
  canvas.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 1) {
        isDragging = true;
        isUserInteracting = true;
        prevMouseX = e.touches[0].clientX;
        prevMouseY = e.touches[0].clientY;
        const rect = canvas.getBoundingClientRect();
        canvas.mouseX = e.touches[0].clientX - rect.left;
        canvas.mouseY = e.touches[0].clientY - rect.top;
      }
    },
    { passive: true }
  );

  canvas.addEventListener(
    'touchmove',
    (e) => {
      if (isDragging && e.touches.length === 1) {
        e.preventDefault();
        const dx = e.touches[0].clientX - prevMouseX;
        const dy = e.touches[0].clientY - prevMouseY;
        targetAngleY += dx * 0.012;
        targetAngleX += dy * 0.012;
        targetAngleX = Math.max(-1.1, Math.min(0.25, targetAngleX));
        prevMouseX = e.touches[0].clientX;
        prevMouseY = e.touches[0].clientY;
      }
    },
    { passive: false }
  );

  canvas.addEventListener('touchend', () => {
    isDragging = false;
  });

  // Reset Orbit Button
  if (resetOrbitBtn) {
    resetOrbitBtn.addEventListener('click', () => {
      targetAngleX = -0.42;
      targetAngleY = 0.65;
    });
  }

  // View Mode Switcher: 3D Blueprint vs Real Photo
  function setViewMode(mode) {
    if (mode === '3d') {
      if (hero3DViewport) {
        hero3DViewport.style.opacity = '1';
        hero3DViewport.style.pointerEvents = 'auto';
      }
      if (heroPhotoViewport) {
        heroPhotoViewport.style.opacity = '0';
        heroPhotoViewport.style.pointerEvents = 'none';
      }
      if (viewMode3DBtn) {
        viewMode3DBtn.className =
          'view-mode-btn active px-3 py-1 rounded bg-gold text-black font-mono text-xs font-bold uppercase tracking-wider transition-colors duration-200 shadow-sm';
      }
      if (viewModePhotoBtn) {
        viewModePhotoBtn.className =
          'view-mode-btn px-3 py-1 rounded bg-black/60 hover:bg-white/10 border border-white/20 text-white/70 hover:text-white font-mono text-xs uppercase tracking-wider transition-colors duration-200';
      }
    } else {
      if (hero3DViewport) {
        hero3DViewport.style.opacity = '0';
        hero3DViewport.style.pointerEvents = 'none';
      }
      if (heroPhotoViewport) {
        heroPhotoViewport.style.opacity = '1';
        heroPhotoViewport.style.pointerEvents = 'auto';
      }
      if (viewModePhotoBtn) {
        viewModePhotoBtn.className =
          'view-mode-btn active px-3 py-1 rounded bg-gold text-black font-mono text-xs font-bold uppercase tracking-wider transition-colors duration-200 shadow-sm';
      }
      if (viewMode3DBtn) {
        viewMode3DBtn.className =
          'view-mode-btn px-3 py-1 rounded bg-black/60 hover:bg-white/10 border border-white/20 text-white/70 hover:text-white font-mono text-xs uppercase tracking-wider transition-colors duration-200';
      }
    }
  }

  if (viewMode3DBtn && viewModePhotoBtn) {
    viewMode3DBtn.addEventListener('click', () => setViewMode('3d'));
    viewModePhotoBtn.addEventListener('click', () => setViewMode('photo'));
  }

  // --- Concept 1 + Boomerang Architecture: Interactive Subsystem Cards (Subtle & Clean) ---
  function renderStorySteps(solution, activeIdx) {
    if (!bulletsContainer) return;

    bulletsContainer.innerHTML = solution.bullets
      .map((b, i) => {
        const isActive = i === activeIdx;
        const metric =
          b.metric ||
          (solution.hotspots && solution.hotspots[i]
            ? solution.hotspots[i].metric
            : '');
        const num = `0${i + 1}`;

        return `
          <div
            data-step-idx="${i}"
            class="story-step-item group p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between gap-3 select-none relative overflow-hidden ${
              isActive
                ? 'bg-gold/[0.08] border-gold/50 shadow-[0_4px_24px_rgba(230,205,153,0.12)]'
                : 'bg-white/[0.02] hover:bg-white/[0.06] border-white/10 hover:border-white/20'
            }"
          >
            <div>
              <div class="flex items-center justify-between gap-2 mb-2">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="w-1.5 h-1.5 rounded-full shrink-0 ${
                    isActive ? 'bg-gold shadow-[0_0_8px_#e6cd99]' : 'bg-white/30'
                  }"></span>
                  <span class="font-mono text-xs ${
                    isActive ? 'text-gold' : 'text-white/40'
                  } font-semibold shrink-0">${num}</span>
                  <span class="text-white/20 shrink-0">/</span>
                  <span class="font-mono text-xs sm:text-[13px] ${
                    isActive ? 'text-gold font-bold' : 'text-white/90 font-medium'
                  } tracking-tight truncate">
                    ${b.label}
                  </span>
                </div>
                ${
                  metric
                    ? `<span class="shrink-0 px-2 py-0.5 rounded font-mono text-[10.5px] ${
                        isActive
                          ? 'bg-gold/15 text-gold border border-gold/30 font-semibold'
                          : 'bg-white/5 text-white/50 border border-white/10'
                      }">
                        ${metric}
                      </span>`
                    : ''
                }
              </div>
              <p class="text-xs sm:text-[13px] ${
                isActive ? 'text-white/85' : 'text-white/60'
              } font-lora leading-relaxed">
                ${b.text}
              </p>
            </div>

            <div class="flex items-center justify-between pt-1 text-[11px] font-mono ${
              isActive ? 'text-gold/80 font-semibold' : 'text-white/30 group-hover:text-white/60'
            }">
              <span>${isActive ? 'Active Blueprint Focus' : 'Focus 3D View'}</span>
              <span class="transition-transform duration-200 group-hover:translate-x-0.5">&rarr;</span>
            </div>
          </div>
        `;
      })
      .join('');

    // Attach step click and hover handlers
    const stepItems = bulletsContainer.querySelectorAll('.story-step-item');
    stepItems.forEach((item) => {
      item.addEventListener('click', () => {
        const stepIdx = parseInt(item.getAttribute('data-step-idx'), 10);
        isUserInteracting = true;
        selectStoryStep(stepIdx, true);
        resetAutoplay();
      });
      item.addEventListener('mouseenter', () => {
        const stepIdx = parseInt(item.getAttribute('data-step-idx'), 10);
        selectStoryStep(stepIdx, false);
      });
    });
  }

  // --- Select Active Story Step & Focus 3D Blueprint ---
  function selectStoryStep(stepIdx, updateCamera = true) {
    activeStepIndex = stepIdx;
    const s = solutions[currentIndex];
    if (!s) return;

    renderStorySteps(s, activeStepIndex);

    // Synchronize 3D hotspot in CAD HUD
    if (currentPillarHotspots && currentPillarHotspots.length > 0) {
      const h = currentPillarHotspots[stepIdx] || currentPillarHotspots[0];
      updateDrawer(h);
    }

    // Smooth camera orbit glide to spotlight this specific feature
    if (updateCamera && window.gsap && s.bullets[stepIdx]) {
      const b = s.bullets[stepIdx];
      if (b.cameraYaw !== undefined) {
        window.gsap.to(
          { val: angleY },
          {
            val: b.cameraYaw,
            duration: 0.65,
            ease: 'power2.out',
            onUpdate: function () {
              targetAngleY = this.targets()[0].val;
            },
          }
        );
      }
    }
  }

  // --- Pillar Showcase Synchronization with GSAP Shape Morphing ---
  function updateHeroShowcase(idx, stepIdx = 0, triggerMorph = true) {
    const prevIdx = currentIndex;
    const s = solutions[idx];
    if (!s) return;

    if (idx !== prevIdx && triggerMorph) {
      morphState.fromIndex = prevIdx;
      morphState.toIndex = idx;
      morphState.progress = 0;

      if (window.gsap) {
        window.gsap.to(morphState, {
          progress: 1,
          duration: 0.65,
          ease: 'power2.inOut',
          onComplete: () => {
            currentIndex = idx;
          },
        });

        // Cinematic camera sweep
        const targetY = 0.55 + ((idx * 0.52) % (Math.PI * 2));
        window.gsap.to(
          { val: angleY },
          {
            val: targetY,
            duration: 0.75,
            ease: 'power2.out',
            onUpdate: function () {
              targetAngleY = this.targets()[0].val;
            },
          }
        );
      } else {
        currentIndex = idx;
        morphState.progress = 1;
      }
    } else if (!triggerMorph) {
      currentIndex = idx;
      morphState.progress = 1;
    }

    activeStepIndex = stepIdx;

    // Update active pill UI
    pills.forEach((p, i) => {
      if (i === idx) {
        p.className =
          'hero-console-pill active-pill px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full font-mono text-xs font-semibold transition-all duration-200 bg-gold text-black shadow-md cursor-pointer';
      } else {
        p.className =
          'hero-console-pill px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full font-mono text-xs transition-all duration-200 bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/10 cursor-pointer';
      }
    });

    // Update Progress Badge & 5-Segment Track
    if (storyProgressBadge) {
      storyProgressBadge.textContent = `0${idx + 1} / 0${solutions.length}`;
    }
    if (storySegmentBars) {
      storySegmentBars.innerHTML = solutions
        .map((_, i) => {
          const isCurrent = i === idx;
          return `<span class="${
            isCurrent ? 'w-6 bg-gold' : 'w-2 bg-white/20'
          } h-1 rounded-full transition-all duration-300"></span>`;
        })
        .join('');
    }

    // Text update
    if (tagEl) tagEl.textContent = s.tag;
    if (titleEl) titleEl.textContent = s.title;
    if (descEl) descEl.textContent = s.desc;
    if (imgEl) imgEl.src = s.img;
    if (badgeEl) badgeEl.textContent = s.badge;
    if (jumpBtn) jumpBtn.href = s.jumpAnchor;

    // Update 3D hotspots & drawer for this pillar
    currentPillarHotspots = s.hotspots || [];
    renderStorySteps(s, activeStepIndex);

    if (currentPillarHotspots.length > 0) {
      const activeH = currentPillarHotspots[activeStepIndex] || currentPillarHotspots[0];
      updateDrawer(activeH);
    }

    // Update canvas mode label
    const names = [
      'AI Compute & Servers',
      'Commercial LED Walls',
      'AV Command Hubs',
      '4K Smart Classrooms',
      'Drone & Robotics Labs',
    ];
    if (canvasModeLabel) {
      canvasModeLabel.textContent = `3D Blueprint: ${names[idx] || 'Schematics'}`;
    }
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const idx = parseInt(pill.getAttribute('data-hero-idx'), 10);
      isUserInteracting = true;
      updateHeroShowcase(idx, 0, true);
      resetAutoplay();
    });
  });

  // Story Prev / Next Buttons
  if (storyPrevBtn) {
    storyPrevBtn.addEventListener('click', () => {
      isUserInteracting = true;
      if (activeStepIndex > 0) {
        selectStoryStep(activeStepIndex - 1, true);
      } else {
        const prevSol = (currentIndex - 1 + solutions.length) % solutions.length;
        updateHeroShowcase(prevSol, 2, true);
      }
      resetAutoplay();
    });
  }

  if (storyNextBtn) {
    storyNextBtn.addEventListener('click', () => {
      isUserInteracting = true;
      if (activeStepIndex < 2) {
        selectStoryStep(activeStepIndex + 1, true);
      } else {
        const nextSol = (currentIndex + 1) % solutions.length;
        updateHeroShowcase(nextSol, 0, true);
      }
      resetAutoplay();
    });
  }

  // Graceful GSAP Viewport Reveal (Zero scroll-trapping, smooth natural page flow)
  if (typeof window !== 'undefined' && window.ScrollTrigger && window.gsap) {
    if (hardwareStageContainer) {
      window.gsap.fromTo(
        hardwareStageContainer,
        { opacity: 0.85, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: hardwareStageContainer,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => {
      if (!isUserInteracting) {
        if (activeStepIndex < 2) {
          selectStoryStep(activeStepIndex + 1, true);
        } else {
          const next = (currentIndex + 1) % solutions.length;
          updateHeroShowcase(next, 0, true);
        }
      }
    }, 7000);
  }

  // Initialize first pillar drawer and storytelling steps
  updateHeroShowcase(0, 0, false);
  resetAutoplay();

  // Pause autoplay on hovering the console
  const consoleEl = document
    .querySelector('.hero-console-pill')
    ?.closest('.glisse-glass');
  if (consoleEl) {
    consoleEl.addEventListener('mouseenter', () => {
      isUserInteracting = true;
    });
    consoleEl.addEventListener('mouseleave', () => {
      isUserInteracting = false;
    });
  }

  // IntersectionObserver to pause 3D loop when off-screen
  const heroSection = document.querySelector('section');
  if (heroSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!isRunning) {
              isRunning = true;
              render();
            }
          } else {
            isRunning = false;
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(heroSection);
  }
}

export function initFacilityCta() {
  const facilityChips = document.querySelectorAll('.cta-facility-chip');
  const ctaLink = document.getElementById('mainConsultationCta');

  facilityChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      facilityChips.forEach((c) => {
        c.className =
          'cta-facility-chip px-4 py-2 rounded-full font-mono text-xs border border-white/15 bg-white/5 text-white/80 hover:text-white hover:bg-white/15 transition-colors duration-200';
      });
      chip.className =
        'cta-facility-chip active-chip px-4 py-2 rounded-full font-mono text-xs border border-gold bg-gold text-black font-semibold transition-colors duration-200';

      const facilityName = chip.getAttribute('data-cta-facility');
      if (ctaLink && facilityName) {
        ctaLink.href = `connect.html?params=infra&facility=${encodeURIComponent(facilityName)}`;
      }
    });
  });
}

export function initTopologySimulator() {
  const topoCanvas = document.getElementById('topologyCanvas');
  if (!topoCanvas) return;
  const tCtx = topoCanvas.getContext('2d');

  const scaleBtns = document.querySelectorAll('.topo-scale-btn');
  const bandwidthEl = document.getElementById('topoBandwidth');
  const latencyEl = document.getElementById('topoLatency');
  const sovereigntyEl = document.getElementById('topoSovereignty');
  const hwListEl = document.getElementById('topoHardwareList');
  const hoverBadge = document.getElementById('topoHoverBadge');

  const tierConfigs = {
    studio: {
      bandwidth: '10 Gbps Fiber',
      latency: '< 0.38 ms',
      sovereignty: '100% On-Premise',
      hardware:
        '12x Precision Workstations • 24-Port 10G SFP+ Switch • 48TB Mirrored NAS • 4x Wi-Fi 6 APs',
      nodes: [
        {
          id: 'clients',
          label: 'Workstations',
          sub: 'Dual 4K CAD',
          x: 0.16,
          y: 0.35,
          color: '#e6cd99',
        },
        {
          id: 'wifi',
          label: 'Wi-Fi 6 APs',
          sub: '802.11ax Mesh',
          x: 0.16,
          y: 0.72,
          color: '#38bdf8',
        },
        {
          id: 'switch',
          label: '10G Core Switch',
          sub: 'SDN Backbone',
          x: 0.5,
          y: 0.52,
          color: '#10b981',
        },
        {
          id: 'nas',
          label: 'Private Storage',
          sub: '48TB NVMe Pool',
          x: 0.84,
          y: 0.52,
          color: '#818cf8',
        },
      ],
      links: [
        ['clients', 'switch'],
        ['wifi', 'switch'],
        ['switch', 'nas'],
      ],
    },
    enterprise: {
      bandwidth: '40 Gbps Aggregate',
      latency: '< 0.22 ms',
      sovereignty: '100% On-Premise',
      hardware:
        '60+ Precision Workstations • 48-Port 10G SFP+ Core • 12x Ceiling APs • 32-Ch 4K CCTV NVR • Dual 3kVA UPS',
      nodes: [
        {
          id: 'clients',
          label: 'Floor Clients',
          sub: '60x Desktops',
          x: 0.15,
          y: 0.28,
          color: '#e6cd99',
        },
        {
          id: 'wifi',
          label: 'Campus Mesh',
          sub: '12x APs Roaming',
          x: 0.15,
          y: 0.75,
          color: '#38bdf8',
        },
        {
          id: 'switch',
          label: 'Redundant Core',
          sub: 'Dual 48-Port SFP+',
          x: 0.48,
          y: 0.52,
          color: '#10b981',
        },
        {
          id: 'cctv',
          label: '4K CCTV NVR',
          sub: '32-Ch AI Vault',
          x: 0.82,
          y: 0.28,
          color: '#f59e0b',
        },
        {
          id: 'nas',
          label: 'Private Cluster',
          sub: '128TB Parity Pool',
          x: 0.82,
          y: 0.75,
          color: '#818cf8',
        },
      ],
      links: [
        ['clients', 'switch'],
        ['wifi', 'switch'],
        ['switch', 'cctv'],
        ['switch', 'nas'],
      ],
    },
    datacenter: {
      bandwidth: '100 Gbps RoCE Spine',
      latency: '< 0.08 ms',
      sovereignty: '100% Air-Gapped',
      hardware:
        '4x NVIDIA RTX 6000 Ada GPU Nodes • 100G Mellanox Spine • 256TB NVMe-oF Pool • Dual 6kVA Online Power',
      nodes: [
        {
          id: 'gpu',
          label: '4x GPU Blades',
          sub: '400 TFLOPS AI',
          x: 0.15,
          y: 0.32,
          color: '#10b981',
        },
        {
          id: 'clients',
          label: 'Data Engineers',
          sub: '10G Direct LAN',
          x: 0.15,
          y: 0.72,
          color: '#e6cd99',
        },
        {
          id: 'switch',
          label: '100G RoCE Spine',
          sub: 'Mellanox Switch',
          x: 0.48,
          y: 0.52,
          color: '#38bdf8',
        },
        {
          id: 'nas',
          label: 'NVMe-oF Fabric',
          sub: '256TB High-IOPS',
          x: 0.82,
          y: 0.32,
          color: '#818cf8',
        },
        {
          id: 'ups',
          label: 'Power & Thermal',
          sub: 'Isolated UPS Loop',
          x: 0.82,
          y: 0.72,
          color: '#f59e0b',
        },
      ],
      links: [
        ['gpu', 'switch'],
        ['clients', 'switch'],
        ['switch', 'nas'],
        ['switch', 'ups'],
      ],
    },
  };

  let currentTier = 'studio';
  let topoTick = 0;
  let hoveredNode = null;

  function resizeTopo() {
    const rect = topoCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    topoCanvas.width = Math.floor(rect.width * dpr);
    topoCanvas.height = Math.floor(rect.height * dpr);
    tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resizeTopo);
  resizeTopo();

  function renderTopology() {
    const rect = topoCanvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    tCtx.clearRect(0, 0, w, h);
    topoTick += 0.03;

    const cfg = tierConfigs[currentTier];
    if (!cfg) return;

    // Map node positions
    const nodeMap = {};
    cfg.nodes.forEach((n) => {
      nodeMap[n.id] = { ...n, sx: n.x * w, sy: n.y * h };
    });

    // Draw connecting lines with animated packet flow
    tCtx.lineWidth = 1.5;
    cfg.links.forEach(([fromId, toId], idx) => {
      const from = nodeMap[fromId];
      const to = nodeMap[toId];
      if (!from || !to) return;

      // Base link
      tCtx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      tCtx.beginPath();
      tCtx.moveTo(from.sx, from.sy);
      tCtx.lineTo(to.sx, to.sy);
      tCtx.stroke();

      // Animated photon packet
      const flowT = (topoTick * 0.8 + idx * 0.35) % 1;
      const px = from.sx + (to.sx - from.sx) * flowT;
      const py = from.sy + (to.sy - from.sy) * flowT;

      tCtx.fillStyle = to.color || '#e6cd99';
      tCtx.beginPath();
      tCtx.arc(px, py, 3.5, 0, Math.PI * 2);
      tCtx.fill();
    });

    // Draw Nodes
    cfg.nodes.forEach((n) => {
      const node = nodeMap[n.id];
      const isHov = hoveredNode && hoveredNode.id === n.id;
      const r = isHov ? 20 : 16;

      // Outer pulse ring
      tCtx.strokeStyle = node.color;
      tCtx.lineWidth = 1.2;
      tCtx.globalAlpha = isHov ? 0.8 : 0.35;
      tCtx.beginPath();
      tCtx.arc(node.sx, node.sy, r + 4, 0, Math.PI * 2);
      tCtx.stroke();
      tCtx.globalAlpha = 1.0;

      // Node core
      tCtx.fillStyle = '#0a0d14';
      tCtx.beginPath();
      tCtx.arc(node.sx, node.sy, r, 0, Math.PI * 2);
      tCtx.fill();
      tCtx.strokeStyle = node.color;
      tCtx.stroke();

      // Icon / Center pip
      tCtx.fillStyle = node.color;
      tCtx.beginPath();
      tCtx.arc(node.sx, node.sy, 4, 0, Math.PI * 2);
      tCtx.fill();

      // Label
      tCtx.fillStyle = '#ffffff';
      tCtx.font = 'bold 10px monospace';
      tCtx.textAlign = 'center';
      tCtx.fillText(node.label, node.sx, node.sy - r - 6);

      tCtx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      tCtx.font = '8px monospace';
      tCtx.fillText(node.sub, node.sx, node.sy + r + 11);
    });

    requestAnimationFrame(renderTopology);
  }
  renderTopology();

  // Pointer & touch hit test
  function handleTopoPointer(clientX, clientY) {
    const rect = topoCanvas.getBoundingClientRect();
    const mx = clientX - rect.left;
    const my = clientY - rect.top;

    const cfg = tierConfigs[currentTier];
    let found = null;
    cfg.nodes.forEach((n) => {
      const sx = n.x * rect.width;
      const sy = n.y * rect.height;
      if (Math.hypot(mx - sx, my - sy) <= 24) {
        found = n;
      }
    });

    hoveredNode = found;
    if (hoveredNode) {
      hoverBadge.textContent = `${hoveredNode.label} [${hoveredNode.sub}] • Verified 100% Uptime`;
      hoverBadge.style.color = hoveredNode.color;
      topoCanvas.style.cursor = 'pointer';
    } else {
      hoverBadge.textContent = 'Click or hover any network node';
      hoverBadge.style.color = '';
      topoCanvas.style.cursor = 'crosshair';
    }
  }

  topoCanvas.addEventListener('mousemove', (e) =>
    handleTopoPointer(e.clientX, e.clientY)
  );
  topoCanvas.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches && e.touches.length) {
        handleTopoPointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );

  // Glass Pill Slider Component Support
  const topoSegmented = document.querySelector(
    '#networking-surveillance .segmented-control'
  );
  const topoSlider = topoSegmented
    ? topoSegmented.querySelector('.nav-highlight')
    : null;
  let topoAnimTimeout = null;

  function moveTopoSlider(tab) {
    if (!topoSlider || !tab) return;
    const currentLeft = parseFloat(topoSlider.style.left) || 0;
    const targetLeft = tab.offsetLeft;

    if (currentLeft !== 0 && Math.abs(currentLeft - targetLeft) > 5) {
      const direction =
        targetLeft > currentLeft ? 'moving-right' : 'moving-left';
      if (topoAnimTimeout) clearTimeout(topoAnimTimeout);
      topoSlider.classList.remove('moving-left', 'moving-right', 'pulse');
      void topoSlider.offsetWidth; // trigger reflow
      topoSlider.classList.add(direction, 'pulse');
      topoAnimTimeout = setTimeout(() => {
        topoSlider.classList.remove('moving-left', 'moving-right', 'pulse');
      }, 900);
    }
    topoSlider.style.width = `${tab.offsetWidth}px`;
    topoSlider.style.left = `${tab.offsetLeft}px`;
  }

  // Initial slider alignment
  const initialActiveBtn = topoSegmented
    ? topoSegmented.querySelector('.topo-scale-btn.active')
    : null;
  if (initialActiveBtn) {
    setTimeout(() => moveTopoSlider(initialActiveBtn), 60);
  }

  window.addEventListener('resize', () => {
    const curActive = topoSegmented
      ? topoSegmented.querySelector('.topo-scale-btn.active')
      : null;
    if (curActive) moveTopoSlider(curActive);
  });

  // Scale Tab Click Switcher
  scaleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      scaleBtns.forEach((b) => {
        b.classList.remove('active', 'text-white');
        b.classList.add('text-white/60');
      });
      btn.classList.add('active', 'text-white');
      btn.classList.remove('text-white/60');

      moveTopoSlider(btn);

      const scale = btn.getAttribute('data-topo-scale');
      currentTier = scale;
      const cfg = tierConfigs[scale];
      if (cfg) {
        bandwidthEl.textContent = cfg.bandwidth;
        latencyEl.textContent = cfg.latency;
        sovereigntyEl.textContent = cfg.sovereignty;
        hwListEl.textContent = cfg.hardware;
      }
    });
  });
}

export function initVisualDisplays() {
  // --- LED Wall Simulator ---
  const ledCanvas = document.getElementById('ledSimCanvas');
  const widthSlider = document.getElementById('wallWidthSlider');
  const heightSlider = document.getElementById('wallHeightSlider');
  const widthVal = document.getElementById('wallWidthVal');
  const heightVal = document.getElementById('wallHeightVal');
  const resLabel = document.getElementById('ledResLabel');
  const moduleCount = document.getElementById('ledModuleCount');
  const distanceLabel = document.getElementById('ledDistance');
  const pitchChips = document.querySelectorAll('.pitch-chip');

  if (ledCanvas && widthSlider && heightSlider) {
    const lCtx = ledCanvas.getContext('2d');
    let currentPitch = 1.2;
    let ledTick = 0;

    function resizeLed() {
      const rect = ledCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ledCanvas.width = Math.floor(rect.width * dpr);
      ledCanvas.height = Math.floor(rect.height * dpr);
      lCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    window.addEventListener('resize', resizeLed);
    resizeLed();

    function updateLedCalculations() {
      const wM = parseFloat(widthSlider.value);
      const hM = parseFloat(heightSlider.value);
      widthVal.textContent = `${wM.toFixed(1)} m`;
      heightVal.textContent = `${hM.toFixed(1)} m`;

      const cols = Math.max(2, Math.round(wM / 0.6));
      const rows = Math.max(2, Math.round(hM / 0.3375));
      const totalMods = cols * rows;

      // Calculated native pixels
      const pxPerModuleW = Math.round(600 / currentPitch);
      const pxPerModuleH = Math.round(337.5 / currentPitch);
      const totalW = cols * pxPerModuleW;
      const totalH = rows * pxPerModuleH;

      let resBadge = `${totalW} × ${totalH}`;
      if (totalW >= 3840 && totalH >= 2160) resBadge += ' (4K UHD)';
      else if (totalW >= 1920 && totalH >= 1080) resBadge += ' (Full HD)';

      resLabel.innerHTML = `Resolution: <strong class="text-white">${resBadge}</strong>`;
      moduleCount.textContent = `${totalMods} Modules (${cols}×${rows})`;
      distanceLabel.textContent = `${(currentPitch * 1.5).toFixed(1)}m to ${(currentPitch * 25).toFixed(0)}m`;
    }

    function drawLedWall() {
      const rect = ledCanvas.getBoundingClientRect();
      const cw = rect.width;
      const ch = rect.height;
      lCtx.clearRect(0, 0, cw, ch);
      ledTick += 0.035;

      const wM = parseFloat(widthSlider.value);
      const hM = parseFloat(heightSlider.value);
      const cols = Math.max(2, Math.round(wM / 0.6));
      const rows = Math.max(2, Math.round(hM / 0.3375));

      // Center display in canvas with clean breathing room
      const padX = 20;
      const padY = 20;
      const availW = cw - padX * 2;
      const availH = ch - padY * 2;

      const wallAspect = (cols * 0.6) / (rows * 0.3375);
      let displayW = availW;
      let displayH = displayW / wallAspect;

      if (displayH > availH) {
        displayH = availH;
        displayW = displayH * wallAspect;
      }

      const startX = (cw - displayW) / 2;
      const startY = (ch - displayH) / 2;
      const modW = displayW / cols;
      const modH = displayH / rows;

      // Outer Bezel Frame with refined rounded corners
      lCtx.strokeStyle = 'rgba(230, 205, 153, 0.6)';
      lCtx.lineWidth = 2;
      lCtx.beginPath();
      if (lCtx.roundRect) {
        lCtx.roundRect(startX - 2, startY - 2, displayW + 4, displayH + 4, 6);
      } else {
        lCtx.rect(startX - 2, startY - 2, displayW + 4, displayH + 4);
      }
      lCtx.stroke();

      // Draw Individual Modular Panels with animated video wave and soft rounded corners
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = startX + c * modW;
          const py = startY + r * modH;

          // Wave luminosity
          const wave = Math.sin(ledTick * 2 + c * 0.5 + r * 0.3);
          const alpha = 0.12 + (wave + 1) * 0.12;

          lCtx.fillStyle = `rgba(230, 205, 153, ${alpha})`;
          lCtx.beginPath();
          if (lCtx.roundRect) {
            lCtx.roundRect(px + 1, py + 1, modW - 2, modH - 2, 2);
          } else {
            lCtx.rect(px + 1, py + 1, modW - 2, modH - 2);
          }
          lCtx.fill();

          // Panel seam line
          lCtx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
          lCtx.lineWidth = 1;
          lCtx.stroke();
        }
      }

      requestAnimationFrame(drawLedWall);
    }
    drawLedWall();

    widthSlider.addEventListener('input', updateLedCalculations);
    heightSlider.addEventListener('input', updateLedCalculations);

    // Signature Glass Pill Slider for Pixel Pitch
    const pitchSegmented = document.getElementById('pitchSegmented');
    const pitchSlider = pitchSegmented
      ? pitchSegmented.querySelector('.nav-highlight')
      : null;
    let pitchAnimTimeout = null;

    function movePitchSlider(tab) {
      if (!pitchSlider || !tab) return;
      const currentLeft = parseFloat(pitchSlider.style.left) || tab.offsetLeft;
      const targetLeft = tab.offsetLeft;
      if (Math.abs(targetLeft - currentLeft) > 2) {
        const direction =
          targetLeft > currentLeft ? 'moving-right' : 'moving-left';
        if (pitchAnimTimeout) clearTimeout(pitchAnimTimeout);
        pitchSlider.classList.remove('moving-left', 'moving-right', 'pulse');
        void pitchSlider.offsetWidth;
        pitchSlider.classList.add(direction, 'pulse');
        pitchAnimTimeout = setTimeout(() => {
          pitchSlider.classList.remove('moving-left', 'moving-right', 'pulse');
        }, 900);
      }
      pitchSlider.style.width = `${tab.offsetWidth}px`;
      pitchSlider.style.left = `${tab.offsetLeft}px`;
    }

    const initialPitchBtn = pitchSegmented
      ? pitchSegmented.querySelector('.pitch-chip.active')
      : null;
    if (initialPitchBtn) {
      setTimeout(() => movePitchSlider(initialPitchBtn), 60);
    }
    window.addEventListener('resize', () => {
      const curActive = pitchSegmented
        ? pitchSegmented.querySelector('.pitch-chip.active')
        : null;
      if (curActive) movePitchSlider(curActive);
    });

    pitchChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        pitchChips.forEach((c) => {
          c.classList.remove('active', 'text-white');
          c.classList.add('text-white/60');
        });
        chip.classList.add('active', 'text-white');
        chip.classList.remove('text-white/60');

        movePitchSlider(chip);
        currentPitch = parseFloat(chip.getAttribute('data-pitch'));
        updateLedCalculations();
      });
    });
    updateLedCalculations();
  }

  // --- Tactile Kiosk Action Buttons with Signature Glass Pill Slider ---
  const btnDir = document.getElementById('kioskBtnDirectory');
  const btnRoute = document.getElementById('kioskBtnRoute');
  const btnPass = document.getElementById('kioskBtnPass');
  const viewDir = document.getElementById('kioskViewDirectory');
  const viewRoute = document.getElementById('kioskViewRoute');
  const viewPass = document.getElementById('kioskViewPass');
  const kioskSegmented = document.getElementById('kioskSegmented');
  const kioskSlider = kioskSegmented
    ? kioskSegmented.querySelector('.nav-highlight')
    : null;
  let kioskAnimTimeout = null;

  function moveKioskSlider(tab) {
    if (!kioskSlider || !tab) return;
    const currentLeft = parseFloat(kioskSlider.style.left) || tab.offsetLeft;
    const targetLeft = tab.offsetLeft;
    if (Math.abs(targetLeft - currentLeft) > 2) {
      const direction =
        targetLeft > currentLeft ? 'moving-right' : 'moving-left';
      if (kioskAnimTimeout) clearTimeout(kioskAnimTimeout);
      kioskSlider.classList.remove('moving-left', 'moving-right', 'pulse');
      void kioskSlider.offsetWidth;
      kioskSlider.classList.add(direction, 'pulse');
      kioskAnimTimeout = setTimeout(() => {
        kioskSlider.classList.remove('moving-left', 'moving-right', 'pulse');
      }, 900);
    }
    kioskSlider.style.width = `${tab.offsetWidth}px`;
    kioskSlider.style.left = `${tab.offsetLeft}px`;
  }

  const initialKioskBtn = kioskSegmented
    ? kioskSegmented.querySelector('.kiosk-action-btn.active')
    : null;
  if (initialKioskBtn) {
    setTimeout(() => moveKioskSlider(initialKioskBtn), 60);
  }
  window.addEventListener('resize', () => {
    const curActive = kioskSegmented
      ? kioskSegmented.querySelector('.kiosk-action-btn.active')
      : null;
    if (curActive) moveKioskSlider(curActive);
  });

  function setKioskTab(activeBtn, mode) {
    [btnDir, btnRoute, btnPass].forEach((b) => {
      if (!b) return;
      b.classList.remove('active', 'text-white');
      b.classList.add('text-white/60');
    });
    if (activeBtn) {
      activeBtn.classList.add('active', 'text-white');
      activeBtn.classList.remove('text-white/60');
      moveKioskSlider(activeBtn);
    }

    if (viewDir) viewDir.classList.toggle('hidden', mode !== 'directory');
    if (viewRoute) viewRoute.classList.toggle('hidden', mode !== 'route');
    if (viewPass) viewPass.classList.toggle('hidden', mode !== 'pass');
  }

  if (btnDir && btnRoute && btnPass) {
    btnDir.addEventListener('click', () => setKioskTab(btnDir, 'directory'));
    btnRoute.addEventListener('click', () => setKioskTab(btnRoute, 'route'));
    btnPass.addEventListener('click', () => setKioskTab(btnPass, 'pass'));
  }
}

export function initAvSpaceSimulator() {
  const avCanvas = document.getElementById('avSpaceCanvas');
  if (!avCanvas) return;
  const aCtx = avCanvas.getContext('2d');

  const avBtns = document.querySelectorAll('.av-space-btn');
  const avSegmented = document.getElementById('avSpaceSegmented');
  const avSlider = avSegmented
    ? avSegmented.querySelector('.nav-highlight')
    : null;
  const stageHeaderTitle = document.getElementById('avStageHeaderTitle');
  const avStatus = document.getElementById('avSpaceStatusLabel');
  const avSub = document.getElementById('avSpaceSubLabel');
  const specTag = document.getElementById('avSpecTag');
  const specTitle = document.getElementById('avSpecTitle');
  const specDesc = document.getElementById('avSpecDesc');
  const featureBox = document.getElementById('avSpaceFeatureBox');

  let activeSpace = 'boardroom';
  let avTick = 0;
  let avAnimTimeout = null;

  function moveAvSlider(tab) {
    if (!avSlider || !tab) return;
    const currentLeft = parseFloat(avSlider.style.left) || tab.offsetLeft;
    const targetLeft = tab.offsetLeft;
    if (Math.abs(targetLeft - currentLeft) > 2) {
      const direction =
        targetLeft > currentLeft ? 'moving-right' : 'moving-left';
      if (avAnimTimeout) clearTimeout(avAnimTimeout);
      avSlider.classList.remove('moving-left', 'moving-right', 'pulse');
      void avSlider.offsetWidth;
      avSlider.classList.add(direction, 'pulse');
      avAnimTimeout = setTimeout(() => {
        avSlider.classList.remove('moving-left', 'moving-right', 'pulse');
      }, 900);
    }
    avSlider.style.width = `${tab.offsetWidth}px`;
    avSlider.style.left = `${tab.offsetLeft}px`;
  }

  const initialAvBtn = avSegmented
    ? avSegmented.querySelector('.av-space-btn.active')
    : null;
  if (initialAvBtn) {
    setTimeout(() => moveAvSlider(initialAvBtn), 60);
  }

  function resizeAv() {
    const rect = avCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    avCanvas.width = Math.floor(rect.width * dpr);
    avCanvas.height = Math.floor(rect.height * dpr);
    aCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const currActive = avSegmented
      ? avSegmented.querySelector('.av-space-btn.active')
      : null;
    if (currActive) moveAvSlider(currActive);
  }
  window.addEventListener('resize', resizeAv);
  resizeAv();

  function drawAvSpace() {
    const rect = avCanvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    aCtx.clearRect(0, 0, w, h);
    avTick += 0.04;

    if (activeSpace === 'boardroom') {
      // Draw Conference Room Floorplan
      // Conference Table
      const tx = w / 2;
      const ty = h / 2 + 12;
      aCtx.fillStyle = '#111520';
      aCtx.strokeStyle = 'rgba(230, 205, 153, 0.4)';
      aCtx.lineWidth = 1.5;
      aCtx.beginPath();
      aCtx.roundRect(tx - 110, ty - 32, 220, 64, 28);
      aCtx.fill();
      aCtx.stroke();

      // Attendee seating chairs
      const seats = [
        { x: tx - 70, y: ty - 44 },
        { x: tx, y: ty - 44 },
        { x: tx + 70, y: ty - 44 },
        { x: tx - 70, y: ty + 44 },
        { x: tx, y: ty + 44 },
        { x: tx + 70, y: ty + 44 },
      ];
      seats.forEach((s) => {
        aCtx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        aCtx.lineWidth = 1;
        aCtx.beginPath();
        aCtx.arc(s.x, s.y, 5, 0, Math.PI * 2);
        aCtx.stroke();
      });

      // Table centerline label
      aCtx.fillStyle = 'rgba(230, 205, 153, 0.45)';
      aCtx.font = '8px monospace';
      aCtx.textAlign = 'center';
      aCtx.fillText('HYBRID BOARDROOM TABLE', tx, ty + 2);

      // Dual Microphone Beamforming Zones
      const m1x = tx - 55;
      const m2x = tx + 55;
      [m1x, m2x].forEach((mx, idx) => {
        const r = 32 + Math.sin(avTick * 2 + idx) * 6;
        aCtx.strokeStyle = 'rgba(16, 185, 129, 0.5)';
        aCtx.lineWidth = 1.2;
        aCtx.beginPath();
        aCtx.arc(mx, ty, r, 0, Math.PI * 2);
        aCtx.stroke();

        aCtx.fillStyle = '#10b981';
        aCtx.beginPath();
        aCtx.arc(mx, ty, 4, 0, Math.PI * 2);
        aCtx.fill();
      });

      // Camera Auto-Tracking FOV Cone from top wall
      const camX = tx;
      const camY = 22;
      const speakerAngle = Math.sin(avTick * 0.8) * 0.4;
      aCtx.fillStyle = 'rgba(56, 189, 248, 0.12)';
      aCtx.beginPath();
      aCtx.moveTo(camX, camY);
      aCtx.lineTo(tx + Math.sin(speakerAngle - 0.3) * 140, ty + 40);
      aCtx.lineTo(tx + Math.sin(speakerAngle + 0.3) * 140, ty + 40);
      aCtx.closePath();
      aCtx.fill();

      aCtx.strokeStyle = '#38bdf8';
      aCtx.stroke();

      aCtx.fillStyle = '#38bdf8';
      aCtx.beginPath();
      aCtx.arc(camX, camY, 5, 0, Math.PI * 2);
      aCtx.fill();
    } else if (activeSpace === 'auditorium') {
      // Draw Grand Auditorium Line-Array Acoustic Throw
      const stageY = 32;
      // Stage block with rounded corners
      aCtx.fillStyle = '#181a24';
      aCtx.strokeStyle = 'rgba(230, 205, 153, 0.5)';
      aCtx.lineWidth = 1.5;
      aCtx.beginPath();
      aCtx.roundRect(w * 0.2, stageY, w * 0.6, 22, 6);
      aCtx.fill();
      aCtx.stroke();

      // Stage label
      aCtx.fillStyle = 'rgba(230, 205, 153, 0.6)';
      aCtx.font = '8px monospace';
      aCtx.textAlign = 'center';
      aCtx.fillText('PODIUM & AUDITORIUM STAGE', w / 2, stageY + 14);

      // Line-array speaker towers
      aCtx.fillStyle = '#e6cd99';
      aCtx.fillRect(w * 0.2 - 10, stageY + 2, 6, 18);
      aCtx.fillRect(w * 0.8 + 4, stageY + 2, 6, 18);

      // Acoustic wave arcs propagating down hall
      for (let i = 0; i < 4; i++) {
        const arcR = ((avTick * 35 + i * 40) % (h - 55)) + 30;
        aCtx.strokeStyle = `rgba(230, 205, 153, ${Math.max(0, 0.6 - arcR / h)})`;
        aCtx.lineWidth = 1.5;
        aCtx.beginPath();
        aCtx.arc(w / 2, stageY + 20, arcR, 0.2, Math.PI - 0.2);
        aCtx.stroke();
      }

      // Balcony seating row markers
      for (let by = h * 0.55; by < h - 15; by += 22) {
        aCtx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        aCtx.beginPath();
        aCtx.arc(w / 2, stageY + 20, by, 0.4, Math.PI - 0.4);
        aCtx.stroke();
      }
    } else {
      // Draw 24/7 Control Center Multi-Monitor Matrix
      const rows = 3;
      const cols = 3;
      const mPad = 6;
      const mw = (w - 40 - (cols - 1) * mPad) / cols;
      const mh = (h - 40 - (rows - 1) * mPad) / rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const mx = 20 + c * (mw + mPad);
          const my = 20 + r * (mh + mPad);

          const isAlert = r === 1 && c === 1;
          aCtx.fillStyle = isAlert
            ? 'rgba(239, 68, 68, 0.2)'
            : 'rgba(10, 16, 26, 0.9)';
          aCtx.strokeStyle = isAlert ? '#ef4444' : 'rgba(56, 189, 248, 0.4)';
          aCtx.lineWidth = 1;
          aCtx.beginPath();
          aCtx.roundRect(mx, my, mw, mh, 4);
          aCtx.fill();
          aCtx.stroke();

          // Feed text
          aCtx.fillStyle = isAlert ? '#ef4444' : 'rgba(255, 255, 255, 0.6)';
          aCtx.font = '9px monospace';
          aCtx.textAlign = 'left';
          aCtx.fillText(
            isAlert
              ? 'FEED 05: MOTION'
              : `FEED 0${r * 3 + c + 1} // 60 FPS`,
            mx + 6,
            my + 14
          );
        }
      }
    }

    requestAnimationFrame(drawAvSpace);
  }
  drawAvSpace();

  // Space Buttons Switcher
  avBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      avBtns.forEach((b) => {
        b.classList.remove('active', 'text-white');
        b.classList.add('text-white/60');
      });
      btn.classList.add('active', 'text-white');
      btn.classList.remove('text-white/60');
      moveAvSlider(btn);

      const sp = btn.getAttribute('data-av-space');
      activeSpace = sp;

      if (sp === 'boardroom') {
        if (stageHeaderTitle) stageHeaderTitle.textContent = 'Smart Boardroom Topology';
        avStatus.textContent = 'Ceiling Microphones: 360° Room Audio Active';
        avSub.textContent = 'LATENCY < 2ms';
        specTag.textContent = 'BOARDROOM AV';
        specTitle.textContent = 'Smart One-Touch Meeting Room';
        specDesc.textContent =
          'One tap on a tabletop touch screen starts your Zoom or Teams call. The 4K camera frames whoever is talking, while ceiling microphones cancel out background air-conditioning noise.';
        featureBox.innerHTML = `
          <div class="rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5 flex items-center justify-between">
            <span class="text-white/60">Conference Platforms:</span>
            <span class="text-gold font-semibold">Zoom Rooms &bull; Teams &bull; Meet</span>
          </div>
          <div class="rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5 flex items-center justify-between">
            <span class="text-white/60">Microphone Coverage:</span>
            <span class="text-emerald-400 font-semibold">8m Room Pickup (Zero Deadzones)</span>
          </div>
          <div class="rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5 flex items-center justify-between">
            <span class="text-white/60">Camera Tracking:</span>
            <span class="text-cyan-400 font-semibold">Auto-Frames Active Speaker</span>
          </div>
        `;
      } else if (sp === 'auditorium') {
        if (stageHeaderTitle) stageHeaderTitle.textContent = 'Grand Auditorium Acoustics';
        avStatus.textContent = 'Line-Array Speakers: Clear Sound in Every Seat';
        avSub.textContent = 'CRYSTAL CLEAR';
        specTag.textContent = 'AUDITORIUM SOUND';
        specTitle.textContent = 'Clear Sound for Large Auditoriums';
        specDesc.textContent =
          'Speaker towers tuned so the farthest seat in the back balcony hears every word with the same crisp clarity as the front row.';
        featureBox.innerHTML = `
          <div class="rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5 flex items-center justify-between">
            <span class="text-white/60">Acoustic Coverage:</span>
            <span class="text-gold font-semibold">Even Balcony &amp; Floor Dispersion</span>
          </div>
          <div class="rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5 flex items-center justify-between">
            <span class="text-white/60">Wireless Mics:</span>
            <span class="text-emerald-400 font-semibold">Encrypted Handheld &amp; Lapel Mics</span>
          </div>
          <div class="rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5 flex items-center justify-between">
            <span class="text-white/60">Stage Control:</span>
            <span class="text-cyan-400 font-semibold">Motorized Screen &amp; Stage Lighting</span>
          </div>
        `;
      } else {
        if (stageHeaderTitle) stageHeaderTitle.textContent = '24/7 Security Matrix';
        avStatus.textContent = 'Security Matrix: 12 Active Camera Feeds // 60 FPS';
        avSub.textContent = '24/7/365 ONLINE';
        specTag.textContent = 'CONTROL ROOM';
        specTitle.textContent = '24/7 Operations & Security Hub';
        specDesc.textContent =
          'Multi-screen video walls paired with heavy-duty operator desks and dual backup battery power so mission-critical feeds never go black.';
        featureBox.innerHTML = `
          <div class="rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5 flex items-center justify-between">
            <span class="text-white/60">Display Wall:</span>
            <span class="text-gold font-semibold">Seamless 3&times;3 or 4&times;2 Matrix</span>
          </div>
          <div class="rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5 flex items-center justify-between">
            <span class="text-white/60">Power Backup:</span>
            <span class="text-emerald-400 font-semibold">Dual Batteries (Zero Downtime)</span>
          </div>
          <div class="rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5 flex items-center justify-between">
            <span class="text-white/60">Desk Workstations:</span>
            <span class="text-cyan-400 font-semibold">Heavy-Duty 24/7 Steel Consoles</span>
          </div>
        `;
      }
    });
  });
}

export function initWhiteboardCanvas() {
  const wb = document.getElementById('whiteboardCanvas');
  if (!wb) return;
  const wCtx = wb.getContext('2d');

  let isDrawing = false;
  let currentColor = '#e6cd99';

  function resizeWb() {
    const rect = wb.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    wb.width = Math.floor(rect.width * dpr);
    wb.height = Math.floor(rect.height * dpr);
    wCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawInitialWhiteboardDiagram();
  }
  window.addEventListener('resize', resizeWb);

  function drawInitialWhiteboardDiagram() {
    const rect = wb.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;

    // Draw neural network / mathematics sketch on canvas
    wCtx.strokeStyle = 'rgba(230, 205, 153, 0.45)';
    wCtx.lineWidth = 1.8;
    wCtx.lineCap = 'round';

    // Axis & curve
    wCtx.beginPath();
    wCtx.moveTo(w * 0.15, h * 0.8);
    wCtx.lineTo(w * 0.85, h * 0.8);
    wCtx.moveTo(w * 0.15, h * 0.8);
    wCtx.lineTo(w * 0.15, h * 0.2);
    wCtx.stroke();

    // Parabolic curve
    wCtx.strokeStyle = '#38bdf8';
    wCtx.beginPath();
    wCtx.moveTo(w * 0.2, h * 0.75);
    wCtx.bezierCurveTo(w * 0.4, h * 0.75, w * 0.5, h * 0.3, w * 0.8, h * 0.25);
    wCtx.stroke();

    // Stylus text
    wCtx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    wCtx.font = '11px sans-serif';
    wCtx.fillText('f(x) = σ(W · x + b)', w * 0.35, h * 0.45);
  }
  resizeWb();

  function startDraw(e) {
    isDrawing = true;
    const rect = wb.getBoundingClientRect();
    const cx = e.touches && e.touches.length ? e.touches[0].clientX : e.clientX;
    const cy = e.touches && e.touches.length ? e.touches[0].clientY : e.clientY;
    const x = cx - rect.left;
    const y = cy - rect.top;
    wCtx.beginPath();
    wCtx.moveTo(x, y);
  }

  function moveDraw(e) {
    if (!isDrawing) return;
    const rect = wb.getBoundingClientRect();
    const cx = e.touches && e.touches.length ? e.touches[0].clientX : e.clientX;
    const cy = e.touches && e.touches.length ? e.touches[0].clientY : e.clientY;
    const x = cx - rect.left;
    const y = cy - rect.top;
    wCtx.lineTo(x, y);
    wCtx.strokeStyle = currentColor;
    wCtx.lineWidth = 2.5;
    wCtx.lineCap = 'round';
    wCtx.stroke();
  }

  function endDraw() {
    isDrawing = false;
  }

  wb.addEventListener('mousedown', startDraw);
  wb.addEventListener('mousemove', moveDraw);
  window.addEventListener('mouseup', endDraw);

  wb.addEventListener(
    'touchstart',
    (e) => {
      startDraw(e);
    },
    { passive: true }
  );
  wb.addEventListener(
    'touchmove',
    (e) => {
      if (isDrawing) {
        if (e.cancelable) e.preventDefault();
        moveDraw(e);
      }
    },
    { passive: false }
  );
  wb.addEventListener('touchend', endDraw);

  // Color buttons
  const colorBtns = document.querySelectorAll('.wb-color-btn');
  colorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      colorBtns.forEach((b) =>
        b.classList.remove('border-2', 'border-white', 'shadow-sm')
      );
      btn.classList.add('border-2', 'border-white', 'shadow-sm');
      currentColor = btn.getAttribute('data-wb-color');
    });
  });

  // Clear button
  const clearBtn = document.getElementById('wbClearBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      const rect = wb.getBoundingClientRect();
      wCtx.clearRect(0, 0, rect.width, rect.height);
      drawInitialWhiteboardDiagram();
    });
  }

  // Export PDF button
  const exportBtn = document.getElementById('wbExportBtn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const orig = exportBtn.textContent;
      exportBtn.textContent = 'PDF SAVED!';
      exportBtn.classList.add('bg-emerald-400');
      setTimeout(() => {
        exportBtn.textContent = orig;
        exportBtn.classList.remove('bg-emerald-400');
      }, 1800);
    });
  }

  // Smart Board Mode Switcher with Signature Glass Pill Slider
  const wbSegmented = document.getElementById('wbSegmented');
  const wbSlider = wbSegmented
    ? wbSegmented.querySelector('.nav-highlight')
    : null;
  const wbModeBtns = document.querySelectorAll('.wb-mode-btn');
  const wbDrawView = document.getElementById('wbDrawView');
  const wbCastView = document.getElementById('wbCastView');
  const wbCaptureView = document.getElementById('wbCaptureView');
  let wbAnimTimeout = null;

  function moveWbSlider(tab) {
    if (!wbSlider || !tab) return;
    const currentLeft = parseFloat(wbSlider.style.left) || tab.offsetLeft;
    const targetLeft = tab.offsetLeft;
    if (Math.abs(targetLeft - currentLeft) > 2) {
      const direction =
        targetLeft > currentLeft ? 'moving-right' : 'moving-left';
      if (wbAnimTimeout) clearTimeout(wbAnimTimeout);
      wbSlider.classList.remove('moving-left', 'moving-right', 'pulse');
      void wbSlider.offsetWidth;
      wbSlider.classList.add(direction, 'pulse');
      wbAnimTimeout = setTimeout(() => {
        wbSlider.classList.remove('moving-left', 'moving-right', 'pulse');
      }, 900);
    }
    wbSlider.style.width = `${tab.offsetWidth}px`;
    wbSlider.style.left = `${tab.offsetLeft}px`;
  }

  const initialWbBtn = wbSegmented
    ? wbSegmented.querySelector('.wb-mode-btn.active')
    : null;
  if (initialWbBtn) {
    setTimeout(() => moveWbSlider(initialWbBtn), 60);
  }
  window.addEventListener('resize', () => {
    const curActive = wbSegmented
      ? wbSegmented.querySelector('.wb-mode-btn.active')
      : null;
    if (curActive) moveWbSlider(curActive);
  });

  wbModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      wbModeBtns.forEach((b) => {
        b.classList.remove('active', 'text-white');
        b.classList.add('text-white/60');
      });
      btn.classList.add('active', 'text-white');
      btn.classList.remove('text-white/60');
      moveWbSlider(btn);

      const mode = btn.getAttribute('data-wb-mode');
      if (wbDrawView) wbDrawView.classList.toggle('hidden', mode !== 'draw');
      if (wbCastView) wbCastView.classList.toggle('hidden', mode !== 'cast');
      if (wbCaptureView)
        wbCaptureView.classList.toggle('hidden', mode !== 'capture');

      if (mode === 'draw') {
        setTimeout(resizeWb, 50);
      }
    });
  });
}

export function initDroneLabEngine() {
  const lCanvas = document.getElementById('labFloorplanCanvas');
  if (!lCanvas) return;
  const lpCtx = lCanvas.getContext('2d');

  const zoneBtns = document.querySelectorAll('.lab-zone-btn');
  const zoneTitle = document.getElementById('labZoneTitle');
  const zoneStatus = document.getElementById('labZoneStatus');
  const zoneDesc = document.getElementById('labZoneDesc');

  let activeZoneIdx = 0;
  let lpTick = 0;

  const zones = [
    {
      name: 'Zone 01: Netted Flight Arena (6m × 6m × 4m)',
      status: 'SAFETY INTERLOCKED',
      desc: 'Heavy-duty safety netting, soft landing mats, motion sensors, and an emergency kill switch for safe indoor flying.',
    },
    {
      name: 'Zone 02: Simulator Cockpits & Ground Station',
      status: '6x FLIGHT SIM STATIONS',
      desc: '6 PC simulator stations with real radio controllers so students master steering and emergency landing before flying actual drones.',
    },
    {
      name: 'Zone 03: Robotics & Assembly Workbench',
      status: 'ROBOTICS READY',
      desc: 'Safe anti-static workbenches equipped with safe soldering exhausts, micro-computer kits (Raspberry Pi & Arduino), and 6-axis robotic arms.',
    },
  ];

  function resizeLp() {
    const rect = lCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    lCanvas.width = Math.floor(rect.width * dpr);
    lCanvas.height = Math.floor(rect.height * dpr);
    lpCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resizeLp);
  resizeLp();

  function drawLabFloorplan() {
    const rect = lCanvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    lpCtx.clearRect(0, 0, w, h);
    lpTick += 0.035;

    // Blueprint Grid backdrop
    lpCtx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    lpCtx.lineWidth = 1;
    for (let x = 0; x < w; x += 30) {
      lpCtx.beginPath();
      lpCtx.moveTo(x, 0);
      lpCtx.lineTo(x, h);
      lpCtx.stroke();
    }
    for (let y = 0; y < h; y += 30) {
      lpCtx.beginPath();
      lpCtx.moveTo(0, y);
      lpCtx.lineTo(w, y);
      lpCtx.stroke();
    }

    // Zone A: Flight Cage (Left 50%)
    const z1Active = activeZoneIdx === 0;
    lpCtx.fillStyle = z1Active
      ? 'rgba(230, 205, 153, 0.12)'
      : 'rgba(230, 205, 153, 0.04)';
    lpCtx.fillRect(15, 15, w * 0.48, h - 30);
    lpCtx.strokeStyle = z1Active ? '#e6cd99' : 'rgba(230, 205, 153, 0.3)';
    lpCtx.lineWidth = z1Active ? 2 : 1;
    lpCtx.strokeRect(15, 15, w * 0.48, h - 30);

    // Helipad landing circle inside Zone A
    const hx = 15 + (w * 0.48) / 2;
    const hy = h / 2;
    lpCtx.strokeStyle = 'rgba(230, 205, 153, 0.6)';
    lpCtx.beginPath();
    lpCtx.arc(hx, hy, 26, 0, Math.PI * 2);
    lpCtx.stroke();

    // Hovering drone dot
    const dy = hy + Math.sin(lpTick * 3) * 5;
    lpCtx.fillStyle = '#10b981';
    lpCtx.beginPath();
    lpCtx.arc(hx, dy, 5, 0, Math.PI * 2);
    lpCtx.fill();

    lpCtx.fillStyle = '#ffffff';
    lpCtx.font = 'bold 9px monospace';
    lpCtx.textAlign = 'center';
    lpCtx.fillText('ZONE A // FLIGHT CAGE', hx, 32);

    // Zone B: Simulator Stations (Top Right)
    const z2Active = activeZoneIdx === 1;
    lpCtx.fillStyle = z2Active
      ? 'rgba(56, 189, 248, 0.12)'
      : 'rgba(56, 189, 248, 0.04)';
    lpCtx.fillRect(w * 0.53, 15, w * 0.43, (h - 35) / 2);
    lpCtx.strokeStyle = z2Active ? '#38bdf8' : 'rgba(56, 189, 248, 0.3)';
    lpCtx.lineWidth = z2Active ? 2 : 1;
    lpCtx.strokeRect(w * 0.53, 15, w * 0.43, (h - 35) / 2);

    lpCtx.fillStyle = '#38bdf8';
    lpCtx.font = 'bold 9px monospace';
    lpCtx.textAlign = 'center';
    lpCtx.fillText('ZONE B // SIM COCKPITS', w * 0.53 + (w * 0.43) / 2, 32);

    // Zone C: Robotics Assembly Bench (Bottom Right)
    const z3Active = activeZoneIdx === 2;
    const z3y = 20 + (h - 35) / 2;
    lpCtx.fillStyle = z3Active
      ? 'rgba(16, 185, 129, 0.12)'
      : 'rgba(16, 185, 129, 0.04)';
    lpCtx.fillRect(w * 0.53, z3y, w * 0.43, (h - 35) / 2);
    lpCtx.strokeStyle = z3Active ? '#10b981' : 'rgba(16, 185, 129, 0.3)';
    lpCtx.lineWidth = z3Active ? 2 : 1;
    lpCtx.strokeRect(w * 0.53, z3y, w * 0.43, (h - 35) / 2);

    lpCtx.fillStyle = '#10b981';
    lpCtx.font = 'bold 9px monospace';
    lpCtx.textAlign = 'center';
    lpCtx.fillText(
      'ZONE C // ROBOTICS BENCH',
      w * 0.53 + (w * 0.43) / 2,
      z3y + 18
    );

    requestAnimationFrame(drawLabFloorplan);
  }
  drawLabFloorplan();

  // Direct click interaction on floorplan canvas
  lCanvas.addEventListener('click', (e) => {
    const rect = lCanvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const w = rect.width;
    const h = rect.height;

    let clickedIdx;
    if (mx < w * 0.5) {
      clickedIdx = 0; // Zone A: Netted Flight Arena
    } else if (my < 20 + (h - 35) / 2) {
      clickedIdx = 1; // Zone B: CAD & Pilot Simulators
    } else {
      clickedIdx = 2; // Zone C: Robotics Bench
    }

    if (zoneBtns[clickedIdx]) {
      zoneBtns[clickedIdx].click();
    }
  });

  zoneBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      zoneBtns.forEach((b) => {
        b.className =
          'lab-zone-btn py-1.5 px-2.5 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white font-mono text-xs font-semibold transition-colors duration-200';
      });
      btn.className =
        'lab-zone-btn active py-1.5 px-2.5 rounded-lg bg-gold text-black font-mono text-xs font-bold transition-colors duration-200 shadow-sm';

      const idx = parseInt(btn.getAttribute('data-lab-zone'), 10);
      activeZoneIdx = idx;
      const z = zones[idx];
      if (z) {
        zoneTitle.textContent = z.name;
        zoneStatus.textContent = z.status;
        zoneDesc.textContent = z.desc;
      }
    });
  });

  // --- 3-Year Curriculum Tab Switcher ---
  const currBtns = document.querySelectorAll('.curr-year-btn');
  const currTag = document.getElementById('currModuleTag');
  const currTitle = document.getElementById('currTitle');
  const currDesc = document.getElementById('currDesc');
  const currChecklist = document.getElementById('currChecklist');

  const curriculumData = {
    1: {
      tag: 'ACADEMIC MODULE 101 // FLIGHT FOUNDATIONS',
      title: 'Drone Assembly, Safety & Basic Piloting',
      desc: 'Students assemble quadcopters from bare frames, master safe soldering on power distribution boards, and log mandatory simulator flight hours before transitioning to indoor cage piloting.',
      checks: [
        'Hands-on drone assembly, motor wiring & soldering safety',
        'Radio controller setup & emergency safety switches',
        '20 Hours certified simulator practice (hovering, navigation, winds)',
        'Basic drone flight rules and safety standards',
      ],
    },
    2: {
      tag: 'ACADEMIC MODULE 201 // AUTONOMOUS DRONES',
      title: 'Sensors, Camera Mapping & Autonomous Flight',
      desc: 'Students add smart sensors, cameras, and onboard micro-computers (Raspberry Pi & Jetson) so drones fly preset GPS routes and avoid obstacles on their own.',
      checks: [
        'Autonomous waypoint navigation (plan and fly automated routes)',
        'Obstacle avoidance with cameras and distance sensors',
        'Aerial photography, 3D terrain mapping & crop health scanning',
        'Automated return-to-home and low-battery safety fail-safes',
      ],
    },
    3: {
      tag: 'ACADEMIC MODULE 301 // ROBOTICS & SWARMS',
      title: 'Robotic Arms, Swarms & Industry Automation',
      desc: 'Advanced students program 6-axis robotic arms and coordinate multi-drone flight teams for automated factory and inspection tasks.',
      checks: [
        'Coordinated multi-drone flight teams communicating in real time',
        'Onboard AI vision for recognizing objects and defects from the air',
        'Programming 6-axis robotic arms for sorting and assembly',
        'Final capstone engineering project evaluated with industry partners',
      ],
    },
  };

  currBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currBtns.forEach((b) => {
        b.className =
          'curr-year-btn py-2 px-2 rounded-lg font-mono text-xs font-semibold text-center transition-colors duration-200 text-white/60 hover:text-white';
      });
      btn.className =
        'curr-year-btn active py-2 px-2 rounded-lg font-mono text-xs font-bold text-center transition-colors duration-200 bg-gold text-black shadow-sm';

      const yr = btn.getAttribute('data-curriculum-year');
      const data = curriculumData[yr];
      if (data) {
        currTag.textContent = data.tag;
        currTitle.textContent = data.title;
        currDesc.textContent = data.desc;
        currChecklist.innerHTML = data.checks
          .map((c) => `<div>&check; ${c}</div>`)
          .join('');
      }
    });
  });
}

export function initAtlasLabSection() {
  if (typeof document === 'undefined') return;
  const section = document.querySelector('.atlas-lab-section');
  if (!section) return;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const words = section.querySelectorAll('.atlas-word');
  const cards = section.querySelectorAll('.atlas-card');
  const drawStrokes = section.querySelectorAll('.atlas-draw-stroke');

  drawStrokes.forEach((stroke) => {
    try {
      const length = stroke.getTotalLength ? stroke.getTotalLength() : 800;
      stroke.style.strokeDasharray = length;
      stroke.style.strokeDashoffset = prefersReducedMotion ? '0' : length;
    } catch {
      stroke.style.strokeDashoffset = '0';
    }
  });

  if (prefersReducedMotion) {
    section.classList.add('atlas-revealed');
    words.forEach((w) => {
      w.style.opacity = '1';
      w.style.transform = 'none';
    });
    cards.forEach((c) => {
      c.style.opacity = '1';
      c.style.transform = 'none';
    });
    drawStrokes.forEach((s) => {
      s.style.strokeDashoffset = '0';
    });
    return;
  }

  // Set initial states for entrance animation
  words.forEach((w) => {
    w.style.opacity = '0';
    w.style.transform = 'translateY(16px)';
  });

  cards.forEach((c) => {
    c.style.opacity = '0';
    c.style.transform = 'translateY(24px)';
  });

  let hasEntered = false;

  const revealSection = () => {
    if (hasEntered) return;
    hasEntered = true;

    // 0. Smoothly reveal the entire section and aura bloom
    section.classList.add('atlas-revealed');

    // 1. Headline words rise first (staggered)
    words.forEach((word, idx) => {
      word.animate(
        [
          { opacity: 0, transform: 'translateY(16px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        {
          duration: 650,
          delay: idx * 45,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          fill: 'forwards',
        }
      );
    });

    // 2. Bento cards fade and rise with 90ms stagger
    cards.forEach((card, idx) => {
      const cardAnim = card.animate(
        [
          { opacity: 0, transform: 'translateY(24px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        {
          duration: 750,
          delay: 180 + idx * 90,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          fill: 'forwards',
        }
      );

      // 3. SVG strokes draw in once as cards appear
      cardAnim.onfinish = () => {
        card.querySelectorAll('.atlas-draw-stroke').forEach((path) => {
          try {
            const len = path.getTotalLength ? path.getTotalLength() : 800;
            path.animate(
              [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
              {
                duration: 1200,
                easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
                fill: 'forwards',
              }
            );
          } catch {
            path.style.strokeDashoffset = '0';
          }
        });
      };
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealSection();
          observer.unobserve(section);
        }
      });
    },
    { threshold: 0.08 }
  );

  observer.observe(section);

  if (typeof window !== 'undefined' && window.location.hash === '#compute') {
    revealSection();
  }

  observer.observe(section);
}

export function initAllHardwareInteractions() {
  initHeroConsole();
  initAtlasLabSection();
  initFacilityCta();
  initTopologySimulator();
  initVisualDisplays();
  initAvSpaceSimulator();
  initWhiteboardCanvas();
  initDroneLabEngine();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllHardwareInteractions);
  } else {
    initAllHardwareInteractions();
  }
}
