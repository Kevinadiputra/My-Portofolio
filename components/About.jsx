"use client";

import { useProfile } from "@/context/ProfileContext";

const WORKFLOW_PILLARS = [
    {
        step: "01",
        title: "Data Profiling & Hypothesis Framing",
        detail:
            "Auditing class balance, missing patterns, heavy-tailed skewness (IQR, log1p), and feature collinearity before selecting an architecture.",
    },
    {
        step: "02",
        title: "Model Benchmarking & Cross-Validation",
        detail:
            "Comparing baselines against ensemble regressors and classifiers (LightGBM, XGBoost, Random Forest) or CNN/NLP pipelines under K-Fold CV.",
    },
    {
        step: "03",
        title: "Modular ETL & Workflow Orchestration",
        detail:
            "Separating extraction, transformation, and loading into unit-tested Python modules orchestrated with Apache Airflow DAGs.",
    },
    {
        step: "04",
        title: "Experiment Tracking, Serving & Telemetry",
        detail:
            "Logging runs in MLflow, packaging FastAPI inference services with Docker and CI/CD, and monitoring runtime health via Prometheus and Grafana.",
    },
];

const About = () => {
    const { profile, education } = useProfile();
    const primaryEdu = education?.[0];

    return (
        <section id="about" className="relative bg-secondary py-20 sm:py-24 border-b border-ink/10">
            <div className="section-shell">
                <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 items-start">
                    {/* Left Column: Narrative & Academic Context */}
                    <div className="lg:col-span-5 space-y-6">
                        <div>
                            <p className="section-kicker mb-2.5">01 / Methodology</p>
                            <h2 className="h2">
                                Treating data science as end-to-end systems engineering.
                            </h2>
                        </div>

                        <div className="space-y-4 text-[15px] text-ink-muted leading-[1.7] max-w-[54ch]">
                            <p>
                                {profile?.bio ||
                                    "I am a Computer Systems undergraduate at Universitas Sriwijaya focused on Data Science, Machine Learning, and MLOps."}
                            </p>
                            <p>
                                Models only become useful when the surrounding pipeline is reliable. Across
                                internship work, national data mining competitions, and independent projects,
                                I focus on data validation, reproducible evaluation splits, automated tests,
                                and decision-ready interfaces.
                            </p>
                        </div>

                        {primaryEdu && (
                            <div className="pt-5 border-t border-ink/10 space-y-1.5">
                                <div className="text-sm font-semibold text-ink">
                                    {primaryEdu.institution}
                                </div>
                                <div className="text-sm text-ink-muted">
                                    {primaryEdu.degree}
                                    {primaryEdu.gpa ? ` · GPA ${primaryEdu.gpa}/4.00` : ""}
                                </div>
                                <div className="font-mono text-xs text-accent">
                                    {primaryEdu.period}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Hairline-Divided 4-Stage Workflow */}
                    <div className="lg:col-span-7 border-t border-ink/10 lg:border-t-0">
                        <div className="divide-y divide-ink/10">
                            {WORKFLOW_PILLARS.map((pillar) => (
                                <div
                                    key={pillar.step}
                                    className="py-6 first:pt-6 lg:first:pt-0 last:pb-0 grid grid-cols-[36px_1fr] sm:grid-cols-[52px_1fr] gap-4 items-start"
                                >
                                    <span className="font-mono text-xs sm:text-sm font-medium text-accent pt-0.5">
                                        {pillar.step}
                                    </span>
                                    <div>
                                        <h3 className="font-display text-base sm:text-lg font-semibold text-ink">
                                            {pillar.title}
                                        </h3>
                                        <p className="text-sm text-ink-muted leading-[1.65] mt-1.5 max-w-[58ch]">
                                            {pillar.detail}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
