import { Link } from "@tanstack/react-router";
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  GraduationCap,
  Briefcase,
  Users,
  Sparkles,
  ExternalLink,
  ArrowUpRight,
  Database,
  BarChart3,
  Map as MapIcon,
  Code2,
  Eye,
  Moon,
  Menu,
  X,
  TrendingUp,
  BadgeCheck,
  type LucideIcon,
  AppWindow,
  Bot,
  Check,
  ChevronDown,
  Copy,
  FileSpreadsheet,
  Globe,
  LineChart,
  Send,
  Table2,
  Workflow,
  Award,
  BookOpen,
  Building2,
  CalendarDays,
  Sun,
} from "lucide-react";
import Hero3D, { WavingBear, type Hero3DTheme } from "@/components/Hero3D";
import { Reveal } from "@/components/Reveal";
import { ProjectModal } from "@/components/ProjectModal";
import { ChipList, DetailDialog } from "@/components/DetailDialog";
import { ImageStage } from "@/components/ImageStage";
import { DialogTitle } from "@/components/ui/dialog";
import { brandIcons } from "@/data/brandIcons";
import { projectLinkLabel, projects, type Project, type ProjectGroup } from "@/data/projects";

const contactLinks = {
  email: "mailto:jihannabilah624@gmail.com",
  linkedin: "https://www.linkedin.com/in/jihan-nabilah-057318357",
  github: "https://github.com/Jihanablh",
} as const;

const experiences: ExperienceItem[] = [
  {
    role: "IT Business Analyst Intern",
    org: "Vesperia",
    period: "2026 - Present",
    icon: Workflow,
    impact: [
      "Translate stakeholder needs into system requirements and ERD for a financial literacy ambassador platform with four user roles.",
      "Map the article submission and approval flow end to end, covering statuses, data fields, validation, and notifications, and document it as an implementation plan.",
      "Define the scope of role-based dashboards, campaign reporting, and communication features for each user role.",
    ],
    tags: ["Requirements Analysis", "ERD", "Process Mapping", "Documentation"],
  },
  {
    role: "Junior Data Analyst",
    org: "PT Vinix Seven Aurum - MSIB Mandiri Batch 4",
    location: "Yogyakarta, Indonesia (Remote)",
    period: "Feb 2026 - Jun 2026",
    status: "Completed",
    icon: Database,
    impact: [
      "Conducted end-to-end data collection, cleaning, and validation across multi-source datasets, resolving missing values and anomalies to ensure analysis-ready data integrity.",
      "Performed exploratory data analysis, regression, and clustering in Python and Excel to uncover career-readiness patterns among Indonesian university students.",
      "Designed and executed a national survey and sentiment-analysis workflow, transforming unstructured responses into structured and actionable insights.",
      "Built interactive dashboards in Power BI and Google Data Studio to support stakeholder reporting and decision-making.",
      'Presented the final analysis to industry mentors and earned a 95/100 evaluation score for the "Impact Project" capstone.',
    ],
    tags: ["Excel", "Python", "Power BI", "Google Data Studio", "EDA"],
    documents: [
      {
        label: "View Internship Certificate",
        title: "Data Analyst Internship - PT Vinix Seven Aurum",
        images: [
          "/certificates/view/vinix-data-analyst-internship-1.webp",
          "/certificates/view/vinix-data-analyst-internship-2.webp",
        ],
      },
      {
        label: "View Impact Project Certificate",
        title: "Impact Project - Data Analyst",
        images: ["/certificates/view/vinix-impact-project-1.webp"],
      },
    ],
  },
  {
    role: "Operating System Teaching Assistant",
    org: "Universitas Bakrie",
    period: "Sep 2025 - Jan 2026",
    status: "Completed",
    icon: Code2,
    impact: [
      "Coordinated and facilitated weekly practicum sessions for more than 60 students, covering Memory Management, Process Scheduling, and File Systems.",
      "Installed and troubleshot Linux (Debian) and Windows environments on virtual machines, maintaining full practicum continuity throughout the semester.",
      "Developed interactive learning modules and practical exam scenarios that strengthened students' hands-on understanding of system-level concepts.",
      "Evaluated assignments and final projects, providing structured technical feedback that accelerated student progress.",
    ],
    tags: ["Linux", "Bash", "VMware", "Operating Systems", "Technical Mentoring"],
    documents: [
      {
        label: "View Teaching Assistant Certificate",
        title: "Operating System Teaching Assistant",
        images: ["/certificates/view/operating-system-assistant-1.webp"],
      },
    ],
  },
  {
    role: "Teaching Assistant - Information Systems Analysis and Design",
    org: "Universitas Bakrie",
    period: "Mar 2026 - Jul 2026",
    status: "Completed",
    icon: GraduationCap,
    impact: [
      "Supported a class of more than 55 students in learning UML, ERD, flowcharting, and UI/UX prototyping with Figma.",
      "Guided student teams through end-to-end systems analysis and design projects, providing consultation and structured feedback on requirements and prototypes.",
      "Prepared practicum modules and grading rubrics in collaboration with course lecturers to maintain clear and consistent evaluation standards.",
    ],
    tags: ["UML", "ERD", "Figma", "System Analysis", "Prototyping"],
    documents: [
      {
        label: "View Teaching Assistant Certificate",
        title: "Teaching Assistant - Information Systems Analysis and Design",
        images: ["/certificates/view/system-analysis-assistant-1.webp"],
      },
    ],
  },
  {
    role: "Human Resource & Nomination Committee Staff",
    org: "IEEE Student Branch Universitas Bakrie",
    period: "Mar 2025 - Jun 2026",
    status: "Completed",
    icon: Users,
    impact: [
      "Managed the end-to-end recruitment process, from sourcing and screening to onboarding, for more than 50 applicants per period while maintaining alignment with organisational values and goals.",
      "Designed and delivered upskilling initiatives for over 30 members, including needs assessment and performance evaluation, contributing to stronger member retention.",
      "Built a structured HR administration system to track member KPIs across six divisions, improving reporting efficiency and internal coordination.",
    ],
    tags: [
      "Talent Acquisition",
      "People Analytics",
      "HR Operations",
      "Retention Strategy",
      "Leadership",
    ],
    documents: [
      {
        label: "View Appreciation Certificate",
        title: "IEEE HRN Committee Appreciation Certificate",
        images: ["/certificates/view/ieee-hrn-appreciation-1.webp"],
      },
    ],
  },
];

