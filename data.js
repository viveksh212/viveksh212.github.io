/* ============================================================================
   VIVEK SHARMA — FIRST-PERSON LEAD DATA ENGINEER PORTFOLIO DATA
   Modern, relevant technologies only (legacy >10yr tools removed).
   ============================================================================ */

export const LEADERSHIP_PILLARS = [
  {
    index: "01",
    title: "Engineering Standards & Patterns",
    text: "I define repeatable ingestion, transformation, and data modelling patterns so my teams ship reliable, testable pipelines faster with clear accountability.",
  },
  {
    index: "02",
    title: "Multi-Cloud Platform Delivery",
    text: "I design and deliver scalable, governed data platforms across GCP BigQuery, Snowflake, Azure Synapse, and AWS—taking solutions from concept through production.",
  },
  {
    index: "03",
    title: "Mentoring & Technical Leadership",
    text: "I lead data engineering and modelling squads, run engineering chapters to share best practices, and mentor engineers to raise the bar across delivery teams.",
  },
  {
    index: "04",
    title: "Governance & Regulatory Rigor",
    text: "I embed data quality, lineage, and traceability directly into pipelines to meet demanding regulatory and audit mandates including Open Banking, ESG, and CCR.",
  },
];

export const ROLES = [
   {
    id: "intelia-lead",
    title: "Senior Data Consultant",
    org: "intelia",
    period: "01/2026 – Present",
    location: "Melbourne",
    isCurrent: true,
    domains: ["leadership", "cloud", "modeling"],
    summary:
      "Working as a lead consultant at Insignia Pty Ltd",
    highlights: [
      "I lead the data modelling team designing and developing the bank's enterprise data model using Data Vault 2.0 principles."
    ],
    techs: ["Data Vault 2.0", "GCP BigQuery", "dataform", "SQL", "Metadata Management", "Data Lineage", "Technical Leadership"],
  },
  {
    id: "intelia-senior-consultant",
    title: "Senior Consultant",
    org: "Intelia",
    period: "01/2026 – Present",
    location: "Melbourne",
    isCurrent: true,
    domains: ["cloud", "modeling", "leadership"],
    summary:
      "I work as a senior data consultant building data pipelines and an information mart for an enterprise data model that shares registry data with multiple consumers.",
    highlights: [
      "I build Data Vault models and ETL pipelines with VaultSpeed, using BigQuery for data processing and storage.",
      "I enable downstream business teams to create their own self-service data pipelines using Dataform.",
    ],
    techs: ["VaultSpeed", "GCP BigQuery", "Dataform", "Data Vault 2.0", "SQL", "Data Modelling", "Self-Service Analytics"],
  },
  {
    id: "bendigo-lead",
    title: "Lead Data Modeler / Technical Lead – Contract",
    org: "Bendigo & Adelaide Bank",
    period: "03/2024 – 12/2025",
    location: "Melbourne",
    isCurrent: false,
    domains: ["leadership", "cloud", "modeling"],
    summary:
      "I led both the data modelling team and the data engineering team delivering the bank's modern enterprise data platform on GCP BigQuery.",
    highlights: [
      "I led the data modelling team designing and developing the bank's enterprise data model using Data Vault 2.0 principles.",
      "I established modelling guidelines and standards, streamlining our design and review process for consistency, efficiency, and accountability.",
      "I led the engineering team ingesting multiple source systems into our enterprise data platform on GCP BigQuery using dbt to build reusable patterns and pipelines.",
    ],
    techs: ["Data Vault 2.0", "GCP BigQuery", "dbt (Data Build Tool)", "SQL", "Metadata Management", "Data Lineage", "Technical Leadership"],
  },
  {
    id: "kpmg-manager",
    title: "Manager – Cloud Data Engineer",
    org: "KPMG",
    period: "01/2022 – 03/2024",
    location: "Melbourne",
    isCurrent: false,
    domains: ["leadership", "cloud", "governance"],
    summary:
      "I led cloud data engineering engagements across government, banking, insurance, and retail—delivering governed Azure event-driven architectures and Snowflake platforms.",
    highlights: [
      "I designed and implemented an event-driven data architecture in Azure enabling a government organization to enforce data governance rules on ESG submissions under the Net Zero Program.",
      "I designed and developed data models and pipelines using Snowflake for multiple banking and insurance clients.",
      "For a retail conglomerate, I collaborated across business divisions to design a data warehouse and build pipelines for a firmwide group assurance platform supporting audit reporting.",
    ],
    techs: ["Azure Data Factory (ADF)", "Azure Functions", "Azure Synapse Analytics", "Snowflake", "Data Quality", "ESG / Net Zero Governance", "Stakeholder Management"],
  },
  {
    id: "bendigo-cloud",
    title: "Cloud Data Engineer",
    org: "Bank of Bendigo and Adelaide",
    period: "10/2019 – 12/2021",
    location: "Melbourne",
    isCurrent: false,
    domains: ["cloud", "governance"],
    summary:
      "I engineered distributed cloud big-data pipelines, Python ETL, and CI/CD automation on AWS to deliver the bank's Open Banking compliance platform.",
    highlights: [
      "I built big-data analytical processing using Apache PySpark on distributed AWS EMR clusters for our Open Banking compliance project.",
      "I developed Python ETL pipelines moving data from legacy systems into our Open Banking cloud database in AWS RDS (PostgreSQL).",
      "I worked across AWS S3, Lambda, Systems Manager, CloudWatch, Secrets Manager, and RDS (PostgreSQL) with security and observability baked in.",
      "I implemented CI/CD in GitLab to automate development, build, and production deployments.",
    ],
    techs: ["Apache PySpark", "AWS EMR", "Python", "AWS RDS (PostgreSQL)", "Amazon S3", "AWS Lambda", "GitLab CI/CD", "AWS Secrets Manager", "AWS CloudWatch", "Open Banking (CDR)"],
  },
  {
    id: "bendigo-dwh",
    title: "Data Warehouse Developer",
    org: "Bank of Bendigo and Adelaide",
    period: "10/2013 – 10/2019",
    location: "Melbourne",
    isCurrent: false,
    domains: ["leadership", "governance", "modeling"],
    summary:
      "Over six years, I partnered with stakeholders across the bank to deliver high-trust regulatory reporting, CI/CD release discipline, and cross-squad engineering leadership.",
    highlights: [
      "I designed and developed our reporting solution for Comprehensive Credit Reporting (CCR), uncovering core system data issues and partnering with cross-functional teams to remediate them.",
      "I designed and implemented analytical compliance solutions for the bank's regulatory obligations, translating requirements into reliable data models and process specifications.",
      "I planned project builds and releases using continuous integration and delivery practices.",
      "I ran a monthly development chapter across delivery squads to share engineering best practices and drive continuous improvement.",
    ],
    techs: ["SQL", "Data Quality", "Performance Tuning", "Technical Leadership", "Agile Delivery", "Stakeholder Management", "Comprehensive Credit Reporting (CCR)"],
  },
];

