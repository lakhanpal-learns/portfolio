export type Category = 'Data Engineering' | 'Analytics & BI' | 'Quant & ML';

export type CoverTone = 'sage' | 'sand' | 'clay' | 'grey' | 'mist' | 'oat';

export type ArtVariant =
  | 'uber'
  | 'fintech'
  | 'cdc'
  | 'stock'
  | 'supply'
  | 'jpm'
  | 'vrinda'
  | 'jobs'
  | 'nifty';

export type ProjectSlug =
  | 'uber-data-engineering-platform'
  | 'digital-payments-fraud-analytics'
  | 'banking-cdc-pipeline'
  | 'stock-market-pipeline'
  | 'supply-chain-intelligence'
  | 'jpmorgan-quant-research'
  | 'vrinda-store-sales'
  | 'global-ds-job-tracker'
  | 'nifty-50-dashboard';

export interface ApproachStep {
  title: string;
  detail: string;
}

export interface StackGroup {
  group: string;
  items: string[];
}

export interface Project {
  slug: ProjectSlug;
  index: string;
  title: string;
  category: Category;
  categoryLabel: string;
  cover: CoverTone;
  art: ArtVariant;
  featured: boolean;
  flagship?: boolean;
  type: string;
  status: string;
  summary: string;
  tagline: string;
  repo: string;
  demo?: string;
  tags: string[];
  overview: string[];
  problem: string[];
  approach: ApproachStep[];
  highlights: string[];
  stack: StackGroup[];
  learnings: string[];
  limitations?: string[];
  pullQuote?: string;
}

const GH = 'https://github.com/lakhanpal-learns';

export const categories: Array<'All' | Category> = [
  'All',
  'Data Engineering',
  'Analytics & BI',
  'Quant & ML',
];

