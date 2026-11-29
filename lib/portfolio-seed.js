export const DEFAULT_PROJECTS = [
    {
        id: 8,
        slug: "end-to-end-mlops-pipeline",
        title: "End-to-End Machine Learning Operations Pipeline",
        tagline: "Complete MLOps lifecycle spanning model experimentation, MLflow tracking, FastAPI containerization, CI/CD, and runtime monitoring.",
        description: "Implements a reproducible machine learning lifecycle pipeline integrating data preprocessing, experiment tracking with MLflow, containerized model serving via FastAPI and Docker, GitHub Actions CI/CD, and Prometheus/Grafana monitoring.",
        image: "/projects/DagsHub MLflow Experiments Artifacts.png",
        technologies: ["Python", "Scikit-Learn", "MLflow", "Docker", "GitHub Actions", "Prometheus", "Grafana", "FastAPI", "MLOps"],
        category: "mlops",
        date: "2026",
        year: "2026",
        status: "Completed",
        liveUrl: "#",
        githubUrl: "#",
        featured: true,
        highlight: true,
        metrics: [
            { label: "Deployment Latency", value: "< 2.5s", description: "Containerized deployment sync time" },
            { label: "Model Monitoring", value: "24/7", description: "Continuous drift & latency tracking" },
            { label: "Experiment Runs", value: "50+ Runs", description: "Logged in MLflow server" },
            { label: "Build & Test Time", value: "< 4m", description: "Automated GitHub Actions CI/CD run" }
        ],
        overview: "This project implements a full machine learning lifecycle pipeline from experiment tracking through monitored inference. It connects data preprocessing, model training, hyperparameter comparison in MLflow, Docker packaging, GitHub Actions CI/CD, and telemetry visualization in Prometheus and Grafana.",
        challenge: "Manual model handoffs introduce environment drift, inconsistent preprocessing, and slow rollback cycles. Coordinating training logs, automated testing, container builds, and inference telemetry without manual steps requires strict interface boundaries.",
        solution: "Built a modular Python MLOps workflow. Scikit-learn handles training and preprocessing, MLflow records parameters and registers versioned artifacts, FastAPI and multi-stage Docker containerize the inference service, GitHub Actions runs pytest and image builds, and Prometheus/Grafana track request latency and prediction distributions.",
        process: [
            { phase: "Pipeline Design", description: "Mapped component boundaries from ingestion and training to containerized serving and telemetry." },
            { phase: "Experiment Tracking", description: "Integrated MLflow tracking in training scripts to log parameters, validation loss, and evaluation scores across runs." },
            { phase: "Model Packaging", description: "Built a FastAPI inference service and packaged it inside a multi-stage Docker image." },
            { phase: "CI/CD Automation", description: "Configured GitHub Actions workflows to lint code, execute pytest suites, and build container images." },
            { phase: "Monitoring Setup", description: "Added Prometheus metrics instrumentation in FastAPI and connected Grafana dashboards for latency, resource usage, and output distributions." }
        ],
        gallery: [
            { image: "/projects/GitHub Actions Workflow CI Run.png", title: "GitHub Actions CI Workflow", description: "Automated pipeline execution running tests and container build checks." },
            { image: "/projects/grafana-metrics.png", title: "Grafana Metrics Dashboard", description: "Visualization tracking request latency, resource utilization, and prediction distributions." }
        ],
        learnings: [
            "Bundling preprocessing steps alongside model artifacts prevents training-serving skew during inference.",
            "Centralized model registry versioning in MLflow simplifies rollbacks if validation metrics degrade.",
            "Prometheus alerting thresholds require baseline calibration to avoid noise from brief latency spikes."
        ]
    },
    {
        id: 7,
        slug: "fundamental-data-processing-etl-pipeline",
        title: "Automated Product Catalog ETL Pipeline",
        tagline: "Modular Python Extract-Transform-Load workflow with 100% pytest coverage and automated Google Sheets API ingestion.",
        description: "Automated ETL pipeline built with Python, BeautifulSoup4, Pandas, and NumPy to extract multi-page catalog records, normalize pricing and attributes, and load clean datasets into Google Sheets via API v4.",
        image: "/projects/data-pipeline.svg",
        technologies: ["Python", "Pandas", "NumPy", "BeautifulSoup4", "Requests", "Google Sheets API", "Pytest", "Data Engineering"],
        category: "data-engineering",
        date: "2026",
        year: "2026",
        status: "Completed",
        liveUrl: "https://docs.google.com/spreadsheets/d/1OsVjlGFLeGxOvtRlhR9LFWAhakCQwWB7Xfwz2Jl7jEY/edit?usp=sharing",
        githubUrl: "https://github.com/Kevinadiputra/ETL-Pipeline",
        featured: true,
        highlight: true,
        metrics: [
            { label: "Data Extracted", value: "50 Pages", description: "Catalog pages scraped cleanly" },
            { label: "Code Coverage", value: "100%", description: "Pytest unit test coverage" },
            { label: "Pipeline Runtime", value: "< 30s", description: "End-to-end extract to API load" },
            { label: "Error Rate", value: "0.0%", description: "Retry-safe extraction & validation" }
        ],
        overview: "This project implements an automated Extract-Transform-Load (ETL) pipeline in Python. It extracts product attributes (title, price, rating, colors, size, gender) across 50 catalog pages, cleans and standardizes noisy HTML text with Pandas and NumPy, and writes structured records directly to Google Sheets via Service Account authentication.",
        challenge: "Catalog pages contained malformed ratings mixed with text labels, inconsistent sizing strings, duplicate entries, and placeholder 'Unknown Product' rows. The loader also needed to respect Google Sheets API quotas without failing mid-sync.",
        solution: "Separated Extract, Transform, and Load into independent Python modules. Requests and BeautifulSoup4 retrieve pages with retry handling; Pandas strips malformed tokens, filters duplicates, and converts USD prices to IDR; the Google Sheets API v4 loader pushes validated records cleanly, verified by modular pytest suites at 100% coverage.",
        process: [
            { phase: "Web Scraping (Extract)", description: "Collected raw product HTML across 50 catalog pages using Requests and BeautifulSoup4." },
            { phase: "Data Cleaning (Transform)", description: "Removed duplicates and invalid records, parsed rating/size/gender strings, and converted pricing to IDR." },
            { phase: "API Ingestion (Load)", description: "Authenticated with a Google Service Account to load cleaned DataFrames into Google Sheets API v4." },
            { phase: "Unit Testing & QA", description: "Wrote modular pytest unit tests covering extractor, transformer, and loader functions to reach 100% code coverage." }
        ],
        gallery: [
            { image: "/projects/etl-unit-tests.png", title: "Pytest Unit Test Verification", description: "Modular test suite validating Extract, Transform, and Load edge cases." },
            { image: "/projects/etl-code-coverage.png", title: "Code Coverage Report", description: "Coverage report confirming 100% test execution across pipeline modules." }
        ],
        learnings: [
            "Vectorized Pandas string and numeric operations outperform row-by-row loops on multi-thousand-row transformations.",
            "Decoupling extract, transform, and load stages simplifies mocking network and API calls in unit tests.",
            "Service Account credentials allow unattended pipeline runs without manual OAuth prompts."
        ]
    },
    {
        id: 1,
        slug: "above-ground-biomass-estimation",
        title: "PT Pusri Carbon Stock & Biomass GIS Dashboard",
        tagline: "Geospatial analytics dashboard estimating aboveground biomass and carbon stock across industrial green-belt zones.",
        description: "Web-based Geographic Information System built with Python, Streamlit, Folium, and ensemble regression models to estimate and monitor aboveground biomass and carbon stock across PT Pupuk Sriwidjaja Palembang green zones.",
        image: "/projects/carbon-dashboard-1.png",
        technologies: ["Python", "Streamlit", "Folium", "Scikit-Learn", "GeoPandas", "QGIS", "Plotly", "GIS", "Machine Learning"],
        category: "data-science",
        date: "2026",
        year: "2026",
        status: "Completed",
        liveUrl: "https://carbon-stock-dashboard-jevpaqbv2mmnhktmh2dojr.streamlit.app/",
        githubUrl: "#",
        featured: true,
        highlight: true,
        metrics: [
            { label: "Carbon Stock", value: "236.4 tC", description: "Total estimated vegetation carbon" },
            { label: "Aboveground Biomass", value: "503.2 ton", description: "Total canopy biomass estimate" },
            { label: "Zones Monitored", value: "12 Blocks", description: "Industrial green-belt areas mapped" },
            { label: "Model Fit (R²)", value: "0.87", description: "Cross-validated regression score" }
        ],
        overview: "Developed during an IT internship at PT Pupuk Sriwidjaja Palembang (PT Pusri), this web GIS dashboard integrates multispectral drone NDVI imagery and field tree diameter (DBH) measurements with machine learning regression to monitor aboveground biomass and carbon storage for environmental compliance (K3LH).",
        challenge: "Environmental teams relied on manual spreadsheets to estimate green-belt carbon absorption. Presenting spatial GeoPackage layers alongside allometric regression outputs in an accessible interface for non-technical stakeholders required careful data aggregation and layout clarity.",
        solution: "Built an interactive Streamlit application combining Folium spatial heatmaps across Kalidoni and Ilir Timur II blocks with Plotly charts for allometric DBH-to-biomass relationships, species composition, and block-level carbon contribution treemaps.",
        process: [
            { phase: "GIS Preprocessing", description: "Digitized block boundaries and extracted NDVI vegetation indices from drone orthomosaics in QGIS." },
            { phase: "Biomass Modeling", description: "Trained XGBoost and Random Forest regressors against field DBH measurements (R² = 0.87)." },
            { phase: "Dashboard Architecture", description: "Structured Streamlit views with interactive filters for year, zone block, and vegetation type." },
            { phase: "Spatial Visualization", description: "Integrated Folium choropleth/heatmap layers alongside Plotly allometric scatter and treemap charts." }
        ],
        gallery: [
            { image: "/projects/carbon-dashboard-1.png", title: "Executive Carbon Monitoring View", description: "Top-level KPI summary and interactive spatial map of green-zone blocks." },
            { image: "/projects/carbon-dashboard-2.png", title: "Allometric & Block Carbon Breakdown", description: "Analysis view plotting tree diameter relationships against block-level carbon storage." },
            { image: "/projects/carbon-comparison.png", title: "Predicted vs. Actual Validation", description: "Comparison between regression estimates and field measurements." },
            { image: "/projects/carbon-feature-importance.png", title: "Feature Importance Analysis", description: "Relative contribution of vegetation indices and physical attributes to predictions." }
        ],
        learnings: [
            "Compressing spatial boundaries into GeoPackage format keeps Folium map rendering responsive inside Streamlit.",
            "Visualizing allometric scatter relationships helps environmental teams verify model plausibility against forestry intuition.",
            "Interactive filtering reduced repetitive manual reporting work across 12 plantation blocks."
        ]
    },
    {
        id: 2,
        slug: "user-behavior-predictive-analysis",
        title: "Mobile User Behavior Multi-Class Classification",
        tagline: "Benchmarking nine classification models with 5-fold cross-validation to predict mobile usage behavior tiers.",
        description: "Multi-class classification pipeline predicting mobile user behavior classes (1–5) from app engagement, screen-on time, battery drain, and network consumption across nine benchmarked algorithms.",
        image: "/projects/user-behavior-correlation.png",
        technologies: ["Python", "Pandas", "Scikit-Learn", "XGBoost", "MinMaxScaler", "LabelEncoder", "Machine Learning"],
        category: "data-science",
        date: "2024",
        year: "2024",
        status: "Completed",
        liveUrl: "#",
        githubUrl: "https://github.com/Kevinadiputra/Machine-Learning-Terapan/tree/main/predictive%20analysis",
        featured: true,
        highlight: true,
        metrics: [
            { label: "Models Benchmarked", value: "9 Models", description: "RF, SVM, XGBoost, KNN & baselines" },
            { label: "CV Accuracy", value: "100.0%", description: "Achieved by Random Forest & SVM" },
            { label: "Dataset Size", value: "700 Rows", description: "Mobile device usage records" },
            { label: "Validation", value: "5-Fold CV", description: "Stratified cross-validation split" }
        ],
        overview: "Analyzes mobile device telemetry (installed apps, screen-on time, battery drain, daily data usage) to classify users into five behavioral tiers. Includes correlation auditing, collinearity removal, encoding comparisons, and cross-validated model benchmarking.",
        challenge: "Categorical device fields required encoding without introducing false ordinal relationships. Additionally, the raw feature 'iPhone 12' exhibited 1.0 collinearity with the iOS indicator, risking unstable linear weights and overfitting.",
        solution: "Dropped identifiers and perfectly collinear columns, applied Label Encoding to binary attributes and One-Hot Encoding to device models, scaled numeric inputs with MinMaxScaler, and evaluated nine classifiers via 5-fold cross-validation alongside Random Forest feature importance.",
        process: [
            { phase: "Data Profiling", description: "Audited descriptive statistics, class balance across all 5 tiers, and potential outliers." },
            { phase: "Encoding & Deduplication", description: "Applied binary encoding, one-hot encoding for device models, and removed collinear columns." },
            { phase: "Feature Scaling", description: "Normalized numeric features using MinMaxScaler prior to cross-validation splits." },
            { phase: "Model Benchmarking", description: "Trained and evaluated nine classifiers under 5-fold cross-validation." },
            { phase: "Feature Importance", description: "Inspected tree-based importances to rank behavioral vs. demographic predictors." }
        ],
        gallery: [
            { image: "/projects/user-behavior-correlation.png", title: "Multivariate Correlation Matrix", description: "Pearson correlation heatmap revealing strong coupling among app count, screen-on time, and battery drain." },
            { image: "/projects/user-behavior-distribution.png", title: "Target Class Distribution", description: "Sample counts across the five mobile user behavior tiers." },
            { image: "/projects/user-behavior-cv-accuracy.png", title: "5-Fold CV Accuracy Comparison", description: "Mean accuracy and variance across nine evaluated classifiers." },
            { image: "/projects/user-behavior-feature-importance.png", title: "Random Forest Feature Importance", description: "Behavioral device metrics outweigh demographic variables across splits." }
        ],
        learnings: [
            "Device engagement signals (installed apps, battery drain, data usage) carry nearly all predictive signal compared to demographics.",
            "Pruning perfectly collinear features stabilizes coefficient estimation and clarifies feature attribution.",
            "Ensemble methods and RBF-SVM both achieved consistent 1.000 mean 5-fold accuracy with zero fold variance on this benchmark dataset."
        ]
    },
    {
        id: 3,
        slug: "ecommerce-data-analysis",
        title: "E-Commerce Transaction & Customer Distribution Analysis",
        tagline: "Exploratory analysis of 100k+ order records addressing heavy-tailed payment skewness, top categories, and city density.",
        description: "End-to-end exploratory analysis of transactional e-commerce data covering product demand concentration, payment method adoption, geographic distribution, IQR outlier filtering, and log/sqrt normalization.",
        image: "/projects/ecommerce-payment-distribution.png",
        technologies: ["Python", "Pandas", "Matplotlib", "Seaborn", "NumPy", "Jupyter Notebook", "Google Colab", "Data Analysis"],
        category: "data-science",
        date: "2024",
        year: "2024",
        status: "Completed",
        liveUrl: "https://colab.research.google.com/drive/1aks5cSXMonidj1QpqA9DM2Wnvpy3wWiQ?usp=sharing",
        githubUrl: "#",
        featured: true,
        highlight: true,
        metrics: [
            { label: "Orders Analyzed", value: "100k+", description: "Cleaned transaction records" },
            { label: "Categories Mapped", value: "Top 10", description: "Highest-volume product segments" },
            { label: "Geographic Scope", value: "10 Cities", description: "Primary customer concentration hubs" },
            { label: "Skew Correction", value: "Log & Sqrt", description: "Distribution normalization tested" }
        ],
        overview: "Examines a large-scale transactional e-commerce dataset to uncover category demand concentration, payment channel preferences, and customer geography while correcting severe right-skewness in payment values.",
        challenge: "Raw payment values displayed extreme positive skewness caused by rare high-value outlier orders, distorting summary averages and obscuring typical customer spend behavior.",
        solution: "Filtered extreme outliers using Interquartile Range (IQR) bounds and compared Logarithmic (np.log1p) versus Square Root (np.sqrt) transformations to restore interpretable distribution symmetry alongside regional and category breakdowns.",
        process: [
            { phase: "Data Assessment", description: "Inspected missing keys and extreme order values via distribution histograms and box plots." },
            { phase: "Outlier Filtering", description: "Applied IQR fences to isolate typical consumer transaction behavior." },
            { phase: "Distribution Normalization", description: "Evaluated log1p and sqrt transforms to mitigate heavy right-tail skewness." },
            { phase: "Sales & Geography", description: "Ranked top 10 categories, payment methods, and customer concentration across cities." }
        ],
        gallery: [
            { image: "/projects/ecommerce-payment-distribution.png", title: "Normalized Payment Value Distribution", description: "Order payment distribution after IQR filtering and skewness transformation." },
            { image: "/projects/ecommerce-best-sellers.png", title: "Top 10 Product Categories", description: "Highest-volume product categories ranked by order count." },
            { image: "/projects/ecommerce-payment-methods.png", title: "Payment Method Share", description: "Comparison of credit card, boleto, voucher, and debit adoption." },
            { image: "/projects/ecommerce-customer-cities.png", title: "Top 10 Customer Cities", description: "Geographic breakdown of customer order volume across leading urban hubs." }
        ],
        learnings: [
            "Outlier filtering prevents rare bulk orders from inflating mean basket metrics by over 20%.",
            "Logarithmic transformation (log1p) reduces right-skewness substantially better than square root scaling on currency distributions.",
            "Regional customer concentration charts inform fulfillment prioritization and targeted promotions."
        ]
    },
    {
        id: 4,
        slug: "cifar10-image-classification",
        title: "CIFAR-10 Multi-Class Image Classification (CNN)",
        tagline: "Multi-layer Convolutional Neural Network stabilized with Batch Normalization and Dropout on 32×32 RGB images.",
        description: "Built and trained a TensorFlow/Keras Convolutional Neural Network across 60,000 CIFAR-10 images using Batch Normalization, Dropout regularization, and validation curve diagnostics.",
        image: "/projects/cifar-metrics-curves.png",
        technologies: ["TensorFlow", "Keras", "Python", "Google Colab", "CNN", "Deep Learning", "Computer Vision"],
        category: "deep-learning",
        date: "2024",
        year: "2024",
        status: "Completed",
        liveUrl: "https://colab.research.google.com/drive/1CWqk1vqK8IjORWXBeCcSDaUaQjU9-MJ0?usp=sharing",
        githubUrl: "#",
        featured: false,
        highlight: false,
        metrics: [
            { label: "Test Accuracy", value: "70.0%+", description: "Unseen test split score" },
            { label: "Regularization", value: "BN + Dropout", description: "Stabilized multi-layer CNN" },
            { label: "Training Schedule", value: "50 Epochs", description: "Logged train/val learning curves" },
            { label: "Input Resolution", value: "32×32 RGB", description: "Low-resolution 10-class imagery" }
        ],
        overview: "Constructed and evaluated a convolutional architecture in TensorFlow and Keras to classify 10 object categories from the 60,000-image CIFAR-10 dataset, pairing quantitative learning curves with per-sample visual error analysis.",
        challenge: "CIFAR-10 images are only 32×32 pixels, limiting fine texture cues while making deeper networks prone to rapid overfitting and activation instability.",
        solution: "Combined stacked Conv2D and MaxPooling blocks with Batch Normalization for faster convergence and Dropout (0.2–0.5) before dense classification layers, verifying behavior via train/validation loss curves and individual sample predictions.",
        process: [
            { phase: "Data Normalization", description: "Normalized RGB pixel values to [0, 1] and inspected training class grids." },
            { phase: "CNN Architecture", description: "Assembled Conv2D, MaxPool, Batch Normalization, and Dropout layers." },
            { phase: "Training & Curves", description: "Compiled with Adam and categorical cross-entropy across 50 training epochs." },
            { phase: "Visual Verification", description: "Audited confusion patterns on individual test predictions." }
        ],
        gallery: [
            { image: "/projects/cifar-sample-grid.png", title: "CIFAR-10 Training Sample Grid", description: "Representative 32×32 pixel samples across the 10 object classes." },
            { image: "/projects/cifar-metrics-curves.png", title: "Accuracy & Loss Learning Curves", description: "Training vs. validation convergence curves over 50 epochs." },
            { image: "/projects/cifar-prediction-1.png", title: "Single-Image Inference Check 1", description: "Model classification verified against ground-truth object label." },
            { image: "/projects/cifar-prediction-2.png", title: "Single-Image Inference Check 2", description: "Visual inspection of class prediction confidence on test imagery." }
        ],
        learnings: [
            "Batch Normalization reduced convergence instability and accelerated early-epoch accuracy gains.",
            "Dropout between 0.2 and 0.5 narrowed the generalization gap between training and validation splits.",
            "Per-image inspection highlighted visually similar pairs (such as cats vs. dogs) at 32×32 resolution."
        ]
    },
    {
        id: 5,
        slug: "sentiment-analysis-subway-surfers",
        title: "Subway Surfers App Review Sentiment Analysis",
        tagline: "Lexicon-based NLP pipeline classifying 10k+ Google Play Store reviews with NLTK VADER compound scoring.",
        description: "Scraped 10,000+ Google Play Store reviews for Subway Surfers and analyzed text polarity against star ratings using NLTK SentimentIntensityAnalyzer (VADER).",
        image: "/projects/sentiment-vader-compound.png",
        technologies: ["Python", "NLP", "NLTK", "VADER", "Pandas", "Seaborn", "Google Play Scraper", "Jupyter Notebook"],
        category: "nlp",
        date: "2024",
        year: "2024",
        status: "Completed",
        liveUrl: "#",
        githubUrl: "#",
        featured: false,
        highlight: false,
        metrics: [
            { label: "Reviews Analyzed", value: "10k+", description: "Google Play Store reviews scraped" },
            { label: "Scoring Engine", value: "NLTK VADER", description: "Rule-based polarity & compound score" },
            { label: "Sentiment Tiers", value: "3 Classes", description: "Positive, neutral, negative split" },
            { label: "Diagnostic Plots", value: "3 Visuals", description: "Stars vs. compound & polarity scores" }
        ],
        overview: "Applies automated scraping and rule-based lexicon sentiment analysis to 10,000+ mobile game reviews on Google Play Store, comparing textual polarity against numeric star ratings to surface mismatches and release feedback.",
        challenge: "App store reviews rely heavily on slang, abbreviations, punctuation emphasis, and mismatched ratings where 5-star scores accompany bug complaints.",
        solution: "Extracted structured review records via google-play-scraper and computed positive, neutral, negative, and compound polarity scores using NLTK VADER, then plotted compound score alignment across 1-to-5 star tiers.",
        process: [
            { phase: "Review Extraction", description: "Collected review text, star ratings, timestamps, and IDs via google-play-scraper." },
            { phase: "Star Distribution", description: "Profiled review frequency across 1-to-5 star ratings." },
            { phase: "VADER Scoring", description: "Computed per-review pos, neu, neg, and compound scores via SentimentIntensityAnalyzer." },
            { phase: "Polarity Alignment", description: "Visualized compound and sub-score trends across star rating tiers." }
        ],
        gallery: [
            { image: "/projects/sentiment-stars-bar.png", title: "Review Distribution by Star Rating", description: "Volume breakdown from 1-star to 5-star Google Play reviews." },
            { image: "/projects/sentiment-vader-compound.png", title: "VADER Compound Score vs. Stars", description: "Mean compound sentiment increases monotonically with user star ratings." },
            { image: "/projects/sentiment-polarity-breakdown.png", title: "Polarity Component Breakdown", description: "Positive, neutral, and negative proportions across rating tiers." }
        ],
        learnings: [
            "VADER compound scores track star ratings linearly even on informal, slang-heavy English app reviews.",
            "Three-star reviews carry the highest neutral component, typically containing balanced feature suggestions alongside bugs.",
            "Direct store scraping enables rapid post-release sentiment tracking without waiting for manual triage."
        ]
    },
    {
        id: 6,
        slug: "rock-paper-scissors-image-classification",
        title: "Rock-Paper-Scissors Hand Gesture CNN",
        tagline: "Convolutional Neural Network with real-time image augmentation achieving 97%+ validation accuracy on 3 gesture classes.",
        description: "Trained a TensorFlow/Keras CNN classifier with ImageDataGenerator augmentation and RMSprop optimization to classify Rock, Paper, and Scissors hand gestures at 97%+ validation accuracy.",
        image: "/projects/rps-metrics-accuracy.png",
        technologies: ["TensorFlow", "Keras", "Python", "Google Colab", "CNN", "Deep Learning", "Computer Vision"],
        category: "deep-learning",
        date: "2024",
        year: "2024",
        status: "Completed",
        liveUrl: "https://colab.research.google.com/drive/1wTpLBUICVwjygxl5QMOt0qsp5J2YRk1M?usp=sharing",
        githubUrl: "#",
        featured: false,
        highlight: false,
        metrics: [
            { label: "Validation Accuracy", value: "97.0%+", description: "40% validation split score" },
            { label: "Target Classes", value: "3 Classes", description: "Rock, Paper, and Scissors" },
            { label: "Optimizer", value: "RMSprop", description: "Stable multi-class convergence" },
            { label: "Input Size", value: "150×150 RGB", description: "Augmented gesture imagery" }
        ],
        overview: "Implements a 4-block Convolutional Neural Network in TensorFlow and Keras to recognize Rock, Paper, and Scissors hand gestures from 2,188 labeled images using real-time spatial data augmentation and interactive inference testing.",
        challenge: "Hand posture angles, lighting differences, and background variations can degrade classifier generalization when training samples are limited.",
        solution: "Applied ImageDataGenerator rotation, shear, and horizontal flip augmentations across a 60/40 train-validation split, trained a 4-layer Conv2D + MaxPooling2D stack with RMSprop, and built an upload inference test in Colab.",
        process: [
            { phase: "Dataset Split", description: "Partitioned 2,188 labeled images into 60% training and 40% validation sets." },
            { phase: "Real-Time Augmentation", description: "Configured rotation, shear, and horizontal flips via ImageDataGenerator." },
            { phase: "CNN Stacking", description: "Built 4 convolutional + pooling stages followed by flattened dense softmax layers." },
            { phase: "Interactive Inference", description: "Added image upload inference testing in Colab to validate unseen gestures." }
        ],
        gallery: [
            { image: "/projects/rps-sample-grid.png", title: "Gesture Training Samples", description: "Labeled Rock, Paper, and Scissors images from the training split." },
            { image: "/projects/rps-metrics-accuracy.png", title: "Training & Validation Curves", description: "Accuracy and loss trajectories across 20 epochs." },
            { image: "/projects/rps-prediction-1.png", title: "Paper Gesture Inference", description: "Correct classification of an unseen paper gesture upload." },
            { image: "/projects/rps-prediction-2.png", title: "Scissors Gesture Inference", description: "Correct classification of an unseen scissors gesture upload." }
        ],
        learnings: [
            "Rotation and horizontal flip augmentations directly improve robustness to varied hand orientations.",
            "RMSprop converged rapidly on 150×150 RGB gesture classification without learning-rate oscillations.",
            "A 40% validation split provided a strict generalization check across 2,188 images."
        ]
    }
];

