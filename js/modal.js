/* ==========================================================================
   MAYAR MOHAMMED - CASE STUDY MODAL MANAGER WITH STORYBOARD GALLERY
   ========================================================================== */

const PROJECTS_DATA = {
  kanji: {
    title: "Nature-Themed Kanji: Interactive Japanese for Young Learners",
    tagline: "An engaging, story-driven e-learning module that transforms complex Japanese Kanji into fun visual experiences.",
    image: "assets/images/kanji_project.png",
    category: "Language & K-12",
    audience: "5th-grade elementary school students with no prior knowledge of Kanji",
    responsibilities: "Instructional Design, Storyboarding, Scriptwriting, and E-Learning Development",
    tools: "Google Docs, Articulate Storyline 360, Vecteezy, Freepik, and ChatGPT",
    problem: "Early elementary students often struggle to understand abstract Japanese Kanji characters and can feel overwhelmed by complex stroke orders.",
    solution: "Teaches students foundational Kanji through nature-inspired storytelling and interactive activities, connecting real-world elements (sun, moon, tree, river) directly to their written roots.",
    storyboard: [
      "Developed a structured text-based storyboard acting as the architectural blueprint for the module.",
      "Immersed young learners in visual discovery where nature elements transform dynamically into Kanji characters.",
      "Embedded gamified guessing games, drag-and-drop matching, and instant auditory feedback loops in Articulate Storyline 360.",
      "Designed age-appropriate UI components with high-contrast visual cues and encouraging retry loops."
    ],
    storyboardImages: [
      { url: "assets/images/kanji_storyboard_2.png", title: "Screens 2 & 3: Goals & Concept Storyboard Blueprint" },
      { url: "assets/images/kanji_storyboard_1.png", title: "Game Results Feedback Layers (Pass/Fail Logic)" }
    ],
    reviewUrl: "https://360.articulate.com/review/content/a0caedd8-3f83-4301-a9c7-20a233a1308c/review",
    oneDriveUrl: "https://1drv.ms/u/c/452ca6231a27f760/IQAY4_6eXjMVTabgOVSWWsM3AVtS1kSwFyQgPwzQL3lvlU4?e=HrMDDv"
  },
  deescalation: {
    title: "De-Escalation Essentials: Mastering High-CSAT",
    tagline: "Emotional de-escalation in customer service to build confidence and boost CSAT scores.",
    image: "assets/images/deescalation_project.png",
    category: "Customer Operations",
    audience: "Newly hired customer service agents and interns",
    responsibilities: "Instructional Design, Storyboarding, Scriptwriting, Action Mapping, E-Learning Development, and Graphic & Visual Design",
    tools: "Google Docs, Gemini, Articulate Storyline 360, Vecteezy, Freepik, Adobe Illustrator, and ElevenLabs",
    problem: "New customer support agents frequently struggle when handling frustrated or angry clients, leading to lower CSAT scores, high agent burnout, and customer churn.",
    solution: "Immerses new hires in realistic support scenarios, teaching them how to recognize emotional escalation triggers, apply proven cool-down tactics, and resolve complex issues safely while upholding company standards.",
    storyboard: [
      "Created an action-mapped scenario storyboard simulating authentic customer support calls.",
      "Detailed every dialogue branch, decision point, and consequence path for real-time practice.",
      "Using Articulate Storyline 360, built interactive decision-tree scenarios and custom feedback loops.",
      "Integrated ElevenLabs natural voice audio scripts for authentic call environment simulation."
    ],
    storyboardImages: [
      { url: "assets/images/deescalation_storyboard_2.png", title: "Packet Received Slide: 'Furious Jena' Customer Storyboard" },
      { url: "assets/images/deescalation_storyboard_1.png", title: "Question 1 Consequence Layer (Incorrect Choice Feedback)" },
      { url: "assets/images/deescalation_storyboard_3.png", title: "Articulate Storyline 360: Intro Scene Flow Map" },
      { url: "assets/images/deescalation_storyboard_4.png", title: "Articulate Storyline 360: Decision-Tree Branching Architecture" }
    ],
    reviewUrl: "https://360.articulate.com/review/content/e108bed4-b543-42c8-839e-30ccca3455bb/review",
    oneDriveUrl: null
  },
  ai: {
    title: "Responsible AI at Work: Navigating Innovation & Privacy",
    tagline: "Bridging the gap between generative AI productivity and workplace ethics through high-stakes simulations.",
    image: "assets/images/ai_project.png",
    category: "AI & Tech Compliance",
    audience: "Employees and new hires using AI tools in daily corporate or educational tasks",
    responsibilities: "Instructional Design, Action Mapping, Storyboarding, E-Learning Development, and Graphic & Visual Design",
    tools: "Google Documents, Articulate Storyline 360, Figma, Adobe Illustrator, ElevenLabs, Gemini, Freepik, and Vecteezy",
    problem: "Rapid adoption of generative AI tools leads to critical security risks: confidential data leaks to public backend servers, privacy policy violations, and unverified AI hallucinations in executive reports.",
    solution: "An interactive, scenario-based e-learning module training employees on the 3 Pillars of Responsible AI: Data Confidentiality & Masking, Output Verification, and Transparency.",
    storyboard: [
      "Designed a multi-path workplace simulation centered on a relatable character (an intern teacher at Pinecrest Academy).",
      "Pillar 1 - Confidentiality: Interactive masking exercises for sensitive student and company data prior to prompting.",
      "Pillar 2 - Verification: Fact-checking AI outputs against primary sources to catch hallucinations.",
      "Pillar 3 - Transparency: Disclosing AI assistance openly to leadership.",
      "Consequence Engine: High-stakes feedback loops ranging from simulated HR termination emails for data breaches to management commendations for transparent adoption."
    ],
    storyboardImages: [
      { url: "assets/images/ai_storyboard_1.png", title: "Pillar 1: Data Confidentiality Scenario Blueprint" },
      { url: "assets/images/ai_storyboard_2.png", title: "Pillar 1: Question Branching & Mentor Advice Layer" }
    ],
    reviewUrl: "https://360.articulate.com/review/content/3e5b4f3d-3e21-41f8-8d3e-28e46e5dcdea/review",
    oneDriveUrl: null
  }
};

