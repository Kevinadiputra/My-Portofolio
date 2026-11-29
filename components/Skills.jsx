"use client";

import { useMemo, useState } from "react";
import { useProfile } from "@/context/ProfileContext";

const CATEGORY_ORDER = [
    "Programming",
    "Data Science",
    "Machine Learning",
    "MLOps",
    "Data Analytics",
    "Tools & Infrastructure",
];

const CATEGORY_DESCRIPTIONS = {
    Programming: "Core languages for data wrangling, numerical computing, and automation.",
    "Data Science": "Exploratory profiling, feature engineering, statistical testing, and spatial data.",
    "Machine Learning": "Supervised tabular ensembles, convolutional neural networks, and NLP pipelines.",
    MLOps: "Workflow DAG orchestration, experiment tracking, containerization, CI/CD, and observability.",
    "Data Analytics": "Interactive decision dashboards, geospatial layers, and analytical plotting.",
    "Tools & Infrastructure": "Modular ETL testing, version control, relational stores, and cloud fundamentals.",
};

const Skills = () => {
    const { skills } = useProfile();
    const [activeCategory, setActiveCategory] = useState("all");

    const groupedSkills = useMemo(() => {
        const groups = {};
        (skills || []).forEach((skill) => {
            const cat = skill.category || "Tools & Infrastructure";
            if (!groups[cat]) groups[cat] = [];
            groups[cat].push(skill);
        });

        const sortedCategories = Object.keys(groups).sort((a, b) => {
            const idxA = CATEGORY_ORDER.indexOf(a);
            const idxB = CATEGORY_ORDER.indexOf(b);
            if (idxA === -1 && idxB === -1) return a.localeCompare(b);
            if (idxA === -1) return 1;
            if (idxB === -1) return -1;
            return idxA - idxB;
        });

        return sortedCategories.map((category) => ({
            category,
            description:
                CATEGORY_DESCRIPTIONS[category] ||
                "Applied technologies used across data science and engineering projects.",
            items: groups[category].sort(
                (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
            ),
        }));
    }, [skills]);

    const visibleGroups = useMemo(() => {
        if (activeCategory === "all") return groupedSkills;
        return groupedSkills.filter((group) => group.category === activeCategory);
    }, [groupedSkills, activeCategory]);

    if (!skills || skills.length === 0) return null;

    return (
        <section id="skills" className="relative bg-secondary py-20 sm:py-24 border-b border-ink/10">
            <div className="section-shell">
                <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="section-kicker mb-2.5">03 / Capabilities & Stack</p>
                        <h2 className="h2">Technical Stack by Engineering Domain</h2>
                    </div>
                    <p className="section-copy">
                        Tools and frameworks applied across documented models, ETL workflows, and infrastructure setups — organized by domain rather than arbitrary percentages.
                    </p>
                </div>

                {/* Hairline Filter Bar */}
                <div
                    role="tablist"
                    aria-label="Filter skills by engineering domain"
                    className="mb-8 flex flex-wrap gap-x-5 gap-y-2 border-b border-ink/10 pb-3"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeCategory === "all"}
                        onClick={() => setActiveCategory("all")}
                        className={`py-1.5 text-sm font-medium border-b-2 transition-colors min-h-[40px] ${
                            activeCategory === "all"
                                ? "border-accent text-ink"
                                : "border-transparent text-ink-muted hover:text-ink"
                        }`}
                    >
                        All Domains ({skills.length})
                    </button>
                    {groupedSkills.map((group) => {
                        const isActive = activeCategory === group.category;
                        return (
                            <button
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                key={group.category}
                                onClick={() => setActiveCategory(group.category)}
                                className={`py-1.5 text-sm font-medium border-b-2 transition-colors min-h-[40px] ${
                                    isActive
                                        ? "border-accent text-ink"
                                        : "border-transparent text-ink-muted hover:text-ink"
                                }`}
                            >
                                {group.category}
                            </button>
                        );
                    })}
                </div>

                {/* Specification Ledger Rows */}
                <div className="divide-y divide-ink/10 border-b border-ink/10">
                    {visibleGroups.map((group, idx) => (
                        <div
                            key={group.category}
                            className="py-6 sm:py-7 grid gap-5 lg:grid-cols-[280px_1fr] lg:gap-10 items-start"
                        >
                            <div>
                                <div className="flex items-center gap-2.5">
                                    <span className="font-mono text-xs text-accent">
                                        {String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <h3 className="font-display text-lg font-semibold text-ink">
                                        {group.category}
                                    </h3>
                                </div>
                                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed mt-1.5">
                                    {group.description}
                                </p>
                            </div>

                            <ul className="flex flex-wrap gap-2">
                                {group.items.map((skill) => (
                                    <li
                                        key={skill.id || skill.name}
                                        className="inline-flex items-center gap-2 rounded-sm border border-ink/12 bg-primary px-3 py-1.5 text-xs sm:text-sm text-ink"
                                    >
                                        <span>{skill.name}</span>
                                        {skill.proficiency && (
                                            <span className="font-mono text-[10px] text-ink-subtle hidden sm:inline">
                                                · {skill.proficiency}
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
