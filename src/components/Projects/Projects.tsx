import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TbExternalLink, TbX, TbChevronLeft, TbChevronRight } from "react-icons/tb";
import { BsGithub } from "react-icons/bs";
import Tilt from "react-parallax-tilt";
import { projects, type Project } from "../../data/projects";

interface CardProps {
  project: Project;
  onSelect: (p: Project) => void;
}

function ProjectCard({ project, onSelect }: CardProps) {
  return (
    <motion.div
      className="flex-shrink-0 w-[310px] sm:w-[360px] lg:w-[390px] cursor-pointer group"
      onClick={() => onSelect(project)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <Tilt
        tiltMaxAngleX={8}
        tiltMaxAngleY={8}
        perspective={1200}
        scale={1.01}
        transitionSpeed={800}
        className="h-full"
      >
        <div className="h-full rounded-2xl border border-black/15 p-6 relative transition-all duration-300 hover:shadow-2xl hover:border-black/30 bg-white/95 backdrop-blur-md">
          {/* Faint Background Watermark Number matching Image 3 */}
          <div className="absolute -right-2 top-1/2 -translate-y-1/2 text-[100px] font-light text-black/[0.04] select-none pointer-events-none">
            {String(project.id).padStart(2, "0")}
          </div>

          <div className="relative z-10 flex flex-col justify-between h-full">
            <div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-medium tracking-widest uppercase text-black/50">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-black/30">
                  {String(project.id).padStart(2, "0")}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold mt-3 text-black">
                {project.title}
              </h3>

              <p className="text-black/60 text-sm mt-3 line-clamp-3 font-light leading-relaxed">
                {project.summary ?? project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-[11px] font-light bg-black/[0.05] rounded-md text-black/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-black/10 flex justify-between items-center">
              <span className="text-black/50 group-hover:text-black text-sm font-medium transition-colors duration-300 flex items-center gap-1">
                View Details →
              </span>

              <div className="flex gap-2 items-center">
                {!project.live && (
                  <span className="text-[10px] font-medium text-black/50 border border-black/20 rounded-full px-2 py-1">
                    {project.demoVideo ? "Not deployed — demo video" : "Not deployed"}
                  </span>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-full bg-black text-white transition-transform duration-200 hover:scale-110 shadow-sm"
                    aria-label={`Live Demo for ${project.title}`}
                    title="Live Demo"
                  >
                    <TbExternalLink size={15} />
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 rounded-full border border-black/30 hover:bg-black hover:text-white hover:border-black transition-all duration-300"
                  aria-label={`GitHub repository for ${project.title}`}
                  title="GitHub"
                >
                  <BsGithub size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 24 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl bg-white rounded-2xl shadow-2xl p-6 sm:p-8 relative border border-black/15 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-black/5 hover:bg-black hover:text-white transition-all duration-300"
          aria-label="Close modal"
        >
          <TbX size={18} />
        </button>

        <span className="text-[10px] font-semibold tracking-widest uppercase text-black/50">
          {project.category}
        </span>
        <h2 className="text-2xl font-bold mt-2 mb-3 text-black">
          {project.title}
        </h2>
        <p className="text-black/70 text-sm mb-6 font-light leading-relaxed">
          {project.description}
        </p>

        {project.problem && (
          <>
            <h4 className="text-[11px] font-semibold tracking-widest uppercase text-black/50 mb-2">
              Problem
            </h4>
            <p className="text-black/70 text-sm mb-6 font-light leading-relaxed">
              {project.problem}
            </p>
          </>
        )}

        {project.built && (
          <>
            <h4 className="text-[11px] font-semibold tracking-widest uppercase text-black/50 mb-3">
              What I Built
            </h4>
            <ul className="space-y-2 mb-6 list-disc pl-5 text-xs sm:text-sm text-black/70 font-light">
              {project.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </>
        )}

        {project.role && (
          <p className="text-sm text-black/70 mb-6">
            <span className="text-[11px] font-semibold tracking-widest uppercase text-black/50 mr-2">
              My Role
            </span>
            {project.role}
          </p>
        )}

        {project.screenshots && project.screenshots.length > 0 && (
          <>
            <h4 className="text-[11px] font-semibold tracking-widest uppercase text-black/50 mb-3">
              Screenshots
            </h4>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide snap-x snap-mandatory mb-6 -mx-1 px-1">
              {project.screenshots.map((s) => (
                <img
                  key={s.src}
                  src={s.src}
                  alt={s.alt}
                  width={s.width}
                  height={s.height}
                  loading="lazy"
                  decoding="async"
                  className="snap-start shrink-0 h-44 sm:h-52 w-auto max-w-[85%] object-cover object-top rounded-lg border border-black/10"
                />
              ))}
            </div>
          </>
        )}

        <h4 className="text-[11px] font-semibold tracking-widest uppercase text-black/50 mb-3">
          Architecture & Highlights
        </h4>
        <div className="space-y-2 mb-6">
          {project.architectureHighlights.map((h) => (
            <div
              key={h}
              className="flex items-start gap-2.5 p-2.5 rounded-lg bg-black/[0.03] text-xs sm:text-sm text-black/70 font-light"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-black shrink-0 mt-2" />
              <span>{h}</span>
            </div>
          ))}
        </div>

        <h4 className="text-[11px] font-semibold tracking-widest uppercase text-black/50 mb-3">
          Technologies
        </h4>
        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.map((t) => (
            <span
              key={t}
              className="px-3 py-1.5 text-xs bg-black text-white rounded-md font-medium shadow-sm"
            >
              {t}
            </span>
          ))}
        </div>

        {project.deploymentNote && (
          <p className="text-xs text-black/50 font-light mb-4">
            {project.deploymentNote}
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          {!project.live && (
            <span className="flex-1 flex items-center justify-center py-3 rounded-xl bg-black/[0.05] text-black/60 text-sm font-semibold">
              {project.demoVideo ? "Not deployed — demo video" : "Not deployed"}
            </span>
          )}
          {project.demoVideo && (
            <motion.a
              href={project.demoVideo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-black text-white text-sm font-semibold"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <TbExternalLink size={16} /> Demo Video
            </motion.a>
          )}
          {project.live && (
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-black hover:bg-black/80 text-white text-sm font-semibold shadow-md transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label={`Live Demo for ${project.title}`}
            >
              <TbExternalLink size={16} /> Live Demo
            </motion.a>
          )}
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-black text-black text-sm font-semibold hover:bg-black hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label={`GitHub repository for ${project.title}`}
          >
            <BsGithub size={16} /> GitHub
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows]);

  const scrollByCards = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 320), behavior: "smooth" });
  };

  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
  }, [selected]);

  return (
    <>
      <section
        className="py-16 lg:py-24"
        id="projects"
        aria-label="Projects showcase"
      >
        <div className="px-5 lg:px-24 mb-8 mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <span className="text-[10px] font-semibold tracking-widest uppercase text-black/50 block mb-2">
                Selected Work
              </span>
              <h2 className="text-2xl lg:text-4xl font-semibold text-black">
                Projects
              </h2>
            </div>
            <p className="text-black/50 text-sm max-w-xs font-light">
              Swipe or use the arrows to explore my work.
            </p>
          </div>
        </div>

        <div className="px-5 lg:px-24 mx-auto max-w-7xl">
          <div className="hidden lg:flex justify-end gap-2 mb-2">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              disabled={!canPrev}
              aria-label="Scroll projects left"
              className="p-2.5 rounded-full border border-black/30 text-black transition-all duration-300 hover:bg-black hover:text-white hover:border-black disabled:opacity-30 disabled:pointer-events-none"
            >
              <TbChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              disabled={!canNext}
              aria-label="Scroll projects right"
              className="p-2.5 rounded-full border border-black/30 text-black transition-all duration-300 hover:bg-black hover:text-white hover:border-black disabled:opacity-30 disabled:pointer-events-none"
            >
              <TbChevronRight size={18} />
            </button>
          </div>
          <div
            ref={scrollerRef}
            onScroll={updateArrows}
            tabIndex={0}
            role="region"
            aria-label="Projects, scroll horizontally"
            className="overflow-x-auto scrollbar-hide py-3 focus:outline-none"
          >
            <div className="flex gap-5 lg:gap-6 pb-6 pr-6">
              {projects.map((p) => (
                <ProjectCard key={p.id} project={p} onSelect={setSelected} />
              ))}

              {/* More on GitHub Card matching Image 3 */}
              <motion.a
                href="https://github.com/isfak1537"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 w-[160px] flex flex-col items-center justify-center gap-3 text-black/40 hover:text-black group transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                aria-label="View more projects on GitHub"
              >
                <div className="w-14 h-14 rounded-full border-2 border-black/30 flex items-center justify-center group-hover:bg-black group-hover:text-white group-hover:border-black transition-all duration-300">
                  <BsGithub size={24} />
                </div>
                <span className="text-xs text-center font-medium">
                  More on
                  <br />
                  GitHub
                </span>
              </motion.a>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <ProjectModal
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}