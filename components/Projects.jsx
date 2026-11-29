"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github, FolderGit2 } from "lucide-react";
import { useProjects } from "@/context/ProjectsContext";
import PortfolioImage from "@/components/PortfolioImage";

const CATEGORY_LABELS = {
    "deep-learning": "Deep Learning",
    "machine-learning": "Machine Learning",
    nlp: "Natural Language Processing",
    "data-science": "Data Science",
    "data-engineering": "Data Engineering",
    mlops: "MLOps",
};

function formatCategory(cat) {
    if (!cat) return "Data Science";
    return CATEGORY_LABELS[cat] || cat.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

const Projects = () => {
    const [filter, setFilter] = useState("all");
    const { projects, loading } = useProjects();

    const homepageProjects = useMemo(
        () => (projects || []).filter((p) => p.showOnHomepage !== false),
        [projects]
    );

    const filters = useMemo(() => {
        const base = [
            { key: "all", label: "All Work" },
            { key: "featured", label: "Selected Case Studies" },
            { key: "mlops", label: "MLOps" },
            { key: "data-engineering", label: "Data Engineering" },
            { key: "data-science", label: "Data Science" },
            { key: "deep-learning", label: "Deep Learning" },
            { key: "nlp", label: "NLP" },
        ];
        return base.filter(
            (item) =>
                item.key === "all" ||
                item.key === "featured" ||
                homepageProjects.some((p) => p.category === item.key)
        );
    }, [homepageProjects]);

    const getProjectCount = (key) => {
        if (key === "all") return homepageProjects.length;
        if (key === "featured") return homepageProjects.filter((p) => p.featured || p.highlight).length;
        return homepageProjects.filter((p) => p.category === key).length;
    };

    const filteredProjects = useMemo(() => {
        return homepageProjects.filter((project) => {
            if (filter === "all") return true;
            if (filter === "featured") return project.featured || project.highlight;
            return project.category === filter;
        });
    }, [homepageProjects, filter]);

    const featuredList = useMemo(
        () => filteredProjects.filter((p) => p.featured || p.highlight),
        [filteredProjects]
    );

    const standardList = useMemo(
        () =>
            filter === "featured"
                ? []
                : filteredProjects.filter((p) => !(p.featured || p.highlight)),
        [filteredProjects, filter]
    );

    if (loading) {
        return (
            <section id="projects" className="relative bg-primary py-20 sm:py-24 border-b border-ink/10">
                <div className="section-shell grid gap-6 md:grid-cols-2">
                    {[0, 1, 2, 3].map((item) => (
                        <div key={item} className="skeleton h-72" />
                    ))}
                </div>
            </section>
        );
    }

    return (
        <section id="projects" className="relative bg-primary py-20 sm:py-24 text-ink border-b border-ink/10">
            <div className="section-shell">
                {/* Editorial Section Header */}
                <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="section-kicker mb-2.5">02 / Selected Work</p>
                        <h2 className="h2">Case Studies & Engineering Evidence</h2>
                    </div>
                    <p className="section-copy">
                        Documented systems across predictive modeling, spatial analytics, automated ETL pipelines, and MLOps infrastructure — including real evaluation outputs and screenshots.
                    </p>
                </div>

                {/* Hairline Category Filter Tabs */}
                <div
                    role="tablist"
                    aria-label="Filter projects by category"
                    className="mb-10 flex flex-wrap gap-x-5 gap-y-2 border-b border-ink/10 pb-3"
                >
                    {filters.map((filterOption) => {
                        const isActive = filter === filterOption.key;
                        const count = getProjectCount(filterOption.key);
                        return (
                            <button
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                key={filterOption.key}
                                onClick={() => setFilter(filterOption.key)}
                                className={`py-1.5 text-sm font-medium border-b-2 transition-colors min-h-[40px] ${
                                    isActive
                                        ? "border-accent text-ink"
                                        : "border-transparent text-ink-muted hover:text-ink"
                                }`}
                            >
                                <span>{filterOption.label}</span>
                                <span className="ml-1.5 font-mono text-xs text-ink-subtle">
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {filteredProjects.length === 0 ? (
                    <div className="border border-ink/10 p-12 text-center bg-secondary rounded-md">
                        <FolderGit2 size={24} className="text-accent mx-auto mb-3" />
                        <h3 className="font-display text-lg font-semibold text-ink">
                            No projects in this category
                        </h3>
                        <p className="text-ink-muted text-sm mt-1">
                            Select another filter above to inspect all documented case studies.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-16">
                        {/* Featured Editorial Case Studies */}
                        {featuredList.length > 0 && (
                            <div className="divide-y divide-ink/10 border-b border-ink/10">
                                {featuredList.map((project, index) => (
                                    <FeaturedProjectSpread
                                        key={project.id || project.slug}
                                        project={project}
                                        index={index}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Additional Experiments & Models */}
                        {standardList.length > 0 && (
                            <div className="space-y-6 pt-2">
                                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/10 pb-3">
                                    <h3 className="font-display text-lg sm:text-xl font-semibold text-ink">
                                        Additional Experiments & Applied Models
                                    </h3>
                                    <span className="font-mono text-xs text-ink-subtle">
                                        {standardList.length} documented notebooks
                                    </span>
                                </div>

                                <div className="grid gap-8 md:grid-cols-2">
                                    {standardList.map((project, index) => (
                                        <CompactProjectEntry
                                            key={project.id || project.slug}
                                            project={project}
                                            index={index + featuredList.length}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};

function FeaturedProjectSpread({ project, index }) {
    const hasGithub = project.githubUrl && project.githubUrl !== "#";
    const hasLive = project.liveUrl && project.liveUrl !== "#";
    const topMetrics = Array.isArray(project.metrics) ? project.metrics.slice(0, 4) : [];
    const reverseDesktop = index % 2 === 1;

    return (
        <article className="py-10 sm:py-12 first:pt-2">
            <div className="grid lg:grid-cols-12 gap-7 lg:gap-10 items-start">
                {/* Visual Frame */}
                <div className={`lg:col-span-5 ${reverseDesktop ? "lg:order-2" : ""}`}>
                    <Link
                        href={`/projects/${project.slug}`}
                        className="group relative block aspect-[16/10] w-full overflow-hidden rounded-md bg-secondary border border-ink/12 hover:border-accent/50 transition-colors"
                        aria-label={`Open case study for ${project.title}`}
                    >
                        <PortfolioImage
                            src={project.image}
                            alt={project.title}
                            fill
                            priority={index === 0}
                            sizes="(max-width: 1024px) 100vw, 42vw"
                            className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                    </Link>
                    <div className="mt-2.5 flex items-center justify-between text-xs text-ink-subtle font-mono">
                        <span>Figure {String(index + 1).padStart(2, "0")}</span>
                        <span>{formatCategory(project.category)}</span>
                    </div>
                </div>

                {/* Editorial Case Study Narrative */}
                <div className={`lg:col-span-7 flex flex-col gap-5 ${reverseDesktop ? "lg:order-1" : ""}`}>
                    <div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-ink-subtle mb-2">
                            <span className="text-accent">
                                {String(index + 1).padStart(2, "0")} · {project.year || "2026"}
                            </span>
                            <span>{project.projectRole || "ML Engineer & Data Scientist"}</span>
                            <span>·</span>
                            <span>{project.status || "Completed"}</span>
                        </div>

                        <Link href={`/projects/${project.slug}`} className="group block">
                            <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink group-hover:text-accent transition-colors leading-snug">
                                {project.title}
                            </h3>
                        </Link>

                        <p className="mt-2.5 text-sm sm:text-[15px] text-ink-muted leading-[1.65] max-w-[62ch]">
                            {project.description || project.tagline}
                        </p>
                    </div>

                    {/* Problem & Technical Approach */}
                    {(project.challenge || project.solution) && (
                        <div className="grid sm:grid-cols-2 gap-4 pt-1">
                            {project.challenge && (
                                <div className="border-l border-ink/20 pl-3.5">
                                    <div className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                                        Problem
                                    </div>
                                    <p className="text-xs sm:text-[13px] text-ink-muted mt-1 line-clamp-3 leading-relaxed">
                                        {project.challenge}
                                    </p>
                                </div>
                            )}
                            {project.solution && (
                                <div className="border-l border-accent/60 pl-3.5">
                                    <div className="font-mono text-[11px] uppercase tracking-wider text-accent">
                                        Approach
                                    </div>
                                    <p className="text-xs sm:text-[13px] text-ink-muted mt-1 line-clamp-3 leading-relaxed">
                                        {project.solution}
                                    </p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Verifiable Quantitative Outcomes */}
                    {topMetrics.length > 0 && (
                        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-ink/10 py-3.5">
                            {topMetrics.map((metric, mIdx) => (
                                <div key={mIdx}>
                                    <dd className="font-display text-base sm:text-lg font-semibold text-ink tabular-nums leading-tight">
                                        {metric.value}
                                    </dd>
                                    <dt className="text-[11px] text-ink-subtle mt-0.5 leading-snug">
                                        {metric.label}
                                    </dt>
                                </div>
                            ))}
                        </dl>
                    )}

                    {/* Stack & Action Links */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                            {(project.technologies || []).slice(0, 6).map((tech) => (
                                <span key={tech} className="chip">
                                    {tech}
                                </span>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 shrink-0">
                            {hasGithub && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-ink-muted hover:text-accent transition-colors py-1.5"
                                >
                                    <Github size={14} />
                                    <span>Repository</span>
                                </a>
                            )}
                            {hasLive && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-ink-muted hover:text-accent transition-colors py-1.5"
                                >
                                    <ExternalLink size={14} />
                                    <span>Live Demo</span>
                                </a>
                            )}
                            <Link
                                href={`/projects/${project.slug}`}
                                className="btn btn-sm btn-accent"
                            >
                                <span>Case Study</span>
                                <ArrowUpRight size={14} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}

function CompactProjectEntry({ project, index }) {
    const hasGithub = project.githubUrl && project.githubUrl !== "#";
    const hasLive = project.liveUrl && project.liveUrl !== "#";
    const topMetrics = Array.isArray(project.metrics) ? project.metrics.slice(0, 2) : [];

    return (
        <article className="flex flex-col justify-between border border-ink/10 bg-secondary/70 rounded-md overflow-hidden hover:border-accent/40 transition-colors">
            <div>
                <Link
                    href={`/projects/${project.slug}`}
                    className="group relative block aspect-[16/9] w-full overflow-hidden bg-primary border-b border-ink/10"
                >
                    <PortfolioImage
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                </Link>

                <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-subtle">
                        <span className="text-accent">
                            {String(index + 1).padStart(2, "0")} · {formatCategory(project.category)}
                        </span>
                        <span>{project.year || "2024"}</span>
                    </div>

                    <Link href={`/projects/${project.slug}`} className="group block">
                        <h4 className="font-display text-lg font-semibold text-ink group-hover:text-accent transition-colors leading-snug">
                            {project.title}
                        </h4>
                    </Link>

                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-3">
                        {project.description || project.tagline}
                    </p>

                    {topMetrics.length > 0 && (
                        <dl className="grid grid-cols-2 gap-3 pt-2 border-t border-ink/[0.08]">
                            {topMetrics.map((metric, mIdx) => (
                                <div key={mIdx}>
                                    <dd className="font-display text-sm sm:text-base font-semibold text-ink tabular-nums">
                                        {metric.value}
                                    </dd>
                                    <dt className="text-[11px] text-ink-subtle truncate">
                                        {metric.label}
                                    </dt>
                                </div>
                            ))}
                        </dl>
                    )}
                </div>
            </div>

            <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-ink/[0.08] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                    {hasGithub && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-accent transition-colors py-1"
                        >
                            <Github size={13} />
                            <span>Code</span>
                        </a>
                    )}
                    {hasLive && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted hover:text-accent transition-colors py-1"
                        >
                            <ExternalLink size={13} />
                            <span>Notebook</span>
                        </a>
                    )}
                </div>

                <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-accent hover:underline py-1"
                >
                    <span>Read Case Study</span>
                    <ArrowUpRight size={14} />
                </Link>
            </div>
        </article>
    );
}

export default Projects;
