// ============================================
// Data & Configuration
// ============================================

const servicesData = [
  {
    title: "الإنتاج السينمائي",
    description:
      "نحول أفكارك إلى قصص بصرية مذهلة باستخدام أحدث تقنيات التصوير والسينما.",
    icon: '<i class="fas fa-film"></i>',
    image:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=2025",
    hoverImage:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&q=80&w=2070",
    details: ["أفلام وثائقية", "أفلام قصيرة", "توثيق سينمائي"],
  },
  {
    title: "فيديوهات الشركات",
    description:
      "فيديوهات احترافية تعكس هوية وقوة شركتك وتساهم في زيادة نمو علامتك التجارية.",
    icon: '<i class="fas fa-building"></i>',
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=2074",
    hoverImage:
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=2070",
    details: ["فيديوهات تعريفية", "إعلانات تجارية", "رسائل مؤسسية"],
  },
  {
    title: "التغطيات الإعلامية",
    description:
      "نوثق أهم لحظات فعالياتكم ومناسباتكم بأفضل زوايا التصوير وأسرع وقت تسليم.",
    icon: '<i class="fas fa-video"></i>',
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=2070",

    hoverImage:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=2070",
    details: ["فعاليات كبرى", "مؤتمرات", "حفلات إطلاق"],
  },
  {
    title: "ما بعد الإنتاج",
    description:
      "خدمات مونتاج وتلوين احترافية تضيف اللمسة النهائية الساحرة لمشاريعكم.",
    icon: '<i class="fas fa-cut"></i>',
    image:
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=2070",
    hoverImage:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=2070",
    details: ["مونتاج متقدم", "تصحيح ألوان", "مؤثرات بصرية"],
  },
  {
    title: "الإنتاج الصوتي",
    description:
      "هندسة صوتية وتعليق صوتي احترافي بلغات متعددة وبأعلى جودة ممكنة.",
    icon: '<i class="fas fa-microphone"></i>',
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=2070",
    hoverImage:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=2070",
    details: ["تعليق صوتي", "موسيقى تصويرية", "بودكاست"],
  },
  {
    title: "الموشن جرافيك",
    description:
      "تصاميم متحركة مبتكرة تبسط المعلومات وتوصل رسالتك بطريقة جذابة وسهلة.",
    icon: '<i class="fas fa-play-circle"></i>',
    image:
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=2074",
    hoverImage:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&q=80&w=2064",
    details: ["2D/3D Animation", "إنفوجرافيك متحرك", "توضيح منتجات"],
  },
];

const portfolioData = [
  {
    id: 1,
    title: "إعلان شركة أرامكو",
    category: "أفلام تجارية",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=2070",
    description: "إنتاج إعلاني متكامل يعكس رؤية الشركة العالمية.",
  },
  {
    id: 2,
    title: "مشروع البحر الأحمر",
    category: "وثائقي",
    image:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=2070",
    description: "توثيق سينمائي لأهم المشاريع السياحية في المملكة.",
  },
  {
    id: 3,
    title: "موسم الرياض 2024",
    category: "فعاليات",
    image:
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=2070",
    description: "تغطية شاملة لأضخم فعالية ترفيهية في الشرق الأوسط.",
  },
  {
    id: 4,
    title: "تطبيق نون - موشن",
    category: "موشن جرافيك",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2070",
    description: "فيديو موشن جرافيك توضيحي لأهم مميزات التطبيق.",
  },
  {
    id: 5,
    title: 'فيلم "روح المملكة"',
    category: "وثائقي",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=2059",
    description: "رحلة بصرية في تاريخ وثقافة المملكة العربية السعودية.",
  },
  {
    id: 6,
    title: "حملة بنك الراجحي",
    category: "أفلام تجارية",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=2076",
    description: "سلسلة فيديوهات ترويجية للخدمات المصرفية الرقمية.",
  },
];

