/* =====================================================================
   KODE PROGRAM WEBSITE (tidak perlu diubah)
   Data yang bisa diubah ada di assets/data.js.
   Setiap bagian hanya berjalan bila elemennya ada di halaman tersebut.
   ===================================================================== */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const isEmpty = v => v == null || String(v).trim() === "";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = id => `<svg aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;
  const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CFG = typeof CONFIG === "object" && CONFIG ? CONFIG : {};
  const DATA_KALENDER = typeof KALENDER !== "undefined" && Array.isArray(KALENDER) ? KALENDER : [];
  const PURA = Array.isArray(CFG.direktori) ? CFG.direktori : [];
  const puraById = id => PURA.find(p => p.id === id);
  const mapsSearch = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);

  /* ---------- Tautan lama (versi satu halaman) diarahkan ke halaman baru ---------- */
  const HALAMAN_LAMA = { tentang: "tentang.html", sejarah: "sejarah.html", panduan: "panduan.html", direktori: "direktori.html", kalender: "kalender.html", kontak: "lokasi.html", lokasi: "lokasi.html", rencana: "lokasi.html#rencana" };
  const hashLama = location.hash.slice(1);
  if (Object.prototype.hasOwnProperty.call(HALAMAN_LAMA, hashLama) && !document.getElementById(hashLama)) {
    location.replace(HALAMAN_LAMA[hashLama]);
    return;
  }

  const tahun = $("#tahun");
  if (tahun) tahun.textContent = new Date().getFullYear();

  if (!isEmpty(CFG.fotoHero)) {
    $$(".hero, .page-hero").forEach(el => {
      el.classList.add("has-photo");
      el.style.backgroundImage = `linear-gradient(160deg,rgba(74,17,25,.92),rgba(122,31,43,.78) 55%,rgba(143,58,29,.7)),url("${encodeURI(CFG.fotoHero)}")`;
    });
  }

  /* ---------- Data kalender (dipakai di beranda, kalender, dan formulir) ---------- */
  const JENIS = {
    "hari-raya": { label: "Hari Raya", warna: "#7a1f2b" },
    "purnama":   { label: "Purnama",   warna: "#a8530c" },
    "tilem":     { label: "Tilem",     warna: "#3d3a5c" },
    "kegiatan":  { label: "Kegiatan Pura", warna: "#2f6b3a" }
  };
  const fBulan = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" });
  const fHari = new Intl.DateTimeFormat("id-ID", { weekday: "short" });
  const fBlnPendek = new Intl.DateTimeFormat("id-ID", { month: "short" });
  const fPanjang = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const parseTgl = s => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || "").trim());
    if (!m) return null;
    const d = new Date(+m[1], +m[2] - 1, +m[3]);
    return isNaN(d) ? null : d;
  };
  const hariIni = new Date(); hariIni.setHours(0, 0, 0, 0);
  const AGENDA = DATA_KALENDER
    .map((e, i) => ({ ...e, _d: parseTgl(e.tanggal), _i: i }))
    .filter(e => { if (!e._d) console.warn("Tanggal tidak valid pada KALENDER baris", e._i + 1, e.tanggal); return e._d; })
    .sort((a, b) => a._d - b._d || a._i - b._i);
  const kunciBulan = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  const judulBulan = k => { const [y, m] = k.split("-"); return fBulan.format(new Date(+y, +m - 1, 1)); };

  /* ---------- Kontak (dipakai di halaman lokasi dan footer) ---------- */
  const C = CFG.kontak || {};
  const qPeta = C.petaKataKunci || "Pura Agung Giri Natha Semarang";
  const waNomor = String(C.whatsapp || "").replace(/\D/g, "").replace(/^0/, "62");
  const waLink = teks => `https://wa.me/${waNomor}?text=${encodeURIComponent(teks)}`;
  const ig = String(C.instagram || "").replace(/^@/, "").trim();
  const igUrl = ig ? `https://www.instagram.com/${encodeURIComponent(ig)}/` : "";
  const email = String(C.email || "").trim();
  const arah = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(qPeta);

  /* ---------- Direktori pura ---------- */
  function initDirektori() {
    const renderPura = q => {
      const kata = (q || "").toLowerCase().trim();
      const hasil = PURA.filter(p => !kata || [p.nama, p.alamat, p.kegiatan, p.keterangan].some(x => String(x || "").toLowerCase().includes(kata)));
      $("#daftar-pura").innerHTML = hasil.length ? hasil.map(p => `
        <article class="card pura-card${p.utama ? " utama" : ""}">
          ${!isEmpty(p.foto) ? `<figure class="media"><img src="${esc(p.foto)}" alt="${esc("Foto " + p.nama)}" width="1200" height="800" loading="lazy" decoding="async" onerror="this.parentNode.remove()"></figure>` : ""}
          ${p.utama ? `<span class="tag">Pura terbesar di Kota Semarang</span>` : ""}
          <h2>${esc(p.nama)}</h2>
          <dl>
            ${!isEmpty(p.alamat) ? `<div><dt>Alamat</dt><dd>${esc(p.alamat)}</dd></div>` : ""}
            ${!isEmpty(p.kegiatan) ? `<div><dt>Kegiatan utama</dt><dd>${esc(p.kegiatan)}</dd></div>` : ""}
            ${!isEmpty(p.keterangan) ? `<div><dt>Keterangan</dt><dd>${esc(p.keterangan)}</dd></div>` : ""}
          </dl>
          <div class="actions">
            <a class="btn btn-maroon btn-sm" href="${mapsSearch(p.kataKunciPeta || (p.nama + " Semarang"))}" target="_blank" rel="noopener noreferrer">${icon("i-pin")}Buka di Google Maps<span class="visually-hidden"> — ${esc(p.nama)} (tab baru)</span></a>
            ${!isEmpty(p.situs) ? `<a class="btn btn-outline btn-sm" href="${esc(p.situs)}" target="_blank" rel="noopener noreferrer">${icon("i-globe")}Situs web<span class="visually-hidden"> ${esc(p.nama)} (tab baru)</span></a>` : ""}
          </div>
        </article>`).join("") : `<p class="empty">Tidak ada pura yang sesuai dengan kata kunci “${esc(q)}”. Silakan coba kata kunci lain.</p>`;
      $("#jumlah-pura").textContent = kata ? `${hasil.length} dari ${PURA.length} pura ditemukan` : `${PURA.length} pura di Kota Semarang`;
    };
    renderPura("");
    let tCari;
    $("#cari-pura").addEventListener("input", e => { clearTimeout(tCari); tCari = setTimeout(() => renderPura(e.target.value), 120); });
  }

  /* ---------- Kalender ---------- */
  function initKalender() {
    const jenisAda = Object.keys(JENIS).filter(k => AGENDA.some(e => e.jenis === k));
    $("#filter-jenis").innerHTML = [`<label class="chip"><input type="radio" name="jenis" value="semua" checked><span>Semua</span></label>`]
      .concat(jenisAda.map(k => `<label class="chip"><input type="radio" name="jenis" value="${k}"><span><i style="background:${JENIS[k].warna}" aria-hidden="true"></i>${JENIS[k].label}</span></label>`)).join("");
    $("#legenda").innerHTML = jenisAda.map(k => `<span><i style="background:${JENIS[k].warna}" aria-hidden="true"></i>${JENIS[k].label}</span>`).join("");

    // Filter pura hanya tampil bila ada agenda khusus pura tertentu.
    const adaAgendaPura = AGENDA.some(e => e.pura && e.pura !== "semua");
    if (adaAgendaPura) {
      $("#wrap-filter-pura").hidden = false;
      $("#cal-controls").classList.add("with-pura");
      $("#filter-pura").innerHTML = `<option value="semua">Semua pura</option>` + PURA.map(p => `<option value="${esc(p.id)}">${esc(p.nama)}</option>`).join("");
    }

    const isiPilihanBulan = () => {
      const lewat = $("#tampil-lewat").checked;
      const sekarang = kunciBulan(hariIni);
      const bulan = [...new Set(AGENDA.map(e => kunciBulan(e._d)))].filter(k => lewat || k >= sekarang);
      const sel = $("#filter-bulan"), lama = sel.value;
      sel.innerHTML = `<option value="semua">${lewat ? "Semua bulan" : "Semua bulan mendatang"}</option>` + bulan.map(k => `<option value="${k}">${judulBulan(k)}</option>`).join("");
      sel.value = bulan.includes(lama) ? lama : "semua";
    };

    const icsFile = e => {
      const d = e._d, n = new Date(d); n.setDate(n.getDate() + 1);
      const ymd = x => `${x.getFullYear()}${String(x.getMonth() + 1).padStart(2, "0")}${String(x.getDate()).padStart(2, "0")}`;
      const t = s => String(s || "").replace(/[\\;,]/g, m => "\\" + m).replace(/\n/g, "\\n");
      const p = puraById(e.pura);
      const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Pura Agung Giri Natha//Kalender//ID", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
        `UID:${ymd(d)}-${e._i}@puragirinatha`, `DTSTAMP:${ymd(new Date())}T000000Z`, `DTSTART;VALUE=DATE:${ymd(d)}`, `DTEND;VALUE=DATE:${ymd(n)}`,
        `SUMMARY:${t(e.judul)}`, `DESCRIPTION:${t([e.waktu, e.keterangan].filter(Boolean).join(" — "))}`,
        `LOCATION:${t(p ? p.nama + ", Semarang" : "Pura Agung Giri Natha, Semarang")}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
      a.download = `${e.tanggal}-${String(e.judul).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "agenda"}.ics`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };

    const renderKalender = () => {
      const jenis = ($("input[name=jenis]:checked") || {}).value || "semua";
      const pura = adaAgendaPura ? $("#filter-pura").value : "semua";
      const bulan = $("#filter-bulan").value;
      const lewat = $("#tampil-lewat").checked;
      const list = AGENDA.filter(e =>
        (jenis === "semua" || e.jenis === jenis) &&
        (pura === "semua" || e.pura === pura || e.pura === "semua") &&
        (bulan === "semua" || kunciBulan(e._d) === bulan) &&
        (lewat || e._d >= hariIni));
      const grup = new Map();
      list.forEach(e => { const k = kunciBulan(e._d); if (!grup.has(k)) grup.set(k, []); grup.get(k).push(e); });
      const halamanIni = location.href.split("#")[0];

      $("#daftar-agenda").innerHTML = list.length ? [...grup].map(([k, items]) => `
        <section class="cal-month" aria-label="${judulBulan(k)}">
          <h2>${judulBulan(k)}<small>${items.length} agenda</small></h2>
          <ul class="events">${items.map(e => {
            const j = JENIS[e.jenis] || { label: e.jenis || "Agenda", warna: "#c9a227" };
            const p = e.pura === "semua" ? "Semua pura" : (puraById(e.pura) || {}).nama || e.pura;
            const lalu = e._d < hariIni, kini = +e._d === +hariIni;
            const share = `https://wa.me/?text=${encodeURIComponent(`${e.judul} — ${fPanjang.format(e._d)}. Info: ${halamanIni}`)}`;
            return `<li class="event${lalu ? " past" : ""}${kini ? " today" : ""}" style="--c:${j.warna}">
              <div class="date-box" aria-hidden="true"><span>${fHari.format(e._d)}</span><b>${e._d.getDate()}</b><span>${fBlnPendek.format(e._d)}</span></div>
              <div>
                <h3>${esc(e.judul)}</h3>
                <p class="visually-hidden">${fPanjang.format(e._d)}</p>
                <div class="meta">
                  <span class="badge type">${esc(j.label)}</span>
                  <span class="badge">${esc(p)}</span>
                  ${kini ? `<span class="badge" style="background:var(--gold-soft)">Hari ini</span>` : ""}
                  ${lalu ? `<span class="badge">Sudah lewat</span>` : ""}
                </div>
                ${!isEmpty(e.waktu) ? `<p>Pukul ${esc(e.waktu)}</p>` : ""}
                ${!isEmpty(e.keterangan) ? `<p>${esc(e.keterangan)}</p>` : ""}
                <div class="ev-actions">
                  ${!lalu ? `<button type="button" data-ics="${e._i}">Simpan ke kalender ponsel</button>` : ""}
                  <a href="${share}" target="_blank" rel="noopener noreferrer">Bagikan melalui WhatsApp<span class="visually-hidden"> (tab baru)</span></a>
                </div>
              </div>
            </li>`; }).join("")}</ul></section>`).join("")
        : `<p class="empty">Tidak ada agenda untuk pilihan ini. Silakan ubah jenis atau bulan${lewat ? "" : ", atau centang “Tampilkan agenda yang sudah lewat”"}.</p>`;
      $("#jumlah-agenda").textContent = `${list.length} agenda ditampilkan`;
    };

    $("#filter-jenis").addEventListener("change", renderKalender);
    $("#filter-pura").addEventListener("change", renderKalender);
    $("#filter-bulan").addEventListener("change", renderKalender);
    $("#tampil-lewat").addEventListener("change", () => { isiPilihanBulan(); renderKalender(); });
    $("#daftar-agenda").addEventListener("click", e => {
      const b = e.target.closest("[data-ics]");
      if (b) icsFile(AGENDA.find(x => x._i === +b.dataset.ics));
    });
    isiPilihanBulan();
    renderKalender();
  }

  /* ---------- Agenda terdekat (beranda) ---------- */
  function initAgendaTerdekat() {
    const boxNext = $("#agenda-terdekat");
    const berikut = AGENDA.find(e => e._d >= hariIni && e.jenis !== "kegiatan") || AGENDA.find(e => e._d >= hariIni);
    if (!berikut) { boxNext.hidden = true; return; }
    const selisih = Math.round((berikut._d - hariIni) / 864e5);
    boxNext.innerHTML = `<p class="label">Agenda terdekat</p>
      <p class="title">${esc(berikut.judul)}</p>
      <p class="meta">${fPanjang.format(berikut._d)} · ${selisih === 0 ? "hari ini" : selisih === 1 ? "besok" : selisih + " hari lagi"}</p>
      <p class="meta"><a href="kalender.html">Lihat seluruh kalender →</a></p>`;
  }

  /* ---------- Lokasi & kontak ---------- */
  function initLokasi() {
    $("#peta").innerHTML = `<iframe src="https://maps.google.com/maps?q=${encodeURIComponent(qPeta)}&z=16&output=embed" title="Peta lokasi Pura Agung Giri Natha di Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
    const item = (ic, judul, isi) => `<li><span class="icon-badge" aria-hidden="true">${icon(ic)}</span><div><b>${judul}</b><span>${isi}</span></div></li>`;
    $("#daftar-kontak").innerHTML = [
      item("i-pin", "Alamat", esc(C.alamat)),
      item("i-route", "Akses", "Dari area bawah, pengunjung berjalan menanjak sekitar 300 meter menuju pura. Lokasi tidak jauh dari Lawang Sewu."),
      item("i-info", "Informasi di lokasi", "Silakan menghubungi petugas di pos jaga atau pengurus pura di area Madya Mandala."),
      waNomor ? item("i-wa", "WhatsApp", esc(C.whatsappTampil || C.whatsapp)) : "",
      ig ? item("i-ig", "Instagram", "@" + esc(ig)) : "",
      email ? item("i-mail", "Email", esc(email)) : ""
    ].join("");

    const btn = (href, cls, ic, label, baru) => `<a class="btn ${cls}" href="${esc(href)}"${baru ? ` target="_blank" rel="noopener noreferrer"` : ""}>${icon(ic)}${label}${baru ? `<span class="visually-hidden"> (tab baru)</span>` : ""}</a>`;
    $("#tombol-kontak").innerHTML = [
      btn(arah, "btn-maroon", "i-route", "Petunjuk Arah", true),
      btn(mapsSearch(qPeta), "btn-outline", "i-pin", "Buka di Google Maps", true),
      waNomor ? btn(waLink("Om Swastyastu, saya ingin bertanya tentang Pura Agung Giri Natha."), "btn-outline", "i-wa", "WhatsApp", true) : "",
      ig ? btn(igUrl, "btn-outline", "i-ig", "Instagram", true) : "",
      email ? btn("mailto:" + email, "btn-outline", "i-mail", "Email", false) : ""
    ].join("");
  }

  function initFooterKontak() {
    $("#footer-kontak").innerHTML = [
      `<li><a href="${esc(arah)}" target="_blank" rel="noopener noreferrer">Petunjuk arah</a></li>`,
      `<li><a href="kalender.html">Kalender hari raya</a></li>`,
      waNomor ? `<li><a href="${esc(waLink("Om Swastyastu"))}" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>` : "",
      ig ? `<li><a href="${esc(igUrl)}" target="_blank" rel="noopener noreferrer">Instagram @${esc(ig)}</a></li>` : "",
      email ? `<li><a href="mailto:${esc(email)}">${esc(email)}</a></li>` : ""
    ].join("");
  }

  /* ---------- Formulir kunjungan (hanya bila nomor WhatsApp diisi) ---------- */
  function initFormKunjungan() {
    const form = $("#rencana"), tglInput = $("#f-tanggal");
    form.hidden = false;
    const ymdLocal = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    tglInput.min = ymdLocal(hariIni);
    form.addEventListener("submit", ev => {
      ev.preventDefault();
      const msg = $("#form-msg"), nama = $("#f-nama"), jml = $("#f-jumlah");
      [nama, tglInput, jml].forEach(i => i.removeAttribute("aria-invalid"));
      msg.className = "form-msg err";
      if (!nama.value.trim()) { nama.setAttribute("aria-invalid", "true"); msg.textContent = "Mohon isi nama Anda."; nama.focus(); return; }
      const tgl = parseTgl(tglInput.value);
      if (!tgl) { tglInput.setAttribute("aria-invalid", "true"); msg.textContent = "Mohon pilih rencana tanggal kunjungan."; tglInput.focus(); return; }
      if (tgl < hariIni) { tglInput.setAttribute("aria-invalid", "true"); msg.textContent = "Tanggal kunjungan tidak boleh sebelum hari ini."; tglInput.focus(); return; }
      const n = parseInt(jml.value, 10);
      if (jml.value && (!(n >= 1) || n > 1000)) { jml.setAttribute("aria-invalid", "true"); msg.textContent = "Jumlah orang harus antara 1 dan 1000."; jml.focus(); return; }
      const bentrok = AGENDA.filter(e => +e._d === +tgl && e.jenis !== "kegiatan");
      const teks = [
        "Om Swastyastu, saya ingin merencanakan kunjungan ke Pura Agung Giri Natha.",
        `Nama: ${nama.value.trim()}`, `Tanggal: ${fPanjang.format(tgl)}`, `Jumlah orang: ${n || 1}`,
        `Keperluan: ${$("#f-keperluan").value}`,
        $("#f-pesan").value.trim() ? `Pesan: ${$("#f-pesan").value.trim()}` : "",
        "Terima kasih."
      ].filter(Boolean).join("\n");
      window.open(waLink(teks), "_blank", "noopener");
      msg.className = "form-msg ok";
      msg.textContent = "WhatsApp telah dibuka di tab baru. Silakan tekan kirim untuk menghubungi pengurus." +
        (bentrok.length ? ` Catatan: tanggal tersebut bertepatan dengan ${bentrok.map(e => e.judul).join(", ")}.` : "");
    });
  }

  /* ---------- Navigasi ---------- */
  function initNavigasi() {
    const toggle = $(".nav-toggle"), menu = $("#menu-utama");
    const setMenu = open => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
      menu.classList.toggle("open", open);
      $(".ic-open", toggle).style.display = open ? "none" : "";
      $(".ic-close", toggle).style.display = open ? "" : "none";
    };
    toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); toggle.focus(); } });
    document.addEventListener("click", e => { if (menu.classList.contains("open") && !e.target.closest(".nav")) setMenu(false); });
    const mq = matchMedia("(min-width:1024px)");
    if (mq.addEventListener) mq.addEventListener("change", ev => { if (ev.matches) setMenu(false); });
  }

  function initKeAtas() {
    const header = $(".site-header"), keAtas = $("#ke-atas");
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("scrolled", y > 8);
      keAtas.classList.toggle("show", y > 700);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    keAtas.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" });
      $(".brand").focus({ preventScroll: true });
    });
  }

  /* ---------- Animasi muncul saat digulir ---------- */
  function initReveal() {
    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window && !reduceMotion()) {
      const ro = new IntersectionObserver((entries, obs) => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      reveals.forEach(el => ro.observe(el));
    } else {
      reveals.forEach(el => el.classList.add("in"));
    }
  }

  if ($("#daftar-pura")) initDirektori();
  if ($("#daftar-agenda")) initKalender();
  if ($("#agenda-terdekat")) initAgendaTerdekat();
  if ($("#peta")) initLokasi();
  if ($("#footer-kontak")) initFooterKontak();
  if ($("#rencana") && waNomor) initFormKunjungan();
  if ($(".nav-toggle")) initNavigasi();
  if ($("#ke-atas")) initKeAtas();
  initReveal();
})();
