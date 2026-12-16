/* Perilaku lintas halaman: chip anggota di header, slot iklan, formulir newsletter. */
import { $, $$ } from "./env";
import { L, esc, ads, adSettings, adStatus, getSession, currentTier, addSubscriber } from "./demo";
import type { Ad } from "../data/platform";

/* ---------- Chip anggota di header ---------- */
function renderChip() {
  const chip = $("#memberChip");
  if (!chip) return;
  const s = getSession();
  if (!s) {
    chip.innerHTML = `<span>${L("Masuk", "Sign in")}</span>`;
    chip.classList.remove("signed");
    return;
  }
  const t = currentTier() || s.tier;
  const num = t.replace("tier", "T");
  chip.classList.add("signed");
  chip.innerHTML = `<i></i><span>${esc(s.name.split(" ")[0])}</span><em>${num}</em>`;
}

/* ---------- Iklan ---------- */
const timers = new Map<Element, number>();
function renderAds() {
  const interval = Math.max(3, Number(adSettings().interval) || 6) * 1000;
  const all = ads();
  $$("[data-ad-position]").forEach((slot) => {
    const pos = slot.dataset.adPosition;
    const live = all.filter((a) => a.position === pos && adStatus(a) === "live");
    window.clearInterval(timers.get(slot));
    if (!live.length) { slot.hidden = true; slot.innerHTML = ""; return; }
    const en = L("", "x") === "x"; // true bila bahasa Inggris
    slot.hidden = false;
    slot.innerHTML = `
      <div class="ad-frame">
        <span class="ad-label">${L("Iklan", "Advertisement")}</span>
        ${live.map((a: Ad, i) => `
          <div class="ad-slide tone-${a.tone}${i === 0 ? " on" : ""}" ${i ? 'aria-hidden="true"' : ""}>
            <div class="ad-copy">
              <small>${esc(a.sponsor)}</small>
              <strong>${esc(en ? a.headline.en : a.headline.id)}</strong>
              <p>${esc(en ? a.text.en : a.text.id)}</p>
            </div>
            <a class="text-link" href="${esc(a.link)}" ${i ? 'tabindex="-1"' : ""}><span>${esc(en ? a.cta.en : a.cta.id)}</span><b>↗</b></a>
          </div>`).join("")}
        ${live.length > 1 ? `<div class="ad-dots">${live.map((_, i) => `<button type="button" aria-label="${L("Iklan", "Ad")} ${i + 1}" class="${i ? "" : "on"}" data-ad-dot="${i}"></button>`).join("")}</div>` : ""}
      </div>`;
    if (live.length < 2) return;
    const slides = $$(".ad-slide", slot);
    const dots = $$("[data-ad-dot]", slot);
    let cur = 0, paused = false;
    const show = (n: number) => {
      cur = (n + slides.length) % slides.length;
      slides.forEach((s, i) => {
        s.classList.toggle("on", i === cur);
        i === cur ? s.removeAttribute("aria-hidden") : s.setAttribute("aria-hidden", "true");
        $("a", s)?.setAttribute("tabindex", i === cur ? "0" : "-1");
      });
      dots.forEach((d, i) => d.classList.toggle("on", i === cur));
    };
    dots.forEach((d) => d.addEventListener("click", () => show(Number(d.dataset.adDot))));
    slot.onmouseenter = () => (paused = true);
    slot.onmouseleave = () => (paused = false);
    slot.onfocusin = () => (paused = true);
    slot.onfocusout = () => (paused = false);
    timers.set(slot, window.setInterval(() => !paused && show(cur + 1), interval));
  });
}

/* ---------- Newsletter (Tier 1) ---------- */
function initNewsletter() {
  $$<HTMLFormElement>("[data-newsletter]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.elements.namedItem("email") as HTMLInputElement;
      const status = $("[data-newsletter-status]", form);
      const email = input.value.trim();
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        if (status) status.textContent = L("Periksa lagi alamat emailnya.", "Please check the email address.");
        input.focus();
        return;
      }
      addSubscriber(email, form.dataset.source || "Situs");
      input.value = "";
      if (status) status.textContent = L("Terdaftar. Anda akan menerima email setiap ada postingan baru.", "Subscribed. You will get an email for every new post.");
    });
  });
}

renderChip();
renderAds();
initNewsletter();
document.addEventListener("sessionchange", renderChip);
document.addEventListener("languagechange", () => { renderChip(); renderAds(); });
window.addEventListener("storage", () => { renderChip(); renderAds(); });
