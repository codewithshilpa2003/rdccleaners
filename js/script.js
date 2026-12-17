/**
 * RDC Cleaners – ALL in ONE
 * Shared Vanilla JavaScript across all pages:
 * - Configurable business contact & WhatsApp links
 * - Sticky header & mobile hamburger menu
 * - Service & gallery category filters
 * - Gallery lightbox with prev/next navigation
 * - FAQ accordion
 * - URL query (?service=...) preselection for booking & contact
 * - Form validation + WhatsApp enquiry handoff
 * - Scroll reveal & back-to-top
 */

/* ==========================================================================
   EDITABLE SITE CONFIGURATION
   Update these placeholders with real client details before going live.
   ========================================================================== */
const RDC_CONFIG = {
  businessName: "RDC Cleaners",
  phoneDisplay: "+91 7357200433",
  phoneHref: "+917357200433",
  // Digits only with country code (no '+' or spaces) for wa.me links
  whatsappNumber: "917357200433",
  whatsappDisplay: "+91 7357200433",
  email: "rudradeepcleaners@gmail.com",
  address: "Surbhi Hospital, Morna, Sector 35, Noida, Uttar Pradesh 201307",
  plusCode: "H9H6+PG8, Noida, Uttar Pradesh",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=H9H6%2BPG8%2C+Noida%2C+Uttar+Pradesh"
};

