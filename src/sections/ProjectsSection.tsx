import React from 'react';

const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="content-section">
      <h2>Selected Work</h2>
      <div className="bento-grid">
        <div className="bento-card">
          <div>
            <h3 className="project-title">A3rbly</h3>
            <p className="project-desc">AI system for Arabic grammatical analysis. 4 years of R&D.</p>
          </div>
          <a href="https://a3rbly.com" target="_blank" rel="noopener noreferrer" className="project-link">Visit Site →</a>
        </div>
        <div className="bento-card">
          <div>
            <h3 className="project-title">ArabicPDF</h3>
            <p className="project-desc">Extract clean text from Arabic PDFs locally with OCR support.</p>
          </div>
          <a href="https://github.com/youssef-pplo/arabicpdf" target="_blank" rel="noopener noreferrer" className="project-link">View on GitHub →</a>
        </div>
        <div className="bento-card">
          <div>
            <h3 className="project-title">pplo.fun</h3>
            <p className="project-desc">Interactive portfolio experience (WOW).</p>
          </div>
          <a href="https://pplo.fun" target="_blank" rel="noopener noreferrer" className="project-link">Visit Site →</a>
        </div>
        <div className="bento-card">
          <div>
            <h3 className="project-title">Alcoders</h3>
            <p className="project-desc">Developer community and coding platform.</p>
          </div>
          <a href="https://alcoders.com" target="_blank" rel="noopener noreferrer" className="project-link">Visit Site →</a>
        </div>
        <div className="bento-card">
          <div>
            <h3 className="project-title">EasyBio - Dr. Abdelrahman</h3>
            <p className="project-desc">Educational platform for biology students in Egyptian secondary schools.</p>
          </div>
          <a href="https://easybio-drabdelrahman.com" target="_blank" rel="noopener noreferrer" className="project-link">Visit Site →</a>
        </div>
        <div className="bento-card">
          <div>
            <h3 className="project-title">Kotobee</h3>
            <p className="project-desc">Backend development for e-learning platform.</p>
          </div>
          <a href="https://kotobee.com" target="_blank" rel="noopener noreferrer" className="project-link">Visit Site →</a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
