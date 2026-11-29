import Link from "next/link";
import { notFound } from "next/navigation";
import {
    Building2,
    Calendar,
    MapPin,
    ArrowLeft,
    ExternalLink,
    CheckCircle2,
    ArrowUpRight,
} from "lucide-react";
import { getPublicPortfolioData } from "@/lib/portfolio-data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PortfolioImage from "@/components/PortfolioImage";

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const { experiences, profile } = await getPublicPortfolioData();
    const exp = (experiences || []).find((e) => e.slug === slug || String(e.id) === slug);

    if (!exp) {
        return {
            title: "Experience Not Found",
            robots: { index: false, follow: true },
        };
    }

    const owner = profile?.name || "Kevin Adiputra Mahesa";
    const title = `${exp.position} at ${exp.organization} | ${owner}`;
    const description =
        exp.overview ||
        exp.description ||
        `Experience at ${exp.organization} by ${owner}.`;

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            type: "article",
            images: exp.logoUrl ? [{ url: exp.logoUrl }] : undefined,
        },
    };
}

export default async function ExperiencePage({ params }) {
    const { slug } = await params;
    const { experiences } = await getPublicPortfolioData();
    const exp = (experiences || []).find((e) => e.slug === slug || String(e.id) === slug);

    if (!exp) {
        notFound();
    }

    const roles = exp.roles && exp.roles.length > 0 ? exp.roles : [];
    const gallery = exp.gallery || [];
    const links = exp.links || [];
    const isCurrent = Boolean(exp.isCurrent || exp.is_current);

    return (
        <div className="min-h-screen bg-primary text-ink flex flex-col justify-between">
            <Header />

            <main className="flex-1 pt-24 pb-16">
                <div className="section-shell max-w-4xl mx-auto space-y-10">
                    <div>
                        <Link
                            href="/#experience"
                            className="inline-flex items-center gap-2 text-xs sm:text-sm text-ink-muted hover:text-accent transition-colors py-1"
                        >
                            <ArrowLeft size={14} />
                            <span>Back to Experience</span>
                        </Link>
                    </div>

                    {/* Organization Hero Card */}
                    <div className="rounded-md border border-ink/12 bg-secondary p-6 sm:p-8 space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-14 h-14 rounded-md border border-ink/15 bg-primary flex items-center justify-center shrink-0 p-1.5 overflow-hidden">
                                {exp.logoUrl || exp.logo_url ? (
                                    <PortfolioImage
                                        src={exp.logoUrl || exp.logo_url}
                                        alt={exp.organization}
                                        width={48}
                                        height={48}
                                        className="w-full h-full object-contain"
                                    />
                                ) : (
                                    <Building2 size={24} className="text-accent" />
                                )}
                            </div>
                            <div className="space-y-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                                    <span className="text-ink-muted">
                                        {exp.organizationType || exp.employmentType || "Organization"}
                                    </span>
                                    {isCurrent && (
                                        <span className="text-accent font-medium">· Currently Active</span>
                                    )}
                                </div>
                                <h1 className="h2 text-ink">
                                    {exp.organization || exp.company}
                                </h1>
                                <p className="text-sm font-medium text-accent">
                                    {exp.position || exp.role}
                                </p>
                            </div>
                        </div>

                        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-ink/10 text-xs">
                            <div>
                                <dt className="text-ink-subtle font-mono uppercase text-[10px]">Tenure</dt>
                                <dd className="text-ink font-medium flex items-center gap-1.5 mt-1">
                                    <Calendar size={13} className="text-accent" />
                                    <span>{exp.period}</span>
                                </dd>
                            </div>
                            <div>
                                <dt className="text-ink-subtle font-mono uppercase text-[10px]">Location</dt>
                                <dd className="text-ink font-medium flex items-center gap-1.5 mt-1">
                                    <MapPin size={13} className="text-accent" />
                                    <span>{exp.location || "Indonesia"}</span>
                                </dd>
                            </div>
                            <div>
                                <dt className="text-ink-subtle font-mono uppercase text-[10px]">Status</dt>
                                <dd className={`font-medium mt-1 ${isCurrent ? "text-accent" : "text-ink-muted"}`}>
                                    {isCurrent ? "Currently Active" : "Completed"}
                                </dd>
                            </div>
                        </dl>

                        {(exp.websiteUrl || exp.linkedinUrl) && (
                            <div className="flex flex-wrap gap-3 pt-4 border-t border-ink/10 text-xs">
                                {exp.websiteUrl && (
                                    <a
                                        href={exp.websiteUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-accent hover:underline py-1"
                                    >
                                        <span>Official Website</span>
                                        <ArrowUpRight size={13} />
                                    </a>
                                )}
                                {exp.linkedinUrl && (
                                    <a
                                        href={exp.linkedinUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-ink-muted hover:text-accent py-1"
                                    >
                                        <span>LinkedIn Profile</span>
                                        <ArrowUpRight size={13} />
                                    </a>
                                )}
                            </div>
                        )}
                    </div>

                    {(exp.overview || exp.description) && (
                        <section className="space-y-2.5">
                            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
                                Context & Scope
                            </h2>
                            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                                {exp.overview || exp.description}
                            </p>
                        </section>
                    )}

                    {/* Roles & Key Responsibilities */}
                    <section className="space-y-5">
                        <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
                            {roles.length > 1 ? `Roles & Positions (${roles.length})` : "Role & Key Outcomes"}
                        </h2>

                        <div className="space-y-4">
                            {roles.map((role, idx) => (
                                <div
                                    key={role.id || idx}
                                    className="rounded-md border border-ink/12 bg-secondary p-6 space-y-4"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <h3 className="font-display text-lg font-semibold text-ink">
                                            {role.position}
                                        </h3>
                                        <span className="font-mono text-xs text-ink-subtle">
                                            {role.period ||
                                                (role.start_date
                                                    ? `${role.start_date} - ${role.is_current ? "Present" : role.end_date}`
                                                    : "")}
                                        </span>
                                    </div>

                                    {role.description && (
                                        <p className="text-sm text-ink-muted leading-relaxed">
                                            {role.description}
                                        </p>
                                    )}

                                    {role.responsibilities && role.responsibilities.length > 0 && (
                                        <ul className="space-y-2 pt-3 border-t border-ink/10 text-xs sm:text-sm text-ink-muted">
                                            {role.responsibilities.map((resp, rIdx) => (
                                                <li key={rIdx} className="flex items-start gap-2.5 leading-relaxed">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2" />
                                                    <span>{resp}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {role.achievements && role.achievements.length > 0 && (
                                        <ul className="space-y-2 pt-3 border-t border-ink/10 text-xs sm:text-sm text-accent">
                                            {role.achievements.map((ach, aIdx) => (
                                                <li key={aIdx} className="flex items-start gap-2.5 leading-relaxed">
                                                    <CheckCircle2 size={14} className="shrink-0 mt-0.5" />
                                                    <span>{ach}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {role.technologies && role.technologies.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-ink/10">
                                            {role.technologies.map((t, tIdx) => (
                                                <span key={tIdx} className="chip">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    {gallery && gallery.length > 0 && (
                        <section className="space-y-4">
                            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
                                Documentation ({gallery.length})
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {gallery.map((item, idx) => (
                                    <figure
                                        key={idx}
                                        className="rounded-md border border-ink/12 bg-secondary overflow-hidden"
                                    >
                                        <div className="relative aspect-video bg-primary overflow-hidden">
                                            <PortfolioImage
                                                src={item.url}
                                                alt={item.caption || "Activity documentation"}
                                                fill
                                                sizes="(max-width: 640px) 100vw, 400px"
                                                className="object-cover"
                                            />
                                        </div>
                                        {item.caption && (
                                            <figcaption className="p-3 text-xs text-ink-muted border-t border-ink/10">
                                                {item.caption}
                                            </figcaption>
                                        )}
                                    </figure>
                                ))}
                            </div>
                        </section>
                    )}

                    {links && links.length > 0 && (
                        <section className="space-y-3">
                            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
                                External References
                            </h2>
                            <div className="flex flex-wrap gap-2.5">
                                {links.map((link, idx) => (
                                    <a
                                        key={idx}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-sm btn-tertiary"
                                    >
                                        <ExternalLink size={14} />
                                        <span>{link.title || link.url}</span>
                                    </a>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}
