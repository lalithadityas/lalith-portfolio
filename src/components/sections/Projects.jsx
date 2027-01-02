import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiGithub,
  FiExternalLink,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiMaximize2,
} from 'react-icons/fi';
import { projectsData as PROJECTS } from '../../data/projects';

const EXPO = [0.16, 1, 0.3, 1];
const TOP_ACCENTS = ['#A78BFA', '#38BDF8', '#FF6B6B', '#4ADE80', '#FF8A00', '#FF5D8F', '#2DD4BF'];

function ProjectLightbox({ project, initialIndex = 0, onClose }) {
  const images = project
    ? [project.col1Image1, project.col1Image2, project.col2Image].filter(Boolean)
    : [];
  const [idx, setIdx] = useState(initialIndex);

  const handlePrev = useCallback(() => {
    setIdx((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const handleNext = useCallback(() => {
    setIdx((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, handlePrev, handleNext]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} screenshots`}
      className="fixed inset-0 z-[9999]"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
        className="fixed inset-0 z-[9998] bg-[#111111]/80 backdrop-blur-[2px]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        onClick={onClose}
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl rounded-[22px] border-[4px] border-[#111111] bg-[#FFF8E7] shadow-[10px_10px_0px_#111111] overflow-hidden flex flex-col max-h-[90dvh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#FFD60A] border-b-[4px] border-[#111111] shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="px-2 py-0.5 rounded bg-[#111111] text-[#FFD60A] font-mono text-[10px] font-black">
                {project.number}
              </span>
              <h3 className="font-display uppercase text-lg sm:text-xl text-[#111111] truncate leading-none">
                {project.name}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono text-xs font-black text-[#111111]">
                {idx + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close screenshots"
                className="w-8 h-8 rounded-full bg-[#FF5D8F] border-[2.5px] border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center justify-center text-[#111111] cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                <FiX className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>

          {/* Image Stage */}
          <div className="relative flex-1 min-h-0 bg-[#111111] flex items-center justify-center p-2 sm:p-4">
            <img
              src={images[idx]}
              alt={`${project.name} screenshot ${idx + 1}`}
              className="max-h-[68dvh] w-auto max-w-full object-contain rounded-lg border-2 border-white/15"
              draggable={false}
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous screenshot"
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFD60A] border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center text-[#111111] cursor-pointer hover:bg-[#38BDF8] transition-colors"
                >
                  <FiChevronLeft className="w-5 h-5 stroke-[3]" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next screenshot"
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFD60A] border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center text-[#111111] cursor-pointer hover:bg-[#38BDF8] transition-colors"
                >
                  <FiChevronRight className="w-5 h-5 stroke-[3]" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <div className="flex items-center justify-center gap-2.5 px-4 py-3 bg-[#FFF8E7] border-t-[3px] border-[#111111] shrink-0">
              {images.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIdx(i)}
                  aria-label={`View screenshot ${i + 1}`}
                  className={`w-16 h-10 sm:w-20 sm:h-12 rounded-md overflow-hidden border-[2.5px] cursor-pointer transition-all ${
                    i === idx
                      ? 'border-[#111111] shadow-[2px_2px_0px_#111111] scale-105'
                      : 'border-[#111111]/35 opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>,
    document.body
  );
}

function ProjectCard({ project, index, onOpenGallery }) {
  const accent = TOP_ACCENTS[index % TOP_ACCENTS.length];
  const hasLiveLink = Boolean(project.liveUrl && project.liveUrl !== '#' && project.liveUrl.trim() !== '');
  const isLive = hasLiveLink;

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.25), ease: EXPO }}
      className="group rounded-[22px] border-[3.5px] border-[#111111] bg-white shadow-[6px_6px_0px_#111111] overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-1.5 hover:shadow-[9px_9px_0px_#111111]"
    >
      {/* Top Colored Accent Ribbon Strip (matches reference) */}
      <div
        className="h-3 w-full border-b-[3px] border-[#111111] shrink-0"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />

      <div className="p-5 sm:p-6 flex flex-col gap-4 flex-1">
        {/* Title + Live Badge + Square Action Buttons */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-2">
            <h3 className="font-display uppercase text-2xl sm:text-[1.65rem] leading-[1.02] tracking-[0.01em] text-[#111111]">
              {project.name}
            </h3>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#FFF8E7] border-[2px] border-[#111111] font-mono text-[10px] font-black text-[#111111] leading-tight">
                #{project.number}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#FF8FA3] border-[2px] border-[#111111] font-mono text-[10px] font-black uppercase tracking-[0.08em] text-[#111111] leading-tight">
                {isLive ? 'Live Project' : 'In Progress'}
              </span>
            </div>
          </div>

          {/* Square Ink Action Buttons */}
          <div className="flex items-center gap-1.5 shrink-0">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.name} GitHub repository`}
                title="GitHub Repository"
                className="w-9 h-9 rounded-lg bg-[#FFF8E7] border-[2.5px] border-[#111111] text-[#111111] flex items-center justify-center shadow-[2px_2px_0px_#111111] hover:bg-[#FFD60A] hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                <FiGithub className="w-4 h-4 stroke-[2.5]" />
              </a>
            )}

            <a
              href={hasLiveLink ? project.liveUrl : undefined}
              target={hasLiveLink ? '_blank' : undefined}
              rel={hasLiveLink ? 'noreferrer' : undefined}
              aria-disabled={!hasLiveLink}
              tabIndex={hasLiveLink ? 0 : -1}
              aria-label={`${project.name} live project`}
              title={hasLiveLink ? 'Open Live Project' : 'Unavailable'}
              onClick={(e) => {
                if (!hasLiveLink) e.preventDefault();
              }}
              className={`w-9 h-9 rounded-lg border-[2.5px] border-[#111111] flex items-center justify-center transition-all ${
                hasLiveLink
                  ? 'bg-[#111111] text-white shadow-[2px_2px_0px_#FFD60A] hover:bg-[#38BDF8] hover:text-[#111111] hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
                  : 'bg-[#111111]/20 text-[#111111]/45 cursor-not-allowed'
              }`}
            >
              <FiExternalLink className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </div>

        {/* Crisp Screenshot Preview (click to inspect all 3 screens) */}
        {(project.col1Image1 || project.col2Image) && (
          <button
            type="button"
            onClick={() => onOpenGallery(project)}
            aria-label={`View ${project.name} screenshots`}
            className="group/img relative w-full aspect-[16/9] rounded-xl overflow-hidden border-[2.5px] border-[#111111] bg-[#FFF8E7] cursor-pointer block p-0"
          >
            <img
              src={project.col1Image1 || project.col2Image}
              alt={`${project.name} preview`}
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/img:scale-[1.03]"
              loading="lazy"
              draggable={false}
            />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#111111]/90 text-[#FFD60A] border border-white/25 font-mono text-[9px] font-black uppercase tracking-wider opacity-0 group-hover/img:opacity-100 transition-opacity">
              <FiMaximize2 className="w-3 h-3" />
              <span>Preview</span>
            </span>
          </button>
        )}

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md border-[2px] border-[#111111] bg-white font-mono text-[10px] sm:text-[11px] font-bold text-[#111111] leading-none"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Hairline Ink Divider */}
        <div className="border-t-[2px] border-[#111111]" />

        {/* Project Description */}
        <div className="space-y-2.5 flex-1 flex flex-col justify-between">
          <p className="font-body font-medium text-xs sm:text-[13.5px] leading-relaxed text-[#111111]/90">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]/60">
              {project.category}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [galleryProject, setGalleryProject] = useState(null);

  return (
    <>
      <AnimatePresence>
        {galleryProject && (
          <ProjectLightbox
            key={galleryProject.number}
            project={galleryProject}
            onClose={() => setGalleryProject(null)}
          />
        )}
      </AnimatePresence>

      <section
        id="projects"
        className="relative z-20 w-full comic-halftone-yellow border-b-[4px] border-[#111111] px-5 sm:px-8 md:px-10 py-20 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EXPO }}
            className="flex flex-col items-center text-center mb-12 sm:mb-14"
          >
            <span className="inline-block mb-3 px-3.5 py-1 rounded-full bg-[#38BDF8] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] font-mono text-[11px] font-black uppercase tracking-[0.2em] text-[#111111]">
              WHAT I'VE BUILT
            </span>
            <h2
              className="comic-stroke-title uppercase select-none"
              style={{ fontSize: 'clamp(4rem, 11vw, 8.6rem)' }}
            >
              PROJECTS
            </h2>
          </motion.div>

          {/* Neo-Brutalist 3-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {PROJECTS.map((project, i) => (
              <ProjectCard
                key={project.number}
                project={project}
                index={i}
                onOpenGallery={setGalleryProject}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