export const projects: Project[] = [
  // ─────────────────────────────────────────────────────────── 01 · BANKING CDC (FLAGSHIP)
  {
    slug: 'banking-cdc-pipeline',
    index: '01',
    title: 'End-to-End Banking Data Pipeline',
    category: 'Data Engineering',
    categoryLabel: 'Streaming · CDC',
    cover: 'grey',
    art: 'cdc',
    featured: true,
    flagship: true,
    type: 'Flagship · Change Data Capture',
    status: 'Completed',
    summary:
      'Change Data Capture pipeline streaming PostgreSQL changes through Debezium and Kafka into MinIO object storage — fully containerized.',
    tagline: 'Every change captured, every event stored.',
    repo: `${GH}/End-to-End-Banking-Data-Engineering`,
    tags: ['Debezium', 'Kafka', 'MinIO', 'Docker Compose'],
    overview: [
      'A containerized Change Data Capture (CDC) pipeline built for banking transaction data. Debezium watches a PostgreSQL database, streams every insert, update and delete into Apache Kafka topics, and a consumer writes the resulting data to MinIO object storage.',
      'Docker Compose defines the whole stack — database, connector, broker and object store — so the project can be reproduced and run with one command.',
    ],
    problem: [
      'Banking systems cannot rely on nightly batch extracts alone: analysts and downstream services need a continuous record of what changed. A CDC flow avoids heavy polling queries and keeps a full history of changes as they happen.',
    ],
    approach: [
      {
        title: 'PostgreSQL as the source',
        detail: 'Banking transaction tables live in PostgreSQL, configured to emit changes for logical replication.',
      },
      {
        title: 'Debezium captures changes',
        detail: 'The Debezium PostgreSQL connector watches the write-ahead log and turns row-level changes into events.',
      },
      {
        title: 'Kafka transports the stream',
        detail: 'Captured events are published to Apache Kafka topics, decoupling producers from consumers.',
      },
      {
        title: 'MinIO as object storage',
        detail: 'The event stream is written into MinIO buckets as durable, replayable object storage.',
      },
      {
        title: 'Docker Compose for everything',
        detail: 'Compose files configure and run PostgreSQL, Kafka, Debezium and MinIO together as one reproducible stack.',
      },
    ],
    highlights: [
      'True CDC: insert, update and delete events are captured from PostgreSQL, not just periodic snapshots.',
      'Debezium + Kafka decouple the core banking database from downstream consumers.',
      'MinIO object storage gives the pipeline a durable, replayable landing zone.',
      'Fully containerized with Docker Compose for reproducible local runs.',
    ],
    stack: [
      { group: 'Source', items: ['PostgreSQL'] },
      { group: 'CDC & Streaming', items: ['Debezium', 'Apache Kafka'] },
      { group: 'Storage & Ops', items: ['MinIO', 'Docker Compose'] },
    ],
    learnings: [
      'How logical replication and the write-ahead log power Debezium connectors.',
      'How Kafka topics buffer and decouple change events between systems.',
      'How containerized local infrastructure mirrors cloud services like object storage.',
    ],
    limitations: [
      'Local Docker-based learning project; a production deployment would add a schema registry, monitoring and managed services.',
    ],
    pullQuote: 'Every change captured, every event stored — real-time banking data at rest.',
  },

  // ─────────────────────────────────────────────────────────── 02 · UBER
  {
    slug: 'uber-data-engineering-platform',
    index: '02',
    title: 'Uber Data Engineering Platform',
    category: 'Data Engineering',
    categoryLabel: 'Cloud Data Engineering',
    cover: 'sand',
    art: 'uber',
    featured: true,
    type: 'Cloud Data Engineering',
    status: 'Completed',
    summary:
      'Cloud-native ride analytics pipeline on Azure — batch and streaming ingestion organised into a Medallion Architecture with Delta Lake.',
    tagline: 'Ride data at scale, from raw events to analytics.',
    repo: `${GH}/uber-data-engineering-platform`,
    tags: ['Azure Data Factory', 'Databricks', 'PySpark', 'Delta Lake'],
    overview: [
      'A cloud data engineering pipeline that processes ride-related data for an Uber-style platform using Azure services and distributed processing with PySpark.',
      'Both batch and streaming paths land in Azure Data Lake Storage Gen2, where Databricks notebooks and Delta Lake organise the data into Medallion layers for downstream analytics.',
    ],
    problem: [
      'Ride platforms generate high-volume batch extracts and live event streams that need one consistent, query-ready home. The goal was to practise the real pattern: scalable ingestion, reliable transformation, and curated layers that analysts and ML teams can trust.',
    ],
    approach: [
      {
        title: 'Ingest batch with Azure Data Factory',
        detail: 'Azure Data Factory orchestrates batch ingestion of ride datasets into Azure Data Lake Storage Gen2.',
      },
      {
        title: 'Stream events with Azure Event Hubs',
        detail: 'Ride event streams are captured through Azure Event Hubs alongside the batch workloads.',
      },
      {
        title: 'Transform with PySpark on Databricks',
        detail: 'Databricks notebooks run PySpark transformations to clean, join and shape ride data at scale.',
      },
      {
        title: 'Manage with Delta Lake',
        detail: 'Delta Lake tables provide ACID transactions and schema enforcement over the data lake.',
      },
      {
        title: 'Organise with Medallion Architecture',
        detail: 'Data is refined from Bronze to Silver to Gold so each layer serves a clear purpose for downstream analytics.',
      },
    ],
    highlights: [
      'Batch + streaming ingestion in one architecture: Azure Data Factory and Azure Event Hubs.',
      'PySpark transformation jobs on Azure Databricks.',
      'Delta Lake for reliable, ACID-managed tables on ADLS Gen2.',
      'Medallion (Bronze → Silver → Gold) layering for downstream analytics.',
    ],
    stack: [
      { group: 'Ingestion', items: ['Azure Data Factory', 'Azure Event Hubs'] },
      { group: 'Storage', items: ['ADLS Gen2', 'Delta Lake'] },
      { group: 'Processing', items: ['Azure Databricks', 'PySpark', 'Notebooks'] },
    ],
    learnings: [
      'How batch and streaming ingestion converge in a lakehouse pattern.',
      'Why Delta Lake transactions matter for dependable pipelines.',
      'How Bronze, Silver and Gold layers divide raw storage from business-ready tables.',
    ],
    limitations: [
      'Self-directed learning project; the dataset and scale are representative rather than a production Uber workload.',
    ],
  },

  // ─────────────────────────────────────────────────────────── 03 · DIGITAL PAYMENTS
  {
    slug: 'digital-payments-fraud-analytics',
    index: '03',
    title: 'Digital Payments & Fraud Risk Analytics',
    category: 'Analytics & BI',
    categoryLabel: 'Analytics & Business Intelligence',
    cover: 'clay',
    art: 'fintech',
    featured: true,
    type: 'FinTech Analytics',
    status: 'Completed',
    summary:
      'End-to-end FinTech analytics system turning synthetic payment transactions into fraud, failure and merchant-performance dashboards.',
    tagline: '100,000+ payments, turned into decisions.',
    repo: `${GH}/digital-payments-fraud-risk-analytics-system`,
    tags: ['Python', 'PostgreSQL', 'SQL', 'Power BI', 'DAX'],
    overview: [
      'An end-to-end analytics system for digital payments. A Python generator produces synthetic payment transactions, which are loaded into PostgreSQL and analysed with SQL; the results feed a set of interactive Power BI dashboards built with DAX.',
      'The analysis spans payment performance, fraud trends, merchant performance and customer transaction behaviour, measured against business KPIs.',
    ],
    problem: [
      'A payments business needs to see where money leaks: failed payments, fraud exposure, slow processing and uneven merchant performance. Raw transaction tables do not answer those questions directly — they need modelling, SQL analysis and dashboards that put the right KPIs in front of the right people.',
    ],
    approach: [
      {
        title: 'Generate realistic transactions',
        detail: 'A Python data generator creates 100,000+ synthetic digital payment transactions with fraud-relevant patterns.',
      },
      {
        title: 'Store in PostgreSQL',
        detail: 'Transactions are loaded into PostgreSQL as the analytics database.',
      },
      {
        title: 'Analyse with SQL',
        detail:
          'SQL queries evaluate payment performance, fraud trends, merchant performance and customer transaction behaviour using business KPIs.',
      },
      {
        title: 'Model KPIs in DAX',
        detail: 'DAX measures calculate transaction volume, payment success rate, fraud exposure, latency and merchant revenues.',
      },
      {
        title: 'Build 4 Power BI dashboards',
        detail: 'Four interactive dashboards present payment operations, fraud risk and merchant insights for decision-makers.',
      },
    ],
    highlights: [
      '100,000+ synthetic digital payment transactions stored and analysed in PostgreSQL.',
      '4 interactive Power BI dashboards with DAX for transaction volume, payment success rate, fraud exposure, latency and merchant revenues.',
      'SQL analysis across payment performance, fraud trends, merchant performance and customer behaviour.',
      'Insights surfaced: dominant payment methods, fraud-prone regions, payment failures and high-value merchants.',
    ],
    stack: [
      { group: 'Data generation', items: ['Python', 'Pandas', 'NumPy'] },
      { group: 'Storage & analysis', items: ['PostgreSQL', 'SQL'] },
      { group: 'Business intelligence', items: ['Power BI', 'DAX'] },
    ],
    learnings: [
      'How to translate business questions into KPI definitions and then into SQL and DAX measures.',
      'Why fraud, failure and merchant performance should be read together — one dashboard rarely tells the whole story.',
      'How synthetic data lets you practise a full analytics workflow without privacy constraints.',
    ],
    limitations: [
      'The transaction dataset is synthetic, so insights describe realistic behaviour rather than a live payment network.',
    ],
  },

  // ─────────────────────────────────────────────────────────── 04 · STOCK MARKET PIPELINE
  {
    slug: 'stock-market-pipeline',
    index: '04',
    title: 'Stock Market Data Engineering Pipeline',
    category: 'Data Engineering',
    categoryLabel: 'Data Engineering · Analytics',
    cover: 'mist',
    art: 'stock',
    featured: false,
    type: 'Market Data Engineering',
    status: 'Completed',
    summary:
      'Modular pipeline that collects market data from Yahoo Finance, validates and engineers it, and serves indicators through a Streamlit dashboard.',
    tagline: 'From raw ticks to indicators, in clean layers.',
    repo: `${GH}/stock-market-data-engineering-pipeline`,
    tags: ['Python', 'Pandas', 'Streamlit', 'Plotly'],
    overview: [
      'A modular pipeline that collects historical stock market data from Yahoo Finance, then walks it through validation, cleaning, transformation and feature engineering.',
      'It computes financial indicators such as MA20 / MA50, RSI, daily returns and volatility, and serves the results in an interactive Streamlit dashboard with Plotly charts and CSV export. Twelve report documents record the design and steps.',
    ],
    problem: [
      'Raw market feeds are noisy, inconsistent and rarely in a shape that supports analysis. A reliable pipeline needs explicit validation and transformation stages before indicators are computed — otherwise every downstream chart inherits the same errors.',
    ],
    approach: [
      { title: 'Ingestion', detail: 'Fetches historical price data from Yahoo Finance through yfinance.' },
      { title: 'Validation', detail: 'Checks the ingested data for missing or invalid records before anything else touches it.' },
      { title: 'Cleaning & transformation', detail: 'Standardises columns, handles gaps and prepares the dataset for analysis.' },
      { title: 'Feature engineering', detail: 'Computes moving averages (MA20 / MA50), RSI, daily returns and volatility.' },
      { title: 'Dashboard', detail: 'A Streamlit app renders Plotly visualisations and lets users export processed data as CSV.' },
    ],
    highlights: [
      'Modular pipeline stages: ingestion → validation → cleaning → transformation → feature engineering.',
      'Financial indicators: MA20, MA50, RSI, daily returns and volatility.',
      'Streamlit + Plotly dashboard with CSV export.',
      'Documented with 12 report files covering the pipeline design.',
    ],
    stack: [
      { group: 'Languages & libraries', items: ['Python', 'Pandas', 'NumPy', 'yfinance'] },
      { group: 'Serving', items: ['Streamlit', 'Plotly'] },
    ],
    learnings: [
      'Why validation belongs at the front of a pipeline — bad input silently corrupts every indicator.',
      'How common technical indicators are computed from time-series data.',
      'How a dashboard turns a static pipeline into a tool someone can use.',
    ],
    limitations: [
      'Depends on Yahoo Finance availability; designed for historical analysis, not live trading.',
    ],
  },

  // ─────────────────────────────────────────────────────────── 05 · SUPPLY CHAIN
  {
    slug: 'supply-chain-intelligence',
    index: '05',
    title: 'Supply Chain Intelligence Platform',
    category: 'Data Engineering',
    categoryLabel: 'Data Engineering · Case Study',
    cover: 'oat',
    art: 'supply',
    featured: false,
    type: 'Case Study · Platform Design',
    status: 'Phase 1 · In progress',
    summary:
      'An in-progress supply-chain analytics platform — business understanding, KPIs and architecture defined before the build.',
    tagline: 'Understanding the business before building the pipeline.',
    repo: `${GH}/supply-chain-intelligence-platform`,
    tags: ['ERPNext', 'dbt', 'Airflow', 'PostgreSQL', 'Power BI'],
    overview: [
      'An ongoing project to build a supply-chain intelligence platform on top of ERPNext, PostgreSQL, dbt, Airflow, Docker and Power BI.',
      'Phase 1 — Business Understanding — is complete: project charter, requirements, stakeholders and KPIs are documented. Phase 2 (data understanding and pipeline build) is next.',
    ],
    problem: [
      'Supply-chain data is spread across transactions, inventory, suppliers and logistics, and each team measures success differently. Before writing dbt models or dashboards, the problem needs framing: who are the stakeholders, which decisions matter, and which KPIs actually track them?',
    ],
    approach: [
      {
        title: 'Phase 1 — Business understanding (done)',
        detail: 'Define the charter, requirements, stakeholders and KPIs for the supply-chain analytics platform.',
      },
      {
        title: 'Phase 2 — Data understanding & ingestion (next)',
        detail: 'Explore ERPNext data sources and plan ingestion into PostgreSQL.',
      },
      {
        title: 'Modelling with dbt',
        detail: 'Planned: transform raw ERP data into tested, documented analytics models with dbt.',
      },
      {
        title: 'Orchestration with Airflow',
        detail: 'Planned: schedule and monitor pipelines with Airflow, containerized using Docker.',
      },
      {
        title: 'Insights in Power BI',
        detail: 'Planned: KPI dashboards for supply-chain decision makers.',
      },
    ],
    highlights: [
      'Business-first start: project charter, requirements, stakeholders and KPI definitions completed.',
      'Designed around a modern stack: ERPNext, PostgreSQL, dbt, Airflow, Docker and Power BI.',
      'Explicitly phased — Phase 2 begins with data understanding.',
    ],
    stack: [
      { group: 'Source & store', items: ['ERPNext', 'PostgreSQL'] },
      { group: 'Transformation & orchestration', items: ['dbt', 'Apache Airflow', 'Docker', 'SQL'] },
      { group: 'Business intelligence', items: ['Power BI'] },
    ],
    learnings: [
      'Why defining KPIs and stakeholders first prevents dashboards nobody uses.',
      'How to scope a data platform into phases with clear deliverables.',
    ],
    limitations: [
      'Phase 1 only — the platform is not built yet; this case study documents the thinking and roadmap.',
    ],
  },

  // ─────────────────────────────────────────────────────────── 06 · JPMORGAN
  {
    slug: 'jpmorgan-quant-research',
    index: '06',
    title: 'JPMorgan Quantitative Research Simulation',
    category: 'Quant & ML',
    categoryLabel: 'Quantitative Research · Certification',
    cover: 'clay',
    art: 'jpm',
    featured: false,
    type: 'Job Simulation · Forage',
    status: 'Completed · Jun',
    summary:
      'Four quantitative research tasks in Python: natural gas forecasting, storage contract pricing, loan-default modelling and FICO quantization.',
    tagline: 'Quantitative research, four real-world tasks deep.',
    repo: `${GH}/jpmorgan-quantitative-research-job-simulation`,
    tags: ['Python', 'Forecasting', 'Logistic Regression', 'Jupyter'],
    overview: [
      'A job simulation from JPMorgan Chase & Co. on Forage comprising four quantitative research projects in Python, covering time-series forecasting, financial modelling, credit risk analytics and machine learning.',
      'Each task mirrors the kind of problem a quantitative research team solves: estimate prices, value a contract, predict default and put credit scores on a usable scale.',
    ],
    problem: [
      'Quant work turns uncertainty into numbers. Can you forecast a commodity price? Value a storage contract? Estimate the probability a borrower defaults — and the loss if they do? And how do raw FICO scores become a clean rating scale? These four tasks ask exactly those questions.',
    ],
    approach: [
      {
        title: 'Natural gas price forecasting',
        detail: 'Model historical gas prices using trend, seasonality and interpolation analysis.',
      },
      {
        title: 'Storage contract pricing',
        detail: 'Develop a pricing model for natural gas storage contracts and implement a prototype valuation function.',
      },
      {
        title: 'Loan default & expected loss',
        detail: 'Build a Logistic Regression model to predict default probability and estimate expected loss.',
      },
      {
        title: 'FICO quantization',
        detail: 'Design a quantization system to classify credit ratings and support probability-of-default analysis.',
      },
    ],
    highlights: [
      'Four end-to-end quantitative research tasks completed in Python notebooks.',
      'Logistic Regression loan-default model reporting 99.55% accuracy and 0.99996 ROC-AUC, as documented in the repo README.',
      'Prototype contract valuation function for natural gas storage.',
      'FICO score quantization system for credit rating classification.',
    ],
    stack: [
      { group: 'Tools', items: ['Python', 'Jupyter Notebook', 'pandas', 'NumPy'] },
      { group: 'Methods', items: ['Time-series analysis', 'Interpolation', 'Logistic Regression', 'Quantization'] },
    ],
    learnings: [
      'How to decompose a price series into trend and seasonality and handle gaps with interpolation.',
      'How probability of default and expected loss connect in credit risk.',
      'How quantization turns a continuous score into discrete rating bands.',
    ],
    limitations: [
      'Simulation tasks on supplied datasets; the very high model metrics reflect the simulation setting, not production credit data.',
    ],
  },

  // ─────────────────────────────────────────────────────────── 07 · VRINDA
  {
    slug: 'vrinda-store-sales',
    index: '07',
    title: 'Vrinda Store Sales Analysis',
    category: 'Analytics & BI',
    categoryLabel: 'Retail Analytics · Excel Dashboard',
    cover: 'sage',
    art: 'vrinda',
    featured: false,
    type: 'Retail Analytics',
    status: 'Completed',
    summary:
      'Interactive Excel dashboard analysing sales performance, customer demographics, channels and regional trends.',
    tagline: 'A year of retail sales, one interactive dashboard.',
    repo: `${GH}/Vrinda-Store-Sales-Analysis`,
    tags: ['Microsoft Excel', 'Pivot Tables', 'Pivot Charts', 'Slicers'],
    overview: [
      'An interactive Microsoft Excel dashboard built on historical retail sales data. Raw sales data is cleaned and organised with Excel formulas and Pivot Tables, then presented through Pivot Charts, Slicers and KPI cards.',
      'The dashboard answers who is buying, where sales come from and which channels perform best.',
    ],
    problem: [
      'Retail sales data arrives as a flat transactional table; management needs answers by month, gender, age group, state, channel and order status. Without structure, every question becomes a manual filter exercise.',
    ],
    approach: [
      {
        title: 'Clean & transform',
        detail: 'Prepare raw sales data using Excel formulas and Pivot Tables into a structured dataset.',
      },
      { title: 'Build KPI cards', detail: 'Create dynamic KPI cards for sales, orders and key performance measures.' },
      {
        title: 'Design visuals',
        detail:
          'Use Pivot Charts and Slicers for interactive views of monthly sales, order status, top states and channel performance.',
      },
      {
        title: 'Extract insights',
        detail: 'Identify top-performing sales channels, customer segments and regional sales trends.',
      },
    ],
    highlights: [
      'Interactive dashboard with Pivot Charts, Slicers and dynamic KPI cards.',
      'Analysis across gender, age, state, sales channel and order status.',
      'Insights on top channels, customer segments and regional trends.',
    ],
    stack: [
      { group: 'Tool', items: ['Microsoft Excel'] },
      { group: 'Techniques', items: ['Pivot Tables', 'Pivot Charts', 'Slicers', 'Excel Formulas', 'KPI cards'] },
    ],
    learnings: [
      'How to turn a flat sales table into a dimensional view with Pivot Tables.',
      'Why slicers and KPI cards make dashboards usable for non-technical stakeholders.',
    ],
    limitations: ['Historical retail dataset used for practice; findings describe that dataset only.'],
  },

  // ─────────────────────────────────────────────────────────── 08 · GLOBAL DS JOB TRACKER
  {
    slug: 'global-ds-job-tracker',
    index: '08',
    title: 'Global Data Science Job Tracker',
    category: 'Analytics & BI',
    categoryLabel: 'Job Market Analytics · Excel Dashboard',
    cover: 'grey',
    art: 'jobs',
    featured: false,
    type: 'Job Market Analytics',
    status: 'Completed',
    summary:
      'Excel dashboard exploring global data science job postings — salaries, employment types, work settings and hiring countries.',
    tagline: 'Where the data jobs are — and what they pay.',
    repo: `${GH}/Global-Data-Science-Job-Tracker`,
    tags: ['Microsoft Excel', 'Pivot Tables', 'Pivot Charts', 'Slicers'],
    overview: [
      'An interactive Excel dashboard analysing global data science job postings: salary trends, employment types, work settings and geographic hiring patterns.',
      'Raw job-market data is cleaned with Excel formulas and Pivot Tables, then turned into dynamic KPI cards and Pivot Chart visuals with Slicers for real-time filtering.',
    ],
    problem: [
      'People entering data careers ask the same questions: which countries hire most, what do roles pay, and which platforms list them? A structured, filterable dashboard makes those patterns visible.',
    ],
    approach: [
      { title: 'Clean the data', detail: 'Transform raw job postings with Excel formulas and Pivot Tables.' },
      { title: 'KPI cards', detail: 'Build dynamic KPI cards summarising postings and pay.' },
      {
        title: 'Visualise',
        detail: 'Create interactive Pivot Charts and Slicers for filtering by employment type, work setting and country.',
      },
      {
        title: 'Analyse',
        detail: 'Examine salary distributions, job demand, hiring platforms and country-wise opportunities.',
      },
    ],
    highlights: [
      'Dynamic KPI cards with Pivot Charts and Slicers for real-time filtering.',
      'Analysis of salary distributions, job demand, hiring platforms and country-wise opportunities.',
      'Interactive views by employment type, work setting and geography.',
    ],
    stack: [
      { group: 'Tool', items: ['Microsoft Excel'] },
      { group: 'Techniques', items: ['Pivot Tables', 'Pivot Charts', 'Slicers', 'Excel Formulas'] },
    ],
    learnings: [
      'How to clean messy real-world posting data with formulas before visualising it.',
      'How slicers turn static charts into a self-service exploration tool.',
    ],
    limitations: ['The dashboard reflects the job-postings dataset used; the market moves quickly.'],
  },

  // ─────────────────────────────────────────────────────────── 09 · NIFTY 50
  {
    slug: 'nifty-50-dashboard',
    index: '09',
    title: 'Nifty 50 Stock Market Analysis Dashboard',
    category: 'Analytics & BI',
    categoryLabel: 'Market Analytics · Streamlit',
    cover: 'mist',
    art: 'nifty',
    featured: false,
    type: 'Interactive Analytics',
    status: 'Completed',
    summary:
      'Streamlit + Plotly app for exploring Nifty 50 data — stats, price and volume charts, correlation heatmaps and a custom chart builder.',
    tagline: 'An analyst’s sandbox for Nifty 50 data.',
    repo: `${GH}/data-analysis-project`,
    tags: ['Python', 'Streamlit', 'Plotly', 'Pandas'],
    overview: [
      'A Streamlit application for exploring Nifty 50 stock market datasets. Users pick a dataset, preview it, check missing values and descriptive statistics, then explore close-price and volume charts, a correlation heatmap and a custom column chart builder.',
    ],
    problem: [
      'Before modelling, analysts need to look at the data: what is missing, how variables are distributed and correlated, and how price and volume move. A lightweight interactive tool shortens that loop.',
    ],
    approach: [
      { title: 'Dataset picker', detail: 'Choose which dataset to explore and preview its rows.' },
      { title: 'Quality checks', detail: 'Inspect missing values and descriptive statistics.' },
      { title: 'Visual exploration', detail: 'Plot close price and volume, and generate a correlation heatmap.' },
      { title: 'Custom chart builder', detail: 'Pick columns to build a custom bar chart.' },
    ],
    highlights: [
      'Dataset picker with preview and missing-value checks.',
      'Descriptive statistics, close-price and volume charts.',
      'Correlation heatmap and a custom column chart builder.',
    ],
    stack: [
      { group: 'Language', items: ['Python', 'Pandas'] },
      { group: 'App & charts', items: ['Streamlit', 'Plotly'] },
    ],
    learnings: [
      'How to package an analysis into a shareable Streamlit app.',
      'Why quick exploratory checks — missing values, correlations — catch issues early.',
    ],
    limitations: ['Exploratory tool; it does not provide investment advice or live trading data.'],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const moreProjects = projects.filter((p) => !p.featured);

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev: Project; next: Project } {
  const i = projects.findIndex((p) => p.slug === slug);
  const total = projects.length;
  return {
    prev: projects[(i - 1 + total) % total],
    next: projects[(i + 1) % total],
  };
}
