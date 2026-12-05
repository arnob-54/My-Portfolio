document.getElementById("year").textContent = new Date().getFullYear();

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.getElementById("primary-navigation");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function closeNavigation({ returnFocus = false } = {}) {
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.querySelector(".sr-only").textContent = "Open navigation";
  navLinks.classList.remove("is-open");
  if (returnFocus) navToggle.focus();
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  if (isOpen) {
    closeNavigation();
    return;
  }

  navToggle.setAttribute("aria-expanded", "true");
  navToggle.querySelector(".sr-only").textContent = "Close navigation";
  navLinks.classList.add("is-open");
  navLinks.querySelector("a").focus();
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeNavigation();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
    closeNavigation({ returnFocus: true });
  }
});

document.addEventListener("click", (event) => {
  if (!navLinks.classList.contains("is-open")) return;
  if (event.target.closest(".nav")) return;
  closeNavigation();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 850) closeNavigation();
});

// Active-section navigation
const sections = [...document.querySelectorAll("main section[id]")];
const sectionLinks = new Map(
  [...document.querySelectorAll('.nav-links a[href^="#"]')].map((link) => [
    link.getAttribute("href").slice(1),
    link,
  ])
);

let scrollQueued = false;

function updateActiveSection() {
  scrollQueued = false;
  if (!sections.length) return;

  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 4;
  const marker = window.scrollY + 130;
  let current = sections[0].id;

  for (const section of sections) {
    if (section.offsetTop <= marker) current = section.id;
  }

  if (atBottom) current = sections[sections.length - 1].id;

  sectionLinks.forEach((link, id) => {
    const active = id === current;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener(
  "scroll",
  () => {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(updateActiveSection);
  },
  { passive: true }
);

updateActiveSection();

// Reveal content when it enters the viewport. Content stays visible if JS fails.
const revealItems = [...document.querySelectorAll("[data-reveal]")];

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("reveal", "is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -55px 0px" }
  );

  revealItems.forEach((item) => {
    item.classList.add("reveal");
    revealObserver.observe(item);
  });
}