const certifications: CertificateItem[] = [
  {
    title: "Data Analyst Internship - MSIB Mandiri Batch 4",
    issuer: "PT Vinix Seven Aurum",
    period: "23 February - 23 June 2026",
    credential: "No. 007/Batch-IV-MSIB/VINIX7/Div-Data Analyst",
    category: "Applied Analytics",
    level: "Featured",
    summary:
      "Completed a four-month independent internship in the Data Analyst Division with a very good performance assessment.",
    highlights: [
      "Worked across data collection, cleaning, wrangling, exploratory analysis, statistics, dashboards, and stakeholder reporting.",
      "Applied Excel, SQL, Python, and dashboarding workflows to support data-driven business decisions.",
    ],
    skills: ["Data Cleaning", "EDA", "Excel", "SQL", "Dashboarding"],
    images: [
      "/certificates/view/vinix-data-analyst-internship-1.webp",
      "/certificates/view/vinix-data-analyst-internship-2.webp",
    ],
    thumbnail: "/certificates/preview-vinix-data-analyst-internship.webp",
    accent: "from-blue-400/30 via-cyan-500/15 to-violet-500/10",
  },
  {
    title: "Impact Project - Data Analyst",
    issuer: "PT Vinix Seven Aurum",
    period: "2026",
    credential: "Final score: 95/100",
    category: "Applied Analytics",
    level: "Featured",
    summary:
      "Analysed the career readiness of Indonesian university students through survey execution, sentiment analysis, and dashboard visualisation.",
    highlights: [
      "Turned survey and open-text responses into structured findings for career-readiness analysis.",
      "Presented the results through a dashboard-based report and earned a final score of 95/100.",
    ],
    skills: ["Survey Analysis", "Sentiment Analysis", "Data Visualisation", "Reporting"],
    images: ["/certificates/view/vinix-impact-project-1.webp"],
    thumbnail: "/certificates/preview-vinix-impact-project.webp",
    accent: "from-cyan-400/30 via-blue-500/15 to-indigo-500/10",
  },
  {
    title: "Data Analyst Program Participation - MSIB Mandiri Batch 4",
    issuer: "PT Vinix Seven Aurum",
    period: "23 February - 23 June 2026",
    credential: "Participation Certificate",
    category: "Applied Analytics",
    level: "Featured",
    summary:
      "Recognition for completing the MSIB Mandiri programme and contributing consistently to the Data Analyst Division.",
    highlights: [
      "Completed the full programme period and carried out assigned analytical responsibilities.",
      "Provides additional formal evidence of professional participation and commitment.",
    ],
    skills: ["Data Analysis", "Professional Practice", "MSIB", "Team Collaboration"],
    images: ["/certificates/view/vinix-participation-1.webp"],
    thumbnail: "/certificates/preview-vinix-participation.webp",
    accent: "from-blue-400/30 via-cyan-500/15 to-indigo-500/10",
  },
  {
    title: "Quantium Data Analytics Job Simulation",
    issuer: "Forage x Quantium",
    period: "March 2026",
    credential: "Certificate of Completion",
    category: "Applied Analytics",
    level: "Featured",
    summary:
      "Completed practical tasks in data preparation, customer analytics, experimentation, uplift testing, and commercial application.",
    highlights: [
      "Prepared transaction data and analysed customer behaviour to identify commercially relevant insights.",
      "Selected benchmark stores, evaluated trial performance, and translated findings into recommendations for a Category Manager.",
    ],
    skills: ["Customer Analytics", "Uplift Testing", "Commercial Insights", "Reporting"],
    images: ["/certificates/view/quantium-data-analytics-1.webp"],
    thumbnail: "/certificates/preview-quantium-data-analytics.webp",
    accent: "from-rose-400/30 via-fuchsia-500/15 to-violet-500/10",
  },
  {
    title: "Data - AI Agent for Data Analysis",
    issuer: "IBM SkillsBuild x Hacktiv8",
    period: "21-24 April 2026",
    credential: "9 hours · Score 98/100",
    category: "Applied Analytics",
    level: "Featured",
    summary:
      "Completed an IBM SkillsBuild university programme focused on AI-assisted data-analysis workflows.",
    highlights: [
      "Completed the programme requirements and delivered the final project as part of the university track.",
      "Earned a score of 98 in the accompanying transcript assessment.",
    ],
    skills: ["AI-Assisted Analysis", "Data Analysis", "Analytical Workflow", "Final Project"],
    images: ["/certificates/view/ibm-ai-agent-data-analysis-1.webp"],
    thumbnail: "/certificates/preview-ibm-ai-agent-data-analysis.webp",
    accent: "from-sky-400/30 via-blue-500/15 to-indigo-500/10",
  },
  {
    title: "Data Analyst Bootcamp - Excel, SQL, Python & Power BI",
    issuer: "KarirNex",
    period: "8, 14 & 15 March 2026",
    credential: "Expert · No. 0837/B-4/KBT.DA.4/KRX/III/2026",
    category: "Analytics & BI",
    level: "Featured",
    summary:
      "Completed a data analyst bootcamp covering Excel, SQL, Python, and Power BI with an Expert-level result.",
    highlights: [
      "Strengthened end-to-end analytical skills from spreadsheets and SQL querying to Python processing.",
      "Practised presenting analytical results through business-intelligence dashboards in Power BI.",
    ],
    skills: ["Excel", "SQL", "Python", "Power BI", "Business Intelligence"],
    images: [
      "/certificates/view/karirnex-data-analyst-bootcamp-1.webp",
      "/certificates/view/karirnex-data-analyst-bootcamp-2.webp",
      "/certificates/view/karirnex-data-analyst-bootcamp-3.webp",
    ],
    thumbnail: "/certificates/preview-karirnex-data-analyst-bootcamp.webp",
    accent: "from-orange-400/30 via-amber-500/15 to-rose-500/10",
  },
  {
    title: "Data Analyst Project: Business Decision Research",
    issuer: "DQLab",
    period: "13 February 2025",
    credential: "Project Certificate",
    category: "Business & Systems",
    level: "Professional",
    summary:
      "Completed a project-oriented data analyst course focused on turning analysis into business decision support.",
    highlights: [
      "Connected analytical findings with real business decision contexts.",
      "Demonstrated project-based problem solving and communication of insights.",
    ],
    skills: ["Business Analysis", "Decision Research", "Data Analysis", "Insight Communication"],
    images: ["/certificates/view/dqlab-business-decision-research-1.webp"],
    thumbnail: "/certificates/preview-dqlab-business-decision-research.webp",
    accent: "from-fuchsia-400/25 via-purple-500/15 to-indigo-500/10",
  },
  {
    title: "Study Case Bootcamp Data Analyst with SQL & Python",
    issuer: "DQLab",
    period: "8 June 2025",
    credential: "Bootcamp Certificate",
    category: "Analytics & BI",
    level: "Professional",
    summary:
      "Completed a data-analyst case-study bootcamp using SQL and Python for practical data processing and analysis.",
    highlights: [
      "Applied SQL querying and Python analysis in a structured case-study format.",
      "Strengthened the bridge between data extraction, transformation, and analytical interpretation.",
    ],
    skills: ["SQL", "Python", "Case Study", "Data Analysis"],
    images: ["/certificates/view/dqlab-data-analyst-sql-python-1.webp"],
    thumbnail: "/certificates/preview-dqlab-data-analyst-sql-python.webp",
    accent: "from-emerald-400/25 via-cyan-500/15 to-blue-500/10",
  },
  {
    title: "Customer Segmentation with Python - Part 1",
    issuer: "DQLab",
    period: "12 March 2025",
    credential: "Course Certificate",
    category: "Analytics & BI",
    level: "Professional",
    summary:
      "Completed the first part of a marketing-analytics course on customer segmentation using Python.",
    highlights: [
      "Used Python in a marketing-analytics context to study customer grouping.",
      "Built foundational segmentation knowledge for customer and commercial analysis.",
    ],
    skills: ["Customer Segmentation", "Python", "Marketing Analytics", "Customer Analytics"],
    images: ["/certificates/view/dqlab-customer-segmentation-part-1-1.webp"],
    thumbnail: "/certificates/preview-dqlab-customer-segmentation-part-1.webp",
    accent: "from-pink-400/25 via-rose-500/15 to-orange-500/10",
  },
  {
    title: "Customer Segmentation with Python - Part 2",
    issuer: "DQLab",
    period: "8 June 2025",
    credential: "Course Certificate",
    category: "Analytics & BI",
    level: "Professional",
    summary:
      "Completed the continuation of DQLab's customer-segmentation course using Python for marketing analytics.",
    highlights: [
      "Extended customer-segmentation practice beyond the introductory course.",
      "Reinforced customer profiling and analytical thinking for business use cases.",
    ],
    skills: ["Customer Segmentation", "Python", "Customer Profiling", "Marketing Analytics"],
    images: ["/certificates/view/dqlab-customer-segmentation-part-2-1.webp"],
    thumbnail: "/certificates/preview-dqlab-customer-segmentation-part-2.webp",
    accent: "from-rose-400/25 via-fuchsia-500/15 to-purple-500/10",
  },
  {
    title: "Belajar Dasar Visualisasi Data",
    issuer: "Dicoding Indonesia",
    period: "1 July 2025",
    credential: "GRX5JN35YX0M",
    category: "Analytics & BI",
    level: "Professional",
    summary:
      "Completed an industry-aligned data-visualisation course covering chart selection and communication best practices.",
    highlights: [
      "Studied effective visualisation principles, media selection, and practical chart creation.",
      "Practised translating data into clear and decision-friendly visuals.",
    ],
    skills: ["Data Visualisation", "Google Sheets", "Chart Design", "Data Storytelling"],
    images: [
      "/certificates/view/dicoding-data-visualisation-1.webp",
      "/certificates/view/dicoding-data-visualisation-2.webp",
    ],
    thumbnail: "/certificates/preview-dicoding-data-visualisation.webp",
    accent: "from-teal-400/25 via-cyan-500/15 to-blue-500/10",
  },
  {
    title: "Intro to Data Analytics",
    issuer: "RevoU",
    period: "31 January 2025",
    credential: "DAMC-20012025-01-1-00134",
    category: "Analytics & BI",
    level: "Professional",
    summary:
      "Completed RevoU's certified mini course introducing the data-analytics workflow and analyst mindset.",
    highlights: [
      "Built a structured overview of the data-analysis process and its business applications.",
      "Completed the course with verified identity and participation.",
    ],
    skills: ["Data Analytics", "Analytical Thinking", "Business Insight", "Data Workflow"],
    images: ["/certificates/view/revou-intro-data-analytics-1.webp"],
    thumbnail: "/certificates/preview-revou-intro-data-analytics.webp",
    accent: "from-orange-400/25 via-red-500/15 to-pink-500/10",
  },
  {
    title: "Getting Started with Data",
    issuer: "IBM SkillsBuild",
    period: "24 April 2026",
    credential: "Learning Plan Completed",
    category: "Analytics & BI",
    level: "Professional",
    summary:
      "Completed IBM SkillsBuild's Getting Started with Data learning plan and earned the associated credential.",
    highlights: [
      "Developed data literacy and a stronger understanding of data-driven work.",
      "Completed the learning plan recorded in IBM's Your Learning Builder system.",
    ],
    skills: ["Data Literacy", "Data Fundamentals", "Analytical Thinking"],
    images: ["/certificates/view/ibm-getting-started-with-data-1.webp"],
    thumbnail: "/certificates/preview-ibm-getting-started-with-data.webp",
    accent: "from-slate-300/20 via-blue-400/15 to-cyan-500/10",
  },
  {
    title: "Big Data Integration and Processing",
    issuer: "UC San Diego via Coursera",
    period: "6 April 2025",
    credential: "Course Certificate",
    category: "Data Science & ML",
    level: "Professional",
    summary: "Completed a course on big-data integration and processing through Coursera.",
    highlights: [
      "Developed foundational understanding of integrating data from multiple sources.",
      "Strengthened knowledge of workflows used in larger-scale data environments.",
    ],
    skills: ["Big Data", "Data Integration", "Data Processing", "Data Pipelines"],
    images: ["/certificates/view/coursera-big-data-integration-1.webp"],
    thumbnail: "/certificates/preview-coursera-big-data-integration.webp",
    accent: "from-blue-400/25 via-indigo-500/15 to-violet-500/10",
  },
  {
    title: "Classifying Data Using IBM Granite",
    issuer: "IBM SkillsBuild",
    period: "10 June 2025",
    credential: "Module Completion",
    category: "Data Science & ML",
    level: "Professional",
    summary: "Completed an IBM SkillsBuild module on classifying data using IBM Granite.",
    highlights: [
      "Explored a practical data-classification use case with IBM Granite.",
      "Strengthened understanding of AI-assisted categorisation inside a data workflow.",
    ],
    skills: ["Data Classification", "IBM Granite", "AI for Data", "Categorisation"],
    images: ["/certificates/view/ibm-granite-data-classification-1.webp"],
    thumbnail: "/certificates/preview-ibm-granite-data-classification.webp",
    accent: "from-amber-300/25 via-yellow-500/10 to-slate-500/10",
  },
  {
    title: "Belajar Dasar Data Science",
    issuer: "Dicoding Indonesia",
    period: "7 November 2024",
    credential: "N9ZOYN7KRPG5",
    category: "Data Science & ML",
    level: "Specialized",
    summary:
      "Completed a foundational data-science class covering data concepts and data-driven decision making.",
    highlights: [
      "Studied core data-science concepts, data types, and the role of data in decision-making.",
      "Completed an industry-referenced competency course with certificate validity through 2027.",
    ],
    skills: ["Data Science", "Data Fundamentals", "Decision Making", "Data Concepts"],
    images: [
      "/certificates/view/dicoding-basic-data-science-1.webp",
      "/certificates/view/dicoding-basic-data-science-2.webp",
      "/certificates/view/dicoding-basic-data-science-3.webp",
      "/certificates/view/dicoding-basic-data-science-4.webp",
    ],
    thumbnail: "/certificates/preview-dicoding-basic-data-science.webp",
    accent: "from-sky-400/25 via-cyan-500/15 to-teal-500/10",
  },
  {
    title: "Get Started with Machine Learning in Azure",
    issuer: "Microsoft Learn",
    period: "15 June 2025",
    credential: "Achievement",
    category: "Data Science & ML",
    level: "Specialized",
    summary:
      "Completed a Microsoft Learn achievement introducing machine-learning workflows in Azure.",
    highlights: [
      "Explored cloud-based machine-learning concepts in the Azure ecosystem.",
      "Added platform familiarity relevant to data-intelligence and model-development workflows.",
    ],
    skills: ["Azure", "Machine Learning", "Cloud Analytics", "Microsoft Learn"],
    images: ["/certificates/view/microsoft-machine-learning-azure-1.webp"],
    thumbnail: "/certificates/preview-microsoft-machine-learning-azure.webp",
    accent: "from-blue-500/25 via-sky-500/15 to-cyan-500/10",
  },
  {
    title: "Preparation Course for Azure AI Fundamentals",
    issuer: "Microsoft AI Skills",
    period: "2 June 2025",
    credential: "AI-900 Preparation Course",
    category: "Data Science & ML",
    level: "Specialized",
    summary:
      "Completed a preparation course for Microsoft Azure AI Fundamentals to strengthen cloud-based AI and data-intelligence foundations.",
    highlights: [
      "Covered core AI concepts and Azure services relevant to modern analytics workflows.",
      "Built preparation for the AI-900 fundamentals pathway.",
    ],
    skills: ["Azure AI", "AI Fundamentals", "Cloud Concepts", "Data Intelligence"],
    images: ["/certificates/view/azure-ai-fundamentals-1.webp"],
    thumbnail: "/certificates/preview-azure-ai-fundamentals.webp",
    accent: "from-sky-400/25 via-blue-500/15 to-indigo-500/10",
  },
  {
    title: "Machine Learning - Fundamental of Python Machine Learning",
    issuer: "Udemy",
    period: "24 January 2025",
    credential: "3.5 total hours",
    category: "Data Science & ML",
    level: "Specialized",
    summary: "Completed a focused course on the fundamentals of machine learning with Python.",
    highlights: [
      "Strengthened Python-based machine-learning foundations.",
      "Completed 3.5 hours of guided course material.",
    ],
    skills: ["Python", "Machine Learning", "Model Fundamentals", "Udemy"],
    images: ["/certificates/view/udemy-python-machine-learning-1.webp"],
    thumbnail: "/certificates/preview-udemy-python-machine-learning.webp",
    accent: "from-violet-400/25 via-purple-500/15 to-fuchsia-500/10",
  },
  {
    title: "Study Case Bootcamp Machine Learning & AI for Beginner",
    issuer: "DQLab",
    period: "8 June 2025",
    credential: "Bootcamp Certificate",
    category: "Data Science & ML",
    level: "Specialized",
    summary: "Completed a beginner machine-learning and AI bootcamp case study through DQLab.",
    highlights: [
      "Applied introductory ML and AI concepts in a case-study learning format.",
      "Expanded modelling knowledge alongside the core data-analyst skill set.",
    ],
    skills: ["Machine Learning", "Artificial Intelligence", "Case Study", "DQLab"],
    images: ["/certificates/view/dqlab-machine-learning-ai-1.webp"],
    thumbnail: "/certificates/preview-dqlab-machine-learning-ai.webp",
    accent: "from-indigo-400/25 via-violet-500/15 to-purple-500/10",
  },
  {
    title: "Flexible Kickstart Data Science Journey",
    issuer: "Rakamin Academy",
    period: "November 2025",
    credential: "Participation Certificate",
    category: "Data Science & ML",
    level: "Foundation",
    summary: "Participated in Rakamin Academy's Flexible Kickstart Data Science Journey.",
    highlights: [
      "Completed a structured introductory learning period in data science.",
      "Added foundational exposure to the data-science career pathway.",
    ],
    skills: ["Data Science", "Career Exploration", "Data Fundamentals"],
    images: ["/certificates/view/rakamin-data-science-journey-1.webp"],
    thumbnail: "/certificates/preview-rakamin-data-science-journey.webp",
    accent: "from-emerald-400/25 via-green-500/15 to-lime-500/10",
  },
  {
    title: "DSF 37 - Data Science",
    issuer: "Dibimbing",
    period: "Data Science Festival 37",
    credential: "Certificate of Participation",
    category: "Data Science & ML",
    level: "Foundation",
    summary: "Participated in Dibimbing's DSF 37 Data Science programme.",
    highlights: [
      "Joined a focused data-science learning event.",
      "Reinforced exposure to current data-science topics and career development.",
    ],
    skills: ["Data Science", "Industry Learning", "Career Development"],
    images: ["/certificates/view/dibimbing-data-science-festival-1.webp"],
    thumbnail: "/certificates/preview-dibimbing-data-science-festival.webp",
    accent: "from-sky-400/25 via-blue-500/15 to-cyan-500/10",
  },
  {
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia",
    period: "17 November 2024",
    credential: "1OP84VJRVZQK",
    category: "Analytics & BI",
    level: "Foundation",
    summary:
      "Completed Dicoding's beginner Python programming class using VS Code, Jupyter Notebook, and Google Colab.",
    highlights: [
      "Built programming foundations needed for data preparation and analysis.",
      "Practised Python syntax and development environments commonly used in analytics.",
    ],
    skills: ["Python", "Jupyter Notebook", "Google Colab", "Programming Fundamentals"],
    images: [
      "/certificates/view/dicoding-python-programming-1.webp",
      "/certificates/view/dicoding-python-programming-2.webp",
      "/certificates/view/dicoding-python-programming-3.webp",
    ],
    thumbnail: "/certificates/preview-dicoding-python-programming.webp",
    accent: "from-cyan-400/25 via-sky-500/15 to-blue-500/10",
  },
  {
    title: "Samsung Innovation Campus Batch 7 - Stage 1 Coding",
    issuer: "Samsung Innovation Campus",
    period: "15 August - 13 September 2025",
    credential: "Python Programming",
    category: "Analytics & BI",
    level: "Foundation",
    summary:
      "Completed Stage 1 Coding in Samsung Innovation Campus Batch 7 with a focus on Python programming.",
    highlights: [
      "Completed a structured coding stage covering Python programming.",
      "Strengthened the technical foundation that supports automation and data-analysis work.",
    ],
    skills: ["Python", "Coding", "Programming Fundamentals", "Technical Foundation"],
    images: ["/certificates/view/samsung-innovation-campus-python-1.webp"],
    thumbnail: "/certificates/preview-samsung-innovation-campus-python.webp",
    accent: "from-blue-400/25 via-indigo-500/15 to-slate-500/10",
  },
  {
    title: "Information Systems Analysis and Design Teaching Assistant",
    issuer: "Universitas Bakrie",
    period: "Academic Year 2025/2026",
    credential: "No. 591/FTIK-UB/SER/VII/2026",
    category: "Business & Systems",
    level: "Specialized",
    summary:
      "Recognition for serving as an Information Systems Analysis and Design practicum assistant during the 2025/2026 academic period.",
    highlights: [
      "Supported students in learning UML, ERD, flowcharting, and prototyping with Figma.",
      "Provided consultation and structured feedback on requirements and prototypes.",
    ],
    skills: ["System Analysis", "UML", "ERD", "Technical Mentoring"],
    images: ["/certificates/view/system-analysis-assistant-1.webp"],
    thumbnail: "/certificates/preview-system-analysis-assistant.webp",
    accent: "from-cyan-400/25 via-blue-500/15 to-violet-500/10",
  },
  {
    title: "Operating System Teaching Assistant",
    issuer: "Universitas Bakrie",
    period: "Academic Year 2025/2026",
    credential: "No. 014/FTIK-UB/SER/I/2026",
    category: "Business & Systems",
    level: "Specialized",
    summary:
      "Recognition for serving as an Operating System practicum assistant during the 2025/2026 academic period.",
    highlights: [
      "Supported practical learning in operating-system concepts and technical problem solving.",
      "Demonstrates systems knowledge, documentation, communication, and structured technical mentoring.",
    ],
    skills: ["Operating Systems", "System Fundamentals", "Technical Mentoring", "Problem Solving"],
    images: ["/certificates/view/operating-system-assistant-1.webp"],
    thumbnail: "/certificates/preview-operating-system-assistant.webp",
    accent: "from-orange-400/25 via-amber-500/15 to-rose-500/10",
  },
  {
    title: "Computer Networks and Network Security",
    issuer: "IBM via Coursera",
    period: "12 April 2025",
    credential: "Course Certificate",
    category: "Business & Systems",
    level: "Specialized",
    summary:
      "Completed a Coursera course covering computer networks and network security concepts that support systems-oriented analytical work.",
    highlights: [
      "Strengthened understanding of network architecture, communication concepts, and security basics.",
      "Supports system-analysis capability through broader technical infrastructure knowledge.",
    ],
    skills: ["Computer Networks", "Network Security", "System Fundamentals", "Technical Analysis"],
    images: ["/certificates/view/coursera-network-security-1.webp"],
    thumbnail: "/certificates/preview-coursera-network-security.webp",
    accent: "from-cyan-400/25 via-blue-500/15 to-indigo-500/10",
  },
  {
    title: "Cybersecurity Compliance Framework, Standards & Regulations",
    issuer: "IBM via Coursera",
    period: "30 April 2025",
    credential: "Course Certificate",
    category: "Business & Systems",
    level: "Specialized",
    summary:
      "Completed an IBM course on cybersecurity compliance frameworks, standards, and regulations relevant to systems governance and requirements analysis.",
    highlights: [
      "Developed awareness of security governance, compliance frameworks, and regulatory considerations.",
      "Supports system-analysis work by strengthening risk, control, and non-functional requirements knowledge.",
    ],
    skills: ["Cybersecurity Compliance", "Governance", "System Requirements", "Risk Controls"],
    images: ["/certificates/view/coursera-cybersecurity-compliance-1.webp"],
    thumbnail: "/certificates/preview-coursera-cybersecurity-compliance.webp",
    accent: "from-indigo-400/25 via-blue-500/15 to-cyan-500/10",
  },
  {
    title: "Design Thinking",
    issuer: "Universitas Bakrie",
    period: "12 March 2025",
    credential: "Soft Skills Training",
    category: "Business & Systems",
    level: "Foundation",
    summary:
      "Completed Design Thinking training that supports user-centred business and system analysis.",
    highlights: [
      "Practised a structured approach to understanding needs and framing problems.",
      "Added a user-centred method relevant to business requirements and solution design.",
    ],
    skills: ["Design Thinking", "Problem Framing", "User Needs", "Solution Design"],
    images: ["/certificates/view/ubakrie-design-thinking-1.webp"],
    thumbnail: "/certificates/preview-ubakrie-design-thinking.webp",
    accent: "from-amber-400/25 via-orange-500/15 to-yellow-500/10",
  },
  {
    title: "Figma Tools",
    issuer: "MySkill",
    period: "9 November 2024",
    credential: "Course Completion · 1 hour",
    category: "Business & Systems",
    level: "Foundation",
    summary:
      "Completed a Figma tools course relevant to interface prototyping and system-design communication.",
    highlights: [
      "Built familiarity with Figma for translating requirements into visual interface concepts.",
      "Supports system-analysis deliverables such as wireframes, prototypes, and stakeholder walkthroughs.",
    ],
    skills: ["Figma", "UI Prototyping", "Wireframing", "System Design"],
    images: ["/certificates/view/myskill-figma-tools-1.webp"],
    thumbnail: "/certificates/preview-myskill-figma-tools.webp",
    accent: "from-emerald-400/25 via-teal-500/15 to-cyan-500/10",
  },
];
const stats = [
  { value: `${projects.length}`, label: "Projects", icon: BarChart3, to: "/projects" },
  { value: `${experiences.length}`, label: "Experiences", icon: Briefcase, to: "/experience" },
  {
    value: `${certifications.length}`,
    label: "Certificates",
    icon: BadgeCheck,
    to: "/certificates",
  },
  { value: "3.72", label: "GPA out of 4.00", icon: GraduationCap, to: undefined },
] as const;

