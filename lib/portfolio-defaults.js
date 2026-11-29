export const DEFAULT_PROFILE = {
    name: "Kevin Adiputra Mahesa",
    title: "Data Science, Machine Learning & MLOps Engineer",
    professional_title: "Data Science, Machine Learning & MLOps Engineer",
    bio: "Computer Systems undergraduate at Universitas Sriwijaya focused on Data Science, Machine Learning, MLOps, and Cloud Infrastructure. I build predictive models, spatial analytics dashboards, automated ETL workflows, and reproducible deployment pipelines.",
    profilePicture: "/profile-picture.jpg",
    profile_photo_url: "/profile-picture.jpg",
    cvUrl: "https://drive.google.com/file/d/1D2sj8c3ITvXgHiw9e3lv7llX12fxWCCL/view?usp=sharing",
    cv_url: "https://drive.google.com/file/d/1D2sj8c3ITvXgHiw9e3lv7llX12fxWCCL/view?usp=sharing",
    email: "kevinadiputra66@gmail.com",
    phone: "+62 821-8185-7340",
    location: "Palembang, Indonesia",
    linkedin: "https://www.linkedin.com/in/kevin-adiputra-mahesa",
    linkedin_url: "https://www.linkedin.com/in/kevin-adiputra-mahesa",
    github: "https://github.com/Kevinadiputra",
    github_url: "https://github.com/Kevinadiputra",
    website: "https://kevin-adiputra-mahesa.vercel.app",
    website_url: "https://kevin-adiputra-mahesa.vercel.app",
    availabilityStatus: "Open to Data Science, ML & MLOps roles",
    availability_status: "Open to Data Science, ML & MLOps roles",
};

export const DEFAULT_SITE_SETTINGS = {
    site_name: "Kevin Adiputra Mahesa",
    logo_url: null,
    favicon_url: "/favicon.ico",
    seo_title: "Kevin Adiputra Mahesa — Data Science, Machine Learning & MLOps",
    seo_description:
        "Portfolio of Kevin Adiputra Mahesa, Computer Systems undergraduate at Universitas Sriwijaya specializing in Data Science, Machine Learning, MLOps, and Cloud Infrastructure.",
    og_image_url: "/profile-picture.jpg",
    footer_text:
        "Computer Systems undergraduate at Universitas Sriwijaya building predictive machine learning models, spatial analytics tools, and reproducible MLOps workflows.",
    social_links: {
        github: "https://github.com/Kevinadiputra",
        linkedin: "https://www.linkedin.com/in/kevin-adiputra-mahesa",
        email: "mailto:kevinadiputra66@gmail.com",
    },
};