/* Detailed service metadata (used by Home modal & Booking summary) */
const SERVICE_DETAILS = {
  "Sofa Cleaning": {
    tag: "Upholstery Care",
    image: "images/service-sofa.jpg",
    description:
      "Deep upholstery extraction and gentle fabric treatment that removes embedded dust, everyday spills, and odors from fabric sofas, sectionals, and lounge chairs.",
    checklist: [
      "Thorough vacuuming of cushions, seams, and crevices",
      "Fabric-safe spot and stain pre-treatment",
      "Deep extraction cleaning to lift trapped dirt and allergens",
      "Quick-dry finish leaving upholstery fresh and soft"
    ]
  },
  "Carpet Cleaning": {
    tag: "Fiber Refresh",
    image: "images/service-carpet.jpg",
    description:
      "High-efficiency deep carpet cleaning designed to restore fiber texture, brighten high-traffic lanes, and eliminate settled dust and odors.",
    checklist: [
      "Pre-inspection and deep dry vacuuming",
      "Targeted spot treatment for spills and traffic marks",
      "Hot-water or low-moisture deep fiber extraction",
      "Pile grooming for a clean, uniform finish"
    ]
  },
  "Kitchen Deep Cleaning": {
    tag: "Sanitization",
    image: "images/service-kitchen.jpg",
    description:
      "Intensive degreasing and sanitization for residential and pantry kitchens, tackling stubborn cooking residue across surfaces and fixtures.",
    checklist: [
      "Countertop, backsplash, and sink descaling and sanitizing",
      "Exterior cleaning of cabinets, refrigerator, and oven fronts",
      "Hob, burner, and chimney hood degreasing",
      "Floor scrubbing and detail wiping of switches and handles"
    ]
  },
  "Bathroom Cleaning": {
    tag: "Hygiene",
    image: "images/service-bathroom.jpg",
    description:
      "Detailed sanitization and hard-water stain removal across bathroom tiles, glass enclosures, mirrors, and chrome fittings.",
    checklist: [
      "Wall and floor tile scrubbing including grout lines",
      "Shower glass descaling for crystal-clear transparency",
      "Sanitizing basins, toilets, faucets, and showerheads",
      "Mirror polishing and ventilation grille dusting"
    ]
  },
  "Floor Cleaning": {
    tag: "Surface Care",
    image: "images/service-floor.jpg",
    description:
      "Surface-appropriate deep scrubbing and polishing for marble, ceramic tile, hardwood, laminate, and commercial vinyl flooring.",
    checklist: [
      "Fine dust and debris removal along edges and corners",
      "pH-balanced cleaning solution matched to floor material",
      "Machine or microfiber scrubbing to lift scuff marks",
      "Streak-free buffing and drying for a clean shine"
    ]
  },
  "Home Deep Cleaning": {
    tag: "Full Home",
    image: "images/service-home-deep.jpg",
    description:
      "Comprehensive room-by-room detailing that refreshes bedrooms, living rooms, kitchens, bathrooms, fixtures, and hard-to-reach corners.",
    checklist: [
      "High-to-low dusting of ceiling corners, fans, and light fixtures",
      "Internal window glass, sills, doors, and wardrobe exterior wiping",
      "Full kitchen and bathroom sanitization",
      "Vacuuming and mopping across every room and balcony"
    ]
  },
  "Office Cleaning": {
    tag: "Workplace",
    image: "images/service-office.jpg",
    description:
      "Consistent workspace cleaning for corporate offices, studios, and shared coworking suites to keep teams productive in a hygienic setting.",
    checklist: [
      "Desk surface, monitor stand, and chair dusting",
      "Conference room glass partitions and table polishing",
      "Pantry, breakroom, and restroom sanitization",
      "Trash collection and floor vacuuming/mopping"
    ]
  },
  "Commercial Cleaning": {
    tag: "Business",
    image: "images/service-commercial.jpg",
    description:
      "Dependable cleaning solutions for retail showrooms, clinics, lobbies, and commercial buildings tailored to your operating hours.",
    checklist: [
      "High-traffic entrance, lobby, and display floor care",
      "Glass storefront, door handle, and counter sanitization",
      "Customer restroom deep cleaning and restocking prep",
      "Flexible scheduling for minimal business disruption"
    ]
  },
  "Window & Glass Cleaning": {
    tag: "Streak-Free",
    image: "images/service-window.jpg",
    description:
      "Precision squeegee and microfiber detailing for interior windows, glass balustrades, sliding patio doors, and office partitions.",
    checklist: [
      "Dust and cobweb removal from tracks, sills, and frames",
      "Streak-free glass washing and edge detailing",
      "Fingerprint and smudge removal on glass doors",
      "Clean finish maximizing natural daylight"
    ]
  },
  "Mattress Cleaning": {
    tag: "Fresh Sleep",
    image: "images/service-mattress.jpg",
    description:
      "Hygienic deep extraction and surface treatment for single, queen, and king mattresses to help reduce dust mites and allergens.",
    checklist: [
      "Deep suction vacuuming on top, sides, and piping",
      "Targeted spot treatment for surface stains",
      "Sanitizing mist treatment and odor neutralization",
      "Suitable for guest rooms, master suites, and rentals"
    ]
  },
  "Move-in / Move-out Cleaning": {
    tag: "Relocation",
    image: "images/service-movein.jpg",
    description:
      "Thorough top-to-bottom cleaning for vacant homes and apartments so spaces are spotless for incoming residents or handover inspections.",
    checklist: [
      "Inside and outside cleaning of empty cabinets and closets",
      "Deep kitchen and bathroom sanitization",
      "Window tracks, baseboards, switches, and door wiping",
      "Complete floor scrubbing across all rooms"
    ]
  },
  "Full Property Cleaning": {
    tag: "ALL in ONE",
    image: "images/service-full-property.jpg",
    description:
      "Our complete all-in-one package combining full interior deep cleaning, glass care, floor polishing, and upholstery refresh.",
    checklist: [
      "Every room, hallway, staircase, and wet area detailed",
      "Kitchen, bathrooms, windows, and floors included",
      "Optional add-ons for sofa, carpet, and mattress care",
      "Final walkthrough quality inspection before completion"
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  applyConfigDetails();
  initStickyHeader();
  initMobileMenu();
  initHeroSlider();
  initServiceFilters();
  initGalleryFilters();
  initServiceModal();
  initGalleryLightbox();
  initFaqAccordion();
  initQueryServicePrefill();
  initEnquiryForm();
  initBookingForm();
  initScrollReveal();
  initBackToTop();
  setCurrentYear();
});

/* ==================== APPLY CONFIG DETAILS ==================== */
function applyConfigDetails() {
  const waBase = `https://wa.me/${RDC_CONFIG.whatsappNumber}`;
  const waDefaultMsg = encodeURIComponent(
    `Hello ${RDC_CONFIG.businessName}, I would like to enquire about your cleaning services.`
  );
  const waHref = `${waBase}?text=${waDefaultMsg}`;

  const setHref = (id, href) => {
    const el = document.getElementById(id);
    if (el) el.href = href;
  };
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setHref("contactPhoneLink", `tel:${RDC_CONFIG.phoneHref}`);
  setText("contactPhoneText", RDC_CONFIG.phoneDisplay);
  setHref("contactWhatsappLink", waHref);
  setText("contactWhatsappText", RDC_CONFIG.whatsappDisplay);
  setHref("contactEmailLink", `mailto:${RDC_CONFIG.email}`);
  setText("contactEmailText", RDC_CONFIG.email);
  setHref("contactAddressLink", RDC_CONFIG.mapsUrl);
  setText("contactAddressText", RDC_CONFIG.address);

  setHref("footerPhoneLink", `tel:${RDC_CONFIG.phoneHref}`);
  setText("footerPhoneLink", RDC_CONFIG.phoneDisplay);
  setHref("footerWhatsappLink", waHref);
  setText("footerWhatsappLink", RDC_CONFIG.whatsappDisplay);
  setHref("footerWhatsappSocial", waHref);
  setHref("footerEmailLink", `mailto:${RDC_CONFIG.email}`);
  setText("footerEmailLink", RDC_CONFIG.email);
  setHref("footerAddressLink", RDC_CONFIG.mapsUrl);
  setText("footerAddressText", RDC_CONFIG.address);
  setHref("floatingWhatsapp", waHref);

  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    el.href = waHref;
  });

  document.querySelectorAll("[data-maps-link]").forEach((el) => {
    el.href = RDC_CONFIG.mapsUrl;
  });
}

