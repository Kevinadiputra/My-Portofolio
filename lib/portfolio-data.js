import { cache } from "react";
import {
    DEFAULT_ACHIEVEMENTS,
    DEFAULT_EDUCATION,
    DEFAULT_EXPERIENCE,
    DEFAULT_PROFILE,
    DEFAULT_SITE_SETTINGS,
    DEFAULT_SKILLS,
} from "@/lib/portfolio-defaults";
import { DEFAULT_CERTIFICATES, DEFAULT_PROJECTS } from "@/lib/portfolio-seed";
import { createPublicSupabaseClient } from "@/lib/supabase/public";

function formatYearFromDate(dateStr, fallback = "2026") {
    if (!dateStr) return fallback;
    const year = String(dateStr).slice(0, 4);
    return /^\d{4}$/.test(year) ? year : fallback;
}

function formatPeriod(startDate, endDate, isCurrent) {
    if (!startDate && !endDate) return "Present";
    const formatMonthYear = (val) => {
        if (!val) return "";
        const d = new Date(val);
        if (Number.isNaN(d.getTime())) return String(val);
        return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
    };
    const start = formatMonthYear(startDate);
    if (isCurrent) return `${start || "Active"} — Present`;
    const end = formatMonthYear(endDate);
    if (start && end && start !== end) return `${start} — ${end}`;
    return start || end || "";
}

export function mapDbProjectToPublic(row, index = 0) {
    const year = formatYearFromDate(row.end_date || row.start_date || row.created_at, "2026");
    const galleryFromUrls = Array.isArray(row.gallery_urls)
        ? row.gallery_urls.filter(Boolean).map((url, idx) => ({
              image: url,
              title: `${row.title} — Visual ${idx + 1}`,
              description: row.short_description || row.tagline || "",
          }))
        : [];

    const metrics = Array.isArray(row.metrics) ? row.metrics : [];
    const process = Array.isArray(row.process) ? row.process : [];
    const learnings = Array.isArray(row.learnings) ? row.learnings : [];

    return {
        id: row.id || index + 1,
        slug: row.slug,
        previousSlugs: Array.isArray(row.previous_slugs) ? row.previous_slugs : [],
        title: row.title,
        tagline: row.tagline || row.short_description || "",
        description: row.short_description || row.full_description || row.overview || "",
        shortDescription: row.short_description || row.tagline || "",
        fullDescription: row.full_description || row.overview || row.short_description || "",
        image: row.thumbnail_url || "/projects/data-pipeline.svg",
        technologies: Array.isArray(row.technologies) ? row.technologies : [],
        category: row.category || "data-science",
        projectRole: row.project_role || (row.category === "mlops" ? "MLOps Engineer" : row.category === "data-engineering" ? "Data Engineer" : "ML Engineer & Data Scientist"),
        date: year,
        year,
        startDate: row.start_date || null,
        endDate: row.end_date || null,
        status: row.status_label || "Completed",
        liveUrl: row.live_url || "#",
        githubUrl: row.github_url || "#",
        featured: Boolean(row.is_featured),
        highlight: Boolean(row.is_featured),
        showOnHomepage: row.show_on_homepage !== false,
        displayOrder: Number(row.display_order ?? index),
        metrics,
        overview: row.overview || row.full_description || row.short_description || "",
        challenge: row.challenge || "",
        solution: row.solution || "",
        process,
        gallery: galleryFromUrls,
        learnings,
    };
}