export const DEFAULT_CERTIFICATES = [
    {
        id: 1,
        title: "Membangun Sistem Machine Learning",
        issuer: "Dicoding Indonesia",
        platform: "Dicoding",
        date: "2026",
        issued: "June 2026",
        expires: "June 2029",
        image: "/api/placeholder/400/300",
        credentialId: "98XW07580XM3",
        skills: ["Machine Learning", "Machine Learning Pipeline", "Model Deployment", "MLflow", "MLOps"],
        description: "Covers building end-to-end machine learning systems from preprocessing and training to MLflow tracking, model deployment, and runtime monitoring.",
        credentialUrl: "https://www.dicoding.com/certificates/98XW07580XM3",
        featured: true,
        category: "Machine Learning",
        level: "Advanced",
        duration: "1 month"
    },
    {
        id: 2,
        title: "Astronomer Certification DAG Authoring for Apache Airflow 3",
        issuer: "Astronomer",
        platform: "Astronomer Academy",
        date: "2025",
        issued: "July 2025",
        expires: "No Expiration",
        image: "/api/placeholder/400/300",
        credentialId: "AA-DAG-2025",
        skills: ["Apache Airflow", "DAG Authoring", "Data Orchestration", "Python", "Data Pipelines"],
        description: "Validates proficiency in authoring, scheduling, and troubleshooting Apache Airflow Directed Acyclic Graphs (DAGs) for data and machine learning workflows.",
        credentialUrl: "https://www.credly.com/badges/93ac71ff-16a2-49ed-a9fd-3b03694dc7cd/public_url",
        featured: true,
        category: "MLOps & Infrastructure",
        level: "Professional",
        duration: "2 months"
    },
    {
        id: 3,
        title: "Belajar Fundamental Pemrosesan Data",
        issuer: "Dicoding Indonesia",
        platform: "Dicoding",
        date: "2026",
        issued: "June 2026",
        expires: "June 2029",
        image: "/api/placeholder/400/300",
        credentialId: "N9ZON17OYXG5",
        credentialUrl: "https://www.dicoding.com/certificates/N9ZON17OYXG5",
        skills: ["ETL", "Data Engineering", "Data Processing", "Data Cleaning"],
        description: "Covers automated Extract-Transform-Load (ETL) workflows, data validation, unit testing, and loading structured datasets.",
        featured: true,
        category: "Data Engineering",
        level: "Intermediate",
        duration: "1 month"
    },
    {
        id: 4,
        title: "Belajar Penggunaan Generative AI",
        issuer: "Dicoding Indonesia",
        platform: "Dicoding",
        date: "2025",
        issued: "May 2025",
        expires: "May 2028",
        image: "/api/placeholder/400/300",
        credentialId: "0LZ0RV6JNP65",
        credentialUrl: "https://www.dicoding.com/certificates/0LZ0RV6JNP65",
        skills: ["Generative AI", "Prompt Engineering", "AI Applications"],
        description: "Covers generative AI concepts, practical prompting workflows, and responsible application design.",
        featured: false,
        category: "Machine Learning",
        level: "Beginner",
        duration: "1 month"
    },
    {
        id: 5,
        title: "Machine Learning Terapan",
        issuer: "Dicoding Indonesia",
        platform: "Dicoding",
        date: "2024",
        issued: "December 2024",
        expires: "December 2027",
        image: "/api/placeholder/400/300",
        credentialId: "0LZ04VRNNP65",
        credentialUrl: "https://www.dicoding.com/certificates/0LZ04VRNNP65",
        skills: ["Machine Learning", "Recommendation Systems", "Predictive Analytics", "Model Evaluation", "Data Science"],
        description: "Applied machine learning projects covering predictive modeling, recommendation systems, and validation methodology.",
        featured: false,
        category: "Machine Learning",
        level: "Advanced",
        duration: "1 month"
    },
    {
        id: 6,
        title: "Belajar Analisis Data dengan Python",
        issuer: "Dicoding Indonesia",
        platform: "Dicoding",
        date: "2024",
        issued: "October 2024",
        expires: "October 2027",
        image: "/api/placeholder/400/300",
        credentialId: "0LZ049R40P65",
        credentialUrl: "https://www.dicoding.com/certificates/0LZ049R40P65",
        skills: ["Python", "Data Analysis", "Data Visualization", "EDA", "Dashboard Development"],
        description: "Exploratory data analysis, visualization, and interactive Streamlit dashboard development in Python.",
        featured: false,
        category: "Data Science",
        level: "Intermediate",
        duration: "1 month"
    },
    {
        id: 7,
        title: "Belajar Pengembangan Machine Learning",
        issuer: "Dicoding Indonesia",
        platform: "Dicoding",
        date: "2024",
        issued: "September 2024",
        expires: "September 2027",
        image: "/api/placeholder/400/300",
        credentialId: "1OP8W8KW1XQK",
        credentialUrl: "https://www.dicoding.com/certificates/1OP8W8KW1XQK",
        skills: ["TensorFlow", "Deep Learning", "Image Classification", "NLP"],
        description: "Deep learning development with TensorFlow covering convolutional networks and NLP classification.",
        featured: false,
        category: "Machine Learning",
        level: "Intermediate",
        duration: "2 months"
    },
    {
        id: 8,
        title: "Belajar Dasar Structured Query Language (SQL)",
        issuer: "Dicoding Indonesia",
        platform: "Dicoding",
        date: "2024",
        issued: "September 2024",
        expires: "September 2027",
        image: "/api/placeholder/400/300",
        credentialId: "98XW5KEQWPM3",
        credentialUrl: "https://www.dicoding.com/certificates/98XW5KEQWPM3",
        skills: ["SQL", "MySQL", "Database Query", "Relational Database"],
        description: "Relational database fundamentals, SQL querying, joins, and aggregations.",
        featured: false,
        category: "Database",
        level: "Beginner",
        duration: "1 month"
    },
    {
        id: 9,
        title: "Memulai Pemrograman dengan Python",
        issuer: "Dicoding Indonesia",
        platform: "Dicoding",
        date: "2024",
        issued: "September 2024",
        expires: "September 2027",
        image: "/api/placeholder/400/300",
        credentialId: "6RPNY8JWRZ2M",
        credentialUrl: "https://www.dicoding.com/certificates/6RPNY8JWRZ2M",
        skills: ["Python Programming", "Python", "Problem Solving", "Functions", "Programming Logic"],
        description: "Core Python syntax, data structures, functions, and modular problem solving.",
        featured: false,
        category: "Programming",
        level: "Beginner",
        duration: "1 month"
    },
    {
        id: 10,
        title: "Belajar Machine Learning untuk Pemula",
        issuer: "Dicoding Indonesia",
        platform: "Dicoding",
        date: "2024",
        issued: "May 2024",
        expires: "May 2027",
        image: "/api/placeholder/400/300",
        credentialId: "RVZKRR8J4PD5",
        credentialUrl: "https://www.dicoding.com/certificates/RVZKRR8J4PD5",
        skills: ["Machine Learning", "TensorFlow", "Classification"],
        description: "Foundational supervised/unsupervised concepts and image classification with TensorFlow.",
        featured: false,
        category: "Machine Learning",
        level: "Beginner",
        duration: "1 month"
    },
    {
        id: 11,
        title: "Belajar Dasar Visualisasi Data",
        issuer: "Dicoding Indonesia",
        platform: "Dicoding",
        date: "2024",
        issued: "January 2024",
        expires: "January 2027",
        image: "/api/placeholder/400/300",
        credentialId: "98XW2EJ7LPM3",
        credentialUrl: "https://www.dicoding.com/certificates/98XW2EJ7LPM3",
        skills: ["Data Visualization", "Dashboard Design", "Data Storytelling"],
        description: "Principles of effective chart selection, visual hierarchy, and analytical storytelling.",
        featured: false,
        category: "Data Science",
        level: "Beginner",
        duration: "1 month"
    }
];
