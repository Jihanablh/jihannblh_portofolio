import {
  Map as MapIcon,
  Code2,
  BarChart3,
  LineChart,
  Users,
  Brain,
  type LucideIcon,
} from "lucide-react";

export type CaseStudy = {
  problem: string;
  objective: string;
  data: string;
  approach: string;
  tools: string[];
  insight: string;
  recommendation: string;
  impact: string;
};

export type ProjectVisual = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectGroup = "Data & BI" | "GIS" | "Web & Product" | "Automation & QA";

export type Project = {
  slug: string;
  group: ProjectGroup;
  title: string;
  category: string;
  desc: string;
  image: string;
  tags: string[];
  live?: string;
  linkLabel?: string;
  gallery?: ProjectVisual[];
  featured?: boolean;
  highlight?: string;
  icon: LucideIcon;
  caseStudy: CaseStudy;
};

export const projectLinkLabel = (project: Project) =>
  project.linkLabel ??
  (project.live?.startsWith("https://github.com/")
    ? "View GitHub"
    : "Live Demo");

export const projects: Project[] = [
  {
    slug: "webgis-yogyakarta",
    group: "GIS",
    title: "WebGIS Yogyakarta",
    category: "WebGIS · Spatial Data",
    desc: "An interactive WebGIS for spatial information and regional data visualization in Yogyakarta.",
    image:
      "/images_projects_gis_analyst/webgisyogya_dashboard.webp",
    tags: ["WebGIS", "Leaflet", "Spatial Analysis", "Mapping"],
    live: "https://webgisyogyakarta.vercel.app/",
    featured: true,
    highlight: "3× faster spatial interpretation",
    icon: MapIcon,
    caseStudy: {
      problem:
        "Stakeholders struggled to read regional conditions in Yogyakarta because spatial data was scattered across formats (shapefiles, PDFs, static tables), slowing analysis and decision-making.",
      objective:
        "Provide one interactive WebGIS platform that combines demographic, infrastructure, and administrative layers, accessible to the public without desktop GIS software.",
      data: "Administrative boundary shapefiles for DIY (Special Region of Yogyakarta), BPS statistics, public facility points, and OpenStreetMap base imagery.",
      approach:
        "Spatial data cleaning → reprojection to EPSG:4326 → conversion to lightweight GeoJSON → interactive layering with on/off controls, attribute popups, and a dynamic legend.",
      tools: ["QGIS", "GeoJSON", "Leaflet.js", "React", "Vercel"],
      insight:
        "Visual layering makes density and facility patterns up to 3× faster to read than raw tables.",
      recommendation:
        "Add a time-series layer for development trends and regularly integrate new datasets from local government agencies through an ETL pipeline.",
      impact:
        "Speeds up spatial literacy for the public and analysts, and serves as a reusable reference for urban planning case studies.",
    },
  },
  {
    slug: "barangbareng",
    group: "Web & Product",
    title: "BarangBareng",
    category: "Marketplace · Web App",
    desc: "An item rental marketplace with listing, product detail, checkout, and payment simulation flows.",
    image:
      "/images_project_digital_product/barangbareng.webp",
    tags: ["React", "UI/UX", "Marketplace", "Product Thinking"],
    live: "https://barangbareng-barengintech.vercel.app/",
    highlight: "92% task-success rate",
    icon: Code2,
    caseStudy: {
      problem:
        "Items needed only briefly (cameras, outdoor gear, event equipment) are often bought outright, which is inefficient for short-term use.",
      objective:
        "Build a simple rental marketplace that connects owners and renters through an intuitive checkout flow.",
      data: "Qualitative research with campus users, an item category taxonomy, and a UX benchmark of 5 similar marketplaces.",
      approach:
        "User journey mapping → wireframes → modular UI components (listing, detail, cart, checkout) → end-to-end payment simulation.",
      tools: ["React", "Tailwind", "Figma", "Vercel"],
      insight:
        "Trust signals (owner ratings and verification status) were the main conversion blocker at checkout.",
      recommendation:
        "Add identity verification and automatic deposit protection to increase trust.",
      impact:
        "Prototype validated by 12 prospective users with a 92% task-success rate on the rental flow.",
    },
  },
  {
    slug: "gis-buffer-service-area",
    group: "GIS",
    title: "GIS Buffer & Service Area Analysis",
    category: "GIS · QGIS",
    desc: "Spatial data processing, buffer analysis, service areas, and hazard mapping to understand a region.",
    image:
      "/images_projects_gis_analyst/layout_servicesarea_umbulharjo.webp",
    tags: ["QGIS", "Spatial Analysis", "Buffer Analysis", "Cartography"],
    icon: MapIcon,
    caseStudy: {
      problem:
        "Public facility coverage in Umbulharjo had not been mapped, making underserved areas hard to identify.",
      objective:
        "Calculate service areas and buffers from facility points to identify gaps in coverage.",
      data: "Public facility points, road network, and sub-district boundaries (Umbulharjo), plus landslide hazard data for a second case study in Bandung.",
      approach:
        "Multi-radius buffers (500 m, 1 km, 2 km) → overlay analysis → underserved classification → cartographic layout. A similar spatial layering method was applied to landslide hazard mapping in Bandung as a second case study in the same course.",
      tools: ["QGIS", "PostGIS", "Inkscape"],
      insight:
        "30% of the area lies more than 1 km from a main facility, concentrated on the eastern side.",
      recommendation:
        "Prioritize satellite facilities in the eastern area with an optimal service radius of 1 km.",
      impact:
        "The map became the basis for discussing facility development priorities in a regional planning assignment.",
    },
  },
  {
    slug: "tokopedia-text-mining",
    group: "Data & BI",
    title: "Tokopedia Review Text Mining & Sentiment Analysis",
    category: "Data Mining · NLP",
    desc: "Analysis of 2,882 Tokopedia reviews covering rating distribution, daily trends, keywords, sentiment, and Naive Bayes classification performance.",
    image:
      "/images_projects_data_analyst/Tokopedia_Text_Mining/Tokopedia_Text_Mining.webp",
    tags: ["Python", "Text Mining", "Sentiment Analysis", "Naive Bayes"],
    live: "https://github.com/Jihanablh/textmining_tokopedia/tree/main",
    linkLabel: "View GitHub",
    highlight: "61% positive sentiment · 91.0% accuracy",
    gallery: [
      {
        src: "/images_projects_data_analyst/Tokopedia_Text_Mining/Tokopedia_Text_Mining 1.webp",
        alt: "Average length of Tokopedia reviews by rating",
        caption: "Average Review Length by Rating",
      },
      {
        src: "/images_projects_data_analyst/Tokopedia_Text_Mining/Tokopedia_Text_Mining 2.webp",
        alt: "Daily trend of Tokopedia review counts",
        caption: "Daily Review Trend",
      },
      {
        src: "/images_projects_data_analyst/Tokopedia_Text_Mining/Tokopedia_Text_Mining 3.webp",
        alt: "Share of sentiment categories in Tokopedia reviews",
        caption: "Sentiment Category Share",
      },
      {
        src: "/images_projects_data_analyst/Tokopedia_Text_Mining/Tokopedia_Text_Mining 4.webp",
        alt: "Rating distribution of Tokopedia reviews",
        caption: "Rating Distribution",
      },
      {
        src: "/images_projects_data_analyst/Tokopedia_Text_Mining/Confusion Matrix Tokopedia_Text_Mining.webp",
        alt: "Confusion matrix of the Naive Bayes model for Tokopedia sentiment",
        caption: "Naive Bayes Confusion Matrix",
      },
    ],
    icon: Code2,
    caseStudy: {
      problem:
        "Thousands of Tokopedia reviews are hard to evaluate manually, so patterns in satisfaction, complaints, keywords, and review volume are not consistently visible.",
      objective:
        "Turn reviews into measurable insight through EDA, rating and time-trend visualization, keyword extraction, sentiment analysis, and evaluation of a Naive Bayes classifier.",
      data:
        "2,882 Tokopedia reviews with this rating distribution: 1,001 one-star, 122 two-star, 122 four-star, and 1,637 five-star reviews.",
      approach:
        "Data cleaning and text preprocessing → exploration of rating distribution and daily review counts → sentiment categorization → word cloud visualization → 80:20 train-test split → Naive Bayes classification and confusion matrix evaluation.",
      tools: [
        "Python",
        "Google Colab",
        "Text Preprocessing",
        "Data Visualization",
        "Word Cloud",
        "Naive Bayes",
      ],
      insight:
        "Review sentiment is 61% positive and 39% negative. The most common rating is 5 (1,637 reviews), followed by 1 (1,001 reviews).",
      recommendation:
        "Prioritize investigating recurring negative themes in low-rated reviews, monitor sentiment changes regularly, and use the classifier as a first screening before deeper manual analysis.",
      impact:
        "On the 80:20 test split, the model correctly classified 443 of 487 test records, an accuracy of about 91.0%.",
    },
  },
  {
    slug: "gofood-marketing",
    group: "Data & BI",
    title: "GoFood Marketing Analytics",
    category: "Business Analysis",
    desc: "Budget and conversion optimization for GoFood marketing campaigns, with a roadmap to save 15% through retargeting.",
    image:
      "/images_projects_data_analyst/BI_Gojek/Dashboard_BI_Gojek.webp",
    tags: ["SQL", "Microsoft Excel", "Marketing Analytics", "Funnel Analysis"],
    highlight: "15% projected budget savings",
    icon: BarChart3,
    caseStudy: {
      problem:
        "Campaign budget was spread across many channels without visibility into ROI per channel, making optimal allocation hard to determine.",
      objective:
        "Measure channel effectiveness and find savings opportunities without reducing acquisition.",
      data: "Campaign performance dataset (impressions, clicks, conversions, cost) across 6 channels over 6 months.",
      approach:
        "Funnel analysis → CAC per channel → cohort retention → budget reallocation simulation.",
      tools: ["SQL", "Microsoft Excel"],
      insight:
        "Two high-cost channels accounted for 38% of spend but only 12% of conversions. Retargeting had a 3× lower CAC.",
      recommendation:
        "Reallocate 15% of spend from low-ROI channels to retargeting and lookalike audiences.",
      impact:
        "Projected savings of ~15% of the monthly budget with equivalent conversions, adopted as an internal case study.",
    },
  },
  {
    slug: "global-superstore",
    group: "Data & BI",
    title: "Global Superstore Executive Dashboard",
    category: "Business Intelligence",
    desc: "A strategic multi-currency dashboard for global retail profitability and market evaluation.",
    image:
      "/images_projects_data_analyst/BI_Global/Dashboard_BI_Global.webp",
    tags: ["Power BI", "DAX", "Data Modeling"],
    live: "https://github.com/Jihanablh/BI_Analyst_Projects",
    icon: LineChart,
    caseStudy: {
      problem:
        "Executives had no single source of truth for profitability across regions and product categories.",
      objective:
        "Build a multi-currency executive dashboard that measures revenue, margin, and loss leaders per segment.",
      data: "Global Superstore dataset (orders, returns, people) covering 4 years, 4 regions, and 17 countries.",
      approach:
        "Star-schema modeling → DAX measures (YoY, profit margin, loss ratio) → drill-down by region/category/segment.",
      tools: ["Power BI", "DAX", "Power Query"],
      insight:
        "Furniture has a negative profit margin in EMEA because of shipping costs; Technology dominates in APAC.",
      recommendation:
        "Renegotiate logistics in EMEA or discontinue loss-leading SKUs; double down on Technology in APAC.",
      impact:
        "The dashboard cut executive reporting time from ~2 days to under 10 minutes.",
    },
  },
  {
    slug: "ecommerce-sales",
    group: "Data & BI",
    title: "E-Commerce Sales Performance",
    category: "Data Analysis",
    desc: "Analysis of sales trends and the correlation between delivery delays and store ratings.",
    image:
      "/images_projects_data_analyst/BI_Ecommerce/Dashboard_BI_Ecommerce.webp",
    tags: ["Python", "Pandas", "Seaborn", "EDA"],
    live: "https://github.com/Jihanablh/BI_Analyst_Projects",
    icon: BarChart3,
    caseStudy: {
      problem:
        "Store ratings were declining without a known root cause; delivery operations were suspected.",
      objective:
        "Test whether delivery delays have a significant effect on store ratings.",
      data: "100k+ rows of e-commerce transactions with order, shipping, and delivery times plus ratings.",
      approach:
        "EDA → delay feature (actual − estimated) → delay vs. rating correlation → segmentation by product category.",
      tools: ["Python", "Pandas", "Matplotlib", "Seaborn"],
      insight:
        "Strong negative correlation (r = -0.62) between delay and rating; electronics is the most sensitive category.",
      recommendation:
        "Improve the logistics SLA for electronics and compensate automatically for orders more than 3 days late.",
      impact:
        "The insight became a recommendation for the operations team when revising the delivery SLA.",
    },
  },
  {
    slug: "hr-analytics",
    group: "Data & BI",
    title: "HR Analytics: Workforce Architecture",
    category: "People Analytics",
    desc: "A Diversity & Inclusion dashboard to monitor equality targets and employee demographics.",
    image:
      "/images_projects_data_analyst/BI_HR/Dashboard_BI_HR.webp",
    tags: ["Google Data Studio", "SQL", "HR Metrics", "DEI"],
    live: "https://github.com/Jihanablh/BI_Analyst_Projects",
    icon: Users,
    caseStudy: {
      problem:
        "Management had no real-time visibility into demographics and Diversity, Equity, and Inclusion (DEI) targets.",
      objective:
        "Build a people analytics dashboard to monitor gender composition, generations, tenure, and DEI gaps.",
      data: "HRIS export: ~5k employee records (gender, age band, department, level, tenure).",
      approach:
        "HRIS data cleaning → demographic pivots → benchmark vs. target → gap highlighting → visual KPI alerts.",
      tools: ["Google Data Studio", "SQL", "Google Sheets"],
      insight:
        "The largest gender gap is at senior level (78/22), while entry level is already 52/48, which points to a pipeline retention issue.",
      recommendation:
        "Introduce mentoring and succession planning for mid-level women to strengthen the pipeline to senior roles.",
      impact:
        "The dashboard became a monthly reference for HR meetings and a baseline for the following year's DEI OKRs.",
    },
  },
  {
    slug: "snapbooth-studio",
    group: "Web & Product",
    title: "SnapBooth Studio",
    category: "Web Application",
    desc: "An interactive photo booth web app for taking and customizing photos digitally.",
    image: "/images_project_digital_product/snapboothstudio.webp",
    tags: ["TypeScript", "React", "Web App"],
    live: "https://github.com/Jihanablh/SnapBoothStudio",
    icon: Code2,
    caseStudy: {
      problem:
        "Events and personal users needed a digital photo booth that is easy to access without special hardware.",
      objective:
        "Build a photo booth web app that lets users take and customize photos directly in the browser.",
      data: "Not dataset-based; the app runs on real-time camera interaction.",
      approach:
        "Built an interactive web interface for photo capture, with AWS IaaS integration planned for cloud storage and processing.",
      tools: ["TypeScript", "React"],
      insight:
        "Early validation showed an intuitive photo-taking flow for non-technical users.",
      recommendation:
        "Integrate AWS IaaS (S3 for storage, EC2/Lambda for image processing) so the app can handle more traffic and long-term photo storage.",
      impact:
        "A functional prototype that forms the basis for future cloud features.",
    },
  },
  {
    slug: "student-grade-prediction",
    group: "Data & BI",
    title: "Student Grade Prediction",
    category: "Data Analysis · Forecasting",
    desc: "A dashboard that predicts students' M4 grades from M1 to M3, using Trend and Weighted Moving Average methods.",
    image: "/images_projects_data_analyst/dashboard_prediksi.webp",
    tags: ["Python", "TypeScript", "Forecasting"],
    live: "https://github.com/Jihanablh/dashboard_prediktor_point",
    icon: LineChart,
    caseStudy: {
      problem:
        "M1 to M3 grades were available, but each student's direction of progress and likely next grade were not visible.",
      objective:
        "Predict M4 grades and present them in an easy-to-read dashboard.",
      data: "Students' M1, M2, and M3 grades, entered manually or uploaded as an Excel/CSV file.",
      approach:
        "Calculate Trend and Weighted Moving Average scores, giving the most weight to the latest grade (M3), then show the predictions and a chart per period.",
      tools: ["Python", "TypeScript"],
      insight:
        "The dashboard shows the direction of each student's grades along with the predicted category.",
      recommendation:
        "Use the predictions to spot students whose grades tend to decline earlier.",
      impact:
        "Predictions can be run for one student or many at once through file upload.",
    },
  },
  {
    slug: "workflow-ai-n8n",
    group: "Automation & QA",
    title: "AI Workflow Automation with n8n",
    category: "Workflow Automation",
    desc: "n8n-based workflow automation for researching business analyst and data analyst trends, with reports sent automatically by email and Telegram.",
    image: "/images_projects_automation/n8n-workflow.webp",
    tags: ["n8n", "Workflow Automation", "AI"],
    live: "https://github.com/Jihanablh/workflowAI_n8n",
    icon: Brain,
    caseStudy: {
      problem:
        "Researching current business analyst and data analyst trends was manual, time-consuming, and inconsistent in format.",
      objective:
        "Automate trend research, visual report creation, and distribution to several communication channels.",
      data: "Trend data from automated searches on business analyst and data analyst topics.",
      approach:
        "Built an n8n workflow that searches for trends, composes an image/report output, sends it by email, and integrates with Telegram for notifications and additional output.",
      tools: ["n8n", "Email Automation", "Telegram API"],
      insight:
        "The automated workflow reduces manual research time and keeps the distribution of trend information consistent.",
      recommendation:
        "Add automatic scheduling (cron) and trend relevance filters for more targeted output.",
      impact:
        "Demonstrates the use of AI workflow automation for business research and information distribution.",
    },
  },
  {
    slug: "selenium-automation-testing",
    group: "Automation & QA",
    title: "Selenium Automation Testing — E-Commerce QA",
    category: "Quality Assurance",
    desc: "Automated testing with Selenium to verify the functionality of a dummy e-commerce website.",
    image: "/images_projects_automation/selenium-tests.webp",
    tags: ["Python", "Selenium", "QA Automation"],
    live: "https://github.com/Jihanablh/selenium_automation_test",
    icon: Code2,
    caseStudy: {
      problem:
        "Testing e-commerce website functionality manually is time-consuming and prone to human error.",
      objective:
        "Build automated test scripts to validate the main functional flows of a dummy e-commerce website.",
      data: "A dummy e-commerce website as the test target.",
      approach:
        "Wrote automated Selenium (Python) test scripts covering navigation, product search, and checkout flows.",
      tools: ["Python", "Selenium"],
      insight:
        "Automated testing speeds up QA compared with repeated manual testing.",
      recommendation:
        "Integrate with a CI/CD pipeline so tests run automatically on every code change.",
      impact:
        "Demonstrates QA automation testing skills beyond the data and business analysis domain.",
    },
  },
];