export function mapDbCertificateToPublic(row, index = 0) {
    const issuedDate = row.issued_at ? new Date(row.issued_at) : null;
    const expiresDate = row.expires_at ? new Date(row.expires_at) : null;
    const issuedFormatted =
        issuedDate && !Number.isNaN(issuedDate.getTime())
            ? issuedDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })
            : row.issued_at || "Verified";
    const expiresFormatted =
        expiresDate && !Number.isNaN(expiresDate.getTime())
            ? expiresDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })
            : null;

    return {
        id: row.id || index + 1,
        title: row.title,
        issuer: row.issuer || "",
        platform: row.platform || row.issuer || "",
        date: formatYearFromDate(row.issued_at || row.created_at, "2025"),
        issued: issuedFormatted,
        expires: expiresFormatted,
        image: row.image_url || null,
        credentialId: row.credential_id || "",
        credentialUrl: row.credential_url || "",
        skills: Array.isArray(row.skills) ? row.skills : [],
        description: row.description || "",
        featured: Boolean(row.featured),
        category: row.category || "Machine Learning",
        level: row.level || "Verified",
        duration: row.duration || "",
        overview: row.overview || null,
        displayOrder: Number(row.display_order ?? index),
    };
}

export function mapDbExperienceToPublic(row) {
    const achievements = Array.isArray(row.achievements) && row.achievements.length > 0
        ? row.achievements
        : row.description
        ? [row.description]
        : [];

    const tech = Array.isArray(row.technologies) ? row.technologies : [];
    const period = formatPeriod(row.start_date, row.end_date, row.is_current);

    // Normalize nested roles
    let roles = [];
    if (Array.isArray(row.roles) && row.roles.length > 0) {
        roles = row.roles.map((r, rIdx) => ({
            id: r.id || `role-${rIdx + 1}`,
            position: r.position || r.title || row.position,
            startDate: r.start_date || null,
            endDate: r.end_date || null,
            isCurrent: Boolean(r.is_current),
            period: r.period || formatPeriod(r.start_date, r.end_date, r.is_current),
            description: r.description || "",
            responsibilities: Array.isArray(r.responsibilities) ? r.responsibilities : (r.description ? [r.description] : []),
            achievements: Array.isArray(r.achievements) ? r.achievements : [],
            technologies: Array.isArray(r.technologies) ? r.technologies : [],
        }));
    } else {
        // Fallback: convert primary role into first role entry
        roles = [
            {
                id: `role-${row.id || "1"}`,
                position: row.position,
                startDate: row.start_date || null,
                endDate: row.end_date || null,
                isCurrent: Boolean(row.is_current),
                period,
                description: row.description || "",
                responsibilities: achievements,
                achievements: [],
                technologies: tech,
            },
        ];
    }

    // Normalize gallery items
    const gallery = Array.isArray(row.gallery)
        ? row.gallery.map((g) => {
              if (typeof g === "string") return { url: g, caption: "" };
              return {
                  url: g?.url || g?.media_url || "",
                  caption: g?.caption || "",
              };
          }).filter((g) => Boolean(g.url))
        : [];

    // Normalize external links
    const links = Array.isArray(row.links)
        ? row.links.filter((l) => Boolean(l && l.url))
        : [];

    const slug = row.slug || (row.organization
        ? row.organization.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
        : `exp-${row.id || "item"}`);

    return {
        id: row.id,
        slug,
        role: row.position,
        position: row.position,
        company: row.organization,
        organization: row.organization,
        organizationType: row.organization_type || row.employment_type || "Organization",
        employmentType: row.employment_type || row.organization_type || "",
        period,
        startDate: row.start_date || null,
        endDate: row.end_date || null,
        location: row.location || "Indonesia",
        description: row.description || "",
        overview: row.overview || row.description || "",
        focus: achievements,
        achievements,
        tech,
        technologies: tech,
        logoUrl: row.logo_url || null,
        websiteUrl: row.website_url || null,
        linkedinUrl: row.linkedin_url || null,
        isCurrent: Boolean(row.is_current),
        roles,
        gallery,
        links,
    };
}

export function mapDbEducationToPublic(row) {
    return {
        id: row.id,
        institution: row.institution,
        degree: row.degree,
        fieldOfStudy: row.field_of_study || "",
        location: row.location || "Indonesia",
        startDate: row.start_date || null,
        endDate: row.end_date || null,
        gpa: row.gpa || null,
        period: formatPeriod(row.start_date, row.end_date, false) || "2023 — 2026",
        description: row.description || "",
    };
}

