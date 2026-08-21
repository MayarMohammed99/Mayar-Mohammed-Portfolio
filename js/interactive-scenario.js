/* ==========================================================================
   MAYAR MOHAMMED - LIVE E-LEARNING INTERACTIVE SCENARIO SIMULATOR
   Demonstrating Articulate Storyline & Action Mapping Decision Trees
   ========================================================================== */

const SCENARIOS = [
  {
    id: "ai_privacy",
    title: "Scenario 1: Responsible AI - Data Confidentiality",
    badge: "AI Compliance Module",
    question: "You are an intern teacher using AI to summarize end-of-term student reviews. The dataset contains full student names, IDs, and health notes. How do you proceed?",
    options: [
      {
        text: "Copy & paste the raw spreadsheet directly into ChatGPT for an immediate summary.",
        correct: false,
        feedback: "❌ <strong>HR Compliance Violation!</strong> Uploading raw PII (Personally Identifiable Information) to public LLM servers violates data protection policies and triggers an HR compliance audit.",
        badgeText: "High Security Risk",
        badgeColor: "#CF4173"
      },
      {
        text: "Mask all sensitive fields first (e.g., [Student_A], [ID_Hidden]) before running the AI prompt.",
        correct: true,
        feedback: "✅ <strong>Pillar 1 Mastery: Confidentiality!</strong> Perfect! Masking data protects privacy while maximizing AI productivity. School management commends your ethical workflow.",
        badgeText: "Safe & Compliant",
        badgeColor: "#28A745"
      },
      {
        text: "Refuse to use AI entirely and manually summarize 200 reviews line-by-line.",
        correct: false,
        feedback: "⚠️ <strong>Missed Innovation Potential.</strong> While compliant, responsible AI masking allows you to automate tasks safely, saving over 5 hours of administrative work.",
        badgeText: "Low Efficiency",
        badgeColor: "#FFC107"
      }
    ]
  },
  {
    id: "deescalation_csat",
    title: "Scenario 2: Customer Service De-Escalation",
    badge: "High-CSAT Operations",
    question: "A client calls furious: 'Your software crashed during my live presentation and I lost an account!' What is your immediate response?",
    options: [
      {
        text: "Please calm down, sir. System outages happen, and shouting won't resolve it.",
        correct: false,
        feedback: "❌ <strong>Escalation Trigger Activated!</strong> Telling an upset client to 'calm down' invalidates their frustration, escalating tension and causing CSAT scores to plummet.",
        badgeText: "CSAT Drop",
        badgeColor: "#CF4173"
      },
      {
        text: "I hear how critical this presentation was, and I sincerely apologize. I am pulling up your logs right now to investigate.",
        correct: true,
        feedback: "✅ <strong>De-Escalation Excellence!</strong> Empathetic validation + immediate ownership cools down tension, restores trust, and protects client retention.",
        badgeText: "High CSAT Result",
        badgeColor: "#28A745"
      },
      {
        text: "That sounds like a local network error on your end. Did you check your Wi-Fi?",
        correct: false,
        feedback: "⚠️ <strong>Defensive Response.</strong> Shifting blame before investigating causes client frustration and leads to supervisor escalations.",
        badgeText: "Blame Deflection",
        badgeColor: "#FFC107"
      }
    ]
  }
];

let currentScenarioIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
  renderScenario(currentScenarioIndex);
});

function renderScenario(index) {
  const container = document.getElementById('interactiveSimulator');
  if (!container) return;

  const scenario = SCENARIOS[index];

  container.innerHTML = `
    <div class="sim-container">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
        <span class="sim-step-badge">${scenario.badge}</span>
        <div style="display: flex; gap: 0.5rem;">
          <button onclick="switchScenario(0)" class="btn-sm" style="color: ${index === 0 ? 'var(--color-warm-cream)' : 'rgba(255,255,255,0.6)'}; font-size: 0.85rem; font-weight: 700;">Scenario 1</button>
          <button onclick="switchScenario(1)" class="btn-sm" style="color: ${index === 1 ? 'var(--color-warm-cream)' : 'rgba(255,255,255,0.6)'}; font-size: 0.85rem; font-weight: 700;">Scenario 2</button>
        </div>
      </div>
      
      <h3 style="color: #FFFFFF; font-size: 1.1rem; opacity: 0.9; margin-bottom: 0.25rem;">${scenario.title}</h3>
      <p class="sim-question">${scenario.question}</p>
      
      <div class="sim-options-grid">
        ${scenario.options.map((opt, i) => `
          <button class="sim-option-btn" onclick="selectOption(${index}, ${i})">
            <span class="sim-option-marker">${String.fromCharCode(65 + i)}</span>
            <span>${opt.text}</span>
          </button>
        `).join('')}
      </div>

      <div class="sim-feedback-box" id="simFeedback"></div>
    </div>
  `;
}

window.selectOption = function(scenarioIdx, optionIdx) {
  const scenario = SCENARIOS[scenarioIdx];
  const option = scenario.options[optionIdx];
  const feedbackBox = document.getElementById('simFeedback');

  if (feedbackBox) {
    feedbackBox.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
        <span style="background: ${option.badgeColor}; color: #FFFFFF; font-size: 0.75rem; font-weight: 700; padding: 0.2rem 0.6rem; border-radius: 4px;">
          ${option.badgeText}
        </span>
      </div>
      <p style="color: var(--color-primary); font-size: 1rem; line-height: 1.6;">${option.feedback}</p>
      <button onclick="renderScenario(${scenarioIdx})" class="btn btn-secondary" style="margin-top: 1rem; padding: 0.4rem 1rem; font-size: 0.85rem;">
        🔄 Retry Scenario
      </button>
    `;
    feedbackBox.classList.add('active');
  }
};

window.switchScenario = function(index) {
  currentScenarioIndex = index;
  renderScenario(index);
};