// Shown on the home page; the full lists live on their own pages.
const homeProjectSlugs = ["tokopedia-text-mining", "global-superstore", "gofood-marketing"];
const topCertificateTitles = [
  "Data Analyst Internship - MSIB Mandiri Batch 4",
  "Impact Project - Data Analyst",
  "Quantium Data Analytics Job Simulation",
  "Data - AI Agent for Data Analysis",
  "Data Analyst Bootcamp - Excel, SQL, Python & Power BI",
  "Information Systems Analysis and Design Teaching Assistant",
];

type Tool = {
  name: string;
  brand?: keyof typeof brandIcons;
  icon?: LucideIcon;
};

const mainTools: (Tool & { use: string })[] = [
  { name: "Python", use: "Cleaning, analysis, and modeling", brand: "python" },
  { name: "SQL", use: "Querying and preparing data", icon: Database },
  { name: "Power BI", use: "Dashboards for decision makers", icon: BarChart3 },
];

const otherTools: Tool[] = [
  { name: "Microsoft Excel", icon: FileSpreadsheet },
  { name: "Google Data Studio", icon: Table2 },
  { name: "Matplotlib", icon: LineChart },
  { name: "Seaborn", icon: TrendingUp },
  { name: "Plotly", brand: "plotly" },
  { name: "QGIS", brand: "qgis" },
  { name: "WebGIS", brand: "leaflet" },
  { name: "JavaScript", brand: "javascript" },
  { name: "HTML/CSS", brand: "html5" },
];

