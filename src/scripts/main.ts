import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { $, $$, reducedMotion, finePointer } from "./env";
import { getLanguage, setLanguage, t } from "./i18n";

gsap.registerPlugin(ScrollTrigger);

/* ---------- Bahasa ---------- */
const year = $("#year");
if (year) year.textContent = String(new Date().getFullYear());
$("#languageSwitch")?.addEventListener("click", () => {
  setLanguage(getLanguage() === "id" ? "en" : "id");
});
setLanguage(getLanguage());

/* ---------- Menu mobile & header ---------- */
const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");
const header = $(".site-header");

function setMenu(open: boolean) {
  mainNav?.classList.toggle("open", open);
  menuToggle?.classList.toggle("active", open);
  menuToggle?.setAttribute("aria-expanded", String(open));
  menuToggle?.setAttribute("aria-label", open ? t("closeMenu") : t("openMenu"));
  document.body.classList.toggle("menu-open", open);
  // Lenis (smooth scroll) menangani wheel sendiri dan menembus overflow:hidden, jadi dihentikan selama menu terbuka.
  const lenis = (window as any).__lenis;
  if (lenis) open ? lenis.stop() : lenis.start();
  const main = $("main");
  const footer = $(".site-footer");
  if (main) main.inert = open;
  if (footer) footer.inert = open;
}

menuToggle?.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});
$$("[data-nav]").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mainNav?.classList.contains("open")) {
    setMenu(false);
    menuToggle?.focus();
  }
});

const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 42);
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

/* ---------- Reveal ---------- */
const revealItems = $$(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
  );
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("in"));
}

/* ---------- Kursor, tilt, parallax hero ---------- */
if (finePointer && !reducedMotion) {
  const cursor = $(".cursor");
  document.addEventListener(
    "pointermove",
    (event) => {
      if (!cursor) return;
      cursor.classList.add("visible");
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.classList.toggle(
        "hover",
        Boolean((event.target as Element).closest("a, button, summary, input, select, textarea"))
      );
    },
    { passive: true }
  );
  document.addEventListener("mouseleave", () => cursor?.classList.remove("visible"));

  $$(".tilt").forEach((element) => {
    element.addEventListener(
      "pointermove",
      (event) => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        const intensity = Number(element.dataset.tilt || 9);
        element.style.transform = element.classList.contains("book")
          ? `rotateY(${-16 + x * intensity}deg) rotateX(${3 - y * intensity}deg) translateY(-10px)`
          : `perspective(1000px) rotateX(${-y * intensity}deg) rotateY(${x * intensity}deg) translateY(-4px)`;
      },
      { passive: true }
    );
    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });

  const heroArt = $(".hero-art");
  if (heroArt) {
    const frames = $$("[data-depth]");
    let targetX = 0,
      targetY = 0,
      currentX = 0,
      currentY = 0;
    window.addEventListener(
      "pointermove",
      (event) => {
        targetX = event.clientX / window.innerWidth - 0.5;
        targetY = event.clientY / window.innerHeight - 0.5;
      },
      { passive: true }
    );
    const animateHero = () => {
      currentX += (targetX - currentX) * 0.055;
      currentY += (targetY - currentY) * 0.055;
      if (window.scrollY < window.innerHeight * 1.1) {
        heroArt.style.transform = `rotateX(${-currentY * 3}deg) rotateY(${currentX * 4}deg)`;
        frames.forEach((frame) => {
          const depth = Number(frame.dataset.depth || 0);
          frame.style.translate = `${-currentX * depth}px ${-currentY * depth}px`;
        });
      }
      requestAnimationFrame(animateHero);
    };
    requestAnimationFrame(animateHero);
  }
}

/* ---------- Preloader, GSAP, smooth scroll ---------- */
function finishLoading() {
  $(".preloader")?.classList.add("done");
  document.body.classList.add("js-ready");
  try {
    sessionStorage.setItem("enche_seen", "1");
  } catch {
    /* abaikan */
  }

  if (reducedMotion) {
    revealItems.forEach((item) => item.classList.add("in"));
    return;
  }

  if ($(".hero-title")) {
    gsap.from(".hero-title span", {
      yPercent: 110,
      opacity: 0,
      duration: 1.25,
      stagger: 0.16,
      delay: 0.15,
      ease: "power4.out",
    });
  }

  $$("[data-parallax]").forEach((element) => {
    const speed = Number(element.dataset.parallax || 0.08);
    gsap.to(element, {
      yPercent: speed * 100,
      ease: "none",
      scrollTrigger: {
        trigger: element.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9 });
  (window as any).__lenis = lenis;
  // Jika menu sudah terbuka saat Lenis aktif, jangan biarkan halaman bergulir.
  if (document.body.classList.contains("menu-open") || document.body.classList.contains("dialog-open")) lenis.stop();
  lenis.on("scroll", ScrollTrigger.update);
  const raf = (time: number) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  // Anchor di dalam halaman (mis. "Kembali ke atas", panah gulir hero)
  $$<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const hash = link.getAttribute("href") || "";
      const target = hash.length > 1 ? $(hash) : null;
      if (hash === "#top") {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 1.15 });
      } else if (target) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: -58, duration: 1.15 });
      }
    });
  });
}

if (document.readyState === "complete") finishLoading();
else window.addEventListener("load", finishLoading, { once: true });

$$("img").forEach((image) => {
  image.addEventListener(
    "error",
    () => {
      image.style.opacity = "0";
      image.closest(".work-card, .article-card, .hero-frame, .article-cover")?.classList.add("image-missing");
    },
    { once: true }
  );
});
