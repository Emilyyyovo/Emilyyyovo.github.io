const translations = {
  zh: {
    brand: "施辰謐",
    navAbout: "關於我",
    navWork: "事蹟",
    navGallery: "靈感",
    navContact: "聯絡",
    langButton: "EN",
    heroEyebrow: "電子名片 | Student Creator",
    heroName: "施辰謐",
    heroTag: "把感受畫成可以被理解的光。",
    heroIntro: "喜歡畫畫與羽球，正在探索社群媒體焦慮、青少年心理與視覺敘事之間的連結。",
    ctaContact: "聯絡我",
    ctaWork: "查看事蹟",
    chipArt: "Sketch",
    chipBadminton: "Badminton",
    metricSketches: "本視覺筆記",
    metricProjects: "次專案練習",
    metricEnergy: "分好奇心能量",
    aboutEyebrow: "About Mimi",
    aboutTitle: "溫柔但精準地觀察世界。",
    aboutCard1Title: "人格側寫",
    aboutCard1Text: "習慣把日常情緒轉成圖像、色彩與簡短文字，擅長從小細節找到故事。",
    aboutCard2Title: "興趣",
    aboutCard2Text: "畫畫、羽球、觀察社群貼文的語氣、整理靈感牆與製作手帳。",
    aboutCard3Title: "目前目標",
    aboutCard3Text: "建立一套能協助同學談論焦慮與自我形象的視覺化資料呈現方式。",
    workEyebrow: "Selected Story",
    workTitle: "雙橡美國教育專案實作",
    workSubtitle: "Social Media Anxiety 是她最重視的虛構專題之一。",
    feature1Title: "研究主題",
    feature1Text: "分析青少年在社群平台中面對比較、被觀看、訊息回覆壓力時的情緒變化。",
    feature2Title: "作品形式",
    feature2Text: "用海報、短影音分鏡、訪談摘要卡與互動式簡報呈現研究洞察。",
    feature3Title: "假想成果",
    feature3Text: "完成一份校園心理健康提案，並設計匿名情緒回饋牆原型。",
    timelineEyebrow: "Mini Timeline",
    timelineTitle: "虛構但完整的人物軌跡。",
    timeline1Title: "開始視覺日記",
    timeline1Text: "每天用三個顏色記錄心情，累積成一套私人色票。",
    timeline2Title: "羽球社活動企劃",
    timeline2Text: "協助設計社團招生活動視覺，讓運動與插畫混在一起。",
    timeline3Title: "社群焦慮專題",
    timeline3Text: "把訪談、問卷與插畫整理成能被快速理解的展示作品。",
    galleryEyebrow: "Visual Notes",
    galleryTitle: "靈感像資料一樣流動。",
    gallery1Title: "焦慮地圖",
    gallery1Text: "把壓力來源轉成一張可互動的星圖。",
    gallery2Title: "羽球速度線",
    gallery2Text: "用球路軌跡做出節奏感強烈的動態背景。",
    gallery3Title: "手繪介面",
    gallery3Text: "將筆觸保留在數位版面裡，讓資訊更有人味。",
    gallery4Title: "情緒色票",
    gallery4Text: "用顏色紀錄每天的狀態，慢慢看見自己的變化。",
    contactEyebrow: "Contact",
    contactTitle: "想交換作品、聊專題或打一場羽球。",
    footerText: "© 2026 施辰謐。此網站內容為示範用虛擬資料。"
  },
  en: {
    brand: "Mimi Shih",
    navAbout: "About",
    navWork: "Work",
    navGallery: "Ideas",
    navContact: "Contact",
    langButton: "中",
    heroEyebrow: "Digital Card | Student Creator",
    heroName: "Mimi Shih",
    heroTag: "Turning feelings into visible light.",
    heroIntro: "A student creator who loves drawing and badminton, exploring social media anxiety, youth psychology, and visual storytelling.",
    ctaContact: "Contact me",
    ctaWork: "See story",
    chipArt: "Sketch",
    chipBadminton: "Badminton",
    metricSketches: "visual notes",
    metricProjects: "project drills",
    metricEnergy: "curiosity score",
    aboutEyebrow: "About Mimi",
    aboutTitle: "Observing the world with softness and precision.",
    aboutCard1Title: "Profile",
    aboutCard1Text: "She turns daily emotions into images, colors, and compact notes, often finding stories in small details.",
    aboutCard2Title: "Interests",
    aboutCard2Text: "Drawing, badminton, reading the tone of social posts, building inspiration walls, and journaling.",
    aboutCard3Title: "Current Goal",
    aboutCard3Text: "To create visual tools that help classmates talk about anxiety and self-image with more clarity.",
    workEyebrow: "Selected Story",
    workTitle: "Two Oaks American Education Project",
    workSubtitle: "Social Media Anxiety is one of her most important fictional projects.",
    feature1Title: "Research Theme",
    feature1Text: "Exploring how comparison, visibility, and reply pressure affect teenagers on social platforms.",
    feature2Title: "Format",
    feature2Text: "Posters, short video storyboards, interview cards, and interactive presentations turn research into visual insight.",
    feature3Title: "Imagined Result",
    feature3Text: "A campus mental-health proposal and an anonymous emotional feedback wall prototype.",
    timelineEyebrow: "Mini Timeline",
    timelineTitle: "A fictional yet complete creative path.",
    timeline1Title: "Visual Diary Begins",
    timeline1Text: "She records each day with three colors, building a private emotional palette.",
    timeline2Title: "Badminton Club Planning",
    timeline2Text: "She helps design club recruitment visuals where motion and illustration collide.",
    timeline3Title: "Social Anxiety Project",
    timeline3Text: "Interviews, surveys, and drawings become a clear exhibition-ready story.",
    galleryEyebrow: "Visual Notes",
    galleryTitle: "Ideas flowing like data.",
    gallery1Title: "Anxiety Map",
    gallery1Text: "Stress sources become an interactive constellation.",
    gallery2Title: "Badminton Speed Lines",
    gallery2Text: "Shuttle trajectories become a kinetic background system.",
    gallery3Title: "Hand-Drawn Interface",
    gallery3Text: "Sketch texture stays inside the digital layout to keep information human.",
    gallery4Title: "Emotion Palette",
    gallery4Text: "Color records daily states and reveals change over time.",
    contactEyebrow: "Contact",
    contactTitle: "Open to art swaps, project chats, or a badminton match.",
    footerText: "© 2026 Mimi Shih. Demo content uses fictional profile details."
  }
};