/* ==================== STICKY NAVBAR ==================== */
function initStickyHeader() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  const toggleScrolled = () => {
    header.classList.toggle("scrolled", window.scrollY > 16);
  };

  toggleScrolled();
  window.addEventListener("scroll", toggleScrolled, { passive: true });
}

/* ==================== HERO SECTION SLIDER ==================== */
function initHeroSlider() {
  const slider = document.querySelector(".hero-slider");
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const dots = Array.from(document.querySelectorAll(".hero-slider-dot"));
  const prevBtn = document.getElementById("heroPrevBtn");
  const nextBtn = document.getElementById("heroNextBtn");

  if (!slider || slides.length < 2) return;

  let current = 0;
  let timerId = null;
  let isPaused = false;
  let touchStartX = 0;
  const AUTO_MS = 5500;
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const showSlide = (index) => {
    current = (index + slides.length) % slides.length;
    slider.classList.toggle("is-promo-active", current === 1);
    slides.forEach((slide, idx) => {
      const active = idx === current;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach((dot, idx) => {
      const active = idx === current;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });
  };

  const stopAuto = () => {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };

  const startAuto = () => {
    stopAuto();
    if (prefersReducedMotion || isPaused) return;
    timerId = window.setInterval(() => {
      showSlide(current + 1);
    }, AUTO_MS);
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide(current - 1);
      startAuto();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showSlide(current + 1);
      startAuto();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = Number(dot.dataset.slideTo);
      if (!Number.isNaN(target)) {
        showSlide(target);
        startAuto();
      }
    });
  });

  // Pause auto-advance during hover or keyboard focus inside the hero slider
  slider.addEventListener("mouseenter", () => {
    isPaused = true;
    stopAuto();
  });

  slider.addEventListener("mouseleave", () => {
    isPaused = false;
    startAuto();
  });

  slider.addEventListener("focusin", () => {
    isPaused = true;
    stopAuto();
  });

  slider.addEventListener("focusout", (e) => {
    if (!slider.contains(e.relatedTarget)) {
      isPaused = false;
      startAuto();
    }
  });

  // Touch swipe support on mobile/tablet
  slider.addEventListener(
    "touchstart",
    (e) => {
      if (e.changedTouches && e.changedTouches[0]) {
        touchStartX = e.changedTouches[0].clientX;
      }
      isPaused = true;
      stopAuto();
    },
    { passive: true }
  );

  slider.addEventListener(
    "touchend",
    (e) => {
      if (e.changedTouches && e.changedTouches[0]) {
        const diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 45) {
          showSlide(diff < 0 ? current + 1 : current - 1);
        }
      }
      isPaused = false;
      startAuto();
    },
    { passive: true }
  );

  // Pause when browser tab is hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAuto();
    } else {
      startAuto();
    }
  });

  startAuto();
}