const workSteps = [
  { title: "Understand", items: ["System Analysis"] },
  { title: "Clean", items: ["Data Cleaning"] },
  { title: "Explore", items: ["EDA", "Statistical Analysis", "Spatial Analysis"] },
  { title: "Model", items: ["K-Means Clustering", "Regression Analysis", "Random Forest"] },
  { title: "Test", items: ["A/B Testing"] },
  { title: "Present", items: ["Dashboard", "Business Insight"] },
];

const projectGroups: { name: ProjectGroup; icon: LucideIcon }[] = [
  { name: "Data & BI", icon: BarChart3 },
  { name: "GIS", icon: MapIcon },
  { name: "Web & Product", icon: AppWindow },
  { name: "Automation & QA", icon: Workflow },
];

type PortfolioDocument = {
  label: string;
  title: string;
  images: string[];
};

type ExperienceItem = {
  role: string;
  org: string;
  location?: string;
  period: string;
  status?: "Completed";
  icon: LucideIcon;
  impact: string[];
  tags: string[];
  documents?: PortfolioDocument[];
};

type CertCategory =
  "Applied Analytics" | "Analytics & BI" | "Data Science & ML" | "Business & Systems";

type CertificateLevel = "Featured" | "Professional" | "Specialized" | "Foundation";

