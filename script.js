/**
 * PortfolioForge 2.0 - Core Script
 * Features: Live Preview, Dynamic Rendering, PDF/HTML Generation
 */

// --- Constants & Config ---
const DEFAULT_DATA = {
    name: "Aryan Levitation",
    title: "Senior Antigravity Engineer",
    bio: "Passionate about pushing the boundaries of physics and electromagnetic propulsion. With 6 years of experience in localized gravity manipulation, I've built systems that redefine transport and architecture.",
    skills: "Quantum Locking, Field Stabilization, Superconductivity, CAD, MATLAB, Particle Physics",
    email: "aryan@levitation.tech",
    github: "aryan-flux",
    linkedin: "aryan-levitation-3000",
    projectTitle: "The Lev-X 3000 Core",
    projectDesc: "A modular levitation core capable of stabilizing 5-ton structures with 99.9% energy efficiency. Utilizes superconducting magnets and local field inversion."
};

// --- DOM Elements ---
const form = document.getElementById('portfolioForm');
const previewCard = document.getElementById('previewCard');
const downloadBtn = document.getElementById('downloadBtn');

// Inputs
const nameInput = document.getElementById('nameInput');
const titleInput = document.getElementById('titleInput');
const bioInput = document.getElementById('bioInput');
const skillsInput = document.getElementById('skillsInput');
const emailInput = document.getElementById('emailInput');
const githubInput = document.getElementById('githubInput');
const linkedinInput = document.getElementById('linkedinInput');
const projectTitleInput = document.getElementById('projectTitle');
const projectDescInput = document.getElementById('projectDesc');

// --- Initialization ---
function init() {
    // Fill with default data
    nameInput.value = DEFAULT_DATA.name;
    titleInput.value = DEFAULT_DATA.title;
    bioInput.value = DEFAULT_DATA.bio;
    skillsInput.value = DEFAULT_DATA.skills;
    emailInput.value = DEFAULT_DATA.email;
    githubInput.value = DEFAULT_DATA.github;
    linkedinInput.value = DEFAULT_DATA.linkedin;
    projectTitleInput.value = DEFAULT_DATA.projectTitle;
    projectDescInput.value = DEFAULT_DATA.projectDesc;

    // Attach listeners
    [nameInput, titleInput, bioInput, skillsInput, emailInput, githubInput, linkedinInput, projectTitleInput, projectDescInput].forEach(inp => {
        inp.addEventListener('input', renderPreview);
    });

    downloadBtn.addEventListener('click', handleDownload);

    // Initial render
    renderPreview();
    lucide.createIcons();
}

// --- Render Logic ---
function renderPreview() {
    const data = {
        name: nameInput.value || "NAME",
        title: titleInput.value || "PROFESSIONAL TITLE",
        bio: bioInput.value || "Tell us your story...",
        skills: skillsInput.value ? skillsInput.value.split(',').map(s => s.trim()).filter(s => s !== "") : [],
        email: emailInput.value,
        github: githubInput.value,
        linkedin: linkedinInput.value,
        projectTitle: projectTitleInput.value || "PROJECT TITLE",
        projectDesc: projectDescInput.value || "Focus on the problem you solved..."
    };

    const skillsHtml = data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('');

    const previewHtml = `
        <div class="preview-inner">
            <header class="preview-header">
                <span class="preview-title">${data.title}</span>
                <h1 class="preview-name">${data.name}</h1>
                <div style="width: 60px; height: 6px; background: #9d4edd; border-radius: 3px;"></div>
            </header>

            <div class="preview-main">
                <section>
                    <span class="section-label">ABOUT ME</span>
                    <p class="p-text">${data.bio}</p>
                </section>

                <section>
                    <span class="section-label">CORE SKILLS</span>
                    <div class="skills-grid">${skillsHtml || '<p style="color: #94a3b8; font-style: italic;">No skills added yet.</p>'}</div>
                </section>

                <section>
                    <span class="section-label">FEATURED PROJECT</span>
                    <div class="project-card">
                        <h4>${data.projectTitle}</h4>
                        <p class="p-text" style="font-size: 1rem; color: #64748b;">${data.projectDesc}</p>
                        <div style="margin-top: 1.5rem; display: flex; gap: 0.8rem; color: #9d4edd; font-weight: 700; font-size: 0.9rem; align-items: center; cursor: pointer;">
                            View Case Study <span style="font-size: 1.2rem;">→</span>
                        </div>
                    </div>
                </section>

                <section class="contact-links">
                    ${data.email ? `<a href="mailto:${data.email}" class="contact-link"><i data-lucide="mail"></i> ${data.email}</a>` : ''}
                    ${data.github ? `<a href="https://github.com/${data.github}" target="_blank" class="contact-link"><i data-lucide="github"></i> github.com/${data.github}</a>` : ''}
                    ${data.linkedin ? `<a href="${data.linkedin}" target="_blank" class="contact-link"><i data-lucide="linkedin"></i> LinkedIn</a>` : ''}
                </section>
            </div>
            
            <footer style="padding: 2rem 4rem; background: #fff; border-top: 1px solid #f1f5f9; text-align: center; color: #cbd5e1; font-size: 0.9rem; font-weight: 600;">
                PROJECTS • SKILLS • ABOUT • CONNECT
            </footer>
        </div>
    `;

    previewCard.innerHTML = previewHtml;
    lucide.createIcons();
}