/* ==================== MOBILE HAMBURGER MENU ==================== */
function initMobileMenu() {
  const btn = document.getElementById("hamburgerBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (!btn || !drawer) return;

  const setOpen = (isOpen) => {
    btn.setAttribute("aria-expanded", String(isOpen));
    btn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    drawer.classList.toggle("open", isOpen);
    drawer.setAttribute("aria-hidden", String(!isOpen));
  };

  btn.addEventListener("click", () => {
    const currentlyOpen = btn.getAttribute("aria-expanded") === "true";
    setOpen(!currentlyOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      setOpen(false);
      btn.focus();
    }
  });
}

/* ==================== SERVICE CATEGORY FILTERS ==================== */
function initServiceFilters() {
  const filterWrap = document.getElementById("serviceFilters") || document.querySelector(".service-filters");
  if (!filterWrap) return;

  const filterBtns = filterWrap.querySelectorAll(".filter-btn[data-filter]");
  const cards = document.querySelectorAll(".service-card[data-category]");
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const matches = selected === "all" || categories.includes(selected);
        card.classList.toggle("is-hidden", !matches);
        if (matches) {
          card.classList.add("is-visible");
        }
      });
    });
  });
}

/* ==================== GALLERY CATEGORY FILTERS ==================== */
function initGalleryFilters() {
  const filterWrap = document.getElementById("galleryFilters");
  if (!filterWrap) return;

  const filterBtns = filterWrap.querySelectorAll(".filter-btn[data-gallery-filter]");
  const items = document.querySelectorAll(".gallery-item[data-gallery-category]");
  if (!filterBtns.length || !items.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.galleryFilter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      items.forEach((item) => {
        const categories = (item.dataset.galleryCategory || "").split(" ");
        const matches = selected === "all" || categories.includes(selected);
        item.classList.toggle("is-hidden", !matches);
        if (matches) {
          item.classList.add("is-visible");
        }
      });
    });
  });
}

/* ==================== SERVICE DETAILS MODAL (HOME) ==================== */
function initServiceModal() {
  const modal = document.getElementById("serviceModal");
  if (!modal) return;

  const closeBtn = document.getElementById("serviceModalClose");
  const dismissBtn = document.getElementById("serviceModalDismissBtn");
  const bookBtn = document.getElementById("serviceModalBookBtn");
  const modalImg = document.getElementById("serviceModalImg");
  const modalTag = document.getElementById("serviceModalTag");
  const modalTitle = document.getElementById("serviceModalTitle");
  const modalDesc = document.getElementById("serviceModalDesc");
  const modalList = document.getElementById("serviceModalList");
  const basePath = document.body.dataset.base || "";

  let activeServiceName = "";
  let lastTrigger = null;

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  };

  const openModal = (serviceName, triggerEl) => {
    const details = SERVICE_DETAILS[serviceName];
    if (!details) return;

    activeServiceName = serviceName;
    lastTrigger = triggerEl || null;

    modalImg.src = basePath + details.image;
    modalImg.alt = `${serviceName} service preview`;
    modalTag.textContent = details.tag;
    modalTitle.textContent = serviceName;
    modalDesc.textContent = details.description;

    modalList.innerHTML = "";
    details.checklist.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalList.appendChild(li);
    });

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  };

  document.querySelectorAll("[data-service-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.dataset.serviceModal, btn);
    });
  });

  if (bookBtn) {
    bookBtn.addEventListener("click", () => {
      closeModal();
      window.location.href = `${basePath}booking.html?service=${encodeURIComponent(activeServiceName)}`;
    });
  }

  [closeBtn, dismissBtn].forEach((el) => {
    if (el) el.addEventListener("click", closeModal);
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

/* ==================== GALLERY LIGHTBOX WITH PREV / NEXT ==================== */
function initGalleryLightbox() {
  const lightbox = document.getElementById("galleryLightbox");
  if (!lightbox) return;

  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");
  const allItems = Array.from(document.querySelectorAll(".gallery-item"));
  if (!allItems.length) return;

  let visibleItems = [];
  let currentIndex = 0;
  let lastTrigger = null;

  const renderAt = (index) => {
    if (!visibleItems.length) return;
    currentIndex = (index + visibleItems.length) % visibleItems.length;
    const item = visibleItems[currentIndex];
    const imgEl = item.querySelector("img");
    lightboxImg.src = item.dataset.lightboxSrc || (imgEl ? imgEl.src : "");
    lightboxImg.alt = imgEl ? imgEl.alt : "";
    lightboxCaption.textContent = item.dataset.lightboxTitle || "";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger) lastTrigger.focus();
  };

  allItems.forEach((item) => {
    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");

    const open = () => {
      lastTrigger = item;
      visibleItems = allItems.filter((el) => !el.classList.contains("is-hidden"));
      const idx = visibleItems.indexOf(item);
      renderAt(idx >= 0 ? idx : 0);
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    };

    item.addEventListener("click", open);
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      renderAt(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      renderAt(currentIndex + 1);
    });
  }

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") renderAt(currentIndex - 1);
    if (e.key === "ArrowRight") renderAt(currentIndex + 1);
  });
}