type CertificateItem = {
  title: string;
  issuer: string;
  period: string;
  credential: string;
  category: CertCategory;
  level: CertificateLevel;
  summary: string;
  highlights: string[];
  skills: string[];
  images: string[];
  thumbnail: string;
  accent: string;
};

type ThemeMode = Hero3DTheme;

// "pink" is what returning visitors may still have saved from the old light theme.
const isLightTheme = (saved: string | null) => saved === "light" || saved === "pink";

function useTheme(): [ThemeMode, (m: ThemeMode) => void] {
  const [theme, setThemeState] = useState<ThemeMode>(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("theme-light")
      ? "light"
      : "dark",
  );
  useEffect(() => {
    setThemeState(isLightTheme(localStorage.getItem("hero-theme")) ? "light" : "dark");
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("theme-light", theme === "light");
  }, [theme]);
  const setTheme = (m: ThemeMode) => {
    setThemeState(m);
    localStorage.setItem("hero-theme", m);
  };
  return [theme, setTheme];
}

function ThemeToggle({ theme, setTheme }: { theme: ThemeMode; setTheme: (m: ThemeMode) => void }) {
  const next = theme === "light" ? "dark" : "light";
  const Icon = theme === "light" ? Sun : Moon;
  return (
    <button
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} mode`}
      className="relative inline-flex h-10 min-w-10 items-center justify-center rounded-full glass text-sm font-medium text-foreground transition-colors hover:bg-foreground/10"
      title={`Switch to ${next} mode`}
    >
      <Icon className="h-[18px] w-[18px] text-cyan" />
    </button>
  );
}

type PageId = "home" | "projects" | "experience" | "certificates";

const navLinks = [
  { id: "home", label: "Home", to: "/" },
  { id: "projects", label: "Projects", to: "/projects" },
  { id: "experience", label: "Experience", to: "/experience" },
  { id: "certificates", label: "Certificates", to: "/certificates" },
] as const;

function BearLogo() {
  return (
    <svg viewBox="0 0 64 64" className="h-9 w-9" aria-hidden="true">
      <g fill="#7aa7ff">
        <circle cx="14" cy="17" r="11" />
        <circle cx="50" cy="17" r="11" />
        <rect x="4" y="10" width="56" height="50" rx="25" />
      </g>
      <g fill="#050b1f">
        <rect x="17" y="38" width="7.5" height="11" rx="3" />
        <rect x="28.2" y="31" width="7.5" height="18" rx="3" />
        <rect x="39.5" y="24" width="7.5" height="25" rx="3" />
      </g>
    </svg>
  );
}

function Nav({
  theme,
  setTheme,
  page,
}: {
  theme: ThemeMode;
  setTheme: (m: ThemeMode) => void;
  page: PageId;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const active = page;
  // Every page ends with the contact section, so stay on the current page.
  const contactPage = page === "home" ? "/" : (`/${page}` as const);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}
    >
      <nav className="mx-auto max-w-6xl px-4">
        <div
          className={`flex items-center justify-between rounded-full py-2.5 pl-5 pr-2.5 transition-all md:grid md:grid-cols-[1fr_auto_1fr] duration-500 ${scrolled ? "border border-border bg-background/95 shadow-[var(--shadow-elevated)] backdrop-blur-xl" : "glass"}`}
        >
          <Link
            to="/"
            hash=""
            className="flex items-center gap-2.5 font-display text-lg font-semibold"
          >
            <BearLogo />
            <span>
              Jihan<span className="text-aurora">.</span>
            </span>
          </Link>
          <div className="hidden items-center gap-1 md:flex lg:gap-5">
            {navLinks.map((l) => {
              const isActive = active === l.id;
              return (
                <Link
                  key={l.id}
                  to={l.to}
                  hash=""
                  className={`relative inline-flex h-10 items-center rounded-full px-4 text-[15px] font-medium transition-colors lg:px-5 ${
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-foreground/10"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                  {l.label}
                </Link>
              );
            })}
          </div>
          <div className="flex items-center justify-end gap-2">
            <ThemeToggle theme={theme} setTheme={setTheme} />
            <Link
              to={contactPage}
              hash="contact"
              className="hidden h-10 items-center rounded-full bg-[image:var(--gradient-aurora)] px-5 text-[15px] font-semibold text-neutral-950 shadow-[var(--shadow-glow-cyan)] transition-transform hover:scale-[1.03] sm:inline-flex"
            >
              Hire me
            </Link>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full glass md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mt-2 rounded-2xl glass-strong p-4 shadow-[var(--shadow-elevated)] md:hidden"
        >
          <div className="grid gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.id}
                to={l.to}
                hash=""
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  active === l.id
                    ? "bg-foreground/10 text-foreground"
                    : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to={contactPage}
              hash="contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-[image:var(--gradient-aurora)] px-4 py-3 text-center text-sm font-semibold text-neutral-950"
            >
              Hire me
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}

function CountUp({ value }: { value: string }) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = Number(value);
    const decimals = value.split(".")[1]?.length ?? 0;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 900);
      setShown((target * (1 - (1 - t) ** 3)).toFixed(decimals));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <>{shown}</>;
}

