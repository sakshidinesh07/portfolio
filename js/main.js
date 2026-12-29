/* ==========================================================================
   Sakshi SD Portfolio — Interactive Behavior & Animations
   ========================================================================== */

(function () {
  "use strict";

  const PROJECT_DETAILS = {
    "women-safety": {
      category: "AI & Safety",
      title: "AI-Based Pre-Threat Detection for Women Safety",
      description:
        "Developed an AI-Based Pre-Threat Detection System for Women Safety to identify potential threats and improve personal security, integrating real-time location tracking and SOS alerts.",
      highlights: [
        "Focuses on early threat-indicator detection to improve personal safety.",
        "Integrates real-time location tracking for accurate situational awareness.",
        "Triggers automated SOS alerts for rapid emergency response."
      ]
    },
    "aqua-fin": {
      category: "MERN • E-Commerce",
      title: "Aqua Fin Emporium",
      description:
        "Developed Aqua Fin Emporium, a web-based aquarium management and e-commerce platform using the MERN stack with features for browsing and managing aquarium products including fish, tanks, and supplies.",
      highlights: [
        "Built end-to-end using MongoDB, Express.js, React.js, and Node.js.",
        "Provides organized product browsing for ornamental fish, tanks, and aquarium gear.",
        "Supports store and product inventory management workflows."
      ]
    },
    "testifyx": {
      category: "MERN • EdTech",
      title: "TestifyX [MERN]",
      description:
        "Developed TestifyX, a web-based application using the MERN stack (MongoDB, Express.js, React.js, and Node.js) to simplify and manage online testing processes.",
      highlights: [
        "Full-stack MERN architecture designed for streamlined online assessments.",
        "Structures test creation, student assessment workflows, and test management.",
        "Clean interface to simplify online testing processes."
      ]
    },
    "student-registration": {
      category: "Web & MySQL",
      title: "Student Registration Website",
      description:
        "Developed a Student Registration Website using HTML, CSS, and MySQL for efficient student data management, featuring a user-friendly interface and secure database connectivity.",
      highlights: [
        "Designed a clean, user-friendly interface for student registration and entry.",
        "Implemented MySQL database connectivity for structured record storage.",
        "Supports efficient and reliable student information management."
      ]
    }
  };

  // DOM References
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const cursorAura = document.getElementById("cursorAura");
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const contactEmailLink = document.getElementById("contactEmailLink");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const backToTopBtn = document.getElementById("backToTop");
  const currentYearEl = document.getElementById("currentYear");
  const toastEl = document.getElementById("toast");

  // Modal Elements
  const projectModal = document.getElementById("projectModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalStack = document.getElementById("modalStack");
  const modalLinks = document.getElementById("modalLinks");

  let toastTimer = null;
  let lastFocusedTrigger = null;

  /* --------------------------------------------------------------------------
     Toast Utility
     -------------------------------------------------------------------------- */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 3600);
  }

  /* --------------------------------------------------------------------------
     Scroll Progress, Sticky Header & Active Section Tracking
     -------------------------------------------------------------------------- */
  function updateScrollState() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollY > 24);
    }

    // Determine active section
    let currentSectionId = sections[0] ? sections[0].id : "home";
    const offset = 150;

    for (const section of sections) {
      if (scrollY + offset >= section.offsetTop) {
        currentSectionId = section.id;
      }
    }

    // Ensure final section activates at page bottom
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 12 && sections.length > 0) {
      currentSectionId = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", targetId === currentSectionId);
    });
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  /* --------------------------------------------------------------------------
     Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  function setMobileMenu(open) {
    if (!primaryNav || !menuToggle) return;
    primaryNav.classList.toggle("open", open);
    menuToggle.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.contains("open");
      setMobileMenu(!isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });

    document.addEventListener("click", (event) => {
      if (
        primaryNav.classList.contains("open") &&
        !primaryNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMobileMenu(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal Animations
     -------------------------------------------------------------------------- */
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.getAttribute("data-delay") || 0);
          window.setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, delay);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* --------------------------------------------------------------------------
     Project Spotlight Hover & Category Filtering
     -------------------------------------------------------------------------- */
  projectCards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mouse-x", `${x}%`);
      card.style.setProperty("--mouse-y", `${y}%`);
    });
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";

      filterButtons.forEach((button) => {
        button.classList.toggle("active", button === btn);
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  /* --------------------------------------------------------------------------
     Placeholder Link Helper
     -------------------------------------------------------------------------- */
  function isPlaceholderHref(href) {
    if (!href) return true;
    const trimmed = href.trim();
    return (
      trimmed === "#" ||
      trimmed === "#projects" ||
      trimmed.includes("your-linkedin-username") ||
      trimmed.includes("your-github-username")
    );
  }

  function attachPlaceholderLinkBehavior(rootElement = document) {
    const links = rootElement.querySelectorAll("a[data-placeholder-link]");
    links.forEach((link) => {
      if (link.dataset.placeholderBound === "true") return;
      link.dataset.placeholderBound = "true";

      link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (isPlaceholderHref(href)) {
          event.preventDefault();
          const label = link.getAttribute("data-placeholder-link") || "link";
          showToast(`${label} will be added soon.`);
        }
      });
    });
  }

  attachPlaceholderLinkBehavior(document);

  /* --------------------------------------------------------------------------
     Project Details Modal
     -------------------------------------------------------------------------- */
  function openProjectModal(projectId, triggerBtn) {
    const data = PROJECT_DETAILS[projectId];
    const sourceCard = document.querySelector(`.project-card[data-project-id="${projectId}"]`);
    if (!data || !projectModal) return;

    lastFocusedTrigger = triggerBtn || null;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;

    // Populate highlights
    modalHighlights.innerHTML = "";
    data.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    // Mirror current tech tags from the card so edits in index.html propagate automatically
    modalStack.innerHTML = "";
    if (sourceCard) {
      sourceCard.querySelectorAll(".project-stack span").forEach((tagEl) => {
        const span = document.createElement("span");
        span.textContent = tagEl.textContent;
        modalStack.appendChild(span);
      });
    }

    // Mirror current GitHub & Live Demo links from the card
    modalLinks.innerHTML = "";
    if (sourceCard) {
      sourceCard.querySelectorAll(".project-actions a.project-link").forEach((anchor) => {
        const clone = anchor.cloneNode(true);
        clone.className = "btn btn-secondary btn-sm";
        clone.removeAttribute("data-placeholder-bound");
        modalLinks.appendChild(clone);
      });
      attachPlaceholderLinkBehavior(modalLinks);
    }

    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
    closeModalBtn?.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-open-project");
      openProjectModal(id, btn);
    });
  });

  closeModalBtn?.addEventListener("click", closeProjectModal);

  projectModal?.addEventListener("click", (event) => {
    if (event.target === projectModal) {
      closeProjectModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (projectModal && !projectModal.hidden) {
        closeProjectModal();
      } else if (primaryNav && primaryNav.classList.contains("open")) {
        setMobileMenu(false);
        menuToggle?.focus();
      }
    }
  });

  /* --------------------------------------------------------------------------
     Copy Email to Clipboard
     -------------------------------------------------------------------------- */
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const emailText =
        contactEmailLink?.textContent.trim() ||
        copyEmailBtn.getAttribute("data-copy-target") ||
        "";

      if (!emailText) return;

      try {
        await navigator.clipboard.writeText(emailText);
        copyEmailBtn.textContent = "Copied!";
        showToast(`Copied ${emailText} to clipboard.`);
      } catch {
        // Clipboard API fallback
        const helper = document.createElement("textarea");
        helper.value = emailText;
        helper.setAttribute("readonly", "");
        helper.style.position = "absolute";
        helper.style.left = "-9999px";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
        copyEmailBtn.textContent = "Copied!";
        showToast(`Copied ${emailText} to clipboard.`);
      }

      window.setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
      }, 2000);
    });
  }

  /* --------------------------------------------------------------------------
     Contact Form Validation & Static-Host Handling
     -------------------------------------------------------------------------- */
  function setFieldError(id, message) {
    const el = document.getElementById(id);
    if (el) el.textContent = message;
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = document.getElementById("senderName")?.value.trim() || "";
      const email = document.getElementById("senderEmail")?.value.trim() || "";
      const subject = document.getElementById("messageSubject")?.value.trim() || "";
      const message = document.getElementById("messageBody")?.value.trim() || "";

      setFieldError("nameError", "");
      setFieldError("emailError", "");
      setFieldError("subjectError", "");
      setFieldError("messageError", "");

      let isValid = true;
      if (name.length < 2) {
        setFieldError("nameError", "Please enter your name.");
        isValid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError("emailError", "Please enter a valid email address.");
        isValid = false;
      }
      if (subject.length < 3) {
        setFieldError("subjectError", "Please enter a brief subject.");
        isValid = false;
      }
      if (message.length < 10) {
        setFieldError("messageError", "Please enter a message of at least 10 characters.");
        isValid = false;
      }

      if (!isValid) return;

      const actionUrl = contactForm.getAttribute("action") || "";
      const targetEmail = contactEmailLink?.textContent.trim() || "sakshidinesh07@gmail.com";

      // If placeholder endpoint hasn't been replaced with Formspree/Web3Forms yet
      if (!actionUrl || actionUrl.includes("YOUR_FORMSPREE_ENDPOINT")) {
        const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
        const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        const mailtoHref = `mailto:${encodeURIComponent(targetEmail)}?subject=${mailtoSubject}&body=${mailtoBody}`;

        formStatus.className = "form-status info";
        formStatus.textContent = "Preview mode: this static form is ready once you add a Formspree endpoint in ";
        const codeEl = document.createElement("code");
        codeEl.textContent = "index.html";
        const linkEl = document.createElement("a");
        linkEl.href = mailtoHref;
        linkEl.className = "inline-link";
        linkEl.textContent = "Send via your email app instead";
        formStatus.append(codeEl, ". ", linkEl, ".");
        return;
      }

      const submitBtn = document.getElementById("submitFormBtn");
      if (submitBtn) submitBtn.disabled = true;

      try {
        const response = await fetch(actionUrl, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(contactForm)
        });

        if (response.ok) {
          formStatus.className = "form-status success";
          formStatus.textContent = "Thank you! Your message has been sent successfully.";
          contactForm.reset();
        } else {
          throw new Error("Form submission failed");
        }
      } catch {
        formStatus.className = "form-status error";
        formStatus.textContent =
          "Could not submit the form right now. Please try emailing directly using the email card.";
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* --------------------------------------------------------------------------
     Ambient Cursor Aura (desktop pointer only)
     -------------------------------------------------------------------------- */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

  if (cursorAura && hasFinePointer && !prefersReducedMotion) {
    let auraRaf = null;
    let targetX = 0;
    let targetY = 0;

    window.addEventListener(
      "pointermove",
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        if (!cursorAura.classList.contains("active")) {
          cursorAura.classList.add("active");
        }
        if (auraRaf === null) {
          auraRaf = window.requestAnimationFrame(() => {
            cursorAura.style.left = `${targetX}px`;
            cursorAura.style.top = `${targetY}px`;
            auraRaf = null;
          });
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      cursorAura.classList.remove("active");
    });
  }

  /* --------------------------------------------------------------------------
     Constellation Particle Mesh Background
     -------------------------------------------------------------------------- */
  const constellationCanvas = document.getElementById("constellationCanvas");
  if (constellationCanvas && !prefersReducedMotion) {
    const ctx = constellationCanvas.getContext("2d");
    if (ctx) {
      let width = 0;
      let height = 0;
      let nodes = [];
      let rafId = null;

      const buildNodes = () => {
        width = constellationCanvas.width = window.innerWidth;
        height = constellationCanvas.height = window.innerHeight;
        const count = Math.min(54, Math.max(24, Math.floor((width * height) / 28000)));
        nodes = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.38,
          vy: (Math.random() - 0.5) * 0.38,
          r: Math.random() * 1.5 + 1
        }));
      };

      const renderFrame = () => {
        ctx.clearRect(0, 0, width, height);
        const maxDist = 145;

        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;

          ctx.beginPath();
          ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(192, 132, 252, 0.5)";
          ctx.fill();

          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.hypot(dx, dy);
            if (dist < maxDist) {
              const alpha = (1 - dist / maxDist) * 0.22;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(139, 92, 246, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }
        rafId = window.requestAnimationFrame(renderFrame);
      };

      buildNodes();
      renderFrame();

      window.addEventListener("resize", buildNodes, { passive: true });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden && rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!document.hidden && rafId === null) {
          renderFrame();
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     Footer Utilities
     -------------------------------------------------------------------------- */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  backToTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
