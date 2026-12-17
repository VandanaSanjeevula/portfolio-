// Vandana Sanjeevula — Clinical Dietitian Portfolio Interactivity

const CASE_DATA = {
  "1": {
    specialty: "Cardiac Surgery · CARE Hospitals",
    title: "Case 01: Post-Mitral Valve Replacement, TVR & Maze Procedure",
    profile: "50-year-old female · Height 158 cm · Weight 50 kg · IBW 56 kg · BMI 20.08 kg/m² (Well-nourished)",
    diagnosis:
      "Chronic Rheumatic Heart Disease, severe mitral regurgitation & stenosis, moderate TR with PAH, atrial fibrillation; underwent MVR (mechanical valve) + tricuspid valve repair (bicuspidization) + Maze procedure.",
    rda: "1,700 kcal/day · 84 g protein/day",
    recall: "880.2 kcal · 35.82 g protein",
    prescribed: "1,707 kcal · 83.7 g protein (+7 kcal / -0.3 g vs RDA)",
    progression:
      "Pre-op: Normal Diet → Surgery Day: NBM → POD-1: Clear Liquid + Low Vitamin K → POD-2 to Discharge: Soft Diet + Low Vitamin K.",
    labs: [
      ["Hemoglobin", "12.9 g/dL", "8.9 g/dL", "Post-op drop; hematinic & protein support"],
      ["Random Blood Sugar", "102 mg/dL", "95 mg/dL", "Normoglycemic"],
      ["Urea / Creatinine", "30 / 0.85 mg/dL", "21 / 0.73 mg/dL", "Normal renal function"],
      ["Sodium / Potassium", "129 / 4.1 mEq/L", "131 / 4.5 mEq/L", "Mild admission hyponatremia corrected"]
    ],
    meals: [
      ["Early Morning", "Ensure Plus (4 scoops in 150 mL water)", "149.3", "6.9"],
      ["Breakfast", "Dosa (20 g rice, 10 g black gram) + Tomato chutney (100 g)", "119.9", "4.6"],
      ["Mid-Morning", "Apple (100 g)", "62.6", "0.2"],
      ["Lunch", "Pulka (30 g), Rice (30 g), Drumstick curry, Ladies finger curry, Dal, Paneer (50 g), Curd (100 g), Oil (5 mL)", "686.1", "42.6"],
      ["Evening Snack", "Makhana (10 g) + Walnuts (5 g)", "66.6", "1.9"],
      ["Dinner", "Jowar pulka (30 g), Rice (30 g), Dal, Chicken curry (50 g), Dondakai curry, Curd (100 g), Oil (5 mL)", "549.6", "24.39"],
      ["Bedtime", "Milk (100 mL)", "72.9", "3.2"]
    ],
    counselling: [
      "Low / consistent Vitamin K counselling due to Acitrom anticoagulation: avoid sudden spikes from broccoli, cabbage, spinach, kale, fenugreek leaves, green peas, and high-Vitamin K plant oils.",
      "High-protein lean sources (egg whites, chicken, low-fat paneer, legumes, soya) for surgical wound healing and blood restoration.",
      "Omega-3 sources (walnuts, almonds) and saturated/trans-fat restriction with low-salt herbs/spices."
    ],
    repoUrl: "https://github.com/VandanaSanjeevula/CARE-HOSPITAL-INTERSHIP-WORK/blob/main/case-studies/01-mitral-valve-replacement.md"
  },
  "2": {
    specialty: "Pulmonology · CARE Hospitals",
    title: "Case 02: Interstitial Lung Disease (Sjögren's) + Type 2 Diabetes",
    profile: "62-year-old female · Height 162 cm · Weight 80 kg · IBW 60 kg · BMI 30.48 kg/m² (Grade-I Obesity)",
    diagnosis:
      "Acute exacerbation of Interstitial Lung Disease (Sjögren's) with Type I Respiratory Failure s/p bronchoscopy; comorbidities: T2DM, Hypertension, Hypothyroidism, past EPTB.",
    rda: "1,600 kcal/day · 88 g protein/day",
    recall: "1,360.18 kcal · 45.18 g protein",
    prescribed: "1,596 kcal · 86.3 g protein (-3.4 kcal / -1.7 g vs RDA)",
    progression: "Diabetic Normal Diet maintained throughout admission with steroid & glycemic supervision.",
    labs: [
      ["Hemoglobin", "11.4 g/dL", "—", "Baseline CBC check"],
      ["Total WBC", "7,000 /mm³", "—", "Normal range"],
      ["Random Blood Sugar", "203 mg/dL", "108 mg/dL", "Improved glycemic stability by discharge"]
    ],
    meals: [
      ["Early Morning", "Ensure Diabetes Care (4 scoops in 150 mL water)", "149.3", "6.9"],
      ["Breakfast", "Pesarattu (20 g green gram, 10 g rice) + Mint chutney (100 g)", "131.3", "10.2"],
      ["Mid-Morning", "Papaya (100 g)", "23.9", "0.5"],
      ["Lunch", "Pulka (60 g), Rice (30 g), Cabbage curry, Fenugreek dal, Cluster beans, Egg white (50 g), Curd (100 g)", "596.5", "28.0"],
      ["Evening Snack", "Mixed Sprouts (green gram, chana, carrot, onion)", "96.0", "6.5"],
      ["Dinner", "Pulka (30 g), Rice (30 g), Paneer curry (50 g), Mix veg curry, Red gram dal, Curd (100 g), Oil (5 mL)", "600.2", "30.3"],
      ["Bedtime", "Buttermilk (20 mL)", "18.0", "0.9"]
    ],
    counselling: [
      "High protein intake to prevent steroid-induced muscle wasting (Prednisolone 20 mg) and preserve respiratory muscle strength.",
      "Small, frequent meals and limiting gas-forming foods (excess beans, carbonated drinks, radish) to ease diaphragmatic pressure during breathing.",
      "3 g/day salt restriction, complex low-GI carbs without added sugar, adequate calcium/vitamin D, and anti-inflammatory foods (turmeric, omega-3s)."
    ],
    repoUrl: "https://github.com/VandanaSanjeevula/CARE-HOSPITAL-INTERSHIP-WORK/blob/main/case-studies/02-interstitial-lung-disease.md"
  },
  "3": {
    specialty: "Nephrology · CARE Hospitals",
    title: "Case 03: Chronic Kidney Disease (Stage 5, Non-Dialysis) + T2DM + DCM",
    profile: "43-year-old male · Height 164 cm · Weight 90 kg · IBW 64 kg · BMI 33.4 kg/m² (Obese Class-I)",
    diagnosis:
      "CKD Stage 5 (medical non-dialysis management), Type 2 Diabetes Mellitus, Systemic Hypertension, Dilated Cardiomyopathy (EF 40%), anemia.",
    rda: "1,600 kcal/day · 76 g protein/day · 1,000–1,500 mL fluid · 3 g salt",
    recall: "1,398.0 kcal · 54.19 g protein",
    prescribed: "1,608 kcal · 77.9 g protein (+8 kcal / +1.9 g vs RDA)",
    progression: "Days 1–2: Diabetic Normal Diet → Days 3–4: Diabetic Normal Diet + Salt Restricted.",
    labs: [
      ["Blood Urea", "85 mg/dL", "84 mg/dL", "Uremia requiring controlled protein & energy sparing"],
      ["Serum Creatinine", "5.16 mg/dL", "4.96 mg/dL", "Stage 5 pre-dialysis renal dysfunction"],
      ["Sodium / Potassium", "137 / 3.9 mEq/L", "137 / 3.6 mEq/L", "Normal electrolytes; preventive K+ counselling"],
      ["Random Blood Sugar", "133 mg/dL", "107 mg/dL", "Improved glycemic control"]
    ],
    meals: [
      ["Early Morning", "Resource Renal (4 scoops in 100 mL water)", "156.0", "4.0"],
      ["Breakfast", "Poha (30 g rice flakes) + Boiled egg white (50 g)", "132.3", "8.3"],
      ["Mid-Morning", "Guava (100 g) + Almonds (5 g)", "78.7", "2.0"],
      ["Lunch", "Pulka (30 g), Rice (30 g), Tomato dal, Cauliflower curry, Soya chunks (30 g), Curd (100 g), Oil (5 mL)", "564.4", "33.8"],
      ["Evening Snack", "Ragi java (30 g)", "96.2", "3.2"],
      ["Dinner", "Jowar pulka (30 g), Bottle gourd curry, Daliya upma, Amaranth dal, Beans curry, Curd (100 g), Oil (5 mL)", "508.2", "23.4"],
      ["Bedtime", "Milk (100 mL)", "72.9", "3.2"]
    ],
    counselling: [
      "Demonstrated potassium leaching for vegetables and pulses (cut small, soak in warm water, discard water, boil in fresh water) to reduce hyperkalemia risk.",
      "Strict fluid tracking (1,000–1,500 mL/day across water, milk, soups, curd) and 3 g/day salt limit; avoid potassium-based salt substitutes.",
      "Avoid high-K items (banana, orange, potato, tomato, dried fruits) while favoring low-K fruits/vegetables within portion guidance."
    ],
    repoUrl: "https://github.com/VandanaSanjeevula/CARE-HOSPITAL-INTERSHIP-WORK/blob/main/case-studies/03-chronic-kidney-disease.md"
  },
  "4": {
    specialty: "Hepatology · CARE Hospitals",
    title: "Case 04: Early Chronic Liver Disease (Alcoholic Hepatitis) + T2DM",
    profile: "42-year-old male · Height 170 cm · Weight 64 kg · IBW 70 kg · BMI 22.1 kg/m² (Moderately Malnourished)",
    diagnosis:
      "Alcoholic Hepatitis, Early Chronic Liver Disease with Type 2 Diabetes Mellitus & Hypertension; hypoalbuminemia (2.7 g/dL at assessment).",
    rda: "1,800 kcal/day · 85 g protein/day",
    recall: "1,193 kcal · 37.7 g protein",
    prescribed: "1,790 kcal · 84.3 g protein (-10 kcal / -0.6 g vs RDA)",
    progression: "Diabetic Normal Diet + High-Protein Diet maintained throughout inpatient stay.",
    labs: [
      ["Total / Direct Bilirubin", "22.45 / 11.00 mg/dL", "20.44 / 10.93 mg/dL", "Downward trend with hepatoprotective therapy"],
      ["SGPT / SGOT", "69.9 / 148.3 U/L", "80.1 / 166.1 U/L", "Hepatocellular stress requiring zero alcohol"],
      ["Serum Albumin", "2.8 g/dL", "3.0 g/dL", "Improving hepatic protein synthesis"],
      ["Total Protein", "6.1 g/dL", "6.9 g/dL", "Positive response to high-protein diet"]
    ],
    meals: [
      ["Early Morning", "Resource Hepatic (5 scoops in 150 mL water)", "170.0", "10.08"],
      ["Breakfast", "Idli (20 g parboiled rice, 20 g black gram) + Tomato chutney (100 g)", "170.6", "6.7"],
      ["Mid-Morning", "Papaya (100 g)", "23.9", "0.5"],
      ["Lunch", "Pulka (30 g), Rice (30 g), Ridge gourd curry, Spinach curry, Dal, Egg white (50 g), Curd (100 g), Oil (5 mL)", "495.0", "25.2"],
      ["Evening Snack", "Ragi java (30 g) + Makhana (10 g)", "130.9", "4.1"],
      ["Dinner", "Pulka (60 g), Rice (30 g), Fenugreek dal, Cabbage curry, Plantain curry, Egg white (50 g), Oil (5 mL)", "629.5", "28.7"],
      ["Bedtime", "Resource Hepatic (5 scoops in 150 mL water)", "170.0", "10.08"]
    ],
    counselling: [
      "BCAA-enriched protein support (Resource Hepatic twice daily + egg whites, pulses, dairy) to restore albumin and prevent skeletal muscle catabolism.",
      "Moderate complex carbohydrates to stabilize blood glucose without worsening hepatic fat accumulation.",
      "Oil limited to 4–5 tsp/day (~0.5 L/month, rotating oils), zero alcohol, and avoidance of unprescribed hepatotoxic drugs."
    ],
    repoUrl: "https://github.com/VandanaSanjeevula/CARE-HOSPITAL-INTERSHIP-WORK/blob/main/case-studies/04-chronic-liver-disease.md"
  },
  "5": {
    specialty: "Neurology / Critical Care · CARE Hospitals",
    title: "Case 05: Status Epilepticus & Acute Stroke — Ryles Tube Feeds",
    profile: "71-year-old male · Height 162 cm · Weight 63 kg · IBW 62 kg · BMI 24.2 kg/m² (Failed Swallow Eval)",
    diagnosis:
      "Convulsive Status Epilepticus, Acute Ischemic Stroke (multifocal infarcts), Erosive Pangastritis, Esophageal Moniliasis, T2DM, Hypertension, CAD, Dementia; discharged on Ryles Tube feeds.",
    rda: "1,800 kcal/day · 82 g protein/day",
    recall: "972.56 kcal · 41.93 g protein (pre-admission oral)",
    prescribed: "1,812.2 kcal · 85.4 g protein (9 feeds/day · 900 mL+ flushes)",
    progression:
      "Admission: NBM → Initial RT (Ensure Diabetes Care 100 mL × 9 = 1,356 kcal) → Loose stools switch to Peptamen (1,500 kcal) → Stabilized back on Ensure Diabetes Care → Discharge RT (150 mL × 9).",
    labs: [
      ["Random Blood Sugar", "128 mg/dL (GRBS 288)", "133 mg/dL", "Stabilized glycemic control via diabetic formula"],
      ["Blood Urea / Creatinine", "44 / 1.10 mg/dL", "21 / 0.94 mg/dL", "Improved hydration & renal clearance"],
      ["Sodium / Potassium", "126 / 3.0 mEq/L", "134 / 3.2 mEq/L", "Hyponatremia & hypokalemia corrected"],
      ["Total WBC", "14,700 /mm³", "9,300 /mm³", "Normalized by discharge"]
    ],
    meals: [
      ["6 Formula Feeds (RT)", "Ensure Plus (5 scoops in 150 mL water) across 2nd-hourly schedule", "1,812.2 (combined)", "85.4 (combined)"],
      ["3 Kitchen Feeds (RT)", "Blenderized & strained oats/ragi/soya/dal/almond/skimmed milk blend, liquid khichdi, strained veg soup/juice (150 mL each)", "Included in 9-feed total", "Included in 9-feed total"]
    ],
    counselling: [
      "Administer 9 bolus feeds/day every 2 hours (8 AM to 12 AM) at 150 mL/feed.",
      "Elevate head of bed to 45° (or two pillows) during and after feeds to prevent aspiration.",
      "Flush Ryles Tube with 20 mL water after every feed; give Resource Fiber Choice (1 sachet in 100 mL water via RT) if >3 days without bowel movement."
    ],
    repoUrl: "https://github.com/VandanaSanjeevula/CARE-HOSPITAL-INTERSHIP-WORK/blob/main/case-studies/05-neuro-enteral-nutrition.md"
  }
};