/* ==================== FAQ ACCORDION ==================== */
function initFaqAccordion() {
  const accordions = document.querySelectorAll(".faq-accordion");
  if (!accordions.length) return;

  accordions.forEach((accordion) => {
    const items = accordion.querySelectorAll(".faq-item");
    items.forEach((item) => {
      const btn = item.querySelector(".faq-question");
      const answer = item.querySelector(".faq-answer");
      if (!btn || !answer) return;

      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        // Close siblings inside the same accordion for clean focus
        items.forEach((other) => {
          if (other !== item) {
            other.classList.remove("open");
            const otherBtn = other.querySelector(".faq-question");
            if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          }
        });

        item.classList.toggle("open", !isOpen);
        btn.setAttribute("aria-expanded", String(!isOpen));
      });
    });
  });
}

/* ==================== URL SERVICE PRESELECTION ==================== */
function initQueryServicePrefill() {
  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get("service");
  if (!serviceParam) return;

  const targetSelect =
    document.getElementById("cleaningService") ||
    document.getElementById("bookingService");

  if (!targetSelect) return;

  const match = Array.from(targetSelect.options).find(
    (opt) => opt.value.toLowerCase() === serviceParam.trim().toLowerCase()
  );

  if (match) {
    targetSelect.value = match.value;
    updateBookingSummaryCard(match.value);
  }
}

function updateBookingSummaryCard(serviceName) {
  const box = document.getElementById("bookingSelectedSummary");
  if (!box) return;

  const details = SERVICE_DETAILS[serviceName];
  if (!details) {
    box.hidden = true;
    return;
  }

  const titleEl = document.getElementById("summaryServiceTitle");
  const descEl = document.getElementById("summaryServiceDesc");
  if (titleEl) titleEl.textContent = serviceName;
  if (descEl) descEl.textContent = details.description;
  box.hidden = false;
}

