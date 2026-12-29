import React from 'react';
import { X, ExternalLink, Mail, Award, Download } from 'lucide-react';
import WorkGallery from './WorkGallery';

export default function InfoModal({ activeSection, onClose, onHoverChange }) {
  if (!activeSection) return null;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="modal-panel relative isolate w-full max-w-lg sm:max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl frosted-glass border border-white/20 p-6 sm:p-8 text-white shadow-2xl"
        style={{
          backgroundColor: 'rgba(20, 5, 5, 0.75)',
          backdropFilter: 'blur(32px)',
          WebkitBackdropFilter: 'blur(32px)',
        }}
        onClick={(event) => event.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          onMouseEnter={() => onHoverChange && onHoverChange(true)}
          onMouseLeave={() => onHoverChange && onHoverChange(false)}
          className="modal-close absolute right-6 top-6 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/80"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* WORK SECTION */}
        {activeSection === 'work' && (
          <div className="section-content">
            <div className="flex items-center gap-2 mb-2 text-white/60 text-xs tracking-[0.2em] uppercase">
              <Award className="w-4 h-4 text-white" />
              <span>Selected Disciplines</span>
            </div>

            <h3 className="font-script text-4xl sm:text-5xl mb-2">
              Creative Showcase
            </h3>

            <p className="text-white/60 text-sm mb-4">
              A collection of graphic design, 3D art and motion graphics.
            </p>

            <WorkGallery />
          </div>
        )}

        {/* ABOUT SECTION */}
        {activeSection === 'about' && (
          <div className="section-content">
            <div className="text-white/60 text-xs tracking-[0.2em] uppercase mb-2">
              Visual Artist Profile
            </div>
            <h3 className="font-script text-4xl sm:text-5xl mb-4">About Krishnaprabha</h3>
            <p className="text-white/85 text-sm leading-relaxed mb-4">
              I am Krishnaprabha, a passionate visual artist exploring the intersections of graphic design, motion design, and 3D art. With a focus on emotional resonance and striking aesthetics, I build visual worlds that captivate and communicate.
            </p>
            <p className="text-white/85 text-sm leading-relaxed mb-6">
              My practice merges refined design fundamentals with cutting-edge 3D and motion technology, creating brand identities, broadcast animations, and visual narratives for progressive brands and visionary clients.
            </p>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <h5 className="text-xs uppercase tracking-widest text-white/60 mb-2">Creative Toolkit</h5>
              <div className="flex flex-wrap gap-2 text-xs">
                {['Blender 3D', 'Premiere Pro', 'After Effects', 'Photoshop', 'Adobe Indesign', 'Autodesk Maya', 'Illustrator', 'Premiere Pro', 'Figma', 'Unreal Engine'].map((tool) => (
                  <span key={tool} className="px-3 py-1 rounded-full bg-white/10 text-white/90">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CONTACT / LET'S TALK SECTION */}
        {(activeSection === 'contact' || activeSection === 'talk') && (
          <div className="section-content">
            <div className="flex items-center gap-2 mb-2 text-white/60 text-xs tracking-[0.2em] uppercase">
              <Mail className="w-4 h-4 text-white" />
              <span>Inquiries & Collaboration</span>
            </div>
            <h3 className="font-script text-4xl sm:text-5xl mb-4">Let's Create Together</h3>
            <p className="text-white/85 text-sm leading-relaxed mb-6">
              Available for select freelance design commissions, motion graphics projects, 3D art direction, and collaborative inquiries.
            </p>

            <div className="space-y-3 mb-6">
              <a
                href="mailto:krishnaprabha454krishna@gmail.com"
                onMouseEnter={() => onHoverChange && onHoverChange(true)}
                onMouseLeave={() => onHoverChange && onHoverChange(false)}
                className="flex items-center justify-between p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-all border border-white/10"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-white/80" />
                  <span className="text-sm font-medium">krishnaprabha454krishna@gmail.com</span>
                </div>
                <ExternalLink className="w-4 h-4 text-white/60" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:+918590616023"
                  onMouseEnter={() => onHoverChange && onHoverChange(true)}
                  onMouseLeave={() => onHoverChange && onHoverChange(false)}
                  className="flex items-center justify-center p-3 rounded-xl bg-white/5 hover:bg-white/15 transition-all border border-white/10 text-xs font-medium"
                >
                  +91 8590616023
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => onHoverChange && onHoverChange(true)}
                  onMouseLeave={() => onHoverChange && onHoverChange(false)}
                  className="flex items-center justify-center p-3 rounded-xl bg-white/5 hover:bg-white/15 transition-all border border-white/10 text-xs font-medium"
                >
                  Instagram ↗
                </a>
              </div>
            </div>
          </div>
        )}

        {/* RESUME SECTION */}
        {activeSection === 'resume' && (
          <div className="section-content">
            <div className="flex items-center gap-2 mb-2 text-white/60 text-xs tracking-[0.2em] uppercase">
              <Award className="w-4 h-4 text-white" />
              <span>Curriculum Vitae</span>
            </div>
            <h3 className="font-script text-4xl sm:text-5xl mb-4">Krishnaprabha's CV</h3>
            <p className="text-white/85 text-sm leading-relaxed mb-5">
              Specialized in Graphic Design, Motion Graphics, and 3D Art with expertise in comprehensive brand design, title sequences, 3D product visualizations, and aesthetic storytelling.
            </p>

            <div className="space-y-3 mb-6 text-xs">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="flex justify-between font-semibold text-white mb-1">
                  <span>Lead Motion & Visual Artist</span>
                  <span className="text-white/60">2023 — Present</span>
                </div>
                <p className="text-white/70">Creative direction for motion design, 3D visual campaigns, and brand identity projects.</p>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="flex justify-between font-semibold text-white mb-1">
                  <span>Graphic & 3D Designer</span>
                  <span className="text-white/60">2021 — 2023</span>
                </div>
                <p className="text-white/70">Concept art, kinetic typography, 3D asset modeling, and visual storytelling.</p>
              </div>
            </div>

            <button
              onClick={() => alert("Resume downloaded: Krishnaprabha_VisualArtist_CV.pdf")}
              onMouseEnter={() => onHoverChange && onHoverChange(true)}
              onMouseLeave={() => onHoverChange && onHoverChange(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-white text-neutral-900 font-semibold text-sm hover:bg-neutral-100 transition-all shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Download Full CV (PDF)</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
