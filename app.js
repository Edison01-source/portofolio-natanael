/* ==========================================================================
   Natanael Wongkar — Portfolio Interactivity
   ========================================================================== */

(() => {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));

  /* ---------- Sticky header state ---------- */
  const syncHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  /* ---------- Mobile navigation toggle ---------- */
  const closeNav = () => {
    siteNav?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  };

  menuToggle?.addEventListener("click", () => {
    const open = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNav();
    }
  });

  /* ---------- Active section highlight ---------- */
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const syncActiveNav = () => {
    if (!sections.length) return;
    const offset = (header?.offsetHeight || 72) + 120;
    let currentId = "";
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= offset) {
        currentId = `#${section.id}`;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle(
        "is-active",
        link.getAttribute("href") === currentId && !link.classList.contains("nav-cta")
      );
    });
  };
  syncActiveNav();
  window.addEventListener("scroll", syncActiveNav, { passive: true });

  /* ---------- Scroll reveal ---------- */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Experience filter tabs ---------- */
  const expButtons = Array.from(document.querySelectorAll("[data-exp-filter]"));
  const expRows = Array.from(document.querySelectorAll("[data-exp-cat]"));

  expButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.expFilter;
      expButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      expRows.forEach((row) => {
        const show = target === "all" || row.dataset.expCat === target;
        row.classList.toggle("is-hidden", !show);
        if (show) row.classList.add("is-visible");
      });
    });
  });

  /* ---------- Gallery filter tabs ---------- */
  const galleryGrid = document.getElementById("gallery-grid");
  const galleryButtons = Array.from(document.querySelectorAll("[data-gallery-filter]"));
  const galleryCards = Array.from(document.querySelectorAll("[data-gallery-cat]"));

  galleryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.galleryFilter;
      if (galleryGrid) galleryGrid.dataset.activeFilter = target;
      galleryButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      galleryCards.forEach((card) => {
        const show = target === "all" || card.dataset.galleryCat === target;
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("is-visible");
      });
    });
  });

  /* ---------- Research detail modal ---------- */
  const RESEARCH_DATA = {
    pgeo: {
      ticker: "IDX: PGEO",
      title: "PT Pertamina Geothermal Energy Tbk",
      meta: "Equity Research Competition (ERC) 2026 · FEB Universitas Negeri Malang · Finalis Peringkat ke-9 · Tim DNSWin",
      requestLabel: "PGEO (PT Pertamina Geothermal Energy Tbk)",
      stats: [
        { label: "Rekomendasi", value: "BUY" },
        { label: "Target Price (12B)", value: "Rp1.506 (+49,90%)" },
        { label: "ESG Risk Rating", value: "7,1 (Top 50 Global)" },
      ],
      thesis:
        "Kami merekomendasikan BUY untuk PGEO dengan target harga Rp1.506 dari harga penutupan Rp1.005 (26 Agustus 2026) menggunakan blended valuation: DCF-FCFF (70%), Dividend Discount Model (15%), dan Relative to Industry (15%).",
      sections: [
        {
          heading: "1. Business Description",
          text: "PGEO mengelola 15 wilayah kerja panas bumi dengan total kapasitas terpasang 1.943 MW (727 MW own operation di Kamojang, Ulubelu, Lahendong, Karaha, Lumut Balai + 1.205 MW skema JOC). Penjualan listrik berbasis PPA dengan PLN menjadi tulang punggung pendapatan FY2025 sebesar US$432,73 juta (+6,29% YoY), diperluas melalui kredit karbon (IDXCarbon) dan inisiatif green hydrogen.",
        },
        {
          heading: "2. Macroeconomic Overview",
          text: "Pertumbuhan PDB Indonesia menguat dari 4,87% (Q1-2025) menjadi 5,61% (Q1-2026) dengan inflasi terjaga di 3,34% dan BI-Rate 5,75%. Pelemahan Rupiah terhadap USD justru menciptakan natural hedge karena mayoritas pendapatan PGEO berdenominasi USD sementara sebagian beban operasional dalam IDR.",
        },
        {
          heading: "3. Industry Overview",
          text: "Indonesia menempati posisi #2 kapasitas panas bumi dunia (2.639 MW), namun pemanfaatannya baru ~4,9% dari total potensi 29,5 GW. RUPTL 2025–2034 menargetkan penambahan kapasitas panas bumi 5,2 GW. Realisasi produksi listrik PGEO 2025 mencapai 2.712,61 GWh, melampaui target 2025 sebesar 5,3%.",
        },
        {
          heading: "4. ESG Analysis",
          text: "Meraih ESG Risk Rating 7,1 (Negligible Risk, #1 dari 679 emiten global & Top 50 ESG Global 2025), skor BUMN CG 93,85 dan ASEAN CG 122,52, 3 PROPER Emas (Kamojang 13 kali berturut-turut), penghindaran emisi 4,29 juta ton CO₂eq pada 2025 (+8% dalam 2 tahun), serta 91,79% pemasok lokal.",
        },
      ],
      catalysts: [
        "Thriving Economics Movement: permintaan listrik nasional yang stabil menopang utilisasi pembangkit panas bumi.",
        "PGEO Dominance in Geothermal Energy Industry: keunggulan kapasitas terpasang yang sulit ditandingi pemain baru.",
        "Strengthening Financials as a Platform for Sustainable Expansion: neraca solid & skor Altman Z-Score diproyeksikan masuk safe zone (2,31 pada 2026F).",
      ],
    },
    buva: {
      ticker: "IDX: BUVA",
      title: "PT Bukit Uluwatu Villa Tbk",
      meta: "ULM National Investment Competition (UNIC) 2026 · Universitas Lambung Mangkurat · Finalis Peringkat ke-7 · Tim DNWin",
      requestLabel: "BUVA (PT Bukit Uluwatu Villa Tbk)",
      stats: [
        { label: "Rekomendasi", value: "BUY" },
        { label: "Target Price (12B)", value: "Rp2.365 (+235,46%)" },
        { label: "Sertifikasi ESG", value: "EarthCheck Platinum" },
      ],
      thesis:
        "Kami merekomendasikan BUY untuk BUVA dengan target harga Rp2.365 dari harga penutupan Rp705 (30 Juni 2026) menggunakan blended valuation: DCF-FCFF (40%), Relative to Industry (40%), dan Relative to Firm (20%).",
      sections: [
        {
          heading: "1. Business Description",
          text: "Pengelola jaringan resor ultra-mewah ramah lingkungan (Alila Villas Uluwatu, Ubud, Manggis, Alila SCBD, Dialoog Banyuwangi) bersama mitra global Hyatt Group. Mengombinasikan recurring income perhotelan dan non-recurring income penjualan vila melalui strategi capital recycling atas land bank strategis di Bali, Labuan Bajo, dan Bintan dengan gross margin tebal (~70%).",
        },
        {
          heading: "2. Macroeconomic Overview",
          text: "Perlambatan pertumbuhan global (low-growth equilibrium) menggeser preferensi wisatawan mancanegara menuju experiential luxury. Pelemahan Rupiah terhadap USD mendukung daya saing destinasi premium Indonesia, sementara BUVA memitigasi risiko kurs dengan penetapan tarif dalam mata uang lokal dan valuta asing.",
        },
        {
          heading: "3. Industry Overview",
          text: "Pemulihan sektor pariwisata Indonesia mencatatkan 15,39 juta kunjungan wisman dan >1 miliar perjalanan wisnus, dengan target 17,6 juta wisman pada 2026. Musim puncak Juli–Agustus mencapai 2,98 juta pendatang mancanegara, mendorong Average Daily Rate (ADR) dan RevPAR segmen ultra-luxury.",
        },
        {
          heading: "4. ESG Analysis",
          text: "Dua properti unggulan BUVA meraih sertifikasi EarthCheck Platinum dan mempertahankan standar keberlanjutan selama lebih dari 13 tahun. Di pilar sosial, perseroan aktif menjalankan Program Kasih BUVA bagi Ubud Sari Hati School (anak berkebutuhan khusus) serta penyaluran beasiswa melalui Bali Life Foundation.",
        },
      ],
      catalysts: [
        "Tourism Recovery & Luxury Hospitality Growth: lonjakan tourist spending dan length of stay di destinasi unggulan Bali.",
        "Irreplaceable Cliffside Prime Assets: kepemilikan lahan tebing premium yang sulit diduplikasi menciptakan pricing power kuat.",
        "Post-Restructuring Turnaround: penyehatan neraca, penurunan leverage, serta transformasi menuju profitabilitas berkelanjutan (pendapatan FY25 Rp375,58 miliar, +5,72%).",
      ],
    },
  };

  const modal = document.getElementById("research-modal");
  const modalTicker = document.getElementById("modal-ticker");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalBody = document.getElementById("modal-body");
  const modalRequestBtn = document.getElementById("modal-request-btn");
  let lastFocused = null;

  const requestFullReport = (reportLabel) => {
    const contactSection = document.getElementById("kontak");
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      const keperluanField = contactForm.elements.namedItem("keperluan");
      const pesanField = contactForm.elements.namedItem("pesan");
      if (keperluanField) keperluanField.value = "Kolaborasi riset atau acara";
      if (pesanField) {
        pesanField.value = `Halo Natanael, saya tertarik untuk meminta salinan lengkap laporan Equity Research ${reportLabel}.`;
      }
    }
    contactSection?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      contactForm?.elements.namedItem("nama")?.focus();
    }, 450);
  };

  const openResearchModal = (key) => {
    const item = RESEARCH_DATA[key];
    if (!item || !modal) return;
    lastFocused = document.activeElement;

    modalTicker.textContent = item.ticker;
    modalTitle.textContent = item.title;
    modalMeta.textContent = item.meta;
    if (modalRequestBtn) {
      modalRequestBtn.dataset.requestReport = item.requestLabel;
    }

    modalBody.innerHTML = `
      <div class="modal-summary-grid">
        ${item.stats
          .map(
            (s) => `
          <div class="modal-stat">
            <span>${s.label}</span>
            <strong class="tabular">${s.value}</strong>
          </div>`
          )
          .join("")}
      </div>
      <div class="modal-section">
        <h4>Tesis Investasi</h4>
        <p>${item.thesis}</p>
      </div>
      ${item.sections
        .map(
          (sec) => `
        <div class="modal-section">
          <h4>${sec.heading}</h4>
          <p>${sec.text}</p>
        </div>`
        )
        .join("")}
      <div class="modal-section">
        <h4>Katalis Utama</h4>
        <ul class="modal-catalysts">
          ${item.catalysts.map((c) => `<li>${c}</li>`).join("")}
        </ul>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector("[data-close-modal]")?.focus();
  };

  const closeResearchModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    lastFocused?.focus?.();
  };

  document.querySelectorAll("[data-open-research]").forEach((btn) => {
    btn.addEventListener("click", () => openResearchModal(btn.dataset.openResearch));
  });

  document.querySelectorAll("[data-request-report]").forEach((btn) => {
    btn.addEventListener("click", () => requestFullReport(btn.dataset.requestReport));
  });

  modalRequestBtn?.addEventListener("click", () => {
    const label = modalRequestBtn.dataset.requestReport || "saham";
    closeResearchModal();
    requestFullReport(label);
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeResearchModal);
  });

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeResearchModal();
  });

  /* ---------- Gallery Lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbMeta = document.getElementById("lightbox-meta");
  const lbTitle = document.getElementById("lightbox-title");
  const lbDesc = document.getElementById("lightbox-desc");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");

  let activeLightboxItems = [];
  let activeLightboxIndex = 0;

  const getVisibleTriggers = () =>
    Array.from(document.querySelectorAll(".gallery-card:not(.is-hidden) .gallery-trigger"));

  const renderLightbox = (index) => {
    if (!activeLightboxItems.length) return;
    activeLightboxIndex = (index + activeLightboxItems.length) % activeLightboxItems.length;
    const trigger = activeLightboxItems[activeLightboxIndex];
    lbImg.src = trigger.dataset.lightboxSrc;
    lbImg.alt = trigger.dataset.lightboxTitle || "";
    lbMeta.textContent = trigger.dataset.lightboxMeta || "";
    lbTitle.textContent = trigger.dataset.lightboxTitle || "";
    lbDesc.textContent = trigger.dataset.lightboxDesc || "";
  };

  const openLightbox = (trigger) => {
    if (!lightbox) return;
    lastFocused = document.activeElement;
    activeLightboxItems = getVisibleTriggers();
    const index = activeLightboxItems.indexOf(trigger);
    renderLightbox(index >= 0 ? index : 0);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    lastFocused?.focus?.();
  };

  document.querySelectorAll(".gallery-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => openLightbox(trigger));
  });

  lbClose?.addEventListener("click", closeLightbox);
  lbPrev?.addEventListener("click", () => renderLightbox(activeLightboxIndex - 1));
  lbNext?.addEventListener("click", () => renderLightbox(activeLightboxIndex + 1));

  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!modal?.hidden && event.key === "Escape") {
      closeResearchModal();
    }
    if (!lightbox?.hidden) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") renderLightbox(activeLightboxIndex - 1);
      if (event.key === "ArrowRight") renderLightbox(activeLightboxIndex + 1);
    }
  });

  /* ---------- Copy email utility ---------- */
  const copyEmailBtn = document.getElementById("copy-email");
  copyEmailBtn?.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email || "natanaelwongkar14@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Tersalin!";
      setTimeout(() => {
        copyEmailBtn.textContent = "Salin";
      }, 2000);
    } catch {
      copyEmailBtn.textContent = email;
    }
  });

  /* ---------- Contact form validation & static mailto composer ---------- */
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  const copyDraftBtn = document.getElementById("copy-draft");
  const TARGET_EMAIL = "natanaelwongkar14@gmail.com";

  const getFormPayload = () => {
    const data = new FormData(form);
    const nama = String(data.get("nama") || "").trim();
    const email = String(data.get("email") || "").trim();
    const keperluan = String(data.get("keperluan") || "Kolaborasi").trim();
    const pesan = String(data.get("pesan") || "").trim();
    return { nama, email, keperluan, pesan };
  };

  const validateForm = ({ nama, email, pesan }) => {
    if (!nama) return "Mohon isi nama lengkap Anda terlebih dahulu.";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "Mohon masukkan alamat email yang valid.";
    }
    if (pesan.length < 10) {
      return "Mohon tulis pesan singkat minimal 10 karakter.";
    }
    return "";
  };

  const setStatus = (msg, isError = false) => {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.classList.toggle("is-error", isError);
  };

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const payload = getFormPayload();
    const error = validateForm(payload);
    if (error) {
      setStatus(error, true);
      return;
    }

    const subject = `[Portofolio] ${payload.keperluan} — ${payload.nama}`;
    const body = [
      `Halo Natanael,`,
      ``,
      payload.pesan,
      ``,
      `---`,
      `Pengirim: ${payload.nama}`,
      `Email: ${payload.email}`,
      `Keperluan: ${payload.keperluan}`,
    ].join("\n");

    const mailtoUrl = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setStatus("Aplikasi email dibuka dengan draf pesan Anda. Jika tidak terbuka otomatis, gunakan tombol 'Salin Draf Pesan'.");
  });

  copyDraftBtn?.addEventListener("click", async () => {
    const payload = getFormPayload();
    const error = validateForm(payload);
    if (error) {
      setStatus(error, true);
      return;
    }
    const draft = `Kepada: ${TARGET_EMAIL}\nSubjek: [Portofolio] ${payload.keperluan} — ${payload.nama}\n\nHalo Natanael,\n\n${payload.pesan}\n\nPengirim: ${payload.nama} (${payload.email})`;
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Draf pesan berhasil disalin ke clipboard. Anda tinggal menempelkannya di Gmail atau email pilihan Anda.");
    } catch {
      setStatus("Tidak dapat menyalin otomatis. Silakan kirim langsung ke natanaelwongkar14@gmail.com.", true);
    }
  });
})();