export function mapDbAchievementToPublic(row, index = 0) {
    const year = formatYearFromDate(row.date_achieved || row.created_at, "2024");
    return {
        id: row.id || `ach-${index + 1}`,
        title: row.title,
        category: row.category || "Technology Competition",
        eventName: row.event_name || "",
        event_name: row.event_name || "",
        organizer: row.organizer || "",
        level: row.level || "National",
        award: row.award || "1st Place",
        dateAchieved: row.date_achieved || null,
        date_achieved: row.date_achieved || null,
        year,
        shortDescription: row.short_description || "",
        short_description: row.short_description || "",
        detailedDescription: row.detailed_description || "",
        detailed_description: row.detailed_description || "",
        certificateImageUrl: row.certificate_image_url || null,
        certificate_image_url: row.certificate_image_url || null,
        evidenceImageUrl: row.evidence_image_url || null,
        evidence_image_url: row.evidence_image_url || null,
        credentialUrl: row.credential_url || null,
        credential_url: row.credential_url || null,
        projectUrl: row.project_url || null,
        project_url: row.project_url || null,
        isFeatured: Boolean(row.is_featured),
        featured: Boolean(row.is_featured),
        displayOrder: Number(row.display_order ?? index),
    };
}

export function mapDbSkillToPublic(row) {
    return {
        id: row.id,
        name: row.name,
        category: row.category || "Data Science",
        proficiency: row.proficiency || "",
        icon: row.icon || "",
        displayOrder: Number(row.display_order ?? 0),
    };
}

export function mapDbProfileToPublic(row) {
    if (!row) return DEFAULT_PROFILE;
    return {
        ...DEFAULT_PROFILE,
        name: row.name || DEFAULT_PROFILE.name,
        title: row.professional_title || DEFAULT_PROFILE.title,
        professional_title: row.professional_title || DEFAULT_PROFILE.professional_title,
        bio: row.bio || DEFAULT_PROFILE.bio,
        profilePicture: row.profile_photo_url || DEFAULT_PROFILE.profilePicture,
        profile_photo_url: row.profile_photo_url || DEFAULT_PROFILE.profile_photo_url,
        cvUrl: row.cv_url || DEFAULT_PROFILE.cvUrl,
        cv_url: row.cv_url || DEFAULT_PROFILE.cv_url,
        email: row.email || DEFAULT_PROFILE.email,
        phone: row.phone || DEFAULT_PROFILE.phone,
        location: row.location || DEFAULT_PROFILE.location,
        github: row.github_url || DEFAULT_PROFILE.github,
        github_url: row.github_url || DEFAULT_PROFILE.github_url,
        linkedin: row.linkedin_url || DEFAULT_PROFILE.linkedin,
        linkedin_url: row.linkedin_url || DEFAULT_PROFILE.linkedin_url,
        website: row.website_url || DEFAULT_PROFILE.website,
        website_url: row.website_url || DEFAULT_PROFILE.website_url,
        availabilityStatus: row.availability_status || DEFAULT_PROFILE.availabilityStatus,
        availability_status: row.availability_status || DEFAULT_PROFILE.availability_status,
    };
}

