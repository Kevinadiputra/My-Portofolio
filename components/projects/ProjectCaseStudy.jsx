"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    ExternalLink,
    Github,
    Cpu,
    Calendar,
    Clock,
    CheckCircle2,
    ArrowUpRight,
} from "lucide-react";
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
    return CATEGORY_LABELS[cat] || String(cat || "Data Science").replace(/-/g, " ");
}

export default function ProjectCaseStudy({ project, relatedProjects = [] }) {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [project?.slug]);

    const primaryRole =
        project.projectRole ||
        (project.category === "data-engineering"
            ? "Data Engineer"
            : project.category === "mlops"
            ? "MLOps Engineer"
            : "ML Engineer & Data Scientist");

    return (
        <div className="min-h-screen bg-primary text-ink pb-24">
            {/* Sticky Navigation Bar */}
            <header className="sticky top-0 z-40 bg-[#0b0d12]/95 border-b border-ink/10">
                <div className="section-shell h-14 sm:h-16 flex items-center justify-between gap-4">
                    <Link
                        href="/#projects"
                        className="group inline-flex items-center gap-2 text-ink-muted hover:text-accent text-xs sm:text-sm font-medium transition-colors py-2"
                    >
                        <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
                        <span>Back to Projects</span>
                    </Link>
                    <span className="font-mono text-[11px] text-ink-subtle tracking-wider uppercase truncate">
                        Case Study · {formatCategory(project.category)}
                    </span>
                </div>
            </header>

            <main className="section-shell mt-10 sm:mt-12">
                {/* 1. Case Study Hero */}
                <div className="border-b border-ink/10 pb-10 mb-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                        <div className="lg:col-span-7">
                            <span className="section-kicker mb-3 block">
                                {formatCategory(project.category)} · {project.year || "2026"}
                            </span>
                            <h1 className="h1 text-ink">
                                {project.title}
                            </h1>
                            <p className="mt-4 text-ink-muted text-base sm:text-lg leading-relaxed max-w-[60ch]">
                                {project.tagline || project.description}
                            </p>

                            <div className="mt-6 flex flex-wrap gap-2">
                                {(project.technologies || []).map((tech) => (
                                    <span key={tech} className="chip">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* Action Links */}
                            {(project.liveUrl && project.liveUrl !== "#") ||
                            (project.githubUrl && project.githubUrl !== "#") ? (
                                <div className="mt-7 flex flex-wrap gap-3">
                                    {project.liveUrl && project.liveUrl !== "#" && (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-accent"
                                        >
                                            <ExternalLink size={15} />
                                            <span>Open Live Demo / Notebook</span>
                                        </a>
                                    )}
                                    {project.githubUrl && project.githubUrl !== "#" && (
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-tertiary"
                                        >
                                            <Github size={15} />
                                            <span>View Repository</span>
                                        </a>
                                    )}
                                </div>
                            ) : null}
                        </div>

                        {/* Metadata Summary Panel */}
                        <dl className="lg:col-span-5 rounded-md border border-ink/12 bg-secondary p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="border-b sm:border-b-0 sm:border-r border-ink/10 pb-3 sm:pb-0 sm:pr-4">
                                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle mb-1">
                                    Role
                                </dt>
                                <dd className="flex items-center gap-2 text-xs sm:text-sm text-ink font-medium">
                                    <Cpu size={14} className="text-accent shrink-0" />
                                    <span>{primaryRole}</span>
                                </dd>
                            </div>
                            <div className="border-b sm:border-b-0 border-ink/10 pb-3 sm:pb-0 sm:pl-2">
                                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle mb-1">
                                    Status
                                </dt>
                                <dd className="flex items-center gap-2 text-xs sm:text-sm text-ink font-medium">
                                    <CheckCircle2 size={14} className="text-accent shrink-0" />
                                    <span>{project.status || "Completed"}</span>
                                </dd>
                            </div>
                            <div className="border-b sm:border-b-0 sm:border-t sm:border-r border-ink/10 pb-3 sm:pb-0 sm:pt-4 sm:pr-4">
                                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle mb-1">
                                    Category
                                </dt>
                                <dd className="flex items-center gap-2 text-xs sm:text-sm text-ink font-medium">
                                    <Clock size={14} className="text-accent shrink-0" />
                                    <span>{formatCategory(project.category)}</span>
                                </dd>
                            </div>
                            <div className="sm:border-t border-ink/10 sm:pt-4 sm:pl-2">
                                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle mb-1">
                                    Year
                                </dt>
                                <dd className="flex items-center gap-2 text-xs sm:text-sm text-ink font-medium">
                                    <Calendar size={14} className="text-accent shrink-0" />
                                    <span>{project.year || "2026"}</span>
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>

                {/* 2. Primary Visual */}
                {project.image && (
                    <div className="mb-14 overflow-hidden rounded-md border border-ink/12 aspect-[16/9] max-h-[500px] w-full bg-secondary relative">
                        <PortfolioImage
                            src={project.image}
                            alt={project.title}
                            fill
                            priority
                            sizes="(max-width: 1200px) 100vw, 1152px"
                            className="object-cover"
                        />
                    </div>
                )}

                {/* 3. Case Study Body */}
                <div className="grid grid-cols-1 lg:grid-cols-[210px_1fr] gap-10 lg:gap-14 items-start mb-20">
                    {/* Section Jump Links */}
                    <nav
                        aria-label="Case study sections"
                        className="lg:sticky lg:top-24 space-y-2.5 text-xs border-l border-ink/10 pl-4"
                    >
                        <a href="#overview" className="block text-ink-muted hover:text-accent transition-colors py-0.5">
                            01. Overview
                        </a>
                        {project.challenge && (
                            <a href="#challenge" className="block text-ink-muted hover:text-accent transition-colors py-0.5">
                                02. Challenge
                            </a>
                        )}
                        {project.solution && (
                            <a href="#solution" className="block text-ink-muted hover:text-accent transition-colors py-0.5">
                                03. Technical Approach
                            </a>
                        )}
                        {project.process?.length > 0 && (
                            <a href="#process" className="block text-ink-muted hover:text-accent transition-colors py-0.5">
                                04. Engineering Process
                            </a>
                        )}
                        {project.metrics?.length > 0 && (
                            <a href="#results" className="block text-ink-muted hover:text-accent transition-colors py-0.5">
                                05. Verifiable Metrics
                            </a>
                        )}
                        {project.gallery?.length > 0 && (
                            <a href="#gallery" className="block text-ink-muted hover:text-accent transition-colors py-0.5">
                                06. Artifacts & Visuals
                            </a>
                        )}
                        {project.learnings?.length > 0 && (
                            <a href="#learnings" className="block text-ink-muted hover:text-accent transition-colors py-0.5">
                                07. Key Learnings
                            </a>
                        )}
                    </nav>

                    <div className="space-y-14 max-w-[68ch]">
                        {/* Overview */}
                        <section id="overview" className="scroll-mt-24 space-y-3">
                            <h2 className="h3 text-ink">01. Context & Overview</h2>
                            <p className="text-ink-muted leading-[1.7] text-[15px] sm:text-base">
                                {project.overview || project.fullDescription || project.description}
                            </p>
                        </section>

                        {/* Challenge */}
                        {project.challenge && (
                            <section id="challenge" className="scroll-mt-24 space-y-3">
                                <h2 className="h3 text-ink">02. Problem & Technical Challenge</h2>
                                <p className="text-ink-muted leading-[1.7] text-[15px] sm:text-base">
                                    {project.challenge}
                                </p>
                            </section>
                        )}

                        {/* Solution */}
                        {project.solution && (
                            <section
                                id="solution"
                                className="scroll-mt-24 space-y-3 border-l-2 border-accent pl-5"
                            >
                                <h2 className="h3 text-accent">03. Engineering Approach & Solution</h2>
                                <p className="text-ink leading-[1.7] text-[15px] sm:text-base">
                                    {project.solution}
                                </p>
                            </section>
                        )}

                        {/* Process */}
                        {project.process && project.process.length > 0 && (
                            <section id="process" className="scroll-mt-24 space-y-5">
                                <h2 className="h3 text-ink">04. Engineering Process</h2>
                                <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
                                    {project.process.map((step, i) => (
                                        <div
                                            key={i}
                                            className="py-4 grid grid-cols-[36px_1fr] gap-3 items-start"
                                        >
                                            <span className="font-mono text-xs text-accent pt-0.5">
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                            <div>
                                                <h3 className="font-display text-base font-semibold text-ink mb-1">
                                                    {step.phase}
                                                </h3>
                                                <p className="text-ink-muted text-sm leading-relaxed">
                                                    {step.description}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Metrics */}
                        {project.metrics && project.metrics.length > 0 && (
                            <section id="results" className="scroll-mt-24 space-y-5">
                                <h2 className="h3 text-ink">05. Verifiable Results & Metrics</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {project.metrics.map((metric, i) => (
                                        <div
                                            key={i}
                                            className="rounded-md border border-ink/12 bg-secondary p-5"
                                        >
                                            <span className="block text-2xl sm:text-3xl font-display font-semibold text-accent leading-none mb-2 tabular-nums">
                                                {metric.value}
                                            </span>
                                            <span className="block text-xs font-medium uppercase tracking-wider text-ink mb-1">
                                                {metric.label}
                                            </span>
                                            <span className="block text-xs text-ink-muted">
                                                {metric.description}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Gallery */}
                        {project.gallery && project.gallery.length > 0 && (
                            <section id="gallery" className="scroll-mt-24 space-y-5">
                                <h2 className="h3 text-ink">06. Artifacts, Plots & Dashboards</h2>
                                <div className="grid gap-6 md:grid-cols-2">
                                    {project.gallery.map((item, idx) => (
                                        <figure
                                            key={idx}
                                            className="rounded-md border border-ink/12 bg-secondary overflow-hidden"
                                        >
                                            <div className="relative overflow-hidden aspect-[4/3] w-full border-b border-ink/10 bg-primary">
                                                <PortfolioImage
                                                    src={item.image}
                                                    alt={item.title}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 400px"
                                                    className="object-cover"
                                                />
                                            </div>
                                            <figcaption className="p-4">
                                                <div className="font-display font-semibold text-ink text-sm">
                                                    {item.title}
                                                </div>
                                                {item.description && (
                                                    <p className="mt-1 text-xs text-ink-muted leading-relaxed">
                                                        {item.description}
                                                    </p>
                                                )}
                                            </figcaption>
                                        </figure>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Learnings */}
                        {project.learnings && project.learnings.length > 0 && (
                            <section id="learnings" className="scroll-mt-24 space-y-4">
                                <h2 className="h3 text-ink">07. Key Technical Learnings</h2>
                                <ul className="divide-y divide-ink/10 border-t border-b border-ink/10">
                                    {project.learnings.map((learning, i) => (
                                        <li
                                            key={i}
                                            className="py-3.5 flex gap-3.5 items-start text-sm text-ink-muted"
                                        >
                                            <span className="font-mono text-xs text-accent font-medium mt-0.5 shrink-0">
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                            <span className="leading-relaxed">{learning}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}
                    </div>
                </div>

                {/* Related Case Studies */}
                {relatedProjects && relatedProjects.length > 0 && (
                    <div className="border-t border-ink/10 pt-12">
                        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <span className="section-kicker block mb-1">
                                    Continue Exploring
                                </span>
                                <h2 className="h3 text-ink">Related Case Studies</h2>
                            </div>
                            <Link
                                href="/#projects"
                                className="text-xs sm:text-sm font-medium text-accent hover:underline"
                            >
                                All projects &rarr;
                            </Link>
                        </div>

                        <div className="grid gap-6 md:grid-cols-3">
                            {relatedProjects.map((proj) => (
                                <Link
                                    key={proj.id || proj.slug}
                                    href={`/projects/${proj.slug}`}
                                    className="group rounded-md border border-ink/12 bg-secondary hover:border-accent/45 p-5 flex flex-col justify-between gap-4 transition-colors"
                                >
                                    <div>
                                        <span className="font-mono text-[11px] text-accent">
                                            {formatCategory(proj.category)}
                                        </span>
                                        <h3 className="font-display text-base font-semibold text-ink group-hover:text-accent transition-colors mt-1.5 leading-snug">
                                            {proj.title}
                                        </h3>
                                        <p className="text-xs text-ink-muted mt-2 line-clamp-2">
                                            {proj.description || proj.tagline}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between pt-3 border-t border-ink/10 text-xs font-medium text-accent">
                                        <span>Read case study</span>
                                        <ArrowUpRight size={14} />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