const processData = [
  {
    title: "مرحلة ما قبل الإنتاج",
    subtitle: "التخطيط والسيناريو",
    description:
      "نبدأ بجلسات عصف ذهني لتحويل فكرتك إلى سيناريو مكتوب ولوحات قصصية (Storyboard).",
    icon: '<i class="fas fa-pen"></i>',
  },
  {
    title: "مرحلة الإنتاج",
    subtitle: "التصوير الفعلي",
    description:
      "ينتقل فريقنا للموقع بأسطول من المعدات الحديثة لتصوير المشاهد بأعلى دقة سينمائية.",
    icon: '<i class="fas fa-camera"></i>',
  },
  {
    title: "مرحلة ما بعد الإنتاج",
    subtitle: "المونتاج والتلوين",
    description:
      "هنا يحدث السحر، حيث نقوم بتركيب المشاهد، إضافة المؤثرات، تلوين الصورة، وهندسة الصوت.",
    icon: '<i class="fas fa-film"></i>',
  },
  {
    title: "مرحلة التسليم",
    subtitle: "النتيجة النهائية",
    description:
      "نسلمك العمل بصيغ متعددة تناسب جميع المنصات، مع ضمان رضاك الكامل عن النتيجة.",
    icon: '<i class="fas fa-check-circle"></i>',
  },
];

const featuresData = [
  {
    title: "رؤية سينمائية",
    description:
      "لا نصنع مجرد فيديوهات، بل نصنع أفلاماً تروي قصصاً تلامس المشاعر.",
    icon: '<i class="fas fa-star"></i>',
  },
  {
    title: "أحدث المعدات",
    description:
      "نستخدم أحدث الكاميرات والتقنيات العالمية لضمان أعلى جودة بصرية.",
    icon: '<i class="fas fa-bolt"></i>',
  },
  {
    title: "فريق شغوف",
    description: "مجموعة من المبدعين السعوديين الذين يجمعهم حب الفن والسينما.",
    icon: '<i class="fas fa-heart"></i>',
  },
  {
    title: "سرعة التنفيذ",
    description: "نلتزم بالمواعيد مع الحفاظ على أعلى معايير الجودة والإتقان.",
    icon: '<i class="fas fa-rocket"></i>',
  },
  {
    title: "دعم متكامل",
    description:
      "نرافقكم من الفكرة وكتابة السيناريو حتى اللحظة الأخيرة من العرض.",
    icon: '<i class="fas fa-shield-alt"></i>',
  },
  {
    title: "جوائز إبداعية",
    description:
      "حاصلون على العديد من الجوائز المحلية والدولية في الإنتاج المرئي.",
    icon: '<i class="fas fa-trophy"></i>',
  },
];

const faqData = [
  {
    question: "كم يستغرق إنتاج فيديو تعريفي للشركة؟",
    answer:
      "عادةً ما يستغرق الإنتاج من أسبوعين إلى 4 أسابيع، وذلك حسب حجم المشروع وتعقيد السيناريو والمؤثرات المطلوبة.",
  },
  {
    question: "هل تقدمون خدمة كتابة السيناريو؟",
    answer:
      "نعم، فريقنا الإبداعي يضم كتاب سيناريو محترفين يقومون بتحويل أفكارك وأهدافك إلى نصوص سينمائية جذابة.",
  },
  {
    question: "ما هي جودة التصوير التي تستخدمونها؟",
    answer:
      "نحن نصور بدقة 4K و 6K وحتى 8K عند الطلب، باستخدام أحدث كاميرات السينما العالمية مثل RED و Arri.",
  },
  {
    question: "هل يمكنكم تغطية فعاليات خارج مدينة الرياض؟",
    answer:
      "بكل تأكيد، نحن نغطي جميع مناطق المملكة العربية السعودية ولدينا فريق متنقل مجهز بالكامل للمشاريع الكبرى.",
  },
  {
    question: "كيف يتم تسعير المشاريع؟",
    answer:
      "يعتمد التسعير على عدة عوامل منها: مدة الفيديو، عدد أيام التصوير، نوع المعدات المطلوبة، وحجم المونتاج والمؤثرات. تواصل معنا للحصول على عرض سعر دقيق.",
  },
];

const partnersLogos = [];

// ============================================
// Utility Functions
// ============================================

function animateValue(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const current = Math.floor(progress * (end - start) + start);
    element.textContent = current;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      if (end >= 100) {
        element.textContent = current + "+";
      }
    }
  };
  window.requestAnimationFrame(step);
}

