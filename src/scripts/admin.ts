/* Dashboard admin (demo). Membaca dan menulis data yang sama dengan situs publik. */
import { $, $$ } from "./env";
import { TIERS, TIER_RANK, ACCESS_LABEL, AD_POSITIONS, CLASSES, PAYMENT_METHODS, type Ad, type TierId } from "../data/platform";
import {
  esc, rupiah, fmtDate, uid, load, save, resetDemo, today,
  members, subscribers, orders, bookings, comments, campaigns, ads, adSettings, adStatus, taxonomy,
  articleMeta, classQuota, extraSessions, seatsLeft, checkSpam,
  type ArticleMeta, type Member,
} from "./demo";

type SeedArticle = { slug: string; title: string; category: string; access: TierId; standfirst: string };
const seed: SeedArticle[] = JSON.parse($("#seedArticles")?.textContent || "[]");
const root = $("#adminView")!;
const toast = $("#adminToast")!;
const say = (m: string) => { toast.textContent = m; toast.classList.add("on"); window.clearTimeout((say as any).t); (say as any).t = window.setTimeout(() => toast.classList.remove("on"), 2800); };

const TABS: [string, string][] = [
  ["ringkasan", "Ringkasan"], ["artikel", "Artikel"], ["ai", "AI Assistant"], ["anggota", "Anggota"],
  ["pesanan", "Pesanan"], ["kelas", "Kelas"], ["iklan", "Iklan"], ["newsletter", "Newsletter"], ["komentar", "Komentar"],
];
let tab = (location.hash.slice(1) || "ringkasan");
if (!TABS.some((t) => t[0] === tab)) tab = "ringkasan";
const ui = { editing: null as string | null, memberFilter: "all", commentFilter: "pending", draft: null as null | { title: string; standfirst: string; body: string; tags: string; url: string }, adEdit: null as string | null };

const tierLabel = (t: TierId) => TIERS.find((x) => x.id === t)!.name.id + " (" + t.replace("tier", "T") + ")";
const isActive = (m: Member) => m.status === "active" && (!m.expires || new Date(m.expires) >= new Date());
const badge = (cls: string, text: string) => `<span class="status s-${cls}">${esc(text)}</span>`;
const dayStr = (iso: string) => iso.slice(0, 10);

/* ---------- Artikel (gabungan seed + override) ---------- */
function allArticles(): ArticleMeta[] {
  const ov = articleMeta();
  const base = seed.map((a): ArticleMeta => ov[a.slug] || {
    slug: a.slug, title: a.title, category: a.category, author: "Enche Tjin", tags: [], access: a.access, status: "published",
    metaTitle: a.title + " — Infofotografi", metaDesc: a.standfirst, updated: "2026-12-08",
  });
  const extra = Object.values(ov).filter((a) => !seed.some((s) => s.slug === a.slug));
  return [...extra, ...base];
}
const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 60) || uid("artikel").toLowerCase();

