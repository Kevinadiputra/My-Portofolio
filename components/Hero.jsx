"use client";

import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { useProfile } from "@/context/ProfileContext";
import { useProjects } from "@/context/ProjectsContext";
import { useCertificates } from "@/context/CertificatesContext";
import PortfolioImage from "@/components/PortfolioImage";

const Hero = () => {
    const { profile, education, achievements } = useProfile();
    const { projects } = useProjects();
    const { certificates } = useCertificates();

    const scrollToSection = (selector) => {
        document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
    };

    const primaryEducation = education?.[0];
    const githubUrl = profile?.github || "https://github.com/Kevinadiputra";
    const linkedinUrl =
        profile?.linkedin || "https://www.linkedin.com/in/kevin-adiputra-mahesa";
    const emailAddress = profile?.email || "kevinadiputra66@gmail.com";

    const ledgerItems = [
        {
            value: String(projects?.length || 8),
            label: "Documented Projects",
        },
        {
            value: String(certificates?.length || 11),
            label: "Verified Credentials",
        },
        primaryEducation?.gpa
            ? {
                  value: `${primaryEducation.gpa} / 4.0`,
                  label: "Cumulative GPA",
              }
            : {
                  value: "S1",
                  label: "Computer Systems",
              },
        achievements?.length > 0
            ? {
                  value: achievements[0]?.award || "1st Place",
                  label: "National Data Mining",
              }
            : {
                  value: "MLOps",
                  label: "Airflow & MLflow",
              },
    ];

    return (
        <section
            id="home"
            className="relative w-full pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 border-b border-ink/10"
        >
            <div className="section-shell">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
                    {/* Left Column: Editorial Introduction */}
                    <div className="lg:col-span-7 flex flex-col hero-enter">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
                            <span className="inline-flex items-center gap-2 text-accent font-medium">
                                <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                                />
                                {profile?.availabilityStatus || "Open to Data Science, ML & MLOps roles"}
                            </span>
                            <span aria-hidden="true" className="hidden sm:inline text-ink-subtle">
                                /
                            </span>
                            <span>
                                {primaryEducation?.institution || "Universitas Sriwijaya"} · Computer Systems
                            </span>
                        </div>

                        <p className="mt-6 text-sm sm:text-base font-medium text-ink-muted">
                            {profile?.name || "Kevin Adiputra Mahesa"}{" "}
                            <span className="text-ink-subtle font-normal">
                                — {profile?.title || "Data Science, Machine Learning & MLOps"}
                            </span>
                        </p>

                        <h1 className="h1 mt-3 max-w-[19ch]">
                            Applied machine learning, spatial analytics, and reliable data pipelines.
                        </h1>

                        <p className="mt-5 text-[15px] sm:text-base text-ink-muted leading-[1.68] max-w-[56ch]">
                            {profile?.bio ||
                                "Computer Systems undergraduate at Universitas Sriwijaya focused on Data Science, Machine Learning, MLOps, and Cloud Infrastructure. I build predictive models, spatial analytics dashboards, automated ETL workflows, and reproducible deployment pipelines."}
                        </p>

                        {/* Primary Actions */}
                        <div className="flex flex-wrap items-center gap-3 mt-7">
                            <button
                                type="button"
                                onClick={() => scrollToSection("#projects")}
                                className="btn btn-accent"
                            >
                                <span>Explore Case Studies</span>
                                <ArrowRight size={16} />
                            </button>

                            {profile?.cvUrl && (
                                <a
                                    href={profile.cvUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-tertiary"
                                >
                                    <Download size={15} />
                                    <span>Resume / CV</span>
                                </a>
                            )}
                        </div>

                        {/* Direct Channels */}
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-6 text-sm text-ink-muted">
                            <a
                                href={githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors py-1"
                            >
                                <Github size={15} />
                                <span>GitHub</span>
                            </a>
                            <a
                                href={linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors py-1"
                            >
                                <Linkedin size={15} />
                                <span>LinkedIn</span>
                            </a>
                            <a
                                href={`mailto:${emailAddress}`}
                                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors py-1"
                            >
                                <Mail size={15} />
                                <span>Email</span>
                            </a>
                            <span className="inline-flex items-center gap-1.5 text-ink-subtle py-1">
                                <MapPin size={14} className="text-accent shrink-0" />
                                <span>{profile?.location || "Palembang, Indonesia"}</span>
                            </span>
                        </div>
                    </div>

                    {/* Right Column: Portrait & Concise Technical Sheet */}
                    <div className="lg:col-span-5 flex flex-col lg:items-end hero-enter">
                        <div className="w-full max-w-[360px] lg:max-w-[380px]">
                            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-secondary border border-ink/10">
                                {profile?.profilePicture &&
                                profile.profilePicture !== "/api/placeholder/400/400" ? (
                                    <PortfolioImage
                                        src={profile.profilePicture}
                                        alt={`${profile?.name || "Kevin Adiputra Mahesa"} portrait`}
                                        fill
                                        priority
                                        sizes="(max-width: 640px) 100vw, 380px"
                                        className="object-cover object-top"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-3xl font-display text-ink">
                                        KA
                                    </div>
                                )}
                            </div>

                            <dl className="mt-4 border-t border-ink/10 pt-3.5 space-y-2.5 text-xs">
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt className="text-ink-subtle">Discipline</dt>
                                    <dd className="text-ink text-right font-medium">
                                        {primaryEducation?.degree || "B.S. Computer Systems"}
                                    </dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4 border-t border-ink/[0.06] pt-2.5">
                                    <dt className="text-ink-subtle">Core Stack</dt>
                                    <dd className="font-mono text-accent text-right">
                                        Python · SQL · Airflow · MLflow
                                    </dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4 border-t border-ink/[0.06] pt-2.5">
                                    <dt className="text-ink-subtle">Focus Areas</dt>
                                    <dd className="text-ink-muted text-right">
                                        ML Modeling · ETL · MLOps · Cloud
                                    </dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </div>

                {/* Factual Portfolio Ledger */}
                <div className="mt-14 pt-8 border-t border-ink/10 grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-8">
                    {ledgerItems.map((item) => (
                        <div key={item.label} className="space-y-1">
                            <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink tabular-nums">
                                {item.value}
                            </div>
                            <div className="text-xs sm:text-sm text-ink-muted">
                                {item.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;