function createParticles(container, count = 20) {
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.opacity = Math.random();

    const duration = Math.random() * 10 + 10;
    const delay = Math.random() * 5;

    particle.style.animation = `float ${duration}s linear infinite ${delay}s`;
    container.appendChild(particle);
  }
}

// ============================================
// Preloader
// ============================================

function initPreloader() {
  const preloader = document.getElementById("preloader");

  setTimeout(() => {
    preloader.classList.add("hidden");
    setTimeout(() => {
      preloader.style.display = "none";
    }, 800);
  }, 2500);
}

// ============================================
// Header Scroll Effect
// ============================================

function initHeaderScroll() {
  const header = document.getElementById("header");
  let lastScroll = 0;

  window.addEventListener("scroll", () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    lastScroll = currentScroll;
  });
}

// ============================================
// Mobile Menu
// ============================================

function initMobileMenu() {
  const toggle = document.getElementById("mobile-menu-toggle");
  const menu = document.getElementById("mobile-menu");
  const hamburger = toggle?.querySelector(".hamburger-icon");
  const links = menu.querySelectorAll(".mobile-nav-link");

  if (!toggle || !menu) return;
  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpening = !menu.classList.contains("active");

    if (isOpening) {
      menu.classList.add("active");
      document.body.classList.add("menu-open");
      if (hamburger) {
        hamburger.classList.add("active");
      }
    } else {
      menu.classList.remove("active");
      document.body.classList.remove("menu-open");
      if (hamburger) {
        hamburger.classList.remove("active");
      }
    }
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("active");
      document.body.classList.remove("menu-open");
      if (hamburger) {
        hamburger.classList.remove("active");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (
      menu.classList.contains("active") &&
      !menu.contains(e.target) &&
      !toggle.contains(e.target)
    ) {
      menu.classList.remove("active");
      document.body.classList.remove("menu-open");
      if (hamburger) {
        hamburger.classList.remove("active");
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("active")) {
      menu.classList.remove("active");
      document.body.classList.remove("menu-open");
      if (hamburger) {
        hamburger.classList.remove("active");
      }
    }
  });

  menu.addEventListener("click", (e) => {
    e.stopPropagation();
  });
}

// ============================================
// Hero Section
// ============================================

function initHero() {
  // Create particles
  const particlesContainer = document.getElementById("hero-particles");
  if (particlesContainer) {
    createParticles(particlesContainer, 20);
  }

  // Animate stats
  const statValues = document.querySelectorAll(".stat-value");
  const observerOptions = {
    threshold: 0.5,
    rootMargin: "0px",
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const element = entry.target;
        const target = parseInt(element.getAttribute("data-target"));
        animateValue(element, 0, target, 2000);
        statsObserver.unobserve(element);
      }
    });
  }, observerOptions);

  statValues.forEach((stat) => {
    statsObserver.observe(stat);
  });
}

// ============================================
// Partners Section
// ============================================

function initPartners() {
  const track = document.getElementById("partners-track");
  if (!track) return;

  // إذا أردت التأثير اللانهائي (التمرير المستمر):
  addInfiniteScrollEffect();

  // إضافة تأثير hover
  addHoverEffects();
}

function addInfiniteScrollEffect() {
  const track = document.getElementById("partners-track");
  if (!track) return;

  // نأخذ محتوى HTML الموجود ونضيف نسخة منه للتأثير اللانهائي
  const originalContent = track.innerHTML;

  // نضيف نسخة مكررة (ولكن بدون تكرار أول 6 شعارات لتجنب التكرار)
  track.innerHTML += originalContent;

  // نضبط العرض ليتناسب مع المحتوى المكرر
  const logos = track.querySelectorAll(".partner-logo");
  const totalWidth = logos.length * (128 + 80); // عرض كل شعار + الجاب
  track.style.width = `${totalWidth}px`;

  // نبدأ التمرير التلقائي
  startAutoScroll();
}

