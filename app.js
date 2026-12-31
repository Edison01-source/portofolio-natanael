/* ==========================================================================
   Natanael Wongkar — Portfolio Interactivity
   Dark Mode, Bilingual ID/EN, Football Field Valuation Charts, Modal,
   Gallery Lightbox, and Formspree/Web3Forms-ready Contact Handler
   ========================================================================== */

(() => {
  const FORM_ENDPOINT = "https://formspree.io/f/mbgybzzq";
  const TARGET_EMAIL = "natanaelwongkar14@gmail.com";

  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
  const themeToggle = document.getElementById("theme-toggle");
  const langToggle = document.getElementById("lang-toggle");

  /* ========================================================================
     1. DARK MODE TOGGLE
     ======================================================================== */
  const applyTheme = (theme) => {
    if (theme === "dark") {
      document.documentElement.dataset.theme = "dark";
    } else {
      delete document.documentElement.dataset.theme;
    }
    themeToggle?.setAttribute("aria-pressed", String(theme === "dark"));
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#0c1310" : "#0f5132");
  };

  const currentTheme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  applyTheme(currentTheme());

  themeToggle?.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("nw-theme", next);
    } catch {}
  });

  /* ========================================================================
     2. BILINGUAL (ID / EN) DICTIONARY & ENGINE
     ======================================================================== */
  const I18N_EN = {
    skip: "Skip to main content",
    "nav.research": "Equity Research",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.gallery": "Gallery",
    "nav.skills": "Skills",
    "nav.contact": "Contact",

    "hero.eyebrow": "Palangka Raya · B.Sc. Management FEB UPR · Vice Chairman KSPM",
    "hero.lead":
      "Undergraduate Management student at Universitas Palangka Raya focusing on <strong>financial management</strong>, <strong>equity research</strong>, and <strong>human resource development</strong>. Experienced campus capital market leader and two-time national equity research finalist.",
    "hero.ctaResearch": "Explore Research",
    "hero.ctaCv": "Download CV (PDF)",
    "hero.ctaContact": "Get in touch",
    "hero.caption": "Capital Market Talk Show — KSPM GI-BEI Universitas Palangka Raya",

    "facts.k1": "Academics",
    "facts.d1": "GPA · B.Sc. Management FEB UPR (2024–Present)",
    "facts.k2": "Equity Research",
    "facts.v2": "2× Finalist",
    "facts.d2": "National Equity Research Competitions 2026 (Ranked 7th & 9th)",
    "facts.k3": "Leadership",
    "facts.v3": "Vice Chairman",
    "facts.d3": "KSPM GI-BEI Universitas Palangka Raya (2026–Present)",
    "facts.k4": "Creative & Visual",
    "facts.v4": "3rd Place",
    "facts.d4": "Short Film “Pukul Satu” (Save Our Borneo, 2026) & Publication Design",

    "research.title": "Equity Research",
    "research.note":
      "Across both national finalist papers, my analytical scope covered four qualitative fundamental pillars: <strong>Business Description</strong>, <strong>Macroeconomic Overview</strong>, <strong>Industry Overview</strong>, and <strong>ESG Analysis</strong>.",
    "research.tpLabel": "Target Price (12M)",
    "research.pillarsLabel": "My Analytical Contribution",
    "research.openModal": "Inspect Brief & Chart",
    "research.downloadBrief": "1-Page Brief (PDF)",
    "research.requestFull": "Request Full Paper",
    "research.disclaimer":
      "<strong>Disclaimer:</strong> All valuations, target prices, and ratings shown here were produced for national equity research competitions and academic portfolio purposes only, and do not constitute investment advice or a solicitation to buy or sell securities.",

    "pgeo.subtitle": "“PGEO: Empowering The Green Acceleration” — Team DNSWin",
    "pgeo.rank": "9th Place Finalist · ERC 2026 FEB Universitas Negeri Malang (Sept 2026)",
    "pgeo.curDate": "Aug 26, 2026",
    "pgeo.p1":
      "Indonesia's #1 geothermal operator (1,943 MW installed across 15 concession areas; FY25 revenue US$432.73M, +6.29%) expanding into IDXCarbon credits &amp; green hydrogen.",
    "pgeo.p2":
      "Indonesia GDP strengthened to 5.61% (Q1-2026) with controlled 3.34% inflation; IDR depreciation creates a <em>natural hedge</em> as PGEO's revenues are predominantly USD-denominated.",
    "pgeo.p3":
      "Indonesia ranks #2 globally in geothermal capacity (2,639 MW, only 4.9% utilized out of 29.5 GW potential); RUPTL 2025–2034 targets +5.2 GW expansion.",
    "pgeo.p4":
      "ESG Risk Rating of <strong>7.1</strong> (<em>Negligible Risk</em>, Global Top 50 ESG 2025), 3 Gold PROPER awards, ASEAN CG 122.52, and 4.29M tCO&#8322;eq avoided.",

    "buva.subtitle": "“Stock Analysis: BUVA” — Team DNWin",
    "buva.rank": "7th Place Finalist · UNIC 2026 ULM (Aug 2026) · Trading Qualifier → BUVA Paper & Presentation, Quiz Bowl, & 1-Session Trading",
    "buva.curDate": "Jun 30, 2026",
    "buva.p1":
      "Ultra-luxury cliffside resort operator (Alila Villas Uluwatu, Ubud, Manggis, Alila SCBD, Dialoog) with Hyatt Group; ~70% gross margin &amp; <em>capital recycling</em> strategy.",
    "buva.p2":
      "<em>Experiential luxury</em> shift amid global slowdown; USD strength supports foreign tourist revenue while dual-currency pricing mitigates FX risk.",
    "buva.p3":
      "Strong tourism rebound: 15.39M international arrivals (17.6M 2026 target), &gt;1B domestic trips, and July–August peak season (2.98M arrivals).",
    "buva.p4":
      "<strong>EarthCheck Platinum</strong> certification (&gt;13 consecutive years), backed by Program Kasih BUVA for Ubud Sari Hati School &amp; Bali Life Foundation scholarships.",

    "projects.title": "Projects & Initiatives",
    "projects.note":
      "Beyond equity research and campus leadership, I build interactive capital-market learning tools and sustainability-driven visual stories.",
    "projects.stocklabTag": "Digital Project · Open Source",
    "projects.stocklabSub": "Cross-Device Capital Market Board Game Web App (3–5 Players over LAN/Wi-Fi)",
    "projects.stocklabDesc":
      "Born from my role as <em>Stocklab Competition Game Master</em> at KSPM GI-BEI UPR, this app digitizes stock-trading simulation using a <strong>server-authoritative</strong> architecture so player coins, bids, and market intel cards remain strictly private on the server. Includes player views, public <code>/spectator</code> mode, supervisor &amp; judge panels, tournament mode, and Zoom/YouTube broadcast overlays.",
    "projects.stocklabCta": "View GitHub Repository ↗",
    "projects.filmTag": "Creative Work · Award",
    "projects.filmTitle": "Short Film “Pukul Satu” — 3rd Place",
    "projects.filmSub": "Short Film Competition by Save Our Borneo (2026)",
    "projects.filmDesc":
      "Short film titled “Pukul Satu” awarded 3rd Place in the competition organized by Save Our Borneo (2026). Pairs environmental issue awareness in Kalimantan with visual storytelling — complementing my ESG research focus in capital markets.",
    "projects.pillRank": "3rd Place (2026)",
    "projects.pillEsg": "Environment & ESG",
    "projects.filmCtaWatch": "Watch “Pukul Satu” on YouTube ↗",
    "projects.filmCtaGallery": "View Poster Work",

    "exp.title": "Experience & Education",
    "exp.tabAll": "All",
    "exp.tabOrg": "Organizations",
    "exp.tabWork": "Work Experience",
    "exp.tabEdu": "Education",
    "exp.chipOrg": "Organization",
    "exp.chipWork": "Work Experience",
    "exp.chipEdu": "Education",
    "exp.span2024": "2024 – Present",
    "exp.span2025": "2025 – Present",
    "exp.span2026": "2026 – Present",
    "exp.kspm1Title": "Vice Chairman <span>(Wakil Ketua Umum)</span>",
    "exp.kspm1b1": "Assist the Chairman in coordinating cross-division performance and overseeing strategic organizational initiatives.",
    "exp.kspm1b2": "Oversaw <strong>Investment Celebration Week (ICW) 2026</strong> from April through the flagship <em>Capital Market Talk Show</em> on May 16, 2026, drawing <strong>300–400 attendees</strong> (overflowing the 300-seat hall setup).",
    "exp.kspm1b3": "Led <strong>Investor Connect</strong> (Sept 10–12, 2026): brought <strong>32 internal KSPM GI-BEI UPR delegates</strong> for a corporate visit to PT United Tractors Tbk (UNTR) and an <em>Investor Gathering</em> with <strong>50 representatives from KSPM FEB ULM</strong>.",
    "exp.kspm1b4": "Managed <strong>Investopia Competition 2026</strong> (<strong>50 individual participants</strong>) via structured team delegation through the finals on October 31, 2026.",
    "exp.kspm2b1": "<em>Competition Committee Member</em> for InvesTopia 2025 and <em>Liaison Officer (LO)</em> accompanying finalists of <strong>Borneo Online Trading Competition (BOTC) 2025</strong>.",
    "exp.kspm2b2": "<em>Person in Charge (PIC)</em> for Company Visit &amp; Investor Gathering and core R&amp;D team member during ICW 2025.",
    "exp.kspm2b3": "Served as <em>Speaker</em> for <em>Saturday Investment Talk (SIT)</em> and <em>Game Master</em> for Stocklab Competition.",
    "exp.kspm3Title": "Education Intern (R&D)",
    "exp.kspm3b1": "Delivered capital market literacy materials as a speaker at the <strong>NGOPI TRIP with AMSA</strong> collaboration.",
    "exp.kspm3b2": "Researched and compiled educational content on capital markets while serving as <em>Game Master</em> for Stocklab Competition.",
    "exp.hmjmTitle": "Member, Human Resource Development Division (PSDA)",
    "exp.hmjmb1": "Designed official registration materials (<strong>PUBG Mobile Tournament poster</strong>) and contributed to visual documentation for <em>Management Festival 2026</em>.",
    "exp.hmjmb2": "Logistics &amp; equipment committee member for <em>Basic Training Organization (BTO)</em> on March 27, 2026.",
    "exp.hmjmb3": "Event committee member for <em>14th HMJM Dies Natalis</em> (May 17–23, 2025), coordinating the Mobile Legends tournament.",
    "exp.hmjmb4": "Contributed to planning and executing <em>HMJM Gathering</em> to strengthen member cohesion.",
    "exp.workSpan": "Jul 22 – Oct 30, 2026",
    "exp.workTitle": "Receptionist & Night Security Staff",
    "exp.workPeriod": "July – October 2026",
    "exp.workb1": "Executed accurate <strong>daily revenue recording</strong> across every shift to maintain clean operational bookkeeping.",
    "exp.workb2": "Managed <em>front desk</em> administration including guest identity registration during check-in and check-out.",
    "exp.workb3": "Ensured night-shift security, property orderliness, and attentive guest assistance.",
    "exp.eduHeading": "Academic Background",
    "exp.eduSpan": "2021 – Present",
    "exp.edu1Title": "Universitas Palangka Raya — B.Sc. Management (FEB)",
    "exp.edu1b1": "<strong>GPA: 3.55 / 4.00</strong>",
    "exp.edu1b2": "Focus Areas: Financial Management, Capital Market Research, & Human Resource Management.",
    "exp.edu2Title": "SMAN 5 Palangka Raya — Social Sciences (IPS)",

    "gallery.title": "Gallery & Works",
    "gallery.tabAll": "All (10)",
    "gallery.tabComp": "Competitions",
    "gallery.tabLead": "Leadership",
    "gallery.tabDesign": "Poster Design",
    "gallery.viewPhoto": "View photo",
    "gallery.viewWork": "Enlarge work",
    "gallery.tagComp": "National Competition",
    "gallery.tagLeadIcw": "Leadership · ICW 2026",
    "gallery.tagLead": "Leadership",
    "gallery.tagDesign": "Publication Design",
    "gallery.c1Sub": "Top 10 Finalist (7th Place) · Trading → BUVA Paper & Presentation, Quiz Bowl & 1-Session Trading",
    "gallery.c2Title": "Corporate Visit to PT United Tractors Tbk (UNTR)",
    "gallery.c2Sub": "32 internal delegates · Banjarmasin Branch (Sept 11, 2026)",
    "gallery.c3Sub": "300–400 attendees (exceeding 300 seats) · May 16, 2026",
    "gallery.c4Sub": "32 UPR delegates × 50 ULM attendees · Sept 12, 2026",
    "gallery.c5Sub": "50 individual participants · Stocklab Competition (Oct 31, 2026)",
    "gallery.c6Sub": "Execution & finalist accompaniment for BOTC",
    "gallery.c8Title": "Investor Gathering Meeting with KSPM FEB ULM",
    "gallery.c8Sub": "Inter-organizational preparation · Investor Connect Day 2",
    "gallery.c9Title": "UNIC 2026 Finalists Field Trip",
    "gallery.c9Sub": "Capital market finalists networking in Banjarmasin",
    "gallery.c10Sub": "May 15, 2026 · ICW KSPM UPR Series",

    "about.title": "Beyond the Numbers",
    "about.lead":
      '3rd Place Winner in the Save Our Borneo Short Film Competition (2026) with “Pukul Satu” — <a class="about-video-link" href="https://youtu.be/6EBYyqHpeT4" target="_blank" rel="noopener">watch on YouTube ↗</a>.',
    "about.desc":
      "Alongside the two national research finalist placements above, I sharpen market intuition through trading and simulation competitions:",
    "about.unicDate": "Aug 2025",
    "skills.title": "Competencies & Languages",
    "skills.poster": "Publication & Poster Design",
    "skills.langTitle": "Languages",
    "skills.langId": "Indonesian (Native)",
    "skills.langEn": "English (B2 / Upper-Intermediate)",

    "contact.kicker": "Collaboration & Opportunities",
    "contact.title": "Let's<br>connect.",
    "contact.intro":
      "Open to finance or equity research internships, research collaborations, event partnerships, and capital market literacy speaking invitations.",
    "contact.locLabel": "Location",
    "contact.copy": "Copy",
    "contact.cvLabel": "Curriculum Vitae",
    "contact.cvLink": "Download Public CV (PDF · 1 Page) ↓",

    "form.nameLabel": "Full name",
    "form.namePh": "Your name",
    "form.emailLabel": "Email address",
    "form.emailPh": "you@email.com",
    "form.topicLabel": "Purpose",
    "form.opt1": "Internship or job opportunity",
    "form.opt2": "Research or event collaboration",
    "form.opt3": "Speaking invitation",
    "form.opt4": "Other",
    "form.msgLabel": "Message",
    "form.msgPh": "Briefly share the opportunity, timeline, or topic you'd like to discuss...",
    "form.submit": "Send Message",
    "form.submitDirect": "Send Message",
    "form.copyDraft": "Copy Message Draft",

    "footer.sub": "Capital Market Research, Leadership & Management Portfolio · © 2026",
    "footer.top": "Back to top ↑",
    "modal.requestBtn": "Request Full Paper via Contact",
    "modal.close": "Close",
  };

  // Capture original Indonesian strings from DOM automatically
  const I18N_ID = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    I18N_ID[el.dataset.i18n] = el.textContent;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    I18N_ID[el.dataset.i18nHtml] = el.innerHTML;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    I18N_ID[el.dataset.i18nPlaceholder] = el.getAttribute("placeholder") || "";
  });

  let currentLang = "id";
  try {
    const savedLang = localStorage.getItem("nw-lang");
    if (savedLang === "en" || savedLang === "id") currentLang = savedLang;
  } catch {}

  const t = (key) => {
    if (currentLang === "en" && key in I18N_EN) return I18N_EN[key];
    return I18N_ID[key] ?? I18N_EN[key] ?? key;
  };

  /* ========================================================================
     3. EQUITY RESEARCH DATA & FOOTBALL FIELD RENDERER
     ======================================================================== */
  const RESEARCH_DATA = {
    pgeo: {
      ticker: "IDX: PGEO",
      title: "PT Pertamina Geothermal Energy Tbk",
      briefPdf: "assets/downloads/PGEO_Executive_Summary_Natanael_Wongkar.pdf",
      requestLabel: "PGEO (PT Pertamina Geothermal Energy Tbk)",
      footballField: {
        min: 800,
        max: 2200,
        current: 1005,
        target: 1506,
        bars: [
          { label: "DCF-FCFF (70%)", low: 901, mid: 1046, high: 1215 },
          { label: "DDM (15%)", low: 1030, mid: 1577, high: 2122 },
          { label: "Relative Ind. (15%)", low: 1016, mid: 1232, high: 1506 },
          { label: "52-Week Range", low: 1005, high: 1460, muted: true },
        ],
      },
      id: {
        meta: "Equity Research Competition (ERC) 2026 · FEB Universitas Negeri Malang · Finalis Peringkat ke-9 · Tim DNSWin",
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
      en: {
        meta: "Equity Research Competition (ERC) 2026 · FEB Universitas Negeri Malang · 9th Place Finalist · Team DNSWin",
        stats: [
          { label: "Rating", value: "BUY" },
          { label: "12M Target Price", value: "IDR 1,506 (+49.90%)" },
          { label: "ESG Risk Rating", value: "7.1 (Top 50 Global)" },
        ],
        thesis:
          "We issued a BUY rating on PGEO with a 12-month target price of IDR 1,506 from the IDR 1,005 closing price (Aug 26, 2026) using a blended valuation: DCF-FCFF (70%), Dividend Discount Model (15%), and Relative to Industry (15%).",
        sections: [
          {
            heading: "1. Business Description",
            text: "PGEO manages 15 geothermal concession areas totaling 1,943 MW installed capacity (727 MW own operation across Kamojang, Ulubelu, Lahendong, Karaha, and Lumut Balai + 1,205 MW under JOC). Long-term PLN PPAs anchor FY2025 revenue of US$432.73M (+6.29% YoY), complemented by IDXCarbon credit trading and green hydrogen initiatives.",
          },
          {
            heading: "2. Macroeconomic Overview",
            text: "Indonesia GDP accelerated from 4.87% (Q1-2025) to 5.61% (Q1-2026) with inflation contained at 3.34% and BI-Rate at 5.75%. Rupiah depreciation against USD creates a natural hedge as PGEO earns predominantly USD revenues while incurring part of its operating expenses in IDR.",
          },
          {
            heading: "3. Industry Overview",
            text: "Indonesia ranks #2 worldwide in geothermal capacity (2,639 MW), yet utilization remains ~4.9% of its 29.5 GW potential. RUPTL 2025–2034 targets +5.2 GW of additional geothermal capacity. PGEO's 2025 electricity output reached 2,712.61 GWh, beating its annual target by 5.3%.",
          },
          {
            heading: "4. ESG Analysis",
            text: "Achieved an ESG Risk Rating of 7.1 (Negligible Risk, #1 of 679 global peers & Global Top 50 ESG 2025), SOE CG score of 93.85, ASEAN CG Scorecard 122.52, 3 Gold PROPER awards (Kamojang 13 consecutive years), 4.29M tCO₂eq emissions avoided in 2025 (+8% over 2 years), and 91.79% local supplier sourcing.",
          },
        ],
        catalysts: [
          "Thriving Economics Movement: resilient national power demand underpins baseload geothermal plant utilization.",
          "PGEO Dominance in Geothermal Energy: unmatched installed scale creates steep barriers to entry.",
          "Strengthening Financials for Sustainable Expansion: resilient balance sheet with Altman Z-Score projected to reach the safe zone (2.31 in 2026F).",
        ],
      },
    },
    buva: {
      ticker: "IDX: BUVA",
      title: "PT Bukit Uluwatu Villa Tbk",
      briefPdf: "assets/downloads/BUVA_Executive_Summary_Natanael_Wongkar.pdf",
      requestLabel: "BUVA (PT Bukit Uluwatu Villa Tbk)",
      footballField: {
        min: 0,
        max: 2500,
        current: 705,
        target: 2365,
        bars: [
          { label: "DCF-FCFF (40%)", low: 1286, mid: 1548, high: 1917 },
          { label: "Relative Ind. (40%)", low: 1153, mid: 1633, high: 2114 },
          { label: "52-Week Range", low: 80, high: 935, muted: true },
        ],
      },
      id: {
        meta: "ULM National Investment Competition (UNIC) 2026 · ULM · Finalis Peringkat ke-7 (Lolos Penyisihan Trading → Paper & Presentasi BUVA, Cerdas Cermat, & 1-Session Trading) · Tim DNWin",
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
      en: {
        meta: "ULM National Investment Competition (UNIC) 2026 · ULM · 7th Place Finalist (Trading Qualifier → BUVA Paper & Presentation, Quiz Bowl & 1-Session Trading) · Team DNWin",
        stats: [
          { label: "Rating", value: "BUY" },
          { label: "12M Target Price", value: "IDR 2,365 (+235.46%)" },
          { label: "ESG Certification", value: "EarthCheck Platinum" },
        ],
        thesis:
          "We issued a BUY rating on BUVA with a 12-month target price of IDR 2,365 from the IDR 705 closing price (Jun 30, 2026) using a blended valuation: DCF-FCFF (40%), Relative to Industry (40%), and Relative to Firm (20%).",
        sections: [
          {
            heading: "1. Business Description",
            text: "Eco-luxury resort operator (Alila Villas Uluwatu, Ubud, Manggis, Alila SCBD, Dialoog Banyuwangi) partnered with Hyatt Group. Combines recurring hospitality revenue with non-recurring villa sales via capital recycling across prime land banks in Bali, Labuan Bajo, and Bintan with ~70% gross margins.",
          },
          {
            heading: "2. Macroeconomic Overview",
            text: "Global low-growth equilibrium shifts international traveler preferences toward experiential luxury. Rupiah depreciation enhances destination competitiveness for foreign tourists while BUVA mitigates FX risk through dual local and foreign currency pricing.",
          },
          {
            heading: "3. Industry Overview",
            text: "Indonesia's tourism rebound reached 15.39M international arrivals and >1B domestic trips (targeting 17.6M foreign arrivals in 2026), with July–August peak arrivals of 2.98M boosting ultra-luxury ADR and RevPAR.",
          },
          {
            heading: "4. ESG Analysis",
            text: "Two flagship properties hold EarthCheck Platinum certification maintained for over 13 years. Socially, BUVA runs Program Kasih BUVA supporting Ubud Sari Hati School (children with special needs) and funds scholarships via Bali Life Foundation.",
          },
        ],
        catalysts: [
          "Tourism Recovery & Luxury Hospitality Growth: rising tourist spending and length of stay in Bali's premium segment.",
          "Irreplaceable Cliffside Prime Assets: scarce cliffside locations anchored by Alila & Hyatt deliver durable pricing power.",
          "Post-Restructuring Turnaround: healthier leverage, equity recovery, and FY2025 revenue growth of IDR 375.58B (+5.72% YoY).",
        ],
      },
    },
  };

  const fmtNum = (num) => num.toLocaleString(currentLang === "en" ? "en-US" : "id-ID");

  const fmtRp = (num) => (currentLang === "en" ? `IDR ${fmtNum(num)}` : `Rp${fmtNum(num)}`);

  const fmtRange = (low, high) =>
    currentLang === "en" ? `IDR ${fmtNum(low)}–${fmtNum(high)}` : `Rp${fmtNum(low)}–${fmtNum(high)}`;

  const buildFootballFieldHTML = (ff, detailed = false) => {
    const span = ff.max - ff.min;
    const pct = (v) => Math.max(0, Math.min(100, ((v - ff.min) / span) * 100)).toFixed(2);
    const curLeft = pct(ff.current);
    const tpLeft = pct(ff.target);
    const midAxis = Math.round((ff.min + ff.max) / 2);

    const titleText = currentLang === "en" ? "Football Field Valuation" : "Rentang Valuasi (Football Field)";
    const curLabel = `${currentLang === "en" ? "Current" : "Saat Ini"}: ${fmtRp(ff.current)}`;
    const tpLabel = `Target: ${fmtRp(ff.target)}`;

    const rowsHtml = ff.bars
      .map((bar) => {
        const left = pct(bar.low);
        const width = Math.max(1.5, ((bar.high - bar.low) / span) * 100).toFixed(2);
        const midHtml = bar.mid
          ? `<span class="ff-mid-tick" style="left:${pct(bar.mid)}%" title="Base: ${fmtRp(bar.mid)}"></span>`
          : "";
        const rangeText =
          detailed && bar.mid
            ? `${fmtRange(bar.low, bar.high)} (${fmtNum(bar.mid)})`
            : fmtRange(bar.low, bar.high);
        const tooltip = bar.mid
          ? `${bar.label}: Low ${fmtRp(bar.low)} | Base ${fmtRp(bar.mid)} | High ${fmtRp(bar.high)}`
          : `${bar.label}: ${fmtRp(bar.low)} – ${fmtRp(bar.high)}`;

        return `
          <div class="ff-row">
            <span class="ff-label" title="${bar.label}">${bar.label}</span>
            <div class="ff-track" title="${tooltip}">
              <div class="ff-bar${bar.muted ? " is-muted" : ""}" style="left:${left}%; width:${width}%;"></div>
              ${midHtml}
              <span class="ff-ref cur" style="left:${curLeft}%" title="${curLabel}"></span>
              <span class="ff-ref tp" style="left:${tpLeft}%" title="${tpLabel}"></span>
            </div>
            <span class="ff-range tabular">${rangeText}</span>
          </div>`;
      })
      .join("");

    const axisNote = detailed
      ? currentLang === "en"
        ? "Low–High (Base)"
        : "Low–High (Base)"
      : "";

    return `
      <div class="ff-header">
        <span class="ff-title">${titleText}</span>
        <div class="ff-legend">
          <span><i class="ff-dot cur"></i>${curLabel}</span>
          <span><i class="ff-dot tp"></i>${tpLabel}</span>
        </div>
      </div>
      <div class="ff-rows">${rowsHtml}</div>
      <div class="ff-axis tabular">
        <div class="ff-axis-ticks">
          <span>${fmtNum(ff.min)}</span>
          <span>${fmtNum(midAxis)}</span>
          <span>${fmtNum(ff.max)}</span>
        </div>
        ${axisNote ? `<span class="ff-axis-note">${axisNote}</span>` : ""}
      </div>
    `;
  };

  const renderAllFootballFields = () => {
    document.querySelectorAll("[data-football-field]").forEach((container) => {
      const key = container.dataset.footballField;
      const item = RESEARCH_DATA[key];
      if (item?.footballField) {
        container.innerHTML = buildFootballFieldHTML(item.footballField, false);
      }
    });
  };

  const applyLanguage = (lang) => {
    currentLang = lang === "en" ? "en" : "id";
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      el.innerHTML = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      el.setAttribute("placeholder", t(key));
    });

    // Update submit button label if direct endpoint is configured
    const submitBtn = document.getElementById("submit-btn");
    if (submitBtn && FORM_ENDPOINT) {
      submitBtn.textContent = currentLang === "en" ? I18N_EN["form.submitDirect"] : "Kirim Pesan";
    }

    // Highlight active language indicator in header toggle
    document.querySelectorAll("[data-lang-indicator]").forEach((span) => {
      span.classList.toggle("is-current", span.dataset.langIndicator === currentLang);
    });

    renderAllFootballFields();
    if (activeModalKey && !modal?.hidden) {
      openResearchModal(activeModalKey, true);
    }
    if (!lightbox?.hidden && activeLightboxItems.length) {
      renderLightbox(activeLightboxIndex);
    }
  };

  langToggle?.addEventListener("click", () => {
    const next = currentLang === "id" ? "en" : "id";
    applyLanguage(next);
    try {
      localStorage.setItem("nw-lang", next);
    } catch {}
  });

  /* ========================================================================
     4. HEADER SCROLL, MOBILE NAV & ACTIVE SECTION HIGHLIGHT
     ======================================================================== */
  const syncHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  const closeNav = () => {
    siteNav?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  };

  menuToggle?.addEventListener("click", () => {
    const open = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  navLinks.forEach((link) => link.addEventListener("click", closeNav));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });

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

  /* ========================================================================
     5. SCROLL REVEAL
     ======================================================================== */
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

  /* ========================================================================
     6. EXPERIENCE & GALLERY FILTERS
     ======================================================================== */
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

  /* ========================================================================
     7. RESEARCH DETAIL MODAL
     ======================================================================== */
  const modal = document.getElementById("research-modal");
  const modalTicker = document.getElementById("modal-ticker");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalBody = document.getElementById("modal-body");
  const modalBriefLink = document.getElementById("modal-brief-link");
  const modalRequestBtn = document.getElementById("modal-request-btn");
  let lastFocused = null;
  let activeModalKey = null;

  const requestFullReport = (reportLabel) => {
    const contactSection = document.getElementById("kontak");
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      const keperluanField = contactForm.elements.namedItem("keperluan");
      const pesanField = contactForm.elements.namedItem("pesan");
      if (keperluanField) keperluanField.value = "Kolaborasi riset atau acara";
      if (pesanField) {
        pesanField.value =
          currentLang === "en"
            ? `Hi Natanael, I would like to request a copy of the full Equity Research paper for ${reportLabel}.`
            : `Halo Natanael, saya tertarik untuk meminta salinan lengkap laporan Equity Research ${reportLabel}.`;
      }
    }
    contactSection?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      contactForm?.elements.namedItem("nama")?.focus();
    }, 450);
  };

  const openResearchModal = (key, preserveFocus = false) => {
    const item = RESEARCH_DATA[key];
    if (!item || !modal) return;
    if (!preserveFocus) lastFocused = document.activeElement;
    activeModalKey = key;

    const localized = item[currentLang] || item.id;
    modalTicker.textContent = item.ticker;
    modalTitle.textContent = item.title;
    modalMeta.textContent = localized.meta;
    if (modalBriefLink) modalBriefLink.href = item.briefPdf;
    if (modalRequestBtn) modalRequestBtn.dataset.requestReport = item.requestLabel;

    const thesisLabel = currentLang === "en" ? "Investment Thesis" : "Tesis Investasi";
    const catalystLabel = currentLang === "en" ? "Key Catalysts" : "Katalis Utama";
    const disclaimerText =
      currentLang === "en"
        ? "Disclaimer: Output from a national equity research competition for educational & portfolio purposes only — not investment advice."
        : "Disclaimer: Karya kompetisi riset pasar modal untuk tujuan edukasi & portofolio — bukan rekomendasi investasi atau ajakan transaksi efek.";

    modalBody.innerHTML = `
      <div class="modal-summary-grid">
        ${localized.stats
          .map(
            (s) => `
          <div class="modal-stat">
            <span>${s.label}</span>
            <strong class="tabular">${s.value}</strong>
          </div>`
          )
          .join("")}
      </div>
      <div class="ff-modal">${buildFootballFieldHTML(item.footballField, true)}</div>
      <div class="modal-section">
        <h4>${thesisLabel}</h4>
        <p>${localized.thesis}</p>
      </div>
      ${localized.sections
        .map(
          (sec) => `
        <div class="modal-section">
          <h4>${sec.heading}</h4>
          <p>${sec.text}</p>
        </div>`
        )
        .join("")}
      <div class="modal-section">
        <h4>${catalystLabel}</h4>
        <ul class="modal-catalysts">
          ${localized.catalysts.map((c) => `<li>${c}</li>`).join("")}
        </ul>
      </div>
      <p class="modal-disclaimer">${disclaimerText}</p>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (!preserveFocus) modal.querySelector("[data-close-modal]")?.focus();
  };

  const closeResearchModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    activeModalKey = null;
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

  /* ========================================================================
     8. GALLERY LIGHTBOX
     ======================================================================== */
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
    const isEn = currentLang === "en";
    lbImg.src = trigger.dataset.lightboxSrc;
    lbTitle.textContent = (isEn && trigger.dataset.lightboxTitleEn) || trigger.dataset.lightboxTitle || "";
    lbImg.alt = lbTitle.textContent;
    lbMeta.textContent = (isEn && trigger.dataset.lightboxMetaEn) || trigger.dataset.lightboxMeta || "";
    lbDesc.textContent = (isEn && trigger.dataset.lightboxDescEn) || trigger.dataset.lightboxDesc || "";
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
    if (!modal?.hidden && event.key === "Escape") closeResearchModal();
    if (!lightbox?.hidden) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") renderLightbox(activeLightboxIndex - 1);
      if (event.key === "ArrowRight") renderLightbox(activeLightboxIndex + 1);
    }
  });

  /* ========================================================================
     9. COPY EMAIL & CONTACT FORM (FORMSPREE-READY + MAILTO FALLBACK)
     ======================================================================== */
  const copyEmailBtn = document.getElementById("copy-email");
  copyEmailBtn?.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email || TARGET_EMAIL;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = currentLang === "en" ? "Copied!" : "Tersalin!";
      setTimeout(() => {
        copyEmailBtn.textContent = t("contact.copy");
      }, 2000);
    } catch {
      copyEmailBtn.textContent = email;
    }
  });

  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  const copyDraftBtn = document.getElementById("copy-draft");
  const submitBtn = document.getElementById("submit-btn");

  const getFormPayload = () => {
    const data = new FormData(form);
    return {
      nama: String(data.get("nama") || "").trim(),
      email: String(data.get("email") || "").trim(),
      keperluan: String(data.get("keperluan") || "Kolaborasi").trim(),
      pesan: String(data.get("pesan") || "").trim(),
    };
  };

  const validateForm = ({ nama, email, pesan }) => {
    const en = currentLang === "en";
    if (!nama) return en ? "Please enter your full name first." : "Mohon isi nama lengkap Anda terlebih dahulu.";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return en ? "Please enter a valid email address." : "Mohon masukkan alamat email yang valid.";
    }
    if (pesan.length < 10) {
      return en ? "Please write a short message of at least 10 characters." : "Mohon tulis pesan singkat minimal 10 karakter.";
    }
    return "";
  };

  const setStatus = (msg, isError = false) => {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.classList.toggle("is-error", isError);
  };

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = getFormPayload();
    const error = validateForm(payload);
    if (error) {
      setStatus(error, true);
      return;
    }

    if (FORM_ENDPOINT) {
      if (submitBtn) submitBtn.disabled = true;
      setStatus(currentLang === "en" ? "Sending message..." : "Mengirim pesan...");
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            ...payload,
            _subject: `[Portofolio] ${payload.keperluan} — ${payload.nama}`,
          }),
        });
        if (!res.ok) throw new Error("HTTP error");
        form.reset();
        setStatus(
          currentLang === "en"
            ? "Thank you! Your message has been sent directly."
            : "Terima kasih! Pesan Anda berhasil terkirim."
        );
      } catch {
        setStatus(
          currentLang === "en"
            ? "Failed to send directly. Please use 'Copy Message Draft' or email natanaelwongkar14@gmail.com."
            : "Gagal mengirim langsung. Silakan gunakan tombol 'Salin Draf Pesan' atau kirim ke natanaelwongkar14@gmail.com.",
          true
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
      return;
    }

    const subject = `[Portofolio] ${payload.keperluan} — ${payload.nama}`;
    const body = [
      currentLang === "en" ? "Hi Natanael," : "Halo Natanael,",
      "",
      payload.pesan,
      "",
      "---",
      `${currentLang === "en" ? "From" : "Pengirim"}: ${payload.nama}`,
      `Email: ${payload.email}`,
      `${currentLang === "en" ? "Topic" : "Keperluan"}: ${payload.keperluan}`,
    ].join("\n");

    window.location.href = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(
      currentLang === "en"
        ? "Opening your email app with a pre-filled draft. If it doesn't open, click 'Copy Message Draft'."
        : "Aplikasi email dibuka dengan draf pesan Anda. Jika tidak terbuka otomatis, gunakan tombol 'Salin Draf Pesan'."
    );
  });

  copyDraftBtn?.addEventListener("click", async () => {
    const payload = getFormPayload();
    const error = validateForm(payload);
    if (error) {
      setStatus(error, true);
      return;
    }
    const draft = `To: ${TARGET_EMAIL}\nSubject: [Portofolio] ${payload.keperluan} — ${payload.nama}\n\nHalo Natanael,\n\n${payload.pesan}\n\nPengirim: ${payload.nama} (${payload.email})`;
    try {
      await navigator.clipboard.writeText(draft);
      setStatus(
        currentLang === "en"
          ? "Message draft copied to clipboard. You can paste it directly into Gmail or any email client."
          : "Draf pesan berhasil disalin ke clipboard. Anda tinggal menempelkannya di Gmail atau email pilihan Anda."
      );
    } catch {
      setStatus(
        currentLang === "en"
          ? "Could not copy automatically. Please email natanaelwongkar14@gmail.com directly."
          : "Tidak dapat menyalin otomatis. Silakan kirim langsung ke natanaelwongkar14@gmail.com.",
        true
      );
    }
  });

  /* Initial render */
  applyLanguage(currentLang);
})();