/* ---------- Tampilan ---------- */
const views: Record<string, () => string> = {
  ringkasan() {
    const ms = members(), os = orders(), bk = bookings(), cm = comments(), subs = subscribers();
    const active = ms.filter(isActive);
    const mrr = active.reduce((n, m) => n + (TIERS.find((t) => t.id === m.tier)?.price || 0), 0);
    const paid = os.filter((o) => o.status === "paid");
    const stat = (v: string, l: string, go: string) => `<a class="stat" href="#${go}" data-go="${go}"><strong>${v}</strong><span>${l}</span></a>`;
    const events = [
      ...ms.map((m) => ({ d: m.joined, t: `Anggota baru: ${m.name} (${m.tier.replace("tier", "Tier ")})` })),
      ...os.map((o) => ({ d: o.date, t: `Pesanan ${o.id} dari ${o.name}: ${rupiah(o.total)}` })),
      ...bk.map((b) => ({ d: b.date, t: `Booking ${b.id}: ${b.name}, ${b.classTitle}` })),
      ...cm.map((c) => ({ d: c.date, t: `Komentar dari ${c.name}${c.status === "spam" ? " (ditahan: spam)" : ""}` })),
    ].sort((a, b) => +new Date(b.d) - +new Date(a.d)).slice(0, 8);
    return `
      <div class="stats">
        ${stat(String(active.length), "Anggota aktif", "anggota")}
        ${stat(rupiah(mrr), "Pendapatan membership per bulan", "anggota")}
        ${stat(String(paid.length), "Pesanan dibayar · " + rupiah(paid.reduce((n, o) => n + o.total, 0)), "pesanan")}
        ${stat(String(bk.filter((b) => b.status === "pending").length), "Booking menunggu konfirmasi", "kelas")}
        ${stat(String(subs.filter((s) => s.notify).length), "Pelanggan newsletter aktif", "newsletter")}
        ${stat(String(cm.filter((c) => c.status !== "approved").length), "Komentar perlu ditinjau", "komentar")}
      </div>
      <div class="admin-cols">
        <div><h3>Aktivitas terbaru</h3><ul class="feed">${events.map((e) => `<li><time>${fmtDate(e.d)}</time>${esc(e.t)}</li>`).join("")}</ul></div>
        <div><h3>Tentang demo ini</h3>
          <p class="body-copy">Data yang tampil di sini berasal dari aktivitas di situs publik pada browser ini (pendaftaran, pesanan, booking, komentar) ditambah beberapa data contoh. Pada versi produksi semuanya tersimpan di database server.</p>
          <div class="admin-actions"><button class="text-link" data-act="reset"><span>Kembalikan data contoh</span><b>↻</b></button></div>
        </div>
      </div>`;
  },

  artikel() {
    const list = allArticles();
    const tx = taxonomy();
    const e = ui.editing ? list.find((a) => a.slug === ui.editing) || { slug: "", title: "", category: tx.categories[0], author: tx.authors[0], tags: [], access: "tier1" as TierId, status: "draft" as const, metaTitle: "", metaDesc: "", updated: today() } : null;
    return `
      <div class="admin-bar"><h3>Artikel (${list.length})</h3><button class="button button-gold" data-act="art-new"><span>Artikel baru</span><b>+</b></button></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Judul</th><th>Kategori</th><th>Penulis</th><th>Akses</th><th>Status</th><th></th></tr></thead><tbody>
        ${list.map((a) => `<tr><td><strong>${esc(a.title)}</strong><small>/${esc(a.slug)}${a.source ? " · dari video" : ""}</small></td><td>${esc(a.category)}</td><td>${esc(a.author)}</td><td>${esc(ACCESS_LABEL[a.access].id)}</td><td>${badge(a.status === "published" ? "paid" : "pending", a.status === "published" ? "Terbit" : "Draft")}</td><td><button class="text-link" data-act="art-edit" data-id="${esc(a.slug)}"><span>Edit</span><b>↗</b></button></td></tr>`).join("")}
      </tbody></table></div>
      ${e ? `
      <form class="contact-form admin-form" id="artForm" data-slug="${esc(e.slug)}">
        <div class="form-heading"><span>${e.slug ? "EDIT ARTIKEL" : "ARTIKEL BARU"}</span></div>
        <label><span>Judul</span><input name="title" value="${esc(e.title)}" required /></label>
        <div class="form-row">
          <label><span>Kategori</span><select name="category">${tx.categories.map((c) => `<option ${c === e.category ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label>
          <label><span>Penulis</span><select name="author">${tx.authors.map((c) => `<option ${c === e.author ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label>
        </div>
        <div class="form-row">
          <label><span>Tag (pisahkan koma)</span><input name="tags" value="${esc(e.tags.join(", "))}" list="tagList" /></label>
          <label><span>Akses</span><select name="access">${(["tier1", "tier2", "tier3"] as TierId[]).map((t) => `<option value="${t}" ${t === e.access ? "selected" : ""}>${esc(ACCESS_LABEL[t].id)}</option>`).join("")}</select></label>
        </div>
        <datalist id="tagList">${tx.tags.map((t) => `<option value="${esc(t)}">`).join("")}</datalist>
        <fieldset class="seo-box"><legend>SEO dasar</legend>
          <label><span>Judul SEO <em data-count="metaTitle" data-max="60"></em></span><input name="metaTitle" value="${esc(e.metaTitle)}" /></label>
          <label><span>Deskripsi meta <em data-count="metaDesc" data-max="160"></em></span><textarea name="metaDesc" rows="2">${esc(e.metaDesc)}</textarea></label>
          <div class="serp"><small>infofotografi.com › journal › ${esc(e.slug || "slug-artikel")}</small><strong data-serp-title></strong><p data-serp-desc></p></div>
        </fieldset>
        <label><span>Status</span><select name="status"><option value="draft" ${e.status === "draft" ? "selected" : ""}>Draft</option><option value="published" ${e.status === "published" ? "selected" : ""}>Terbit</option></select></label>
        <div class="admin-actions"><button class="button button-gold" type="submit"><span>Simpan</span><b>✓</b></button><button class="text-link" type="button" data-act="art-cancel"><span>Batal</span><b>×</b></button></div>
      </form>` : ""}
      <div class="taxo">
        ${(["categories", "authors", "tags"] as const).map((k) => `
          <div><h3>${{ categories: "Kategori", authors: "Penulis", tags: "Tag" }[k]}</h3>
            <ul class="chips">${tx[k].map((v) => `<li>${esc(v)}<button data-act="tx-del" data-k="${k}" data-v="${esc(v)}" aria-label="Hapus ${esc(v)}">×</button></li>`).join("")}</ul>
            <form class="inline-add" data-tx="${k}"><input placeholder="Tambah…" required /><button class="text-link" type="submit"><span>Tambah</span><b>+</b></button></form>
          </div>`).join("")}
      </div>`;
  },

  ai() {
    const d = ui.draft;
    return `
      <div class="admin-cols ai-cols">
        <div>
          <h3>Buat draft dari video YouTube</h3>
          <p class="body-copy">Tempel tautan video. Asisten menganalisis materi video lalu menyusun draft artikel dengan gaya tulisan Infofotografi.com. Draft diperiksa dan diedit tim sebelum terbit.</p>
          <form class="contact-form admin-form" id="aiForm">
            <label><span>Tautan YouTube</span><input name="url" type="url" required placeholder="https://www.youtube.com/watch?v=…" value="${esc(d?.url || "")}" /></label>
            <div class="admin-actions"><button class="button button-gold" type="submit"><span>Buat draft</span><b>✦</b></button></div>
            <p class="chips-row">Coba contoh: <button type="button" class="chip-btn" data-act="ai-sample" data-v="golden">Golden hour</button><button type="button" class="chip-btn" data-act="ai-sample" data-v="street">Street photography</button><button type="button" class="chip-btn" data-act="ai-sample" data-v="lens">Memilih lensa</button></p>
          </form>
          <ol class="ai-steps" id="aiSteps" hidden><li>Mengambil data video</li><li>Menganalisis materi video</li><li>Menyusun draft artikel</li><li>Menyesuaikan gaya Infofotografi.com</li></ol>
          <p class="demo-note">Simulasi. Pada versi produksi, tahap analisis memanggil layanan AI lewat API key milik tim.</p>
        </div>
        <div>
          <h3>Pengaturan AI</h3>
          <form class="contact-form admin-form" id="aiSettings">
            <div class="form-row">
              <label><span>Penyedia</span><select><option>Anthropic Claude</option><option>OpenAI</option></select></label>
              <label><span>API key</span><input type="password" placeholder="Disimpan di server saat produksi" autocomplete="off" /></label>
            </div>
            <label><span>Panduan gaya tulisan</span><textarea rows="4">Bahasa Indonesia yang jernih dan ringkas. Jelaskan istilah teknis dengan contoh lapangan. Hindari klaim berlebihan. Akhiri dengan satu latihan praktis.</textarea></label>
            <p class="demo-note">Kolom ini hanya tampilan. Tidak ada kunci atau pengaturan yang disimpan pada demo.</p>
          </form>
        </div>
      </div>
      ${d ? `
      <form class="contact-form admin-form" id="draftForm">
        <div class="form-heading"><span>DRAFT SIAP DIPERIKSA</span><small>Sumber: ${esc(d.url)}</small></div>
        <label><span>Judul</span><input name="title" value="${esc(d.title)}" /></label>
        <label><span>Ringkasan</span><textarea name="standfirst" rows="2">${esc(d.standfirst)}</textarea></label>
        <label><span>Isi artikel</span><textarea name="body" rows="14">${esc(d.body)}</textarea></label>
        <label><span>Tag</span><input name="tags" value="${esc(d.tags)}" /></label>
        <div class="admin-actions"><button class="button button-gold" type="submit"><span>Simpan sebagai draft artikel</span><b>✓</b></button></div>
      </form>` : ""}`;
  },

  anggota() {
    const f = ui.memberFilter;
    const list = members().filter((m) => f === "all" || m.tier === f);
    const count = (t: string) => members().filter((m) => t === "all" || m.tier === t).length;
    return `
      <div class="admin-bar"><div class="filter-tabs">${["all", "tier1", "tier2", "tier3"].map((t) => `<button class="${f === t ? "active" : ""}" data-act="m-filter" data-v="${t}">${t === "all" ? "Semua" : t.replace("tier", "Tier ")} (${count(t)})</button>`).join("")}</div></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Anggota</th><th>Paket</th><th>Status</th><th>Berlaku sampai</th><th>Email baru</th><th></th></tr></thead><tbody>
      ${list.map((m) => `<tr><td><strong>${esc(m.name)}</strong><small>${esc(m.email)}</small></td>
        <td><select data-act="m-tier" data-id="${m.id}">${TIERS.map((t) => `<option value="${t.id}" ${t.id === m.tier ? "selected" : ""}>${esc(tierLabel(t.id))}</option>`).join("")}</select></td>
        <td>${m.status === "suspended" ? badge("cancelled", "Ditangguhkan") : isActive(m) ? badge("paid", "Aktif") : badge("pending", "Kedaluwarsa")}</td>
        <td>${m.expires ? fmtDate(m.expires) : "Tanpa batas"}</td><td>${m.notify ? "Ya" : "Tidak"}</td>
        <td><button class="text-link" data-act="m-toggle" data-id="${m.id}"><span>${m.status === "suspended" ? "Aktifkan" : "Tangguhkan"}</span><b>↗</b></button></td></tr>`).join("")}
      </tbody></table></div>`;
  },

  pesanan() {
    const list = [...orders()].reverse();
    return `<div class="admin-bar"><h3>Pesanan produk digital (${list.length})</h3></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Invoice</th><th>Pembeli</th><th>Produk</th><th>Total</th><th>Metode</th><th>Status pembayaran</th><th>Akses unduhan</th></tr></thead><tbody>
      ${list.map((o) => `<tr><td><strong>${esc(o.id)}</strong><small>${fmtDate(o.date)}</small></td><td>${esc(o.name)}<small>${esc(o.email)}</small></td>
        <td>${o.items.map((i) => esc(i.title)).join("<br>")}</td><td>${rupiah(o.total)}</td><td>${esc(PAYMENT_METHODS.find((m) => m.id === o.method)?.label.id || o.method)}</td>
        <td><select data-act="o-status" data-id="${o.id}">${(["pending", "paid", "cancelled"] as const).map((s) => `<option value="${s}" ${s === o.status ? "selected" : ""}>${{ pending: "Menunggu pembayaran", paid: "Dibayar", cancelled: "Dibatalkan" }[s]}</option>`).join("")}</select></td>
        <td>${o.status === "paid" ? badge("paid", "Aktif") : badge("cancelled", "Terkunci")}</td></tr>`).join("")}
      </tbody></table></div>`;
  },

  kelas() {
    const bk = [...bookings()].reverse();
    const sess = (c: (typeof CLASSES)[number]) => [...c.sessions, ...(extraSessions()[c.id] || [])];
    return `
      <div class="admin-bar"><h3>Jadwal dan kuota</h3></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Kelas</th><th>Tanggal</th><th>Kuota</th><th>Terisi</th><th>Sisa</th></tr></thead><tbody>
      ${CLASSES.flatMap((c) => sess(c).map((s) => { const { quota, left } = seatsLeft(c.id, s.id, s.seats); return `<tr><td>${esc(c.title.id)}</td><td>${fmtDate(s.date)} · ${s.time}</td><td><input class="mini" type="number" min="1" value="${quota}" data-act="q-set" data-k="${c.id}:${s.id}" /></td><td>${quota - left}</td><td>${left}</td></tr>`; })).join("")}
      </tbody></table></div>
      <form class="inline-add wide" id="sessForm"><select name="cls">${CLASSES.map((c) => `<option value="${c.id}">${esc(c.title.id)}</option>`).join("")}</select><input name="date" type="date" required min="${today()}" /><input name="time" placeholder="09.00" value="09.00" /><input name="seats" type="number" min="1" value="6" /><button class="text-link" type="submit"><span>Tambah sesi</span><b>+</b></button></form>
      <div class="admin-bar"><h3>Booking peserta (${bk.length})</h3></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Kode</th><th>Peserta</th><th>Kelas</th><th>Jumlah</th><th>Status</th></tr></thead><tbody>
      ${bk.map((b) => `<tr><td><strong>${esc(b.id)}</strong><small>${fmtDate(b.date)}</small></td><td>${esc(b.name)}<small>${esc(b.email)} · ${esc(b.phone)}</small>${b.note ? `<small>“${esc(b.note)}”</small>` : ""}${b.level ? `<small class="profile"><b>Level:</b> ${esc(b.level)} · ${esc(b.experience || "-")}<br><b>Gear:</b> ${esc([b.camera, b.lens].filter(Boolean).join(" · ") || "-")}<br><b>Minat:</b> ${esc((b.interests || []).join(", ") || "-")}${b.goal ? `<br><b>Tujuan:</b> ${esc(b.goal)}` : ""}</small>` : ""}</td><td>${esc(b.classTitle)}<small>${fmtDate(b.sessionDate)}</small></td><td>${b.people}</td>
        <td><select data-act="b-status" data-id="${b.id}">${(["pending", "confirmed", "cancelled"] as const).map((s) => `<option value="${s}" ${s === b.status ? "selected" : ""}>${{ pending: "Menunggu", confirmed: "Dikonfirmasi", cancelled: "Dibatalkan" }[s]}</option>`).join("")}</select></td></tr>`).join("")}
      </tbody></table></div>`;
  },

  iklan() {
    const list = ads();
    const lab = { live: ["paid", "Tayang"], scheduled: ["pending", "Terjadwal"], ended: ["cancelled", "Berakhir"], off: ["cancelled", "Nonaktif"] } as const;
    const e = ui.adEdit ? list.find((a) => a.id === ui.adEdit) || null : null;
    const isNew = ui.adEdit === "new";
    return `
      <div class="admin-bar"><h3>Iklan (${list.length})</h3>
        <div class="admin-actions"><label class="inline-field">Rotasi tiap <input class="mini" type="number" min="3" max="30" value="${adSettings().interval}" data-act="ad-interval" /> detik</label>
        <button class="button button-gold" data-act="ad-new"><span>Tambah iklan</span><b>+</b></button></div></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Brand</th><th>Judul iklan</th><th>Posisi</th><th>Periode tayang</th><th>Status</th><th></th></tr></thead><tbody>
      ${list.map((a) => { const s = lab[adStatus(a)]; return `<tr><td><strong>${esc(a.sponsor)}</strong></td><td>${esc(a.headline.id)}</td>
        <td><select data-act="ad-pos" data-id="${a.id}">${AD_POSITIONS.map((p) => `<option value="${p.id}" ${p.id === a.position ? "selected" : ""}>${p.label}</option>`).join("")}</select></td>
        <td><input class="date" type="date" value="${a.start}" data-act="ad-start" data-id="${a.id}" /> – <input class="date" type="date" value="${a.end}" data-act="ad-end" data-id="${a.id}" /></td>
        <td>${badge(s[0], s[1])}</td>
        <td class="row-actions"><button class="text-link" data-act="ad-toggle" data-id="${a.id}"><span>${a.active ? "Matikan" : "Nyalakan"}</span><b>↗</b></button><button class="text-link" data-act="ad-edit" data-id="${a.id}"><span>Edit</span><b>↗</b></button><button class="text-link" data-act="ad-del" data-id="${a.id}"><span>Hapus</span><b>×</b></button></td></tr>`; }).join("")}
      </tbody></table></div>
      <p class="demo-note">Perubahan di sini langsung berlaku di situs publik pada browser ini. Buka beranda, jurnal, atau salah satu artikel untuk melihat hasilnya.</p>
      ${isNew || e ? `
      <form class="contact-form admin-form" id="adForm" data-id="${e?.id || ""}">
        <div class="form-heading"><span>${e ? "EDIT IKLAN" : "IKLAN BARU"}</span></div>
        <div class="form-row"><label><span>Brand pengiklan</span><input name="sponsor" required value="${esc(e?.sponsor || "")}" /></label>
          <label><span>Posisi</span><select name="position">${AD_POSITIONS.map((p) => `<option value="${p.id}" ${p.id === (e?.position || "home") ? "selected" : ""}>${p.label}</option>`).join("")}</select></label></div>
        <label><span>Judul (Indonesia)</span><input name="hid" required value="${esc(e?.headline.id || "")}" /></label>
        <label><span>Judul (Inggris)</span><input name="hen" value="${esc(e?.headline.en || "")}" /></label>
        <div class="form-row"><label><span>Teks tombol</span><input name="cta" value="${esc(e?.cta.id || "Lihat")}" /></label><label><span>Tautan</span><input name="link" value="${esc(e?.link || "/contact")}" /></label></div>
        <div class="form-row"><label><span>Mulai tayang</span><input name="start" type="date" required value="${e?.start || today()}" /></label><label><span>Selesai</span><input name="end" type="date" required value="${e?.end || ""}" /></label></div>
        <div class="admin-actions"><button class="button button-gold" type="submit"><span>Simpan</span><b>✓</b></button><button class="text-link" type="button" data-act="ad-cancel"><span>Batal</span><b>×</b></button></div>
      </form>` : ""}`;
  },

  newsletter() {
    const subs = subscribers(), cs = [...campaigns()].reverse();
    const aud = (k: string) => audience(k).length;
    return `
      <div class="stats small">
        <div class="stat"><strong>${subs.filter((s) => s.notify).length}</strong><span>Opt-in email postingan baru</span></div>
        <div class="stat"><strong>${subs.filter((s) => TIER_RANK[s.tier] >= 2 && s.notify).length}</strong><span>Member berbayar opt-in</span></div>
        <div class="stat"><strong>${subs.filter((s) => !s.notify).length}</strong><span>Berhenti / tidak opt-in</span></div>
      </div>
      <div class="admin-cols">
        <form class="contact-form admin-form" id="nlForm">
          <div class="form-heading"><span>BUAT NEWSLETTER</span></div>
          <label><span>Penerima</span><select name="aud"><option value="all">Semua yang opt-in (${aud("all")})</option><option value="paid">Member Tier 2 ke atas (${aud("paid")})</option><option value="tier3">Tier 3 saja (${aud("tier3")})</option></select></label>
          <label><span>Subjek</span><input name="subject" required placeholder="Artikel baru: …" /></label>
          <label><span>Isi</span><textarea name="body" rows="7" required placeholder="Tulis isi email…"></textarea></label>
          <div class="admin-actions"><button class="button button-gold" type="submit"><span>Kirim (simulasi)</span><b>↗</b></button></div>
        </form>
        <div><h3>Riwayat pengiriman</h3><ul class="feed">${cs.map((c) => `<li><time>${fmtDate(c.date)}</time><strong>${esc(c.subject)}</strong><small>${esc(c.audience)} · ${c.recipients} penerima</small></li>`).join("")}</ul></div>
      </div>
      <div class="admin-bar"><h3>Daftar pelanggan (${subs.length})</h3></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>Email</th><th>Sumber</th><th>Paket</th><th>Email postingan baru</th><th>Sejak</th></tr></thead><tbody>
      ${[...subs].reverse().map((s) => `<tr><td>${esc(s.email)}${s.name ? `<small>${esc(s.name)}</small>` : ""}</td><td>${esc(s.source)}</td><td>${s.tier.replace("tier", "Tier ")}</td><td>${s.notify ? badge("paid", "Opt-in") : badge("cancelled", "Tidak")}</td><td>${fmtDate(s.date)}</td></tr>`).join("")}
      </tbody></table></div>`;
  },

  komentar() {
    const f = ui.commentFilter;
    const all = comments();
    const n = (s: string) => all.filter((c) => c.status === s).length;
    const list = all.filter((c) => c.status === f).reverse();
    return `
      <div class="admin-bar"><div class="filter-tabs">${[["pending", "Perlu ditinjau"], ["spam", "Spam"], ["approved", "Disetujui"]].map(([k, l]) => `<button class="${f === k ? "active" : ""}" data-act="c-filter" data-v="${k}">${l} (${n(k)})</button>`).join("")}</div></div>
      <p class="demo-note">Filter otomatis mendeteksi promosi judi online (mis. slot gacor, togel, maxwin), tautan mencurigakan, dan pola spam lain. Yang skornya tinggi langsung ditahan sebagai spam.</p>
      <div class="cm-list">${list.length ? list.map((c) => `
        <article class="cm-item"><header><strong>${esc(c.name)}</strong><span>pada “${esc(c.articleTitle)}” · ${fmtDate(c.date, true)}</span></header>
          <p>${esc(c.text)}</p>
          ${c.reasons.length ? `<small class="cm-reasons">Skor risiko ${c.score}. ${c.reasons.map(esc).join(" · ")}</small>` : ""}
          <div class="admin-actions">
            ${c.status !== "approved" ? `<button class="text-link" data-act="c-set" data-id="${c.id}" data-v="approved"><span>Setujui</span><b>✓</b></button>` : ""}
            ${c.status !== "spam" ? `<button class="text-link" data-act="c-set" data-id="${c.id}" data-v="spam"><span>Tandai spam</span><b>⚑</b></button>` : ""}
            <button class="text-link" data-act="c-del" data-id="${c.id}"><span>Hapus</span><b>×</b></button>
          </div></article>`).join("") : `<p class="comment-empty">Tidak ada komentar di kategori ini.</p>`}</div>`;
  },
};

function audience(k: string) {
  return subscribers().filter((s) => s.notify && (k === "all" || (k === "paid" && TIER_RANK[s.tier] >= 2) || (k === "tier3" && s.tier === "tier3")));
}

/* ---------- Render ---------- */
function render() {
  $("#adminTabs")!.innerHTML = TABS.map(([k, l]) => `<button class="${k === tab ? "active" : ""}" data-tab="${k}" role="tab" aria-selected="${k === tab}">${l}</button>`).join("");
  root.innerHTML = views[tab]();
  root.dataset.view = tab;
  bindCounters();
}
function bindCounters() {
  const form = $<HTMLFormElement>("#artForm");
  if (!form) return;
  const upd = () => {
    $$("[data-count]", form).forEach((el) => {
      const inp = form.elements.namedItem(el.dataset.count!) as HTMLInputElement;
      const max = Number(el.dataset.max);
      el.textContent = `${inp.value.length}/${max}`;
      el.classList.toggle("over", inp.value.length > max);
    });
    $("[data-serp-title]", form)!.textContent = (form.elements.namedItem("metaTitle") as HTMLInputElement).value || (form.elements.namedItem("title") as HTMLInputElement).value;
    $("[data-serp-desc]", form)!.textContent = (form.elements.namedItem("metaDesc") as HTMLInputElement).value;
  };
  form.addEventListener("input", upd); upd();
}
const go = (t: string) => { tab = t; location.hash = t; render(); window.scrollTo({ top: ($("#adminTabs")!.getBoundingClientRect().top + scrollY) - 110, behavior: "smooth" }); };

/* ---------- AI (simulasi) ---------- */
const SAMPLES: Record<string, { title: string; standfirst: string; body: string; tags: string }> = {
  golden: {
    title: "Memahami karakter cahaya di jam emas",
    standfirst: "Mengapa cahaya satu jam setelah matahari terbit dan satu jam sebelum terbenam terasa berbeda, dan cara memanfaatkannya.",
    body: "Cahaya adalah elemen paling mendasar dalam fotografi. Sebelum membahas sensor atau ketajaman lensa, kemampuan membaca kualitas cahaya sudah menentukan separuh hasil foto.\n\nPada jam emas, matahari yang rendah membuat sinar menembus atmosfer lebih tebal. Hasilnya cahaya yang lebih lembut, warna lebih hangat, dan transisi terang-gelap yang halus.\n\nGunakan cahaya samping untuk menonjolkan tekstur, dan cahaya belakang untuk membuat rim light di tepi subjek.\n\nLatihan: pilih satu subjek yang sama, lalu potret pada pukul 10.00, 16.00, dan satu jam sebelum matahari terbenam. Bandingkan ketiganya.",
    tags: "cahaya, golden hour",
  },
  street: {
    title: "Tiga kebiasaan yang membuat foto jalanan lebih hidup",
    standfirst: "Catatan dari video tentang cara membaca adegan, bersabar, dan memilih bingkai di keramaian.",
    body: "Foto jalanan yang kuat jarang lahir dari keberuntungan. Ia lahir dari kebiasaan yang diulang.\n\nPertama, pilih panggung lebih dulu, bukan subjek. Cari latar dengan cahaya dan garis yang menarik, lalu tunggu orang melintas.\n\nKedua, bekerja dengan satu panjang fokal. Langkah kaki menggantikan zoom dan melatih intuisi jarak.\n\nKetiga, tinjau hasil dengan jujur. Pilih satu foto terbaik dari satu sesi, bukan sepuluh yang lumayan.\n\nLatihan: habiskan 30 menit di satu sudut jalan dan hanya ambil foto saat ada tiga lapisan visual dalam bingkai.",
    tags: "street, komposisi",
  },
  lens: {
    title: "Memilih lensa pertama: apa yang sebenarnya perlu dipertimbangkan",
    standfirst: "Rangkuman video tentang panjang fokal, bukaan, dan cara menyesuaikan lensa dengan jenis foto yang Anda sukai.",
    body: "Pertanyaan yang paling sering muncul adalah lensa apa yang sebaiknya dibeli lebih dulu. Jawabannya bergantung pada foto yang ingin dibuat, bukan pada spesifikasi tertinggi.\n\nLensa 35mm dan 50mm cocok untuk dokumenter dan potret lingkungan. Lensa lebar membantu arsitektur dan lanskap. Lensa tele membantu memisahkan subjek dari latar.\n\nBukaan besar berguna di cahaya redup, tetapi menuntut ketepatan fokus. Untuk pemula, bukaan f/1.8 sudah lebih dari cukup.\n\nLatihan: pinjam atau sewa satu lensa selama seminggu sebelum memutuskan membeli.",
    tags: "lensa, kamera",
  },
};
function ytId(url: string) { const m = url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : null; }
function runAi(url: string, key?: string) {
  const id = ytId(url);
  if (!id && !key) { say("Tautan YouTube tidak dikenali."); return; }
  const steps = $$("#aiSteps li"); const box = $("#aiSteps")!; box.hidden = false;
  steps.forEach((s) => s.classList.remove("done", "now"));
  let i = 0;
  const tick = () => {
    steps.forEach((s, n) => { s.classList.toggle("done", n < i); s.classList.toggle("now", n === i); });
    if (i >= steps.length) {
      const pick = key || (["golden", "street", "lens"] as const)[[...(id || "a")].reduce((n, c) => n + c.charCodeAt(0), 0) % 3];
      ui.draft = { ...SAMPLES[pick], url };
      render(); say("Draft selesai. Periksa dan edit sebelum disimpan."); $("#draftForm")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    i++; window.setTimeout(tick, 700);
  };
  tick();
}

/* ---------- Aksi ---------- */
root.addEventListener("click", (ev) => {
  const t = (ev.target as HTMLElement).closest<HTMLElement>("[data-act],[data-go]"); if (!t) return;
  if (t.dataset.go) { ev.preventDefault(); go(t.dataset.go); return; }
  const a = t.dataset.act!, id = t.dataset.id!, v = t.dataset.v!;
  switch (a) {
    case "reset": if (confirm("Hapus semua data demo di browser ini dan isi ulang dengan data contoh?")) { resetDemo(); location.reload(); } break;
    case "art-new": ui.editing = "__new"; render(); $("#artForm")?.scrollIntoView({ behavior: "smooth", block: "center" }); break;
    case "art-edit": ui.editing = id; render(); $("#artForm")?.scrollIntoView({ behavior: "smooth", block: "center" }); break;
    case "art-cancel": ui.editing = null; render(); break;
    case "tx-del": { const tx = taxonomy(); (tx as any)[t.dataset.k!] = (tx as any)[t.dataset.k!].filter((x: string) => x !== t.dataset.v); save("taxonomy", tx); render(); break; }
    case "ai-sample": { const url = ({ golden: "https://www.youtube.com/watch?v=goldenHour1", street: "https://www.youtube.com/watch?v=streetPhoto1", lens: "https://www.youtube.com/watch?v=pilihLensa1" } as any)[v]; (root.querySelector<HTMLInputElement>('#aiForm [name="url"]')!).value = url; runAi(url, v); break; }
    case "m-filter": ui.memberFilter = v; render(); break;
    case "m-toggle": { const l = members(); const m = l.find((x) => x.id === id)!; m.status = m.status === "suspended" ? "active" : "suspended"; save("members", l); render(); say(m.status === "suspended" ? "Anggota ditangguhkan. Aksesnya kembali ke Tier 1." : "Anggota diaktifkan."); break; }
    case "ad-new": ui.adEdit = "new"; render(); $("#adForm")?.scrollIntoView({ behavior: "smooth", block: "center" }); break;
    case "ad-edit": ui.adEdit = id; render(); $("#adForm")?.scrollIntoView({ behavior: "smooth", block: "center" }); break;
    case "ad-cancel": ui.adEdit = null; render(); break;
    case "ad-toggle": { const l = ads(); const x = l.find((y) => y.id === id)!; x.active = !x.active; save("ads", l); render(); break; }
    case "ad-del": if (confirm("Hapus iklan ini?")) { save("ads", ads().filter((y) => y.id !== id)); render(); } break;
    case "c-filter": ui.commentFilter = v; render(); break;
    case "c-set": { const l = comments(); const c = l.find((x) => x.id === id)!; c.status = v as any; save("comments", l); render(); say(v === "approved" ? "Komentar disetujui dan tampil di artikel." : "Komentar ditandai spam."); break; }
    case "c-del": save("comments", comments().filter((x) => x.id !== id)); render(); break;
  }
});
$("#adminTabs")!.addEventListener("click", (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>("[data-tab]"); if (b) go(b.dataset.tab!); });

root.addEventListener("change", (ev) => {
  const t = ev.target as HTMLInputElement & HTMLSelectElement; const a = t.dataset?.act; if (!a) return; const id = t.dataset.id!;
  if (a === "m-tier") { const l = members(); const m = l.find((x) => x.id === id)!; m.tier = t.value as TierId; const p = TIERS.find((x) => x.id === m.tier)!.price; m.expires = p ? m.expires || new Date(Date.now() + 30 * 864e5).toISOString() : null; save("members", l); render(); say("Paket anggota diubah."); }
  if (a === "o-status") { const l = orders(); l.find((x) => x.id === id)!.status = t.value as any; save("orders", l); render(); say("Status pesanan diperbarui."); }
  if (a === "b-status") { const l = bookings(); l.find((x) => x.id === id)!.status = t.value as any; save("bookings", l); render(); say("Status booking diperbarui."); }
  if (a === "q-set") { const q = classQuota(); q[t.dataset.k!] = Math.max(1, Number(t.value) || 1); save("classQuota", q); render(); say("Kuota diperbarui."); }
  if (a === "ad-pos" || a === "ad-start" || a === "ad-end") { const l = ads(); const x = l.find((y) => y.id === id)!; if (a === "ad-pos") x.position = t.value; if (a === "ad-start") x.start = t.value; if (a === "ad-end") x.end = t.value; save("ads", l); render(); }
  if (a === "ad-interval") { save("adSettings", { interval: Math.min(30, Math.max(3, Number(t.value) || 6)) }); say("Interval rotasi disimpan."); }
});

root.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const f = ev.target as HTMLFormElement; const fd = new FormData(f);
  if (f.id === "artForm") {
    const title = String(fd.get("title")).trim(); if (!title) return;
    const slug = f.dataset.slug || slugify(title);
    const prev = allArticles().find((a) => a.slug === slug);
    const meta: ArticleMeta = { slug, title, category: String(fd.get("category")), author: String(fd.get("author")), tags: String(fd.get("tags")).split(",").map((s) => s.trim()).filter(Boolean), access: String(fd.get("access")) as TierId, status: String(fd.get("status")) as any, metaTitle: String(fd.get("metaTitle")), metaDesc: String(fd.get("metaDesc")), updated: today(), source: prev?.source };
    const ov = articleMeta(); ov[slug] = meta; save("articleMeta", ov);
    const tx = taxonomy(); meta.tags.forEach((t) => { if (!tx.tags.includes(t)) tx.tags.push(t); }); save("taxonomy", tx);
    ui.editing = null; render(); say("Artikel disimpan.");
  }
  if (f.dataset.tx) { const k = f.dataset.tx as "categories" | "authors" | "tags"; const val = (f.querySelector("input") as HTMLInputElement).value.trim(); const tx = taxonomy(); if (val && !tx[k].includes(val)) tx[k].push(val); save("taxonomy", tx); render(); }
  if (f.id === "aiForm") runAi(String(fd.get("url")));
  if (f.id === "draftForm" && ui.draft) {
    const title = String(fd.get("title")); const slug = slugify(title); const tx = taxonomy();
    const meta: ArticleMeta = { slug, title, category: tx.categories[0], author: tx.authors[0], tags: String(fd.get("tags")).split(",").map((s) => s.trim()).filter(Boolean), access: "tier1", status: "draft", metaTitle: title + " — Infofotografi", metaDesc: String(fd.get("standfirst")), updated: today(), source: ui.draft.url };
    const ov = articleMeta(); ov[slug] = meta; save("articleMeta", ov); ui.draft = null; tab = "artikel"; location.hash = tab; render(); say("Draft tersimpan di daftar artikel dengan status Draft.");
  }
  if (f.id === "sessForm") { const ex = extraSessions(); const c = String(fd.get("cls")); (ex[c] ||= []).push({ id: uid("s"), date: String(fd.get("date")), time: String(fd.get("time")) || "09.00", seats: Math.max(1, Number(fd.get("seats")) || 6) }); save("extraSessions", ex); render(); say("Sesi ditambahkan. Langsung tampil di halaman Kelas."); }
  if (f.id === "adForm") {
    const l = ads(); const id = f.dataset.id;
    const base: Ad = id ? l.find((x) => x.id === id)! : { id: uid("ad"), sponsor: "", headline: { id: "", en: "" }, text: { id: "Contoh iklan.", en: "Sample ad." }, cta: { id: "", en: "" }, link: "/contact", position: "home", start: "", end: "", active: true, tone: "gold" };
    Object.assign(base, { sponsor: String(fd.get("sponsor")), position: String(fd.get("position")), start: String(fd.get("start")), end: String(fd.get("end")), link: String(fd.get("link")) || "/contact", headline: { id: String(fd.get("hid")), en: String(fd.get("hen")) || String(fd.get("hid")) }, cta: { id: String(fd.get("cta")), en: String(fd.get("cta")) } });
    if (!id) { base.tone = (["gold", "olive", "rust"] as const)[l.length % 3]; l.push(base); }
    save("ads", l); ui.adEdit = null; render(); say("Iklan disimpan.");
  }
  if (f.id === "nlForm") { const n = audience(String(fd.get("aud"))).length; const label = { all: "Semua yang opt-in", paid: "Tier 2 ke atas", tier3: "Tier 3" }[String(fd.get("aud"))] as string; save("campaigns", [...campaigns(), { id: uid("n"), subject: String(fd.get("subject")), audience: label, recipients: n, date: new Date().toISOString() }]); render(); say(`Newsletter dikirim ke ${n} penerima (simulasi).`); }
});

window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (TABS.some((t) => t[0] === h) && h !== tab) { tab = h; render(); } });
void load; void dayStr; void checkSpam;
render();
