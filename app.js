/* =====================================================================
   CẤU HÌNH TOÀN BỘ NỘI DUNG THIỆP (Chỉnh trực tiếp tại đây — cập nhật ngay!)
   ===================================================================== */
const CONFIG = {
  // 1. CHỮ & LỜI CHÚC
  introHint: '🎧 Bật âm thanh lên cho trọn cảm xúc nha',            // Nhắc nhẹ trên màn hình chờ mở quà
  introButtonText: 'Chạm để mở món quà Năm Mới thứ 8 ♡',            // Nút mở quà (đồng thời kích hoạt nhạc)
  openingBadge: '✦ Chào Năm Mới · Đón Giao Thừa Thứ 8 Bên Nhau ✦', // Dòng nhỏ phía trên tiêu đề mở màn
  openingTitle: 'HAPPY NEW YEAR',                                   // Tiêu đề chính phát sáng ở Màn 1
  openingSubtitle: '8 cái năm mới bên nhau thật dịu dàng ♡',        // Dòng phụ dưới tiêu đề Màn 1

  letterBadge: '♡ 8 Mùa Năm Mới',                                   // Nhãn nhỏ góc trái đầu thư
  letterTitle: 'Gửi em yêu của anh,',                               // Tiêu đề đầu bức thư (Màn 2)
  letterBody: `Chúc mừng năm mới em yêu của anh! ✨

Vậy là tụi mình lại cùng nhau bước sang cái năm mới thứ 8 rồi đó. Ngoảnh đi ngoảnh lại, từ những mùa giao thừa đầu tiên còn ngại ngùng cho tới tận bây giờ, điều làm anh thấy may mắn nhất vẫn luôn là mỗi lúc sang năm mới đều có em ở ngay bên cạnh.

Một năm vừa qua tụi mình đã có thêm bao nhiêu là kỷ niệm đẹp — vẫn nhớ cảm giác trời lạnh ở Đà Lạt nhưng đứng cạnh em lại thấy ấm áp vô cùng - những ngày dạo bước trên những con phố ở Đà Nẵng nắm tay em cùng đi. Cảm ơn em vì suốt 8 năm qua đã luôn kiên nhẫn, bao dung và cùng anh đi qua đủ mọi vui buồn mà chưa từng buông tay.

Bước sang năm mới, anh không mong gì quá lớn lao, chỉ mong em luôn thật khỏe mạnh, ăn ngon ngủ kỹ, bớt lo toan và lúc nào cũng giữ nụ cười rạng rỡ mà anh thương nhất. Có chuyện gì vui buồn cứ kể anh nghe, anh vẫn luôn ở đây làm chỗ dựa cho em nha.

Đọc hết thư rồi thì bấm "Đã đọc xong" để đi ngắm bầu trời sao đêm nay cùng anh nhé ♡`,
  letterSign: '— Mãi thương em ♡',                                  // Chữ ký cuối thư

  transitionText:                                                   // Câu chữ lãng mạn khi chuyển từ Màn 2 sang Màn 3
    'Cảm ơn em vì 8 mùa năm mới tuyệt vời đã qua... Cùng anh đi ngắm sao đêm nay nhé!',
  finaleEyebrow: '✦ Happy New Year · 8th New Year Together ✦',      // Dòng nhỏ phía trên tiêu đề Màn 4
  finaleTitle: 'Đón Thật Nhiều Năm Mới Cùng Nhau Nhé ♡',           // Tiêu đề ở Màn 4

  // 2. NHẠC NỀN CỤC BỘ & NHỊP MÀN 1 (tự phát ở lần chạm/click đầu tiên, lặp lại liên tục)
  musicSrc: 'assets/music.mp3',                                     // Đường dẫn file nhạc (.mp3 / .wav / .ogg)
  musicVolume: 0.6,                                                 // Âm lượng nhạc nền (từ 0.0 đến 1.0)
  act1DurationSec: 10,                                              // Thời gian bắn pháo hoa Màn 1 (giây) — chỉnh cho khớp đoạn dạo đầu bài nhạc

  // 3. ẢNH NHÂN VẬT (PNG/WebP nền trong suốt)
  characters: {
    boyHand: 'assets/boy-hand.png',                                 // Ảnh bạn nam đưa tay (Màn 3)
    coupleBack: 'assets/couple-back.png',                           // Ảnh hai bạn nắm tay nhìn từ sau (Màn 3)
    coupleKiss: 'assets/couple-kiss.png',                           // Ảnh hai bạn hôn nhau (Màn 4)
  },

  // 4. 8 ẢNH ĐÓN 8 MÙA NĂM MỚI POLAROID (Màn 4 — tự điền năm hoặc lời nhắn vào caption)
  photos: [
    { src: 'assets/photo-1.jpg', caption: 'Năm mới #1 · Khởi đầu ngọt ngào ♡' },
    { src: 'assets/photo-2.jpg', caption: 'Năm mới #2 · Nụ cười dịu dàng' },
    { src: 'assets/photo-3.jpg', caption: 'Năm mới #3 · Những chuyến đi xa' },
    { src: 'assets/photo-4.jpg', caption: 'Năm mới #4 · Bình yên bên em' },
    { src: 'assets/photo-5.jpg', caption: 'Năm mới #5 · Chiều hoàng hôn tím' },
    { src: 'assets/photo-6.jpg', caption: 'Năm mới #6 · Thương nhau thật nhiều' },
    { src: 'assets/photo-7.jpg', caption: 'Năm mới #7 · Chốn về ấm áp' },
    { src: 'assets/photo-8.jpg', caption: 'Năm mới #8 · Mãi bên nhau nhé ♡' },
  ],
};