/* ==================== SHARED VALIDATION HELPERS ==================== */
function bindFormValidation(form, fields, onValidSubmit, statusEl) {
  const validateField = (key) => {
    const field = fields[key];
    if (!field || !field.input) return true;
    const message = field.validate(field.input.value);
    const group = field.input.closest(".form-group");
    if (field.error) field.error.textContent = message;
    if (group) group.classList.toggle("has-error", Boolean(message));
    return !message;
  };

  Object.keys(fields).forEach((key) => {
    const { input } = fields[key];
    if (!input) return;
    const eventName =
      input.tagName === "SELECT" || input.type === "date" ? "change" : "input";
    input.addEventListener(eventName, () => {
      if (input.closest(".form-group")?.classList.contains("has-error")) {
        validateField(key);
      }
    });
    input.addEventListener("blur", () => validateField(key));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (statusEl) statusEl.innerHTML = "";

    let isFormValid = true;
    let firstInvalid = null;

    Object.keys(fields).forEach((key) => {
      const valid = validateField(key);
      if (!valid) {
        isFormValid = false;
        if (!firstInvalid) firstInvalid = fields[key].input;
      }
    });

    if (!isFormValid) {
      if (statusEl) {
        statusEl.innerHTML = `
          <div class="status-box status-box-error">
            Please fix the highlighted fields above before continuing to WhatsApp.
          </div>
        `;
      }
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    onValidSubmit();
  });
}

function validatePhone(val) {
  const digits = val.replace(/\D/g, "");
  if (!val.trim()) return "Please enter your mobile / phone number.";
  if (digits.length < 7 || digits.length > 15) {
    return "Please enter a valid phone number (7–15 digits).";
  }
  return "";
}

function validateEmail(val) {
  const trimmed = val.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmed) return "Please enter your email address.";
  if (!emailRegex.test(trimmed)) return "Please enter a valid email address.";
  return "";
}