function Hero({ theme }: { theme: ThemeMode }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pb-8 pt-28"
    >
      <motion.div style={{ y, opacity }} className="pointer-events-none absolute inset-0">
        <Hero3D theme={theme} />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/90" />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[11px] font-medium text-cyan sm:px-4 sm:text-[13px]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
          </span>
          Data Analyst · Business Intelligence · Business Analyst
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight [text-shadow:0_2px_24px_var(--background)] sm:text-7xl md:text-8xl"
        >
          <span className="block">Jihan Nabilah</span>
          <span className="block">Rahman</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mx-auto mt-6 max-w-4xl space-y-1.5 text-lg font-semibold leading-snug text-foreground [text-shadow:0_1px_10px_var(--background)] sm:text-[22px]"
        >
          <span className="block">
            Information Systems student who turns data into clear business insight.
          </span>
          <span className="block">
            Focused on <span className="text-hero-accent">Data Analytics</span>,{" "}
            <span className="text-hero-accent">Business Intelligence</span>, and{" "}
            <span className="text-hero-accent">Business Analysis</span>.
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-aurora)] px-6 py-3 text-sm font-semibold text-neutral-950 shadow-[var(--shadow-glow-cyan)] transition-transform hover:scale-105"
          >
            View Projects{" "}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full glass-strong px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/10"
          >
            About Me
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-6 flex items-center justify-center gap-4 text-muted-foreground"
        >
          <a
            href={contactLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-foreground"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <span className="h-px w-8 bg-border" />
          <a
            href={contactLinks.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-foreground"
          >
            <Github className="h-5 w-5" />
          </a>
          <span className="h-px w-8 bg-border" />
          <a
            href={contactLinks.email}
            aria-label="Email"
            className="transition-colors hover:text-foreground"
          >
            <Mail className="h-5 w-5" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mx-auto mt-10 grid w-full max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border shadow-[var(--shadow-elevated)] sm:grid-cols-4"
        >
          {stats.map((s) => {
            const content = (
              <>
                <s.icon className="h-5 w-5 text-cyan" />
                <span className="mt-4 font-display text-4xl font-bold leading-none tabular-nums text-foreground">
                  <CountUp value={s.value} />
                </span>
                <span className="mt-3 text-sm text-muted-foreground">{s.label}</span>
              </>
            );
            const box = "flex flex-col items-center justify-center bg-background/90 px-6 py-6";
            return s.to ? (
              <Link
                key={s.label}
                to={s.to}
                className={`${box} transition-colors hover:bg-background/70`}
              >
                {content}
              </Link>
            ) : (
              <div key={s.label} className={box}>
                {content}
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[13px] font-medium uppercase tracking-widest text-muted-foreground">
      <span className="h-1 w-1 rounded-full bg-cyan" /> {children}
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  desc,
  as: Heading = "h2",
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal>
      <div className="mb-12 max-w-3xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {title}
        </Heading>
        {desc && <p className="mt-4 max-w-2xl text-muted-foreground">{desc}</p>}
      </div>
    </Reveal>
  );
}

const aboutFacts = [
  { label: "Education", value: "Information Systems, 7th semester", icon: GraduationCap },
  { label: "GPA", value: "3.72 out of 4.00", icon: Award },
  { label: "Favorite course", value: "Business Intelligence", icon: BookOpen },
  { label: "Location", value: "Jakarta, Indonesia", icon: MapPin },
];

function About() {
  return (
    <section id="about" className="relative scroll-mt-16 overflow-x-clip px-6 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.8fr_1fr] md:gap-16">
        <Reveal>
          <WavingBear className="mx-auto w-full max-w-[280px] md:max-w-none" />
        </Reveal>
        <Reveal>
          <Eyebrow>About Me</Eyebrow>
          <h2 className="mt-5 font-display text-5xl font-bold tracking-tight sm:text-6xl">
            Hi, I'm <span className="text-cyan">Jihan</span>
          </h2>
          <p className="mt-3 text-xl font-medium text-foreground/90 sm:text-2xl">
            Aspiring Data, BI & Business Analyst
          </p>
          <div className="mt-7 space-y-4 text-lg leading-relaxed text-foreground/85 [&_strong]:font-semibold [&_strong]:text-foreground">
            <p>
              Information Systems student at Universitas Bakrie, focused on{" "}
              <strong>Data Analytics</strong>, <strong>Business Intelligence</strong>, and{" "}
              <strong>Business Analysis</strong>.
            </p>
            <p>
              Currently an <strong>IT Business Analyst Intern</strong> at Vesperia, previously a{" "}
              <strong>Junior Data Analyst</strong> at PT Vinix Seven Aurum.
            </p>
          </div>
          <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-2">
            {aboutFacts.map((fact) => (
              <div key={fact.label} className="flex gap-4">
                <fact.icon className="mt-0.5 h-6 w-6 shrink-0 text-cyan" />
                <div>
                  <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                  <dd className="mt-0.5 font-medium">{fact.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

const encodeAssetPath = (file: string) => encodeURI(file);

function DocumentViewer({
  document,
  onClose,
}: {
  document: PortfolioDocument | null;
  onClose: () => void;
}) {
  if (!document) return null;
  // Documents opened from Experience reuse the matching certificate's details.
  const certificate = certifications.find((c) => c.images[0] === document.images[0]);
  const title = certificate?.title ?? document.title;
  const facts = certificate && [
    { label: "Issued by", value: certificate.issuer, icon: Building2 },
    { label: "Date", value: certificate.period, icon: CalendarDays },
    { label: "Credential", value: certificate.credential, icon: BadgeCheck },
  ];
  const images = document.images.map((src, i) => ({
    src,
    alt: document.images.length > 1 ? `${title}, page ${i + 1}` : title,
    caption: `Page ${i + 1}`,
  }));

  return (
    <DetailDialog
      open
      onClose={onClose}
      icon={BadgeCheck}
      label={certificate?.category ?? "Certificate"}
      width={certificate ? "max-w-6xl" : "max-w-4xl"}
    >
      <div
        className={`grid gap-8 p-6 sm:p-8 ${certificate ? "lg:grid-cols-[1.55fr_1fr] lg:gap-10" : ""}`}
      >
        <ImageStage key={document.images[0]} images={images} aspect="aspect-[17/12]" />
        <div className={certificate ? "" : "order-first"}>
          <DialogTitle className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            {title}
          </DialogTitle>
          {certificate && facts && (
            <>
              <p className="mt-3 leading-relaxed text-foreground/80">{certificate.summary}</p>
              <dl className="mt-6 space-y-4 border-y border-border py-6">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex gap-3">
                    <fact.icon className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
                    <div className="min-w-0">
                      <dt className="text-[13px] text-muted-foreground">{fact.label}</dt>
                      <dd className="break-words font-medium leading-snug">{fact.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <h3 className="mt-6 font-display font-semibold">Highlights</h3>
              <ul className="mt-3 space-y-2.5">
                {certificate.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-[15px] leading-relaxed text-foreground/80"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-cyan" />
                    {item}
                  </li>
                ))}
              </ul>
              <h3 className="mb-3 mt-6 font-display font-semibold">Skills</h3>
              <ChipList items={certificate.skills} />
            </>
          )}
        </div>
      </div>
    </DetailDialog>
  );
}

function CertificateThumbnail({ certificate }: { certificate: CertificateItem }) {
  return (
    <img
      src={encodeAssetPath(certificate.thumbnail)}
      alt={`Preview of ${certificate.title} certificate`}
      loading="lazy"
      className="h-full w-full bg-white object-contain object-center transition-transform duration-700 group-hover:scale-[1.03]"
    />
  );
}

const visibleImpact = 2;

function ImpactList({ items }: { items: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const hidden = items.length - visibleImpact;
  return (
    <div className="relative mt-5">
      <ul className="space-y-3">
        {(expanded ? items : items.slice(0, visibleImpact)).map((line) => (
          <li key={line} className="flex gap-3 leading-relaxed text-foreground/85">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
            {line}
          </li>
        ))}
      </ul>
      {hidden > 0 && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyan hover:underline"
        >
          {expanded ? "Show less" : `Show ${hidden} more ${hidden === 1 ? "point" : "points"}`}
          <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      )}
    </div>
  );
}

export function ExperiencePage() {
  const [selectedDocument, setSelectedDocument] = useState<PortfolioDocument | null>(null);

  return (
    <PageShell page="experience">
      <section className="relative px-6 pb-20 pt-36">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            as="h1"
            eyebrow="Experience & Leadership"
            title="Building impact through data & people"
            desc="From data analytics internships to academic teaching and HR analytics leadership — a track record of turning structured thinking into measurable results."
          />

          <div className="relative">
            <div className="absolute bottom-8 left-5 top-8 hidden w-px bg-gradient-to-b from-cyan/50 via-magenta/35 to-transparent md:block" />

            <div className="space-y-8">
              {experiences.map((experience, index) => (
                <Reveal key={experience.role} delay={index * 0.05}>
                  <div className="group relative md:pl-20">
                    <div className="absolute left-5 top-9 z-10 hidden h-11 w-11 -translate-x-1/2 items-center justify-center rounded-2xl border border-cyan/30 bg-background/90 shadow-[0_0_24px_-8px_rgb(122_167_255/0.5)] backdrop-blur-xl md:flex">
                      <experience.icon className="h-5 w-5 text-cyan" />
                    </div>
                    <div className="absolute left-5 top-[3.55rem] hidden h-px w-11 bg-gradient-to-r from-cyan/40 to-transparent md:block" />

                    <div className="relative overflow-hidden rounded-3xl glass-strong p-8 transition-all hover:-translate-y-1 hover:border-cyan/30">
                      <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                        <div className="min-w-0">
                          <div className="text-[13px] font-mono uppercase tracking-widest text-muted-foreground">
                            {experience.period}
                          </div>
                          <h3 className="mt-2 font-display text-2xl font-semibold">
                            {experience.role}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                            <span>{experience.org}</span>
                            {experience.location && (
                              <>
                                <span aria-hidden="true">•</span>
                                <span>{experience.location}</span>
                              </>
                            )}
                            {experience.status && (
                              <span className="rounded-full bg-lime/10 px-2.5 py-0.5 text-[13px] font-medium text-lime">
                                {experience.status}
                              </span>
                            )}
                          </div>
                        </div>
                        <experience.icon className="h-6 w-6 shrink-0 text-foreground/40 md:hidden" />
                      </div>

                      <ImpactList items={experience.impact} />

                      <div className="relative mt-5 flex flex-wrap gap-1.5">
                        {experience.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-foreground/5 px-3 py-1 text-[13px] text-foreground/75"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {experience.documents && experience.documents.length > 0 && (
                        <div className="relative mt-5 flex flex-wrap gap-2">
                          {experience.documents.map((document) => (
                            <button
                              key={document.label}
                              type="button"
                              onClick={() => setSelectedDocument(document)}
                              className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-[13px] font-semibold transition-colors hover:bg-foreground/10"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              {document.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DocumentViewer document={selectedDocument} onClose={() => setSelectedDocument(null)} />
    </PageShell>
  );
}

function CertificateCard({
  certificate,
  onView,
}: {
  certificate: CertificateItem;
  onView: (document: PortfolioDocument) => void;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl glass-strong transition-colors hover:border-cyan/30">
      <div className="aspect-[16/11] overflow-hidden border-b border-border/60">
        <CertificateThumbnail certificate={certificate} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold leading-snug">{certificate.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{certificate.issuer}</p>
        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={() =>
              onView({
                label: "View Certificate",
                title: certificate.title,
                images: certificate.images,
              })
            }
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-[13px] font-semibold transition-colors hover:bg-foreground/10"
          >
            <Eye className="h-4 w-4" /> View Certificate
          </button>
        </div>
      </div>
    </article>
  );
}

function SeeAllLink({ to, children }: { to: "/projects"; children: ReactNode }) {
  return (
    <Reveal>
      <div className="mt-10 flex justify-center">
        <Link
          to={to}
          className="group inline-flex items-center gap-2 rounded-full glass-strong px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:bg-foreground/10"
        >
          {children}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </Reveal>
  );
}

const certificateFilters: ("All" | CertCategory)[] = [
  "All",
  "Applied Analytics",
  "Analytics & BI",
  "Data Science & ML",
  "Business & Systems",
];

export function CertificatesPage() {
  const [filter, setFilter] = useState<"All" | CertCategory>("All");
  const [selectedDocument, setSelectedDocument] = useState<PortfolioDocument | null>(null);
  const top = certifications.filter((c) => topCertificateTitles.includes(c.title));
  const rest = certifications.filter((c) => !topCertificateTitles.includes(c.title));
  const visible = filter === "All" ? rest : rest.filter((c) => c.category === filter);

  return (
    <PageShell page="certificates">
      <section className="relative px-6 pb-20 pt-36">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            as="h1"
            eyebrow="Certificates"
            title="Certificates & credentials"
            desc="Every credential in data analysis, business intelligence, data science, and systems analysis. Select View Certificate to preview the document."
          />
          <h2 className="mb-6 font-display text-2xl font-semibold">Most relevant</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {top.map((certificate, i) => (
              <Reveal key={certificate.title} delay={(i % 3) * 0.06} className="h-full">
                <CertificateCard certificate={certificate} onView={setSelectedDocument} />
              </Reveal>
            ))}
          </div>
          <h2 className="mb-6 mt-20 font-display text-2xl font-semibold">More certificates</h2>
          <div className="mb-8 flex flex-wrap gap-2">
            {certificateFilters.map((name) => {
              const count =
                name === "All" ? rest.length : rest.filter((c) => c.category === name).length;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={filter === name}
                  onClick={() => setFilter(name)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    filter === name
                      ? "bg-foreground text-background"
                      : "glass text-foreground/80 hover:bg-foreground/10"
                  }`}
                >
                  {name} ({count})
                </button>
              );
            })}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((certificate) => (
              <CertificateCard
                key={`${certificate.title}-${certificate.issuer}`}
                certificate={certificate}
                onView={setSelectedDocument}
              />
            ))}
          </div>
        </div>
      </section>
      <DocumentViewer document={selectedDocument} onClose={() => setSelectedDocument(null)} />
    </PageShell>
  );
}

const projectFlows: Record<
  string,
  { label: string; icon?: LucideIcon; brand?: keyof typeof brandIcons }[]
> = {
  "workflow-ai-n8n": [
    { label: "Telegram", icon: Send },
    { label: "AI Agent", icon: Bot },
    { label: "Google Sheets", icon: FileSpreadsheet },
    { label: "Gmail", icon: Mail },
  ],
  "selenium-automation-testing": [
    { label: "Pytest", brand: "python" },
    { label: "Selenium", brand: "selenium" },
    { label: "LambdaTest", icon: Globe },
    { label: "Test results", icon: Check },
  ],
};

function ProjectVisual({ p }: { p: Project }) {
  if (p.image) {
    return (
      <img
        src={p.image}
        alt={p.title}
        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
    );
  }
  const flow = projectFlows[p.slug] ?? [];
  return (
    <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-cyan/20 via-violet/15 to-magenta/20 grid-bg">
      <div className="relative grid w-full grid-cols-4 px-3">
        <span className="absolute left-[14%] right-[14%] top-5 h-0.5 bg-foreground/30" />
        {flow.map((n) => (
          <span key={n.label} className="relative flex flex-col items-center gap-2 text-center">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-background text-cyan">
              {n.brand ? (
                <BrandIcon name={n.brand} className="h-5 w-5" />
              ) : (
                n.icon && <n.icon className="h-5 w-5" />
              )}
            </span>
            <span className="text-[13px] font-medium leading-tight text-foreground/85">
              {n.label}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

function BrowserFrame({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-elevated)]">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
      </div>
      {children}
    </div>
  );
}

function ProjectShowcase({ p, index, onOpen }: { p: Project; index: number; onOpen: () => void }) {
  return (
    <article className="group relative grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open case study: ${p.title}`}
        className={`relative block w-full text-left lg:col-span-7 ${index % 2 ? "lg:order-2" : ""}`}
      >
        <span className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-[image:var(--gradient-aurora)] opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-35" />
        <span className="relative block transition-transform duration-500 group-hover:-translate-y-1.5">
          <BrowserFrame>
            <span className="relative block aspect-[16/9] overflow-hidden">
              <ProjectVisual p={p} />
            </span>
          </BrowserFrame>
        </span>
      </button>
      <div className="lg:col-span-5">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="font-display text-5xl font-bold text-aurora">0{index + 1}</span>
          <span className="flex items-center gap-2">
            <p.icon className="h-4 w-4 text-cyan" /> {p.category}
          </span>
        </div>
        <h2 className="mt-4 font-display text-3xl font-bold leading-tight">{p.title}</h2>
        <p className="mt-4 leading-relaxed text-foreground/80">{p.desc}</p>
        {p.highlight && (
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-lime/10 px-4 py-2 text-sm font-semibold text-lime">
            <TrendingUp className="h-4 w-4" /> {p.highlight}
          </div>
        )}
        <div className="mt-5 text-sm text-muted-foreground">{p.tags.slice(0, 3).join(" · ")}</div>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-aurora)] px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-transform hover:scale-105"
          >
            <Eye className="h-4 w-4" /> Case Study
          </button>
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-foreground/10"
            >
              {projectLinkLabel(p)} <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const highlight = p.highlight;

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl glass-strong transition-all hover:-translate-y-2 hover:border-cyan/30 hover:shadow-[0_0_40px_-8px_rgb(122_167_255/0.35)]">
      <button onClick={onOpen} className="block w-full text-left">
        <div className="relative aspect-[16/10] overflow-hidden">
          <ProjectVisual p={p} />
          <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-3 py-1.5 text-[13px] font-medium">
            <p.icon className="h-3 w-3 text-cyan" /> {p.category}
          </div>
        </div>
        <div className="p-6">
          <h3 className="font-display text-xl font-semibold transition-colors group-hover:text-aurora">
            {p.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.desc}</p>
          {highlight && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-lime/10 px-3 py-1 text-[13px] font-semibold text-lime">
              <TrendingUp className="h-3.5 w-3.5" />
              {highlight}
            </div>
          )}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.tags.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-full bg-foreground/5 px-3 py-1 text-[13px] text-foreground/75"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </button>
      <div className="mt-auto flex flex-wrap items-center gap-2 px-6 pb-6">
        <button
          onClick={onOpen}
          className="inline-flex items-center gap-1.5 rounded-full bg-foreground/5 px-4 py-2 text-[13px] font-medium text-foreground/85 transition-colors hover:bg-foreground/10"
        >
          <Eye className="h-3 w-3" /> Case Study
        </button>
        {p.live && (
          <a
            href={p.live}
            target="_blank"
            rel="noreferrer"
            onClick={(e: MouseEvent<HTMLAnchorElement>) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[image:var(--gradient-aurora)] px-4 py-2 text-[13px] font-semibold text-neutral-950 shadow-[var(--shadow-glow-cyan)] transition-transform hover:scale-105"
          >
            {projectLinkLabel(p)} <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </div>
  );
}

function Projects({ onOpen }: { onOpen: (p: Project) => void }) {
  const featured = projects.find((p) => p.featured) ?? projects[0];

  if (!featured) return null;

  const featuredHighlight = featured.highlight;
  const selected = homeProjectSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));

  return (
    <section id="projects" className="relative px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="Selected Work"
          title="Best project & analytical showcase"
          desc="Selected projects in data analytics, business intelligence, and business analysis."
        />

        <Reveal>
          <div className="group relative overflow-hidden rounded-3xl glass-strong transition-all hover:border-cyan/30 hover:shadow-[0_0_50px_-10px_rgb(122_167_255/0.4)]">
            <div className="grid md:grid-cols-2">
              <button
                type="button"
                onClick={() => onOpen(featured)}
                className="relative block aspect-[16/11] overflow-hidden text-left md:aspect-auto"
              >
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </button>
              <div className="relative p-8 md:p-12">
                <div className="inline-flex items-center gap-2 rounded-full bg-cyan/10 px-3 py-1 text-[13px] font-medium text-cyan">
                  <Sparkles className="h-3 w-3" /> Best Project · Featured Case Study
                </div>
                <h3 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
                  {featured.title}
                </h3>
                <div className="mt-1 text-sm text-muted-foreground">{featured.category}</div>
                <p className="mt-4 text-foreground/80">{featured.desc}</p>
                {featuredHighlight && (
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-lime/10 px-3 py-1.5 text-sm font-semibold text-lime">
                    <TrendingUp className="h-4 w-4" />
                    {featuredHighlight}
                  </div>
                )}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    {
                      k: "01",
                      t: "Spatial Data",
                      d: "Maps, statistics, and regional summaries.",
                    },
                    {
                      k: "02",
                      t: "Business Insight",
                      d: "Faster reading of regional conditions.",
                    },
                    {
                      k: "03",
                      t: "Decision Support",
                      d: "Structured, interactive information.",
                    },
                  ].map((c) => (
                    <div key={c.k} className="rounded-xl bg-foreground/5 p-3">
                      <div className="font-mono text-[13px] text-cyan">{c.k}</div>
                      <div className="mt-1 text-sm font-semibold">{c.t}</div>
                      <div className="mt-1 text-[13px] text-muted-foreground">{c.d}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onOpen(featured)}
                    className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-foreground/10"
                  >
                    <Eye className="h-4 w-4" /> Open Case Study
                  </button>
                  {featured.live && (
                    <a
                      href={featured.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-aurora)] px-5 py-2.5 text-sm font-semibold text-neutral-950 shadow-[var(--shadow-glow-cyan)] transition-transform hover:scale-105"
                    >
                      {projectLinkLabel(featured)} <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div id="project-grid" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {selected.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06} className="h-full">
              <ProjectCard p={p} onOpen={() => onOpen(p)} />
            </Reveal>
          ))}
        </div>

        <SeeAllLink to="/projects">See all {projects.length} projects</SeeAllLink>
      </div>
    </section>
  );
}

export function ProjectsPage() {
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [group, setGroup] = useState<"All" | ProjectGroup>("All");
  const mainSlugs = ["webgis-yogyakarta", ...homeProjectSlugs];
  const main = projects.filter((p) => mainSlugs.includes(p.slug));
  const others = projects.filter((p) => !mainSlugs.includes(p.slug));

  return (
    <PageShell page="projects">
      <section className="relative px-6 pb-20 pt-36">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            as="h1"
            eyebrow="Projects"
            title="Projects & case studies"
            desc="Every project in data analytics, business intelligence, GIS, and digital products. Select Case Study to read the problem, approach, and results."
          />
          <div className="space-y-24">
            {main.map((p, i) => (
              <Reveal key={p.slug}>
                <ProjectShowcase p={p} index={i} onOpen={() => setOpenProject(p)} />
              </Reveal>
            ))}
          </div>
          <h2 className="mt-28 font-display text-3xl font-bold">More projects</h2>
          <div className="mb-8 mt-6 flex flex-wrap gap-2">
            {[{ name: "All" as const, icon: Sparkles }, ...projectGroups]
              .filter((g) => g.name === "All" || others.some((p) => p.group === g.name))
              .map((g) => (
                <button
                  key={g.name}
                  type="button"
                  aria-pressed={group === g.name}
                  onClick={() => setGroup(g.name)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    group === g.name
                      ? "bg-foreground text-background"
                      : "glass text-foreground/80 hover:bg-foreground/10"
                  }`}
                >
                  <g.icon className="h-4 w-4" /> {g.name}
                </button>
              ))}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {others
              .filter((p) => group === "All" || p.group === group)
              .map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setOpenProject(p)}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl glass-strong text-left transition-all hover:-translate-y-1 hover:border-cyan/30"
                >
                  <span className="relative block aspect-[16/11] w-full overflow-hidden border-b border-border">
                    <ProjectVisual p={p} />
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="font-display text-lg font-semibold leading-snug">
                      {p.title}
                    </span>
                    <span className="mt-1.5 text-sm text-muted-foreground">{p.category}</span>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-cyan">
                      Case Study{" "}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </span>
                </button>
              ))}
          </div>
        </div>
      </section>
      <ProjectModal
        project={openProject}
        open={!!openProject}
        onClose={() => setOpenProject(null)}
      />
    </PageShell>
  );
}

function BrandIcon({ name, className }: { name: keyof typeof brandIcons; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d={brandIcons[name]} />
    </svg>
  );
}

function ToolIcon({ tool, className }: { tool: Tool; className: string }) {
  if (tool.brand) return <BrandIcon name={tool.brand} className={className} />;
  return tool.icon ? <tool.icon className={className} strokeWidth={1.6} /> : null;
}

function Skills() {
  return (
    <section id="skills" className="relative px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="Skills"
          title="Tools & workflow"
          desc="The tools and steps that take raw data to a recommendation."
        />
        <Reveal>
          <ul className="grid divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0 md:py-12">
            {mainTools.map((tool) => (
              <li
                key={tool.name}
                className="flex items-center gap-6 py-7 md:block md:px-10 md:py-0 md:first:pl-0 md:last:pr-0"
              >
                <ToolIcon tool={tool} className="h-14 w-14 shrink-0 text-cyan md:h-16 md:w-16" />
                <div className="md:mt-6">
                  <h3 className="font-display text-2xl font-bold md:text-3xl">{tool.name}</h3>
                  <p className="mt-1 text-muted-foreground md:mt-2">{tool.use}</p>
                </div>
              </li>
            ))}
          </ul>
          <ul className="mt-10 grid grid-cols-3 gap-x-2 gap-y-8 lg:grid-cols-9">
            {otherTools.map((tool) => (
              <li key={tool.name} className="flex flex-col items-center gap-3 text-center">
                <ToolIcon tool={tool} className="h-8 w-8 text-foreground/70" />
                <span className="text-sm font-medium leading-snug">{tool.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <h3 className="mt-16 font-display text-2xl font-semibold">
            From raw data to recommendation
          </h3>
          <ol className="mt-8 grid lg:grid-cols-6">
            {workSteps.map((step, i) => (
              <li key={step.title} className="relative pb-7 pl-9 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-5">
                {i < workSteps.length - 1 && (
                  <span className="absolute bottom-0 left-2 top-2 w-px bg-border lg:bottom-auto lg:right-0 lg:h-px lg:w-auto" />
                )}
                <span className="absolute left-0 top-1 grid h-4 w-4 place-items-center rounded-full border border-cyan bg-background lg:static">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                </span>
                <span className="block font-semibold lg:mt-5">{step.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  {step.items.join(", ")}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const email = contactLinks.email.replace("mailto:", "").split("?")[0];
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const cards = [
    {
      label: "LinkedIn",
      value: "Jihan Nabilah Rahman",
      icon: Linkedin,
      href: contactLinks.linkedin,
    },
    { label: "GitHub", value: "@Jihanablh", icon: Github, href: contactLinks.github },
  ];
  return (
    <section id="contact" className="relative px-6 pb-20 pt-36 sm:pb-24 sm:pt-40">
      <div className="mx-auto max-w-6xl">
        <div className="relative">
          <img
            src="/bear-peek.webp"
            alt=""
            width={600}
            height={475}
            loading="lazy"
            className="absolute bottom-full right-8 w-[170px] sm:right-20 sm:w-[210px]"
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 shadow-[var(--shadow-elevated)] sm:p-14">
            <div className="relative grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-background/85 px-4 py-1.5 text-sm font-medium text-lime">
                  <span className="h-2 w-2 rounded-full bg-lime" /> Open to internships & jobs
                </div>
                <h2 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-[3.5rem]">
                  Got a data problem? <br />
                  <span className="text-aurora">Let's solve it together.</span>
                </h2>
                <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                  Open to opportunities in Data Analytics, Business Intelligence, and Business
                  Analysis.
                </p>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl border border-border bg-background/70 p-5">
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-aurora)] text-neutral-950">
                      <Mail className="h-6 w-6" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-muted-foreground">Email</span>
                      <span className="block break-all font-medium">{email}</span>
                    </span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      href={contactLinks.email}
                      className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[image:var(--gradient-aurora)] px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-transform hover:scale-[1.03]"
                    >
                      Send an email <ArrowRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex items-center gap-2 rounded-full glass px-4 py-2.5 text-sm font-medium transition-colors hover:bg-foreground/10"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-lime" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>
                {cards.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-border bg-background/70 p-5 transition-all hover:-translate-y-0.5 hover:border-cyan/40"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-foreground/10">
                      <c.icon className="h-6 w-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-muted-foreground">{c.label}</span>
                      <span className="block font-medium">{c.value}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-cyan" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <footer className="mt-12 flex flex-col items-center justify-between gap-3 text-[13px] text-muted-foreground sm:flex-row">
          <div>
            © {new Date().getFullYear()} Jihan Nabilah Rahman — Built with curiosity & data.
          </div>
          <div className="font-mono">v3.0 · Crafted in Jakarta</div>
        </footer>
      </div>
    </section>
  );
}

function PageShell({ page, children }: { page: PageId; children: ReactNode }) {
  const [theme, setTheme] = useTheme();

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Nav theme={theme} setTheme={setTheme} page={page} />
      {page === "home" && <Hero theme={theme} />}
      {children}
      <Contact />
    </main>
  );
}

export function HomePage() {
  const [openProject, setOpenProject] = useState<Project | null>(null);

  return (
    <PageShell page="home">
      <About />
      <Projects onOpen={setOpenProject} />
      <Skills />
      <ProjectModal
        project={openProject}
        open={!!openProject}
        onClose={() => setOpenProject(null)}
      />
    </PageShell>
  );
}