const state = {
  lang: localStorage.getItem("mimi-lang") || "zh",
  theme: localStorage.getItem("mimi-theme") || "dark"
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function applyLanguage(lang) {
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[lang][key] || element.textContent;
  });
  localStorage.setItem("mimi-lang", lang);
}

function applyTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  localStorage.setItem("mimi-theme", theme);
}

function initToggles() {
  document.getElementById("langToggle").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    applyLanguage(state.lang);
    burstHeader();
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme(state.theme);
    burstHeader();
  });
}

function initGsap() {
  if (!window.gsap || prefersReducedMotion) return;

  gsap.registerPlugin(ScrollTrigger);
  gsap.from(".site-header", {
    y: -40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
  });

  gsap.utils.toArray(".reveal").forEach((element, index) => {
    gsap.from(element, {
      y: 42,
      opacity: 0,
      rotateX: index % 2 ? 4 : -4,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 88%"
      }
    });
  });

  gsap.to(".gallery-track", {
    xPercent: -8,
    ease: "none",
    scrollTrigger: {
      trigger: ".gallery",
      start: "top bottom",
      end: "bottom top",
      scrub: 0.8
    }
  });

  gsap.to(".portrait-core", {
    y: -18,
    duration: 2.4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
}

function animateCounters() {
  if (!window.gsap || prefersReducedMotion) {
    document.querySelectorAll("[data-count]").forEach((counter) => {
      counter.textContent = counter.dataset.count;
    });
    return;
  }

  document.querySelectorAll("[data-count]").forEach((counter) => {
    const target = Number(counter.dataset.count);
    gsap.to(counter, {
      textContent: target,
      duration: 1.8,
      ease: "power2.out",
      snap: { textContent: 1 },
      scrollTrigger: {
        trigger: counter,
        start: "top 90%"
      }
    });
  });
}

function burstHeader() {
  if (!window.gsap || prefersReducedMotion) return;
  gsap.fromTo(".site-header", { scale: 0.985 }, { scale: 1, duration: 0.35, ease: "back.out(2)" });
}

function initTilt() {
  const frame = document.querySelector(".device-frame");
  if (!frame || prefersReducedMotion) return;

  frame.addEventListener("pointermove", (event) => {
    const rect = frame.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    frame.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  });

  frame.addEventListener("pointerleave", () => {
    frame.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

function initParticles() {
  const canvas = document.getElementById("particleCanvas");
  const ctx = canvas.getContext("2d");
  const particles = [];
  const density = window.innerWidth < 720 ? 42 : 82;
  let width = 0;
  let height = 0;

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function seed() {
    particles.length = 0;
    for (let i = 0; i < density; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        size: Math.random() * 2.4 + 0.8,
        hue: Math.random() > 0.5 ? 194 : 329
      });
    }
  }

  function drawLines() {
    for (let i = 0; i < particles.length; i += 1) {
      for (let j = i + 1; j < particles.length; j += 1) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 115) {
          ctx.strokeStyle = `hsla(${a.hue}, 90%, 66%, ${0.16 - dist / 900})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < 0 || particle.x > width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > height) particle.vy *= -1;

      ctx.fillStyle = `hsla(${particle.hue}, 92%, 68%, 0.72)`;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    });
    drawLines();
    requestAnimationFrame(tick);
  }

  resize();
  seed();
  tick();
  window.addEventListener("resize", () => {
    resize();
    seed();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme);
  applyLanguage(state.lang);
  initToggles();
  initGsap();
  animateCounters();
  initTilt();
  initParticles();
});
