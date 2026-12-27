export const profile = {
  name: 'Lakhanpal',
  role: 'Data Engineer & Analyst',
  tagline: 'turning raw data into quiet advantage.',
  mobileTagline: 'data, in natural order.',
  bio: 'B.Tech CSE student crafting reliable data pipelines, analytics-ready datasets and decision-grade dashboards with Python, SQL and modern cloud tooling.',
  availability: 'Open to Data Engineering & Analytics internships',
  email: 'lakhanpal302004@gmail.com',
  phone: '78890-23866',
  phoneHref: 'tel:+917889023866',
  linkedin: 'https://linkedin.com/in/Lakhanpal',
  linkedinLabel: 'linkedin.com/in/Lakhanpal',
  github: 'https://github.com/lakhanpal-learns',
  githubLabel: 'github.com/lakhanpal-learns',
  location: 'Phagwara, Punjab, India',
};

export interface ResumeOption {
  id: 'engineering' | 'analytics';
  label: string;
  short: string;
  hint: string;
  href: string;
}

export const resumes: ResumeOption[] = [
  {
    id: 'engineering',
    label: 'Data Engineering',
    short: 'Data Engineer',
    hint: 'Pipelines · Cloud · Streaming',
    href: '/resume/Lakhanpal-Data-Engineering-Resume.pdf',
  },
  {
    id: 'analytics',
    label: 'Data Analyst',
    short: 'Data Analyst',
    hint: 'SQL · Dashboards · Insights',
    href: '/resume/Lakhanpal-Data-Analyst-Resume.pdf',
  },
];

export interface Stat {
  value: string;
  suffix?: string;
  label: string;
}

export const stats: Stat[] = [
  { value: '20', suffix: '+', label: 'Projects on GitHub' },
  { value: '04', label: 'Domains · DE · BI · ML · Web' },
  { value: '2027', label: 'Expected Graduation' },
];

export interface SkillGroup {
  title: string;
  blurb: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    blurb: 'The foundation for every pipeline and query.',
    items: ['Python', 'SQL'],
  },
  {
    title: 'Data Engineering',
    blurb: 'Moving and shaping data so it can be trusted.',
    items: [
      'ETL / ELT Pipelines',
      'Data Ingestion',
      'Cleaning',
      'Transformation',
      'Validation',
      'Feature Engineering',
      'Change Data Capture (CDC)',
    ],
  },
  {
    title: 'Cloud & Big Data',
    blurb: 'Azure-first lakehouse tooling for batch and streams.',
    items: [
      'Azure Data Factory',
      'Azure Databricks',
      'PySpark',
      'Azure Event Hubs',
      'ADLS Gen2',
      'Delta Lake',
    ],
  },
  {
    title: 'Analysis & BI',
    blurb: 'From exploratory analysis to decision-grade dashboards.',
    items: [
      'Exploratory Data Analysis',
      'Data Wrangling',
      'Statistical Analysis',
      'Power BI',
      'DAX',
      'KPI Reporting',
      'Streamlit',
      'Plotly',
      'Excel',
    ],
  },
  {
    title: 'Databases & Storage',
    blurb: 'Relational stores and object storage for pipelines.',
    items: ['PostgreSQL', 'MySQL', 'MinIO'],
  },
  {
    title: 'Libraries & Tools',
    blurb: 'The day-to-day kit around every project.',
    items: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Docker',
      'Docker Compose',
      'Apache Kafka',
      'Debezium',
      'Git',
      'GitHub',
      'Jupyter Notebook',
      'VS Code',
    ],
  },
];

export const alsoWorkedWith = [
  'FastAPI',
  'scikit-learn',
  'Next.js',
  'React',
  'TypeScript',
  'Node.js',
  'Express',
  'EJS',
  'MongoDB',
  'C++',
];

export const toolMarquee = [
  'Python',
  'SQL',
  'PostgreSQL',
  'Azure Data Factory',
  'Databricks',
  'PySpark',
  'Apache Kafka',
  'Debezium',
  'Docker',
  'Power BI',
  'DAX',
  'Streamlit',
  'Excel',
  'Pandas',
  'Delta Lake',
  'MinIO',
];

export interface JourneyItem {
  period: string;
  title: string;
  org: string;
  description: string;
  link?: string;
  linkLabel?: string;
}

export const journey: JourneyItem[] = [
  {
    period: '2021 — 2023',
    title: 'Senior Secondary School',
    org: 'D.M. Collegiate Senior Secondary School, Moga, Punjab',
    description: 'Completed senior secondary education before moving to Phagwara for engineering.',
  },
  {
    period: '2023 — 2027 (expected)',
    title: 'B.Tech — Computer Science Engineering',
    org: 'GNA University, Phagwara, Punjab',
    description:
      'Building a computer science foundation while applying it to real data engineering and analytics projects. CGPA 7.8.',
  },
  {
    period: 'Jan 2024 — Jul 2025',
    title: 'Technical & Operations Team',
    org: 'GU-TBI — GNA University Technology Business Incubator',
    description:
      'Managed technical setup and operational execution for startup events, hackathons and entrepreneurship programs, coordinating event logistics, technical requirements and cross-functional teams.',
  },
  {
    period: 'Jan 2025 — Jul 2025',
    title: 'Campus Ambassador',
    org: 'Innovation Mission Punjab (iMPunjab)',
    description:
      'Represented Innovation Mission Punjab on campus, promoted entrepreneurship and innovation initiatives, and coordinated student outreach, event promotions and engagement activities.',
  },
  {
    period: 'Jun',
    title: 'Quantitative Research Job Simulation',
    org: 'JPMorgan Chase & Co. — Forage',
    description:
      'Completed four quantitative research projects in Python: natural gas price forecasting, storage contract pricing, loan-default probability modelling and FICO score quantization.',
    link: '/work/jpmorgan-quant-research',
    linkLabel: 'Read the case study',
  },
];

export const aboutFacts = [
  { label: 'Education', value: 'B.Tech CSE · GNA University' },
  { label: 'Graduation', value: '2027 (expected)' },
  { label: 'CGPA', value: '7.8' },
  { label: 'Location', value: 'Phagwara, Punjab, India' },
];

export const continuousLearning = [
  'DSA in C++',
  'System design for data engineering',
  'SQL practice',
  'Data engineering preparation',
  'Analyst case-study playbook',
];