// Modal DOM Controller
document.addEventListener('DOMContentLoaded', () => {
  createModalStructure();
});

function createModalStructure() {
  const modalOverlay = document.createElement('div');
  modalOverlay.className = 'modal-overlay';
  modalOverlay.id = 'caseStudyModal';
  
  modalOverlay.innerHTML = `
    <div class="modal-container" role="dialog" aria-modal="true">
      <button class="modal-close-btn" onclick="closeProjectModal()" aria-label="Close modal">✕</button>
      <div class="modal-header-hero">
        <img src="" alt="" class="modal-hero-img" id="modalHeroImg">
      </div>
      <div class="modal-body">
        <div class="section-tag" id="modalCategory">Category</div>
        <h2 class="modal-title" id="modalTitle">Project Title</h2>
        <p class="modal-tagline" id="modalTagline">Tagline</p>
        
        <div class="modal-spec-grid">
          <div class="spec-item">
            <label>Target Audience</label>
            <p id="modalAudience">-</p>
          </div>
          <div class="spec-item">
            <label>Responsibilities</label>
            <p id="modalResponsibilities">-</p>
          </div>
          <div class="spec-item">
            <label>Tools Used</label>
            <p id="modalTools">-</p>
          </div>
        </div>

        <div style="margin-bottom: 2rem;">
          <h4 style="color: var(--color-primary); font-size: 1.2rem; margin-bottom: 0.5rem;">🚨 The Problem</h4>
          <p id="modalProblem" style="color: var(--color-text-muted); line-height: 1.7;"></p>
        </div>

        <div style="margin-bottom: 2rem;">
          <h4 style="color: var(--color-primary); font-size: 1.2rem; margin-bottom: 0.5rem;">💡 The Solution & Instructional Strategy</h4>
          <p id="modalSolution" style="color: var(--color-text-muted); line-height: 1.7;"></p>
        </div>

        <!-- Storyboard Images Gallery -->
        <div class="storyboard-gallery-container" id="modalStoryboardGallery" style="display: none; margin: 2rem 0;">
          <h4 style="color: var(--color-primary); font-size: 1.2rem; margin-bottom: 1rem;">📷 Authoring Storyboard & Articulate 360 Architecture</h4>
          <div class="storyboard-images-grid" id="modalStoryboardImagesGrid"></div>
        </div>

        <div class="storyboard-card">
          <h4>📌 Storyboard & Action Mapping Architecture</h4>
          <ul class="storyboard-list" id="modalStoryboardList"></ul>
        </div>

        <div class="modal-action-bar">
          <a href="#" target="_blank" rel="noopener" class="btn btn-primary" id="modalReviewBtn">
            <span>Experience Interactive Module</span>
            <span class="btn-icon">↗</span>
          </a>
          <a href="#" target="_blank" rel="noopener" class="btn btn-secondary" id="modalOneDriveBtn" style="display: none;">
            <span>View Storyboard Blueprint (OneDrive)</span>
            <span class="btn-icon">📄</span>
          </a>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modalOverlay);

  // Close when clicking overlay backdrop
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeProjectModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });
}

window.openProjectModal = function(projectId) {
  const data = PROJECTS_DATA[projectId];
  if (!data) return;

  const modal = document.getElementById('caseStudyModal');
  document.getElementById('modalHeroImg').src = data.image;
  document.getElementById('modalHeroImg').alt = data.title;
  document.getElementById('modalCategory').textContent = data.category;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalTagline').textContent = data.tagline;
  document.getElementById('modalAudience').textContent = data.audience;
  document.getElementById('modalResponsibilities').textContent = data.responsibilities;
  document.getElementById('modalTools').textContent = data.tools;
  document.getElementById('modalProblem').textContent = data.problem;
  document.getElementById('modalSolution').textContent = data.solution;

  // Storyboard images gallery render
  const galleryBox = document.getElementById('modalStoryboardGallery');
  const imagesGrid = document.getElementById('modalStoryboardImagesGrid');
  imagesGrid.innerHTML = '';
  
  if (data.storyboardImages && data.storyboardImages.length > 0) {
    galleryBox.style.display = 'block';
    data.storyboardImages.forEach(imgObj => {
      const card = document.createElement('div');
      card.className = 'storyboard-img-card';
      card.innerHTML = `
        <img src="${imgObj.url}" alt="${imgObj.title}" class="storyboard-img-thumb" onclick="openImageLightbox('${imgObj.url}', '${imgObj.title}')">
        <span class="storyboard-img-caption">${imgObj.title}</span>
      `;
      imagesGrid.appendChild(card);
    });
  } else {
    galleryBox.style.display = 'none';
  }

  // Storyboard list items
  const storyboardList = document.getElementById('modalStoryboardList');
  storyboardList.innerHTML = '';
  data.storyboard.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    storyboardList.appendChild(li);
  });

  // Action links
  const reviewBtn = document.getElementById('modalReviewBtn');
  if (data.reviewUrl) {
    reviewBtn.href = data.reviewUrl;
    reviewBtn.style.display = 'inline-flex';
  } else {
    reviewBtn.style.display = 'none';
  }

  const oneDriveBtn = document.getElementById('modalOneDriveBtn');
  if (data.oneDriveUrl) {
    oneDriveBtn.href = data.oneDriveUrl;
    oneDriveBtn.style.display = 'inline-flex';
  } else {
    oneDriveBtn.style.display = 'none';
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.closeProjectModal = function() {
  const modal = document.getElementById('caseStudyModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
};

// Lightbox for Storyboard Image Zoom
window.openImageLightbox = function(url, title) {
  let lightbox = document.getElementById('imageLightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'imageLightbox';
    lightbox.className = 'modal-overlay';
    lightbox.style.zIndex = '3000';
    lightbox.innerHTML = `
      <div style="position: relative; max-width: 90%; max-height: 90%; background: var(--color-surface); padding: 1rem; border-radius: var(--radius-md); text-align: center;">
        <button onclick="closeImageLightbox()" class="modal-close-btn" style="top: -15px; right: -15px;">✕</button>
        <img id="lightboxImg" src="" style="max-width: 100%; max-height: 75vh; border-radius: var(--radius-sm); border: 1px solid var(--color-border);" />
        <p id="lightboxTitle" style="color: var(--color-primary); font-weight: 700; margin-top: 0.75rem; font-size: 1rem;"></p>
      </div>
    `;
    document.body.appendChild(lightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeImageLightbox();
    });
  }
  document.getElementById('lightboxImg').src = url;
  document.getElementById('lightboxTitle').textContent = title;
  lightbox.classList.add('active');
};

window.closeImageLightbox = function() {
  const lightbox = document.getElementById('imageLightbox');
  if (lightbox) lightbox.classList.remove('active');
};