function startAutoScroll() {
  const track = document.getElementById("partners-track");
  if (!track) return;

  let animationId;
  let position = 0;
  const speed = 0.5;

  function animate() {
    position -= speed;

    // عندما نصل لنهاية النصف الأول، نرجع للبداية
    const containerWidth = track.parentElement.clientWidth;
    const trackWidth = track.scrollWidth / 2; // لأننا كررنا المحتوى

    if (Math.abs(position) >= trackWidth) {
      position = 0;
    }

    track.style.transform = `translateX(${position}px)`;
    animationId = requestAnimationFrame(animate);
  }

  // نبدأ الأنيميشن
  animate();

  // إيقاف الأنيميشن عند hover
  track.addEventListener("mouseenter", () => {
    cancelAnimationFrame(animationId);
  });

  // استئناف الأنيميشن عند مغادرة الماوس
  track.addEventListener("mouseleave", () => {
    animate();
  });
}

function addHoverEffects() {
  const logos = document.querySelectorAll(".partner-logo");

  logos.forEach((logo) => {
    logo.addEventListener("mouseenter", () => {
      logo.style.filter = "grayscale(0%)";
      logo.style.opacity = "1";
      logo.style.transform = "scale(1.1)";
    });

    logo.addEventListener("mouseleave", () => {
      logo.style.filter = "grayscale(100%)";
      logo.style.opacity = "0.3";
      logo.style.transform = "scale(1)";
    });
  });
}

// ============================================
// Services Section
// ============================================
function initServices() {
  const grid = document.getElementById("services-grid");
  if (!grid) return;

  const servicesHTML = servicesData
    .map(
      (service, index) => `
        <div class="service-card" style="animation-delay: ${index * 0.1}s">
            <!-- الصورة الرئيسية -->
            <div class="service-main-image">
                <img src="${service.image}" alt="${
        service.title
      }" loading="lazy">
                <div class="service-image-overlay"></div>
            </div>
            
            <!-- الصورة الثانية (تظهر عند Hover) -->
            <div class="service-hover-image">
                <img src="${service.hoverImage}" alt="${
        service.title
      }" loading="lazy">
                <div class="service-hover-overlay"></div>
            </div>
            
            <!-- الزاوية الزخرفية -->
            <div class="service-corner"></div>
            
            <!-- المحتوى -->
            <div class="service-content">
                <div class="service-icon">${service.icon}</div>
                <h3 class="service-title">${service.title}</h3>
                <p class="service-description">${service.description}</p>
                <div class="service-details">
                    ${service.details
                      .map(
                        (detail) => `
                        <span class="service-detail-badge">${detail}</span>
                    `
                      )
                      .join("")}
                </div>
            </div>
            
            <!-- تأثير ذهبي عند Hover -->
            <div class="service-glow"></div>
        </div>
    `
    )
    .join("");

  grid.innerHTML = servicesHTML;

  // إضافة تأثير تحميل الصور بلطف
  const images = grid.querySelectorAll('img[loading="lazy"]');
  images.forEach((img) => {
    img.addEventListener("load", function () {
      this.style.opacity = "1";
    });
  });
}

// ============================================
// Portfolio Section
// ============================================

function initPortfolio() {
  const grid = document.getElementById("portfolio-grid");
  const filters = document.getElementById("portfolio-filters");
  if (!grid || !filters) return;

  function renderPortfolio(projects) {
    grid.innerHTML = projects
      .map(
        (project) => `
            <div class="project-card">
                <img src="${project.image}" alt="${project.title}" class="project-image" loading="lazy">
                <div class="project-overlay"></div>
                <div class="project-content">
                    <span class="project-category">${project.category}</span>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-actions">
                        <button class="project-btn project-btn-primary">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5v14l11-7z"/>
                            </svg>
                        </button>
                        <button class="project-btn project-btn-secondary">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                                <circle cx="12" cy="12" r="3"/>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="project-hover-line"></div>
            </div>
        `
      )
      .join("");
  }

  // Initial render
  renderPortfolio(portfolioData);

  // Filter functionality
  const filterButtons = filters.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active state
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Filter projects
      const filter = btn.getAttribute("data-filter");
      const filtered =
        filter === "الكل"
          ? portfolioData
          : portfolioData.filter((p) => p.category === filter);

      // Fade out
      grid.style.opacity = "0";
      setTimeout(() => {
        renderPortfolio(filtered);
        grid.style.opacity = "1";
      }, 300);
    });
  });
}

// ============================================
// Process Section
// ============================================

