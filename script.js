document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Left-to-Right "VICTOR." Header Typewriter Reveal on Load/Reload
  const brandText = document.getElementById("brandText");
  const brandDot = document.getElementById("brandDot");
  const brandCursor = document.getElementById("brandCursor");

  if (brandText && brandDot && !prefersReducedMotion) {
    const fullWord = "VICTOR";
    let charIndex = 0;

    brandText.textContent = "";
    brandDot.classList.add("is-hidden");
    if (brandCursor) brandCursor.classList.add("is-typing");

    const typeNextChar = () => {
      if (charIndex < fullWord.length) {
        brandText.textContent += fullWord.charAt(charIndex);
        charIndex += 1;
        setTimeout(typeNextChar, 95);
      } else {
        brandDot.classList.remove("is-hidden");
        setTimeout(() => {
          if (brandCursor) brandCursor.classList.remove("is-typing");
        }, 700);
      }
    };

    setTimeout(typeNextChar, 180);
  }

  // 2. Scroll-Aware Frosted Header State
  const siteHeader = document.getElementById("siteHeader");
  if (siteHeader) {
    const updateHeaderScroll = () => {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 18);
    };
    updateHeaderScroll();
    window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  }

  // 3. Scroll Reveal Animation
  const revealTargets = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Mobile Navigation Toggle + Escape / Outside-Click Dismissal
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  function closeMobileMenu() {
    if (!menuToggle || !mobileNav) return;
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileNav.classList.contains("open")) {
        closeMobileMenu();
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (e) => {
      if (
        mobileNav.classList.contains("open") &&
        siteHeader &&
        !siteHeader.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });
  }

  // 5. Capabilities Filter Tabs
  const filterTabs = document.querySelectorAll(".filter-tab");
  const serviceCards = document.querySelectorAll(".service-card");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selected = tab.getAttribute("data-filter");

      filterTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      serviceCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (selected === "all" || category === selected) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });

  // 6. Ping the Cat + Overclock Cat Controls
  const pingCatBtn = document.getElementById("pingCatBtn");
  const overclockBtn = document.getElementById("overclockBtn");
  const catStage = document.getElementById("catStage");
  const catStatusText = document.getElementById("catStatusText");

  const idleText = "Idle. Waiting for a ping.";
  const statusLogs = [
    "Auditing button contrast ratios...",
    "Refining mobile breakpoint grid...",
    "Translating Figma tokens to CSS...",
    "Mapping user onboarding friction points...",
    "Testing keyboard focus ring accessibility...",
    "Zero fake case studies found.",
  ];

  let logIndex = -1;
  let isOverclocked = false;
  let pingBurstTimer = null;

  function renderStatus() {
    if (!catStatusText) return;
    if (logIndex < 0 && !isOverclocked) {
      catStatusText.textContent = idleText;
      return;
    }
    const activeIndex = logIndex < 0 ? 0 : logIndex;
    catStatusText.textContent = isOverclocked
      ? `[OVERCLOCKED] ${statusLogs[activeIndex]}`
      : statusLogs[activeIndex];
  }

  renderStatus();

  if (pingCatBtn && catStage) {
    pingCatBtn.addEventListener("click", () => {
      logIndex = (logIndex + 1) % statusLogs.length;
      renderStatus();

      if (!isOverclocked) {
        catStage.classList.add("is-typing");
        clearTimeout(pingBurstTimer);
        pingBurstTimer = setTimeout(() => {
          if (!isOverclocked) {
            catStage.classList.remove("is-typing");
          }
        }, 1200);
      }
    });
  }

  if (overclockBtn && catStage) {
    overclockBtn.addEventListener("click", () => {
      isOverclocked = !isOverclocked;
      clearTimeout(pingBurstTimer);
      catStage.classList.remove("is-typing");

      if (isOverclocked) {
        if (logIndex < 0) logIndex = 0;
        catStage.classList.add("turbo");
        overclockBtn.classList.add("active-overclock");
        overclockBtn.textContent = "Overclock Cat: ON";
      } else {
        catStage.classList.remove("turbo");
        overclockBtn.classList.remove("active-overclock");
        overclockBtn.textContent = "Overclock Cat: OFF";
      }
      renderStatus();
    });
  }

  // 7. Toast Helper
  const copyToast = document.getElementById("copyToast");
  const toastMessage = document.getElementById("toastMessage");
  let toastTimer = null;

  function showToast(text) {
    if (!copyToast || !toastMessage) return;
    toastMessage.textContent = text;
    copyToast.classList.add("visible");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      copyToast.classList.remove("visible");
    }, 2600);
  }

  // 8. Copy Email Button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const emailAddress = "nwaezeigwevictor@gmail.com";

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(emailAddress);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = emailAddress;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }

      const originalText = copyEmailBtn.textContent;
      copyEmailBtn.textContent = "[ Copied! ]";
      copyEmailBtn.style.color = "#00E599";
      showToast("Copied nwaezeigwevictor@gmail.com to clipboard");

      setTimeout(() => {
        copyEmailBtn.textContent = originalText;
        copyEmailBtn.style.color = "";
      }, 2200);
    });
  }

  // 9. Interactive Topic Pills, Smooth Validation Alerts & Email Draft Builder
  const topicPills = document.querySelectorAll(".topic-pill");
  const contactForm = document.getElementById("contactForm");

  const nameInput = document.getElementById("clientName");
  const emailInput = document.getElementById("clientEmail");
  const detailsInput = document.getElementById("projectDetails");

  const nameGroup = document.getElementById("nameGroup");
  const emailGroup = document.getElementById("emailGroup");
  const categoryGroup = document.getElementById("categoryGroup");
  const detailsGroup = document.getElementById("detailsGroup");

  const nameAlert = document.getElementById("nameAlert");
  const emailAlert = document.getElementById("emailAlert");
  const categoryAlert = document.getElementById("categoryAlert");
  const detailsAlert = document.getElementById("detailsAlert");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setFieldAlert(groupEl, alertEl, inputEl, hasError, shouldShake = false) {
    if (!groupEl || !alertEl) return;

    if (hasError) {
      groupEl.classList.add("has-error");
      alertEl.classList.add("visible");
      if (inputEl) inputEl.setAttribute("aria-invalid", "true");

      if (shouldShake && !prefersReducedMotion) {
        groupEl.classList.remove("shake");
        void groupEl.offsetWidth;
        groupEl.classList.add("shake");
      }
    } else {
      groupEl.classList.remove("has-error", "shake");
      alertEl.classList.remove("visible");
      if (inputEl) inputEl.removeAttribute("aria-invalid");
    }
  }

  function validateName(shake = false) {
    const valid = nameInput ? nameInput.value.trim().length > 0 : true;
    setFieldAlert(nameGroup, nameAlert, nameInput, !valid, shake);
    return valid;
  }

  function validateEmail(shake = false) {
    const valid = emailInput ? emailRegex.test(emailInput.value.trim()) : true;
    setFieldAlert(emailGroup, emailAlert, emailInput, !valid, shake);
    return valid;
  }

  function validateCategories(shake = false) {
    const valid = document.querySelectorAll(".topic-pill.active").length > 0;
    setFieldAlert(categoryGroup, categoryAlert, null, !valid, shake);
    return valid;
  }

  function validateDetails(shake = false) {
    const valid = detailsInput ? detailsInput.value.trim().length > 0 : true;
    setFieldAlert(detailsGroup, detailsAlert, detailsInput, !valid, shake);
    return valid;
  }

  topicPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const isActive = pill.classList.toggle("active");
      pill.setAttribute("aria-pressed", String(isActive));
      if (categoryAlert && categoryAlert.classList.contains("visible")) {
        validateCategories(false);
      }
    });
  });

  if (nameInput) {
    nameInput.addEventListener("input", () => {
      if (nameAlert && nameAlert.classList.contains("visible")) {
        validateName(false);
      }
    });
  }

  if (emailInput) {
    emailInput.addEventListener("input", () => {
      if (emailAlert && emailAlert.classList.contains("visible")) {
        validateEmail(false);
      }
    });
  }

  if (detailsInput) {
    detailsInput.addEventListener("input", () => {
      if (detailsAlert && detailsAlert.classList.contains("visible")) {
        validateDetails(false);
      }
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const isNameOk = validateName(true);
      const isEmailOk = validateEmail(true);
      const isCategoryOk = validateCategories(true);
      const isDetailsOk = validateDetails(true);

      if (!isNameOk || !isEmailOk || !isCategoryOk || !isDetailsOk) {
        const firstInvalid = contactForm.querySelector(".form-group.has-error input, .form-group.has-error textarea, .form-group.has-error .topic-pill");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const company = document.getElementById("companyName").value.trim() || "N/A";
      const details = detailsInput.value.trim();

      const selectedTopics = Array.from(document.querySelectorAll(".topic-pill.active"))
        .map((el) => el.getAttribute("data-topic"))
        .join(", ");

      const subject = `[Portfolio Inquiry] ${selectedTopics} - ${name}`;
      const body = [
        "Hi Victor,",
        "",
        "I'd like to discuss a project with you. Here are my details:",
        "",
        `- Name: ${name}`,
        `- Reply Email: ${email}`,
        `- Company: ${company}`,
        `- Focus Area: ${selectedTopics}`,
        "",
        "Project Details:",
        details,
      ].join("\n");

      const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      showToast("Opening your email client with your pre-filled brief...");
      window.location.href = mailtoUrl;
    });
  }
});