// --- Download Logic ---
function handleDownload() {
    const filename = `${nameInput.value.replace(/\s+/g, '-').toLowerCase()}-portfolio.html`;
    const fullHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${nameInput.value} | Portfolio</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@600;700;800&display=swap" rel="stylesheet">
    <script src="https://unpkg.com/lucide@latest"></script>
    <style>
        :root { --accent: #9d4edd; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; background: #f8fafc; color: #1e293b; line-height: 1.6; }
        .container { max-width: 900px; margin: 4rem auto; background: white; border-radius: 24px; box-shadow: 0 20px 50px rgba(0,0,0,0.05); overflow: hidden; }
        header { padding: 4rem; background: #fafafa; border-bottom: 1px solid #f1f5f9; }
        .title { color: var(--accent); font-weight: 800; font-family: 'Outfit'; text-transform: uppercase; letter-spacing: 0.1em; font-size: 0.9rem; margin-bottom: 0.5rem; display: block; }
        h1 { font-size: 3.5rem; font-weight: 900; font-family: 'Outfit'; color: #0f172a; margin-bottom: 1.5rem; }
        .content { padding: 4rem; }
        section { margin-bottom: 4rem; }
        h3 { font-size: 0.8rem; font-weight: 800; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.2em; margin-bottom: 1.5rem; }
        .skills { display: flex; flex-wrap: wrap; gap: 0.8rem; }
        .skill { background: #f1f5f9; padding: 0.5rem 1rem; border-radius: 50px; font-size: 0.9rem; font-weight: 600; color: #475569; }
        .project { border: 1px solid #f1f5f9; padding: 2rem; border-radius: 16px; background: #fbfcfe; }
        .project h4 { font-size: 1.4rem; color: #0f172a; margin-bottom: 1rem; font-family: 'Outfit'; }
        .contact { display: flex; gap: 2rem; margin-top: 2rem; padding-top: 2rem; border-top: 1px solid #f1f5f9; }
        .link { display: flex; align-items: center; gap: 0.5rem; color: #64748b; text-decoration: none; font-weight: 500; }
        .link i { color: var(--accent); }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <span class="title">${titleInput.value}</span>
            <h1>${nameInput.value}</h1>
            <div style="width: 50px; height: 5px; background: var(--accent); border-radius: 3px;"></div>
        </header>
        <div class="content">
            <section>
                <h3>About Me</h3>
                <p style="font-size: 1.15rem;">${bioInput.value}</p>
            </section>
            <section>
                <h3>Skills</h3>
                <div class="skills">
                    ${skillsInput.value.split(',').map(s => `<span class="skill">${s.trim()}</span>`).join('')}
                </div>
            </section>
            <section>
                <h3>Highlight Project</h3>
                <div class="project">
                    <h4>${projectTitleInput.value}</h4>
                    <p>${projectDescInput.value}</p>
                </div>
            </section>
            <div class="contact">
                ${emailInput.value ? `<a href="mailto:${emailInput.value}" class="link"><i data-lucide="mail"></i> ${emailInput.value}</a>` : ''}
                ${githubInput.value ? `<a href="https://github.com/${githubInput.value}" target="_blank" class="link"><i data-lucide="github"></i> GitHub</a>` : ''}
            </div>
        </div>
    </div>
    <script>window.onload = () => lucide.createIcons();</script>
</body>
</html>
    `;

    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Start the engine
init();