function initProcess() {
  const grid = document.getElementById("process-grid");
  if (!grid) return;

  grid.innerHTML = processData
    .map(
      (step, index) => `
        <div class="process-step" style="animation-delay: ${index * 0.2}s">
            <div class="process-icon-container">
                <div class="process-icon">${step.icon}</div>
                <div class="process-number">${index + 1}</div>
            </div>
            <h4 class="process-title">${step.title}</h4>
            <span class="process-subtitle">${step.subtitle}</span>
            <p class="process-description">${step.description}</p>
            ${
              index < processData.length - 1
                ? '<div class="process-connector"></div>'
                : ""
            }
        </div>
    `
    )
    .join("");
}

// ============================================
// Why Us Section
// ============================================

function initFeatures() {
  const grid = document.getElementById("features-grid");
  if (!grid) return;

  grid.innerHTML = featuresData
    .map(
      (feature) => `
        <div class="feature-item">
            <div class="feature-icon">${feature.icon}</div>
            <div class="feature-content">
                <h4>${feature.title}</h4>
                <p>${feature.description}</p>
            </div>
        </div>
    `
    )
    .join("");
}

// ============================================
// FAQ Section
// ============================================

function initFAQ() {
  const list = document.getElementById("faq-list");
  if (!list) return;

  list.innerHTML = faqData
    .map(
      (faq, index) => `
        <div class="faq-item" style="animation-delay: ${index * 0.1}s">
            <button class="faq-question">
                <span class="faq-question-text">${faq.question}</span>
                <div class="faq-toggle">+</div>
            </button>
            <div class="faq-answer">
                <div class="faq-answer-content">${faq.answer}</div>
            </div>
        </div>
    `
    )
    .join("");

  // FAQ toggle functionality
  const faqItems = list.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close all items
      faqItems.forEach((i) => i.classList.remove("active"));

      // Open clicked item if it wasn't active
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}

// ============================================
// Contact Form
// ============================================