/* ==================== CONTACT ENQUIRY FORM ==================== */
function initEnquiryForm() {
  const form = document.getElementById("enquiryForm");
  const statusEl = document.getElementById("formStatus");
  if (!form || !statusEl) return;

  const fields = {
    fullName: {
      input: document.getElementById("fullName"),
      error: document.getElementById("fullNameError"),
      validate: (val) => {
        if (!val.trim()) return "Please enter your full name.";
        if (val.trim().length < 2) return "Name must be at least 2 characters.";
        return "";
      }
    },
    phoneNumber: {
      input: document.getElementById("phoneNumber"),
      error: document.getElementById("phoneNumberError"),
      validate: validatePhone
    },
    emailAddress: {
      input: document.getElementById("emailAddress"),
      error: document.getElementById("emailAddressError"),
      validate: validateEmail
    },
    cleaningService: {
      input: document.getElementById("cleaningService"),
      error: document.getElementById("cleaningServiceError"),
      validate: (val) => (!val ? "Please select a cleaning service." : "")
    },
    propertyType: {
      input: document.getElementById("propertyType"),
      error: document.getElementById("propertyTypeError"),
      validate: (val) => (!val ? "Please select a property type." : "")
    },
    enquiryMessage: {
      input: document.getElementById("enquiryMessage"),
      error: document.getElementById("enquiryMessageError"),
      validate: (val) => {
        if (!val.trim()) return "Please include a short message about your cleaning needs.";
        if (val.trim().length < 10) {
          return "Please share at least 10 characters so we can assist you.";
        }
        return "";
      }
    }
  };

  bindFormValidation(
    form,
    fields,
    () => {
      const whatsappMessage = [
        `Hello ${RDC_CONFIG.businessName}, I have a cleaning enquiry:`,
        ``,
        `*Full Name:* ${fields.fullName.input.value.trim()}`,
        `*Mobile Number:* ${fields.phoneNumber.input.value.trim()}`,
        `*Email:* ${fields.emailAddress.input.value.trim()}`,
        `*Selected Service:* ${fields.cleaningService.input.value}`,
        `*Property Type:* ${fields.propertyType.input.value}`,
        `*Message:* ${fields.enquiryMessage.input.value.trim()}`
      ].join("\n");

      const whatsappUrl = `https://wa.me/${RDC_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

      statusEl.innerHTML = `
        <div class="status-box status-box-success">
          <strong>Enquiry ready for WhatsApp!</strong> This static website sends enquiries directly via WhatsApp (no database submission occurs). Click below if WhatsApp did not open automatically:
          <div>
            <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="status-wa-btn">
              Open WhatsApp Enquiry
            </a>
          </div>
        </div>
      `;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    },
    statusEl
  );
}

/* ==================== BOOKING ENQUIRY FORM (booking.html) ==================== */
function initBookingForm() {
  const form = document.getElementById("bookingForm");
  const statusEl = document.getElementById("bookingStatus");
  if (!form || !statusEl) return;

  const serviceInput = document.getElementById("bookingService");
  const dateInput = document.getElementById("preferredDate");

  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
  }

  if (serviceInput) {
    serviceInput.addEventListener("change", () => {
      updateBookingSummaryCard(serviceInput.value);
    });
  }

  const fields = {
    customerName: {
      input: document.getElementById("customerName"),
      error: document.getElementById("customerNameError"),
      validate: (val) => {
        if (!val.trim()) return "Please enter your full name.";
        if (val.trim().length < 2) return "Name must be at least 2 characters.";
        return "";
      }
    },
    mobileNumber: {
      input: document.getElementById("mobileNumber"),
      error: document.getElementById("mobileNumberError"),
      validate: validatePhone
    },
    emailAddress: {
      input: document.getElementById("bookingEmail"),
      error: document.getElementById("bookingEmailError"),
      validate: validateEmail
    },
    cleaningService: {
      input: serviceInput,
      error: document.getElementById("bookingServiceError"),
      validate: (val) => (!val ? "Please select a cleaning service." : "")
    },
    propertyType: {
      input: document.getElementById("bookingPropertyType"),
      error: document.getElementById("bookingPropertyTypeError"),
      validate: (val) => (!val ? "Please select a property type." : "")
    },
    preferredDate: {
      input: dateInput,
      error: document.getElementById("preferredDateError"),
      validate: (val) => (!val ? "Please choose your preferred date." : "")
    },
    preferredTime: {
      input: document.getElementById("preferredTime"),
      error: document.getElementById("preferredTimeError"),
      validate: (val) => (!val ? "Please choose a preferred time window." : "")
    },
    address: {
      input: document.getElementById("bookingAddress"),
      error: document.getElementById("bookingAddressError"),
      validate: (val) => {
        if (!val.trim()) return "Please enter the service address.";
        if (val.trim().length < 6) return "Please enter a complete street/area address.";
        return "";
      }
    },
    additionalRequirements: {
      input: document.getElementById("additionalRequirements"),
      error: document.getElementById("additionalRequirementsError"),
      validate: () => "" // Optional field
    }
  };

  bindFormValidation(
    form,
    fields,
    () => {
      const notes = fields.additionalRequirements.input.value.trim() || "None specified";
      const whatsappMessage = [
        `Hello ${RDC_CONFIG.businessName}, I would like to submit a *Booking Enquiry*:`,
        ``,
        `*Customer Name:* ${fields.customerName.input.value.trim()}`,
        `*Mobile Number:* ${fields.mobileNumber.input.value.trim()}`,
        `*Email:* ${fields.emailAddress.input.value.trim()}`,
        `*Selected Service:* ${fields.cleaningService.input.value}`,
        `*Property Type:* ${fields.propertyType.input.value}`,
        `*Preferred Date:* ${fields.preferredDate.input.value}`,
        `*Preferred Time:* ${fields.preferredTime.input.value}`,
        `*Service Address:* ${fields.address.input.value.trim()}`,
        `*Additional Requirements:* ${notes}`,
        ``,
        `_(Sent as a booking enquiry pending confirmation from your team.)_`
      ].join("\n");

      const whatsappUrl = `https://wa.me/${RDC_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

      statusEl.innerHTML = `
        <div class="status-box status-box-success">
          <strong>Booking enquiry prepared for WhatsApp!</strong> Note: This is a booking enquiry, not a confirmed appointment until our team replies to confirm your slot. Click below if WhatsApp did not open automatically:
          <div>
            <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="status-wa-btn">
              Send Booking Enquiry on WhatsApp
            </a>
          </div>
        </div>
      `;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    },
    statusEl
  );
}

/* ==================== SCROLL REVEAL ==================== */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==================== BACK TO TOP BUTTON ==================== */
function initBackToTop() {
  const btn = document.getElementById("backToTopBtn");
  if (!btn) return;

  const toggleBtn = () => {
    btn.classList.toggle("visible", window.scrollY > 420);
  };

  toggleBtn();
  window.addEventListener("scroll", toggleBtn, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ==================== FOOTER YEAR ==================== */
function setCurrentYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