export const getPublicPortfolioData = cache(async () => {
    const supabase = createPublicSupabaseClient();

    if (!supabase) {
        return {
            source: "fallback",
            profile: DEFAULT_PROFILE,
            siteSettings: DEFAULT_SITE_SETTINGS,
            projects: DEFAULT_PROJECTS,
            certificates: DEFAULT_CERTIFICATES,
            experiences: DEFAULT_EXPERIENCE,
            education: DEFAULT_EDUCATION,
            achievements: DEFAULT_ACHIEVEMENTS,
            skills: DEFAULT_SKILLS,
        };
    }

    try {
        const [
            projectsRes,
            certificatesRes,
            experienceRes,
            educationRes,
            achievementsRes,
            skillsRes,
            profileRes,
            settingsRes,
        ] = await Promise.all([
            supabase
                .from("projects")
                .select("*")
                .eq("is_published", true)
                .order("display_order", { ascending: true })
                .order("updated_at", { ascending: false }),
            supabase
                .from("certificates")
                .select("*")
                .eq("is_published", true)
                .order("display_order", { ascending: true })
                .order("issued_at", { ascending: false }),
            supabase
                .from("experience")
                .select("*")
                .eq("is_published", true)
                .order("display_order", { ascending: true })
                .order("start_date", { ascending: false }),
            supabase
                .from("education")
                .select("*")
                .eq("is_published", true)
                .order("display_order", { ascending: true })
                .order("start_date", { ascending: false }),
            supabase
                .from("achievements")
                .select("*")
                .eq("is_published", true)
                .order("display_order", { ascending: true })
                .order("date_achieved", { ascending: false }),
            supabase
                .from("skills")
                .select("*")
                .eq("is_published", true)
                .order("display_order", { ascending: true }),
            supabase.from("profiles").select("*").eq("id", true).maybeSingle(),
            supabase.from("site_settings").select("*").eq("id", true).maybeSingle(),
        ]);

        const hasDbProjects = Array.isArray(projectsRes.data) && projectsRes.data.length > 0;
        const hasDbCertificates = Array.isArray(certificatesRes.data) && certificatesRes.data.length > 0;
        const hasDbExperience = Array.isArray(experienceRes.data) && experienceRes.data.length > 0;
        const hasDbEducation = Array.isArray(educationRes.data) && educationRes.data.length > 0;
        const hasDbAchievements = Array.isArray(achievementsRes.data) && achievementsRes.data.length > 0;
        const hasDbProfile = Boolean(profileRes.data);

        const hasAnyDbContent =
            hasDbProjects ||
            hasDbCertificates ||
            hasDbExperience ||
            hasDbEducation ||
            hasDbAchievements ||
            hasDbProfile;

        if (!hasAnyDbContent) {
            return {
                source: "fallback",
                profile: DEFAULT_PROFILE,
                siteSettings: DEFAULT_SITE_SETTINGS,
                projects: DEFAULT_PROJECTS,
                certificates: DEFAULT_CERTIFICATES,
                experiences: DEFAULT_EXPERIENCE,
                education: DEFAULT_EDUCATION,
                achievements: DEFAULT_ACHIEVEMENTS,
                skills: DEFAULT_SKILLS,
            };
        }

        const achievementsList = hasDbAchievements
            ? (achievementsRes.data || []).map(mapDbAchievementToPublic)
            : DEFAULT_ACHIEVEMENTS;

        return {
            source: "database",
            profile: mapDbProfileToPublic(profileRes.data),
            siteSettings: settingsRes.data
                ? { ...DEFAULT_SITE_SETTINGS, ...settingsRes.data }
                : DEFAULT_SITE_SETTINGS,
            projects: (projectsRes.data || []).map(mapDbProjectToPublic),
            certificates: (certificatesRes.data || []).map(mapDbCertificateToPublic),
            experiences: (experienceRes.data || []).map(mapDbExperienceToPublic),
            education: (educationRes.data || []).map(mapDbEducationToPublic),
            achievements: achievementsList,
            skills: (skillsRes.data || []).map(mapDbSkillToPublic),
        };
    } catch {
        return {
            source: "fallback",
            profile: DEFAULT_PROFILE,
            siteSettings: DEFAULT_SITE_SETTINGS,
            projects: DEFAULT_PROJECTS,
            certificates: DEFAULT_CERTIFICATES,
            experiences: DEFAULT_EXPERIENCE,
            education: DEFAULT_EDUCATION,
            achievements: DEFAULT_ACHIEVEMENTS,
            skills: DEFAULT_SKILLS,
        };
    }
});