export const DEFAULT_EXPERIENCE = [
    {
        id: "exp-1",
        organization: "Google Developer Groups on Campus (GDGoC) Universitas Sriwijaya",
        slug: "gdgoc-universitas-sriwijaya",
        organization_type: "Community & Technology Leadership",
        employment_type: "Community & Leadership",
        position: "Project Officer & ML Core Team",
        location: "Palembang, Indonesia",
        start_date: "2024-09-01",
        end_date: null,
        is_current: true,
        period: "2024 — Present",
        description:
            "Developer community at Universitas Sriwijaya focused on peer workshops, machine learning study sessions, and collaborative engineering projects.",
        overview:
            "Google Developer Groups on Campus (formerly GDSC) Universitas Sriwijaya provides university students with hands-on software engineering, data science, and cloud experience. I contributed across technical mentorship and event coordination.",
        achievements: [
            "Served as Project Officer for Build with AI 2026 technical workshops",
            "Led machine learning study sessions covering supervised learning, TensorFlow, and data preprocessing",
            "Mentored student teams in scoping and shipping end-to-end machine learning capstone projects",
        ],
        technologies: [
            "Machine Learning",
            "Generative AI",
            "Python",
            "TensorFlow",
            "Gemini API",
            "Technical Mentorship",
        ],
        logo_url: null,
        website_url: "https://gdg.community.dev",
        linkedin_url: "https://www.linkedin.com/company/gdsc-unsri",
        roles: [
            {
                id: "role-gdg-1",
                position: "Project Officer — Build with AI 2026",
                start_date: "2026-01-01",
                end_date: null,
                is_current: true,
                period: "Jan 2026 — Present",
                description:
                    "Coordinated regional AI engineering workshops, speaker sessions, and community outreach.",
                responsibilities: [
                    "Planned technical workshop curricula covering Gemini API and applied LLM workflows",
                    "Coordinated organizing teams, event schedules, and speaker logistics",
                    "Facilitated practical hands-on sessions for student developers",
                ],
                achievements: [],
                technologies: ["Generative AI", "Gemini API", "Python", "Technical Leadership"],
            },
            {
                id: "role-gdg-2",
                position: "Core Team — Machine Learning",
                start_date: "2024-09-01",
                end_date: "2025-08-31",
                is_current: false,
                period: "Sep 2024 — Aug 2025",
                description:
                    "Mentored student cohorts through supervised learning, convolutional neural networks, and model evaluation.",
                responsibilities: [
                    "Designed practical notebooks for exploratory data analysis, cleaning, and evaluation metrics",
                    "Led machine learning study cohorts and technical mentoring sessions",
                    "Reviewed capstone project architectures submitted by student teams",
                ],
                achievements: [],
                technologies: ["Machine Learning", "TensorFlow", "Scikit-Learn", "Python", "EDA"],
            },
        ],
        gallery: [],
        links: [
            { title: "GDG Community Page", url: "https://gdg.community.dev" },
            { title: "LinkedIn Profile", url: "https://www.linkedin.com/company/gdsc-unsri" },
        ],
        display_order: 1,
        is_published: true,
    },
    {
        id: "exp-2",
        organization: "PT Pupuk Sriwidjaja Palembang",
        slug: "pt-pupuk-sriwidjaja-palembang",
        organization_type: "Industry Internship",
        employment_type: "Internship",
        position: "IT Intern (Data Science & ML Focus)",
        location: "Palembang, Indonesia",
        start_date: "2024-06-01",
        end_date: "2024-09-01",
        is_current: false,
        period: "Jun 2024 — Sep 2024",
        description:
            "Conducted exploratory data analysis, trained carbon stock regression models from drone NDVI and field measurements, and built an interactive web GIS monitoring dashboard.",
        overview:
            "Attached to the Information Technology and environmental compliance (K3LH) workflow at PT Pupuk Sriwidjaja Palembang, applying spatial data science and machine learning to automate biomass and carbon stock monitoring across company green-belt zones.",
        achievements: [
            "Conducted Exploratory Data Analysis (EDA) on industrial green-zone vegetation and operational datasets",
            "Trained and validated regression models (XGBoost & Random Forest, R² = 0.87) for aboveground biomass and carbon stock estimation",
            "Built an interactive Streamlit and Folium GIS dashboard monitoring 12 green-zone blocks for the K3LH department",
        ],
        technologies: ["Python", "Pandas", "Scikit-Learn", "XGBoost", "Streamlit", "Folium", "GeoPandas", "QGIS"],
        logo_url: null,
        website_url: "https://www.pusri.co.id",
        linkedin_url: "https://www.linkedin.com/company/pt-pupuk-sriwidjaja-palembang",
        roles: [
            {
                id: "role-pusri-1",
                position: "IT Intern — Data Science & Machine Learning Focus",
                start_date: "2024-06-01",
                end_date: "2024-09-01",
                is_current: false,
                period: "Jun 2024 — Sep 2024",
                description:
                    "Processed vegetation telemetry and built predictive machine learning models to estimate aboveground biomass and carbon storage.",
                responsibilities: [
                    "Processed multispectral drone imagery to derive NDVI across 12 industrial plantation blocks",
                    "Trained and validated ensemble regressors (XGBoost & Random Forest) reaching R² = 0.87 against field DBH measurements",
                    "Constructed an interactive web GIS dashboard with Streamlit, Folium, and GeoPandas",
                ],
                achievements: [
                    "Replaced manual spreadsheet estimation workflows with an interactive GIS reporting tool",
                ],
                technologies: ["Python", "Pandas", "Scikit-Learn", "XGBoost", "Streamlit", "Folium", "QGIS"],
            },
        ],
        gallery: [
            {
                url: "/projects/carbon-dashboard-1.png",
                caption: "Interactive Streamlit and Folium spatial GIS analytics dashboard displaying estimated carbon stock",
            },
        ],
        links: [
            { title: "Company Website", url: "https://www.pusri.co.id" },
            { title: "Related Case Study", url: "/projects/above-ground-biomass-estimation" },
        ],
        display_order: 2,
        is_published: true,
    },
    {
        id: "exp-3",
        organization: "Himpunan Mahasiswa Sistem Komputer (HIMASISKO)",
        slug: "himasisko-universitas-sriwijaya",
        organization_type: "Student Organization",
        employment_type: "Organization",
        position: "Staff of Research & Technology",
        location: "Palembang, Indonesia",
        start_date: "2023-01-01",
        end_date: "2023-12-31",
        is_current: false,
        period: "2023",
        description:
            "Organized technical workshops, study groups, and peer programming assistance for undergraduate Computer Systems students.",
        overview:
            "HIMASISKO is the student organization for the Department of Computer Systems at Universitas Sriwijaya. Within the Research & Technology division, I supported peer learning in Python programming and foundational algorithms.",
        achievements: [
            "Facilitated foundational Python and algorithmic logic sessions for undergraduate peers",
            "Supported departmental preparation for regional student technology competitions",
        ],
        technologies: ["Python", "Algorithms", "Computer Systems", "Technical Mentorship"],
        logo_url: null,
        website_url: null,
        linkedin_url: null,
        roles: [
            {
                id: "role-himasisko-1",
                position: "Staff of Research & Technology Division",
                start_date: "2023-01-01",
                end_date: "2023-12-31",
                is_current: false,
                period: "Jan 2023 — Dec 2023",
                description:
                    "Prepared programming tutorials, assisted peer workshops, and supported departmental technical initiatives.",
                responsibilities: [
                    "Assisted algorithm and Python programming workshops for first- and second-year undergraduates",
                    "Supported study groups preparing for regional student technology competitions",
                ],
                achievements: [],
                technologies: ["Python", "Algorithms", "Computer Systems"],
            },
        ],
        gallery: [],
        links: [
            { title: "HIMASISKO Official Instagram", url: "https://www.instagram.com/himasisko_unsri" },
        ],
        display_order: 3,
        is_published: true,
    },
];

