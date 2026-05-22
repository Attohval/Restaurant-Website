const header = document.getElementById("site-header");
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = [...document.querySelectorAll(".nav-link")];
const backToTop = document.getElementById("back-to-top");
const reservationForm = document.getElementById("reservation-form");
const formMessage = document.getElementById("form-message");
const menuTabs = [...document.querySelectorAll(".tab-btn")];
const menuCards = [...document.querySelectorAll(".menu-card")];
const reviewCards = [...document.querySelectorAll(".review-card")];
const prevReview = document.getElementById("prev-review");
const nextReview = document.getElementById("next-review");
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");
const lightboxClose = lightbox.querySelector(".lightbox-close");

if (window.lucide) {
  window.lucide.createIcons();
}

document.getElementById("year").textContent = new Date().getFullYear();

const closeMenu = () => {
  navToggle.classList.remove("active");
  navMenu.classList.remove("open");
  document.body.classList.remove("menu-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open menu");
};

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.classList.toggle("active", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

const updateHeader = () => {
  const isScrolled = window.scrollY > 16;
  header.classList.toggle("scrolled", isScrolled);
  backToTop.classList.toggle("visible", window.scrollY > 650);
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal, .reveal-up").forEach((element) => {
  revealObserver.observe(element);
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0
  }
);

document.querySelectorAll("main .section[id]").forEach((section) => {
  sectionObserver.observe(section);
});

menuTabs.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    menuTabs.forEach((tab) => tab.classList.toggle("active", tab === button));
    menuCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

const setError = (input, isInvalid) => {
  input.style.borderColor = isInvalid ? "rgba(255, 120, 120, 0.85)" : "";
};

reservationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = [...reservationForm.querySelectorAll("input[required], textarea[required]")];
  const invalidFields = fields.filter((field) => !field.checkValidity());

  fields.forEach((field) => setError(field, invalidFields.includes(field)));

  if (invalidFields.length) {
    formMessage.textContent = "Please complete the highlighted fields correctly.";
    invalidFields[0].focus();
    return;
  }

  const dateInput = reservationForm.elements.date;
  const selectedDate = new Date(`${dateInput.value}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    setError(dateInput, true);
    formMessage.textContent = "Please select today or a future date.";
    dateInput.focus();
    return;
  }

  formMessage.textContent = "Thank you. Your reservation request has been received.";
  reservationForm.reset();
});

reservationForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => setError(field, false));
});

let activeReview = 0;
let reviewTimer;

const showReview = (index) => {
  activeReview = (index + reviewCards.length) % reviewCards.length;
  reviewCards.forEach((card, cardIndex) => {
    card.classList.toggle("active", cardIndex === activeReview);
  });
};

const startReviewTimer = () => {
  clearInterval(reviewTimer);
  reviewTimer = setInterval(() => showReview(activeReview + 1), 6000);
};

prevReview.addEventListener("click", () => {
  showReview(activeReview - 1);
  startReviewTimer();
});

nextReview.addEventListener("click", () => {
  showReview(activeReview + 1);
  startReviewTimer();
});

startReviewTimer();

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const image = item.querySelector("img");
    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  });
});

const closeLightbox = () => {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    closeLightbox();
  }
});

document.getElementById("newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.reset();
});
