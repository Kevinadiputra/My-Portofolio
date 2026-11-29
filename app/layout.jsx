import "./globals.css";
import { ProfileProvider } from "@/context/ProfileContext";
import { ProjectsProvider } from "@/context/ProjectsContext";
import { CertificatesProvider } from "@/context/CertificatesContext";
import { getPublicPortfolioData } from "@/lib/portfolio-data";
import { Space_Grotesk, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-display",
    weight: ["400", "500", "600", "700"],
    display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
    weight: ["400", "500", "600"],
    display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
    subsets: ["latin"],
    variable: "--font-body",
    weight: ["400", "500", "600"],
    display: "swap",
});

export const viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#0B0D12",
};

export async function generateMetadata() {
    const { profile, siteSettings } = await getPublicPortfolioData();
    const title =
        siteSettings?.seo_title ||
        `${profile?.name || "Kevin Adiputra Mahesa"} — Data Science, Machine Learning & MLOps`;
    const description =
        siteSettings?.seo_description ||
        profile?.bio ||
        "Portfolio of Kevin Adiputra Mahesa, Computer Systems undergraduate at Universitas Sriwijaya focused on Data Science, Machine Learning, MLOps, and Cloud Infrastructure.";
    const siteName = siteSettings?.site_name || "Kevin Adiputra Mahesa";
    const ogImage = siteSettings?.og_image_url || "/profile-picture.jpg";
    const favicon = siteSettings?.favicon_url || "/favicon.ico";
    const baseUrl = profile?.website || "https://kevin-adiputra-mahesa.vercel.app";

    return {
        title,
        description,
        keywords:
            "Kevin Adiputra Mahesa, Universitas Sriwijaya, Machine Learning, Data Science, MLOps, Data Analytics, Cloud Infrastructure, Apache Airflow, MLflow, Python",
        authors: [{ name: profile?.name || "Kevin Adiputra Mahesa" }],
        creator: profile?.name || "Kevin Adiputra Mahesa",
        publisher: profile?.name || "Kevin Adiputra Mahesa",
        icons: {
            icon: favicon,
        },
        formatDetection: {
            email: false,
            address: false,
            telephone: false,
        },
        metadataBase: new URL(baseUrl),
        alternates: {
            canonical: "/",
        },
        openGraph: {
            title,
            description,
            url: baseUrl,
            siteName,
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
            locale: "en_US",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [ogImage],
        },
        robots: {
            index: true,
            follow: true,
        },
    };
}

export default async function RootLayout({ children }) {
    const portfolioData = await getPublicPortfolioData();

    return (
        <html
            lang="en"
            className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} ${ibmPlexSans.variable}`}
        >
            <body className="antialiased font-body bg-primary text-ink overflow-x-hidden">
                <a href="#main-content" className="skip-link">
                    Skip to main content
                </a>
                <ProfileProvider
                    initialProfile={portfolioData.profile}
                    initialSiteSettings={portfolioData.siteSettings}
                    initialExperiences={portfolioData.experiences}
                    initialEducation={portfolioData.education}
                    initialAchievements={portfolioData.achievements}
                    initialSkills={portfolioData.skills}
                >
                    <CertificatesProvider initialCertificates={portfolioData.certificates}>
                        <ProjectsProvider initialProjects={portfolioData.projects}>
                            {children}
                        </ProjectsProvider>
                    </CertificatesProvider>
                </ProfileProvider>
            </body>
        </html>
    );
}