export const EARLIER_ROLES = [
  {
    org: "See More Data (Client: CUB)",
    role: "BI Technical Specialist · 05/2013 – 10/2013 · Melbourne",
    summary: "Led analytical reporting delivery and configured cloud storage and DevOps workflows for an AWS billing analytics solution.",
  },
  {
    org: "Royal Bank of Scotland",
    role: "Software Designer · 06/2009 – 02/2013 · Gurgaon, India",
    summary: "Built core banking data warehouse structures, tuned SQL and ETL performance, supported production analytics, and contributed to a major database upgrade.",
  },
  {
    org: "Hewitt Associates",
    role: "Senior Software Engineer · 07/2006 – 05/2009 · Gurgaon, India",
    summary: "Led ETL and reporting migrations as acting team lead while managing mission-critical overnight batch production support.",
  },
];

export const SELECTED_IMPACT = [
  {
    domain: "Banking · GCP & dbt",
    title: "Enterprise Data Vault 2.0 & Ingestion Standards",
    description:
      "At Bendigo & Adelaide Bank, I led modelling and engineering teams to standardize Data Vault 2.0 enterprise modelling and ingest multiple source systems into GCP BigQuery using reusable dbt patterns.",
    tags: ["GCP BigQuery", "dbt", "Data Vault 2.0"],
  },
  {
    domain: "Government · Azure Governance",
    title: "Event-Driven ESG Data Governance",
    description:
      "At KPMG, I designed and built an event-driven Azure architecture that automatically applies data governance rules to Net Zero ESG submissions—improving consistency and audit traceability.",
    tags: ["Azure Functions", "ADF", "Data Quality"],
  },
  {
    domain: "Banking · AWS Big Data",
    title: "Open Banking Compliance Platform",
    description:
      "I engineered distributed Apache PySpark workloads on AWS EMR, Python ETL to RDS PostgreSQL, and automated GitLab CI/CD pipelines to deliver regulatory Open Banking compliance.",
    tags: ["PySpark", "AWS EMR", "GitLab CI/CD"],
  },
  {
    domain: "Retail & Financial Services · Snowflake",
    title: "Group Assurance & Client Data Platforms",
    description:
      "I partnered with stakeholders across divisions of a retail conglomerate and multiple banking/insurance clients to deliver governed Snowflake data warehouses built for audit and analytical reporting.",
    tags: ["Snowflake", "Data Modelling", "Stakeholder Leadership"],
  },
];