(() => {
  'use strict';

  /* =====================================================================
     2. DOM REFERENCES
     ===================================================================== */
  const canvas = document.getElementById('sceneCanvas');
  const projectedLanterns = document.getElementById('projectedLanterns');
  const projectedPolaroids = document.getElementById('projectedPolaroids');
  const charBoyHandEl = document.getElementById('charBoyHand');
  const charCoupleBackEl = document.getElementById('charCoupleBack');
  const charCoupleKissEl = document.getElementById('charCoupleKiss');
  const charBoyHandImg = document.getElementById('charBoyHandImg');
  const charCoupleBackImg = document.getElementById('charCoupleBackImg');
  const charCoupleKissImg = document.getElementById('charCoupleKissImg');

  const bgMusicEl = document.getElementById('bgMusic');
  const replayBtn = document.getElementById('replayBtn');
  const musicBtn = document.getElementById('musicBtn');

  const giftGateOverlay = document.getElementById('giftGateOverlay');
  const introHintText = document.getElementById('introHintText');
  const openGiftBtn = document.getElementById('openGiftBtn');
  const openGiftBtnText = document.getElementById('openGiftBtnText');

  const act1Overlay = document.getElementById('act1Overlay');
  const act1Badge = document.getElementById('act1Badge');
  const act1Title = document.getElementById('act1Title');
  const act1Subtitle = document.getElementById('act1Subtitle');
  const act1ProgressBar = document.getElementById('act1ProgressBar');

  const act2Overlay = document.getElementById('act2Overlay');
  const envelopePrompt = document.getElementById('envelopePrompt');

  const transitionOverlay = document.getElementById('transitionOverlay');
  const transitionText = document.getElementById('transitionText');
  const bloomTransition = document.getElementById('bloomTransition');

  const letterBackdrop = document.getElementById('letterBackdrop');
  const letterCard = document.getElementById('letterCard');
  const letterBadge = document.getElementById('letterBadge');
  const letterGreeting = document.getElementById('letterGreeting');
  const letterScrollWrap = document.getElementById('letterScrollWrap');
  const letterBodyText = document.getElementById('letterBodyText');
  const letterSign = document.getElementById('letterSign');
  const closeLetterBtn = document.getElementById('closeLetterBtn');
  const finishReadBtn = document.getElementById('finishReadBtn');

  const act3Overlay = document.getElementById('act3Overlay');
  const handHotspot = document.getElementById('handHotspot');
  const meadowCaption = document.getElementById('meadowCaption');

  const act4Overlay = document.getElementById('act4Overlay');
  const finaleHeader = document.getElementById('finaleHeader');
  const finaleEyebrow = document.getElementById('finaleEyebrow');
  const finaleTitle = document.getElementById('finaleTitle');
  const finaleBottomBar = document.getElementById('finaleBottomBar');
  const launchHeartBtn = document.getElementById('launchHeartBtn');
  const openWishBtn = document.getElementById('openWishBtn');
  const reopenLetterBtn = document.getElementById('reopenLetterBtn');

  const wishBackdrop = document.getElementById('wishBackdrop');
  const closeWishBtn = document.getElementById('closeWishBtn');
  const wishInput = document.getElementById('wishInput');
  const wishCounter = document.getElementById('wishCounter');
  const releaseWishBtn = document.getElementById('releaseWishBtn');

  const photoLightbox = document.getElementById('photoLightbox');
  const lightboxPolaroid = document.getElementById('lightboxPolaroid');
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');
  const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
  const lightboxNextBtn = document.getElementById('lightboxNextBtn');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');

  /* =====================================================================
     3. NHẠC NỀN (<audio>) & HIỆU ỨNG CHUÔNG DỊU NHẸ
     ===================================================================== */
  class AudioController {
    constructor(audioEl) {
      this.el = audioEl;
      this.targetVolume = Math.max(0, Math.min(1, CONFIG.musicVolume ?? 0.6));
      this.isPlaying = false;
      this.userMuted = false;
      this.unlocked = false;
      this.sfxCtx = null;

      this.el.src = CONFIG.musicSrc;
      this.el.loop = true;
      this.el.volume = 0;

      // Đồng bộ trạng thái nút âm lượng ban đầu
      this.updateButtonUI();
      this.bindFirstInteractionAutoplay();
    }

    updateButtonUI() {
      musicBtn.classList.toggle('playing', this.isPlaying && !this.userMuted);
      musicBtn.classList.toggle('muted', this.userMuted);
    }

    bindFirstInteractionAutoplay() {
      const unlock = (e) => {
        // Khi màn chờ mở quà đang hiện thì để nút "Mở quà" tự khởi động nhạc đúng nhịp pháo hoa đầu tiên
        if (giftGateOverlay && giftGateOverlay.classList.contains('active')) {
          return;
        }
        // Nếu người dùng bấm thẳng nút tắt tiếng ngay lần đầu thì tôn trọng thao tác nút đó
        if (e.target && e.target.closest && e.target.closest('#musicBtn')) {
          this.removeUnlockListeners(unlock);
          return;
        }
        this.unlocked = true;
        this.removeUnlockListeners(unlock);
        if (!this.userMuted && !this.isPlaying) {
          this.start(true);
        }
      };

      this._unlockHandler = unlock;
      window.addEventListener('pointerdown', unlock, { capture: true, passive: true });
      window.addEventListener('touchstart', unlock, { capture: true, passive: true });
      window.addEventListener('keydown', unlock, { capture: true, passive: true });
    }

    removeUnlockListeners(fn) {
      window.removeEventListener('pointerdown', fn, { capture: true });
      window.removeEventListener('touchstart', fn, { capture: true });
      window.removeEventListener('keydown', fn, { capture: true });
    }

    start(fadeIn = true) {
      this.userMuted = false;
      this.el.muted = false;
      const playPromise = this.el.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            this.isPlaying = true;
            this.updateButtonUI();
            if (fadeIn) {
              this.el.volume = 0.02;
              gsap.killTweensOf(this.el);
              gsap.to(this.el, {
                volume: this.targetVolume,
                duration: 1.1,
                ease: 'power2.out',
              });
            } else {
              this.el.volume = this.targetVolume;
            }
          })
          .catch(() => {
            // Trình duyệt chặn autoplay hoặc file assets/music.mp3 chưa được thêm vào thư mục
            this.isPlaying = false;
            this.updateButtonUI();
          });
      }
    }

    stop() {
      this.userMuted = true;
      this.isPlaying = false;
      gsap.killTweensOf(this.el);
      this.el.pause();
      this.updateButtonUI();
    }

    toggle() {
      if (this.isPlaying && !this.userMuted) {
        this.stop();
      } else {
        this.start(false);
      }
    }

    // Âm chuông gió lấp lánh nhẹ khi mở thư / chạm tay (tự tắt khi người dùng tắt âm lượng)
    playSparkleChime(notes = [72, 76, 79, 84]) {
      if (this.userMuted) return;
      try {
        if (!this.sfxCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          this.sfxCtx = new AC();
        }
        if (this.sfxCtx.state === 'suspended') {
          this.sfxCtx.resume().catch(() => {});
        }
        const now = this.sfxCtx.currentTime;
        notes.forEach((m, i) => {
          const osc = this.sfxCtx.createOscillator();
          const gain = this.sfxCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440 * Math.pow(2, (m - 69) / 12), now + i * 0.075);
          gain.gain.setValueAtTime(0.0001, now + i * 0.075);
          gain.gain.linearRampToValueAtTime(0.055 * this.targetVolume, now + i * 0.075 + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0004, now + i * 0.075 + 0.75);
          osc.connect(gain);
          gain.connect(this.sfxCtx.destination);
          osc.start(now + i * 0.075);
          osc.stop(now + i * 0.075 + 0.8);
        });
      } catch (_) {}
    }

    playSoftFireworkPop() {
      // Giữ pháo hoa im dịu để nhạc nền MP3 nghe trong trẻo nhất
    }
  }

  const audio = new AudioController(bgMusicEl);

  /* =====================================================================
     4. THREE.JS SCENE, RENDERER, RESPONSIVE CAMERA & PASTEL SKY
     ===================================================================== */
  const scene = new THREE.Scene();
  const FOG_COLOR = new THREE.Color(0x5e4a45); // Soft warm golden-brown dusk mist blending horizon into sky
  const FOG_DENSITY = 0.021;
  scene.fog = new THREE.FogExp2(FOG_COLOR, FOG_DENSITY);

  const isMobilePerf =
    window.innerWidth < 768 ||
    /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const camera = new THREE.PerspectiveCamera(
    54,
    window.innerWidth / window.innerHeight,
    0.1,
    400
  );
  const cameraTarget = new THREE.Vector3(0, 8, -20);
  camera.position.set(0, 3.2, 14);
  camera.lookAt(cameraTarget);

  function isPortrait() {
    return window.innerWidth / window.innerHeight < 0.85;
  }

  // Soft radial glow sprite texture (reused by stars, fireflies, fireworks, halos)
  function createGlowTexture(innerColor = '#fffef6', midColor = 'rgba(255,234,178,0.45)', size = 128) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    const half = size / 2;
    const grad = g.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.28, midColor);
    grad.addColorStop(0.65, 'rgba(255, 224, 148, 0.12)');
    grad.addColorStop(1, 'rgba(255, 224, 148, 0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  const softGlowTex = createGlowTexture('#fffef6', 'rgba(255,240,198,0.58)', 128);
  const warmGlowTex = createGlowTexture('#fffdf0', 'rgba(255,218,138,0.55)', 128);
  const pinkGlowTex = createGlowTexture('#fffbf0', 'rgba(255,224,148,0.52)', 128);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xe8dcc2, 0.88);
  scene.add(ambientLight);

  const moonLight = new THREE.DirectionalLight(0xfff0cc, 0.9);
  moonLight.position.set(16, 30, -24);
  scene.add(moonLight);

  const roseRimLight = new THREE.PointLight(0xffdc96, 1.15, 45);
  roseRimLight.position.set(0, 6, 8);
  scene.add(roseRimLight);

  /* --- 4A. PASTEL ANIME GRADIENT NIGHT SKY DOME --- */
  const skyUniforms = {
    uTime: { value: 0 },
  };

  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(180, 48, 32),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: skyUniforms,
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vWorldPos;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

          // Deep indigo zenith -> midnight slate -> warm amber-indigo -> honey champagne horizon
          vec3 cZenith  = vec3(0.055, 0.055, 0.145);
          vec3 cUpper   = vec3(0.130, 0.118, 0.250);
          vec3 cMid     = vec3(0.305, 0.242, 0.305);
          vec3 cHorizon = vec3(0.685, 0.515, 0.375);
          vec3 cWarm    = vec3(0.940, 0.805, 0.575);

          vec3 col = mix(cWarm, cHorizon, smoothstep(0.45, 0.52, h));
          col = mix(col, cMid, smoothstep(0.50, 0.64, h));
          col = mix(col, cUpper, smoothstep(0.60, 0.78, h));
          col = mix(col, cZenith, smoothstep(0.75, 0.96, h));

          // Soft dreamy anime nebula / warm golden-blush clouds
          vec2 uv = dir.xz / (abs(dir.y) + 0.35);
          float n1 = noise(uv * 1.4 + vec2(uTime * 0.012, 0.0));
          float n2 = noise(uv * 2.8 - vec2(0.0, uTime * 0.008));
          float cloud = smoothstep(0.42, 0.85, n1 * 0.65 + n2 * 0.35);
          float band = smoothstep(0.48, 0.65, h) * (1.0 - smoothstep(0.72, 0.92, h));
          col += vec3(0.32, 0.23, 0.19) * cloud * band * 0.55;

          // Diagonal Milky Way starlight band across the vast Xinjiang night sky
          float mwDist = dir.x * 0.72 - dir.y * 0.62 + 0.16;
          float mwBand = exp(-pow(mwDist, 2.0) * 11.5);
          float mwCore = exp(-pow(mwDist, 2.0) * 34.0);
          float mwDust = noise(uv * 3.6 + vec2(1.4, -uTime * 0.006)) * 0.65 + noise(uv * 7.2) * 0.35;
          float mwSkyMask = smoothstep(0.51, 0.74, h);
          col += vec3(0.28, 0.25, 0.34) * mwBand * (0.55 + 0.75 * mwDust) * mwSkyMask * 0.85;
          col += vec3(0.34, 0.30, 0.24) * mwCore * mwDust * mwSkyMask * 0.65;

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
  );
  scene.add(skyDome);

  /* --- 4B. CRESCENT MOON & DREAMY HALO --- */
  function createCrescentMoonTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');

    // Outer dreamy aura (drawn first so moon sits cleanly on top with zero dark cutout)
    const aura = g.createRadialGradient(128, 128, 14, 128, 128, 124);
    aura.addColorStop(0, 'rgba(255, 244, 196, 0.54)');
    aura.addColorStop(0.38, 'rgba(255, 220, 142, 0.24)');
    aura.addColorStop(1, 'rgba(255, 220, 142, 0)');
    g.fillStyle = aura;
    g.fillRect(0, 0, 256, 256);

    // Build crisp crescent on an offscreen canvas so destination-out never punches into the aura
    const mc = document.createElement('canvas');
    mc.width = 256;
    mc.height = 256;
    const mg = mc.getContext('2d');
    mg.beginPath();
    mg.arc(128, 128, 42, 0, Math.PI * 2);
    mg.fillStyle = '#fff9e6';
    mg.fill();
    mg.globalCompositeOperation = 'destination-out';
    mg.beginPath();
    mg.arc(146, 118, 36, 0, Math.PI * 2);
    mg.fill();

    // Composite glowing crescent onto aura
    g.save();
    g.shadowColor = '#ffe9b0';
    g.shadowBlur = 24;
    g.drawImage(mc, 0, 0);
    g.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  const moonSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createCrescentMoonTexture(),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    })
  );
  moonSprite.position.set(16, 46, -78);
  moonSprite.scale.set(15, 15, 1);
  scene.add(moonSprite);

  function updateMoonResponsivePosition() {
    if (isPortrait()) {
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      const xSpan = THREE.MathUtils.clamp(aspect / 0.465, 0.92, 1.22);
      moonSprite.position.set(16.5 * xSpan, 54, -78);
      moonSprite.scale.set(12.5, 12.5, 1);
    } else {
      moonSprite.position.set(34, 42, -78);
      moonSprite.scale.set(16.5, 16.5, 1);
    }
  }

  /* --- 4C. MULTI-LAYER TWINKLING 3D STARFIELD --- */
  const starUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
  };

  function createStarfield() {
    const count = 1350;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);

    const palette = [
      new THREE.Color('#fffef7'),
      new THREE.Color('#fff2bf'),
      new THREE.Color('#ffe594'),
      new THREE.Color('#ffe8c8'),
      new THREE.Color('#d8eaff'),
    ];

    for (let i = 0; i < count; i++) {
      const r = 68 + Math.random() * 88;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(0.06 + Math.random() * 0.94); // Upper hemisphere

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) - 3;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      sizes[i] = Math.random() < 0.14 ? 4.8 + Math.random() * 4.2 : 1.8 + Math.random() * 2.6;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        ...starUniforms,
        uMap: { value: softGlowTex },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vColor = color;
          float twinkle = 0.55 + 0.45 * sin(uTime * 1.9 + aPhase);
          vAlpha = twinkle;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (160.0 / -mvPos.z) * uPixelRatio * (0.8 + 0.35 * twinkle);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          gl_FragColor = vec4(vColor, tex.a * vAlpha);
        }
      `,
    });

    const pts = new THREE.Points(geo, mat);
    scene.add(pts);
    return pts;
  }

  const starField = createStarfield();

  /* --- 4D. XINJIANG STEPPE (THẢO NGUYÊN TÂN CƯƠNG), TIANSHAN MOUNTAINS, SPRUCES & FINE GRASS --- */
  const fogUniforms = {
    uFogColor: { value: FOG_COLOR.clone() },
    uFogDensity: { value: FOG_DENSITY },
  };

  // World-space height function: sweeping silk-like undulating Xinjiang steppe hills (Ili / Nalati)
  function getMeadowHeight(wx, wz) {
    const absX = Math.abs(wx);
    // Broad open steppe meadow with silky flowing rolling hills rising gracefully on both flanks
    const sideT = Math.min(1, Math.max(0, (absX - 2.4) / 19.0));
    const silkHills = sideT * sideT * (3 - 2 * sideT) * 3.85;
    // Long-wavelength smooth steppe ribbons
    const ribbon1 = Math.sin(wx * 0.062 + wz * 0.032) * 0.62;
    const ribbon2 = Math.cos(wz * 0.055 - wx * 0.042 + 0.8) * 0.48;
    const ribbon3 = Math.sin((wx * 0.038 - wz * 0.048) + 1.5) * 0.34;
    const centerSmooth = 0.18 + 0.82 * sideT;
    const farSlope = Math.max(0, (-wz - 24) * 0.045);
    return -0.26 + silkHills + (ribbon1 + ribbon2 + ribbon3) * centerSmooth + farSlope;
  }

  // Rolling Xinjiang Steppe Terrain with velvety moonlit indigo-moss shading & seamless horizon fog
  function createRollingMeadowGround() {
    const segs = isMobilePerf ? 60 : 90;
    const geo = new THREE.PlaneGeometry(150, 125, segs, segs);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i);
      const wz = pos.getZ(i) - 22;
      pos.setZ(i, wz);
      pos.setY(i, getMeadowHeight(wx, wz));
    }
    geo.computeVertexNormals();

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: skyUniforms.uTime,
        ...fogUniforms,
      },
      vertexShader: `
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying float vFogDepth;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vNormal = normalize(mat3(modelMatrix) * normal);
          vec4 mvPos = viewMatrix * wp;
          vFogDepth = -mvPos.z;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uFogColor;
        uniform float uFogDensity;
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying float vFogDepth;

        float hash21(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        float noise2D(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        void main() {
          // Velvety Xinjiang steppe shading: deep indigo-moss valleys -> muted sage-emerald slopes -> warm moonlight crests
          vec3 moonDir = normalize(vec3(0.32, 0.76, -0.56));
          float diff = clamp(dot(vNormal, moonDir) * 0.5 + 0.5, 0.0, 1.0);
          float velvetTex = noise2D(vWorldPos.xz * 0.35) * 0.6 + noise2D(vWorldPos.xz * 0.95) * 0.4;

          vec3 valleyCol = vec3(0.052, 0.085, 0.145); // Deep indigo-pine shadow
          vec3 mossCol   = vec3(0.115, 0.205, 0.245); // Soft night moss-teal steppe
          vec3 crestCol  = vec3(0.335, 0.325, 0.255); // Warm moonlit butter-sage crest

          vec3 col = mix(valleyCol, mossCol, smoothstep(0.18, 0.72, diff * 0.85 + velvetTex * 0.22));
          col = mix(col, crestCol, smoothstep(0.62, 1.0, diff) * 0.48);

          // Soft moonlit silk sheen flowing along the open center steppe
          float silkPath = exp(-pow(vWorldPos.x * 0.22, 2.0)) * smoothstep(6.0, -28.0, vWorldPos.z);
          col += vec3(0.085, 0.09, 0.065) * silkPath;

          // Seamless FogExp2 blend into warm golden-dusk horizon mist
          float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
          col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);
    return mesh;
  }

  createRollingMeadowGround();

  // Layered Tianshan Mountain Range Silhouettes (Dãy núi Thiên Sơn mờ ảo với đỉnh phớt ánh trăng)
  function createDistantHillSilhouettes() {
    const group = new THREE.Group();
    const layers = [
      {
        z: -50,
        width: 190,
        baseY: -4.5,
        peakHeight: 8.6,
        freq1: 0.038,
        freq2: 0.095,
        freq3: 0.18,
        phase: 0.7,
        sharpness: 0.35, // Rolling alpine foothills
        topColor: new THREE.Color('#23253c'),
        snowRim: new THREE.Color('#7a746c'),
        mistColor: new THREE.Color('#6b5343'),
        opacity: 0.95,
      },
      {
        z: -74,
        width: 240,
        baseY: -5.5,
        peakHeight: 16.5,
        freq1: 0.026,
        freq2: 0.068,
        freq3: 0.145,
        phase: 2.3,
        sharpness: 0.72, // Majestic mid Tianshan peaks
        topColor: new THREE.Color('#34324a'),
        snowRim: new THREE.Color('#cbbd9e'),
        mistColor: new THREE.Color('#8c6d4d'),
        opacity: 0.88,
      },
      {
        z: -102,
        width: 300,
        baseY: -6.5,
        peakHeight: 23.5,
        freq1: 0.019,
        freq2: 0.052,
        freq3: 0.115,
        phase: 4.1,
        sharpness: 0.92, // High snow-dusted Tianshan range dissolving in twilight mist
        topColor: new THREE.Color('#4c4558'),
        snowRim: new THREE.Color('#efe2be'),
        mistColor: new THREE.Color('#b89365'),
        opacity: 0.78,
      },
    ];

    const hillProfiles = [];

    layers.forEach((cfg) => {
      const segX = 140;
      const geo = new THREE.PlaneGeometry(cfg.width, 1, segX, 1);
      const pos = geo.attributes.position;
      const profileFn = (x) => {
        // Gentle scenic saddle dip in center to frame stars & fireworks while towering flanks rise on both sides
        const valleyDip = 0.62 + 0.38 * Math.min(1, Math.abs(x) / 30);
        // Ridged alpine noise: 1 - |sin| creates crisp mountain peaks like Tianshan
        const peak1 = 1.0 - Math.abs(Math.sin(x * cfg.freq1 + cfg.phase));
        const peak2 = 1.0 - Math.abs(Math.sin(x * cfg.freq2 - cfg.phase * 1.3));
        const crag = 1.0 - Math.abs(Math.cos(x * cfg.freq3 + 0.9));
        const smooth = Math.sin(x * cfg.freq1 * 0.8 + cfg.phase) * 0.5 + 0.5;
        const alpine = Math.pow(peak1 * 0.56 + peak2 * 0.3 + crag * 0.14, 1.0 + cfg.sharpness * 0.45);
        const ridge = smooth * (1 - cfg.sharpness * 0.5) + alpine * (0.5 + cfg.sharpness * 0.5);
        return cfg.baseY + 4.0 + ridge * cfg.peakHeight * valleyDip;
      };
      hillProfiles.push({ z: cfg.z, width: cfg.width, profileFn });

      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        if (y > 0) {
          pos.setY(i, profileFn(x));
        } else {
          pos.setY(i, cfg.baseY - 4.0);
        }
      }
      geo.computeVertexNormals();

      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTopCol: { value: cfg.topColor },
          uSnowRim: { value: cfg.snowRim },
          uMistCol: { value: cfg.mistColor },
          uOpacity: { value: cfg.opacity },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 uTopCol;
          uniform vec3 uSnowRim;
          uniform vec3 uMistCol;
          uniform float uOpacity;
          varying vec2 vUv;
          void main() {
            // Soft misty base fading up to dark mountain body + delicate moonlit snow rim along peak crests
            vec3 col = mix(uMistCol, uTopCol, smoothstep(0.12, 0.78, vUv.y));
            float crestGlow = smoothstep(0.84, 0.99, vUv.y);
            col = mix(col, uSnowRim, crestGlow * 0.48);
            float edge = smoothstep(0.0, 0.10, vUv.x) * smoothstep(1.0, 0.90, vUv.x);
            float ridgeSoft = smoothstep(1.0, 0.96, vUv.y);
            gl_FragColor = vec4(col, uOpacity * edge * ridgeSoft);
          }
        `,
      });

      const ridgeMesh = new THREE.Mesh(geo, mat);
      ridgeMesh.position.set(0, 0, cfg.z);
      group.add(ridgeMesh);
    });

    scene.add(group);
    return { group, hillProfiles };
  }

  const { hillProfiles } = createDistantHillSilhouettes();

  // Distant Xinjiang Spruce Trees (Rừng thông vân sam cao mảnh dọc sườn đồi xa — 1 InstancedMesh draw call)
  function createDistantSpruceTrees() {
    const treeCount = isMobilePerf ? 95 : 155;

    // Slender tiered spruce silhouette geometry (4 stacked pine-bough triangles — crisp & ultra-fast)
    const verts = new Float32Array([
      // Bottom tier
      -0.46, 0.15, 0,   0.46, 0.15, 0,   0.0, 1.15, 0,
      // Lower-mid tier
      -0.38, 0.75, 0,   0.38, 0.75, 0,   0.0, 1.85, 0,
      // Upper-mid tier
      -0.28, 1.35, 0,   0.28, 1.35, 0,   0.0, 2.45, 0,
      // Tall slender spire tip
      -0.17, 1.95, 0,   0.17, 1.95, 0,   0.0, 3.05, 0,
    ]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));

    const mat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      transparent: true,
      uniforms: { ...fogUniforms },
      vertexShader: `
        varying float vH;
        varying float vFogDepth;
        void main() {
          vH = clamp(position.y / 3.05, 0.0, 1.0);
          vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
          vec4 mvPos = viewMatrix * wp;
          vFogDepth = -mvPos.z;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uFogColor;
        uniform float uFogDensity;
        varying float vH;
        varying float vFogDepth;
        void main() {
          // Dark conifer silhouette with gentle moonlight rim near the spire tip
          vec3 baseCol = vec3(0.055, 0.075, 0.125);
          vec3 tipCol  = vec3(0.14, 0.16, 0.22);
          vec3 col = mix(baseCol, tipCol, smoothstep(0.35, 1.0, vH));
          float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
          col = mix(col, uFogColor, clamp(fogFactor * 0.92, 0.0, 1.0));
          gl_FragColor = vec4(col, 0.95);
        }
      `,
    });

    const mesh = new THREE.InstancedMesh(geo, mat, treeCount);
    const dummy = new THREE.Object3D();

    // Organic spruce groves along left & right distant steppe slopes (keeping center sky vista open!)
    const groves = [
      { cx: -22, spreadX: 9,  cz: -34, spreadZ: 8,  weight: 0.24 },
      { cx: -11, spreadX: 4.5, cz: -38, spreadZ: 6, weight: 0.15 },
      { cx:  12, spreadX: 5,  cz: -36, spreadZ: 7,  weight: 0.18 },
      { cx:  24, spreadX: 10, cz: -33, spreadZ: 9,  weight: 0.25 },
      { cx: -32, spreadX: 9,  cz: -42, spreadZ: 6,  weight: 0.09 },
      { cx:  34, spreadX: 9,  cz: -42, spreadZ: 6,  weight: 0.09 },
    ];

    for (let i = 0; i < treeCount; i++) {
      let r = Math.random();
      let g = groves[0];
      for (const grove of groves) {
        if (r <= grove.weight) {
          g = grove;
          break;
        }
        r -= grove.weight;
      }

      const tx = g.cx + ((Math.random() + Math.random()) - 1) * g.spreadX;
      const tz = g.cz + (Math.random() - 0.5) * g.spreadZ;
      const ty = getMeadowHeight(tx, tz) - 0.12;
      const hScale = 0.85 + Math.random() * 1.15;
      const wScale = 0.72 + Math.random() * 0.45;

      dummy.position.set(tx, ty, tz);
      dummy.rotation.y = (Math.random() - 0.5) * 0.45; // Face broadly toward camera
      dummy.scale.set(wScale, hScale, wScale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  }

  createDistantSpruceTrees();

  // Warm Distant Nomad Yurt / Valley Twinkling Lights beneath Tianshan Foothills
  const valleyLightsUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    uMap: { value: warmGlowTex },
  };

  function createDistantDaLatLights() {
    // Subtle sparse golden camp/yurt lights nestled along distant valley slopes
    const clusters = [
      { cx: -24, spreadX: 10, count: 22, layerIdx: 0 },
      { cx: -9,  spreadX: 6,  count: 14, layerIdx: 1 },
      { cx: 15,  spreadX: 10, count: 22, layerIdx: 0 },
      { cx: 28,  spreadX: 11, count: 18, layerIdx: 1 },
      { cx: 2,   spreadX: 7,  count: 12, layerIdx: 0 },
    ];

    const total = clusters.reduce((acc, c) => acc + c.count, 0);
    const positions = new Float32Array(total * 3);
    const colors = new Float32Array(total * 3);
    const sizes = new Float32Array(total);
    const phases = new Float32Array(total);

    const lightColors = [
      new THREE.Color('#ffe49e'), // Warm camp lantern gold
      new THREE.Color('#ffcf78'), // Amber hearth glow
      new THREE.Color('#fff2c4'), // Soft cream shimmer
      new THREE.Color('#ffc4a3'), // Warm peach lantern
    ];

    let idx = 0;
    clusters.forEach((cl) => {
      const prof = hillProfiles[cl.layerIdx];
      for (let i = 0; i < cl.count; i++) {
        const rx = ((Math.random() + Math.random()) - 1) * cl.spreadX;
        const x = cl.cx + rx;
        const ridgeY = prof.profileFn(x);
        const y = ridgeY - 1.4 - Math.random() * 2.4;
        const z = prof.z + 1.8 + Math.random() * 2.5;

        positions[idx * 3] = x;
        positions[idx * 3 + 1] = y;
        positions[idx * 3 + 2] = z;

        const c = lightColors[Math.floor(Math.random() * lightColors.length)];
        colors[idx * 3] = c.r;
        colors[idx * 3 + 1] = c.g;
        colors[idx * 3 + 2] = c.b;

        sizes[idx] = (cl.layerIdx === 0 ? 4.2 : 3.2) + Math.random() * 4.4;
        phases[idx] = Math.random() * Math.PI * 2;
        idx++;
      }
    });

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const pts = new THREE.Points(
      geo,
      new THREE.ShaderMaterial({
        uniforms: valleyLightsUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true,
        vertexShader: `
          attribute float aSize;
          attribute float aPhase;
          uniform float uTime;
          uniform float uPixelRatio;
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            vColor = color;
            float shimmer = 0.58 + 0.42 * sin(uTime * 1.7 + aPhase);
            vAlpha = shimmer * 0.86;
            vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = aSize * (78.0 / -mvPos.z) * uPixelRatio * (0.85 + 0.25 * shimmer);
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            vec4 tex = texture2D(uMap, gl_PointCoord);
            gl_FragColor = vec4(vColor, tex.a * vAlpha);
          }
        `,
      })
    );
    scene.add(pts);
    return pts;
  }

  createDistantDaLatLights();

  // Low, Dense, Fine Xinjiang Steppe Grass Carpet (InstancedMesh + Silky Rolling Wind Waves)
  const grassUniforms = {
    uTime: { value: 0 },
    ...fogUniforms,
  };

  function createCurvedBladeGeometry() {
    // Low, slender, fine steppe grass blade (~0.46 units tall — hugs the rolling hills smoothly)
    const segments = 4;
    const baseHalfWidth = isMobilePerf ? 0.029 : 0.023;
    const bladeHeight = 0.46;

    const positions = [];
    const uvY = [];
    const indices = [];

    for (let s = 0; s <= segments; s++) {
      const t = s / segments;
      const y = t * bladeHeight;
      const halfW = baseHalfWidth * Math.pow(1 - t, 1.15);
      // Gentle natural steppe lean/curve along +Z
      const curveZ = Math.pow(t, 1.9) * 0.16;

      if (s < segments) {
        positions.push(-halfW, y, curveZ);
        positions.push(halfW, y, curveZ);
        uvY.push(t, t);
      } else {
        positions.push(0, y, curveZ + 0.025);
        uvY.push(1.0);
      }
    }

    for (let s = 0; s < segments - 1; s++) {
      const row = s * 2;
      const next = (s + 1) * 2;
      indices.push(row, row + 1, next);
      indices.push(row + 1, next + 1, next);
    }
    const lastRow = (segments - 1) * 2;
    const tipIdx = segments * 2;
    indices.push(lastRow, lastRow + 1, tipIdx);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('aFracY', new THREE.Float32BufferAttribute(uvY, 1));
    geo.setIndex(indices);
    return geo;
  }

  function createSwayingGrass() {
    // Dense velvety steppe carpet; lightweight 4-segment blades keep mobile silky 60fps
    const bladeCount = isMobilePerf ? 6400 : 13500;
    const bladeGeo = createCurvedBladeGeometry();

    const offsets = new Float32Array(bladeCount * 3);
    const angles = new Float32Array(bladeCount);
    const scales = new Float32Array(bladeCount * 2);
    const seeds = new Float32Array(bladeCount);

    for (let i = 0; i < bladeCount; i++) {
      const depthBias = Math.pow(Math.random(), 1.24);
      const wz = 7.5 - depthBias * 40.0;
      const spreadX = 11.5 + depthBias * 34.0;
      const wx = (Math.random() - 0.5) * spreadX * 2.0;

      // Low uniform steppe carpet (~0.32–0.56 units tall) — never tall spikes poking past characters!
      const hScale = 0.72 + Math.random() * 0.48;
      const wScale = 0.8 + Math.random() * 0.5;

      offsets[i * 3] = wx;
      offsets[i * 3 + 1] = getMeadowHeight(wx, wz) - 0.03;
      offsets[i * 3 + 2] = wz;

      angles[i] = Math.random() * Math.PI * 2;
      scales[i * 2] = wScale;
      scales[i * 2 + 1] = hScale;
      seeds[i] = Math.random();
    }

    bladeGeo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(offsets, 3));
    bladeGeo.setAttribute('aAngle', new THREE.InstancedBufferAttribute(angles, 1));
    bladeGeo.setAttribute('aScale', new THREE.InstancedBufferAttribute(scales, 2));
    bladeGeo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));

    const grassMat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: grassUniforms,
      vertexShader: `
        attribute float aFracY;
        attribute vec3 aOffset;
        attribute float aAngle;
        attribute vec2 aScale;
        attribute float aSeed;

        uniform float uTime;

        varying float vHeight;
        varying float vSeed;
        varying float vWindCrest;
        varying float vFogDepth;

        float hash21(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise2D(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        void main() {
          vHeight = aFracY;
          vSeed = aSeed;

          vec3 p = position;
          p.x *= aScale.x;
          p.y *= aScale.y;
          p.z *= aScale.y;

          float c = cos(aAngle);
          float s = sin(aAngle);
          vec3 rotated = vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c);

          // Silky horizontal steppe wind waves flowing smoothly across X & Z
          vec2 windUv = aOffset.xz * 0.10 + vec2(-uTime * 0.44, uTime * 0.22);
          float gustNoise = noise2D(windUv) * 2.0 - 1.0;
          float wave = sin(aOffset.x * 0.22 + aOffset.z * 0.16 - uTime * 1.55) * 0.52;
          float ripple = cos(aOffset.x * 0.45 - aOffset.z * 0.32 - uTime * 2.1 + aSeed * 6.28) * 0.14;

          float totalWind = (wave + gustNoise * 0.58 + ripple) * 0.38;
          vWindCrest = clamp(totalWind * 0.95 + 0.48, 0.0, 1.0);

          float bend = aFracY * aFracY;
          rotated.x += totalWind * bend * aScale.y;
          rotated.z += totalWind * 0.45 * bend * aScale.y;
          rotated.y -= abs(totalWind) * 0.14 * bend * aScale.y;

          vec3 worldPos = aOffset + rotated;
          vec4 mvPos = viewMatrix * modelMatrix * vec4(worldPos, 1.0);
          vFogDepth = -mvPos.z;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uFogColor;
        uniform float uFogDensity;

        varying float vHeight;
        varying float vSeed;
        varying float vWindCrest;
        varying float vFogDepth;

        void main() {
          // Soft Pastel Anime Xinjiang steppe grass gradient:
          // Root: deep indigo-moss -> Mid: muted steppe emerald-teal -> Tip: moonlit cream & butter gold
          vec3 rootCol = vec3(0.052, 0.078, 0.148);
          vec3 lowMid  = vec3(0.105, 0.215, 0.275);
          vec3 hiMid   = vec3(0.245, 0.415, 0.435);
          vec3 moonTip = mix(
            vec3(0.99, 0.92, 0.68), // Warm cream-white moonlight tip
            vec3(0.96, 0.80, 0.48), // Soft pastel butter-gold shimmer
            vSeed
          );

          vec3 col = mix(rootCol, lowMid, smoothstep(0.0, 0.4, vHeight));
          col = mix(col, hiMid, smoothstep(0.35, 0.78, vHeight));
          col = mix(col, moonTip, smoothstep(0.68, 1.0, vHeight) * (0.55 + 0.32 * vWindCrest));

          // Gentle golden shimmering highlight along silky wind wave crests
          col += vec3(0.16, 0.13, 0.06) * vWindCrest * smoothstep(0.45, 1.0, vHeight);

          // Seamless FogExp2 horizon fade
          float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
          col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const mesh = new THREE.InstancedMesh(bladeGeo, grassMat, bladeCount);
    const identity = new THREE.Matrix4();
    for (let i = 0; i < bladeCount; i++) {
      mesh.setMatrixAt(i, identity);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  }

  createSwayingGrass();

  // Scattered Low Steppe Wildflowers (Trắng kem & vàng bơ nằm thấp sát mặt cỏ)
  const wildflowerUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    uMap: { value: null },
    ...fogUniforms,
  };

  function createWildflowerTexture() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const g = c.getContext('2d');

    const glow = g.createRadialGradient(32, 32, 4, 32, 32, 30);
    glow.addColorStop(0, 'rgba(255, 252, 232, 0.92)');
    glow.addColorStop(0.55, 'rgba(255, 232, 164, 0.36)');
    glow.addColorStop(1, 'rgba(255, 232, 164, 0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, 64, 64);

    g.fillStyle = '#fffdf4';
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      const px = 32 + Math.cos(a) * 10;
      const py = 32 + Math.sin(a) * 10;
      g.beginPath();
      g.arc(px, py, 8.2, 0, Math.PI * 2);
      g.fill();
    }

    g.fillStyle = '#f5c24c';
    g.beginPath();
    g.arc(32, 32, 5.2, 0, Math.PI * 2);
    g.fill();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createMeadowWildflowers() {
    wildflowerUniforms.uMap.value = createWildflowerTexture();
    const count = isMobilePerf ? 190 : 340;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const seeds = new Float32Array(count);

    const flowerPalette = [
      new THREE.Color('#fffdf2'), // Trắng kem
      new THREE.Color('#ffea9f'), // Vàng bơ pastel
      new THREE.Color('#fff3b8'), // Vàng hoa cúc nhạt
      new THREE.Color('#ffd670'), // Vàng mật ong sáng
      new THREE.Color('#ffe2c4'), // Kem đào nhẹ
    ];

    for (let i = 0; i < count; i++) {
      const depthBias = Math.pow(Math.random(), 1.25);
      const wz = 6.2 - depthBias * 32.0;
      const spreadX = 9.0 + depthBias * 25.0;
      const wx = (Math.random() - 0.5) * spreadX * 2.0;

      // Nestled low right on top of the short steppe grass carpet
      const wy = getMeadowHeight(wx, wz) + 0.16 + Math.random() * 0.18;
      positions[i * 3] = wx;
      positions[i * 3 + 1] = wy;
      positions[i * 3 + 2] = wz;

      const c = flowerPalette[Math.floor(Math.random() * flowerPalette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      sizes[i] = 5.2 + Math.random() * 5.0;
      seeds[i] = Math.random();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const pts = new THREE.Points(
      geo,
      new THREE.ShaderMaterial({
        uniforms: wildflowerUniforms,
        transparent: true,
        depthWrite: false,
        vertexColors: true,
        vertexShader: `
          attribute float aSize;
          attribute float aSeed;
          uniform float uTime;
          uniform float uPixelRatio;
          varying vec3 vColor;
          varying float vFogDepth;
          void main() {
            vColor = color;
            vec3 pos = position;
            float wave = sin(pos.x * 0.22 + pos.z * 0.16 - uTime * 1.55) * 0.14;
            pos.x += wave;
            pos.z += wave * 0.4;
            pos.y += sin(uTime * 1.8 + aSeed * 6.28) * 0.02;

            vec4 mvPos = viewMatrix * modelMatrix * vec4(pos, 1.0);
            vFogDepth = -mvPos.z;
            gl_PointSize = aSize * (19.0 / -mvPos.z) * uPixelRatio;
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;
          uniform vec3 uFogColor;
          uniform float uFogDensity;
          varying vec3 vColor;
          varying float vFogDepth;
          void main() {
            vec4 tex = texture2D(uMap, gl_PointCoord);
            if (tex.a < 0.05) discard;
            float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
            vec3 col = mix(vColor * tex.rgb, uFogColor, clamp(fogFactor * 0.85, 0.0, 1.0));
            gl_FragColor = vec4(col, tex.a * (1.0 - fogFactor * 0.72));
          }
        `,
      })
    );
    scene.add(pts);
    return pts;
  }

  createMeadowWildflowers();

  // Keep pampasUniforms stubbed cleanly (tall upright foreground stalks removed for open Xinjiang steppe vista)
  const pampasUniforms = { uTime: { value: 0 } };

  /* --- 4E. ENHANCED WARM GOLDEN-AMBER 3D FIREFLIES (HOVERING NEAR GRASS & AIRY SKY) --- */
  const fireflyData = [];
  const fireflyCount = isMobilePerf ? 110 : 175;
  const fireflyPositions = new Float32Array(fireflyCount * 3);
  const fireflyColors = new Float32Array(fireflyCount * 3);
  const fireflySizes = new Float32Array(fireflyCount);
  const fireflyPhases = new Float32Array(fireflyCount);

  {
    const ffPalette = [
      new THREE.Color('#fff39e'), // Warm butter-gold firefly
      new THREE.Color('#ffd970'), // Honey amber glow
      new THREE.Color('#ffedb8'), // Soft cream champagne
      new THREE.Color('#ffe0a8'), // Warm peach-gold firefly
    ];
    for (let i = 0; i < fireflyCount; i++) {
      // 65% hover romantically right above the swaying grass tips; 35% drift higher into the night air
      const isLowGrass = i < fireflyCount * 0.65;
      const bx = (Math.random() - 0.5) * (isLowGrass ? 24 : 30);
      const bz = isLowGrass ? 6.5 - Math.random() * 28 : 5 - Math.random() * 32;
      const groundY = getMeadowHeight(bx, bz);
      const by = isLowGrass
        ? groundY + 0.35 + Math.random() * 1.55
        : groundY + 2.0 + Math.random() * 5.2;

      const phase = Math.random() * Math.PI * 2;
      fireflyData.push({
        bx,
        by,
        bz,
        ampX: (isLowGrass ? 0.45 : 0.75) + Math.random() * 1.15,
        ampY: (isLowGrass ? 0.22 : 0.4) + Math.random() * 0.55,
        ampZ: 0.45 + Math.random() * 1.0,
        speed: 0.42 + Math.random() * 0.72,
        phase,
      });
      fireflyPositions[i * 3] = bx;
      fireflyPositions[i * 3 + 1] = by;
      fireflyPositions[i * 3 + 2] = bz;

      const c = isLowGrass
        ? ffPalette[Math.floor(Math.random() * 3)] // Warm golden glow near the grass
        : ffPalette[i % ffPalette.length];
      fireflyColors[i * 3] = c.r;
      fireflyColors[i * 3 + 1] = c.g;
      fireflyColors[i * 3 + 2] = c.b;
      fireflySizes[i] = (isLowGrass ? 11 : 9) + Math.random() * 15;
      fireflyPhases[i] = phase;
    }
  }

  const fireflyGeo = new THREE.BufferGeometry();
  fireflyGeo.setAttribute('position', new THREE.BufferAttribute(fireflyPositions, 3));
  fireflyGeo.setAttribute('color', new THREE.BufferAttribute(fireflyColors, 3));
  fireflyGeo.setAttribute('aSize', new THREE.BufferAttribute(fireflySizes, 1));
  fireflyGeo.setAttribute('aPhase', new THREE.BufferAttribute(fireflyPhases, 1));

  const fireflyUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    uMap: { value: warmGlowTex },
  };

  const fireflySystem = new THREE.Points(
    fireflyGeo,
    new THREE.ShaderMaterial({
      uniforms: fireflyUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vGlow;
        void main() {
          vColor = color;
          float pulse = 0.5 + 0.5 * sin(uTime * 2.5 + aPhase * 2.0);
          vGlow = 0.25 + 0.75 * pow(pulse, 1.35);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * (26.0 / -mvPos.z) * uPixelRatio * (0.72 + 0.48 * vGlow);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        varying vec3 vColor;
        varying float vGlow;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          gl_FragColor = vec4(vColor, tex.a * vGlow * 0.96);
        }
      `,
    })
  );
  scene.add(fireflySystem);

  /* =====================================================================
     5. 3D PASTEL & HEART FIREWORKS ENGINE
     ===================================================================== */
  const PASTEL_FW_PALETTES = [
    [0xfff2a6, 0xfffbe0, 0xffe066], // Vàng chanh pastel
    [0xffea9f, 0xfff8dc, 0xf5c352], // Vàng bơ dịu
    [0xffe28a, 0xfff5d1, 0xf0b240], // Vàng ánh kim
    [0xfffdf2, 0xfff2c6, 0xffe49e], // Trắng kem lấp lánh
    [0xffd2a6, 0xfff0dc, 0xffb37a], // Cam đào ấm
    [0xffe8b5, 0xfff9e6, 0xf2c96b], // Champagne pastel
  ];

  const HEART_FW_PALETTES = [
    [0xffe484, 0xfff3c4, 0xffc766], // Vàng bơ & vàng ánh kim
    [0xffd670, 0xfff5d6, 0xffbfa3], // Vàng mật ong điểm nhẹ cam đào
    [0xffe094, 0xffd1c1, 0xfff7dc], // Vàng champagne điểm nhẹ vàng hồng
  ];

  const fwRockets = [];
  const fwBursts = [];

  function spawn3DFirework(options = {}) {
    const mode = options.mode || 'pastel'; // 'pastel' | 'heart' | 'ring'
    const tx = options.x !== undefined ? options.x : (Math.random() - 0.5) * 28;
    const ty = options.y !== undefined ? options.y : 10 + Math.random() * 11;
    const tz = options.z !== undefined ? options.z : -22 - Math.random() * 18;
    const startX = tx + (Math.random() - 0.5) * 3.5;
    const startY = options.startY !== undefined ? options.startY : 0.4;
    const startZ = tz + (Math.random() - 0.5) * 2.5;

    const paletteSet = mode === 'heart' ? HEART_FW_PALETTES : PASTEL_FW_PALETTES;
    const palette = paletteSet[Math.floor(Math.random() * paletteSet.length)];

    // Rocket glowing orb
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: warmGlowTex,
        color: palette[0],
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      })
    );
    sprite.position.set(startX, startY, startZ);
    sprite.scale.set(1.1, 1.1, 1);
    scene.add(sprite);

    // Rocket trail particles
    const trailMax = 14;
    const trailPos = new Float32Array(trailMax * 3);
    for (let i = 0; i < trailMax; i++) {
      trailPos[i * 3] = startX;
      trailPos[i * 3 + 1] = startY;
      trailPos[i * 3 + 2] = startZ;
    }
    const trailGeo = new THREE.BufferGeometry();
    trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
    const trailPts = new THREE.Points(
      trailGeo,
      new THREE.PointsMaterial({
        map: warmGlowTex,
        color: 0xffe9b5,
        size: 0.72,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      })
    );
    scene.add(trailPts);

    fwRockets.push({
      sprite,
      trailPts,
      trailHistory: Array.from({ length: trailMax }, () => new THREE.Vector3(startX, startY, startZ)),
      start: new THREE.Vector3(startX, startY, startZ),
      target: new THREE.Vector3(tx, ty, tz),
      elapsed: 0,
      duration: options.duration || 0.72 + Math.random() * 0.32,
      mode,
      palette,
      scale: options.scale || 1,
      onExplode: options.onExplode || null,
    });
  }

  function create3DFireworkBurst(origin, palette, mode = 'pastel', scale = 1) {
    audio.playSoftFireworkPop();

    const isHeart = mode === 'heart';
    const isRing = mode === 'ring';
    const count = isHeart ? 110 : isRing ? 75 : 105;

    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const velocities = [];

    const cObjs = palette.map((hex) => new THREE.Color(hex));

    for (let i = 0; i < count; i++) {
      positions[i * 3] = origin.x;
      positions[i * 3 + 1] = origin.y;
      positions[i * 3 + 2] = origin.z;

      let vx = 0;
      let vy = 0;
      let vz = 0;

      if (isHeart) {
        // Romantic 3D Heart burst: outer pink heart + inner gold sparkle heart
        const isInnerGold = i >= 74;
        const idx = isInnerGold ? i - 74 : i;
        const total = isInnerGold ? count - 74 : 74;
        const t = (idx / total) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        const spread = (isInnerGold ? 0.22 : 0.38) * scale;
        vx = hx * spread + (Math.random() - 0.5) * 0.45;
        vy = hy * spread + (Math.random() - 0.5) * 0.45;
        vz = (Math.random() - 0.5) * 1.1;

        const c = isInnerGold ? new THREE.Color(0xffe69e) : cObjs[i % 2];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      } else if (isRing) {
        const angle = (i / count) * Math.PI * 2;
        const speed = (5.2 + Math.random() * 1.6) * scale;
        vx = Math.cos(angle) * speed;
        vy = Math.sin(angle) * speed * 0.85;
        vz = (Math.random() - 0.5) * 1.8;

        const c = cObjs[i % cObjs.length];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      } else {
        // Fluffy spherical pastel chrysanthemum burst
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        const speed = (3.4 + Math.random() * 4.6) * scale;
        vx = Math.sin(phi) * Math.cos(theta) * speed;
        vy = Math.cos(phi) * speed;
        vz = Math.sin(phi) * Math.sin(theta) * speed;

        const c = cObjs[Math.floor(Math.random() * cObjs.length)];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      velocities.push(new THREE.Vector3(vx, vy, vz));
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      map: isHeart ? pinkGlowTex : softGlowTex,
      size: (isHeart ? 1.32 : 1.18) * scale,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    // Center soft flash glow
    const flash = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: softGlowTex,
        color: palette[0],
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      })
    );
    flash.position.copy(origin);
    flash.scale.set(6.5 * scale, 6.5 * scale, 1);
    scene.add(flash);

    fwBursts.push({
      points,
      flash,
      velocities,
      age: 0,
      maxAge: isHeart ? 2.55 : 2.1,
      gravity: isHeart ? 1.15 : 2.2,
      drag: isHeart ? 0.965 : 0.958,
      baseSize: mat.size,
    });
  }

  function updateFireworks(dt) {
    // Update rising rockets
    for (let i = fwRockets.length - 1; i >= 0; i--) {
      const r = fwRockets[i];
      r.elapsed += dt;
      const t = Math.min(1, r.elapsed / r.duration);
      const ease = 1 - Math.pow(1 - t, 2.2);

      const cur = new THREE.Vector3().lerpVectors(r.start, r.target, ease);
      cur.x += Math.sin(t * Math.PI) * 0.4;
      r.sprite.position.copy(cur);

      // Update trail
      r.trailHistory.pop();
      r.trailHistory.unshift(cur.clone());
      const arr = r.trailPts.geometry.attributes.position.array;
      for (let j = 0; j < r.trailHistory.length; j++) {
        arr[j * 3] = r.trailHistory[j].x;
        arr[j * 3 + 1] = r.trailHistory[j].y;
        arr[j * 3 + 2] = r.trailHistory[j].z;
      }
      r.trailPts.geometry.attributes.position.needsUpdate = true;

      if (t >= 1) {
        scene.remove(r.sprite);
        scene.remove(r.trailPts);
        r.sprite.material.dispose();
        r.trailPts.geometry.dispose();
        r.trailPts.material.dispose();

        create3DFireworkBurst(r.target, r.palette, r.mode, r.scale);
        if (typeof r.onExplode === 'function') r.onExplode(r.target);
        fwRockets.splice(i, 1);
      }
    }

    // Update bursts
    for (let i = fwBursts.length - 1; i >= 0; i--) {
      const b = fwBursts[i];
      b.age += dt;
      const p = b.age / b.maxAge;

      const posAttr = b.points.geometry.attributes.position;
      const arr = posAttr.array;
      const damp = Math.pow(b.drag, dt * 60);

      for (let j = 0; j < b.velocities.length; j++) {
        const v = b.velocities[j];
        v.multiplyScalar(damp);
        v.y -= b.gravity * dt;

        arr[j * 3] += v.x * dt;
        arr[j * 3 + 1] += v.y * dt;
        arr[j * 3 + 2] += v.z * dt;
      }
      posAttr.needsUpdate = true;

      // Soft twinkle fade
      const fade = Math.max(0, 1 - Math.pow(p, 1.55));
      const twinkle = 0.85 + 0.15 * Math.sin(b.age * 16);
      b.points.material.opacity = fade * twinkle;
      b.points.material.size = b.baseSize * (0.75 + 0.45 * (1 - p));

      // Flash fade
      b.flash.material.opacity = Math.max(0, 0.9 * (1 - p * 4.5));
      b.flash.scale.multiplyScalar(1 + dt * 1.4);

      if (p >= 1) {
        scene.remove(b.points);
        scene.remove(b.flash);
        b.points.geometry.dispose();
        b.points.material.dispose();
        b.flash.material.dispose();
        fwBursts.splice(i, 1);
      }
    }
  }

  /* =====================================================================
     6. 3D FLOATING CREAM & PINK ENVELOPE WITH WAX HEART SEAL (ACT 2)
     ===================================================================== */
  function createEnvelopeBodyTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 340;
    const g = c.getContext('2d');

    // Cream paper base
    const bg = g.createLinearGradient(0, 0, 0, 340);
    bg.addColorStop(0, '#fffdf5');
    bg.addColorStop(1, '#fff4dc');
    g.fillStyle = bg;
    g.fillRect(0, 0, 512, 340);

    // Soft honey-gold border trim
    g.strokeStyle = '#f0c05a';
    g.lineWidth = 14;
    g.strokeRect(10, 10, 492, 320);

    // Subtle dashed inner stitched trim
    g.save();
    g.setLineDash([10, 8]);
    g.strokeStyle = '#f5d58a';
    g.lineWidth = 3;
    g.strokeRect(24, 24, 464, 292);
    g.restore();

    // Soft diagonal envelope fold lines
    g.strokeStyle = 'rgba(224, 178, 86, 0.48)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(14, 326);
    g.lineTo(256, 156);
    g.lineTo(498, 326);
    g.stroke();

    g.beginPath();
    g.moveTo(14, 14);
    g.lineTo(190, 185);
    g.moveTo(498, 14);
    g.lineTo(322, 185);
    g.stroke();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createEnvelopeFlapTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const g = c.getContext('2d');

    g.clearRect(0, 0, 512, 256);

    // Triangular flap shape (top edge at y=0, tip pointing down at (256, 232))
    g.beginPath();
    g.moveTo(8, 6);
    g.lineTo(504, 6);
    g.lineTo(256, 234);
    g.closePath();

    const fg = g.createLinearGradient(0, 0, 0, 236);
    fg.addColorStop(0, '#fffdf5');
    fg.addColorStop(1, '#fff0cc');
    g.fillStyle = fg;
    g.fill();

    g.lineWidth = 10;
    g.strokeStyle = '#f0c05a';
    g.lineJoin = 'round';
    g.stroke();

    // Cute glowing bronze-amber wax heart seal near the flap tip
    const cx = 256;
    const cy = 190;
    g.save();
    g.shadowColor = 'rgba(214, 148, 46, 0.55)';
    g.shadowBlur = 16;
    g.fillStyle = '#e09d38';
    g.beginPath();
    g.moveTo(cx, cy + 28);
    g.bezierCurveTo(cx - 42, cy - 2, cx - 44, cy - 34, cx - 18, cy - 34);
    g.bezierCurveTo(cx - 5, cy - 34, cx, cy - 22, cx, cy - 16);
    g.bezierCurveTo(cx, cy - 22, cx + 5, cy - 34, cx + 18, cy - 34);
    g.bezierCurveTo(cx + 44, cy - 34, cx + 42, cy - 2, cx, cy + 28);
    g.closePath();
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = '#fff5d4';
    g.stroke();
    g.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  const envelopeGroup = new THREE.Group();
  envelopeGroup.visible = false;

  // Soft magical aura behind envelope
  const envAura = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: pinkGlowTex,
      color: 0xffe49e,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  envAura.scale.set(6.8, 5.4, 1);
  envAura.position.z = -0.3;
  envelopeGroup.add(envAura);

  // Cream body
  const envBodyMesh = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 2.25, 0.14),
    new THREE.MeshStandardMaterial({
      map: createEnvelopeBodyTexture(),
      roughness: 0.55,
      metalness: 0.04,
      emissive: 0x382a16,
      emissiveIntensity: 0.35,
    })
  );
  envBodyMesh.name = 'envelopeInteract';
  envelopeGroup.add(envBodyMesh);

  // Hinged top flap pivot at top edge (y = +1.125)
  const envFlapPivot = new THREE.Group();
  envFlapPivot.position.set(0, 1.125, 0.085);

  const envFlapMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 1.7),
    new THREE.MeshStandardMaterial({
      map: createEnvelopeFlapTexture(),
      transparent: true,
      side: THREE.DoubleSide,
      roughness: 0.5,
      emissive: 0x3a2b16,
      emissiveIntensity: 0.3,
    })
  );
  envFlapMesh.position.set(0, -0.85, 0);
  envFlapMesh.name = 'envelopeInteract';
  envFlapPivot.add(envFlapMesh);
  envelopeGroup.add(envFlapPivot);

  // Orbiting mini pastel sparkles around the envelope
  const envSparkles = [];
  for (let i = 0; i < 12; i++) {
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: i % 2 === 0 ? warmGlowTex : pinkGlowTex,
        color: i % 2 === 0 ? 0xfff0b5 : 0xffd270,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sp.scale.set(0.42, 0.42, 1);
    sp.userData = {
      angle: (i / 12) * Math.PI * 2,
      radiusX: 2.25 + (i % 3) * 0.35,
      radiusY: 1.45 + (i % 2) * 0.35,
      speed: 0.65 + (i % 4) * 0.14,
    };
    envelopeGroup.add(sp);
    envSparkles.push(sp);
  }

  scene.add(envelopeGroup);

  /* =====================================================================
     7. 2.5D CHARACTERS IN 3D MEADOW (3D-Projected DOM — works cleanly on file:// & http://)
     ===================================================================== */
  const _projVec = new THREE.Vector3();
  const _camSpaceVec = new THREE.Vector3();

  function projectWorldPointAndHeight(worldPos, worldHeight) {
    _camSpaceVec.copy(worldPos).applyMatrix4(camera.matrixWorldInverse);
    const depth = -_camSpaceVec.z;
    if (depth <= 0.15) return { visible: false, x: 0, y: 0, heightPx: 0, depth };

    _projVec.copy(worldPos).project(camera);
    const vFovRad = THREE.MathUtils.degToRad(camera.fov);
    const visibleHeightAtDepth = 2 * Math.tan(vFovRad / 2) * depth;
    const pxPerUnit = window.innerHeight / visibleHeightAtDepth;

    return {
      visible: true,
      x: (_projVec.x * 0.5 + 0.5) * window.innerWidth,
      y: (-_projVec.y * 0.5 + 0.5) * window.innerHeight,
      heightPx: worldHeight * pxPerUnit,
      depth,
    };
  }

  // Creates a 3D-tracked 2.5D character state synced to its DOM element + subtle 3D aura sprite
  function createCharacter25D(el, heightWorld, haloColor = 0xffcde5) {
    const aura = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: pinkGlowTex,
        color: haloColor,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      })
    );
    aura.scale.set(heightWorld * 1.15, heightWorld * 1.15, 1);
    aura.visible = false;
    scene.add(aura);

    const state = {
      el,
      aura,
      visible: false,
      height: heightWorld,
      position: new THREE.Vector3(0, -0.3, -5),
      scale: { x: 1, y: 1, z: 1, setScalar(v) { this.x = v; this.y = v; this.z = v; } },
      rotation: { z: 0 },
      mat: { opacity: 0 }, // Kept for smooth GSAP opacity tweens
      lastScreen: { x: 0, y: 0, widthPx: 0, heightPx: 0 },
    };
    return state;
  }

  function syncCharacter25D(charState, auraBaseOpacity = 0.34) {
    if (!charState.visible || charState.mat.opacity <= 0.005) {
      charState.el.style.visibility = 'hidden';
      charState.el.style.opacity = '0';
      charState.aura.visible = false;
      return;
    }

    const proj = projectWorldPointAndHeight(
      charState.position,
      charState.height * charState.scale.y
    );

    if (!proj.visible) {
      charState.el.style.visibility = 'hidden';
      charState.aura.visible = false;
      return;
    }

    const hPx = Math.max(40, proj.heightPx);
    const imgEl = charState.el.querySelector('img');
    const natAspect =
      imgEl && imgEl.naturalWidth && imgEl.naturalHeight
        ? imgEl.naturalWidth / imgEl.naturalHeight
        : 0.75;
    const wPx = hPx * natAspect;
    const rotDeg = (-charState.rotation.z * 180) / Math.PI;

    charState.el.style.visibility = 'visible';
    charState.el.style.opacity = String(THREE.MathUtils.clamp(charState.mat.opacity, 0, 1));
    charState.el.style.height = `${hPx.toFixed(1)}px`;
    charState.el.style.transform = `translate3d(${proj.x.toFixed(1)}px, ${proj.y.toFixed(1)}px, 0) translate(-50%, -100%) rotate(${rotDeg.toFixed(2)}deg)`;
    charState.lastScreen = { x: proj.x, y: proj.y, widthPx: wPx, heightPx: hPx };

    // Sync subtle 3D ambient halo behind character
    charState.aura.visible = true;
    charState.aura.position.set(
      charState.position.x,
      charState.position.y + charState.height * charState.scale.y * 0.48,
      charState.position.z - 0.35
    );
    charState.aura.material.opacity = auraBaseOpacity * charState.mat.opacity;
  }

  const boyHandChar = createCharacter25D(charBoyHandEl, 4.35, 0xffeab3);
  const coupleBackChar = createCharacter25D(charCoupleBackEl, 3.75, 0xffe29c);
  const coupleKissChar = createCharacter25D(charCoupleKissEl, 4.1, 0xffd780);

  // Sync couple-kiss as an intimate close-up anchored flush to the bottom edge of the viewport
  function syncCoupleKissCloseUp(elapsed) {
    if (!coupleKissChar.visible || coupleKissChar.mat.opacity <= 0.005) {
      coupleKissChar.el.style.visibility = 'hidden';
      coupleKissChar.el.style.opacity = '0';
      coupleKissChar.aura.visible = false;
      return;
    }

    const breathScaleY = 1 + Math.sin(elapsed * 1.15) * 0.007;
    const swayDeg = Math.sin(elapsed * 0.85) * 0.45;
    const parallaxX = pointerParallax.x * -6;

    coupleKissChar.el.style.visibility = 'visible';
    coupleKissChar.el.style.opacity = String(THREE.MathUtils.clamp(coupleKissChar.mat.opacity, 0, 1));
    coupleKissChar.el.style.transform =
      `translate3d(calc(-50% + ${parallaxX.toFixed(1)}px), 0, 0) scaleY(${breathScaleY.toFixed(4)}) rotate(${swayDeg.toFixed(2)}deg)`;

    // Keep warm golden 3D aura & rising hearts glowing softly behind the close-up couple
    coupleKissChar.aura.visible = true;
    coupleKissChar.aura.position.set(0, 1.45, -7.8);
    coupleKissChar.aura.material.opacity =
      (0.36 + 0.1 * Math.sin(elapsed * 2.1)) * coupleKissChar.mat.opacity;
  }

  // Floating mini hearts rising softly around couple-kiss in Act 4
  const kissHeartGroup = new THREE.Group();
  kissHeartGroup.visible = false;
  const kissHearts = [];

  function createMiniHeartTexture() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const g = c.getContext('2d');
    // Crisp, sharp little golden hearts (no hazy big blur over the couple's faces)
    g.fillStyle = '#ffe082';
    g.shadowColor = '#fff3c4';
    g.shadowBlur = 4;
    g.beginPath();
    g.moveTo(32, 50);
    g.bezierCurveTo(12, 36, 12, 18, 23, 18);
    g.bezierCurveTo(29, 18, 32, 24, 32, 27);
    g.bezierCurveTo(32, 24, 35, 18, 41, 18);
    g.bezierCurveTo(52, 18, 52, 36, 32, 50);
    g.closePath();
    g.fill();
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  const miniHeartTex = createMiniHeartTexture();
  for (let i = 0; i < 16; i++) {
    const h = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: miniHeartTex,
        color: i % 4 === 0 ? 0xffbf8f : i % 2 === 0 ? 0xfff0b5 : 0xffd56b,
        transparent: true,
        opacity: 0.88,
        depthWrite: false,
        fog: false,
      })
    );
    // ~30% smaller & crisper; drift along left & right sides so faces stay completely clear
    const s = 0.17 + Math.random() * 0.17;
    h.scale.set(s, s, 1);
    const side = i % 2 === 0 ? -1 : 1;
    h.userData = {
      offsetX: side * (1.25 + Math.random() * 1.45),
      offsetZ: (Math.random() - 0.5) * 0.6,
      progress: Math.random(),
      speed: 0.2 + Math.random() * 0.18,
    };
    kissHeartGroup.add(h);
    kissHearts.push(h);
  }
  scene.add(kissHeartGroup);

  /* =====================================================================
     8. 8 FLOATING 3D-PROJECTED POLAROID FRAMES IN SKY ARC (ACT 4)
     ===================================================================== */
  const polaroidCards = [];

  // Soft pastel romantic fallback illustration when assets/photo-N.jpg hasn't been added yet
  const fallbackPhotoCache = {};
  function getPastelFallbackDataUrl(index) {
    if (fallbackPhotoCache[index]) return fallbackPhotoCache[index];
    const w = 360;
    const h = 360;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');

    const palettes = [
      ['#1f1c3a', '#6b5344', '#f2d394'],
      ['#1a2242', '#5c4b47', '#ffe299'],
      ['#261e3d', '#7d5f46', '#ffda9e'],
      ['#1c1d3d', '#63514a', '#f7cf86'],
      ['#241d38', '#785a44', '#ffea9f'],
      ['#1b2345', '#55525c', '#f5dca4'],
      ['#251f3a', '#826346', '#ffd694'],
      ['#201b38', '#8a6542', '#ffe8a8'],
    ];
    const [c1, c2, c3] = palettes[index % palettes.length];
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, c1);
    grad.addColorStop(0.55, c2);
    grad.addColorStop(1, c3);
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    // Soft glowing moon/orb
    const ox = w * (0.28 + ((index * 17) % 45) / 100);
    const oy = h * 0.32;
    const orb = g.createRadialGradient(ox, oy, 4, ox, oy, 72);
    orb.addColorStop(0, 'rgba(255, 252, 232, 0.94)');
    orb.addColorStop(0.45, 'rgba(255, 224, 148, 0.38)');
    orb.addColorStop(1, 'rgba(255, 224, 148, 0)');
    g.fillStyle = orb;
    g.fillRect(0, 0, w, h);

    // Twinkling stars
    g.fillStyle = 'rgba(255, 252, 236, 0.88)';
    for (let s = 0; s < 22; s++) {
      const sx = ((s * 67 + index * 31) % (w - 20)) + 10;
      const sy = ((s * 43 + index * 19) % Math.floor(h * 0.65)) + 10;
      const sr = s % 4 === 0 ? 2.6 : 1.5;
      g.beginPath();
      g.arc(sx, sy, sr, 0, Math.PI * 2);
      g.fill();
    }

    // Gentle hill silhouette
    g.fillStyle = 'rgba(26, 20, 38, 0.72)';
    g.beginPath();
    g.moveTo(0, h);
    g.quadraticCurveTo(w * 0.5, h * 0.74, w, h);
    g.closePath();
    g.fill();

    // Romantic pastel label
    g.fillStyle = 'rgba(255, 253, 244, 0.96)';
    g.font = '700 30px "Mali", sans-serif';
    g.textAlign = 'center';
    g.fillText(`♡ Năm mới #${index + 1} ♡`, w / 2, h * 0.58);
    g.font = '500 17px "Mali", sans-serif';
    g.fillStyle = 'rgba(255, 244, 214, 0.86)';
    g.fillText(`assets/photo-${index + 1}.jpg`, w / 2, h * 0.68);

    const url = c.toDataURL('image/png');
    fallbackPhotoCache[index] = url;
    return url;
  }

  function computePolaroidArcLayout() {
    const portrait = isPortrait();
    const layout = [];
    if (portrait) {
      // 2 hàng vòng cung nhẹ cực kỳ cân đối (4 ảnh hàng trên + 4 ảnh hàng dưới)
      // Nằm gọn ở ~23%–53% chiều cao màn hình (dưới tiêu đề, cao hẳn trên đầu couple-kiss)
      const isShortWebView = window.innerHeight <= 760;
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      const xSpan = THREE.MathUtils.clamp(aspect / 0.465, 0.92, 1.22);
      const cardScale =
        (isShortWebView ? 0.68 : 0.76) * THREE.MathUtils.clamp(aspect / 0.465, 0.88, 1.12);
      const yShift = isShortWebView ? 0.15 : 0.05;
      const slots = [
        // Hàng trên: 4 ảnh uốn cong nhẹ hình cánh cung đều nhau (trái → phải)
        { x: -2.95 * xSpan, y: 9.15 + yShift, z: -14.8, rotZ:  0.09 },
        { x: -1.00 * xSpan, y: 9.72 + yShift, z: -14.9, rotZ:  0.04 },
        { x:  1.00 * xSpan, y: 9.72 + yShift, z: -14.9, rotZ: -0.04 },
        { x:  2.95 * xSpan, y: 9.15 + yShift, z: -14.8, rotZ: -0.09 },
        // Hàng dưới: 4 ảnh ngay ngắn, 2 ảnh giữa hơi tách mở khoảng thoáng cho pháo hoa trái tim
        { x: -3.05 * xSpan, y: 5.85 + yShift, z: -14.6, rotZ:  0.08 },
        { x: -1.16 * xSpan, y: 6.22 + yShift, z: -14.7, rotZ:  0.05 },
        { x:  1.16 * xSpan, y: 6.22 + yShift, z: -14.7, rotZ: -0.05 },
        { x:  3.05 * xSpan, y: 5.85 + yShift, z: -14.6, rotZ: -0.08 },
      ];
      for (let i = 0; i < 8; i++) {
        layout.push({
          pos: new THREE.Vector3(slots[i].x, slots[i].y, slots[i].z),
          rotZ: slots[i].rotZ,
          scale: cardScale,
        });
      }
    } else {
      // Wide cinematic semicircular sky arc on desktop/tablet
      const radiusX = 7.8;
      const radiusY = 4.4;
      const centerY = 5.15;
      const baseZ = -14.5;
      for (let i = 0; i < 8; i++) {
        const frac = i / 7;
        const angle = Math.PI * (0.94 - frac * 0.88);
        const x = Math.cos(angle) * radiusX;
        const y = centerY + Math.sin(angle) * radiusY;
        const z = baseZ - Math.sin(angle) * 1.4;
        const rotZ = (0.5 - frac) * 0.28;
        layout.push({
          pos: new THREE.Vector3(x, y, z),
          rotZ,
          scale: 0.98,
        });
      }
    }
    return layout;
  }

  function applyPolaroidPhotoSource(card) {
    const item = CONFIG.photos[card.index] || { src: `assets/photo-${card.index + 1}.jpg`, caption: '' };
    const desiredSrc = item.src;
    card.capEl.textContent = item.caption || '';
    card.resolvedSrc = desiredSrc;

    card.imgEl.onerror = () => {
      const fb = getPastelFallbackDataUrl(card.index);
      card.resolvedSrc = fb;
      card.imgEl.onerror = null;
      card.imgEl.src = fb;
    };
    card.imgEl.onload = () => {
      card.resolvedSrc = card.imgEl.src;
    };
    card.imgEl.src = desiredSrc;
  }

  function initPolaroidCards() {
    projectedPolaroids.innerHTML = '';
    const layout = computePolaroidArcLayout();
    for (let i = 0; i < 8; i++) {
      const el = document.createElement('div');
      el.className = 'polaroid-3d-card';
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');

      const photoBox = document.createElement('div');
      photoBox.className = 'polaroid-photo-box';
      const imgEl = document.createElement('img');
      imgEl.alt = `Năm mới thứ ${i + 1}`;
      imgEl.draggable = false;
      photoBox.appendChild(imgEl);

      const capEl = document.createElement('div');
      capEl.className = 'polaroid-cap';

      el.appendChild(photoBox);
      el.appendChild(capEl);

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentAct === 4) openLightbox(i);
      });

      projectedPolaroids.appendChild(el);

      const entry = {
        el,
        imgEl,
        capEl,
        index: i,
        position: layout[i].pos.clone(),
        basePos: layout[i].pos.clone(),
        baseRotZ: layout[i].rotZ,
        rotZ: layout[i].rotZ,
        scale: 0.05,
        targetScale: layout[i].scale,
        opacity: 0,
        phase: i * 0.85,
        revealed: false,
        floating: false,
        resolvedSrc: '',
      };
      polaroidCards.push(entry);
      applyPolaroidPhotoSource(entry);
    }
  }

  function refreshAllPolaroidTextures() {
    polaroidCards.forEach((entry) => applyPolaroidPhotoSource(entry));
  }

  function updatePolaroidResponsiveLayout(immediate = false) {
    const layout = computePolaroidArcLayout();
    polaroidCards.forEach((card, i) => {
      card.basePos.copy(layout[i].pos);
      card.baseRotZ = layout[i].rotZ;
      card.targetScale = layout[i].scale;
      if (card.revealed) {
        if (immediate) {
          card.position.copy(card.basePos);
          card.rotZ = card.baseRotZ;
          card.scale = card.targetScale;
        } else {
          gsap.to(card.position, {
            x: card.basePos.x,
            y: card.basePos.y,
            z: card.basePos.z,
            duration: 0.7,
            ease: 'power2.out',
          });
          gsap.to(card, {
            scale: card.targetScale,
            duration: 0.7,
            ease: 'power2.out',
          });
        }
      }
    });
  }

  const _polaroidWorldVec = new THREE.Vector3();
  function syncPolaroidCard(card, elapsed) {
    if (!card.revealed || card.opacity <= 0.01) {
      card.el.style.visibility = 'hidden';
      card.el.style.opacity = '0';
      card.el.classList.remove('interactive');
      return;
    }

    const curY = card.floating
      ? card.basePos.y + Math.sin(elapsed * 1.25 + card.phase) * 0.14
      : card.position.y;
    _polaroidWorldVec.set(card.position.x, curY, card.position.z);
    const proj = projectWorldPointAndHeight(_polaroidWorldVec, 2.38 * card.scale);

    if (!proj.visible) {
      card.el.style.visibility = 'hidden';
      return;
    }

    const hPx = Math.max(24, proj.heightPx);
    const wPx = hPx * (1.95 / 2.38);
    const tiltRad = card.baseRotZ + Math.sin(elapsed * 0.9 + card.phase) * 0.028;
    const tiltDeg = (-tiltRad * 180) / Math.PI;

    card.el.style.visibility = 'visible';
    card.el.style.opacity = String(THREE.MathUtils.clamp(card.opacity, 0, 1));
    card.el.style.width = `${wPx.toFixed(1)}px`;
    card.el.style.height = `${hPx.toFixed(1)}px`;
    card.el.style.transform = `translate3d(${proj.x.toFixed(1)}px, ${proj.y.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${tiltDeg.toFixed(2)}deg)`;
    card.el.classList.add('interactive');
  }

  initPolaroidCards();

  /* =====================================================================
     9. 4-ACT INTERACTIVE SCENARIO DIRECTOR (GSAP + TIMELINE STATE)
     ===================================================================== */
  let currentAct = 0; // 1, 2, 3, 4
  let act1FwInterval = null;
  let act4FwInterval = null;
  let actTimers = [];
  let envelopeReadyToClick = false;
  let envelopeOpenedOnce = false;
  let handReadyToTouch = false;
  let handTouched = false;

  function clearScheduledTimers() {
    actTimers.forEach((id) => clearTimeout(id));
    actTimers = [];
    if (act1FwInterval) {
      clearInterval(act1FwInterval);
      act1FwInterval = null;
    }
    if (act4FwInterval) {
      clearInterval(act4FwInterval);
      act4FwInterval = null;
    }
  }

  function scheduleTask(fn, ms) {
    const id = setTimeout(fn, ms);
    actTimers.push(id);
    return id;
  }

  function hideAllOverlays() {
    act1Overlay.classList.remove('active');
    act2Overlay.classList.remove('active');
    envelopePrompt.classList.remove('visible');
    transitionOverlay.classList.remove('active');
    act3Overlay.classList.remove('active');
    handHotspot.classList.remove('visible');
    meadowCaption.classList.remove('visible');
    act4Overlay.classList.remove('active');
    finaleHeader.classList.remove('visible');
    finaleBottomBar.classList.remove('visible');
    closeLetterModal(false);
    closeWishModal();
    closeLightbox();
  }

  function getCameraFramingForAct(act) {
    const portrait = isPortrait();
    if (act === 1) {
      return {
        pos: { x: 0, y: 3.4, z: 14 },
        target: { x: 0, y: 12.2, z: -24 },
      };
    }
    if (act === 2) {
      return {
        pos: { x: 0, y: 5.5, z: portrait ? 10.6 : 8.8 },
        target: { x: 0, y: 5.3, z: -2 },
      };
    }
    if (act === 3) {
      return {
        pos: { x: 0, y: 2.35, z: portrait ? 5.9 : 4.8 },
        target: { x: 0, y: 2.15, z: -3.5 },
      };
    }
    // Act 3 walking behind couple & Act 4 sky finale
    return {
      pos: { x: 0, y: portrait ? 2.55 : 2.35, z: portrait ? 0.55 : -1.0 },
      target: { x: 0, y: portrait ? 5.65 : 5.35, z: -15.5 },
    };
  }

  function applyConfigToDOM() {
    introHintText.textContent = CONFIG.introHint;
    openGiftBtnText.textContent = CONFIG.introButtonText;
    act1Badge.textContent = CONFIG.openingBadge;
    act1Title.textContent = CONFIG.openingTitle;
    act1Subtitle.textContent = CONFIG.openingSubtitle;
    letterBadge.textContent = CONFIG.letterBadge;
    letterGreeting.textContent = CONFIG.letterTitle;
    letterBodyText.textContent = CONFIG.letterBody;
    letterSign.textContent = CONFIG.letterSign;
    transitionText.textContent = CONFIG.transitionText;
    finaleEyebrow.textContent = CONFIG.finaleEyebrow;
    finaleTitle.textContent = CONFIG.finaleTitle;

    // Áp dụng đường dẫn 3 ảnh nhân vật từ CONFIG
    charBoyHandImg.src = CONFIG.characters.boyHand;
    charCoupleBackImg.src = CONFIG.characters.coupleBack;
    charCoupleKissImg.src = CONFIG.characters.coupleKiss;
  }

  /* ---------------------------------------------------------------------
     GIFT GATE: MỞ MÓN QUÀ NĂM MỚI THỨ 8 (KÍCH HOẠT ÂM THANH & VÀO MÀN 1)
     --------------------------------------------------------------------- */
  let giftOpened = false;

  function dismissGiftGateAndStart() {
    if (giftOpened) return;
    giftOpened = true;

    if (!audio.userMuted) {
      audio.start(true);
    }
    audio.playSparkleChime([72, 76, 79, 84, 88]);

    giftGateOverlay.classList.remove('active');
    giftGateOverlay.setAttribute('aria-hidden', 'true');
    startAct1();
  }

  /* ---------------------------------------------------------------------
     ACT 1: KHAI MÀN (10 GIÂY PHÁO HOA 3D PASTEL + "HAPPY NEW YEAR")
     --------------------------------------------------------------------- */
  function startAct1() {
    giftOpened = true;
    giftGateOverlay.classList.remove('active');
    giftGateOverlay.setAttribute('aria-hidden', 'true');
    clearAllWishLanterns();

    gsap.killTweensOf(camera.position);
    gsap.killTweensOf(cameraTarget);
    gsap.killTweensOf(envelopeGroup.position);
    gsap.killTweensOf(envelopeGroup.scale);
    gsap.killTweensOf(envFlapPivot.rotation);
    gsap.killTweensOf(boyHandChar.position);
    gsap.killTweensOf(boyHandChar.scale);
    gsap.killTweensOf(boyHandChar.mat);
    gsap.killTweensOf(coupleBackChar.position);
    gsap.killTweensOf(coupleBackChar.scale);
    gsap.killTweensOf(coupleBackChar.mat);
    gsap.killTweensOf(coupleKissChar.mat);
    gsap.killTweensOf(act1ProgressBar);
    gsap.killTweensOf(bloomTransition);
    bloomTransition.style.opacity = '0';

    clearScheduledTimers();
    hideAllOverlays();

    currentAct = 1;
    envelopeReadyToClick = false;
    envelopeOpenedOnce = false;
    handReadyToTouch = false;
    handTouched = false;

    // Reset 3D objects & 2.5D projected elements
    envelopeGroup.visible = false;
    envFlapPivot.rotation.x = 0;
    boyHandChar.visible = false;
    boyHandChar.mat.opacity = 0;
    charBoyHandEl.classList.remove('active-interact');
    coupleBackChar.visible = false;
    coupleBackChar.mat.opacity = 0;
    coupleKissChar.visible = false;
    coupleKissChar.mat.opacity = 0;
    kissHeartGroup.visible = false;

    polaroidCards.forEach((c) => {
      c.revealed = false;
      c.floating = false;
      c.opacity = 0;
      c.scale = 0.05;
      c.el.style.visibility = 'hidden';
      c.el.classList.remove('interactive');
      gsap.killTweensOf(c.position);
      gsap.killTweensOf(c);
    });

    const f1 = getCameraFramingForAct(1);
    camera.position.set(f1.pos.x, f1.pos.y, f1.pos.z);
    cameraTarget.set(f1.target.x, f1.target.y, f1.target.z);

    act1Overlay.classList.add('active');

    // Thời lượng Màn 1 lấy trực tiếp từ CONFIG.act1DurationSec để dễ khớp đoạn dạo nhạc
    const act1Sec = Math.max(2, Number(CONFIG.act1DurationSec) || 10);

    // Progress bar for act1DurationSec
    act1ProgressBar.style.width = '0%';
    gsap.to(act1ProgressBar, {
      width: '100%',
      duration: act1Sec,
      ease: 'none',
    });

    // Gentle upward camera drift during the opening firework show
    gsap.to(cameraTarget, {
      y: 13.6,
      duration: act1Sec,
      ease: 'sine.inOut',
    });

    // Immediate opening salvo of pastel 3D fireworks
    spawn3DFirework({ x: -6.5, y: 14.5, z: -26, mode: 'pastel', scale: 1.15 });
    scheduleTask(() => spawn3DFirework({ x: 6.2, y: 15.8, z: -28, mode: 'ring', scale: 1.1 }), 320);
    scheduleTask(() => spawn3DFirework({ x: 0.4, y: 17.2, z: -30, mode: 'pastel', scale: 1.3 }), 750);

    // Continuous pastel fireworks throughout Act 1
    act1FwInterval = setInterval(() => {
      if (currentAct !== 1) return;
      const mode = Math.random() < 0.25 ? 'ring' : 'pastel';
      spawn3DFirework({
        x: (Math.random() - 0.5) * (isPortrait() ? 16 : 28),
        y: 11.5 + Math.random() * 8.5,
        z: -24 - Math.random() * 14,
        mode,
        scale: 0.95 + Math.random() * 0.45,
      });
    }, 820);

    // Auto transition to Act 2 after CONFIG.act1DurationSec seconds
    scheduleTask(() => {
      if (currentAct === 1) startAct2();
    }, act1Sec * 1000);
  }

  /* ---------------------------------------------------------------------
     ACT 2: BỨC THƯ TỪ KHÔNG TRUNG
     --------------------------------------------------------------------- */
  function startAct2() {
    clearScheduledTimers();
    currentAct = 2;
    envelopeReadyToClick = false;

    act1Overlay.classList.remove('active');
    act2Overlay.classList.add('active');

    const f2 = getCameraFramingForAct(2);
    gsap.to(camera.position, {
      x: f2.pos.x,
      y: f2.pos.y,
      z: f2.pos.z,
      duration: 1.8,
      ease: 'power2.inOut',
    });
    gsap.to(cameraTarget, {
      x: f2.target.x,
      y: f2.target.y,
      z: f2.target.z,
      duration: 1.8,
      ease: 'power2.inOut',
    });

    // Position envelope high in the sky & float gracefully down to center
    envelopeGroup.visible = true;
    envelopeGroup.position.set(0, 14.5, -1.5);
    envelopeGroup.rotation.set(-0.25, 0.45, 0.14);
    envelopeGroup.scale.setScalar(0.5);
    envFlapPivot.rotation.x = 0;

    gsap.to(envelopeGroup.position, {
      y: 5.55,
      z: 0.8,
      duration: 2.3,
      ease: 'power3.out',
      onComplete: () => {
        envelopeReadyToClick = true;
        envelopePrompt.classList.add('visible');
      },
    });
    gsap.to(envelopeGroup.rotation, {
      x: 0.05,
      y: 0,
      z: 0,
      duration: 2.3,
      ease: 'power2.out',
    });
    gsap.to(envelopeGroup.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 2.2,
      ease: 'back.out(1.2)',
    });

    // Soft ambient firework while envelope descends
    scheduleTask(() => {
      spawn3DFirework({ x: -7, y: 12.5, z: -26, mode: 'pastel', scale: 0.9 });
    }, 600);
  }

  function triggerOpenEnvelope() {
    if (!envelopeReadyToClick && currentAct === 2) return;
    envelopeReadyToClick = false;
    envelopeOpenedOnce = true;

    if (!audio.isPlaying && !audio.userMuted) {
      audio.start(true);
    }
    audio.playSparkleChime([72, 76, 79, 84, 88]);

    // Open 3D envelope flap smoothly + sparkle burst
    gsap.to(envFlapPivot.rotation, {
      x: -Math.PI * 0.92,
      duration: 0.72,
      ease: 'back.out(1.3)',
    });
    gsap.to(envelopeGroup.position, {
      y: 6.1,
      duration: 0.65,
      ease: 'power2.out',
    });

    // Small pastel sparkle burst around envelope
    create3DFireworkBurst(
      new THREE.Vector3(envelopeGroup.position.x, envelopeGroup.position.y + 0.6, envelopeGroup.position.z - 0.5),
      [0xffea9f, 0xf5c352, 0xfffdf4],
      'pastel',
      0.42
    );

    scheduleTask(() => {
      openLetterModal();
    }, 460);
  }

  function updateLetterScrollIndicator() {
    const remaining =
      letterBodyText.scrollHeight - letterBodyText.clientHeight - letterBodyText.scrollTop;
    const isAtBottom = remaining <= 12;
    letterScrollWrap.classList.toggle('at-bottom', isAtBottom);
  }

  letterBodyText.addEventListener('scroll', updateLetterScrollIndicator, { passive: true });

  function openLetterModal() {
    letterCard.classList.remove('folding');
    letterBodyText.scrollTop = 0;
    letterBackdrop.classList.add('open');
    letterBackdrop.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(updateLetterScrollIndicator);
    setTimeout(updateLetterScrollIndicator, 120);
  }

  function closeLetterModal(reEnableEnvelope = true) {
    letterBackdrop.classList.remove('open');
    letterBackdrop.setAttribute('aria-hidden', 'true');
    if (reEnableEnvelope && currentAct === 2) {
      gsap.to(envFlapPivot.rotation, { x: 0, duration: 0.5, ease: 'power2.inOut' });
      envelopeReadyToClick = true;
    }
  }

  function finishReadingLetter() {
    audio.playSparkleChime([77, 81, 84, 89]);

    // Fold letter sheet smoothly
    letterCard.classList.add('folding');

    scheduleTask(() => {
      letterBackdrop.classList.remove('open');
      letterBackdrop.setAttribute('aria-hidden', 'true');
      letterCard.classList.remove('folding');

      // If reopened during Act 4, just return smoothly to Act 4
      if (currentAct === 4) return;

      // Fold 3D envelope shut & float away into stardust
      envelopePrompt.classList.remove('visible');
      gsap.to(envFlapPivot.rotation, { x: 0, duration: 0.45, ease: 'power2.inOut' });
      gsap.to(envelopeGroup.position, {
        y: 13.5,
        z: -6,
        duration: 1.35,
        delay: 0.25,
        ease: 'power2.in',
      });
      gsap.to(envelopeGroup.scale, {
        x: 0.12,
        y: 0.12,
        z: 0.12,
        duration: 1.35,
        delay: 0.25,
        ease: 'power2.in',
        onComplete: () => {
          envelopeGroup.visible = false;
        },
      });

      act2Overlay.classList.remove('active');

      // Show romantic transition quote before entering the starlit meadow
      transitionOverlay.classList.add('active');
      transitionOverlay.setAttribute('aria-hidden', 'false');

      scheduleTask(() => {
        transitionOverlay.classList.remove('active');
        transitionOverlay.setAttribute('aria-hidden', 'true');
        startAct3();
      }, 3800);
    }, 450);
  }

  /* ---------------------------------------------------------------------
     ACT 3: TƯƠNG TÁC NẮM TAY TRÊN CÁNH ĐỒNG SAO
     --------------------------------------------------------------------- */
  function startAct3() {
    clearScheduledTimers();
    currentAct = 3;
    handReadyToTouch = false;
    handTouched = false;
    gsap.killTweensOf(bloomTransition);
    bloomTransition.style.opacity = '0';

    act3Overlay.classList.add('active');
    act3Overlay.setAttribute('aria-hidden', 'false');

    // Sweep camera gracefully down to the moonlit meadow
    const f3 = getCameraFramingForAct(3);
    gsap.to(camera.position, {
      x: f3.pos.x,
      y: f3.pos.y,
      z: f3.pos.z,
      duration: 2.0,
      ease: 'power2.inOut',
    });
    gsap.to(cameraTarget, {
      x: f3.target.x,
      y: f3.target.y,
      z: f3.target.z,
      duration: 2.0,
      ease: 'power2.inOut',
    });

    // Boy steps forward from the meadow toward the camera extending his hand
    boyHandChar.visible = true;
    boyHandChar.position.set(0, -0.35, -7.8);
    boyHandChar.scale.setScalar(0.84);
    boyHandChar.mat.opacity = 0;

    gsap.to(boyHandChar.mat, {
      opacity: 1,
      duration: 1.2,
      delay: 0.45,
      ease: 'power2.out',
    });
    gsap.to(boyHandChar.position, {
      z: -1.15,
      y: -0.25,
      duration: 2.5,
      delay: 0.4,
      ease: 'power2.out',
    });
    gsap.to(boyHandChar.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 2.5,
      delay: 0.4,
      ease: 'power2.out',
      onComplete: () => {
        handReadyToTouch = true;
        charBoyHandEl.classList.add('active-interact');
        updateHandHotspotScreenPosition();
        handHotspot.classList.add('visible');
        meadowCaption.textContent = 'Anh đang chờ em ở đây nè... ♡';
        meadowCaption.classList.add('visible');
      },
    });
  }

  // Project the boy's outstretched palm in 3D space to exact 2D screen coordinates
  const _handWorldPos = new THREE.Vector3();
  const _handProjected = new THREE.Vector3();
  function updateHandHotspotScreenPosition() {
    if (!boyHandChar.visible) return;
    // In assets/boy-hand.png, the outstretched palm is at lower-left of the sprite:
    // x ≈ -0.21 * width, y ≈ 0.21 * height
    const h = boyHandChar.height * boyHandChar.scale.y;
    const w = h * 0.75;
    _handWorldPos.set(
      boyHandChar.position.x - w * 0.21,
      boyHandChar.position.y + h * 0.21,
      boyHandChar.position.z + 0.15
    );
    _handProjected.copy(_handWorldPos).project(camera);

    const sx = (_handProjected.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-_handProjected.y * 0.5 + 0.5) * window.innerHeight;
    handHotspot.style.left = `${sx}px`;
    handHotspot.style.top = `${sy}px`;
  }

  function onTouchBoyHand() {
    if (!handReadyToTouch || handTouched) return;
    handTouched = true;
    handReadyToTouch = false;
    charBoyHandEl.classList.remove('active-interact');

    audio.playSparkleChime([72, 77, 81, 84, 89]);
    handHotspot.classList.remove('visible');

    // =================================================================
    // NHỊP 1 (0.85s): Chùm hạt sáng vàng-hồng + camera tiến nhẹ + phủ ánh sáng kem hồng dịu
    // =================================================================
    create3DFireworkBurst(
      new THREE.Vector3(_handWorldPos.x, _handWorldPos.y, _handWorldPos.z + 0.2),
      [0xfff0b5, 0xffd269, 0xfffdf4],
      'pastel',
      0.52
    );

    const portrait = isPortrait();
    gsap.to(camera.position, {
      z: camera.position.z - (portrait ? 1.45 : 1.25),
      y: camera.position.y - 0.14,
      duration: 0.85,
      ease: 'power2.in',
    });
    gsap.to(cameraTarget, {
      y: 2.25,
      duration: 0.85,
      ease: 'power2.in',
    });

    gsap.killTweensOf(bloomTransition);
    gsap.fromTo(
      bloomTransition,
      { opacity: 0, scale: 0.96 },
      {
        opacity: 0.94,
        scale: 1.04,
        duration: 0.85,
        ease: 'power2.inOut',
        onComplete: () => {
          if (currentAct !== 3) return;

          // =================================================================
          // NHỊP 2 (Đỉnh sáng — cắt cảnh ẩn): Ẩn boy-hand, đặt sẵn couple-back yên vị giữa đồng cỏ
          // =================================================================
          boyHandChar.visible = false;
          boyHandChar.mat.opacity = 0;

          coupleBackChar.visible = true;
          coupleBackChar.position.set(0, -0.22, -8.2);
          coupleBackChar.scale.setScalar(0.95);
          coupleBackChar.rotation.z = 0;
          coupleBackChar.mat.opacity = 1;

          // Đặt góc máy khởi đầu hơi thấp & gần sau lưng hai bạn để tạo chiều sâu đom đóm bay ngang ống kính
          const lowStartZ = portrait ? -2.7 : -3.55;
          const lowStartY = portrait ? 1.56 : 1.48;
          camera.position.set(0, lowStartY, lowStartZ);
          cameraTarget.set(0, 2.25, -14.0);
          smoothLook.copy(cameraTarget);

          meadowCaption.textContent = 'Tay trong tay, mình cùng ngắm bầu trời sao đêm nay nhé ♡';

          // =================================================================
          // NHỊP 3 (3.2s): Tan lớp ánh sáng dịu + lia camera lùi nhẹ & ngước lên bầu trời sao Màn 4
          // =================================================================
          gsap.to(bloomTransition, {
            opacity: 0,
            scale: 1,
            duration: 1.15,
            delay: 0.12,
            ease: 'power2.out',
          });

          const f4 = getCameraFramingForAct(4);
          gsap.to(camera.position, {
            x: f4.pos.x,
            y: f4.pos.y,
            z: f4.pos.z,
            duration: 3.2,
            delay: 0.1,
            ease: 'power2.inOut',
          });
          gsap.to(cameraTarget, {
            x: f4.target.x,
            y: f4.target.y,
            z: f4.target.z,
            duration: 3.2,
            delay: 0.1,
            ease: 'power2.inOut',
            onComplete: () => {
              if (currentAct !== 3) return;
              meadowCaption.classList.remove('visible');
              act3Overlay.classList.remove('active');
              startAct4();
            },
          });
        },
      }
    );
  }

  /* ---------------------------------------------------------------------
     ACT 4: CAO TRÀO ĐÓN NĂM MỚI THỨ 8 — PHÁO HOA HÓA 8 POLAROID + CẢNH HÔN + PHÁO HOA TRÁI TIM
     --------------------------------------------------------------------- */
  function startAct4() {
    clearScheduledTimers();
    currentAct = 4;

    act4Overlay.classList.add('active');
    act4Overlay.setAttribute('aria-hidden', 'false');

    updatePolaroidResponsiveLayout(false);
    if (letterBackdrop.classList.contains('open')) {
      updateLetterScrollIndicator();
    }

    // Hiện tiêu đề Màn 4 dịu nhẹ trước khi từng quả pháo hoa bung ra 8 ảnh
    scheduleTask(() => {
      if (currentAct !== 4) return;
      finaleHeader.classList.add('visible');
    }, 350);

    // Tuần tự từng quả pháo hoa → 1 bức ảnh hiện ra êm ái (giãn nhịp 1450ms giữa mỗi quả)
    const fwIntervalMs = 1450;
    const rocketDurSec = 0.7;
    const revealDurSec = 0.9;

    polaroidCards.forEach((card, idx) => {
      scheduleTask(() => {
        if (currentAct !== 4) return;
        const targetPos = card.basePos.clone();
        spawn3DFirework({
          x: targetPos.x,
          y: targetPos.y,
          z: targetPos.z - 0.6,
          startY: 0.4,
          mode: idx % 2 === 0 ? 'pastel' : 'heart',
          scale: 0.85,
          duration: rocketDurSec,
          onExplode: () => {
            if (currentAct !== 4) return;
            revealPolaroidCard(card, revealDurSec);
          },
        });
      }, idx * fwIntervalMs);
    });

    // Sau khi ảnh số 8 đã hiện rõ hoàn toàn khoảng 0.8s → mới chuyển sang cảnh hôn & pháo hoa trái tim liên tục
    const afterAllPhotosMs =
      (polaroidCards.length - 1) * fwIntervalMs + (rocketDurSec + revealDurSec + 0.8) * 1000;
    scheduleTask(() => {
      if (currentAct !== 4) return;
      transitionToKissScene();
    }, afterAllPhotosMs);
  }

  function revealPolaroidCard(card, durSec = 0.9) {
    card.revealed = true;
    card.floating = false;
    card.position.set(card.basePos.x, card.basePos.y - 0.18, card.basePos.z - 0.9);
    card.scale = 0.2;
    card.opacity = 0;

    gsap.to(card.position, {
      x: card.basePos.x,
      y: card.basePos.y,
      z: card.basePos.z,
      duration: durSec,
      ease: 'power2.out',
      onComplete: () => {
        card.floating = true;
      },
    });
    gsap.to(card, {
      scale: card.targetScale,
      opacity: 1,
      duration: durSec,
      ease: 'power2.out',
    });
  }

  function transitionToKissScene() {
    audio.playSparkleChime([72, 76, 79, 84, 88, 91]);

    // Soft heart-sparkle glow around couple as they transition to the sweet kiss
    create3DFireworkBurst(
      new THREE.Vector3(0, 2.3, -8.0),
      [0xffe28a, 0xffc494, 0xfffdf4],
      'heart',
      0.52
    );

    gsap.to(coupleBackChar.mat, {
      opacity: 0,
      duration: 1.0,
      ease: 'power2.inOut',
      onComplete: () => {
        coupleBackChar.visible = false;
      },
    });

    coupleKissChar.visible = true;
    coupleKissChar.mat.opacity = 0;

    gsap.to(coupleKissChar.mat, {
      opacity: 1,
      duration: 1.15,
      delay: 0.2,
      ease: 'power2.out',
    });

    // Enable softly floating golden hearts rising right behind & around the close-up couple
    kissHeartGroup.position.set(0, 0.55, -7.6);
    kissHeartGroup.visible = true;

    // Show finale action bar
    finaleBottomBar.classList.add('visible');

    // Immediate celebratory pair of pink & gold heart fireworks behind the 8 photos
    launchRomanticHeartFirework(-5.2, 11.2);
    scheduleTask(() => launchRomanticHeartFirework(5.2, 11.8), 480);
    scheduleTask(() => launchRomanticHeartFirework(0, 13.0), 1050);

    // Continuous romantic pink & metallic gold heart fireworks behind the 8 Polaroid frames
    act4FwInterval = setInterval(() => {
      if (currentAct !== 4) return;
      const spreadX = isPortrait() ? 11.5 : 22;
      launchRomanticHeartFirework(
        (Math.random() - 0.5) * spreadX,
        8.5 + Math.random() * 6.5
      );
    }, 1550);
  }

  function launchRomanticHeartFirework(x, y) {
    spawn3DFirework({
      x: x !== undefined ? x : (Math.random() - 0.5) * (isPortrait() ? 11 : 21),
      y: y !== undefined ? y : 9.0 + Math.random() * 5.8,
      z: -21 - Math.random() * 9, // Behind the 8 Polaroids (which are around z = -14.5)
      startY: 1.2,
      mode: 'heart',
      scale: 0.92 + Math.random() * 0.32,
      duration: 0.78 + Math.random() * 0.24,
    });
  }

  /* =====================================================================
     9B. 3D SKY LANTERNS (THẢ ĐÈN TRỜI ĐIỀU ƯỚC NĂM MỚI Ở MÀN 4)
     ===================================================================== */
  const skyLanterns = [];
  const lanternSharedGeo = new THREE.CylinderGeometry(0.36, 0.24, 0.78, 12, 1, false);

  function createLanternPaperTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 192;
    const g = c.getContext('2d');

    // Warm glowing candlelit rice-paper lantern gradient
    const grad = g.createLinearGradient(0, 192, 0, 0);
    grad.addColorStop(0.0, '#fff7cc'); // Bright warm flame glow at bottom opening
    grad.addColorStop(0.28, '#ffc766'); // Luminous amber
    grad.addColorStop(0.68, '#f78e5c'); // Soft warm tangerine-peach
    grad.addColorStop(1.0, '#df6d78'); // Soft rose-tinted crown
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 192);

    // Subtle delicate bamboo lantern ribs
    g.strokeStyle = 'rgba(130, 52, 42, 0.22)';
    g.lineWidth = 2;
    for (let x = 16; x < 128; x += 32) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, 192);
      g.stroke();
    }
    g.strokeStyle = 'rgba(255, 240, 190, 0.32)';
    g.lineWidth = 2;
    for (let y = 44; y < 170; y += 44) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(128, y);
      g.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  const lanternPaperTex = createLanternPaperTexture();
  const lanternHaloTex = createGlowTexture('#fff8d6', 'rgba(255, 174, 88, 0.52)', 128);

  function spawnWishLantern(wishText) {
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshBasicMaterial({
      map: lanternPaperTex,
      transparent: true,
      opacity: 0.96,
      fog: false,
    });
    const bodyMesh = new THREE.Mesh(lanternSharedGeo, bodyMat);
    group.add(bodyMesh);

    // Warm glowing candle halo around lantern
    const haloMat = new THREE.SpriteMaterial({
      map: lanternHaloTex,
      color: 0xffc978,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const halo = new THREE.Sprite(haloMat);
    halo.scale.set(2.8, 2.8, 1);
    halo.position.y = -0.06;
    group.add(halo);

    // Start gently above the meadow behind/beside the couple and ascend toward the stars
    const spreadX = isPortrait() ? 2.6 : 5.4;
    const startX = (Math.random() - 0.5) * spreadX;
    const startZ = -10.2 - Math.random() * 4.2;
    const startY = Math.max(0.55, getMeadowHeight(startX, startZ) + 1.15);

    group.position.set(startX, startY, startZ);
    group.scale.setScalar(0.18);
    scene.add(group);

    gsap.to(group.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 1.1,
      ease: 'back.out(1.2)',
    });

    // Floating pastel wish label synced beside the 3D lantern
    const tagEl = document.createElement('div');
    tagEl.className = 'lantern-wish-tag';
    tagEl.textContent = `“${wishText}”`;
    projectedLanterns.appendChild(tagEl);

    skyLanterns.push({
      group,
      bodyMat,
      halo,
      haloMat,
      tagEl,
      baseX: startX,
      baseZ: startZ,
      age: 0,
      maxAge: 26 + Math.random() * 6,
      riseSpeed: 0.48 + Math.random() * 0.2,
      driftDir: (Math.random() - 0.5) * 0.28,
      swayAmp: 0.45 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    });
  }

  const _lanternTagWorld = new THREE.Vector3();
  function updateWishLanterns(dt, elapsed) {
    for (let i = skyLanterns.length - 1; i >= 0; i--) {
      const l = skyLanterns[i];
      l.age += dt;
      const p = l.age / l.maxAge;

      // Ascend gently & sway softly with the night breeze
      l.group.position.y += l.riseSpeed * dt;
      l.group.position.x =
        l.baseX + l.driftDir * l.age + Math.sin(elapsed * 0.72 + l.phase) * l.swayAmp;
      l.group.position.z =
        l.baseZ - l.age * 0.34 + Math.cos(elapsed * 0.55 + l.phase) * 0.28;
      l.group.rotation.z = Math.sin(elapsed * 0.9 + l.phase) * 0.09;
      l.group.rotation.y += dt * 0.18;

      // Gentle candle flicker & high-altitude fade-out
      const flicker = 0.88 + 0.12 * Math.sin(elapsed * 7.5 + l.phase * 3.0);
      const fadeIn = Math.min(1, l.age / 1.1);
      const fadeOut = p > 0.74 ? Math.max(0, 1 - (p - 0.74) / 0.26) : 1;
      const alpha = fadeIn * fadeOut;

      l.bodyMat.opacity = alpha * 0.96;
      l.haloMat.opacity = alpha * 0.82 * flicker;

      // Sync accompanying wish tag next to lantern (fades gently earlier as lantern climbs far away)
      const tagFadeOut = p > 0.52 ? Math.max(0, 1 - (p - 0.52) / 0.34) : 1;
      const tagAlpha = Math.min(1, l.age / 0.85) * tagFadeOut;

      if (tagAlpha > 0.02) {
        _lanternTagWorld.set(
          l.group.position.x,
          l.group.position.y + 0.68,
          l.group.position.z
        );
        const proj = projectWorldPointAndHeight(_lanternTagWorld, 0.5);
        if (proj.visible) {
          const clampX = THREE.MathUtils.clamp(proj.x, 86, window.innerWidth - 86);
          l.tagEl.style.visibility = 'visible';
          l.tagEl.style.opacity = tagAlpha.toFixed(3);
          l.tagEl.style.transform = `translate3d(${clampX.toFixed(1)}px, ${(proj.y - 8).toFixed(1)}px, 0) translate(-50%, -100%)`;
        } else {
          l.tagEl.style.visibility = 'hidden';
        }
      } else {
        l.tagEl.style.visibility = 'hidden';
        l.tagEl.style.opacity = '0';
      }

      if (p >= 1) {
        scene.remove(l.group);
        l.bodyMat.dispose();
        l.haloMat.dispose();
        l.tagEl.remove();
        skyLanterns.splice(i, 1);
      }
    }
  }

  function clearAllWishLanterns() {
    for (let i = skyLanterns.length - 1; i >= 0; i--) {
      const l = skyLanterns[i];
      scene.remove(l.group);
      l.bodyMat.dispose();
      l.haloMat.dispose();
      l.tagEl.remove();
    }
    skyLanterns.length = 0;
  }

  /* =====================================================================
     9C. 3D PASTEL SHOOTING STARS (SAO BĂNG MỖI 4–8 GIÂY NGẪU NHIÊN)
     ===================================================================== */
  const shootingStars = [];
  let nextShootingStarTimer = 2.6 + Math.random() * 2.5;

  function createShootingStarTailTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 32;
    const g = c.getContext('2d');

    // Soft warm butter-cream & champagne gold shooting star streak
    const grad = g.createLinearGradient(0, 16, 252, 16);
    grad.addColorStop(0.0, 'rgba(255, 224, 148, 0)');
    grad.addColorStop(0.32, 'rgba(255, 227, 158, 0.36)');
    grad.addColorStop(0.74, 'rgba(255, 240, 186, 0.84)');
    grad.addColorStop(0.94, 'rgba(255, 248, 225, 1)');
    grad.addColorStop(1.0, 'rgba(255, 255, 245, 0)');

    g.save();
    g.shadowColor = 'rgba(255, 227, 158, 0.88)';
    g.shadowBlur = 9;
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, 16);
    g.quadraticCurveTo(185, 12.2, 252, 16);
    g.quadraticCurveTo(185, 19.8, 0, 16);
    g.closePath();
    g.fill();

    // Bright delicate inner core filament
    g.globalCompositeOperation = 'lighter';
    g.shadowBlur = 4;
    g.beginPath();
    g.moveTo(58, 16);
    g.quadraticCurveTo(195, 14.4, 250, 16);
    g.quadraticCurveTo(195, 17.6, 58, 16);
    g.closePath();
    g.fill();
    g.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  const shootingTailTex = createShootingStarTailTexture();
  const shootingTailGeo = new THREE.PlaneGeometry(7.2, 0.42);
  // Shift geometry so the glowing head sits near local origin (0, 0, 0) and tail trails along -X
  shootingTailGeo.translate(-3.4, 0, 0);

  function spawnShootingStar() {
    const fromLeft = Math.random() < 0.55;
    const startX = fromLeft ? -28 - Math.random() * 14 : 28 + Math.random() * 14;
    const startY = 20 + Math.random() * 14;
    const startZ = -52 - Math.random() * 24;

    const dx = (fromLeft ? 1 : -1) * (24 + Math.random() * 18);
    const dy = -(9 + Math.random() * 8);
    const angle = Math.atan2(dy, dx);

    const group = new THREE.Group();
    group.position.set(startX, startY, startZ);

    const tailMat = new THREE.MeshBasicMaterial({
      map: shootingTailTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const tailMesh = new THREE.Mesh(shootingTailGeo, tailMat);
    tailMesh.rotation.z = angle;
    group.add(tailMesh);

    const headMat = new THREE.SpriteMaterial({
      map: softGlowTex,
      color: Math.random() < 0.5 ? 0xfff8e1 : 0xffe39e,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const head = new THREE.Sprite(headMat);
    head.scale.set(1.5, 1.5, 1);
    group.add(head);

    scene.add(group);

    shootingStars.push({
      group,
      tailMat,
      headMat,
      start: new THREE.Vector3(startX, startY, startZ),
      vel: new THREE.Vector3(dx, dy, 0),
      age: 0,
      duration: 0.78 + Math.random() * 0.42,
    });
  }

  function updateShootingStars(dt) {
    nextShootingStarTimer -= dt;
    if (nextShootingStarTimer <= 0) {
      spawnShootingStar();
      nextShootingStarTimer = 4.0 + Math.random() * 4.0; // Ngẫu nhiên mỗi 4–8 giây
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const s = shootingStars[i];
      s.age += dt;
      const t = s.age / s.duration;
      const ease = 1 - Math.pow(1 - Math.min(1, t), 1.6);

      s.group.position.set(
        s.start.x + s.vel.x * ease,
        s.start.y + s.vel.y * ease,
        s.start.z
      );

      // Smooth fade-in then graceful fade-out
      const alpha = Math.sin(Math.min(1, t) * Math.PI);
      s.tailMat.opacity = alpha * 0.92;
      s.headMat.opacity = alpha * 0.98;

      if (t >= 1) {
        scene.remove(s.group);
        s.tailMat.dispose();
        s.headMat.dispose();
        shootingStars.splice(i, 1);
      }
    }
  }

  /* =====================================================================
     10. RAYCASTING & POINTER INTERACTIONS (3D Envelope, Hand, Polaroids, Sky Fireworks)
     ===================================================================== */
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  const pointerParallax = { x: 0, y: 0 };

  function updatePointerNDC(clientX, clientY) {
    pointerNDC.x = (clientX / window.innerWidth) * 2 - 1;
    pointerNDC.y = -(clientY / window.innerHeight) * 2 + 1;
    pointerParallax.x = pointerNDC.x;
    pointerParallax.y = pointerNDC.y;
  }

  window.addEventListener('pointermove', (e) => {
    updatePointerNDC(e.clientX, e.clientY);
  });

  canvas.addEventListener('pointerdown', (e) => {
    // Ignore if gift gate or any modal is open
    if (
      giftGateOverlay.classList.contains('active') ||
      letterBackdrop.classList.contains('open') ||
      wishBackdrop.classList.contains('open') ||
      photoLightbox.classList.contains('open')
    ) {
      return;
    }

    updatePointerNDC(e.clientX, e.clientY);
    raycaster.setFromCamera(pointerNDC, camera);

    // ACT 2: Click/tap the 3D floating envelope
    if (currentAct === 2 && envelopeReadyToClick) {
      const hits = raycaster.intersectObjects([envBodyMesh, envFlapMesh], false);
      // Generous center-screen fallback so touch taps on mobile never miss
      const nearCenter = Math.abs(pointerNDC.x) < 0.42 && Math.abs(pointerNDC.y) < 0.36;
      if (hits.length > 0 || nearCenter) {
        triggerOpenEnvelope();
        return;
      }
    }

    // ACT 1 or ACT 4 sky tap: launch an interactive 3D firework right where user tapped!
    if (currentAct === 1 || currentAct === 4) {
      const targetZ = currentAct === 4 ? -22 : -26;
      const dist = (targetZ - camera.position.z) / raycaster.ray.direction.z;
      const hitPt = raycaster.ray.origin
        .clone()
        .add(raycaster.ray.direction.clone().multiplyScalar(Math.max(12, Math.min(48, dist))));

      spawn3DFirework({
        x: THREE.MathUtils.clamp(hitPt.x, -16, 16),
        y: THREE.MathUtils.clamp(hitPt.y, 6, 20),
        z: targetZ,
        mode: currentAct === 4 ? 'heart' : Math.random() < 0.35 ? 'heart' : 'pastel',
        scale: 1.05,
        duration: 0.62,
      });
    }
  });

  handHotspot.addEventListener('click', (e) => {
    e.stopPropagation();
    onTouchBoyHand();
  });

  charBoyHandEl.addEventListener('click', (e) => {
    e.stopPropagation();
    onTouchBoyHand();
  });

  envelopePrompt.addEventListener('click', (e) => {
    e.stopPropagation();
    if (currentAct === 2 && envelopeReadyToClick) {
      triggerOpenEnvelope();
    }
  });

  /* =====================================================================
     11. LIGHTBOX (SEAMLESS PREV/NEXT + SWIPE), WISH MODAL & UI CONTROLS
     ===================================================================== */
  let activeLightboxIndex = 0;

  function renderLightboxSlide(index, animateSwitch = false) {
    const total = CONFIG.photos.length;
    activeLightboxIndex = ((index % total) + total) % total;
    const card = polaroidCards[activeLightboxIndex];
    const item = CONFIG.photos[activeLightboxIndex];
    if (!card || !item) return;

    const applySlide = () => {
      lightboxImg.src = card.resolvedSrc || item.src;
      lightboxCaption.textContent = item.caption || '';
      lightboxCounter.textContent = `${activeLightboxIndex + 1} / ${total}`;
      lightboxImg.classList.remove('switching');
    };

    if (animateSwitch) {
      lightboxImg.classList.add('switching');
      setTimeout(applySlide, 120);
    } else {
      applySlide();
    }
  }

  function openLightbox(index) {
    renderLightboxSlide(index, false);
    photoLightbox.classList.add('open');
    photoLightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    photoLightbox.classList.remove('open');
    photoLightbox.setAttribute('aria-hidden', 'true');
  }

  function stepLightbox(delta) {
    if (!photoLightbox.classList.contains('open')) return;
    renderLightboxSlide(activeLightboxIndex + delta, true);
  }

  // Touch swipe trái/phải trong Lightbox cho điện thoại
  let lbTouchStartX = 0;
  let lbTouchStartY = 0;
  lightboxPolaroid.addEventListener(
    'touchstart',
    (e) => {
      const t = e.changedTouches?.[0];
      if (!t) return;
      lbTouchStartX = t.clientX;
      lbTouchStartY = t.clientY;
    },
    { passive: true }
  );
  lightboxPolaroid.addEventListener(
    'touchend',
    (e) => {
      const t = e.changedTouches?.[0];
      if (!t) return;
      const dx = t.clientX - lbTouchStartX;
      const dy = t.clientY - lbTouchStartY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  // Điều hướng Lightbox bằng phím mũi tên & Esc trên máy tính
  window.addEventListener('keydown', (e) => {
    if (photoLightbox.classList.contains('open')) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === 'Escape') {
        closeLightbox();
      }
    } else if (wishBackdrop.classList.contains('open') && e.key === 'Escape') {
      closeWishModal();
    }
  });

  // Wish Sky Lantern Modal (Act 4)
  function openWishModal() {
    wishBackdrop.classList.add('open');
    wishBackdrop.setAttribute('aria-hidden', 'false');
    wishCounter.textContent = `${wishInput.value.length} / 80`;
    setTimeout(() => wishInput.focus(), 120);
  }

  function closeWishModal() {
    wishBackdrop.classList.remove('open');
    wishBackdrop.setAttribute('aria-hidden', 'true');
  }

  function submitWishLantern() {
    const text = wishInput.value.trim();
    const finalWish = text || 'Mong năm mới thứ 8 của tụi mình luôn thật bình an & hạnh phúc ♡';
    wishInput.value = '';
    wishCounter.textContent = '0 / 80';
    closeWishModal();

    audio.playSparkleChime([72, 77, 81, 86, 89]);
    spawnWishLantern(finalWish);
  }

  // Bind UI buttons
  openGiftBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dismissGiftGateAndStart();
  });

  replayBtn.addEventListener('click', () => {
    audio.playSparkleChime([72, 76, 79]);
    startAct1();
  });

  musicBtn.addEventListener('click', () => {
    audio.toggle();
  });

  closeLetterBtn.addEventListener('click', () => closeLetterModal(true));
  finishReadBtn.addEventListener('click', finishReadingLetter);

  openWishBtn.addEventListener('click', openWishModal);
  closeWishBtn.addEventListener('click', closeWishModal);
  wishBackdrop.addEventListener('click', (e) => {
    if (e.target === wishBackdrop) closeWishModal();
  });
  wishInput.addEventListener('input', () => {
    wishCounter.textContent = `${wishInput.value.length} / 80`;
  });
  wishInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submitWishLantern();
    }
  });
  releaseWishBtn.addEventListener('click', submitWishLantern);

  lightboxPrevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    stepLightbox(-1);
  });
  lightboxNextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    stepLightbox(1);
  });
  closeLightboxBtn.addEventListener('click', closeLightbox);
  photoLightbox.addEventListener('click', (e) => {
    if (e.target === photoLightbox) closeLightbox();
  });

  launchHeartBtn.addEventListener('click', () => {
    launchRomanticHeartFirework(-4.2, 11.4);
    scheduleTask(() => launchRomanticHeartFirework(4.2, 11.8), 260);
    scheduleTask(() => launchRomanticHeartFirework(0, 12.8), 520);
  });

  reopenLetterBtn.addEventListener('click', () => {
    openLetterModal();
  });

  /* =====================================================================
     12. RESPONSIVE RESIZE HANDLER
     ===================================================================== */
  function handleResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.fov = isPortrait() ? 60 : 52;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);

    const pr = Math.min(window.devicePixelRatio || 1, 2);
    starUniforms.uPixelRatio.value = pr;
    fireflyUniforms.uPixelRatio.value = pr;
    valleyLightsUniforms.uPixelRatio.value = pr;
    wildflowerUniforms.uPixelRatio.value = pr;

    updateMoonResponsivePosition();
    updatePolaroidResponsiveLayout(false);
    if (letterBackdrop.classList.contains('open')) {
      updateLetterScrollIndicator();
    }

    // Keep camera nicely framed on orientation change
    const framing = getCameraFramingForAct(currentAct || 1);
    if (currentAct === 2 || currentAct === 4) {
      gsap.to(camera.position, {
        x: framing.pos.x,
        y: framing.pos.y,
        z: framing.pos.z,
        duration: 0.5,
        ease: 'power2.out',
      });
    }
  }

  window.addEventListener('resize', handleResize);

  /* =====================================================================
     13. MAIN 60FPS ANIMATION LOOP
     ===================================================================== */
  const clock = new THREE.Clock();
  const smoothLook = new THREE.Vector3().copy(cameraTarget);

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    // Update shader uniforms
    skyUniforms.uTime.value = elapsed;
    starUniforms.uTime.value = elapsed;
    grassUniforms.uTime.value = elapsed;
    valleyLightsUniforms.uTime.value = elapsed;
    wildflowerUniforms.uTime.value = elapsed;
    pampasUniforms.uTime.value = elapsed;
    fireflyUniforms.uTime.value = elapsed;

    // Gentle starfield drift
    starField.rotation.y = elapsed * 0.008;

    // Update drifting 3D fireflies
    const ffArr = fireflyGeo.attributes.position.array;
    for (let i = 0; i < fireflyCount; i++) {
      const d = fireflyData[i];
      ffArr[i * 3] = d.bx + Math.sin(elapsed * d.speed + d.phase) * d.ampX;
      ffArr[i * 3 + 1] = d.by + Math.sin(elapsed * d.speed * 1.3 + d.phase * 1.4) * d.ampY;
      ffArr[i * 3 + 2] = d.bz + Math.cos(elapsed * d.speed * 0.8 + d.phase) * d.ampZ;
    }
    fireflyGeo.attributes.position.needsUpdate = true;

    // Update Act 2 floating 3D envelope idle bobbing & orbiting sparkles
    if (envelopeGroup.visible) {
      if (envelopeReadyToClick) {
        envelopeGroup.position.y = 5.55 + Math.sin(elapsed * 1.9) * 0.18;
        envelopeGroup.rotation.y = Math.sin(elapsed * 0.9) * 0.12 + pointerParallax.x * 0.14;
        envelopeGroup.rotation.x = 0.05 - pointerParallax.y * 0.08;
      }
      envSparkles.forEach((sp) => {
        const u = sp.userData;
        const a = u.angle + elapsed * u.speed;
        sp.position.set(
          Math.cos(a) * u.radiusX,
          Math.sin(a) * u.radiusY,
          Math.sin(a * 2) * 0.35
        );
        sp.material.opacity = 0.45 + 0.55 * Math.abs(Math.sin(elapsed * 2.5 + u.angle));
      });
    }

    // Update Act 3 boy breathing & glowing hand hotspot projection
    if (boyHandChar.visible) {
      boyHandChar.rotation.z = Math.sin(elapsed * 1.6) * 0.014;
    }

    // Update Act 3 couple standing calmly gazing at the stars (chỉ nhịp thở tự nhiên cực nhẹ)
    if (coupleBackChar.visible) {
      coupleBackChar.scale.y = 0.95 + Math.sin(elapsed * 1.15) * 0.0045;
      coupleBackChar.rotation.z = Math.sin(elapsed * 0.75) * 0.0025;
    }

    // Update Act 4 couple-kiss subtle sway & rising floating hearts
    if (coupleKissChar.visible) {
      coupleKissChar.rotation.z = Math.sin(elapsed * 1.2) * 0.01;
    }

    if (kissHeartGroup.visible) {
      kissHearts.forEach((h) => {
        const u = h.userData;
        u.progress = (u.progress + dt * u.speed) % 1;
        h.position.set(
          u.offsetX + Math.sin(elapsed * 2 + u.progress * 6) * 0.25,
          u.progress * 3.8,
          u.offsetZ
        );
        h.material.opacity = Math.sin(u.progress * Math.PI) * 0.9;
      });
    }

    // Update 3D fireworks, pastel shooting stars & wish sky lanterns
    updateFireworks(dt);
    updateShootingStars(dt);

    // Subtle romantic camera parallax + gentle autonomous cinematic sway (sống động trên điện thoại)
    const idleSwayX = Math.sin(elapsed * 0.38) * 0.34 + Math.cos(elapsed * 0.21) * 0.16;
    const idleSwayY = Math.cos(elapsed * 0.31) * 0.22 + Math.sin(elapsed * 0.17) * 0.10;
    smoothLook.set(
      cameraTarget.x + pointerParallax.x * 0.55 + idleSwayX,
      cameraTarget.y + pointerParallax.y * 0.35 + idleSwayY,
      cameraTarget.z
    );
    camera.lookAt(smoothLook);
    camera.updateMatrixWorld();

    // Sync 3D-projected 2.5D characters, bottom-anchored kiss close-up, wish lanterns & 8 Polaroid frames
    syncCharacter25D(boyHandChar, 0.32);
    syncCharacter25D(coupleBackChar, 0.34);
    syncCoupleKissCloseUp(elapsed);

    if (boyHandChar.visible && handReadyToTouch) {
      updateHandHotspotScreenPosition();
    }

    updateWishLanterns(dt, elapsed);

    polaroidCards.forEach((card) => {
      syncPolaroidCard(card, elapsed);
    });

    renderer.render(scene, camera);
  }

  /* =====================================================================
     14. INITIALIZE 3D WORLD & WAIT AT GIFT GATE ("Chạm để mở quà")
     ===================================================================== */
  applyConfigToDOM();
  handleResize();

  // Khung cảnh trời sao & đồng cỏ chuyển động dịu nhẹ phía sau màn chờ mở quà (chưa chạy startAct1)
  camera.position.set(0, 3.3, 13.5);
  cameraTarget.set(0, 7.6, -24);
  smoothLook.copy(cameraTarget);

  animate();

  // Re-render fallback Polaroid canvas labels once Google Font "Mali" finishes loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      Object.keys(fallbackPhotoCache).forEach((k) => delete fallbackPhotoCache[k]);
      refreshAllPolaroidTextures();
    });
  }
})();