export const DEFAULT_EDUCATION = [
    {
        id: "edu-1",
        institution: "Universitas Sriwijaya",
        degree: "Bachelor of Computer Systems (S1 Sistem Komputer)",
        field_of_study: "Data Science, Machine Learning & Intelligent Systems",
        location: "Palembang, Indonesia",
        start_date: "2023-08-12",
        end_date: "2026-12-01",
        period: "Aug 2023 — Dec 2026",
        gpa: "3.93",
        description:
            "Coursework and applied research covering statistical data analysis, machine learning systems, computer vision, remote sensing analytics, and automated data pipeline engineering.",
        display_order: 1,
        is_published: true,
    },
];

export const DEFAULT_SKILLS = [
    { id: "sk-1", name: "Python", category: "Programming", proficiency: "Core Stack", display_order: 1, is_published: true },
    { id: "sk-2", name: "SQL", category: "Programming", proficiency: "Core Stack", display_order: 2, is_published: true },
    { id: "sk-3", name: "Bash / Shell", category: "Programming", proficiency: "Working Knowledge", display_order: 3, is_published: true },

    { id: "sk-4", name: "Pandas", category: "Data Science", proficiency: "Core Stack", display_order: 1, is_published: true },
    { id: "sk-5", name: "NumPy", category: "Data Science", proficiency: "Core Stack", display_order: 2, is_published: true },
    { id: "sk-6", name: "Exploratory Data Analysis (EDA)", category: "Data Science", proficiency: "Core Stack", display_order: 3, is_published: true },
    { id: "sk-7", name: "Statistical Modeling", category: "Data Science", proficiency: "Applied Modeling", display_order: 4, is_published: true },
    { id: "sk-8", name: "Feature Engineering", category: "Data Science", proficiency: "Core Stack", display_order: 5, is_published: true },
    { id: "sk-9", name: "GeoPandas & Spatial Analysis", category: "Data Science", proficiency: "Applied Modeling", display_order: 6, is_published: true },

    { id: "sk-10", name: "Scikit-Learn", category: "Machine Learning", proficiency: "Core Stack", display_order: 1, is_published: true },
    { id: "sk-11", name: "XGBoost & Ensemble Models", category: "Machine Learning", proficiency: "Core Stack", display_order: 2, is_published: true },
    { id: "sk-12", name: "TensorFlow & Keras", category: "Machine Learning", proficiency: "Applied Modeling", display_order: 3, is_published: true },
    { id: "sk-13", name: "Convolutional Neural Networks (CNN)", category: "Machine Learning", proficiency: "Applied Modeling", display_order: 4, is_published: true },
    { id: "sk-14", name: "NLP & Sentiment Analysis (NLTK/VADER)", category: "Machine Learning", proficiency: "Applied Modeling", display_order: 5, is_published: true },
    { id: "sk-15", name: "Cross-Validation & Model Evaluation", category: "Machine Learning", proficiency: "Core Stack", display_order: 6, is_published: true },

    { id: "sk-16", name: "Apache Airflow", category: "MLOps", proficiency: "Production & Pipelines", display_order: 1, is_published: true },
    { id: "sk-17", name: "MLflow Experiment Tracking", category: "MLOps", proficiency: "Production & Pipelines", display_order: 2, is_published: true },
    { id: "sk-18", name: "Docker Containerization", category: "MLOps", proficiency: "Production & Pipelines", display_order: 3, is_published: true },
    { id: "sk-19", name: "GitHub Actions CI/CD", category: "MLOps", proficiency: "Production & Pipelines", display_order: 4, is_published: true },
    { id: "sk-20", name: "Prometheus & Grafana Monitoring", category: "MLOps", proficiency: "Production & Pipelines", display_order: 5, is_published: true },
    { id: "sk-21", name: "FastAPI Model Serving", category: "MLOps", proficiency: "Production & Pipelines", display_order: 6, is_published: true },

    { id: "sk-22", name: "Streamlit Dashboards", category: "Data Analytics", proficiency: "Core Stack", display_order: 1, is_published: true },
    { id: "sk-23", name: "Matplotlib & Seaborn", category: "Data Analytics", proficiency: "Core Stack", display_order: 2, is_published: true },
    { id: "sk-24", name: "Plotly Interactive Charts", category: "Data Analytics", proficiency: "Core Stack", display_order: 3, is_published: true },
    { id: "sk-25", name: "Folium & QGIS Mapping", category: "Data Analytics", proficiency: "Applied Modeling", display_order: 4, is_published: true },

    { id: "sk-26", name: "ETL Pipeline Engineering", category: "Tools & Infrastructure", proficiency: "Production & Pipelines", display_order: 1, is_published: true },
    { id: "sk-27", name: "Pytest & Unit Testing", category: "Tools & Infrastructure", proficiency: "Production & Pipelines", display_order: 2, is_published: true },
    { id: "sk-28", name: "Git & DagsHub", category: "Tools & Infrastructure", proficiency: "Core Stack", display_order: 3, is_published: true },
    { id: "sk-29", name: "PostgreSQL & Supabase", category: "Tools & Infrastructure", proficiency: "Working Knowledge", display_order: 4, is_published: true },
    { id: "sk-30", name: "Google Cloud & AWS Fundamentals", category: "Tools & Infrastructure", proficiency: "Working Knowledge", display_order: 5, is_published: true },
];

export const DEFAULT_ACHIEVEMENTS = [
    {
        id: "ach-1",
        title: "1st Place — Techporia 2026 National Data Mining Competition",
        category: "Technology Competition",
        event_name: "Technology Euphoria 2026",
        organizer: "BEM Fakultas Ilmu Komputer Universitas Sriwijaya",
        level: "National",
        award: "1st Place",
        date_achieved: "2026-10-17",
        year: "2026",
        short_description:
            "• Won 1st place at a national-level data mining competition, competing against 15 teams of about 3 members each.\n• Final challenge: predicted student exam scores from multiple factors (e.g., sleep hours, depression level); benchmarked 5 models and selected LightGBM, achieving an RMSE of ~10.30.\n• Delivered a 10-minute pitch of the approach and results to the judges and fellow participants.",
        detailed_description:
            "Benchmarked 5 regression models and selected LightGBM, achieving an RMSE of ~10.30 across the final evaluation split.",
        certificate_image_url: null,
        evidence_image_url: null,
        credential_url: null,
        project_url: null,
        display_order: 1,
        is_featured: true,
        is_published: true,
    },
];