export const SKILL_CATEGORIES = [
  { id: "all",        label: "All Skills" },
  { id: "cloud",      label: "Cloud Platforms" },
  { id: "eng",        label: "Data Engineering" },
  { id: "modeling",   label: "Modelling & Governance" },
  { id: "code",       label: "Languages & Tuning" },
  { id: "bi-ops",     label: "BI, Cloud Ops & CI/CD" },
  { id: "leadership", label: "Leadership" },
];

export const SKILLS = [
  // Cloud Platforms
  {
    name: "GCP BigQuery",
    cat: "cloud",
    catLabel: "Cloud Platform",
    short: "Serverless enterprise data warehouse with partitioning, clustering, and MPP SQL.",
    detail:
      "I use GCP BigQuery for processing and storage in my current registry data engagement, and previously used it as the enterprise warehouse at Bendigo & Adelaide Bank.",
    focus: ["Serverless MPP SQL", "Partitioning & Clustering", "Cost & Slot Governance"],
    usedIn: ["Intelia (2026–Present)", "Bendigo & Adelaide Bank (2024–2025)"],
  },
  {
    name: "Snowflake",
    cat: "cloud",
    catLabel: "Cloud Platform",
    short: "Cloud data platform with isolated virtual warehouses, Time Travel, and RBAC.",
    detail:
      "As a SnowPro Core certified engineer, I design Snowflake data models and pipelines that isolate ingestion and BI compute via virtual warehouses while enforcing fine-grained governance.",
    focus: ["Virtual Warehouses", "Zero-Copy Cloning & Time Travel", "RBAC Governance"],
    usedIn: ["KPMG (2022–2024)", "SnowPro Core Certified"],
  },
  {
    name: "Azure Synapse Analytics",
    cat: "cloud",
    catLabel: "Cloud Platform",
    short: "Unified Azure SQL warehousing, Spark, and enterprise analytics workspace.",
    detail:
      "I work with Azure Synapse to integrate governed analytical warehousing with Azure Data Factory and serverless event-driven pipelines.",
    focus: ["SQL Pools", "Lakehouse Integration", "Governed Security"],
    usedIn: ["KPMG (2022–2024)", "Core Competency"],
  },
  {
    name: "AWS RDS (PostgreSQL)",
    cat: "cloud",
    catLabel: "Cloud Database",
    short: "Managed PostgreSQL serving low-latency, API-ready Open Banking workloads.",
    detail:
      "I built Python ETL pipelines loading curated banking datasets into AWS RDS (PostgreSQL) to power reliable, auditable Open Banking compliance services.",
    focus: ["Managed HA PostgreSQL", "Indexing & Query Tuning", "Secrets Integration"],
    usedIn: ["Bank of Bendigo and Adelaide (2019–2021)"],
  },
  {
    name: "Amazon S3",
    cat: "cloud",
    catLabel: "Cloud Storage",
    short: "Durable cloud object storage backing lake zones and distributed Spark compute.",
    detail:
      "I use S3 as the durable landing and staging layer for event-driven Lambda workflows and transient AWS EMR PySpark processing.",
    focus: ["Raw / Curated Zones", "Event Triggers", "Encryption & Lifecycle"],
    usedIn: ["Bank of Bendigo and Adelaide (2019–2021)", "See More Data (2013)"],
  },

  // Data Engineering
  {
    name: "dbt (Data Build Tool)",
    cat: "eng",
    catLabel: "Data Engineering",
    short: "Modular SQL transformations, reusable macros, automated testing, and lineage.",
    detail:
      "I led engineering teams using dbt on GCP BigQuery to standardize transformation patterns, automate data quality tests, version-control SQL, and generate live lineage documentation.",
    focus: ["Reusable Jinja Patterns", "Incremental Models", "Automated Tests & Docs"],
    usedIn: ["Bendigo & Adelaide Bank (2024–2025)"],
  },
  {
    name: "Dataform",
    cat: "eng",
    catLabel: "Data Engineering",
    short: "SQL-based data transformation workflows and self-service pipeline development.",
    detail:
      "I use Dataform to help downstream business teams build and manage their own self-service data pipelines in BigQuery.",
    focus: ["SQL Transformations", "Self-Service Pipelines", "BigQuery Workflows"],
    usedIn: ["Intelia (2026–Present)"],
  },
  {
    name: "VaultSpeed",
    cat: "modeling",
    catLabel: "Data Modelling",
    short: "Data Vault modelling and ETL automation for enterprise data platforms.",
    detail:
      "I use VaultSpeed for Data Vault modelling and ETL as part of an enterprise data model and information mart that shares registry data with multiple consumers.",
    focus: ["Data Vault Modelling", "ETL Automation", "Enterprise Data Models"],
    usedIn: ["Intelia (2026–Present)"],
  },
  {
    name: "Apache PySpark",
    cat: "eng",
    catLabel: "Distributed Compute",
    short: "Distributed Python big-data processing for high-volume compliance analytics.",
    detail:
      "I build Apache PySpark applications for scalable batch analytical processing, optimizing partitioning and dataframe transformations on distributed AWS EMR clusters.",
    focus: ["DataFrame API", "Partition & Shuffle Tuning", "Distributed Aggregations"],
    usedIn: ["Bank of Bendigo and Adelaide (2019–2021)"],
  },
  {
    name: "AWS EMR",
    cat: "eng",
    catLabel: "Cloud Compute",
    short: "Managed Apache Spark cluster execution for scalable cloud batch processing.",
    detail:
      "I run distributed PySpark workloads on AWS EMR, separating ephemeral cluster compute from S3 storage for reliable, cost-aware big-data processing.",
    focus: ["Transient Spark Clusters", "S3-Backed Storage", "Step Automation"],
    usedIn: ["Bank of Bendigo and Adelaide (2019–2021)"],
  },
  {
    name: "Azure Data Factory (ADF)",
    cat: "eng",
    catLabel: "Orchestration",
    short: "Metadata-driven cloud ingestion and event-triggered pipeline orchestration.",
    detail:
      "I design ADF pipelines that coordinate event-driven ingestion, schema checks, and serverless rule evaluation across Azure data platforms.",
    focus: ["Metadata-Driven Ingestion", "Event Triggers", "Hybrid Connectivity"],
    usedIn: ["KPMG (2022–2024)", "Core Competency"],
  },
  {
    name: "Azure Functions",
    cat: "eng",
    catLabel: "Serverless",
    short: "Event-driven serverless compute enforcing automated data governance rules.",
    detail:
      "I use Azure Functions to execute validation and governance logic automatically as ESG data submissions arrive, enabling consistent rule enforcement at scale.",
    focus: ["Event-Driven Triggers", "Rule Validation", "Serverless Scaling"],
    usedIn: ["KPMG (2022–2024)", "Core Competency"],
  },
  {
    name: "AWS Lambda",
    cat: "eng",
    catLabel: "Serverless",
    short: "Lightweight serverless functions powering event triggers and pipeline glue.",
    detail:
      "I leverage AWS Lambda for event-driven automation, orchestration steps, and clean integration with S3, CloudWatch, and Secrets Manager.",
    focus: ["Event Triggers", "IAM Least Privilege", "Operational Automation"],
    usedIn: ["Bank of Bendigo and Adelaide (2019–2021)", "Core Competency"],
  },
  {
    name: "GCP Dataflow",
    cat: "eng",
    catLabel: "Stream & Batch",
    short: "Managed Apache Beam execution for autoscaling batch and streaming pipelines.",
    detail:
      "Part of my GCP engineering toolkit for unified batch and streaming data ingestion feeding BigQuery enterprise platforms.",
    focus: ["Unified Batch & Stream", "Worker Autoscaling", "BigQuery Integration"],
    usedIn: ["Core Competency / Cloud Data Engineering"],
  },

  // Modelling & Governance
  {
    name: "Data Vault 2.0",
    cat: "modeling",
    catLabel: "Data Modelling",
    short: "Agile, auditable enterprise data modelling with Hubs, Links, and Satellites.",
    detail:
      "I am Data Vault 2.0 certified and previously led the enterprise modelling team at Bendigo & Adelaide Bank—setting standards for hash keys, insert-only history, parallel loading, and auditability.",
    focus: ["Hubs, Links & Satellites", "Modelling Standards", "Audit-Ready History"],
    usedIn: ["Bendigo & Adelaide Bank (2024–2025)", "DV2.0 Certified"],
  },
  {
    name: "Metadata Management",
    cat: "modeling",
    catLabel: "Governance",
    short: "Centralized definitions, ownership, schema standards, and discoverability.",
    detail:
      "I build metadata discipline into platforms so business definitions, technical schemas, and stewardship responsibilities remain transparent and maintainable.",
    focus: ["Data Dictionaries", "Schema Governance", "Clear Ownership"],
    usedIn: ["Bendigo & Adelaide Bank (2024–2025)", "Core Competency"],
  },
  {
    name: "Data Lineage",
    cat: "modeling",
    catLabel: "Governance",
    short: "End-to-end traceability from source system through transformation to reporting.",
    detail:
      "I enforce clear lineage across ingestion and dbt models so teams can assess change impact safely and satisfy strict banking and audit reviews.",
    focus: ["Impact Analysis", "Automated DAG Lineage", "Regulatory Traceability"],
    usedIn: ["Bendigo & Adelaide Bank (2024–2025)", "KPMG (2022–2024)"],
  },
  {
    name: "Data Quality",
    cat: "modeling",
    catLabel: "Governance",
    short: "Automated validation rules, reconciliation checks, and exception tracking.",
    detail:
      "I embed quality gates directly into pipelines—preventing silent data issues from reaching regulators, auditors, or executive dashboards.",
    focus: ["Validation Rules", "Reconciliation Controls", "Automated Testing"],
    usedIn: ["Bendigo & Adelaide Bank", "KPMG (2022–2024)"],
  },
  {
    name: "Open Banking (CDR)",
    cat: "modeling",
    catLabel: "Compliance",
    short: "Consumer Data Right pipelines delivering secure, reliable regulatory data.",
    detail:
      "I delivered distributed PySpark processing and cloud PostgreSQL pipelines underpinning Open Banking regulatory compliance for Bendigo & Adelaide Bank.",
    focus: ["API-Ready Data", "Audit Accuracy", "Security Controls"],
    usedIn: ["Bank of Bendigo and Adelaide (2019–2021)"],
  },
  {
    name: "ESG / Net Zero Governance",
    cat: "modeling",
    catLabel: "Compliance",
    short: "Event-driven validation and governance rules for government ESG reporting.",
    detail:
      "I architected Azure event-driven governance enabling consistent, auditable ESG data submissions across programs under the Net Zero initiative.",
    focus: ["Submission Rules", "Audit Traceability", "Program Consistency"],
    usedIn: ["KPMG (2022–2024)"],
  },
  {
    name: "Comprehensive Credit Reporting (CCR)",
    cat: "modeling",
    catLabel: "Compliance",
    short: "Banking credit reporting delivery and upstream core data remediation.",
    detail:
      "I designed and delivered the bank's CCR compliance reporting solution, proactively identifying core system issues and collaborating across teams to fix them.",
    focus: ["Issue Detection", "Cross-Team Remediation", "Regulatory Accuracy"],
    usedIn: ["Bank of Bendigo and Adelaide (2013–2019)"],
  },

  // Languages & Tuning
  {
    name: "Python",
    cat: "code",
    catLabel: "Language",
    short: "Core language for cloud ETL, automation, data validation, and PySpark.",
    detail:
      "I write modular, maintainable Python for cloud ingestion, legacy-to-RDS PostgreSQL ETL, validation logic, and distributed PySpark workloads.",
    focus: ["ETL Automation", "PySpark Processing", "Cloud SDK Integration"],
    usedIn: ["Bank of Bendigo and Adelaide (2019–2021)", "Core Competency"],
  },
  {
    name: "SQL",
    cat: "code",
    catLabel: "Language",
    short: "Advanced analytical SQL across BigQuery, Snowflake, Synapse, and PostgreSQL.",
    detail:
      "Deep mastery of modern ANSI SQL—CTEs, window functions, set-based transformations, dbt patterns, and cross-warehouse optimization.",
    focus: ["Window Functions & CTEs", "Set-Based ELT", "Query Optimization"],
    usedIn: ["All Roles (2006–Present)"],
  },
  {
    name: "Shell Scripting",
    cat: "code",
    catLabel: "Automation",
    short: "Command-line scripting for automation, file handling, and CI/CD utilities.",
    detail:
      "I use shell scripting for lightweight operational automation, pipeline wrappers, validation checks, and environment tasks.",
    focus: ["Batch Automation", "File Checks", "CI/CD Helpers"],
    usedIn: ["Core Competency"],
  },
  {
    name: "Performance Tuning",
    cat: "code",
    catLabel: "Optimization",
    short: "Optimizing SQL queries, distributed jobs, and warehouse compute efficiency.",
    detail:
      "I diagnose bottlenecks via execution plans, partitioning, clustering, join strategies, and warehouse sizing to meet SLAs while controlling cloud spend.",
    focus: ["Execution Plans", "Partition & Cluster Keys", "Cloud Cost Control"],
    usedIn: ["All Senior & Cloud Roles"],
  },

  // BI, Cloud Ops & CI/CD
  {
    name: "GitLab CI/CD",
    cat: "bi-ops",
    catLabel: "CI/CD",
    short: "Automated build, test, and production deployment pipelines for data platforms.",
    detail:
      "I implemented GitLab CI/CD pipelines to replace manual releases with repeatable, automated promotion from development through production.",
    focus: ["Automated Testing", "Release Gates", "Consistent Deployments"],
    usedIn: ["Bank of Bendigo and Adelaide (2019–2021)", "2013–2019 Releases"],
  },
  {
    name: "AWS Secrets Manager",
    cat: "bi-ops",
    catLabel: "Cloud Security",
    short: "Secure runtime secret retrieval and credential rotation with zero hardcoding.",
    detail:
      "Used on Open Banking AWS pipelines to eliminate hardcoded credentials and protect database access via IAM-scoped secret retrieval.",
    focus: ["Secret Rotation", "Zero Hardcoded Keys", "IAM Security"],
    usedIn: ["Bank of Bendigo and Adelaide (2019–2021)"],
  },
  {
    name: "AWS Systems Manager",
    cat: "bi-ops",
    catLabel: "Cloud Ops",
    short: "Centralized configuration and parameter management across environments.",
    detail:
      "I use Systems Manager to externalize environment parameters cleanly so the same pipeline artifacts promote smoothly from dev to production.",
    focus: ["Parameter Store", "Multi-Env Config", "Operational Control"],
    usedIn: ["Bank of Bendigo and Adelaide (2019–2021)"],
  },
  {
    name: "AWS CloudWatch",
    cat: "bi-ops",
    catLabel: "Observability",
    short: "Centralized logs, pipeline metrics, and proactive alerting for AWS workloads.",
    detail:
      "I configure CloudWatch logging, metrics, and alarms across PySpark, Lambda, and ETL jobs so teams catch issues quickly and protect SLAs.",
    focus: ["Log Aggregation", "SLA Alerting", "Pipeline Monitoring"],
    usedIn: ["Bank of Bendigo and Adelaide (2019–2021)"],
  },
  {
    name: "Power BI",
    cat: "bi-ops",
    catLabel: "Analytics & BI",
    short: "Semantic data models, governed KPIs, and interactive executive dashboards.",
    detail:
      "I design warehouse serving layers aligned with Power BI semantic models so stakeholders get fast, trustworthy, self-service reporting.",
    focus: ["Star Schema Serving", "Governed Metrics", "Executive Reporting"],
    usedIn: ["Core Competency / BI & Analytics"],
  },
  {
    name: "QlikSense",
    cat: "bi-ops",
    catLabel: "Analytics & BI",
    short: "Modern associative self-service analytics and dashboard troubleshooting.",
    detail:
      "Hands-on experience supporting and troubleshooting modern QlikSense analytics applications and their underlying data models.",
    focus: ["Associative Models", "Data Model Tuning", "Issue Resolution"],
    usedIn: ["Core Competency / Analytics"],
  },

  // Leadership
  {
    name: "Technical Leadership",
    cat: "leadership",
    catLabel: "Leadership",
    short: "Leading data engineering & modelling squads from design through production.",
    detail:
      "I balance hands-on technical guidance with team enablement—setting clear standards, mentoring engineers, running monthly dev chapters, and driving accountability.",
    focus: ["Team Mentoring", "Standards & Best Practices", "Cross-Squad Chapters"],
    usedIn: ["Bendigo & Adelaide Bank (2024–2025)", "KPMG (2022–2024)"],
  },
  {
    name: "Agile Delivery",
    cat: "leadership",
    catLabel: "Delivery",
    short: "Iterative, predictable cloud data delivery aligned with business priorities.",
    detail:
      "Experienced running agile delivery ceremonies, backlog prioritization, incremental CI/CD releases, and pragmatic scoping across banking and consulting.",
    focus: ["Incremental Delivery", "CI/CD Releases", "Quality Accountability"],
    usedIn: ["Bendigo & Adelaide Bank", "KPMG"],
  },
  {
    name: "Stakeholder Management",
    cat: "leadership",
    catLabel: "Leadership",
    short: "Bridging executive, regulatory, audit, and engineering stakeholders clearly.",
    detail:
      "I translate ambiguous business and compliance goals into pragmatic engineering plans, keeping divisions and cross-functional teams aligned from kickoff to go-live.",
    focus: ["Executive Communication", "Cross-Division Alignment", "Requirements Framing"],
    usedIn: ["Bendigo & Adelaide Bank", "KPMG (2022–2024)"],
  },
];

export const CERTIFICATIONS = [
  {
    issuer: "Data Vault Certified",
    title: "Data Vault DV2.0 Certified",
    desc: "Enterprise data modelling methodology covering Hubs, Links, Satellites, standards, and auditable delivery.",
    badge: "Verified Credential",
  },
  {
    issuer: "Snowflake",
    title: "SnowPro Core Certified",
    desc: "Core cloud data platform architecture, virtual warehouses, data loading, security, RBAC, and optimization.",
    badge: "Verified Credential",
  },
  {
    issuer: "Oracle (Earlier Foundation)",
    title: "Oracle Certified Professional",
    desc: "Delhi, India · Relational database fundamentals, SQL mastery, and performance tuning discipline.",
    badge: "Foundational Credential",
  },
];