function initContactForm() {
  const stepsContainer = document.getElementById("contact-form-steps");
  if (!stepsContainer) return;

  let currentStep = 1;
  let formData = {
    name: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    details: "",
  };

  const projectTypes = [
    "فيديو تعريفي",
    "إعلان تجاري",
    "توثيق فعالية",
    "موشن جرافيك",
    "أخرى",
  ];
  const budgets = [
    "أقل من 5,000 ر.س",
    "5,000 - 15,000 ر.س",
    "15,000 - 50,000 ر.س",
    "أكثر من 50,000 ر.س",
  ];

  function renderStep(step) {
    const progressBars = ["progress-bar-1", "progress-bar-2", "progress-bar-3"];
    progressBars.forEach((id, index) => {
      const bar = document.getElementById(id);
      if (bar) {
        bar.classList.toggle("active", index < step);
      }
    });

    switch (step) {
      case 1:
        return `
                    <div class="form-step active">
                        <h3 class="form-step-title">معلومات التواصل</h3>
                        <div class="form-fields">
                            <div class="form-field">
                                <label class="form-label">الاسم بالكامل</label>
                                <input type="text" class="form-input" placeholder="أدخل اسمك" id="form-name" value="${formData.name}">
                            </div>
                            <div class="form-field">
                                <label class="form-label">البريد الإلكتروني</label>
                                <input type="email" class="form-input" placeholder="example@email.com" id="form-email" value="${formData.email}">
                            </div>
                            <div class="form-field">
                                <label class="form-label">رقم الجوال</label>
                                <input type="tel" class="form-input" placeholder="+966 5x xxx xxxx" id="form-phone" value="${formData.phone}">
                            </div>
                        </div>
                        <button class="btn-cinematic" style="width: 100%; margin-top: 2rem;" onclick="contactFormNext()">
                            المرحلة التالية ←
                        </button>
                    </div>
                `;
      case 2:
        return `
                    <div class="form-step active">
                        <h3 class="form-step-title">تفاصيل المشروع</h3>
                        <div class="form-fields">
                            <div class="form-field">
                                <label class="form-label">نوع المشروع</label>
                                <div class="form-options">
                                    ${projectTypes
                                      .map(
                                        (type) => `
                                        <button type="button" class="form-option ${
                                          formData.projectType === type
                                            ? "active"
                                            : ""
                                        }" 
                                                data-field="projectType" data-value="${type}">
                                            ${type}
                                        </button>
                                    `
                                      )
                                      .join("")}
                                </div>
                            </div>
                            <div class="form-field">
                                <label class="form-label">الميزانية التقديرية</label>
                                <div class="form-options-column">
                                    ${budgets
                                      .map(
                                        (budget) => `
                                        <button type="button" class="form-option ${
                                          formData.budget === budget
                                            ? "active"
                                            : ""
                                        }" 
                                                data-field="budget" data-value="${budget}">
                                            ${budget}
                                        </button>
                                    `
                                      )
                                      .join("")}
                                </div>
                            </div>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="form-btn-back" onclick="contactFormPrev()">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M19 12H5M12 19l-7-7 7-7"/>
                                </svg>
                            </button>
                            <button type="button" class="btn-cinematic flex-1" onclick="contactFormNext()">
                                المرحلة التالية ←
                            </button>
                        </div>
                    </div>
                `;
      case 3:
        return `
                    <div class="form-step active">
                        <h3 class="form-step-title">لمسات نهائية</h3>
                        <div class="form-fields">
                            <div class="form-field">
                                <label class="form-label">تفاصيل إضافية</label>
                                <textarea class="form-textarea" placeholder="أخبرنا المزيد عن رؤيتك لهذا المشروع..." id="form-details">${formData.details}</textarea>
                            </div>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="form-btn-back" onclick="contactFormPrev()">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M19 12H5M12 19l-7-7 7-7"/>
                                </svg>
                            </button>
                            <button type="button" class="btn-cinematic flex-1" onclick="contactFormSubmit()">
                                إرسال الطلب ✉️
                            </button>
                        </div>
                    </div>
                `;
    }
  }

  function updateStep() {
    stepsContainer.innerHTML = renderStep(currentStep);

    // Add event listeners for option buttons
    if (currentStep === 2) {
      setTimeout(() => {
        const optionButtons = stepsContainer.querySelectorAll(
          ".form-option[data-field]"
        );
        optionButtons.forEach((btn) => {
          btn.addEventListener("click", () => {
            const field = btn.getAttribute("data-field");
            const value = btn.getAttribute("data-value");
            formData[field] = value;
            updateStep();
          });
        });
      }, 100);
    }
  }

  window.contactFormNext = function () {
    if (currentStep < 3) {
      // Save current step data
      if (currentStep === 1) {
        formData.name = document.getElementById("form-name")?.value || "";
        formData.email = document.getElementById("form-email")?.value || "";
        formData.phone = document.getElementById("form-phone")?.value || "";
      }

      currentStep++;
      updateStep();
    }
  };

  window.contactFormPrev = function () {
    if (currentStep > 1) {
      if (currentStep === 3) {
        formData.details = document.getElementById("form-details")?.value || "";
      }
      currentStep--;
      updateStep();
    }
  };

  window.contactFormSubmit = function () {
    formData.details = document.getElementById("form-details")?.value || "";

    // Here you would typically send the data to a server
    console.log("Form submitted:", formData);
    alert("شكراً لك! سنتواصل معك قريباً.");

    // Reset form
    formData = {
      name: "",
      email: "",
      phone: "",
      projectType: "",
      budget: "",
      details: "",
    };
    currentStep = 1;
    updateStep();
  };

  // Initial render
  updateStep();
}

// ============================================
// Smooth Scroll
// ============================================

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const headerOffset = 100;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// ============================================
// Footer Year
// ============================================

function initFooter() {
  const yearElement = document.getElementById("current-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// ============================================
// Intersection Observer for Animations
// ============================================

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe sections
  document.querySelectorAll("section").forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";
    section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(section);
  });
}

// ============================================
// Initialize Everything
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  initHeaderScroll();
  initMobileMenu();
  initHero();
  initPartners();
  initServices();
  initPortfolio();
  initProcess();
  initFeatures();
  initFAQ();
  initContactForm();
  initSmoothScroll();
  initFooter();
  initScrollAnimations();
});

// Handle page load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {});
} else {
  // DOM already loaded
}
