import translations from "../data/translations.json";
import { $, $$ } from "./env";

export type Lang = "id" | "en";
type Dict = Record<string, string>;

// Situs hanya berbahasa Indonesia. Teks Inggris di translations.json dan
// komponen sengaja dibiarkan tidur; ubah ONLY_ID menjadi false untuk mengaktifkannya lagi.
const ONLY_ID = true;
let language: Lang = "id";
try {
  language = !ONLY_ID && localStorage.getItem("enche_lang") === "en" ? "en" : "id";
} catch {
  language = "id";
}

export const getLanguage = () => language;

export const t = (key: string): string =>
  (translations[language] as Dict)[key] || (translations.id as Dict)[key] || key;

export function setLanguage(next: Lang | string) {
  language = !ONLY_ID && next === "en" ? "en" : "id";
  const root = document.documentElement;
  root.lang = language;

  // Judul & deskripsi per halaman (diset dari Layout.astro)
  const title = language === "en" ? root.dataset.titleEn : root.dataset.titleId;
  document.title = title || t("metaTitle");
  const desc = language === "en" ? root.dataset.descEn : root.dataset.descId;
  $('meta[name="description"]')?.setAttribute("content", desc || t("metaDescription"));

  $$("[data-i18n]").forEach((el) => {
    const value = t(el.dataset.i18n as string);
    if (value) el.innerHTML = value;
  });
  $$("[data-i18n-placeholder]").forEach((el) => {
    const value = t(el.dataset.i18nPlaceholder as string);
    if (value) el.setAttribute("placeholder", value);
  });
  $$("[data-lang-label]").forEach((el) => {
    el.classList.toggle("active", el.dataset.langLabel === language);
  });
  // Blok konten dua bahasa (mis. isi artikel)
  $$("[data-lang-block]").forEach((el) => {
    el.hidden = el.dataset.langBlock !== language;
  });

  $("#languageSwitch")?.setAttribute(
    "aria-label",
    language === "id" ? t("switchToEnglish") : t("switchToIndonesian")
  );
  const menuToggle = $("#menuToggle");
  if (menuToggle) {
    menuToggle.setAttribute(
      "aria-label",
      menuToggle.getAttribute("aria-expanded") === "true" ? t("closeMenu") : t("openMenu")
    );
  }

  try {
    localStorage.setItem("enche_lang", language);
  } catch {
    /* bahasa tetap berfungsi tanpa localStorage */
  }
  document.dispatchEvent(new CustomEvent("languagechange", { detail: language }));
}
