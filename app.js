const assessmentBank = {
  software: {
    label: "Software Engineering & Web Development",
    skills: ["REST API Design & Security", "Database Optimization", "Version Control & CI/CD Workflows"],
    bridging: "Eligible for fast-track AWS/Google Cloud Associate certification fee-waiver and direct technical interview placement with partner tech employers.",
    questions: [
      {
        q: "1. A production API endpoint handling user profile updates is experiencing slow response times under high load. What is the best first diagnostic and optimization step?",
        options: [
          "Disable authentication checks to speed up request processing",
          "Analyze slow database queries, add appropriate indexing, and implement response caching",
          "Restart the server every 10 minutes automatically"
        ],
        correct: 1
      },
      {
        q: "2. How should sensitive API keys and database credentials be managed in a modern web application?",
        options: [
          "Hardcoded directly in frontend JavaScript files for fast access",
          "Committed to a private Git repository inside config.js",
          "Stored in server-side environment variables (.env) excluded from version control"
        ],
        correct: 2
      },
      {
        q: "3. Which HTTP status code should an API return when a user is authenticated, but lacks permission to access an admin resource?",
        options: [
          "403 Forbidden",
          "200 OK",
          "404 Not Found"
        ],
        correct: 0
      }
    ]
  },
  data: {
    label: "Data Analysis & Business Intelligence",
    skills: ["Data Cleaning & ETL Integrity", "SQL Aggregation & Reporting", "KPI Visualization & Stakeholder Insights"],
    bridging: "Recommended for Microsoft Power BI / Google Data Analytics micro-credential voucher and placement in remote BI analyst fellowships.",
    questions: [
      {
        q: "1. You receive a donor disbursement dataset where 8% of rows contain missing regional codes. What is the most rigorous approach before reporting totals?",
        options: [
          "Delete all rows with missing values without documenting it",
          "Audit the source records to impute missing codes where possible, flag unresolved rows as 'Unassigned', and document the assumption",
          "Assign all missing rows to the largest region"
        ],
        correct: 1
      },
      {
        q: "2. Which SQL clause is used to filter the results of an aggregate function like COUNT() or SUM()?",
        options: [
          "WHERE",
          "ORDER BY",
          "HAVING"
        ],
        correct: 2
      },
      {
        q: "3. When presenting monthly beneficiary growth to executive partners, which visualization best shows trends over 12 months?",
        options: [
          "A multi-color 3D pie chart",
          "A clean line chart with clear axis labels and milestone annotations",
          "A raw 500-row spreadsheet table"
        ],
        correct: 1
      }
    ]
  },
  finance: {
    label: "Accounting & Financial Management",
    skills: ["IFRS / GAAP Reconciliation", "Grant & Budget Compliance", "Cash Flow Forecasting"],
    bridging: "Recommended for ACCA/CPA bridging module waiver and local tax/statutory compliance orientation.",
    questions: [
      {
        q: "1. During month-end bank reconciliation, you notice a supplier check issued on the 29th has not yet cleared the bank. How should this be treated?",
        options: [
          "Deduct it from the bank statement balance as an outstanding check",
          "Cancel the expense in the general ledger until next month",
          "Record it as miscellaneous income"
        ],
        correct: 0
      },
      {
        q: "2. Under accrual accounting, when should revenue from a completed 3-month consulting contract be recognized?",
        options: [
          "Only when the client eventually transfers cash",
          "As the services are earned and delivered over the contract period",
          "Before any work begins"
        ],
        correct: 1
      },
      {
        q: "3. What is the primary purpose of segregating duties between the person who approves invoices and the person who executes bank payments?",
        options: [
          "To slow down vendor payments",
          "To reduce internal fraud risk and catch errors through dual control",
          "To eliminate the need for annual audits"
        ],
        correct: 1
      }
    ]
  },
  healthcare: {
    label: "Healthcare & Public Health Administration",
    skills: ["Epidemiological Triage & Protocol", "Patient Data Confidentiality", "Health Supply Chain Logistics"],
    bridging: "Eligible for host-country Medical/Health Council credential mapping support and NGO clinical operations fellowships.",
    questions: [
      {
        q: "1. In a primary clinic facing a sudden spike in acute watery diarrhea cases, what is the immediate public health priority alongside patient rehydration?",
        options: [
          "Wait 30 days for quarterly reporting before notifying health authorities",
          "Initiate infection prevention controls, isolate suspected cases, and alert the local disease surveillance team immediately",
          "Close the clinic to all incoming patients"
        ],
        correct: 1
      },
      {
        q: "2. How should patient medical records be handled when coordinating referrals between partner clinics?",
        options: [
          "Shared via encrypted, access-controlled channels with informed patient consent",
          "Posted in public messaging groups for faster response",
          "Sent without patient identifiers or medical history"
        ],
        correct: 0
      },
      {
        q: "3. Which inventory practice prevents stockouts of essential cold-chain vaccines?",
        options: [
          "Ordering supplies only after shelves are completely empty",
          "Maintaining buffer stock thresholds, continuous temperature logs, and First-Expiry-First-Out (FEFO) rotation",
          "Storing all vaccines at room temperature"
        ],
        correct: 1
      }
    ]
  }
};