const CERT_DATA = {
  care: {
    issuer: "CARE Hospitals · Banjara Hills, Hyderabad",
    title: "Department of Dietetics & Nutrition — Internship Certificate",
    img: "assets/images/cert-care.jpg",
    pdf: "assets/certificates/care-hospitals-internship-certificate.pdf",
    caption: "Completed clinical nutrition internship from 02 April 2025 to 01 June 2025 (issued 03 July 2025)."
  },
  ankura: {
    issuer: "Ankura Hospital for Women & Children · L.B. Nagar",
    title: "Dietetics Department — 3-Month Internship Certificate",
    img: "assets/images/cert-ankura.jpg",
    pdf: "assets/certificates/ankura-hospital-internship-certificate.pdf",
    caption: "Completed 3-month dietetics internship from 16 July 2024 to 23 October 2024 under Clinical Dietitian Mahevish Tabassum (M.Sc., RD)."
  },
  award: {
    issuer: "IMPNPR-2026 International Conference · Hyderabad",
    title: "Certificate of Appreciation — Best Oral / Poster Presentation",
    img: "assets/images/award-impnpr-2026.jpg",
    caption: "Awarded for 'Evaluation of Nutritional Potential and Value-Added Food Product Development of Trianthema decandra' (12–14 Feb 2026)."
  },
  participation: {
    issuer: "IMPNPR-2026 International Conference · Hyderabad",
    title: "Certificate of Participation — Paper Presentation",
    img: "assets/images/participation-impnpr-2026.jpg",
    caption: "Presented research paper at The First International Conference on Innovations in Medicinal Plants and Natural Products Research (12–14 Feb 2026)."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Filter case studies
  const filterBtns = document.querySelectorAll(".filter-btn");
  const caseCards = document.querySelectorAll("#cases-grid .case-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      caseCards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  // Modal helpers
  let lastTrigger = null;
  function openModal(modal, trigger) {
    lastTrigger = trigger || document.activeElement;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }
  function closeModal(modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  // Case study modal
  const caseModal = document.getElementById("case-modal");
  const caseModalBadge = document.getElementById("case-modal-badge");
  const caseModalTitle = document.getElementById("case-modal-title");
  const caseModalBody = document.getElementById("case-modal-body");
  const caseModalClose = document.getElementById("case-modal-close");

  document.querySelectorAll("[data-case-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = CASE_DATA[btn.dataset.caseId];
      if (!c) return;
      caseModalBadge.textContent = c.specialty;
      caseModalTitle.textContent = c.title;

      const labsRows = c.labs
        .map(
          ([param, adm, disch, note]) =>
            `<tr><td><strong>${param}</strong></td><td>${adm}</td><td>${disch}</td><td>${note}</td></tr>`
        )
        .join("");

      const mealRows = c.meals
        .map(
          ([meal, desc, kcal, pro]) =>
            `<tr><td><strong>${meal}</strong></td><td>${desc}</td><td>${kcal}</td><td>${pro}</td></tr>`
        )
        .join("");

      const counselItems = c.counselling.map((item) => `<li>${item}</li>`).join("");

      caseModalBody.innerHTML = `
        <p style="margin-top:0; color:var(--text-muted); font-size:0.93rem;">
          <strong>De-Identified Profile:</strong> ${c.profile}<br/>
          <strong>Diagnosis &amp; Context:</strong> ${c.diagnosis}
        </p>

        <div class="modal-grid">
          <div class="modal-stat"><span>Baseline 24-Hr Recall</span><strong>${c.recall}</strong></div>
          <div class="modal-stat"><span>RDA Target</span><strong>${c.rda}</strong></div>
          <div class="modal-stat"><span>Prescribed Plan</span><strong>${c.prescribed}</strong></div>
        </div>

        <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:14px;">
          <strong>Inpatient Progression:</strong> ${c.progression}
        </p>

        <div class="modal-section-title">Biochemical Monitoring</div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>Parameter</th><th>Admission</th><th>Discharge</th><th>Clinical Context</th></tr></thead>
            <tbody>${labsRows}</tbody>
          </table>
        </div>

        <div class="modal-section-title">Prescribed Meal / Feed Schedule</div>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>Window</th><th>Menu / Formula</th><th>Energy (kcal)</th><th>Protein (g)</th></tr></thead>
            <tbody>${mealRows}</tbody>
          </table>
        </div>

        <div class="modal-section-title">Discharge Counselling &amp; Rationale</div>
        <ul class="exp-list">${counselItems}</ul>

        <div class="exp-footer">
          <a class="btn btn-primary btn-sm" href="${c.repoUrl}" target="_blank" rel="noopener noreferrer">
            Open Full Case Documentation on GitHub ↗
          </a>
        </div>
      `;
      openModal(caseModal, btn);
    });
  });

  if (caseModalClose) {
    caseModalClose.addEventListener("click", () => closeModal(caseModal));
  }

  // Certificate lightbox modal
  const certModal = document.getElementById("cert-modal");
  const certModalIssuer = document.getElementById("cert-modal-issuer");
  const certModalTitle = document.getElementById("cert-modal-title");
  const certModalBody = document.getElementById("cert-modal-body");
  const certModalClose = document.getElementById("cert-modal-close");

  document.querySelectorAll("[data-cert-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cert = CERT_DATA[btn.dataset.certId];
      if (!cert) return;
      certModalIssuer.textContent = cert.issuer;
      certModalTitle.textContent = cert.title;
      const pdfBtn = cert.pdf
        ? `<a class="btn btn-primary btn-sm" href="${cert.pdf}" target="_blank" rel="noopener noreferrer">Open Official PDF ↗</a>`
        : "";
      certModalBody.innerHTML = `
        <img class="lightbox-img" src="${cert.img}" alt="${cert.title}" />
        <p style="color:var(--text-muted); font-size:0.9rem; margin:14px 0;">${cert.caption}</p>
        ${pdfBtn ? `<div class="exp-footer">${pdfBtn}</div>` : ""}
      `;
      openModal(certModal, btn);
    });
  });

  if (certModalClose) {
    certModalClose.addEventListener("click", () => closeModal(certModal));
  }

  [caseModal, certModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (caseModal && caseModal.classList.contains("open")) closeModal(caseModal);
      if (certModal && certModal.classList.contains("open")) closeModal(certModal);
    }
  });

  // Toast helper
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // Copy email
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = "vandana91331@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast("Copied vandana91331@gmail.com");
      } catch {
        showToast("Email: vandana91331@gmail.com");
      }
    });
  }

  // Inquiry mailto composer
  const form = document.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("inq-name").value.trim();
      const org = document.getElementById("inq-org").value.trim();
      const subject = document.getElementById("inq-subject").value.trim();
      const message = document.getElementById("inq-message").value.trim();

      const fullSubject = org ? `${subject} — ${org}` : subject;
      const body = `Hello Vandana,\n\n${message}\n\nBest regards,\n${name}${org ? `\n${org}` : ""}`;
      const mailto = `mailto:vandana91331@gmail.com?subject=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      showToast("Opening email draft to vandana91331@gmail.com");
    });
  }
});
