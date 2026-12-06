import { ArrowRight, Code2, ExternalLink, Focus, Lock, Palette, Play, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { defaultProjects, loadProjects, normalizeUrl, type Project } from "@/lib/projectsStore";

const baseFilters = ["All", "Design", "Development", "App", "Editing"];
const artIcons = [Focus, Palette, Code2, Play];

export function Projects() {
  const [projects, setProjects] = useState<Project[]>(() =>
    defaultProjects.filter((p) => p.visible).sort((a, b) => a.order - b.order),
  );
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const [activeImg, setActiveImg] = useState<string>("");

  useEffect(() => {
    const update = () =>
      setProjects(
        loadProjects()
          .filter((p) => p.visible)
          .sort((a, b) => a.order - b.order),
      );
    update();
    addEventListener("portfolio-projects-updated", update);
    addEventListener("storage", update);
    return () => {
      removeEventListener("portfolio-projects-updated", update);
      removeEventListener("storage", update);
    };
  }, []);

  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, []);

  const openProject = (p: Project) => {
    setSelected(p);
    setActiveImg(p.thumbnail || p.images?.[0] || "");
  };

  const filters = useMemo(() => {
    const extra = projects.map((p) => p.category).filter((c) => c && !baseFilters.includes(c));
    return [...baseFilters, ...Array.from(new Set(extra))];
  }, [projects]);

  const visible = useMemo(
    () => projects.filter((p) => filter === "All" || p.category === filter),
    [projects, filter],
  );

  const selectedImages = useMemo(() => {
    if (!selected) return [];
    const list = [
      ...(selected.thumbnail ? [selected.thumbnail] : []),
      ...(selected.images ?? []),
    ].filter(Boolean);
    return Array.from(new Set(list));
  }, [selected]);

  return (
    <section id="project" className="section projects">
      <div className="projects-head">
        <div>
          <span>PORTFOLIO</span>
          <h2>
            Selected Work <small>({String(projects.length).padStart(2, "0")})</small>
          </h2>
          <p>
            A curated collection of my creative and technical work —<br />
            spanning interface design, motion editing, and software.
          </p>
          <div className="filters">
            {filters.map((f) => (
              <Button
                variant={filter === f ? "primary" : "glass"}
                key={f}
                onClick={() => setFilter(f)}
              >
                {f}
              </Button>
            ))}
          </div>
        </div>
        <div className="showcase-orbit">
          {projects
            .filter((p) => p.showcase)
            .slice(0, 4)
            .map((p, i) => {
              const Icon = artIcons[i] ?? Code2;
              return (
                <div
                  className={`showcase depth-surface showcase-${i}`}
                  key={p.id}
                  onClick={() => openProject(p)}
                >
                  {p.thumbnail ? (
                    <img src={p.thumbnail} alt={p.title} className="showcase-thumb" />
                  ) : (
                    <Icon />
                  )}
                  <small>{p.title}</small>
                </div>
              );
            })}
        </div>
      </div>

      <div className="project-grid">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => {
            const href = normalizeUrl(p.link);
            const cover = p.thumbnail || p.images?.[0] || "";
            return (
              <motion.article
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, delay: i * 0.04 }}
                className="glass project-card depth-surface"
                key={p.id}
                onClick={() => openProject(p)}
              >
                <div className={`project-art art-${i % 6}`}>
                  {cover ? (
                    <img src={cover} alt={p.title} />
                  ) : (
                    <>
                      {(() => {
                        const Icon = artIcons[i % 4] ?? Code2;
                        return <Icon />;
                      })()}
                      <span>{String(i + 1).padStart(2, "0")}</span>
                    </>
                  )}
                </div>
                <div className="project-info">
                  <div>
                    <h3>{p.title}</h3>
                    <span>{p.category}</span>
                  </div>
                  <p>{p.description}</p>
                  <div className="tags">
                    {p.tags.map((t) => (
                      <small key={t}>{t}</small>
                    ))}
                  </div>
                  <div className="project-card-actions">
                    <button type="button" onClick={() => openProject(p)}>
                      {p.linkLabel || "View Project"} <ArrowRight size={15} />
                    </button>
                    {href !== "#" && (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-direct-link"
                        onClick={(e) => e.stopPropagation()}
                        title="Open project link"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="projects-foot">
        <span>TURNING IDEAS INTO REALITY</span>
        <span className="projects-foot-right">
          <span>01 / 01</span>
          <Link to="/admin" className="admin-quick-link" title="Manage Projects">
            <Lock size={12} /> Manage Projects
          </Link>
        </span>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.article
              layoutId={selected.id}
              className="glass project-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <Button variant="icon" onClick={() => setSelected(null)} aria-label="Close">
                <X />
              </Button>
              <span>{selected.category}</span>
              <h3>{selected.title}</h3>

              {selectedImages.length > 0 && (
                <div className="project-modal-media">
                  <div className="project-modal-main-img">
                    <img src={activeImg || selectedImages[0]} alt={selected.title} />
                  </div>
                  {selectedImages.length > 1 && (
                    <div className="project-modal-thumbs">
                      {selectedImages.map((imgUrl, idx) => (
                        <button
                          type="button"
                          key={idx}
                          className={`project-modal-thumb ${
                            (activeImg || selectedImages[0]) === imgUrl ? "is-active" : ""
                          }`}
                          onClick={() => setActiveImg(imgUrl)}
                        >
                          <img src={imgUrl} alt={`${selected.title} ${idx + 1}`} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <p>{selected.longDescription || selected.description}</p>
              <div className="tags">
                {selected.tags.map((t) => (
                  <small key={t}>{t}</small>
                ))}
              </div>

              <div className="project-modal-links">
                {normalizeUrl(selected.link) !== "#" && (
                  <a
                    className="button button-primary"
                    href={normalizeUrl(selected.link)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {selected.linkLabel || "View Project"} <ArrowRight size={17} />
                  </a>
                )}
                {(selected.extraLinks ?? [])
                  .filter((l) => l.url && normalizeUrl(l.url) !== "#")
                  .map((l, idx) => (
                    <a
                      key={idx}
                      className="button button-glass"
                      href={normalizeUrl(l.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {l.label || "Open Link"} <ExternalLink size={15} />
                    </a>
                  ))}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