let candidateData = {};

document.getElementById("profile-form").addEventListener("submit", function (e) {
  e.preventDefault();
  candidateData = {
    name: document.getElementById("fullName").value.trim(),
    location: document.getElementById("currentLocation").value.trim(),
    domainKey: document.getElementById("domain").value,
    experience: document.getElementById("experienceYears").value,
    docStatus: document.getElementById("missingDocStatus").value,
    summary: document.getElementById("priorSummary").value.trim()
  };

  renderAssessment(candidateData.domainKey);
  goToStep(2);
});

function renderAssessment(domainKey) {
  const domainObj = assessmentBank[domainKey];
  document.getElementById("domain-badge").textContent = domainObj.label;
  const container = document.getElementById("questions-container");
  container.innerHTML = "";

  domainObj.questions.forEach((item, index) => {
    const qDiv = document.createElement("div");
    qDiv.className = "question-block";

    let optionsHTML = "";
    item.options.forEach((opt, optIdx) => {
      optionsHTML += `
        <label class="option-label">
          <input type="radio" name="q${index}" value="${optIdx}" required />
          <span>${opt}</span>
        </label>
      `;
    });

    qDiv.innerHTML = `<p>${item.q}</p>${optionsHTML}`;
    container.appendChild(qDiv);
  });
}

document.getElementById("quiz-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const domainObj = assessmentBank[candidateData.domainKey];
  let correctCount = 0;

  domainObj.questions.forEach((item, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);
    if (selected && parseInt(selected.value, 10) === item.correct) {
      correctCount++;
    }
  });

  const scorePercent = Math.round((correctCount / domainObj.questions.length) * 100);
  generatePassport(scorePercent, domainObj);
  goToStep(3);
});

function generatePassport(scorePercent, domainObj) {
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const today = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

  document.getElementById("cert-id").textContent = `SBV-2026-${randomCode}`;
  document.getElementById("cert-date").textContent = today;
  document.getElementById("cert-score").textContent = `${scorePercent}%`;

  document.getElementById("out-name").textContent = candidateData.name;
  document.getElementById("out-location").textContent = candidateData.location;
  document.getElementById("out-domain").textContent = domainObj.label;
  document.getElementById("out-exp").textContent = candidateData.experience;
  document.getElementById("out-doc").textContent = candidateData.docStatus;
  document.getElementById("out-summary").textContent = `"${candidateData.summary}"`;

  const skillsUl = document.getElementById("out-skills");
  skillsUl.innerHTML = "";
  domainObj.skills.forEach(skill => {
    const li = document.createElement("li");
    li.textContent = skill;
    skillsUl.appendChild(li);
  });

  const bridgingText = scorePercent >= 67
    ? `<strong>Passed Practical Validation (${scorePercent}%):</strong> ${domainObj.bridging}`
    : `<strong>Bridging Upskilling Recommended (${scorePercent}%):</strong> Candidate demonstrates foundational domain familiarity. Recommended for a 4-week targeted skills bootcamp before re-taking final employer certification.`;

  document.getElementById("out-bridging").innerHTML = bridgingText;
}

function goToStep(stepNumber) {
  [1, 2, 3].forEach(num => {
    document.getElementById(`section-${num}`).classList.add("hidden");
    document.getElementById(`step-ind-${num}`).classList.remove("active");
  });
  document.getElementById(`section-${stepNumber}`).classList.remove("hidden");
  document.getElementById(`step-ind-${stepNumber}`).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function copyVerificationLink() {
  const id = document.getElementById("cert-id").textContent;
  const name = document.getElementById("out-name").textContent;
  const score = document.getElementById("cert-score").textContent;
  const domain = document.getElementById("out-domain").textContent;

  const text = `SkillBridge Verify Passport | Candidate: ${name} | Field: ${domain} | Score: ${score} | Verification ID: ${id}`;
  navigator.clipboard.writeText(text).then(() => {
    document.getElementById("copy-feedback").textContent = "Verification summary copied to clipboard! Ready to paste into job applications or LinkedIn.";
  });
}

function resetApp() {
  document.getElementById("profile-form").reset();
  document.getElementById("copy-feedback").textContent = "";
  goToStep(1);
}