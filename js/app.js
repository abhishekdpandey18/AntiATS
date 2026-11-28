// Configure PDF.js worker
    if (window.pdfjsLib) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    }

    // =========================================================================
    // 1. DOMAIN & ROLE TAXONOMY (INDUSTRY STANDARDS + WEIGHTED RULE SETS)
    // =========================================================================
    const DOMAIN_TAXONOMY = {
      software: {
        name: 'Software Engineering & Tech',
        weights: { keywords: 30, impact: 20, structure: 15, parseability: 14, seniority: 11, differentiators: 10 },
        requiredLinks: ['linkedin', 'github'],
        roles: {
          frontend: {
            title: 'Frontend Engineer',
            coreSkills: ['javascript', 'typescript', 'react', 'html', 'css', 'dom', 'state management', 'rest api', 'responsive design', 'accessibility'],
            tools: ['next.js', 'tailwind', 'redux', 'webpack', 'vite', 'jest', 'cypress', 'playwright', 'git', 'figma', 'graphql', 'storybook'],
            domainTerms: ['core web vitals', 'performance optimization', 'component library', 'design system', 'wcag', 'seo', 'ssr', 'ci/cd', 'unit testing', 'cross-browser'],
            differentiators: ['bundle size', 'lighthouse', 'micro-frontend', 'design system', 'wcag', 'web vitals', 'latency', 'a/b test'],
            requiredSections: ['experience', 'skills', 'education', 'projects'],
            standards: [
              'Include a live GitHub profile or portfolio link with production projects.',
              'Quantify UI performance gains (Lighthouse score, bundle size reduction, LCP/CLS, load time).',
              'Specify exact framework versions, testing frameworks (Jest/Playwright), and TypeScript usage.',
              'Group technical skills cleanly into Languages, Frameworks, Testing, and Tooling.'
            ]
          },
          backend: {
            title: 'Backend Engineer',
            coreSkills: ['api', 'sql', 'databases', 'microservices', 'distributed systems', 'authentication', 'caching', 'testing', 'scalability', 'security'],
            tools: ['python', 'java', 'go', 'node.js', 'postgresql', 'redis', 'docker', 'kubernetes', 'aws', 'kafka', 'git', 'terraform'],
            domainTerms: ['rest', 'grpc', 'latency', 'throughput', 'ci/cd', 'observability', 'schema design', 'indexing', 'rate limiting', 'fault tolerance'],
            differentiators: ['p99', 'qps', 'rps', 'throughput', 'uptime', 'sla', 'sharding', 'event-driven', 'zero-downtime'],
            requiredSections: ['experience', 'skills', 'education', 'projects'],
            standards: [
              'Quantify system scale (requests/sec, p99 latency reduction, uptime SLA, data volume).',
              'Highlight database optimization, caching strategies, and API architecture.',
              'Include GitHub or technical architecture links and cloud deployment experience.',
              'Demonstrate automated testing, CI/CD pipelines, and production observability.'
            ]
          },
          fullstack: {
            title: 'Full-Stack Engineer',
            coreSkills: ['javascript', 'typescript', 'react', 'node.js', 'sql', 'rest api', 'authentication', 'testing', 'cloud', 'system design'],
            tools: ['next.js', 'postgresql', 'mongodb', 'docker', 'aws', 'git', 'redis', 'graphql', 'tailwind', 'jest', 'ci/cd'],
            domainTerms: ['end-to-end', 'deployment', 'responsive', 'microservices', 'agile', 'performance', 'security', 'scalability', 'database'],
            differentiators: ['end-to-end', 'production', 'latency', 'conversion', 'ci/cd', 'architecture', 'uptime'],
            requiredSections: ['experience', 'skills', 'education', 'projects'],
            standards: [
              'Balance both frontend UX/performance metrics and backend API/database scale.',
              'Include GitHub/portfolio URLs showing shipped full-stack applications.',
              'Show ownership from schema design through CI/CD deployment and monitoring.',
              'Separate skills clearly by Frontend, Backend, Databases, and DevOps.'
            ]
          },
          devops: {
            title: 'DevOps / Site Reliability Engineer',
            coreSkills: ['ci/cd', 'infrastructure as code', 'containers', 'cloud', 'monitoring', 'automation', 'linux', 'networking', 'security', 'incident response'],
            tools: ['kubernetes', 'docker', 'terraform', 'aws', 'gcp', 'azure', 'github actions', 'jenkins', 'prometheus', 'grafana', 'ansible', 'python', 'bash'],
            domainTerms: ['sli', 'slo', 'sla', 'mttr', 'high availability', 'disaster recovery', 'iam', 'zero downtime', 'helm', 'observability'],
            differentiators: ['mttr', 'uptime', '99.9', 'cost reduction', 'deployment frequency', 'postmortem', 'terraform', 'kubernetes'],
            requiredSections: ['experience', 'skills', 'education', 'certifications'],
            standards: [
              'Quantify reliability and cost metrics (MTTR reduction, 99.9%+ uptime, cloud spend saved).',
              'List Infrastructure-as-Code (Terraform/Pulumi) and container orchestration (Kubernetes).',
              'Highlight cloud certifications (AWS Solutions Architect, CKA, GCP) if held.',
              'Document CI/CD pipeline velocity improvements and security/IAM hardening.'
            ]
          }
        }
      },
      data: {
        name: 'Data, AI & Analytics',
        weights: { keywords: 30, impact: 22, structure: 14, parseability: 13, seniority: 11, differentiators: 10 },
        requiredLinks: ['linkedin', 'github'],
        roles: {
          datascientist: {
            title: 'Data Scientist',
            coreSkills: ['python', 'sql', 'machine learning', 'statistics', 'experimentation', 'a/b testing', 'feature engineering', 'modeling', 'data visualization', 'nlp'],
            tools: ['scikit-learn', 'pytorch', 'tensorflow', 'pandas', 'numpy', 'spark', 'tableau', 'airflow', 'aws', 'jupyter', 'git', 'xgboost'],
            domainTerms: ['hypothesis testing', 'regression', 'classification', 'causal inference', 'roc-auc', 'precision', 'recall', 'production', 'etl', 'deep learning'],
            differentiators: ['auc', 'f1', 'lift', 'rmse', 'a/b test', 'revenue', 'churn', 'deployed', 'pipeline'],
            requiredSections: ['experience', 'skills', 'education', 'projects'],
            standards: [
              'Tie ML models directly to business metrics (revenue lift, churn reduction, cost savings) alongside model metrics (AUC, F1, RMSE).',
              'Show end-to-end production deployment, not just notebook prototypes.',
              'Include GitHub, Kaggle, or Google Scholar / publication links.',
              'Specify dataset scale (millions of rows, TB-scale pipelines) and experimentation rigor.'
            ]
          },
          mlengineer: {
            title: 'Machine Learning Engineer',
            coreSkills: ['python', 'deep learning', 'mlops', 'model deployment', 'distributed training', 'inference', 'data pipelines', 'software engineering', 'llm', 'evaluation'],
            tools: ['pytorch', 'tensorflow', 'docker', 'kubernetes', 'mlflow', 'ray', 'spark', 'aws', 'cuda', 'fastapi', 'git', 'huggingface'],
            domainTerms: ['latency', 'quantization', 'rag', 'fine-tuning', 'feature store', 'model monitoring', 'drift', 'ci/cd', 'gpu', 'scalability'],
            differentiators: ['latency', 'throughput', 'tokens/sec', 'gpu', 'mlops', 'fine-tuning', 'production', 'benchmark'],
            requiredSections: ['experience', 'skills', 'education', 'projects'],
            standards: [
              'Demonstrate production ML systems: serving latency, GPU utilization, and MLOps monitoring.',
              'Include strong software engineering fundamentals (Docker, CI/CD, APIs, testing).',
              'Link GitHub repositories, Hugging Face models, or technical papers.',
              'Quantify inference speedups, cost reductions, and offline/online evaluation gains.'
            ]
          },
          dataanalyst: {
            title: 'Data Analyst / BI Analyst',
            coreSkills: ['sql', 'data visualization', 'excel', 'reporting', 'kpi', 'dashboard', 'statistical analysis', 'stakeholder management', 'data cleaning', 'etl'],
            tools: ['tableau', 'power bi', 'looker', 'python', 'r', 'snowflake', 'bigquery', 'dbt', 'google analytics', 'jira'],
            domainTerms: ['cohort analysis', 'funnel', 'retention', 'forecasting', 'data modeling', 'executive reporting', 'ad-hoc analysis', 'automation', 'metrics'],
            differentiators: ['dashboard', 'hours saved', 'executive', 'conversion', 'retention', 'automated', 'self-serve'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Highlight SQL proficiency, BI dashboard ownership, and hours saved via automated reporting.',
              'Show how analyses directly influenced executive or product decisions.',
              'Include portfolio links (Tableau Public / GitHub) for visual proof of work.',
              'Quantify KPI improvements (retention, conversion, forecast accuracy).'
            ]
          }
        }
      },
      product: {
        name: 'Product & Design',
        weights: { keywords: 24, impact: 26, structure: 15, parseability: 14, seniority: 11, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          pm: {
            title: 'Product Manager',
            coreSkills: ['product strategy', 'roadmap', 'user research', 'cross-functional', 'go-to-market', 'a/b testing', 'prioritization', 'kpi', 'agile', 'prd'],
            tools: ['jira', 'figma', 'amplitude', 'mixpanel', 'sql', 'tableau', 'linear', 'notion', 'google analytics', 'confluence'],
            domainTerms: ['product-market fit', 'retention', 'activation', 'monetization', 'funnel', 'stakeholder', 'launch', 'discovery', 'okr', 'backlog'],
            differentiators: ['arr', 'mau', 'dau', 'retention', 'conversion', 'nps', 'launched', '0-to-1', 'revenue'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Lead bullets with business outcomes (ARR, DAU/MAU, activation, retention, NPS) rather than task lists.',
              'Show cross-functional leadership across Engineering, Design, Data, and GTM teams.',
              'Include evidence of data fluency (SQL, Amplitude/Mixpanel, A/B experimentation).',
              'Clearly frame 0-to-1 launches, roadmap trade-offs, and customer discovery.'
            ]
          },
          uxdesigner: {
            title: 'UX / Product Designer',
            coreSkills: ['user research', 'wireframing', 'prototyping', 'interaction design', 'design systems', 'usability testing', 'information architecture', 'accessibility', 'visual design', 'user flows'],
            tools: ['figma', 'sketch', 'adobe xd', 'framer', 'miro', 'maze', 'usertesting', 'storybook', 'html', 'css'],
            domainTerms: ['wcag', 'heuristic evaluation', 'design tokens', 'responsive', 'mobile-first', 'journey mapping', 'personas', 'handoff', 'component library'],
            differentiators: ['portfolio', 'case study', 'usability', 'conversion', 'task completion', 'design system', 'wcag', 'adoption'],
            requiredSections: ['experience', 'skills', 'education', 'portfolio'],
            standards: [
              'A clickable Portfolio / Case Study URL in the contact header is mandatory for design roles.',
              'Quantify design impact (task completion rate, support ticket drop, conversion lift).',
              'Highlight design systems, accessibility (WCAG), and developer handoff collaboration.',
              'Keep the resume layout clean and single-column for ATS — save visual flair for the portfolio.'
            ]
          }
        }
      },
      finance: {
        name: 'Finance & Consulting',
        weights: { keywords: 26, impact: 24, structure: 16, parseability: 14, seniority: 10, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          fpa: {
            title: 'Financial Analyst / FP&A',
            coreSkills: ['financial modeling', 'forecasting', 'budgeting', 'variance analysis', 'p&l', 'valuation', 'reporting', 'cash flow', 'gaap', 'kpi'],
            tools: ['excel', 'sql', 'tableau', 'power bi', 'sap', 'netsuite', 'anaplan', 'adaptive insights', 'bloomberg', 'vba', 'python'],
            domainTerms: ['ebitda', 'dcf', 'three-statement', 'margin', 'board deck', 'cfo', 'month-end close', 'headcount planning', 'scenario analysis', 'working capital'],
            differentiators: ['ebitda', 'margin', 'forecast accuracy', 'budget', 'cost savings', 'million', 'billion', 'cfo', 'board'],
            requiredSections: ['experience', 'education', 'skills'],
            standards: [
              'Quantify P&L size managed, budget volume ($M/$B), forecast accuracy, and cost savings.',
              'Specify financial modeling depth (3-statement, DCF, LBO, cohort unit economics).',
              'Include relevant credentials/certifications (CFA, CPA, MBA) prominently in Education or Certifications.',
              'Use conservative, ultra-clean reverse-chronological formatting with zero graphic clutter.'
            ]
          },
          consultant: {
            title: 'Management Consultant',
            coreSkills: ['strategy', 'due diligence', 'market sizing', 'stakeholder management', 'financial analysis', 'operating model', 'change management', 'problem solving', 'executive presentation', 'transformation'],
            tools: ['excel', 'powerpoint', 'tableau', 'sql', 'alteryx', 'think-cell', 'python', 'salesforce'],
            domainTerms: ['m&a', 'post-merger integration', 'go-to-market', 'cost optimization', 'pricing strategy', 'c-suite', 'client engagement', 'workstream', 'kpi'],
            differentiators: ['c-suite', 'ebitda', 'revenue growth', 'cost reduction', 'client', 'workstream', 'million', 'synergies'],
            requiredSections: ['experience', 'education', 'skills'],
            standards: [
              'Structure bullets around Problem -> Analysis -> Quantified Client Impact ($M value unlocked).',
              'Highlight C-suite/executive communication, workstream ownership, and cross-industry scope.',
              'Keep Education crisp (include GPA/honors if strong and within 5 years of graduation).',
              'Avoid vague consulting jargon ("synergy", "leveraged") without hard numbers.'
            ]
          }
        }
      },
      marketing: {
        name: 'Marketing & Growth',
        weights: { keywords: 25, impact: 26, structure: 15, parseability: 14, seniority: 10, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          growth: {
            title: 'Performance / Growth Marketer',
            coreSkills: ['paid acquisition', 'seo', 'sem', 'conversion rate optimization', 'a/b testing', 'attribution', 'funnel optimization', 'analytics', 'lifecycle marketing', 'budget management'],
            tools: ['google ads', 'meta ads', 'google analytics', 'ga4', 'hubspot', 'salesforce', 'sql', 'looker', 'braze', 'klaviyo', 'semrush'],
            domainTerms: ['cac', 'ltv', 'roas', 'ctr', 'cpl', 'mql', 'pipeline', 'retention', 'demand generation', 'landing page'],
            differentiators: ['roas', 'cac', 'ltv', 'mql', 'pipeline', 'conversion rate', 'ad spend', 'revenue'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Cite concrete funnel metrics: ROAS, CAC reduction, LTV:CAC, conversion lift, and ad budget managed.',
              'Specify channel expertise (Paid Search, Paid Social, SEO, Lifecycle/CRM).',
              'Show experimentation cadence (A/B tests run, landing page optimization, attribution modeling).',
              'Tie marketing campaigns to revenue or qualified pipeline, not just vanity impressions.'
            ]
          },
          pmm: {
            title: 'Product Marketing Manager',
            coreSkills: ['positioning', 'messaging', 'go-to-market', 'competitive intelligence', 'sales enablement', 'product launch', 'customer research', 'pricing', 'segmentation', 'storytelling'],
            tools: ['hubspot', 'salesforce', 'gong', 'klue', 'crayon', 'notion', 'figma', 'amplitude', 'google analytics'],
            domainTerms: ['gtm', 'icp', 'battlecards', 'win rate', 'adoption', 'value proposition', 'analyst relations', 'case studies', 'cross-functional'],
            differentiators: ['win rate', 'launch', 'adoption', 'pipeline', 'arr', 'enablement', 'tier-1', 'revenue'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Quantify GTM launch impact (feature adoption, win-rate lift, influenced pipeline, ARR).',
              'Demonstrate sales enablement deliverables (battlecards, pitch decks, pricing guides).',
              'Highlight customer discovery interviews and competitive differentiation.',
              'Show close partnership with Product, Sales, and Demand Gen teams.'
            ]
          }
        }
      },
      sales: {
        name: 'Sales & Business Development',
        weights: { keywords: 22, impact: 30, structure: 14, parseability: 14, seniority: 10, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          ae: {
            title: 'Account Executive (SaaS / B2B)',
            coreSkills: ['full-cycle sales', 'pipeline generation', 'negotiation', 'prospecting', 'discovery', 'closing', 'account management', 'forecasting', 'enterprise sales', 'outbound'],
            tools: ['salesforce', 'hubspot', 'gong', 'outreach', 'salesloft', 'linkedin sales navigator', 'zoominfo', 'clari', 'docusign'],
            domainTerms: ['quota', 'arr', 'acv', 'meddic', 'meddpicc', 'sandler', 'presidents club', 'upsell', 'renewal', 'c-level'],
            differentiators: ['quota', 'presidents club', 'arr', 'acv', 'win rate', '100%', '120%', 'pipeline', 'rank'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Quota attainment percentages (e.g., 128% FY25 quota) and President\'s Club rankings are essential.',
              'State Average Contract Value (ACV), total ARR closed, and sales cycle length.',
              'Name proven methodologies (MEDDPICC, Challenger, Sandler) and CRM stack (Salesforce/Gong).',
              'Highlight net dollar retention, expansion/upsell, and multi-threaded executive deals.'
            ]
          },
          csm: {
            title: 'Customer Success Manager',
            coreSkills: ['onboarding', 'retention', 'renewals', 'upsell', 'qbr', 'stakeholder management', 'churn reduction', 'account management', 'adoption', 'escalation'],
            tools: ['gainsight', 'salesforce', 'zendesk', 'totango', 'churnzero', 'hubspot', 'jira', 'tableau'],
            domainTerms: ['nrr', 'grr', 'ndr', 'nps', 'csat', 'book of business', 'health score', 'playbook', 'executive sponsor'],
            differentiators: ['nrr', 'grr', 'retention', 'churn', 'expansion', 'book of business', 'nps', 'csat'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Specify Book of Business size ($M ARR) and number of enterprise/mid-market accounts managed.',
              'Quantify Net Revenue Retention (NRR), Gross Retention (GRR), and churn reduction.',
              'Detail QBR execution, executive alignment, and product adoption playbooks.',
              'Highlight cross-functional advocacy with Product and Support teams.'
            ]
          }
        }
      },
      operations: {
        name: 'Operations & Supply Chain',
        weights: { keywords: 26, impact: 24, structure: 15, parseability: 14, seniority: 11, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          opsmanager: {
            title: 'Operations / Program Manager',
            coreSkills: ['process improvement', 'program management', 'cross-functional', 'vendor management', 'budgeting', 'kpi', 'risk management', 'resource planning', 'sop', 'scaling'],
            tools: ['excel', 'sql', 'jira', 'asana', 'smartsheet', 'tableau', 'power bi', 'sap', 'salesforce'],
            domainTerms: ['lean', 'six sigma', 'sla', 'okr', 'cost reduction', 'cycle time', 'throughput', 'automation', 'stakeholder', 'governance'],
            differentiators: ['cost savings', 'cycle time', 'sla', 'efficiency', 'throughput', 'headcount', 'budget', 'on-time'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Quantify operational efficiency (cycle time cut, cost saved, SLA compliance, throughput gain).',
              'Highlight program scope (team size, vendor spend managed, cross-functional regions).',
              'Include relevant certifications (PMP, Lean Six Sigma Green/Black Belt) if earned.',
              'Demonstrate data-driven process standardization and risk mitigation.'
            ]
          },
          supplychain: {
            title: 'Supply Chain & Logistics Analyst',
            coreSkills: ['inventory management', 'demand planning', 'forecasting', 'procurement', 'logistics', 's&op', 'supplier management', 'freight', 'cost analysis', 'erp'],
            tools: ['sap', 'oracle', 'excel', 'sql', 'tableau', 'power bi', 'kinaxis', 'python', 'wms', 'tms'],
            domainTerms: ['otif', 'lead time', 'safety stock', 'sku', '3pl', 'warehouse', 'fill rate', 'carrying cost', 'lean'],
            differentiators: ['otif', 'lead time', 'inventory', 'fill rate', 'freight', 'cost reduction', 'sku', 'forecast accuracy'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Include core supply chain KPIs: OTIF %, inventory turnover, lead-time reduction, and freight savings.',
              'List ERP/planning systems explicitly (SAP, Oracle, Kinaxis, WMS/TMS).',
              'Quantify SKU count, warehouse volume, or annual procurement spend managed.',
              'Highlight APICS / CSCP / CPIM or Lean Six Sigma credentials if applicable.'
            ]
          }
        }
      },
      healthcare: {
        name: 'Healthcare, Bio & Academia',
        weights: { keywords: 28, impact: 20, structure: 18, parseability: 14, seniority: 10, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          clinical: {
            title: 'Clinical Research Associate / Specialist',
            coreSkills: ['clinical trials', 'gcp', 'fda', 'protocol', 'regulatory compliance', 'site monitoring', 'data integrity', 'irb', 'patient safety', 'documentation'],
            tools: ['edc', 'medidata rave', 'veeva vault', 'ctms', 'redcap', 'sas', 'excel', 'emr', 'epic'],
            domainTerms: ['ich-gcp', 'phase i', 'phase ii', 'phase iii', 'adverse events', 'crf', 'sop', 'audit', 'hipaa', 'informed consent'],
            differentiators: ['ich-gcp', 'audit', 'enrollment', 'phase', 'sites', 'protocol', 'fda', 'compliance'],
            requiredSections: ['experience', 'education', 'certifications', 'skills'],
            standards: [
              'Explicitly state ICH-GCP, HIPAA, and FDA regulatory compliance experience.',
              'List trial phases (Phase I–IV), therapeutic areas, and number of clinical sites monitored.',
              'Include a dedicated Certifications / Licensure section (CCRA, SOCRA, CITI, RN).',
              'Name EDC/CTMS platforms (Medidata Rave, Veeva Vault, REDCap) verbatim.'
            ]
          },
          research: {
            title: 'Research Scientist / R&D',
            coreSkills: ['experimental design', 'data analysis', 'statistical modeling', 'literature review', 'grant writing', 'peer review', 'laboratory', 'methodology', 'collaboration', 'presentation'],
            tools: ['python', 'r', 'matlab', 'latex', 'git', 'spss', 'prism', 'sql', 'linux'],
            domainTerms: ['publications', 'patents', 'citations', 'reproducibility', 'hypothesis', 'protocol', 'validation', 'benchmark', 'conference'],
            differentiators: ['published', 'first-author', 'patent', 'grant', 'citations', 'journal', 'conference', 'funding'],
            requiredSections: ['education', 'experience', 'publications', 'skills'],
            standards: [
              'Include a dedicated Publications, Patents, or Research Output section with venues/years.',
              'Quantify research scale (grant funding secured, citations, speedup, experimental throughput).',
              'Link Google Scholar, ORCID, or GitHub code repositories.',
              'Translate academic rigor into clear, outcome-oriented bullet points for industry R&D.'
            ]
          }
        }
      }
    };

    const SENIORITY_BENCHMARKS = {
      entry:     { label: 'Entry / Junior', minWords: 320, maxWords: 650, idealMetricRatio: 0.40, shortlistBar: 72, maxPages: 1 },
      mid:       { label: 'Mid-Level',      minWords: 450, maxWords: 850, idealMetricRatio: 0.55, shortlistBar: 75, maxPages: 2 },
      senior:    { label: 'Senior / Lead',  minWords: 580, maxWords: 1100, idealMetricRatio: 0.65, shortlistBar: 78, maxPages: 2 },
      executive: { label: 'Executive',      minWords: 700, maxWords: 1350, idealMetricRatio: 0.70, shortlistBar: 80, maxPages: 3 }
    };

    const STRONG_ACTION_VERBS = [
      'architected', 'engineered', 'spearheaded', 'launched', 'built', 'designed', 'scaled', 'reduced',
      'increased', 'automated', 'optimized', 'delivered', 'led', 'directed', 'negotiated', 'migrated',
      'implemented', 'established', 'accelerated', 'streamlined', 'pioneered', 'transformed', 'resolved',
      'mentored', 'orchestrated', 'drove', 'generated', 'closed', 'secured', 'developed', 'deployed',
      'refactored', 'consolidated', 'eliminated', 'expanded', 'authored', 'shipped', 'modernized', 'owned'
    ];

    const WEAK_PHRASES = [
      'responsible for', 'duties included', 'helped with', 'assisted with', 'worked on', 'tasked with',
      'involved in', 'participated in', 'handled', 'dealt with', 'in charge of', 'served as'
    ];

    const BUZZWORD_CLICHES = [
      'hardworking', 'hard-working', 'team player', 'go-getter', 'self-starter', 'detail-oriented',
      'results-driven', 'synergy', 'think outside the box', 'rockstar', 'ninja', 'guru', 'passionate',
      'dynamic professional', 'proven track record', 'fast learner', 'motivated individual'
    ];

    const STOP_WORDS = new Set([
      'the','and','for','with','that','this','from','your','have','will','are','our','you','not','but','all',
      'can','has','was','were','been','being','into','about','more','their','they','them','what','when','where',
      'which','who','how','also','such','than','then','these','those','very','over','under','between','through',
      'using','used','work','working','role','team','company','experience','years','year','strong','ability',
      'skills','including','required','preferred','plus','must','should','would','could','other','well','both',
      'across','within','based','new','high','level','good','great','best','make','help','support','ensure'
    ]);

    // =========================================================================
    // 2. SAMPLE RESUMES FOR INSTANT TESTING
    // =========================================================================
    const SAMPLE_RESUMES = {
      swe_weak: {
        domain: 'software', role: 'frontend', level: 'mid', fileName: 'alex_rivera_frontend_draft.pdf',
        text: `Alex Rivera
alex.rivera@email.com

About Me
I am a hardworking, passionate, detail-oriented team player looking for a Frontend Engineer role where I can utilize my skills and grow my career.

My Journey
Frontend Developer at PixelCraft Studio (2022 - Present)
- Responsible for building web pages using React and CSS.
- Worked on fixing bugs and helping with UI updates for the main website.
- Assisted with API integration and worked with designers on layouts.
- Participated in daily standups and sprint planning meetings.

Junior Web Developer at BrightWeb Agency (2020 - 2022)
- Helped with HTML and JavaScript code for client sites.
- Handled responsive design issues and browser testing.
- Responsible for maintaining older WordPress themes.

Education
B.S. in Computer Science, State University (2020)

What I Know
HTML, CSS, JavaScript, React, Git, VS Code, Microsoft Office`
      },
      pm_mid: {
        domain: 'product', role: 'pm', level: 'mid', fileName: 'priya_nair_product_manager.docx',
        text: `PRIYA NAIR
San Francisco, CA | priya.nair@email.com | (415) 555-0192 | linkedin.com/in/priyanair-pm

PROFESSIONAL SUMMARY
Product Manager with 5 years of experience driving B2B SaaS growth, onboarding optimization, and cross-functional roadmap execution across web and mobile surfaces.

WORK EXPERIENCE
Product Manager — Northstar Cloud (Mar 2023 – Present)
- Led the redesign of the self-serve onboarding flow across Engineering and Design, increasing 14-day activation rate by 22% across 18,000 monthly signups.
- Owned the quarterly product roadmap and prioritization framework for the core billing and subscription module.
- Partnered with Data and Growth teams to run 12 A/B experiments, lifting free-to-paid conversion from 4.1% to 5.6%.
- Responsible for writing PRDs, managing sprint backlogs in Jira, and presenting updates to stakeholders.

Associate Product Manager — FinFlow Systems (Jun 2021 – Feb 2023)
- Launched automated invoice reconciliation feature adopted by 640 SMB accounts within 90 days of go-to-market release.
- Conducted 35+ user research interviews to identify workflow friction and reduce support ticket volume.
- Worked on analytics dashboards in Mixpanel and collaborated with customer success on adoption playbooks.

EDUCATION
B.A. in Economics, University of Michigan — 2021

SKILLS
Product Strategy, Roadmap Prioritization, A/B Testing, User Research, PRDs, Agile, Jira, Figma, Mixpanel, SQL, Go-To-Market`
      },
      ds_strong: {
        domain: 'data', role: 'datascientist', level: 'senior', fileName: 'marcus_chen_senior_ds.pdf',
        text: `MARCUS CHEN
Seattle, WA | marcus.chen@email.com | (206) 555-0148 | linkedin.com/in/marcuschen-ds | github.com/mchen-ml

SUMMARY
Senior Data Scientist with 7+ years of experience designing production machine learning systems, causal inference frameworks, and experimentation platforms that drive measurable revenue and retention impact at scale.

EXPERIENCE
Senior Data Scientist — Meridian Commerce (Jan 2023 – Present)
- Architected a gradient-boosted churn prediction pipeline (XGBoost, PyTorch, Spark) over 42M user records, lifting ROC-AUC from 0.78 to 0.89 and reducing quarterly churn by 14% ($4.2M ARR retained).
- Designed and deployed a Bayesian A/B testing and causal inference library in Python, cutting experimentation decision cycles by 35% across 9 product squads.
- Engineered real-time feature pipelines using Airflow, Snowflake, and AWS SageMaker, serving 1,800 predictions/sec at <45ms p95 latency.
- Mentored 4 mid-level data scientists through code reviews, model evaluation standards, and executive readouts.

Data Scientist — Pulse Analytics (Aug 2019 – Dec 2022)
- Built NLP classification models (PyTorch, Hugging Face) to categorize 2.5M monthly support interactions, improving precision by 19% and saving 6,400 analyst hours annually.
- Developed demand forecasting models (Prophet, LightGBM) across 1,200 SKUs, reducing forecast RMSE by 21% and lowering excess inventory costs by $1.8M.
- Partnered with Engineering and Product leaders to productionize pricing elasticity models via REST APIs and Tableau executive dashboards.

PROJECTS & PUBLICATIONS
- Open-Source Uplift Modeling Toolkit (github.com/mchen-ml/uplift-kit): 1.1k stars; implements meta-learners and policy evaluation in Python.
- Co-author, "Scalable Heterogeneous Treatment Effect Estimation in E-Commerce," KDD Applied Data Science Track, 2022.

EDUCATION
M.S. in Statistics & Machine Learning, University of Washington — 2019
B.S. in Applied Mathematics, UC San Diego — 2017

SKILLS
Languages: Python, SQL, R
ML & Statistics: PyTorch, Scikit-Learn, XGBoost, LightGBM, NLP, Deep Learning, Causal Inference, A/B Testing, Feature Engineering, Hypothesis Testing
Data & Cloud: Apache Spark, Airflow, Snowflake, AWS SageMaker, Docker, Git, Tableau, MLflow`
      }
    };

    // =========================================================================
    // 3. APPLICATION STATE
    // =========================================================================
    const state = {
      domain: 'software',
      role: 'frontend',
      level: 'mid',
      inputMode: 'upload', // 'upload' | 'paste'
      fileName: '',
      fileType: '',
      resumeText: '',
      jdText: '',
      parserMeta: {
        pageCount: 1,
        hasMultiColumnHint: false,
        hasTables: false,
        isLowTextPdf: false,
        fileExt: 'txt'
      },
      lastReport: null,
      checkedGapIds: new Set(),
      activeGapFilter: 'all',
      activeTab: 'lacking15',
      chartInstance: null,
      customKeywords: [],
      compactGaps: false,
      deductionDimFilter: 'all',
      deductionSort: 'points',
      parserHighlights: true,
      preflightChecked: new Set(),
      baselineScore: null,
      theme: 'light',
      history: []
    };

    // =========================================================================
    // 4. DOM REFERENCES
    // =========================================================================
    const el = {
      domainSelect: document.getElementById('domainSelect'),
      roleSelect: document.getElementById('roleSelect'),
      rolePreviewPills: document.getElementById('rolePreviewPills'),
      benchmarkWordRange: document.getElementById('benchmarkWordRange'),
      toggleJdBtn: document.getElementById('toggleJdBtn'),
      jdContainer: document.getElementById('jdContainer'),
      jdChevron: document.getElementById('jdChevron'),
      jdInput: document.getElementById('jdInput'),
      modeUploadBtn: document.getElementById('modeUploadBtn'),
      modePasteBtn: document.getElementById('modePasteBtn'),
      uploadPanel: document.getElementById('uploadPanel'),
      pastePanel: document.getElementById('pastePanel'),
      dropzone: document.getElementById('dropzone'),
      fileInput: document.getElementById('fileInput'),
      fileStatusCard: document.getElementById('fileStatusCard'),
      uploadedFileName: document.getElementById('uploadedFileName'),
      uploadedFileMeta: document.getElementById('uploadedFileMeta'),
      clearFileBtn: document.getElementById('clearFileBtn'),
      parseErrorBox: document.getElementById('parseErrorBox'),
      resumeTextInput: document.getElementById('resumeTextInput'),
      pasteWordCount: document.getElementById('pasteWordCount'),
      clearPasteBtn: document.getElementById('clearPasteBtn'),
      runAuditBtn: document.getElementById('runAuditBtn'),
      intakeView: document.getElementById('intakeView'),
      resultsView: document.getElementById('resultsView'),
      navNewAuditBtn: document.getElementById('navNewAuditBtn'),
      brandResetBtn: document.getElementById('brandResetBtn'),
      recalibrateBtn: document.getElementById('recalibrateBtn'),
      exportReportBtn: document.getElementById('exportReportBtn'),
      navHowItWorksBtn: document.getElementById('navHowItWorksBtn'),
      methodologyModal: document.getElementById('methodologyModal'),
      closeMethodologyBtn: document.getElementById('closeMethodologyBtn'),
      toast: document.getElementById('toast'),
      toastMessage: document.getElementById('toastMessage')
    };

    // =========================================================================
    // 5. UTILITY HELPERS
    // =========================================================================
    let toastTimer = null;
    function showToast(msg) {
      el.toastMessage.textContent = msg;
      el.toast.classList.remove('hidden');
      el.toast.classList.add('flex');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.toast.classList.add('hidden');
        el.toast.classList.remove('flex');
      }, 3000);
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function escapeRegex(str) {
      return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    const TERM_SYNONYMS = {
      'javascript': ['js', 'es6', 'ecmascript'],
      'typescript': ['ts'],
      'react': ['reactjs', 'react.js'],
      'next.js': ['nextjs', 'next js'],
      'node.js': ['nodejs', 'node js'],
      'postgresql': ['postgres', 'psql'],
      'kubernetes': ['k8s'],
      'ci/cd': ['cicd', 'continuous integration', 'continuous deployment'],
      'rest api': ['restful', 'rest apis', 'api integration'],
      'a/b testing': ['ab testing', 'a/b test', 'split testing', 'experimentation'],
      'power bi': ['powerbi'],
      'google analytics': ['ga4', 'google analytics 4'],
      'salesforce': ['sfdc'],
      'excel': ['ms excel', 'microsoft excel'],
      'p&l': ['profit and loss', 'profit & loss'],
      'aws': ['amazon web services'],
      'gcp': ['google cloud', 'google cloud platform'],
      'nlp': ['natural language processing'],
      'llm': ['llms', 'large language models', 'generative ai', 'genai'],
      'mlops': ['ml ops', 'machine learning operations'],
      'sql': ['mysql', 'postgresql', 'sqlite', 't-sql', 'pl/sql'],
      'accessibility': ['wcag', 'a11y', 'aria'],
      'git': ['github', 'gitlab', 'bitbucket'],
      'ui/ux': ['ux/ui', 'user experience', 'user interface'],
      'cad': ['autocad', 'solidworks', 'catia', 'creo'],
      'davinci resolve': ['resolve', 'dnxhr'],
      'premiere pro': ['adobe premiere'],
      'after effects': ['adobe after effects'],
      'gdpr': ['ccpa', 'data privacy'],
      'hrbp': ['hr business partner'],
      'soc2': ['soc 2', 'iso 27001'],
      's&op': ['sales and operations planning'],
      'active directory': ['ad', 'azure ad', 'entra id', 'microsoft entra'],
      'siem': ['splunk', 'sentinel', 'qradar', 'chronicle'],
      'edr': ['crowdstrike', 'sentinelone', 'defender for endpoint', 'carbon black'],
      'mitre att&ck': ['mitre attack', 'att&ck'],
      'iam': ['identity and access management', 'identity management'],
      'pam': ['privileged access management', 'cyberark'],
      'dfir': ['digital forensics', 'incident response'],
      'cspm': ['wiz', 'prisma cloud', 'lacework'],
      'sast': ['static application security testing', 'sonarqube', 'semgrep'],
      'dast': ['dynamic application security testing', 'burp suite', 'owasp zap'],
      'owasp': ['owasp top 10'],
      'itil': ['itil v4', 'itil 4', 'itsm'],
      'vmware': ['vsphere', 'esxi', 'vcenter'],
      'c++': ['cpp', 'modern c++'],
      'ros2': ['ros', 'ros 2', 'robot operating system'],
      'cuda': ['tensorrt', 'gpu programming'],
      'ebpf': ['bpf'],
      'dba': ['database administrator', 'database administration']
    };

    Object.assign(TERM_SYNONYMS, {
      'c#': ['csharp', 'c sharp', '.net'],
      '.net': ['dotnet', 'asp.net', '.net core'],
      'go': ['golang'],
      'pytorch': ['torch'],
      'c++': ['cpp', 'modern c++']
    });

    // Shared unified Metric Regex across Engine, Bullet Coach, and Live Diff (#9)
    const METRIC_REGEX = /(\$[\d,.]+[kmb]?|€[\d,.]+[kmb]?|£[\d,.]+[kmb]?|₹[\d,.]+[kmb]?|\d+(?:\.\d+)?%|\b\d+(?:\.\d+)?x\b|\b\d{1,3}(?:,\d{3})+\+?|\b\d+\+?\s*(?:users|customers|clients|accounts|engineers|analysts|squads|teams|sites|skus|hours|days|weeks|months|ms|sec|rps|qps|tb|gb|pb|million|billion|endpoints|tickets|alerts|deployments|microservices|vms|projects|students|patients|hires|cases|contracts)\b)/i;

    // Shared Bullet Line Regex supporting Word/Docs/LaTeX glyphs (#15)
    const BULLET_LINE_REGEX = /^(?:[-•*▪◦‣●○▸➢❖–—]|\d+\.)\s+/;

    function hasTerm(textLower, term) {
      const t = term.toLowerCase();
      const candidates = [t, ...(TERM_SYNONYMS[t] || [])];
      return candidates.some(c => {
        const escaped = escapeRegex(c);
        const leftB = /^[a-z0-9]/i.test(c) ? '(?:^|[^a-z0-9+#.])' : '(?:^|\s|[,;/(\[])';
        const rightB = /[a-z0-9]$/i.test(c) ? '(?:$|[^a-z0-9+#])' : '(?:$|\s|[,;/)\]])';
        return new RegExp(leftB + escaped + rightB, 'i').test(textLower);
      });
    }

    function countWords(text) {
      const cleaned = text.trim();
      if (!cleaned) return 0;
      return cleaned.split(/\s+/).length;
    }

    function copyTextToClipboard(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard')).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Copied to clipboard');
      } catch (e) {
        showToast('Copy failed — please copy manually');
      }
      document.body.removeChild(ta);
    }

    // =========================================================================
    // 6. CLIENT-SIDE FILE PARSERS (PDF, DOCX, TXT/MD)
    // =========================================================================
    async function parseUploadedFile(file) {
      el.parseErrorBox.classList.add('hidden');
      const MAX_BYTES = 10 * 1024 * 1024;
      if (file.size > MAX_BYTES) {
        el.parseErrorBox.textContent = 'File exceeds 10 MB limit. Please upload a smaller resume file.';
        el.parseErrorBox.classList.remove('hidden');
        return;
      }
      const ext = (file.name.split('.').pop() || '').toLowerCase();
      state.fileName = file.name;
      state.fileType = ext;

      // Loading indicator during PDF/DOCX parsing (#31)
      el.dropzone.classList.add('opacity-60', 'pointer-events-none');
      showToast(`Parsing ${file.name}...`);

      try {
        if (ext === 'pdf') {
          if (!window.pdfjsLib) throw new Error('PDF parser is still loading. Please try again in a moment.');
          const arrayBuffer = await file.arrayBuffer();
          let pdf;
          try {
            pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
          } catch (pdfErr) {
            if (pdfErr && (pdfErr.name === 'PasswordException' || /password/i.test(pdfErr.message || ''))) {
              throw new Error('This PDF is password-protected. Please unlock it or export an unprotected copy first.');
            }
            throw pdfErr;
          }
          let fullText = '';
          let multiColumnHits = 0;
          let totalLines = 0;

          for (let p = 1; p <= pdf.numPages; p++) {
            const page = await pdf.getPage(p);
            const viewport = page.getViewport({ scale: 1.0 });
            const content = await page.getTextContent();
            const lineBuckets = new Map();

            content.items.forEach(item => {
              if (!item.str || !item.str.trim()) return;
              const x = item.transform[4];
              const tol = Math.max(3, Math.min(8, Math.round((item.height || 10) * 0.45)));
              const rawY = item.transform[5];
              let bucketY = null;
              for (const k of lineBuckets.keys()) {
                if (Math.abs(k - rawY) <= tol) { bucketY = k; break; }
              }
              if (bucketY === null) { bucketY = rawY; lineBuckets.set(bucketY, []); }
              lineBuckets.get(bucketY).push({ x, str: item.str });
            });

            const sortedYs = Array.from(lineBuckets.keys()).sort((a, b) => b - a);
            sortedYs.forEach((y, lineIdx) => {
              const items = lineBuckets.get(y).sort((a, b) => a.x - b.x);
              totalLines++;
              const hasLeft = items.some(i => i.x < viewport.width * 0.35);
              const hasRight = items.some(i => i.x > viewport.width * 0.54);
              const textJoined = items.map(i => i.str).join(' ').trim();
              const looksLikeDateOrHeader = lineIdx < 3 || (/(19|20)\d{2}|present|current|@|linkedin|github/i.test(textJoined) && items.length <= 5);
              const looksLikeSkillRow = textJoined.includes(':') && textJoined.length < 70;
              if (hasLeft && hasRight && !looksLikeDateOrHeader && !looksLikeSkillRow && textJoined.length > 48) {
                multiColumnHits++;
              }
              fullText += textJoined + '\n';
            });
            fullText += '\n';
          }

          const charsPerPage = fullText.replace(/\s+/g, '').length / Math.max(1, pdf.numPages);
          state.resumeText = fullText.trim();
          state.parserMeta = {
            pageCount: pdf.numPages,
            hasMultiColumnHint: totalLines > 10 && (multiColumnHits / totalLines) > 0.22,
            hasTables: false,
            isLowTextPdf: charsPerPage < 120,
            fileExt: 'pdf'
          };
        } else if (ext === 'docx') {
          if (!window.mammoth) throw new Error('DOCX parser is still loading. Please try again in a moment.');
          const arrayBuffer = await file.arrayBuffer();
          const rawRes = await mammoth.extractRawText({ arrayBuffer });
          const htmlRes = await mammoth.convertToHtml({ arrayBuffer });
          const text = (rawRes.value || '').trim();
          const words = countWords(text);
          state.resumeText = text;
          state.parserMeta = {
            pageCount: Math.max(1, Math.ceil(words / 480)),
            hasMultiColumnHint: false,
            hasTables: /<table[\s>]/i.test(htmlRes.value || ''),
            isLowTextPdf: false,
            fileExt: 'docx'
          };
        } else if (ext === 'txt' || ext === 'md') {
          const text = (await file.text()).trim();
          const words = countWords(text);
          state.resumeText = text;
          state.parserMeta = {
            pageCount: Math.max(1, Math.ceil(words / 480)),
            hasMultiColumnHint: false,
            hasTables: /\|.*\|.*\|/.test(text),
            isLowTextPdf: false,
            fileExt: ext
          };
        } else {
          throw new Error('Unsupported file format. Please upload a .PDF, .DOCX, .TXT, or .MD file.');
        }

        if (!state.resumeText || countWords(state.resumeText) < 15) {
          throw new Error('Could not extract readable text from this file (it may be a scanned image PDF). Try a text-selectable PDF or paste your resume text.');
        }

        el.uploadedFileName.textContent = file.name;
        el.uploadedFileMeta.textContent = `${ext.toUpperCase()} • ${countWords(state.resumeText)} words • ~${state.parserMeta.pageCount} page${state.parserMeta.pageCount > 1 ? 's' : ''}`;
        el.fileStatusCard.classList.remove('hidden');
        updateRunButtonState();
        showToast(`Parsed ${file.name} (${countWords(state.resumeText)} words)`);
      } catch (err) {
        state.resumeText = '';
        el.fileStatusCard.classList.add('hidden');
        el.parseErrorBox.textContent = err.message || 'Failed to parse file.';
        el.parseErrorBox.classList.remove('hidden');
        updateRunButtonState();
      } finally {
        el.dropzone.classList.remove('opacity-60', 'pointer-events-none');
      }
    }

    // =========================================================================
    // 7. JOB DESCRIPTION KEYWORD EXTRACTOR (TF-BASED)
    // =========================================================================
    function extractJdKeywords(jdText) {
      if (!jdText || jdText.trim().length < 40) return [];
      const cleaned = jdText.toLowerCase().replace(/[^a-z0-9+#.\-\s/]/g, ' ').replace(/(?<=\s)\.(?=\s)|\.(?=\s|$)/g, ' ');
      const tokens = cleaned.split(/\s+/).filter(t => t.length >= 2 && !STOP_WORDS.has(t) && !/^\d+$/.test(t));
      const freq = new Map();

      tokens.forEach(t => freq.set(t, (freq.get(t) || 0) + 1));
      // Also capture high-signal bigrams
      for (let i = 0; i < tokens.length - 1; i++) {
        const bg = `${tokens[i]} ${tokens[i + 1]}`;
        if (tokens[i].length > 2 && tokens[i + 1].length > 2) {
          freq.set(bg, (freq.get(bg) || 0) + 1.4);
        }
      }

      return Array.from(freq.entries())
        .filter(([term, score]) => score >= 1.5 || /[+#.]/.test(term))
        .sort((a, b) => b[1] - a[1])
        .slice(0, 18)
        .map(([term]) => term);
    }

    // =========================================================================
    // 8. DETERMINISTIC ATS SCORING & 15-POINT DIAGNOSTIC ENGINE
    // =========================================================================
    function runAtsEngine(resumeText, domainKey, roleKey, levelKey, jdText, parserMeta) {
      const domain = DOMAIN_TAXONOMY[domainKey];
      const role = domain.roles[roleKey];
      const bench = SENIORITY_BENCHMARKS[levelKey];
      const weights = domain.weights;

      const textLower = resumeText.toLowerCase();
      const lines = resumeText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      const wordCount = countWords(resumeText);

      // Extract bullet lines
      const bulletLines = lines.filter(l => BULLET_LINE_REGEX.test(l) || (l.length > 42 && /^[A-Z][a-z]+ed\b/.test(l)));
      const effectiveBullets = bulletLines.length >= 3 ? bulletLines : lines.filter(l => l.length > 45 && !/@/.test(l));

      // ---- SECTION DETECTION ----
      const sectionPatterns = {
        summary:    /^(professional\s+)?(summary|profile|executive\s+summary|objective|about(\s+me)?)\b/i,
        experience: /^(work\s+|professional\s+)?(experience|employment(\s+history)?|career\s+history)\b/i,
        education:  /^(education|academic\s+background|qualifications)\b/i,
        skills:     /^(technical\s+|core\s+)?(skills|competencies|technologies|tech\s+stack|expertise)\b/i,
        projects:   /^(projects|selected\s+projects|key\s+projects|open[\s-]source)\b/i,
        certifications: /^(certifications?|licenses?|credentials|accreditations)\b/i,
        publications: /^(publications?|research|patents|papers)\b/i,
        portfolio:  /(portfolio|behance\.net|dribbble\.com|case\s+stud)/i
      };
      const creativeHeadingPattern = /^(my\s+journey|what\s+i\s+know|where\s+i['’]ve\s+been|about\s+me|who\s+i\s+am|my\s+story)\b/i;

      const detectedSections = [];
      const creativeHeadingsFound = [];
      lines.forEach(line => {
        if (line.length < 45) {
          if (creativeHeadingPattern.test(line)) creativeHeadingsFound.push(line);
          Object.entries(sectionPatterns).forEach(([sec, rx]) => {
            if (sec !== 'portfolio' && rx.test(line) && !detectedSections.includes(sec)) {
              detectedSections.push(sec);
            }
          });
        }
      });
      if (sectionPatterns.portfolio.test(resumeText) && !detectedSections.includes('portfolio')) {
        detectedSections.push('portfolio');
      }

      // ---- CONTACT & LINKS DETECTION ----
      const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(resumeText);
      const hasPhone = /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2,5}\)?[\s.-]?){2,4}\d{2,5}/.test(resumeText) && /\d{7,}/.test(resumeText.replace(/[\s().+-]/g, ''));
      const hasLinkedin = /linkedin\.com\/in\/[a-z0-9_-]+/i.test(resumeText) || /\blinkedin\b/i.test(resumeText);
      const hasGithub = /github\.com\/[a-z0-9_-]+/i.test(resumeText) || /\bgithub\b/i.test(resumeText);
      const hasLocation = /\b([A-Z][a-zA-Z.\s]{2,22},\s*[A-Z]{2,}|Remote|Hybrid|London|New York|San Francisco|Seattle|Austin|Boston|Chicago|Toronto|Vancouver|Bengaluru|Bangalore|Mumbai|Delhi|Noida|Gurugram|Gurgaon|Hyderabad|Pune|Chennai|Kolkata|Berlin|Munich|Amsterdam|Paris|Dublin|Sydney|Melbourne|Tokyo|Singapore|Dubai|India|USA|UK|Canada|Germany|Australia)\b/i.test(resumeText);

      // ---- KEYWORD ANALYSIS ----
      const matchedCore = role.coreSkills.filter(k => hasTerm(textLower, k));
      const missingCore = role.coreSkills.filter(k => !hasTerm(textLower, k));
      const matchedTools = role.tools.filter(k => hasTerm(textLower, k));
      const missingTools = role.tools.filter(k => !hasTerm(textLower, k));
      const matchedDomain = role.domainTerms.filter(k => hasTerm(textLower, k));
      const missingDomain = role.domainTerms.filter(k => !hasTerm(textLower, k));
      const matchedDiff = role.differentiators.filter(k => hasTerm(textLower, k));
      const missingDiff = role.differentiators.filter(k => !hasTerm(textLower, k));

      const jdKeywords = extractJdKeywords(jdText);
      const matchedJd = jdKeywords.filter(k => hasTerm(textLower, k));
      const missingJd = jdKeywords.filter(k => !hasTerm(textLower, k));

      // ---- QUANTIFIED IMPACT & VERBS ----
      const quantifiedBullets = effectiveBullets.filter(b => METRIC_REGEX.test(b));
      const metricRatio = effectiveBullets.length > 0 ? quantifiedBullets.length / effectiveBullets.length : 0;

      const weakPhraseHits = [];
      WEAK_PHRASES.forEach(p => {
        if (textLower.includes(p)) weakPhraseHits.push(p);
      });

      const strongVerbHits = STRONG_ACTION_VERBS.filter(v => hasTerm(textLower, v));
      const buzzwordHits = BUZZWORD_CLICHES.filter(b => textLower.includes(b));
      const firstPersonMatches = resumeText.match(/\b(I|me|my|myself|our|we)\b/gi) || [];

      // ---- BULLET LENGTH & DATES ----
      const bulletWordCounts = effectiveBullets.map(b => countWords(b));
      const longBullets = effectiveBullets.filter(b => countWords(b) > 38);
      const shortBullets = effectiveBullets.filter(b => countWords(b) < 7);
      const dateMatches = resumeText.match(/\b((?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+(?:'\d{2}|\d{4})|(?:19|20)\d{2}\s*(?:[-–—]|to)\s*(?:(?:19|20)\d{2}|present|current)|\d{1,2}\/(?:19|20)?\d{2})\b/gi) || [];
      const hasNonAsciiArtifacts = /[\u{1F300}-\u{1FAFF}★☆✓✔✘]/u.test(resumeText);

      // =======================================================================
      // DIMENSION SCORING & RECONCILED DEDUCTION LEDGER
      // =======================================================================
      const deductions = []; // { id, dimension, rule, points, reason, fix, severity }
      const gapCandidates = []; // All 22+ structured checks to pick the exact Top 15 Lacking Points

      function addFinding({ id, dimension, dimKey, rule, maxDeduct, actualDeduct, severity, reason, standard, fix, example, isHardGap }) {
        const pts = Math.round(Math.max(0, Math.min(maxDeduct, actualDeduct)) * 10) / 10;
        if (pts > 0) {
          deductions.push({ id, dimension, dimKey, rule, points: pts, reason, fix, severity });
        }
        gapCandidates.push({
          id, dimension, dimKey, title: rule, severity: pts > 0 ? severity : 'optimization',
          pointsImpact: pts, isHardGap: pts > 0 || isHardGap,
          finding: reason, standard, fix, example
        });
        return pts;
      }

      // ---- DIMENSION 1: ROLE & DOMAIN KEYWORD ARCHITECTURE ----
      let d1Deduct = 0;
      const coreRatio = matchedCore.length / role.coreSkills.length;
      const toolRatio = matchedTools.length / role.tools.length;
      const domainRatio = matchedDomain.length / role.domainTerms.length;

      const coreMax = weights.keywords * 0.45;
      const coreCut = coreRatio < 0.70 ? coreMax * Math.min(1, (0.70 - coreRatio) / 0.70) : 0;
      d1Deduct += addFinding({
        id: 'kw_core', dimension: 'Keyword Architecture', dimKey: 'keywords',
        rule: 'Missing Core Role Competencies',
        maxDeduct: coreMax, actualDeduct: coreCut,
        severity: coreRatio < 0.4 ? 'critical' : 'high',
        reason: `Matched ${matchedCore.length} of ${role.coreSkills.length} core ${role.title} competencies (${Math.round(coreRatio * 100)}%). Missing: ${missingCore.slice(0, 5).join(', ') || 'none'}.`,
        standard: `Industry ATS filters expect ≥70% coverage of core ${role.title} competencies.`,
        fix: `Weave missing core skills (${missingCore.slice(0, 4).join(', ')}) naturally into experience bullets and your skills section.`,
        example: missingCore.length ? `Example: Integrate "${missingCore[0]}" and "${missingCore[1] || missingCore[0]}" into a quantified achievement bullet.` : 'Core competencies are well covered; mirror exact phrasing from target postings.',
        isHardGap: missingCore.length > 0
      });

      const toolMax = weights.keywords * 0.30;
      const toolCut = toolRatio < 0.45 ? toolMax * Math.min(1, (0.45 - toolRatio) / 0.45) : 0;
      d1Deduct += addFinding({
        id: 'kw_tools', dimension: 'Keyword Architecture', dimKey: 'keywords',
        rule: 'Underrepresented Technical Stack & Tools',
        maxDeduct: toolMax, actualDeduct: toolCut,
        severity: toolRatio < 0.25 ? 'critical' : 'high',
        reason: `Detected ${matchedTools.length} of ${role.tools.length} standard ${role.title} tools (${Math.round(toolRatio * 100)}%). Missing: ${missingTools.slice(0, 5).join(', ') || 'none'}.`,
        standard: `Recruiters filter candidates by exact tool names (≥45% stack overlap expected).`,
        fix: `Add a structured Tools/Technologies line including relevant stack items you know: ${missingTools.slice(0, 5).join(', ')}.`,
        example: `Tools & Platforms: ${[...matchedTools.slice(0, 3), ...missingTools.slice(0, 3)].join(', ')}`,
        isHardGap: missingTools.length > 0
      });

      const domainMax = weights.keywords * 0.25;
      let domainCut = domainRatio < 0.40 ? domainMax * Math.min(1, (0.40 - domainRatio) / 0.40) : 0;
      if (jdKeywords.length >= 5) {
        const jdRatio = matchedJd.length / jdKeywords.length;
        const jdCut = jdRatio < 0.65 ? domainMax * Math.min(1, (0.65 - jdRatio) / 0.65) : 0;
        domainCut = Math.max(domainCut, jdCut);
      }
      d1Deduct += addFinding({
        id: 'kw_domain', dimension: 'Keyword Architecture', dimKey: 'keywords',
        rule: jdKeywords.length >= 5 ? 'Job Description & Domain Terminology Gap' : 'Missing Industry Domain Terminology',
        maxDeduct: domainMax, actualDeduct: domainCut,
        severity: domainCut > 3.5 ? 'high' : 'moderate',
        reason: jdKeywords.length >= 5
          ? `Matched ${matchedJd.length}/${jdKeywords.length} extracted JD keywords and ${matchedDomain.length}/${role.domainTerms.length} domain terms. Missing JD terms: ${missingJd.slice(0, 5).join(', ') || 'none'}.`
          : `Only ${matchedDomain.length} of ${role.domainTerms.length} specialized ${domain.name} concepts appear (${missingDomain.slice(0, 4).join(', ')}).`,
        standard: `Modern semantic ATS parsers rank resumes higher when domain vocabulary mirrors industry standards and job postings.`,
        fix: `Incorporate high-signal domain phrases (${(missingJd.length ? missingJd : missingDomain).slice(0, 4).join(', ')}) where truthful to your experience.`,
        example: `Mirror exact terminology used in job descriptions rather than generic synonyms.`,
        isHardGap: missingDomain.length > 0 || missingJd.length > 0
      });
      d1Deduct = Math.min(weights.keywords, Math.round(d1Deduct * 10) / 10);

      // ---- DIMENSION 2: QUANTIFIED IMPACT & EVIDENCE DENSITY ----
      let d2Deduct = 0;
      const metricMax = weights.impact * 0.60;
      const metricCut = metricRatio < bench.idealMetricRatio
        ? metricMax * Math.min(1, (bench.idealMetricRatio - metricRatio) / bench.idealMetricRatio)
        : 0;
      d2Deduct += addFinding({
        id: 'impact_metrics', dimension: 'Quantified Impact', dimKey: 'impact',
        rule: 'Insufficient Quantified Metrics & Outcomes',
        maxDeduct: metricMax, actualDeduct: metricCut,
        severity: metricRatio < 0.25 ? 'critical' : 'high',
        reason: `Only ${quantifiedBullets.length} of ${effectiveBullets.length} experience bullets (${Math.round(metricRatio * 100)}%) contain measurable numbers or business metrics.`,
        standard: `For ${bench.label} ${role.title} roles, ≥${Math.round(bench.idealMetricRatio * 100)}% of bullets should prove impact with %, $, scale, or time saved.`,
        fix: `Rewrite responsibility-only bullets using the XYZ formula: "Accomplished [X] as measured by [Y], by doing [Z]."`,
        example: `Weak: "Improved app performance." -> Strong: "Reduced page load latency by 38% (2.4s to 1.5s) by implementing code-splitting and Redis caching."`,
        isHardGap: metricRatio < 0.75
      });

      const weakMax = weights.impact * 0.25;
      const weakCut = weakPhraseHits.length > 0 ? Math.min(weakMax, weakPhraseHits.length * 1.8) : 0;
      d2Deduct += addFinding({
        id: 'impact_passive', dimension: 'Quantified Impact', dimKey: 'impact',
        rule: 'Passive & Task-Based Language Detected',
        maxDeduct: weakMax, actualDeduct: weakCut,
        severity: weakPhraseHits.length >= 2 ? 'high' : 'moderate',
        reason: weakPhraseHits.length
          ? `Found ${weakPhraseHits.length} passive phrase(s): "${weakPhraseHits.slice(0, 4).join('", "')}". These describe job duties rather than ownership.`
          : `No major passive phrases detected; continue leading every bullet with direct ownership verbs.`,
        standard: `High-scoring resumes eliminate "responsible for" and "helped with" in favor of decisive action verbs.`,
        fix: `Replace passive openers with strong verbs (${STRONG_ACTION_VERBS.slice(0, 6).join(', ')}).`,
        example: `Replace "Responsible for managing deployments" with "Automated zero-downtime CI/CD deployments across 14 microservices."`,
        isHardGap: weakPhraseHits.length > 0
      });

      const verbMax = weights.impact * 0.15;
      const verbCut = strongVerbHits.length < 5 ? verbMax * ((5 - strongVerbHits.length) / 5) : 0;
      d2Deduct += addFinding({
        id: 'impact_verbs', dimension: 'Quantified Impact', dimKey: 'impact',
        rule: 'Low Action Verb Variety & Leadership Signal',
        maxDeduct: verbMax, actualDeduct: verbCut,
        severity: 'moderate',
        reason: `Detected ${strongVerbHits.length} distinct high-impact action verbs (benchmark: ≥6 distinct verbs across experience bullets).`,
        standard: `Varied ownership verbs prevent repetitive phrasing and signal seniority to both ATS and hiring managers.`,
        fix: `Diversify bullet openers with domain-appropriate verbs (Architected, Scaled, Spearheaded, Negotiated, Automated).`,
        example: `Avoid repeating the same opening verb more than twice across your resume.`,
        isHardGap: strongVerbHits.length < 7
      });
      d2Deduct = Math.min(weights.impact, Math.round(d2Deduct * 10) / 10);

      // ---- DIMENSION 3: STRUCTURAL INTEGRITY & SECTION COMPLETENESS ----
      let d3Deduct = 0;
      const missingReqSections = role.requiredSections.filter(s => !detectedSections.includes(s));
      const secMax = weights.structure * 0.55;
      const secCut = missingReqSections.length > 0 ? Math.min(secMax, (missingReqSections.length / role.requiredSections.length) * secMax * 1.3) : 0;
      d3Deduct += addFinding({
        id: 'struct_sections', dimension: 'Structural Completeness', dimKey: 'structure',
        rule: 'Missing Mandatory Role Sections',
        maxDeduct: secMax, actualDeduct: secCut,
        severity: missingReqSections.includes('experience') || missingReqSections.includes('skills') ? 'critical' : 'high',
        reason: missingReqSections.length
          ? `Missing required section(s) for ${role.title}: ${missingReqSections.map(s => s.toUpperCase()).join(', ')}.`
          : `All required sections (${role.requiredSections.join(', ')}) were detected.`,
        standard: `${role.title} resumes must clearly segment ${role.requiredSections.join(', ')}.`,
        fix: `Add clearly labeled top-level headings for: ${missingReqSections.join(', ') || 'all core sections'}.`,
        example: `Use exact standard headings: EXPERIENCE, PROJECTS, SKILLS, EDUCATION.`,
        isHardGap: missingReqSections.length > 0
      });

      const hasSummary = detectedSections.includes('summary');
      const sumMax = weights.structure * 0.20;
      const sumCut = !hasSummary ? sumMax : 0;
      d3Deduct += addFinding({
        id: 'struct_summary', dimension: 'Structural Completeness', dimKey: 'structure',
        rule: 'Missing Role-Calibrated Executive Summary',
        maxDeduct: sumMax, actualDeduct: sumCut,
        severity: 'moderate',
        reason: hasSummary
          ? `Summary section detected — ensure it leads with years of experience, target role title, and top 2 quantified wins.`
          : `No Professional Summary or Profile section found at the top of the resume.`,
        standard: `A crisp 2–3 line summary anchors ATS keyword weighting in the top third of page 1.`,
        fix: `Add a 2–3 sentence SUMMARY directly below your contact header targeting "${role.title}".`,
        example: `${bench.label} ${role.title} with [X]+ years specializing in ${role.coreSkills.slice(0, 3).join(', ')}, delivering [top metric].`,
        isHardGap: !hasSummary
      });

      const creativeMax = weights.structure * 0.25;
      const creativeCut = creativeHeadingsFound.length > 0 ? creativeMax : 0;
      d3Deduct += addFinding({
        id: 'struct_headings', dimension: 'Structural Completeness', dimKey: 'structure',
        rule: 'Non-Standard Creative Section Headings',
        maxDeduct: creativeMax, actualDeduct: creativeCut,
        severity: 'high',
        reason: creativeHeadingsFound.length
          ? `Found non-standard heading(s): "${creativeHeadingsFound.join('", "')}". Legacy ATS parsers fail to map these to Experience/Skills fields.`
          : `Section headings follow ATS-standard naming conventions.`,
        standard: `ATS parsers map sections using standard labels (Experience, Education, Skills, Summary).`,
        fix: `Rename creative headings to standard labels: "Work Experience", "Skills", "Education", "Professional Summary".`,
        example: `Change "My Journey" -> "Work Experience" and "What I Know" -> "Technical Skills".`,
        isHardGap: creativeHeadingsFound.length > 0
      });
      d3Deduct = Math.min(weights.structure, Math.round(d3Deduct * 10) / 10);

      // ---- DIMENSION 4: ATS PARSEABILITY & FORMATTING HYGIENE ----
      let d4Deduct = 0;
      const missingContact = [];
      if (!hasEmail) missingContact.push('Email');
      if (!hasPhone) missingContact.push('Phone');
      if (!hasLinkedin) missingContact.push('LinkedIn URL');
      if (!hasLocation) missingContact.push('City/Location');

      const contactMax = weights.parseability * 0.35;
      const contactCut = missingContact.length > 0 ? Math.min(contactMax, missingContact.length * 1.4) : 0;
      d4Deduct += addFinding({
        id: 'parse_contact', dimension: 'ATS Parseability', dimKey: 'parseability',
        rule: 'Incomplete Contact & Profile Metadata',
        maxDeduct: contactMax, actualDeduct: contactCut,
        severity: !hasEmail || !hasPhone ? 'critical' : 'moderate',
        reason: missingContact.length
          ? `Missing header contact field(s): ${missingContact.join(', ')}.`
          : `Core contact fields (Email, Phone, LinkedIn, Location) are present.`,
        standard: `ATS candidate profiles require plain-text Email, Phone, Location, and LinkedIn in the top body (not inside PDF headers/footers).`,
        fix: `Place ${missingContact.join(', ')} on a clean single line directly under your name.`,
        example: `City, State | name@domain.com | (555) 123-4567 | linkedin.com/in/yourprofile`,
        isHardGap: missingContact.length > 0
      });

      const layoutMax = weights.parseability * 0.35;
      let layoutCut = 0;
      const layoutIssues = [];
      if (parserMeta.isLowTextPdf) { layoutCut += layoutMax; layoutIssues.push('low selectable text density (possible scanned/image PDF)'); }
      if (parserMeta.hasMultiColumnHint) { layoutCut += layoutMax * 0.7; layoutIssues.push('multi-column layout detected (causes reading-order scrambling)'); }
      if (parserMeta.hasTables) { layoutCut += layoutMax * 0.65; layoutIssues.push('HTML/Word tables detected (breaks legacy ATS parsers)'); }
      if (hasNonAsciiArtifacts) { layoutCut += layoutMax * 0.35; layoutIssues.push('decorative Unicode icons/emojis detected'); }
      layoutCut = Math.min(layoutMax, layoutCut);

      d4Deduct += addFinding({
        id: 'parse_layout', dimension: 'ATS Parseability', dimKey: 'parseability',
        rule: 'ATS Layout & File Parseability Risk',
        maxDeduct: layoutMax, actualDeduct: layoutCut,
        severity: layoutCut > 2.5 ? 'critical' : 'moderate',
        reason: layoutIssues.length
          ? `Detected parseability risk(s): ${layoutIssues.join('; ')}.`
          : `Clean single-column plain-text extraction with zero table or graphic-encoding errors.`,
        standard: `Single-column, text-selectable PDF or DOCX without tables, text boxes, or icons achieves 99%+ ATS parse accuracy.`,
        fix: `Flatten multi-column designs and tables into a single-column hierarchy using standard bullet points (- or •).`,
        example: `Avoid Canva/two-column graphic templates for ATS applications; use clean single-column Word/Google Docs/LaTeX exports.`,
        isHardGap: layoutIssues.length > 0
      });

      const dateMax = weights.parseability * 0.30;
      const dateCut = dateMatches.length < 2 ? dateMax : 0;
      d4Deduct += addFinding({
        id: 'parse_dates', dimension: 'ATS Parseability', dimKey: 'parseability',
        rule: 'Missing or Unparseable Employment Dates',
        maxDeduct: dateMax, actualDeduct: dateCut,
        severity: 'high',
        reason: dateMatches.length < 2
          ? `Detected only ${dateMatches.length} standard date range(s). ATS tenure calculators require explicit month/year dates on every role.`
          : `Detected ${dateMatches.length} parseable date entries for automated tenure calculation.`,
        standard: `Use consistent "MMM YYYY – MMM YYYY" or "MMM YYYY – Present" formatting right-aligned on every role.`,
        fix: `Add explicit start and end months/years to every position and degree.`,
        example: `Senior Engineer — Acme Corp | Mar 2022 – Present`,
        isHardGap: dateMatches.length < 3
      });
      d4Deduct = Math.min(weights.parseability, Math.round(d4Deduct * 10) / 10);

      // ---- DIMENSION 5: SENIORITY, LENGTH & TONE CALIBRATION ----
      let d5Deduct = 0;
      const lenMax = weights.seniority * 0.45;
      let lenCut = 0;
      let lenReason = `Word count is ${wordCount} words, within the optimal ${bench.minWords}–${bench.maxWords} word band for ${bench.label} roles.`;
      if (wordCount < bench.minWords) {
        const deficit = (bench.minWords - wordCount) / bench.minWords;
        lenCut = lenMax * Math.min(1, deficit * 1.4);
        lenReason = `Resume is too brief (${wordCount} words vs. ${bench.minWords}–${bench.maxWords} word benchmark for ${bench.label} roles), limiting keyword depth and evidence.`;
      } else if (wordCount > bench.maxWords) {
        const excess = (wordCount - bench.maxWords) / bench.maxWords;
        lenCut = lenMax * Math.min(1, excess * 1.2);
        lenReason = `Resume is overly dense (${wordCount} words vs. ${bench.minWords}–${bench.maxWords} word benchmark for ${bench.label} roles), diluting high-signal keywords.`;
      }
      d5Deduct += addFinding({
        id: 'sen_length', dimension: 'Seniority & Calibration', dimKey: 'seniority',
        rule: 'Word Count Outside Seniority Benchmark',
        maxDeduct: lenMax, actualDeduct: lenCut,
        severity: lenCut > 2.5 ? 'high' : 'moderate',
        reason: lenReason,
        standard: `${bench.label} resumes perform best at ${bench.minWords}–${bench.maxWords} words (~${bench.maxPages} page${bench.maxPages > 1 ? 's' : ''}).`,
        fix: wordCount < bench.minWords
          ? `Expand recent roles to 4–5 detailed impact bullets and include key projects or technical scope.`
          : `Trim older roles (5+ years ago) to 2–3 bullets and tighten wordy descriptions.`,
        example: `Target 3–5 concise bullets per recent role, 12–28 words each.`,
        isHardGap: lenCut > 0
      });

      const toneMax = weights.seniority * 0.30;
      let toneCut = 0;
      const toneIssues = [];
      if (buzzwordHits.length > 0) { toneCut += Math.min(toneMax * 0.65, buzzwordHits.length * 0.9); toneIssues.push(`cliché buzzwords (${buzzwordHits.slice(0, 4).join(', ')})`); }
      if (firstPersonMatches.length > 2) { toneCut += Math.min(toneMax * 0.55, (firstPersonMatches.length - 1) * 0.5); toneIssues.push(`${firstPersonMatches.length} first-person pronouns ("I", "my", "we")`); }
      toneCut = Math.min(toneMax, toneCut);

      d5Deduct += addFinding({
        id: 'sen_tone', dimension: 'Seniority & Calibration', dimKey: 'seniority',
        rule: 'Buzzword Clichés or First-Person Pronouns',
        maxDeduct: toneMax, actualDeduct: toneCut,
        severity: toneCut > 1.5 ? 'moderate' : 'low',
        reason: toneIssues.length
          ? `Detected ${toneIssues.join(' and ')}.`
          : `Tone is crisp, objective, and free of generic self-praise clichés.`,
        standard: `Industry resumes use implied first-person ("Built X") and prove traits through results instead of adjectives.`,
        fix: `Delete subjective fluff (${buzzwordHits.slice(0, 3).join(', ') || '"hardworking", "team player"'}) and remove "I / my / we".`,
        example: `Instead of "I am a detail-oriented team player", write "Collaborated across 3 squads to cut production defect rates by 41%."`,
        isHardGap: toneIssues.length > 0
      });

      const bulletDiscMax = weights.seniority * 0.25;
      const bulletDiscCut = (longBullets.length >= 2 || shortBullets.length >= 3) ? bulletDiscMax * 0.85 : 0;
      d5Deduct += addFinding({
        id: 'sen_bullets', dimension: 'Seniority & Calibration', dimKey: 'seniority',
        rule: 'Bullet Length & Scannability Discipline',
        maxDeduct: bulletDiscMax, actualDeduct: bulletDiscCut,
        severity: 'moderate',
        reason: longBullets.length >= 2
          ? `${longBullets.length} bullets exceed 38 words (wall-of-text risk during 6-second recruiter scans).`
          : shortBullets.length >= 3
            ? `${shortBullets.length} bullets are under 7 words — too vague to convey scope or method.`
            : `Bullet length averages ${bulletWordCounts.length ? Math.round(bulletWordCounts.reduce((a, b) => a + b, 0) / bulletWordCounts.length) : 0} words — well calibrated for rapid scanning.`,
        standard: `Optimal ATS & recruiter scannability is 1–2 lines (12–28 words) per bullet.`,
        fix: `Split dense multi-sentence bullets into focused single-impact lines and expand fragment bullets with tools + results.`,
        example: `Keep each bullet to one clear action, method, and measurable result.`,
        isHardGap: bulletDiscCut > 0
      });
      d5Deduct = Math.min(weights.seniority, Math.round(d5Deduct * 10) / 10);

      // ---- DIMENSION 6: ROLE-SPECIFIC DIFFERENTIATORS & PROOF OF WORK ----
      let d6Deduct = 0;
      const diffRatio = matchedDiff.length / role.differentiators.length;
      const diffMax = weights.differentiators * 0.65;
      const diffCut = diffRatio < 0.45 ? diffMax * Math.min(1, (0.45 - diffRatio) / 0.45) : 0;
      d6Deduct += addFinding({
        id: 'diff_signals', dimension: 'Role Differentiators', dimKey: 'differentiators',
        rule: `Missing High-Signal ${role.title} Differentiators`,
        maxDeduct: diffMax, actualDeduct: diffCut,
        severity: diffRatio < 0.2 ? 'high' : 'moderate',
        reason: `Only ${matchedDiff.length} of ${role.differentiators.length} senior/differentiator signals found (${missingDiff.slice(0, 4).join(', ')}).`,
        standard: `Top-decile ${role.title} candidates explicitly reference role-defining KPIs (${role.differentiators.slice(0, 4).join(', ')}).`,
        fix: `Highlight concrete proof points around ${missingDiff.slice(0, 3).join(', ')} in your most recent role.`,
        example: role.standards[0],
        isHardGap: missingDiff.length > 0
      });

      const needsGithub = domain.requiredLinks.includes('github');
      const needsPortfolio = role.requiredSections.includes('portfolio');
      const proofMissing = (needsGithub && !hasGithub) || (needsPortfolio && !detectedSections.includes('portfolio'));
      const proofMax = weights.differentiators * 0.35;
      const proofCut = proofMissing ? proofMax : 0;
      d6Deduct += addFinding({
        id: 'diff_proof', dimension: 'Role Differentiators', dimKey: 'differentiators',
        rule: needsGithub ? 'Missing GitHub / Code Portfolio Link' : needsPortfolio ? 'Missing Design Portfolio / Case Studies Link' : 'Missing External Proof-of-Work Links',
        maxDeduct: proofMax, actualDeduct: proofCut,
        severity: proofMissing ? 'high' : 'low',
        reason: proofMissing
          ? `No ${needsGithub ? 'GitHub repository' : 'Portfolio / Case Study'} link detected. Hiring teams in ${domain.name} expect verifiable external proof.`
          : `External profile/proof links are included — verify all URLs are clickable and up to date.`,
        standard: role.standards[0],
        fix: `Add a clean, custom URL (e.g., ${needsGithub ? 'github.com/username' : needsPortfolio ? 'yourname.design' : 'linkedin.com/in/username'}) in your header.`,
        example: `Place clickable links directly in the top contact bar without URL shorteners.`,
        isHardGap: proofMissing
      });
      d6Deduct = Math.min(weights.differentiators, Math.round(d6Deduct * 10) / 10);

      // ---- SUPPLEMENTARY DIAGNOSTIC CHECKS TO ENSURE 15 SHARP, SPECIFIC POINTS ----
      const supplementaryChecks = [
        {
          id: 'supp_title_align', dimension: 'Keyword Architecture', dimKey: 'keywords',
          title: 'Exact Target Job Title Alignment',
          severity: hasTerm(textLower, role.title) ? 'optimization' : 'moderate',
          pointsImpact: 0, isHardGap: !hasTerm(textLower, role.title),
          finding: hasTerm(textLower, role.title)
            ? `Exact title "${role.title}" appears in your resume — ensure it is also placed in your headline/summary.`
            : `The exact target title "${role.title}" does not appear verbatim in your resume.`,
          standard: `ATS title-matching algorithms give a relevance boost when the target job title appears in the headline or summary.`,
          fix: `Add "${role.title}" as a clean subtitle directly beneath your name or in the opening line of your summary.`,
          example: `Header: YOUR NAME — ${role.title}`
        },
        {
          id: 'supp_skills_grouping', dimension: 'Structural Completeness', dimKey: 'structure',
          title: 'Uncategorized Skills Block',
          severity: /languages:|frameworks:|tools:|cloud:|analytics:/i.test(resumeText) ? 'optimization' : 'moderate',
          pointsImpact: 0, isHardGap: !/languages:|frameworks:|tools:|cloud:|analytics:/i.test(resumeText),
          finding: /languages:|frameworks:|tools:|cloud:|analytics:/i.test(resumeText)
            ? `Skills are grouped into categories; verify your highest-priority ${role.title} terms appear first.`
            : `Skills appear as a flat list (or are absent) without category labels (e.g., Core, Tools, Platforms).`,
          standard: `Categorized skills rows increase 6-second recruiter scan speed and prevent keyword soup.`,
          fix: `Organize skills into 2–4 clean labeled rows (e.g., Core Competencies, Tools & Stack, Methodologies).`,
          example: `Core: ${role.coreSkills.slice(0, 4).join(', ')} | Tools: ${role.tools.slice(0, 4).join(', ')}`
        },
        {
          id: 'supp_jd_tailoring', dimension: 'Keyword Architecture', dimKey: 'keywords',
          title: 'No Job-Specific Tailoring Benchmark Attached',
          severity: jdKeywords.length >= 5 ? 'optimization' : 'moderate',
          pointsImpact: 0, isHardGap: jdKeywords.length < 5,
          finding: jdKeywords.length >= 5
            ? `Tailored against ${jdKeywords.length} job description keywords (${matchedJd.length} matched).`
            : `Resume was evaluated against general ${role.title} standards without a specific Job Description pasted.`,
          standard: `Tailoring the top 5–8 keywords to each specific job posting raises interview callbacks by 2x–3x.`,
          fix: `Paste the target job posting into the optional JD box to uncover company-specific required phrases.`,
          example: `Swap generic phrasing for the exact tool and methodology names in the target posting.`
        },
        {
          id: 'supp_cert_cred', dimension: 'Role Differentiators', dimKey: 'differentiators',
          title: 'Missing Industry Certifications or Credentials',
          severity: detectedSections.includes('certifications') ? 'optimization' : 'moderate',
          pointsImpact: 0, isHardGap: !detectedSections.includes('certifications'),
          finding: detectedSections.includes('certifications')
            ? `Certifications section detected — ensure active dates and issuing organizations are listed.`
            : `No Certifications, Licenses, or Specialized Training section detected.`,
          standard: `Relevant credentials validate domain mastery and pass strict recruiter boolean filters.`,
          fix: `If you hold domain certifications, add a compact 1–2 line Certifications section beneath Education.`,
          example: role.standards[2] || `List credential name, issuer, and year earned.`
        },
        {
          id: 'supp_recency_weight', dimension: 'Seniority & Calibration', dimKey: 'seniority',
          title: 'Top-of-Page Value Density (First 30% Rule)',
          severity: 'optimization',
          pointsImpact: 0, isHardGap: quantifiedBullets.length < 4,
          finding: `Recruiters spend ~80% of initial scan time on the top third of page 1 (Header, Summary, and most recent role).`,
          standard: `Your strongest 2 quantified achievements should appear in the first 3 bullets of your most recent role.`,
          fix: `Reorder bullets inside your current role so the highest-impact metric sits at bullet #1.`,
          example: `Lead your current role with your largest revenue, latency, efficiency, or scale achievement.`
        },
        {
          id: 'supp_progression', dimension: 'Seniority & Calibration', dimKey: 'seniority',
          title: 'Career Progression & Scope Clarity',
          severity: 'optimization',
          pointsImpact: 0, isHardGap: effectiveBullets.length < 6,
          finding: `ATS seniority classifiers look for clear upward scope (team size, budget, ownership, or promotions).`,
          standard: `Explicitly state scope indicators (team size mentored, user base, budget, or cross-functional squads).`,
          fix: `Add scope context to at least 2 bullets (e.g., "across 4 squads", "serving 250K users", "managing $2M budget").`,
          example: `Clarify whether you owned strategy, execution, or mentorship for each major initiative.`
        },
        {
          id: 'supp_acronyms', dimension: 'ATS Parseability', dimKey: 'parseability',
          title: 'Acronym & Full-Term Pairing',
          severity: 'optimization',
          pointsImpact: 0, isHardGap: true,
          finding: `Strict ATS keyword queries may search for either the acronym or the spelled-out term exclusively.`,
          standard: `Include both full terms and common acronyms on first mention where natural.`,
          fix: `Pair critical industry acronyms with their full names once (e.g., "Search Engine Optimization (SEO)", "Continuous Integration (CI/CD)").`,
          example: `Ensures match whether the recruiter searches the abbreviation or full phrase.`
        }
      ];

      // Combine & select EXACTLY 15 lacking/improvement points, ranked by point deduction -> severity -> hardGap
      const severityRank = { critical: 4, high: 3, moderate: 2, low: 1, optimization: 0 };
      const allGaps = [...gapCandidates, ...supplementaryChecks];
      allGaps.sort((a, b) => {
        if (b.pointsImpact !== a.pointsImpact) return b.pointsImpact - a.pointsImpact;
        if (severityRank[b.severity] !== severityRank[a.severity]) return severityRank[b.severity] - severityRank[a.severity];
        return (b.isHardGap ? 1 : 0) - (a.isHardGap ? 1 : 0);
      });
      const lacking15 = allGaps.slice(0, 15);

      // ---- RECONCILE TOTAL SCORE & DIMENSIONS ----
      const dimensions = [
        { key: 'keywords', label: 'Keyword Architecture', max: weights.keywords, deducted: d1Deduct, earned: Math.round((weights.keywords - d1Deduct) * 10) / 10 },
        { key: 'impact', label: 'Quantified Impact', max: weights.impact, deducted: d2Deduct, earned: Math.round((weights.impact - d2Deduct) * 10) / 10 },
        { key: 'structure', label: 'Structural Completeness', max: weights.structure, deducted: d3Deduct, earned: Math.round((weights.structure - d3Deduct) * 10) / 10 },
        { key: 'parseability', label: 'ATS Parseability', max: weights.parseability, deducted: d4Deduct, earned: Math.round((weights.parseability - d4Deduct) * 10) / 10 },
        { key: 'seniority', label: 'Seniority & Calibration', max: weights.seniority, deducted: d5Deduct, earned: Math.round((weights.seniority - d5Deduct) * 10) / 10 },
        { key: 'differentiators', label: 'Role Differentiators', max: weights.differentiators, deducted: d6Deduct, earned: Math.round((weights.differentiators - d6Deduct) * 10) / 10 }
      ];

      // Ensure sum of individual deduction rows matches dimension deductions cleanly
      const totalDeductedRaw = deductions.reduce((sum, d) => sum + d.points, 0);
      const totalDeducted = Math.round(Math.min(100, totalDeductedRaw) * 10) / 10;
      const finalScore = Math.max(0, Math.min(100, Math.round(100 - totalDeducted)));

      deductions.sort((a, b) => b.points - a.points);

      return {
        score: finalScore,
        totalDeducted,
        domainName: domain.name,
        roleTitle: role.title,
        levelLabel: bench.label,
        shortlistBar: bench.shortlistBar,
        wordCount,
        bench,
        dimensions,
        deductions,
        lacking15,
        detectedSections,
        missingReqSections,
        matchedKeywords: [...new Set([...matchedCore, ...matchedTools, ...matchedDomain, ...matchedJd])],
        missingKeywords: [...new Set([...missingCore, ...missingTools, ...missingJd, ...missingDomain])],
        quantifiedBullets,
        industryStandards: role.standards,
        jdUsed: jdKeywords.length >= 5,
        parserDiagnostics: {
          fileType: (parserMeta.fileExt || 'text').toUpperCase(),
          pageCount: parserMeta.pageCount,
          wordCount,
          bulletCount: effectiveBullets.length,
          quantifiedCount: quantifiedBullets.length,
          multiColumnRisk: parserMeta.hasMultiColumnHint ? 'Detected (Risk)' : 'Single-Column Clean',
          tableRisk: parserMeta.hasTables ? 'Tables Detected (Risk)' : 'None Detected',
          textSelectable: parserMeta.isLowTextPdf ? 'Low Density (Risk)' : 'High / Clean',
          contactFields: `${4 - missingContact.length}/4 Found`
        },
        rawText: resumeText
      };
    }

    // =========================================================================
    // 9. UI INITIALIZATION & EVENT BINDING
    // =========================================================================
    function populateDomains() {
      el.domainSelect.innerHTML = Object.entries(DOMAIN_TAXONOMY)
        .map(([k, v]) => `<option value="${k}">${escapeHtml(v.name)}</option>`)
        .join('');
      el.domainSelect.value = state.domain;
      populateRoles();
    }

    function populateRoles() {
      const roles = DOMAIN_TAXONOMY[state.domain].roles;
      el.roleSelect.innerHTML = Object.entries(roles)
        .map(([k, v]) => `<option value="${k}">${escapeHtml(v.title)}</option>`)
        .join('');
      if (!roles[state.role]) {
        state.role = Object.keys(roles)[0];
      }
      el.roleSelect.value = state.role;
      updateRolePreview();
    }

    function updateRolePreview() {
      const role = DOMAIN_TAXONOMY[state.domain].roles[state.role];
      const bench = SENIORITY_BENCHMARKS[state.level];
      el.benchmarkWordRange.textContent = `${bench.minWords}–${bench.maxWords} words • ≥${Math.round(bench.idealMetricRatio * 100)}% quantified`;
      const previewTerms = [...role.coreSkills.slice(0, 4), ...role.tools.slice(0, 3)];
      el.rolePreviewPills.innerHTML = previewTerms
        .map(t => `<span class="text-[11px] font-mono px-2 py-0.5 rounded bg-subtle text-graphite border border-hairline">${escapeHtml(t)}</span>`)
        .join('');
    }

    function updateRunButtonState() {
      const text = state.inputMode === 'paste' ? el.resumeTextInput.value.trim() : state.resumeText.trim();
      el.runAuditBtn.disabled = countWords(text) < 15;
    }

    function setInputMode(mode) {
      state.inputMode = mode;
      if (mode === 'upload') {
        el.uploadPanel.classList.remove('hidden');
        el.pastePanel.classList.add('hidden');
        el.modeUploadBtn.className = 'px-3 py-1 text-xs font-medium rounded bg-surface text-ink shadow-sm transition-all';
        el.modePasteBtn.className = 'px-3 py-1 text-xs font-medium rounded text-graphite hover:text-ink transition-all';
      } else {
        el.uploadPanel.classList.add('hidden');
        el.pastePanel.classList.remove('hidden');
        el.modePasteBtn.className = 'px-3 py-1 text-xs font-medium rounded bg-surface text-ink shadow-sm transition-all';
        el.modeUploadBtn.className = 'px-3 py-1 text-xs font-medium rounded text-graphite hover:text-ink transition-all';
      }
      updateRunButtonState();
    }

    function setSeniority(level) {
      state.level = level;
      document.querySelectorAll('.seniority-btn').forEach(btn => {
        const active = btn.dataset.level === level;
        btn.className = active
          ? 'seniority-btn h-9 text-xs font-medium rounded border border-ink bg-ink text-white transition-colors'
          : 'seniority-btn h-9 text-xs font-medium rounded border border-hairline bg-paper text-graphite hover:border-ink transition-colors';
      });
      updateRolePreview();
    }

    // =========================================================================
    // 10. RENDER RESULTS DASHBOARD
    // =========================================================================
    function renderReport(report) {
      state.lastReport = report;
      state.checkedGapIds.clear();
      state.activeGapFilter = 'all';
      state.gapSearchQuery = '';
      state.preflightChecked.clear();
      const gapSearchEl = document.getElementById('gapSearchInput');
      if (gapSearchEl) gapSearchEl.value = '';
      document.querySelectorAll('.gap-filter-btn').forEach(b => {
        const active = b.dataset.filter === 'all';
        b.className = active
          ? 'gap-filter-btn px-2.5 py-1 text-xs font-medium rounded bg-ink text-white'
          : 'gap-filter-btn px-2.5 py-1 text-xs font-medium rounded border border-hairline bg-surface text-graphite hover:border-ink';
      });
      const kwHelper = document.getElementById('kwInsertionHelper');
      if (kwHelper) kwHelper.classList.add('hidden');
      if (!state.isLiveRescore) {
        const dBadge = document.getElementById('liveDeltaBadge');
        if (dBadge) dBadge.classList.add('hidden');
      }

      el.intakeView.classList.add('hidden');
      el.resultsView.classList.remove('hidden');
      el.navNewAuditBtn.classList.remove('hidden');
      el.navNewAuditBtn.classList.add('inline-flex');

      // Header context
      document.getElementById('resDomainLabel').textContent = report.domainName;
      document.getElementById('resRoleLabel').textContent = report.roleTitle;
      document.getElementById('resLevelLabel').textContent = report.levelLabel;
      document.getElementById('resFileNameHeading').textContent = state.fileName || 'Pasted Resume Audit';
      document.getElementById('dimRoleContext').textContent = `${report.roleTitle} (${report.levelLabel})`;
      document.getElementById('wordCountBadge').textContent = `${report.wordCount} words • ${report.parserDiagnostics.fileType}`;
      document.getElementById('mustHaveRoleTitle').textContent = report.roleTitle;

      const jdBadge = document.getElementById('resJdBadge');
      if (report.jdUsed) jdBadge.classList.remove('hidden'); else jdBadge.classList.add('hidden');

      // Score Ring & Tier
      const score = report.score;
      document.getElementById('scoreBigNumber').textContent = score;
      document.getElementById('totalDeductedStat').textContent = `-${report.totalDeducted.toFixed(1)} pts`;
      document.getElementById('shortlistBarStat').textContent = `${report.shortlistBar}+`;
      updateProjectedScore();

      const circumference = 251.33;
      const offset = circumference - (score / 100) * circumference;
      const arc = document.getElementById('scoreRingArc');
      arc.style.strokeDashoffset = offset;

      let grade = 'F', tierText = 'High Rejection Risk', tierClasses = 'bg-red-50 text-red-900 border border-red-200', ringColor = '#991B1B';
      let verdict = `Your resume falls ${Math.max(0, report.shortlistBar - score)} points below the ${report.shortlistBar}+ shortlist threshold for ${report.roleTitle} roles. Address the critical deductions below before applying.`;

      if (score >= 85) {
        grade = 'A'; tierText = 'Interview-Ready Benchmark'; tierClasses = 'bg-emerald-50 text-emerald-900 border border-emerald-200'; ringColor = '#14532D';
        verdict = `Strong alignment with ${report.roleTitle} industry standards. Your resume clears the ${report.shortlistBar}+ ATS shortlist bar with high parseability and solid evidence.`;
      } else if (score >= report.shortlistBar) {
        grade = 'B'; tierText = 'Competitive — Shortlist Viable'; tierClasses = 'bg-emerald-50 text-emerald-900 border border-emerald-200'; ringColor = '#166534';
        verdict = `Clears the ${report.shortlistBar}+ ATS threshold for ${report.roleTitle}. Closing the top remaining gaps will move you into the top decile of applicants.`;
      } else if (score >= 60) {
        grade = 'C'; tierText = 'Borderline — Needs Revision'; tierClasses = 'bg-amber-50 text-amber-900 border border-amber-200'; ringColor = '#92400E';
        verdict = `Currently ${report.shortlistBar - score} points below the ${report.shortlistBar}+ shortlist bar. Targeted fixes to keywords and quantified impact will recover most lost points.`;
      } else if (score >= 45) {
        grade = 'D'; tierText = 'At Risk of Auto-Filtering'; tierClasses = 'bg-red-50 text-red-900 border border-red-200'; ringColor = '#991B1B';
      }

      arc.setAttribute('stroke', ringColor);
      document.getElementById('scoreGradeLetter').textContent = grade;
      const tierBadge = document.getElementById('scoreTierBadge');
      tierBadge.className = `inline-flex items-center gap-1.5 mt-3 px-2.5 py-1 rounded text-xs font-medium ${tierClasses}`;
      tierBadge.textContent = tierText;
      document.getElementById('scoreVerdictCopy').textContent = verdict;

      // Dimension Bars
      document.getElementById('dimensionBarsContainer').innerHTML = report.dimensions.map(d => {
        const pct = d.max > 0 ? Math.round((d.earned / d.max) * 100) : 0;
        const barColor = pct >= 78 ? 'bg-ink' : pct >= 55 ? 'bg-amber-700' : 'bg-red-800';
        return `
          <div>
            <div class="flex items-center justify-between text-xs mb-1">
              <span class="font-medium text-ink">${escapeHtml(d.label)}</span>
              <span class="font-mono text-[11px] tabular-nums text-graphite">${d.earned.toFixed(1)} <span class="text-stone">/ ${d.max}</span></span>
            </div>
            <div class="w-full h-1.5 bg-subtle rounded-full overflow-hidden">
              <div class="h-full ${barColor} rounded-full transition-all duration-500" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      }).join('');

      // Dimension Radar/Bar Chart
      renderDimensionChart(report.dimensions);

      // Tab counts & renders
      document.getElementById('deductionTabCount').textContent = `(-${report.totalDeducted.toFixed(1)} pts)`;
      document.getElementById('ledgerMathSummary').textContent = `- ${report.totalDeducted.toFixed(1)} pts = ${report.score} / 100`;

      renderLacking15();
      renderDeductionLedger(report.deductions);
      renderIncludedVsMustHave(report);
      renderParserTab(report);

      switchTab('lacking15');
      lucide.createIcons();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderDimensionChart(dimensions) {
      const ctx = document.getElementById('dimensionChart').getContext('2d');
      if (state.chartInstance) {
        state.chartInstance.destroy();
      }
      state.chartInstance = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: dimensions.map(d => d.label.split(' ')[0]),
          datasets: [{
            label: 'Your Resume (%)',
            data: dimensions.map(d => d.max > 0 ? Math.round((d.earned / d.max) * 100) : 0),
            backgroundColor: 'rgba(17, 17, 16, 0.08)',
            borderColor: '#111110',
            borderWidth: 1.75,
            pointBackgroundColor: '#111110',
            pointRadius: 3
          }, {
            label: 'Industry Bar (75%)',
            data: dimensions.map(() => 75),
            backgroundColor: 'transparent',
            borderColor: '#B8B5AD',
            borderWidth: 1,
            borderDash: [4, 4],
            pointRadius: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { boxWidth: 10, font: { family: 'Inter', size: 11 }, color: '#575753' }
            }
          },
          scales: {
            r: {
              min: 0, max: 100,
              ticks: { stepSize: 25, display: false },
              grid: { color: '#E6E4DF' },
              angleLines: { color: '#E6E4DF' },
              pointLabels: { font: { family: 'JetBrains Mono', size: 10 }, color: '#575753' }
            }
          }
        }
      });
    }

    function updateProjectedScore() {
      if (!state.lastReport) return;
      let recovered = 0;
      state.lastReport.lacking15.forEach(item => {
        if (state.checkedGapIds.has(item.id)) {
          recovered += item.pointsImpact > 0 ? item.pointsImpact : 0;
        }
      });
      const projected = Math.min(100, Math.round(state.lastReport.score + recovered));
      document.getElementById('projectedScoreStat').textContent = projected;
    }

    function renderLacking15() {
      const container = document.getElementById('lacking15List');
      const items = state.lastReport.lacking15;
      const filtered = items.filter(item => {
        if (state.activeGapFilter === 'all') return true;
        return item.severity === state.activeGapFilter;
      });

      if (!filtered.length) {
        container.innerHTML = `<div class="p-6 bg-surface hairline-border rounded-lg text-center text-xs text-graphite">No items in this severity filter.</div>`;
        return;
      }

      const sevBadgeMap = {
        critical: 'bg-red-50 text-red-900 border-red-200',
        high: 'bg-amber-50 text-amber-900 border-amber-200',
        moderate: 'bg-subtle text-ink border-hairline',
        low: 'bg-subtle text-graphite border-hairline',
        optimization: 'bg-paper text-graphite border-hairline'
      };

      container.innerHTML = filtered.map(item => {
        const globalIdx = items.indexOf(item) + 1;
        const numStr = String(globalIdx).padStart(2, '0');
        const checked = state.checkedGapIds.has(item.id);
        const badgeCls = sevBadgeMap[item.severity] || sevBadgeMap.moderate;

        return `
          <div class="bg-surface hairline-border rounded-lg p-4 sm:p-5 transition-opacity ${checked ? 'opacity-60' : ''}">
            <div class="flex items-start gap-3.5">
              <label class="mt-0.5 flex items-center cursor-pointer shrink-0">
                <input type="checkbox" data-gap-id="${escapeHtml(item.id)}" ${checked ? 'checked' : ''} class="gap-checkbox w-4 h-4 accent-ink rounded cursor-pointer" />
              </label>
              <div class="flex-1 min-w-0">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-mono text-xs text-stone tabular-nums">${numStr}</span>
                    <h4 class="text-sm font-semibold text-ink ${checked ? 'line-through' : ''}">${escapeHtml(item.title)}</h4>
                    <span class="font-mono text-[10px] uppercase px-2 py-0.5 rounded border ${badgeCls}">${escapeHtml(item.severity)}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="font-mono text-[11px] text-stone">${escapeHtml(item.dimension)}</span>
                    ${item.pointsImpact > 0
                      ? `<span class="font-mono text-xs font-semibold text-red-800 bg-red-50 px-2 py-0.5 rounded tabular-nums">-${item.pointsImpact.toFixed(1)} pts</span>`
                      : `<span class="font-mono text-[11px] text-graphite bg-subtle px-2 py-0.5 rounded">Edge Gain</span>`
                    }
                  </div>
                </div>
                <p class="text-xs text-graphite leading-relaxed mb-2.5">${escapeHtml(item.finding)}</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2.5 border-t border-hairline text-xs">
                  <div>
                    <span class="font-mono text-[10px] uppercase tracking-wider text-stone block mb-0.5">How to Fix</span>
                    <p class="text-ink leading-relaxed">${escapeHtml(item.fix)}</p>
                  </div>
                  <div class="bg-paper rounded p-2.5 border border-hairline">
                    <span class="font-mono text-[10px] uppercase tracking-wider text-stone block mb-0.5">Industry Standard / Example</span>
                    <p class="text-graphite leading-relaxed">${escapeHtml(item.example)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');

      container.querySelectorAll('.gap-checkbox').forEach(cb => {
        cb.addEventListener('change', e => {
          const id = e.target.dataset.gapId;
          if (e.target.checked) state.checkedGapIds.add(id);
          else state.checkedGapIds.delete(id);
          updateProjectedScore();
          renderLacking15();
        });
      });
    }

    function renderDeductionLedger(deductions) {
      const tbody = document.getElementById('deductionTableBody');
      if (!deductions.length) {
        tbody.innerHTML = `<tr><td colspan="4" class="py-8 px-4 text-center text-graphite">Zero points deducted — your resume cleared every calibrated rule.</td></tr>`;
        return;
      }
      tbody.innerHTML = deductions.map(d => `
        <tr class="hover:bg-paper/60 transition-colors">
          <td class="py-3.5 px-4 align-top">
            <span class="font-mono text-xs font-semibold text-red-800 bg-red-50 border border-red-200 px-2 py-0.5 rounded tabular-nums">-${d.points.toFixed(1)} pts</span>
          </td>
          <td class="py-3.5 px-4 align-top">
            <p class="font-semibold text-ink">${escapeHtml(d.rule)}</p>
            <p class="font-mono text-[10px] uppercase text-stone mt-0.5">${escapeHtml(d.dimension)}</p>
          </td>
          <td class="py-3.5 px-4 align-top text-graphite leading-relaxed">${escapeHtml(d.reason)}</td>
          <td class="py-3.5 px-4 align-top text-ink leading-relaxed">${escapeHtml(d.fix)}</td>
        </tr>
      `).join('');
    }

    function renderIncludedVsMustHave(report) {
      document.getElementById('includedCountTag').textContent = `${report.matchedKeywords.length} keywords • ${report.detectedSections.length} sections`;

      document.getElementById('detectedSectionsList').innerHTML = report.detectedSections.length
        ? report.detectedSections.map(s => `<span class="text-xs font-mono px-2.5 py-1 rounded bg-emerald-50 text-emerald-900 border border-emerald-200 capitalize">${escapeHtml(s)}</span>`).join('')
        : `<span class="text-xs text-stone">No standard section headings detected.</span>`;

      document.getElementById('matchedKeywordsList').innerHTML = report.matchedKeywords.length
        ? report.matchedKeywords.map(k => `<span class="text-[11px] font-mono px-2 py-0.5 rounded bg-subtle text-ink border border-hairline">${escapeHtml(k)}</span>`).join('')
        : `<span class="text-xs text-stone">No domain keywords matched.</span>`;

      document.getElementById('quantifiedSnippetsList').innerHTML = report.quantifiedBullets.length
        ? report.quantifiedBullets.slice(0, 6).map(b => `<li class="pl-3 border-l-2 border-emerald-700/40 leading-relaxed">${escapeHtml(b)}</li>`).join('')
        : `<li class="text-stone">No quantified bullets detected. Add measurable outcomes (%, $, latency, scale).</li>`;

      document.getElementById('missingSectionsList').innerHTML = report.missingReqSections.length
        ? report.missingReqSections.map(s => `<span class="text-xs font-mono px-2.5 py-1 rounded bg-red-50 text-red-900 border border-red-200 capitalize">${escapeHtml(s)}</span>`).join('')
        : `<span class="text-xs text-emerald-800">All mandatory sections for ${escapeHtml(report.roleTitle)} are present.</span>`;

      document.getElementById('missingKeywordsList').innerHTML = report.missingKeywords.length
        ? report.missingKeywords.slice(0, 18).map(k => `<span class="text-[11px] font-mono px-2 py-0.5 rounded bg-red-50/70 text-red-900 border border-red-200/80">${escapeHtml(k)}</span>`).join('')
        : `<span class="text-xs text-emerald-800">High keyword coverage achieved.</span>`;

      document.getElementById('industryStandardsList').innerHTML = report.industryStandards
        .map(std => `<li class="flex items-start gap-2 leading-relaxed"><span class="text-ink font-mono mt-0.5">→</span><span>${escapeHtml(std)}</span></li>`)
        .join('');
    }

    function renderParserTab(report) {
      const d = report.parserDiagnostics;
      const rows = [
        ['File Format', d.fileType],
        ['Estimated Pages', String(d.pageCount)],
        ['Word Count', `${d.wordCount} words`],
        ['Bullets Parsed', String(d.bulletCount)],
        ['Quantified Bullets', `${d.quantifiedCount} / ${d.bulletCount}`],
        ['Contact Fields', d.contactFields],
        ['Layout Structure', d.multiColumnRisk],
        ['Table Check', d.tableRisk],
        ['Text Extractability', d.textSelectable]
      ];
      document.getElementById('parserMetricsList').innerHTML = rows.map(([k, v]) => `
        <div class="flex items-center justify-between py-2 border-b border-hairline last:border-0">
          <dt class="text-graphite">${escapeHtml(k)}</dt>
          <dd class="font-mono font-medium ${v.includes('Risk') ? 'text-red-800' : 'text-ink'}">${escapeHtml(v)}</dd>
        </div>
      `).join('');
      document.getElementById('rawParsedText').textContent = report.rawText;
    }

    function switchTab(tabName) {
      state.activeTab = tabName;
      document.querySelectorAll('.tab-btn').forEach(btn => {
        const active = btn.dataset.tab === tabName;
        btn.setAttribute('data-active', active ? 'true' : 'false');
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.classList.toggle('hidden', panel.id !== `tab-${tabName}`);
      });
    }

    function exportMarkdownReport() {
      const r = state.lastReport;
      if (!r) return;
      const lines = [
        `# AntiATS AUDIT REPORT`,
        `File: ${state.fileName || 'Pasted Resume'}`,
        `Target: ${r.roleTitle} (${r.domainName}) — ${r.levelLabel}`,
        `Judging Mode: ${r.judgingModeLabel || 'Standard Mode'}`,
        `ATS Score: ${r.score} / 100 (Total Deducted: -${r.totalDeducted.toFixed(1)} pts | Shortlist Bar: ${r.shortlistBar}+)`,
        ``,
        `## Role Judging Criteria Verdicts`,
        ...evaluateRoleStandards(r).map((v, i) => `${i + 1}. [${v.status.toUpperCase()}] ${v.standard} (${v.detail})`),
        ``,
        `## Dimension Breakdown`,
        ...r.dimensions.map(d => `- ${d.label}: ${d.earned.toFixed(1)} / ${d.max}`),
        ``,
        `## Points & Reasons That Cut Your Score`,
        ...r.deductions.map(d => `- [-${d.points.toFixed(1)} pts] ${d.rule} (${d.dimension}): ${d.reason} | Fix: ${d.fix}`),
        ``,
        `## 15 Points Your Resume Lacks`,
        ...r.lacking15.map((g, i) => `${i + 1}. [${g.severity.toUpperCase()}] ${g.title}: ${g.finding}\n   Fix: ${g.fix}`),
        ``,
        `## Missing High-Priority Keywords`,
        r.missingKeywords.slice(0, 18).join(', ')
      ];
      const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `antiats-audit-${r.roleTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Exported Markdown audit report');
    }

    function resetToIntake(keepData = false) {
      el.resultsView.classList.add('hidden');
      el.intakeView.classList.remove('hidden');
      el.navNewAuditBtn.classList.add('hidden');
      if (!keepData) {
        state.resumeText = '';
        state.fileName = '';
        el.fileInput.value = '';
        el.fileStatusCard.classList.add('hidden');
        el.resumeTextInput.value = '';
        el.pasteWordCount.textContent = '0 words';
        el.parseErrorBox.classList.add('hidden');
      }
      updateRunButtonState();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // =========================================================================
    // 11. WIRE ALL EVENT LISTENERS
    // =========================================================================
    el.domainSelect.addEventListener('change', e => {
      state.domain = e.target.value;
      populateRoles();
    });

    el.roleSelect.addEventListener('change', e => {
      state.role = e.target.value;
      updateRolePreview();
    });

    document.querySelectorAll('.seniority-btn').forEach(btn => {
      btn.addEventListener('click', () => setSeniority(btn.dataset.level));
    });

    el.toggleJdBtn.addEventListener('click', () => {
      const open = el.jdContainer.classList.toggle('hidden');
      el.jdChevron.style.transform = open ? 'rotate(0deg)' : 'rotate(180deg)';
    });

    el.modeUploadBtn.addEventListener('click', () => setInputMode('upload'));
    el.modePasteBtn.addEventListener('click', () => setInputMode('paste'));

    el.dropzone.addEventListener('click', () => el.fileInput.click());
    el.dropzone.addEventListener('dragover', e => {
      e.preventDefault();
      el.dropzone.classList.add('dropzone-active');
    });
    el.dropzone.addEventListener('dragleave', () => el.dropzone.classList.remove('dropzone-active'));
    el.dropzone.addEventListener('drop', e => {
      e.preventDefault();
      el.dropzone.classList.remove('dropzone-active');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        parseUploadedFile(e.dataTransfer.files[0]);
      }
    });

    el.fileInput.addEventListener('change', e => {
      if (e.target.files && e.target.files[0]) {
        parseUploadedFile(e.target.files[0]);
      }
    });

    el.clearFileBtn.addEventListener('click', () => {
      state.resumeText = '';
      state.fileName = '';
      el.fileInput.value = '';
      el.fileStatusCard.classList.add('hidden');
      updateRunButtonState();
    });

    el.resumeTextInput.addEventListener('input', () => {
      el.pasteWordCount.textContent = `${countWords(el.resumeTextInput.value)} words`;
      updateRunButtonState();
    });

    el.clearPasteBtn.addEventListener('click', () => {
      el.resumeTextInput.value = '';
      el.pasteWordCount.textContent = '0 words';
      updateRunButtonState();
    });

    el.runAuditBtn.addEventListener('click', () => {
      const text = state.inputMode === 'paste' ? el.resumeTextInput.value.trim() : state.resumeText.trim();
      if (countWords(text) < 15) {
        showToast('Please upload a resume or paste at least 15 words.');
        return;
      }
      if (state.inputMode === 'paste') {
        state.fileName = 'Pasted Resume Text';
        state.parserMeta = {
          pageCount: Math.max(1, Math.ceil(countWords(text) / 480)),
          hasMultiColumnHint: false,
          hasTables: /\|.*\|.*\|/.test(text),
          isLowTextPdf: false,
          fileExt: 'text'
        };
      }
      state.jdText = el.jdInput.value.trim();
      const report = runAtsEngine(text, state.domain, state.role, state.level, state.jdText, state.parserMeta);
      renderReport(report);
    });

    document.querySelectorAll('.sample-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sample = SAMPLE_RESUMES[btn.dataset.sample];
        if (!sample) return;
        state.domain = sample.domain;
        state.role = sample.role;
        populateDomains();
        setSeniority(sample.level);
        state.resumeText = sample.text;
        state.fileName = sample.fileName;
        state.parserMeta = {
          pageCount: Math.max(1, Math.ceil(countWords(sample.text) / 480)),
          hasMultiColumnHint: false,
          hasTables: false,
          isLowTextPdf: false,
          fileExt: sample.fileName.split('.').pop()
        };
        const report = runEnhancedAudit(sample.text, state.domain, state.role, state.level, el.jdInput.value.trim(), state.parserMeta, true);
        renderReport(report);
        showToast(`Loaded sample: ${sample.fileName}`);
      });
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll('.gap-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeGapFilter = btn.dataset.filter;
        document.querySelectorAll('.gap-filter-btn').forEach(b => {
          const active = b.dataset.filter === state.activeGapFilter;
          b.className = active
            ? 'gap-filter-btn px-2.5 py-1 text-xs font-medium rounded bg-ink text-white'
            : 'gap-filter-btn px-2.5 py-1 text-xs font-medium rounded border border-hairline bg-surface text-graphite hover:border-ink';
        });
        renderLacking15();
      });
    });

    document.getElementById('copyMissingKwBtn').addEventListener('click', () => {
      if (!state.lastReport || !state.lastReport.missingKeywords.length) return;
      copyTextToClipboard(state.lastReport.missingKeywords.slice(0, 18).join(', '));
    });

    el.exportReportBtn.addEventListener('click', exportMarkdownReport);
    el.recalibrateBtn.addEventListener('click', () => resetToIntake(true));
    el.navNewAuditBtn.addEventListener('click', () => resetToIntake(false));
    el.brandResetBtn.addEventListener('click', () => resetToIntake(false));

    el.navHowItWorksBtn.addEventListener('click', () => {
      el.methodologyModal.classList.remove('hidden');
      el.methodologyModal.classList.add('flex');
    });
    el.closeMethodologyBtn.addEventListener('click', () => {
      el.methodologyModal.classList.add('hidden');
      el.methodologyModal.classList.remove('flex');
    });
    el.methodologyModal.addEventListener('click', e => {
      if (e.target === el.methodologyModal) {
        el.methodologyModal.classList.add('hidden');
        el.methodologyModal.classList.remove('flex');
      }
    });

    // =========================================================================
    // 12. 30-FEATURE PRO SUITE (VENDORS, COACH, TIMELINE, WORKBENCH, HISTORY)
    // =========================================================================
    const PREFLIGHT_ITEMS = [
      'File named professionally: FirstName_LastName_TargetRole.pdf',
      'Exported as text-selectable PDF or DOCX (not a flattened Canva image)',
      'Single-column layout verified with zero hidden tables or text boxes',
      'Contact links (Email, LinkedIn, GitHub/Portfolio) tested and clickable',
      'Target job title appears verbatim in headline or professional summary',
      'Top 3 bullets of your most recent role lead with quantified metrics',
      'All dates use consistent MMM YYYY – MMM YYYY formatting',
      'Zero first-person pronouns (I, me, my) or unsubstantiated buzzwords',
      'Length fits seniority target (1 page Entry/Mid, max 2 pages Senior)',
      'Proofread aloud once for typos, tense consistency, and clean spacing'
    ];

    const ACRONYM_MAP = {
      'sql': 'Structured Query Language', 'ci/cd': 'Continuous Integration / Continuous Deployment',
      'kpi': 'Key Performance Indicator', 'okr': 'Objectives and Key Results', 'sla': 'Service Level Agreement',
      'arr': 'Annual Recurring Revenue', 'cac': 'Customer Acquisition Cost', 'roas': 'Return on Ad Spend',
      'nlp': 'Natural Language Processing', 'gcp': 'Google Cloud Platform', 'aws': 'Amazon Web Services',
      'seo': 'Search Engine Optimization', 'wcag': 'Web Content Accessibility Guidelines', 'p&l': 'Profit and Loss'
    };

    function loadHistory() {
      try {
        // Migrate legacy calibre_* key to antiats_* seamlessly (#45) and skip duplicate theme override (#42)
        const raw = localStorage.getItem('antiats_history_v1') || localStorage.getItem('calibre_ats_history_v1');
        const parsed = raw ? JSON.parse(raw) : [];
        state.history = Array.isArray(parsed) ? parsed.filter(h => h && typeof h.resumeText === 'string' && DOMAIN_TAXONOMY[h.domain] && DOMAIN_TAXONOMY[h.domain].roles[h.role]) : [];
      } catch (e) {
        state.history = [];
      }
      renderHistoryUI();
    }

    function saveAuditToHistory(report) {
      const entry = {
        id: 'aud_' + Date.now(),
        timestamp: new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        fileName: state.fileName || 'Pasted Resume',
        domain: state.domain,
        role: state.role,
        level: state.level,
        roleTitle: report.roleTitle,
        score: report.score,
        totalDeducted: report.totalDeducted,
        resumeText: report.rawText,
        jdText: state.jdText || '',
        parserMeta: { ...state.parserMeta },
        judgingMode: state.judgingMode || 'standard'
      };
      state.history = [entry, ...state.history.filter(h => !(h.fileName === entry.fileName && h.score === entry.score && h.role === entry.role))].slice(0, 12);
      try {
        localStorage.setItem('antiats_history_v1', JSON.stringify(state.history));
      } catch (e) {}
      renderHistoryUI();
    }

    function renderHistoryUI() {
      const badge = document.getElementById('historyCountBadge');
      if (badge) badge.textContent = String(state.history.length);

      const intakeBar = document.getElementById('intakeHistoryBar');
      const intakeList = document.getElementById('intakeHistoryList');
      if (intakeBar && intakeList) {
        if (state.history.length) {
          intakeBar.classList.remove('hidden');
          intakeList.innerHTML = state.history.slice(0, 3).map(h => `
            <button type="button" data-hist-id="${escapeHtml(h.id)}" class="hist-load-btn text-left px-2.5 py-1.5 rounded border border-hairline bg-paper hover:border-ink text-[11px] transition-colors inline-flex items-center gap-2">
              <span class="font-mono font-semibold text-ink">${h.score}</span>
              <span class="text-graphite truncate max-w-[140px]">${escapeHtml(h.roleTitle)}</span>
              <span class="text-stone font-mono text-[10px]">${escapeHtml(h.timestamp)}</span>
            </button>
          `).join('');
        } else {
          intakeBar.classList.add('hidden');
        }
      }

      const drawerList = document.getElementById('historyDrawerList');
      if (drawerList) {
        if (!state.history.length) {
          drawerList.innerHTML = `<p class="text-xs text-stone py-8 text-center">No saved audits yet. Run an audit to track score improvements over time.</p>`;
        } else {
          const curScore = state.lastReport ? state.lastReport.score : null;
          drawerList.innerHTML = state.history.map(h => {
            const deltaHtml = curScore !== null
              ? `<span class="font-mono text-[10px] px-1.5 py-0.5 rounded ${curScore - h.score >= 0 ? 'bg-emerald-50 text-emerald-900' : 'bg-red-50 text-red-900'}">${curScore - h.score >= 0 ? '+' : ''}${curScore - h.score} vs current</span>`
              : '';
            return `
              <div class="p-3 rounded-md border border-hairline bg-paper space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-xs font-semibold text-ink truncate">${escapeHtml(h.fileName)}</span>
                  <span class="font-mono text-sm font-semibold text-ink tabular-nums">${h.score}/100</span>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-1 text-[11px] text-graphite">
                  <span>${escapeHtml(h.roleTitle)} • ${escapeHtml(h.timestamp)}</span>
                  ${deltaHtml}
                </div>
                <div class="pt-1">
                  <button type="button" data-hist-id="${escapeHtml(h.id)}" class="hist-load-btn text-[11px] font-medium text-ink hover:underline">Reload audit →</button>
                </div>
              </div>
            `;
          }).join('');
        }
      }

      document.querySelectorAll('.hist-load-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = state.history.find(h => h.id === btn.dataset.histId);
          if (!item) return;
          state.domain = item.domain;
          state.role = item.role;
          populateDomains();
          setSeniority(item.level);
          state.fileName = item.fileName;
          state.resumeText = item.resumeText;
          state.jdText = item.jdText || '';
          if (item.parserMeta) state.parserMeta = { ...item.parserMeta };
          if (item.judgingMode && JUDGING_MODES[item.judgingMode]) state.judgingMode = item.judgingMode;
          el.jdInput.value = state.jdText;
          document.getElementById('historyDrawer').classList.add('hidden');
          document.getElementById('historyDrawer').classList.remove('flex');
          const rep = runEnhancedAudit(item.resumeText, state.domain, state.role, state.level, state.jdText, state.parserMeta, false);
          renderReport(rep);
          showToast(`Loaded audit from ${item.timestamp}`);
        });
      });
    }

    function applyTheme(theme) {
      state.theme = theme;
      document.documentElement.setAttribute('data-theme', theme);
      const lbl = document.getElementById('themeToggleLabel');
      if (lbl) lbl.textContent = theme === 'dark' ? 'Paper' : 'Studio';
      try { localStorage.setItem('antiats_theme_v1', theme); } catch (e) {}
    }

    function estimateSyllables(word) {
      const w = word.toLowerCase().replace(/[^a-z]/g, '');
      if (w.length <= 3) return 1;
      const matches = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '').match(/[aeiouy]{1,2}/g);
      return matches ? matches.length : 1;
    }

    function computeExtras(report, resumeText) {
      const textLower = resumeText.toLowerCase();
      const lines = resumeText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      const bullets = lines.filter(l => BULLET_LINE_REGEX.test(l) || (l.length > 42 && /^[A-Z][a-z]+ed\b/.test(l)));
      const effBullets = bullets.length >= 2 ? bullets : lines.filter(l => l.length > 45 && !/@/.test(l));
      const metricRx = METRIC_REGEX;

      // 1. Percentile Estimator
      const diffFromBar = report.score - report.shortlistBar;
      const percentile = Math.max(5, Math.min(98, Math.round(55 + diffFromBar * 1.9)));
      const topPct = Math.max(2, 100 - percentile);

      // 2. ATS Vendor Compatibility Simulator (4 engines)
      const hasTables = report.parserDiagnostics.tableRisk.includes('Risk');
      const hasMultiCol = report.parserDiagnostics.multiColumnRisk.includes('Risk');
      const hasLowText = report.parserDiagnostics.textSelectable.includes('Risk');
      const kwPct = report.dimensions[0].max ? (report.dimensions[0].earned / report.dimensions[0].max) * 100 : 70;
      const structPct = report.dimensions[2].max ? (report.dimensions[2].earned / report.dimensions[2].max) * 100 : 70;

      const vendors = [
        { name: 'Greenhouse', score: Math.max(20, Math.min(99, Math.round(report.score * 0.65 + kwPct * 0.35 - (hasLowText ? 25 : 0)))), note: hasLowText ? 'Image PDF blocks full-text search' : 'Structured keyword & JD relevance ready' },
        { name: 'Lever', score: Math.max(20, Math.min(99, Math.round(report.score * 0.70 + structPct * 0.30 - (hasMultiCol ? 8 : 0)))), note: hasMultiCol ? 'Multi-column order may scramble snippets' : 'Clean chronology & profile link parsing' },
        { name: 'Workday', score: Math.max(15, Math.min(98, Math.round(report.score * 0.60 + structPct * 0.40 - (hasTables ? 18 : 0) - (hasMultiCol ? 15 : 0)))), note: (hasTables || hasMultiCol) ? 'Tables/columns break auto-fill fields' : 'Standard headings map cleanly to fields' },
        { name: 'Taleo (Oracle)', score: Math.max(15, Math.min(96, Math.round(report.score * 0.55 + kwPct * 0.45 - (hasTables ? 22 : 0) - (hasMultiCol ? 18 : 0) - (hasLowText ? 30 : 0)))), note: (hasTables || hasMultiCol) ? 'Legacy parser drops tabular content' : 'Exact-match boolean queries supported' }
      ];

      // 3. 6-Second Recruiter Scan Simulator (top 30% of text)
      const topThird = resumeText.slice(0, Math.max(250, Math.round(resumeText.length * 0.32)));
      const topChecks = [
        { label: 'Target role title visible in top fold', pass: hasTerm(topThird.toLowerCase(), report.roleTitle) },
        { label: 'Quantified metric appears in top third', pass: metricRx.test(topThird) },
        { label: 'Executive summary anchors positioning', pass: report.detectedSections.includes('summary') },
        { label: 'Clean contact header at top of page 1', pass: report.parserDiagnostics.contactFields.startsWith('4') || report.parserDiagnostics.contactFields.startsWith('3') }
      ];
      const sixSecScore = Math.round((topChecks.filter(c => c.pass).length / topChecks.length) * 100);

      // 4. Readability & Flesch-Kincaid Grade
      const words = resumeText.split(/\s+/).filter(Boolean);
      const sentences = Math.max(1, effBullets.length + 3);
      const syllables = words.reduce((acc, w) => acc + estimateSyllables(w), 0);
      const fkGrade = Math.max(6, Math.min(18, Math.round((0.39 * (words.length / sentences) + 11.8 * (syllables / Math.max(1, words.length)) - 15.59) * 10) / 10));
      const avgBulletWords = effBullets.length ? Math.round(effBullets.reduce((s, b) => s + countWords(b), 0) / effBullets.length) : 0;

      // 5. Employment Timeline & Gap Analyzer (dynamic current year + Experience-scoped #16)
      const maxYear = new Date().getFullYear() + 1;
      const expStart = resumeText.search(/\b(?:work\s+|professional\s+)?(?:experience|employment)\b/i);
      const eduAfterExp = expStart >= 0 ? resumeText.slice(expStart).search(/\b(?:education|academic\s+background)\b/i) : -1;
      const expScope = expStart >= 0 ? (eduAfterExp > 0 ? resumeText.slice(expStart, expStart + eduAfterExp) : resumeText.slice(expStart)) : resumeText;
      const yearMatches = Array.from(expScope.matchAll(/\b(19\d{2}|20\d{2})\b/g)).map(m => parseInt(m[1], 10)).filter(y => y >= 1985 && y <= maxYear);
      const uniqueYears = [...new Set(yearMatches)].sort((a, b) => a - b);
      const spanYears = uniqueYears.length >= 2 ? (uniqueYears[uniqueYears.length - 1] - uniqueYears[0]) : 0;
      const gaps = [];
      for (let i = 1; i < uniqueYears.length; i++) {
        if (uniqueYears[i] - uniqueYears[i - 1] >= 3) {
          gaps.push(`${uniqueYears[i - 1]} → ${uniqueYears[i]} (${uniqueYears[i] - uniqueYears[i - 1]} yr interval)`);
        }
      }

      // 6. Action Verb Frequency Heatmap
      const verbCounts = new Map();
      effBullets.forEach(b => {
        const firstWord = b.replace(/^[-•*▪◦‣\d.\s]+/, '').split(/\s+/)[0] || '';
        const cleanVerb = firstWord.toLowerCase().replace(/[^a-z]/g, '');
        if (cleanVerb.length >= 3) verbCounts.set(cleanVerb, (verbCounts.get(cleanVerb) || 0) + 1);
      });
      const verbList = Array.from(verbCounts.entries()).sort((a, b) => b[1] - a[1]);

      // 7. Per-Bullet XYZ Grader
      const gradedBullets = effBullets.slice(0, 12).map(b => {
        const clean = b.replace(/^[-•*▪◦‣]\s*/, '');
        const hasNum = metricRx.test(clean);
        const hasWeak = WEAK_PHRASES.some(p => clean.toLowerCase().includes(p));
        const wc = countWords(clean);
        let status = 'strong', tip = 'Strong outcome-backed bullet. Keep near the top of your role.';
        if (hasWeak) {
          status = 'passive';
          tip = `Remove passive opener. Rewrite: "Spearheaded [initiative] using ${report.missingKeywords[0] || 'core tools'}, achieving [X% measurable improvement]."`;
        } else if (!hasNum) {
          status = 'needs_metric';
          tip = `Add a hard number (%, $, latency, users, or hours saved) to prove scope and business impact.`;
        } else if (wc > 36) {
          status = 'needs_metric';
          tip = `Tighten from ${wc} words to ~20–26 words so recruiters absorb the metric in under 2 seconds.`;
        }
        return { text: clean, status, wc, tip };
      });

      // 8. Word Frequency (Top 15) & Keyword Stuffing Guard
      const freqMap = new Map();
      resumeText.toLowerCase().replace(/[^a-z0-9+#.-\s]/g, ' ').split(/\s+/).forEach(tok => {
        if (tok.length >= 3 && !STOP_WORDS.has(tok) && !/^\d+$/.test(tok)) {
          freqMap.set(tok, (freqMap.get(tok) || 0) + 1);
        }
      });
      const topWords = Array.from(freqMap.entries()).sort((a, b) => b[1] - a[1]).slice(0, 15);
      const totalToks = Math.max(50, words.length);
      const stuffedWords = topWords.filter(([, c]) => c >= 8 && (c / totalToks) > 0.035).map(([w, c]) => `${w} (${c}x, ${(c / totalToks * 100).toFixed(1)}%)`);

      // 9. Contact Hygiene & Acronym Pairing
      const emailMatch = resumeText.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i);
      const emailClean = emailMatch ? !/(hotmail|aol|yahoo|69|420|\d{4,})/i.test(emailMatch[0]) : false;
      const acronymsFound = Object.keys(ACRONYM_MAP).filter(a => hasTerm(textLower, a));
      const unpairedAcronyms = acronymsFound.filter(a => !textLower.includes(ACRONYM_MAP[a].toLowerCase().split(' ')[0]));

      return {
        percentile, topPct, vendors, topChecks, sixSecScore, fkGrade, avgBulletWords,
        uniqueYears, spanYears, gaps, verbList, gradedBullets, topWords, stuffedWords,
        emailFound: emailMatch ? emailMatch[0] : null, emailClean, unpairedAcronyms
      };
    }

    function runEnhancedAudit(resumeText, domainKey, roleKey, levelKey, jdText, parserMeta, saveHistory = true) {
      const customRaw = (document.getElementById('customKeywordsInput')?.value || '').trim();
      const customTerms = customRaw ? customRaw.split(',').map(s => s.trim().toLowerCase()).filter(Boolean) : [];
      state.customKeywords = customTerms;

      // Append custom keywords into JD text cleanly so the core engine scores them
      const mergedJd = customTerms.length ? `${jdText || ''} ${customTerms.join(' ')} ${customTerms.join(' ')}` : jdText;
      const report = runAtsEngine(resumeText, domainKey, roleKey, levelKey, mergedJd, parserMeta);
      report.extras = computeExtras(report, resumeText);
      report.jdKeywordsExtracted = extractJdKeywords(jdText);
      report.jdMatched = report.jdKeywordsExtracted.filter(k => hasTerm(resumeText.toLowerCase(), k));
      report.jdMissing = report.jdKeywordsExtracted.filter(k => !hasTerm(resumeText.toLowerCase(), k));

      if (saveHistory) {
        state.baselineScore = report.score;
        saveAuditToHistory(report);
      }
      return report;
    }

    // Wrap renderReport to populate all 30 features seamlessly
    const _baseRenderReport = renderReport;
    renderReport = function(report) {
      if (!report.extras) report.extras = computeExtras(report, report.rawText);
      _baseRenderReport(report);
      renderProFeatures(report);
    };

    // Wrap updateProjectedScore to animate the projected progress bar
    const _baseUpdateProjected = updateProjectedScore;
    updateProjectedScore = function() {
      _baseUpdateProjected();
      if (!state.lastReport) return;
      const proj = parseInt(document.getElementById('projectedScoreStat').textContent, 10) || state.lastReport.score;
      const delta = Math.max(0, proj - state.lastReport.score);
      const lbl = document.getElementById('projectedDeltaLabel');
      const bar = document.getElementById('projectedBarFill');
      if (lbl) lbl.textContent = `+${delta} pts simulated (${state.lastReport.score} → ${proj})`;
      if (bar) bar.style.width = `${Math.min(100, proj)}%`;
    };

    // Override renderDeductionLedger to add Waterfall Share %, Dimension Filter & Sort
    renderDeductionLedger = function(deductions) {
      const tbody = document.getElementById('deductionTableBody');
      let list = [...deductions];
      if (state.deductionDimFilter !== 'all') {
        list = list.filter(d => d.dimKey === state.deductionDimFilter);
      }
      const sevRank = { critical: 4, high: 3, moderate: 2, low: 1 };
      if (state.deductionSort === 'severity') {
        list.sort((a, b) => (sevRank[b.severity] || 0) - (sevRank[a.severity] || 0) || b.points - a.points);
      } else {
        list.sort((a, b) => b.points - a.points);
      }
      const totalCut = Math.max(0.1, state.lastReport ? state.lastReport.totalDeducted : 1);

      if (!list.length) {
        tbody.innerHTML = `<tr><td colspan="4" class="py-8 px-4 text-center text-graphite">No deductions in this filter.</td></tr>`;
        return;
      }
      tbody.innerHTML = list.map(d => {
        const sharePct = Math.round((d.points / totalCut) * 100);
        return `
          <tr class="hover:bg-paper/60 transition-colors">
            <td class="py-3.5 px-4 align-top">
              <span class="font-mono text-xs font-semibold text-red-800 bg-red-50 border border-red-200 px-2 py-0.5 rounded tabular-nums">-${d.points.toFixed(1)} pts</span>
              <div class="mt-1.5 w-16 h-1 bg-subtle rounded-full overflow-hidden" title="${sharePct}% of total cut">
                <div class="h-full bg-red-800" style="width:${sharePct}%"></div>
              </div>
              <span class="font-mono text-[9px] text-stone">${sharePct}% share</span>
            </td>
            <td class="py-3.5 px-4 align-top">
              <p class="font-semibold text-ink">${escapeHtml(d.rule)}</p>
              <p class="font-mono text-[10px] uppercase text-stone mt-0.5">${escapeHtml(d.dimension)}</p>
            </td>
            <td class="py-3.5 px-4 align-top text-graphite leading-relaxed">${escapeHtml(d.reason)}</td>
            <td class="py-3.5 px-4 align-top text-ink leading-relaxed">${escapeHtml(d.fix)}</td>
          </tr>
        `;
      }).join('');
    };

    // Enhance renderLacking15 with Compact Mode support
    const _baseRenderLacking15 = renderLacking15;
    renderLacking15 = function() {
      if (!state.compactGaps) {
        _baseRenderLacking15();
        return;
      }
      const container = document.getElementById('lacking15List');
      const items = state.lastReport.lacking15;
      const filtered = items.filter(item => state.activeGapFilter === 'all' || item.severity === state.activeGapFilter);
      container.innerHTML = filtered.map(item => {
        const idx = String(items.indexOf(item) + 1).padStart(2, '0');
        const checked = state.checkedGapIds.has(item.id);
        return `
          <div class="bg-surface hairline-border rounded-md px-4 py-2.5 flex items-center justify-between gap-3 ${checked ? 'opacity-55' : ''}">
            <div class="flex items-center gap-3 min-w-0">
              <input type="checkbox" data-gap-id="${escapeHtml(item.id)}" ${checked ? 'checked' : ''} class="gap-checkbox w-4 h-4 accent-ink cursor-pointer shrink-0" />
              <span class="font-mono text-xs text-stone">${idx}</span>
              <span class="text-xs font-semibold text-ink truncate ${checked ? 'line-through' : ''}">${escapeHtml(item.title)}</span>
              <span class="hidden sm:inline text-xs text-graphite truncate">— ${escapeHtml(item.fix)}</span>
            </div>
            <span class="font-mono text-xs shrink-0 ${item.pointsImpact > 0 ? 'text-red-800 font-semibold' : 'text-stone'}">${item.pointsImpact > 0 ? '-' + item.pointsImpact.toFixed(1) + ' pts' : 'Polish'}</span>
          </div>
        `;
      }).join('');
      container.querySelectorAll('.gap-checkbox').forEach(cb => {
        cb.addEventListener('change', e => {
          if (e.target.checked) state.checkedGapIds.add(e.target.dataset.gapId);
          else state.checkedGapIds.delete(e.target.dataset.gapId);
          updateProjectedScore();
          renderLacking15();
        });
      });
    };

    function renderProFeatures(report) {
      const ex = report.extras;

      // Percentile badge
      const pBadge = document.getElementById('percentileBadge');
      if (pBadge) pBadge.textContent = `Est. Top ${ex.topPct}% of ${report.levelLabel} pool`;

      // ATS Vendor Compatibility Grid
      document.getElementById('atsVendorGrid').innerHTML = ex.vendors.map(v => `
        <div class="p-3 rounded-md bg-paper border border-hairline">
          <div class="flex items-center justify-between mb-1">
            <span class="text-xs font-semibold text-ink">${escapeHtml(v.name)}</span>
            <span class="font-mono text-xs font-semibold tabular-nums ${v.score >= 75 ? 'text-emerald-800' : v.score >= 60 ? 'text-amber-800' : 'text-red-800'}">${v.score}%</span>
          </div>
          <div class="w-full h-1 bg-subtle rounded-full overflow-hidden mb-1.5">
            <div class="h-full ${v.score >= 75 ? 'bg-ink' : v.score >= 60 ? 'bg-amber-700' : 'bg-red-800'}" style="width:${v.score}%"></div>
          </div>
          <p class="text-[11px] text-graphite leading-snug">${escapeHtml(v.note)}</p>
        </div>
      `).join('');

      // Tab 3: 6-Second Scan, Readability, Timeline, Verbs, Bullet Coach, Transformation Bank
      document.getElementById('sixSecScoreBadge').textContent = `${ex.sixSecScore}/100`;
      document.getElementById('sixSecChecksList').innerHTML = ex.topChecks.map(c => `
        <li class="flex items-center gap-2 ${c.pass ? 'text-ink' : 'text-red-800'}">
          <span class="font-mono text-[11px]">${c.pass ? '✓' : '✕'}</span>
          <span>${escapeHtml(c.label)}</span>
        </li>
      `).join('');

      document.getElementById('readabilityGradeBadge').textContent = `Grade ${ex.fkGrade}`;
      document.getElementById('readabilityMetricsList').innerHTML = `
        <div class="flex justify-between"><dt class="text-graphite">Avg Bullet Length</dt><dd class="font-mono text-ink">${ex.avgBulletWords} words</dd></div>
        <div class="flex justify-between"><dt class="text-graphite">Target Sweet Spot</dt><dd class="font-mono text-stone">12–28 words</dd></div>
        <div class="flex justify-between"><dt class="text-graphite">Clarity Rating</dt><dd class="font-mono text-ink">${ex.fkGrade <= 14 ? 'Executive Crisp' : 'Dense / Complex'}</dd></div>
      `;

      document.getElementById('timelineStatusBadge').textContent = ex.gaps.length ? `${ex.gaps.length} Gap Alert` : (ex.spanYears ? `~${ex.spanYears} Yrs Span` : 'Dates Missing');
      document.getElementById('timelineDetailsBox').innerHTML = `
        <p>Detected years: <span class="font-mono text-ink">${ex.uniqueYears.length ? ex.uniqueYears.join(', ') : 'None found'}</span></p>
        ${ex.gaps.length ? `<p class="text-amber-800">Intervals flagged: ${escapeHtml(ex.gaps.join('; '))}</p>` : `<p class="text-emerald-800">No multi-year timeline gaps detected.</p>`}
      `;

      // Verb Heatmap
      const repeatedVerbs = ex.verbList.filter(([, c]) => c >= 2);
      document.getElementById('verbVarietyBadge').textContent = `${ex.verbList.length} unique openers • ${repeatedVerbs.length} repeated`;
      document.getElementById('verbHeatmapContainer').innerHTML = ex.verbList.slice(0, 14).map(([v, c]) => `
        <span class="font-mono text-[11px] px-2.5 py-1 rounded border ${c >= 2 ? 'bg-amber-50 text-amber-900 border-amber-200 font-semibold' : 'bg-paper text-ink border-hairline'}">${escapeHtml(v)} ×${c}</span>
      `).join('') || `<span class="text-xs text-stone">No bullet openers detected.</span>`;
      const unusedStrong = STRONG_ACTION_VERBS.filter(v => !ex.verbList.some(([used]) => used === v)).slice(0, 8);
      document.getElementById('verbSuggestionsBox').innerHTML = repeatedVerbs.length
        ? `Consider replacing repeated openers (<strong class="text-ink">${escapeHtml(repeatedVerbs.map(r => r[0]).join(', '))}</strong>) with: <span class="font-mono text-ink">${escapeHtml(unusedStrong.join(', '))}</span>`
        : `Good verb variety. Additional high-agency openers for your next edit: <span class="font-mono text-ink">${escapeHtml(unusedStrong.slice(0, 6).join(', '))}</span>`;

      // Per-Bullet XYZ Grader
      const strongCount = ex.gradedBullets.filter(b => b.status === 'strong').length;
      document.getElementById('bulletGraderSummary').textContent = `${strongCount}/${ex.gradedBullets.length} bullets quantified & active`;
      document.getElementById('bulletCoachList').innerHTML = ex.gradedBullets.map((b, i) => {
        const tag = b.status === 'strong'
          ? '<span class="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-200">Strong</span>'
          : b.status === 'passive'
            ? '<span class="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-red-50 text-red-900 border border-red-200">Passive</span>'
            : '<span class="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200">Needs Metric</span>';
        return `
          <div class="p-3.5 rounded-md bg-paper border border-hairline space-y-1.5">
            <div class="flex items-start justify-between gap-2">
              <p class="text-xs text-ink leading-relaxed"><span class="font-mono text-stone mr-1.5">${String(i + 1).padStart(2, '0')}</span>${escapeHtml(b.text)}</p>
              <div class="flex items-center gap-1.5 shrink-0">${tag}<span class="font-mono text-[10px] text-stone">${b.wc}w</span></div>
            </div>
            <p class="text-[11px] text-graphite pl-5">→ ${escapeHtml(b.tip)}</p>
          </div>
        `;
      }).join('') || `<p class="text-xs text-stone">No bullet points detected to grade.</p>`;

      // Transformation Bank
      document.getElementById('bankRoleTitle').textContent = report.roleTitle;
      const roleObj = DOMAIN_TAXONOMY[state.domain].roles[state.role];
      const bankItems = [
        { weak: `Responsible for working on ${roleObj.coreSkills[0]} and helping the team with ${roleObj.tools[0] || 'daily tasks'}.`, strong: `Architected ${roleObj.coreSkills[0]} workflows using ${roleObj.tools[0] || 'modern tooling'}, improving core ${roleObj.differentiators[0] || 'efficiency'} by 28% within 2 quarters.` },
        { weak: `Assisted stakeholders with ${roleObj.coreSkills[1] || 'projects'} and participated in regular meetings.`, strong: `Led cross-functional ${roleObj.coreSkills[1] || 'delivery'} across 3 teams, cutting turnaround time by 35% and saving 12+ hours weekly.` }
      ];
      document.getElementById('transformationBankGrid').innerHTML = bankItems.map(item => `
        <div class="p-3.5 rounded-md bg-paper border border-hairline space-y-2 text-xs">
          <p class="text-red-900/90"><span class="font-mono text-[10px] uppercase mr-1.5">Weak:</span>${escapeHtml(item.weak)}</p>
          <p class="text-emerald-900 font-medium"><span class="font-mono text-[10px] uppercase mr-1.5">Strong:</span>${escapeHtml(item.strong)}</p>
        </div>
      `).join('');

      // Tab 4: Live Fix Workbench + Summary Builder + Blueprint
      const editor = document.getElementById('liveEditorTextarea');
      editor.value = report.rawText;
      document.getElementById('liveEditorWordCount').textContent = `${countWords(report.rawText)} words`;

      const topMatched = report.matchedKeywords.slice(0, 4).join(', ') || roleObj.coreSkills.slice(0, 4).join(', ');
      const summaries = [
        `${report.levelLabel} ${report.roleTitle} with proven expertise in ${topMatched}. Track record of translating complex ${report.domainName.toLowerCase()} initiatives into measurable gains in ${roleObj.differentiators.slice(0, 2).join(' and ')}.`,
        `Results-focused ${report.roleTitle} specializing in ${roleObj.coreSkills.slice(0, 3).join(', ')} and ${roleObj.tools.slice(0, 2).join('/')}. Known for cross-functional execution, disciplined delivery, and quantifiable business impact.`
      ];
      document.getElementById('summaryBuilderCards').innerHTML = summaries.map((s, idx) => `
        <div class="p-3 rounded bg-paper border border-hairline space-y-2">
          <p class="text-xs text-ink leading-relaxed">${escapeHtml(s)}</p>
          <button type="button" data-sum-idx="${idx}" class="copy-summary-variant-btn text-[11px] font-medium text-graphite hover:text-ink underline">Copy Variant ${idx + 1}</button>
        </div>
      `).join('');
      document.querySelectorAll('.copy-summary-variant-btn').forEach(btn => {
        btn.addEventListener('click', () => copyTextToClipboard(summaries[Number(btn.dataset.sumIdx)]));
      });

      const blueprint = `YOUR FULL NAME — ${report.roleTitle.toUpperCase()}
City, State | email@domain.com | (555) 000-0000 | linkedin.com/in/handle${DOMAIN_TAXONOMY[state.domain].requiredLinks.includes('github') ? ' | github.com/handle' : ''}

PROFESSIONAL SUMMARY
${summaries[0]}

WORK EXPERIENCE
${report.roleTitle} — Company Name | MMM YYYY – Present
- [Action Verb] + [Core Skill: ${roleObj.coreSkills[0]}] + [Quantified Metric: X% / $Y / Z scale].
- [Action Verb] + [Tool: ${roleObj.tools[0]}] + [Outcome affecting ${roleObj.differentiators[0]}].

${roleObj.requiredSections.includes('projects') ? ['SELECTED PROJECTS', 'Project Name (github.com/handle/repo)', '- Built [solution] using ' + roleObj.tools.slice(0, 3).join(', ') + ', achieving [metric].', '', ''].join('\n') : ''}EDUCATION
Degree Name — University Name | YYYY

SKILLS
Core: ${roleObj.coreSkills.slice(0, 6).join(', ')}
Tools & Platforms: ${roleObj.tools.slice(0, 6).join(', ')}`;
      document.getElementById('roleBlueprintPre').textContent = blueprint;

      // Tab 5: Interactive Missing Keyword Pills + JD Match Card + Multi-Role Best-Fit + Pre-Flight Checklist
      const missingWrap = document.getElementById('missingKeywordsList');
      if (report.missingKeywords.length) {
        missingWrap.innerHTML = report.missingKeywords.slice(0, 18).map(k => `
          <button type="button" data-kw="${escapeHtml(k)}" class="missing-kw-pill text-[11px] font-mono px-2 py-0.5 rounded bg-red-50/70 text-red-900 border border-red-200/80 hover:border-red-800 transition-colors cursor-pointer" title="Click for insertion example">+ ${escapeHtml(k)}</button>
        `).join('');
        missingWrap.querySelectorAll('.missing-kw-pill').forEach(pill => {
          pill.addEventListener('click', () => {
            const kw = pill.dataset.kw;
            const sample = `Implemented ${kw} across core ${report.roleTitle} workflows, improving ${roleObj.differentiators[0] || 'performance'} by 24% and reducing manual effort by 10 hours/week.`;
            document.getElementById('kwHelperTitle').textContent = `HOW TO WEAVE IN "${kw.toUpperCase()}"`;
            document.getElementById('kwHelperExample').textContent = sample;
            document.getElementById('kwInsertionHelper').classList.remove('hidden');
            document.getElementById('copyKwBulletBtn').onclick = () => copyTextToClipboard(sample);
          });
        });
      }

      const jdCard = document.getElementById('jdMatchCard');
      if (report.jdKeywordsExtracted && report.jdKeywordsExtracted.length >= 4) {
        jdCard.classList.remove('hidden');
        const pct = Math.round((report.jdMatched.length / report.jdKeywordsExtracted.length) * 100);
        document.getElementById('jdMatchPctBadge').textContent = `${pct}% JD Match (${report.jdMatched.length}/${report.jdKeywordsExtracted.length})`;
        document.getElementById('jdMatchedPills').innerHTML = report.jdMatched.map(k => `<span class="font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-200">${escapeHtml(k)}</span>`).join('') || '<span class="text-stone">None</span>';
        document.getElementById('jdMissingPills').innerHTML = report.jdMissing.map(k => `<span class="font-mono text-[11px] px-2 py-0.5 rounded bg-red-50 text-red-900 border border-red-200">${escapeHtml(k)}</span>`).join('') || '<span class="text-emerald-800">All matched!</span>';
      } else {
        jdCard.classList.add('hidden');
      }

      // Multi-Role Best-Fit Comparison
      document.getElementById('crossDomainName').textContent = report.domainName;
      const domainRoles = DOMAIN_TAXONOMY[state.domain].roles;
      const crossScores = Object.entries(domainRoles).map(([rKey, rObj]) => {
        const sim = rKey === state.role ? report : runAtsEngine(report.rawText, state.domain, rKey, state.level, state.jdText, state.parserMeta);
        return { key: rKey, title: rObj.title, score: sim.score };
      }).sort((a, b) => b.score - a.score);

      document.getElementById('multiRoleTable').innerHTML = crossScores.map((r, i) => `
        <button type="button" data-switch-role="${escapeHtml(r.key)}" class="cross-role-btn w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-paper px-2 rounded transition-colors">
          <div class="flex items-center gap-2">
            <span class="text-xs font-medium text-ink">${escapeHtml(r.title)}</span>
            ${i === 0 ? '<span class="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-ink text-white">Best Fit</span>' : ''}
            ${r.key === state.role ? '<span class="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-subtle text-graphite">Active</span>' : ''}
          </div>
          <span class="font-mono text-xs font-semibold tabular-nums text-ink">${r.score} / 100</span>
        </button>
      `).join('');
      document.querySelectorAll('.cross-role-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.role = btn.dataset.switchRole;
          el.roleSelect.value = state.role;
          updateRolePreview();
          const rep = runEnhancedAudit(report.rawText, state.domain, state.role, state.level, state.jdText, state.parserMeta, false);
          renderReport(rep);
          showToast(`Recalibrated for ${rep.roleTitle}`);
        });
      });

      // Pre-Flight 10-Point Checklist
      renderPreflightChecklist();

      // Tab 6: Hygiene Checks, Annotated Parser View & Top-15 Word Freq
      const hygieneItems = [
        { ok: ex.emailClean, text: ex.emailFound ? `Email (${ex.emailFound}): ${ex.emailClean ? 'Professional format' : 'Consider a cleaner professional handle/domain'}` : 'Email address missing from header' },
        { ok: ex.stuffedWords.length === 0, text: ex.stuffedWords.length ? `Keyword stuffing risk: ${ex.stuffedWords.join(', ')}` : 'Keyword density clean — zero stuffing detected' },
        { ok: ex.unpairedAcronyms.length <= 2, text: ex.unpairedAcronyms.length ? `Unpaired acronyms: ${ex.unpairedAcronyms.slice(0, 5).map(a => a.toUpperCase()).join(', ')} — consider spelling out once` : 'Acronym pairing looks clean' }
      ];
      document.getElementById('hygieneChecksList').innerHTML = hygieneItems.map(h => `
        <li class="flex items-start gap-2 ${h.ok ? 'text-graphite' : 'text-amber-900'}">
          <span class="font-mono text-[11px] mt-0.5">${h.ok ? '✓' : '!'}</span>
          <span>${escapeHtml(h.text)}</span>
        </li>
      `).join('');

      document.getElementById('wordFreqTable').innerHTML = ex.topWords.map(([w, c]) => `
        <div class="p-2 rounded bg-paper border border-hairline flex items-center justify-between text-xs font-mono">
          <span class="text-ink truncate">${escapeHtml(w)}</span>
          <span class="text-stone ml-1">${c}</span>
        </div>
      `).join('');

      renderAnnotatedParserText(report.rawText);
    }

    function renderPreflightChecklist() {
      const box = document.getElementById('preflightChecklist');
      document.getElementById('preflightProgress').textContent = `${state.preflightChecked.size}/${PREFLIGHT_ITEMS.length}`;
      box.innerHTML = PREFLIGHT_ITEMS.map((item, idx) => {
        const ck = state.preflightChecked.has(idx);
        return `
          <label class="flex items-start gap-2.5 cursor-pointer ${ck ? 'opacity-55 line-through' : ''}">
            <input type="checkbox" data-pf-idx="${idx}" ${ck ? 'checked' : ''} class="pf-cb mt-0.5 accent-ink cursor-pointer" />
            <span class="text-graphite leading-snug">${escapeHtml(item)}</span>
          </label>
        `;
      }).join('');
      box.querySelectorAll('.pf-cb').forEach(cb => {
        cb.addEventListener('change', e => {
          const i = Number(e.target.dataset.pfIdx);
          if (e.target.checked) state.preflightChecked.add(i); else state.preflightChecked.delete(i);
          renderPreflightChecklist();
        });
      });
    }

    function renderAnnotatedParserText(rawText) {
      const pre = document.getElementById('rawParsedText');
      if (!state.parserHighlights) {
        pre.textContent = rawText;
        return;
      }
      const weakAlt = WEAK_PHRASES.map(escapeRegex).join('|');
      const buzzAlt = BUZZWORD_CLICHES.map(escapeRegex).join('|');
      const combined = new RegExp(
        `(${METRIC_REGEX.source})|(\b(?:${weakAlt})\b)|(\b(?:${buzzAlt})\b)|(\b(?:I|me|my|myself|we|our)\b)`,
        'gi'
      );
      let out = '', last = 0, m;
      while ((m = combined.exec(rawText)) !== null) {
        out += escapeHtml(rawText.slice(last, m.index));
        const tok = escapeHtml(m[0]);
        if (m[1]) out += `<span class="hl-metric">${tok}</span>`;
        else if (m[2]) out += `<span class="hl-weak">${tok}</span>`;
        else if (m[3]) out += `<span class="hl-buzz">${tok}</span>`;
        else out += `<span class="hl-pronoun">${tok}</span>`;
        last = combined.lastIndex;
      }
      out += escapeHtml(rawText.slice(last));
      pre.innerHTML = out;
    }

    // Rebind Run Audit & Sample buttons to use runEnhancedAudit
    el.runAuditBtn.replaceWith(el.runAuditBtn.cloneNode(true));
    el.runAuditBtn = document.getElementById('runAuditBtn');
    el.runAuditBtn.addEventListener('click', () => {
      const text = state.inputMode === 'paste' ? el.resumeTextInput.value.trim() : state.resumeText.trim();
      if (countWords(text) < 15) {
        showToast('Please upload a resume or paste at least 15 words.');
        return;
      }
      if (state.inputMode === 'paste') {
        state.fileName = 'Pasted Resume Text';
        state.parserMeta = {
          pageCount: Math.max(1, Math.ceil(countWords(text) / 480)),
          hasMultiColumnHint: false,
          hasTables: /\|.*\|.*\|/.test(text),
          isLowTextPdf: false,
          fileExt: 'text'
        };
      }
      state.jdText = el.jdInput.value.trim();
      const report = runEnhancedAudit(text, state.domain, state.role, state.level, state.jdText, state.parserMeta, true);
      renderReport(report);
    });

    // Wire new Pro controls
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
    });

    const openHistory = () => {
      renderHistoryUI();
      document.getElementById('historyDrawer').classList.remove('hidden');
      document.getElementById('historyDrawer').classList.add('flex');
    };
    document.getElementById('navHistoryBtn').addEventListener('click', openHistory);
    document.getElementById('openHistoryFromIntakeBtn').addEventListener('click', openHistory);
    document.getElementById('closeHistoryBtn').addEventListener('click', () => {
      document.getElementById('historyDrawer').classList.add('hidden');
      document.getElementById('historyDrawer').classList.remove('flex');
    });
    document.getElementById('historyDrawer').addEventListener('click', e => {
      if (e.target.id === 'historyDrawer') {
        document.getElementById('historyDrawer').classList.add('hidden');
        document.getElementById('historyDrawer').classList.remove('flex');
      }
    });
    let clearHistArmTimer = null;
    document.getElementById('clearHistoryBtn').addEventListener('click', e => {
      const btn = e.currentTarget;
      if (btn.dataset.armed !== 'true') {
        btn.dataset.armed = 'true';
        btn.textContent = 'Click again to confirm clear';
        clearTimeout(clearHistArmTimer);
        clearHistArmTimer = setTimeout(() => { btn.dataset.armed = 'false'; btn.textContent = 'Clear history'; }, 3500);
        return;
      }
      btn.dataset.armed = 'false';
      btn.textContent = 'Clear history';
      state.history = [];
      try { localStorage.removeItem('antiats_history_v1'); localStorage.removeItem('calibre_ats_history_v1'); } catch (err) {}
      renderHistoryUI();
      showToast('Cleared local audit history');
    });

    document.getElementById('selectCriticalGapsBtn').addEventListener('click', () => {
      if (!state.lastReport) return;
      state.lastReport.lacking15.forEach(g => {
        if (g.severity === 'critical' || g.severity === 'high') state.checkedGapIds.add(g.id);
      });
      updateProjectedScore();
      renderLacking15();
    });

    document.getElementById('resetGapChecksBtn').addEventListener('click', () => {
      state.checkedGapIds.clear();
      updateProjectedScore();
      renderLacking15();
    });

    document.getElementById('gapDensityBtn').addEventListener('click', e => {
      state.compactGaps = !state.compactGaps;
      e.target.textContent = state.compactGaps ? 'Detailed' : 'Compact';
      const listEl = document.getElementById('lacking15List');
      if (listEl) {
        listEl.className = state.compactGaps ? 'grid grid-cols-1 gap-2' : 'grid grid-cols-1 xl:grid-cols-2 gap-3';
      }
      renderLacking15();
    });

    document.getElementById('deductionDimFilter').addEventListener('change', e => {
      state.deductionDimFilter = e.target.value;
      if (state.lastReport) renderDeductionLedger(state.lastReport.deductions);
    });

    document.getElementById('deductionSortSelect').addEventListener('change', e => {
      state.deductionSort = e.target.value;
      if (state.lastReport) renderDeductionLedger(state.lastReport.deductions);
    });

    document.getElementById('liveRescoreBtn').addEventListener('click', () => {
      const updatedText = document.getElementById('liveEditorTextarea').value.trim();
      if (countWords(updatedText) < 15) {
        showToast('Enter at least 15 words to re-score.');
        return;
      }
      const prevScore = state.baselineScore !== null ? state.baselineScore : (state.lastReport ? state.lastReport.score : 0);
      state.resumeText = updatedText;
      state.isLiveRescore = true;
      const rep = runEnhancedAudit(updatedText, state.domain, state.role, state.level, state.jdText, state.parserMeta, true);
      renderReport(rep);
      switchTab('workbench');
      const delta = rep.score - prevScore;
      const dBadge = document.getElementById('liveDeltaBadge');
      dBadge.classList.remove('hidden');
      dBadge.className = `font-mono text-xs font-semibold px-2.5 py-1 rounded ${delta >= 0 ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-red-50 text-red-900 border border-red-200'}`;
      dBadge.textContent = `${delta >= 0 ? '+' : ''}${delta} pts vs baseline`;
      showToast(`Re-scored live: ${rep.score}/100 (${delta >= 0 ? '+' : ''}${delta} pts)`);
    });

    document.getElementById('liveEditorTextarea').addEventListener('input', e => {
      document.getElementById('liveEditorWordCount').textContent = `${countWords(e.target.value)} words`;
    });

    document.getElementById('copyEditedResumeBtn').addEventListener('click', () => {
      copyTextToClipboard(document.getElementById('liveEditorTextarea').value);
    });

    document.getElementById('copyBlueprintBtn').addEventListener('click', () => {
      copyTextToClipboard(document.getElementById('roleBlueprintPre').textContent);
    });

    document.getElementById('toggleParserHighlightBtn').addEventListener('click', e => {
      state.parserHighlights = !state.parserHighlights;
      e.target.textContent = `Highlights: ${state.parserHighlights ? 'ON' : 'OFF'}`;
      if (state.lastReport) renderAnnotatedParserText(state.lastReport.rawText);
    });

    document.getElementById('exportJsonBtn').addEventListener('click', () => {
      if (!state.lastReport) return;
      const blob = new Blob([JSON.stringify(state.lastReport, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `antiats-audit-${state.lastReport.roleTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Exported JSON audit data');
    });

    document.getElementById('copySummaryBtn').addEventListener('click', () => {
      const r = state.lastReport;
      if (!r) return;
      const topCuts = r.deductions.slice(0, 3).map(d => `• -${d.points.toFixed(1)} pts: ${d.rule}`).join('\n');
      const summary = `AntiATS Audit — ${r.roleTitle} (${r.levelLabel})\nScore: ${r.score}/100 (Shortlist Bar: ${r.shortlistBar}+)\nTop Score Cuts:\n${topCuts}\nMissing Keywords: ${r.missingKeywords.slice(0, 8).join(', ')}`;
      copyTextToClipboard(summary);
    });

    document.getElementById('printReportBtn').addEventListener('click', () => window.print());

    // Keyboard Shortcuts
    document.addEventListener('keydown', e => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (e.key === 'Escape') {
        el.methodologyModal.classList.add('hidden');
        el.methodologyModal.classList.remove('flex');
        document.getElementById('historyDrawer').classList.add('hidden');
        document.getElementById('historyDrawer').classList.remove('flex');
        if (typeof closeRubricModal === 'function') closeRubricModal();
      } else if (e.key === '?') {
        el.methodologyModal.classList.remove('hidden');
        el.methodologyModal.classList.add('flex');
      } else if (!el.resultsView.classList.contains('hidden')) {
        const map = { '1': 'lacking15', '2': 'deductions', '3': 'coach', '4': 'workbench', '5': 'matrix', '6': 'parser' };
        if (map[e.key]) switchTab(map[e.key]);
        else if (e.key.toLowerCase() === 'e') switchTab('workbench');
        else if (e.key.toLowerCase() === 'n') resetToIntake(false);
      }
    });

    // =========================================================================
    // 13. EXPANDED INDUSTRY TAXONOMY (16 DOMAINS, 56 ROLES) + QUICK SEARCH
    // =========================================================================
    Object.assign(DOMAIN_TAXONOMY.software.roles, {
      mobile: {
        title: 'Mobile Engineer (iOS / Android)',
        coreSkills: ['mobile development', 'ui', 'state management', 'rest api', 'offline storage', 'performance', 'testing', 'app store', 'memory management', 'animations'],
        tools: ['swift', 'swiftui', 'kotlin', 'jetpack compose', 'react native', 'flutter', 'xcode', 'android studio', 'firebase', 'git', 'fastlane', 'graphql'],
        domainTerms: ['crash-free', 'play store', 'push notifications', 'deep linking', 'mvvm', 'clean architecture', 'ci/cd', 'frame rate', 'battery optimization', 'sdk'],
        differentiators: ['crash-free', '99.9%', 'downloads', 'app store rating', 'latency', 'startup time', 'dau', 'released'],
        requiredSections: ['experience', 'skills', 'education', 'projects'],
        standards: [
          'Cite app scale (DAU/MAU, App Store/Play Store ratings, crash-free sessions >=99.5%).',
          'Specify native (SwiftUI/Kotlin) or cross-platform (React Native/Flutter) architecture patterns.',
          'Include GitHub or live App Store / Google Play links to shipped apps.',
          'Highlight startup time, frame rate (60fps), memory footprint, and CI/CD release automation.'
        ]
      },
      cybersecurity: {
        title: 'Cybersecurity / AppSec Engineer',
        coreSkills: ['vulnerability management', 'threat modeling', 'penetration testing', 'incident response', 'network security', 'iam', 'cryptography', 'siem', 'appsec', 'risk assessment'],
        tools: ['burp suite', 'splunk', 'wireshark', 'nessus', 'metasploit', 'aws', 'python', 'bash', 'snort', 'terraform', 'crowdstrike', 'snyk'],
        domainTerms: ['owasp', 'soc2', 'iso 27001', 'nist', 'zero trust', 'cve', 'devsecops', 'sast', 'dast', 'red team', 'mttr'],
        differentiators: ['cve', 'vulnerabilities', 'soc2', 'zero trust', 'mttr', 'penetration', 'audit', 'remediated'],
        requiredSections: ['experience', 'skills', 'certifications', 'education'],
        standards: [
          'List recognized security certifications prominently (CISSP, OSCP, Security+, CEH, AWS Security).',
          'Quantify risk reduction (critical CVEs remediated, MTTR cut, phishing click drop, audit passes).',
          'Reference frameworks verbatim (OWASP Top 10, NIST, ISO 27001, SOC2, Zero Trust).',
          'Detail both offensive/defensive tooling and DevSecOps pipeline integration.'
        ]
      },
      qa_sdet: {
        title: 'QA / SDET Automation Engineer',
        coreSkills: ['test automation', 'qa', 'regression testing', 'api testing', 'performance testing', 'bug tracking', 'test plans', 'ci/cd', 'e2e testing', 'quality assurance'],
        tools: ['playwright', 'cypress', 'selenium', 'postman', 'jmeter', 'jest', 'python', 'javascript', 'java', 'jira', 'github actions', 'docker'],
        domainTerms: ['test coverage', 'flaky tests', 'shift-left', 'bdd', 'tdd', 'load testing', 'smoke testing', 'defect escape rate', 'agile'],
        differentiators: ['test coverage', 'regression time', 'defect', 'automated', 'ci/cd', 'release velocity', 'zero-defect'],
        requiredSections: ['experience', 'skills', 'education'],
        standards: [
          'Quantify automation ROI (regression cycle reduced from days to minutes, % test coverage, defect escape drop).',
          'Specify exact automation frameworks (Playwright, Cypress, Selenium, RestAssured) and languages.',
          'Show CI/CD integration, parallel test execution, and API/load testing ownership.',
          'Highlight collaboration with developers on shift-left quality gates.'
        ]
      },
      embedded: {
        title: 'Embedded Systems / Firmware Engineer',
        coreSkills: ['embedded systems', 'firmware', 'rtos', 'microcontrollers', 'device drivers', 'debugging', 'hardware bring-up', 'low-power', 'real-time', 'communication protocols'],
        tools: ['c', 'c++', 'python', 'freertos', 'embedded linux', 'arm', 'stm32', 'spi', 'i2c', 'uart', 'can', 'jtag', 'oscilloscope', 'git'],
        domainTerms: ['bare-metal', 'dma', 'bootloader', 'ota', 'ble', 'pcb', 'schematic', 'isr', 'memory footprint', 'hil'],
        differentiators: ['power consumption', 'latency', 'memory', 'flash', 'ram', 'ota', 'production units', 'bring-up'],
        requiredSections: ['experience', 'skills', 'education', 'projects'],
        standards: [
          'List target MCUs/SoCs (ARM Cortex-M, STM32, ESP32) and bus protocols (SPI, I2C, UART, CAN, BLE).',
          'Quantify hardware constraints solved (power draw cut in mA, RAM/Flash footprint saved, boot time).',
          'Demonstrate lab debugging fluency (oscilloscope, logic analyzer, JTAG/SWD).',
          'Highlight production volume shipped and OTA firmware reliability.'
        ]
      },
      cloud_arch: {
        title: 'Cloud Solutions Architect',
        coreSkills: ['cloud architecture', 'system design', 'migration', 'security', 'networking', 'high availability', 'cost optimization', 'governance', 'microservices', 'disaster recovery'],
        tools: ['aws', 'azure', 'gcp', 'terraform', 'kubernetes', 'docker', 'vpc', 'iam', 'cloudfront', 'lambda', 'python', 'ansible'],
        domainTerms: ['finops', 'well-architected', 'multi-region', 'rto', 'rpo', 'landing zone', 'serverless', 'zero trust', 'hybrid cloud'],
        differentiators: ['cloud spend', 'cost savings', '99.99%', 'migration', 'multi-region', 'rto', 'enterprise', 'finops'],
        requiredSections: ['experience', 'certifications', 'skills', 'education'],
        standards: [
          'Include cloud architect certifications (AWS SA Pro, Azure Solutions Architect, GCP PCA).',
          'Quantify FinOps savings ($K/$M cloud spend reduced), migration scale, and multi-region RTO/RPO.',
          'Show executive technical advisory, architecture review boards, and security governance.',
          'Name exact cloud services and Infrastructure-as-Code stacks used in production.'
        ]
      }
    });

    Object.assign(DOMAIN_TAXONOMY.data.roles, {
      dataengineer: {
        title: 'Data Engineer',
        coreSkills: ['etl', 'elt', 'data pipelines', 'data warehousing', 'data modeling', 'sql', 'distributed systems', 'streaming', 'data quality', 'orchestration'],
        tools: ['python', 'spark', 'airflow', 'dbt', 'snowflake', 'bigquery', 'kafka', 'aws', 'databricks', 'redshift', 'docker', 'sql', 'git'],
        domainTerms: ['lakehouse', 'cdc', 'star schema', 'partitioning', 'parquet', 'sla', 'data governance', 'lineage', 'batch processing', 'terraform'],
        differentiators: ['tb', 'pb', 'billions of rows', 'latency', 'cost reduction', 'sla', 'pipeline', 'compute cost'],
        requiredSections: ['experience', 'skills', 'education', 'projects'],
        standards: [
          'Quantify data scale (TB/PB processed, events/sec, warehouse query cost reduced, SLA uptime).',
          'Specify modern stack clearly: Orchestration (Airflow/Dagster), Transformation (dbt/Spark), Warehouse (Snowflake/BigQuery).',
          'Highlight data quality testing, schema evolution, and cost/compute optimization.',
          'Include GitHub or architecture portfolio links where possible.'
        ]
      },
      ai_llm: {
        title: 'AI / LLM Engineer',
        coreSkills: ['llm', 'rag', 'prompt engineering', 'evaluation', 'fine-tuning', 'embeddings', 'agents', 'python', 'api', 'inference'],
        tools: ['pytorch', 'huggingface', 'langchain', 'llamaindex', 'openai', 'vllm', 'pinecone', 'pgvector', 'fastapi', 'docker', 'aws', 'git'],
        domainTerms: ['vector database', 'hallucination', 'latency', 'guardrails', 'evals', 'context window', 'lora', 'qlora', 'semantic search', 'structured output'],
        differentiators: ['accuracy', 'hallucination', 'latency', 'cost per token', 'evals', 'production', 'rag', 'users'],
        requiredSections: ['experience', 'skills', 'projects', 'education'],
        standards: [
          'Quantify LLM evaluation gains (faithfulness/recall %, hallucination drop, p95 latency, token cost saved).',
          'Demonstrate production RAG, eval harnesses, guardrails, and serving infrastructure (vLLM/FastAPI).',
          'Link live AI apps, GitHub repos, or Hugging Face benchmarks.',
          'Avoid buzzword-only AI claims — show measurable offline/online evaluation methodology.'
        ]
      },
      analytics_eng: {
        title: 'Analytics Engineer',
        coreSkills: ['sql', 'data modeling', 'elt', 'transformation', 'bi', 'version control', 'testing', 'metrics layer', 'documentation', 'stakeholder management'],
        tools: ['dbt', 'snowflake', 'bigquery', 'looker', 'tableau', 'sql', 'python', 'git', 'fivetran', 'airflow', 'github actions'],
        domainTerms: ['dimensional modeling', 'kimball', 'semantic layer', 'ci/cd', 'data quality', 'single source of truth', 'jinja', 'self-serve'],
        differentiators: ['dbt models', 'query runtime', 'self-serve', 'hours saved', 'stakeholders', 'warehouse cost', 'data quality'],
        requiredSections: ['experience', 'skills', 'education'],
        standards: [
          'Highlight dbt modeling, automated schema/freshness tests, and Kimball/dimensional design.',
          'Quantify warehouse compute savings, query speedup, and self-serve BI adoption.',
          'Show software engineering rigor (Git PR reviews, CI/CD slim runs, modular SQL).',
          'Bridge technical data pipelines with executive KPI definitions.'
        ]
      }
    });

    Object.assign(DOMAIN_TAXONOMY.product.roles, {
      tpm: {
        title: 'Technical Product Manager',
        coreSkills: ['product strategy', 'api', 'system architecture', 'roadmap', 'technical specs', 'cross-functional', 'platform', 'prioritization', 'data analysis', 'developer experience'],
        tools: ['jira', 'sql', 'postman', 'figma', 'amplitude', 'aws', 'datadog', 'linear', 'confluence', 'git'],
        domainTerms: ['sdk', 'sla', 'latency', 'migration', 'b2b', 'integration', 'okr', 'prd', 'scalability', 'monetization'],
        differentiators: ['api adoption', 'latency', 'uptime', 'arr', 'enterprise', 'developer', 'platform', 'launched'],
        requiredSections: ['experience', 'skills', 'education'],
        standards: [
          'Demonstrate technical depth (APIs, SDKs, data platforms, cloud migrations) paired with business outcomes.',
          'Quantify adoption, enterprise revenue unlocked, latency/reliability SLAs, and partner integrations.',
          'Show fluency collaborating directly with Staff/Principal Engineers on trade-offs.',
          'Include technical background, SQL/API skills, and clear PRD/roadmap ownership.'
        ]
      },
      ux_researcher: {
        title: 'UX Researcher',
        coreSkills: ['user research', 'usability testing', 'qualitative research', 'quantitative research', 'interviews', 'survey design', 'synthesis', 'journey mapping', 'stakeholder alignment', 'experimental design'],
        tools: ['dovetail', 'usertesting', 'qualtrics', 'maze', 'figma', 'miro', 'r', 'sql', 'optimal workshop', 'hotjar'],
        domainTerms: ['mixed-methods', 'diary study', 'card sorting', 'contextual inquiry', 'personas', 'research ops', 'insights repository', 'accessibility'],
        differentiators: ['participants', 'studies', 'adoption', 'conversion', 'roadmap influenced', 'task success', 'retention'],
        requiredSections: ['experience', 'skills', 'education', 'portfolio'],
        standards: [
          'Tie research studies directly to product roadmap decisions and measurable post-launch metrics.',
          'Balance qualitative methods (interviews, diary studies) with quantitative rigor (surveys, behavioral analytics).',
          'Include a portfolio or case study link detailing methodology and impact.',
          'Specify study scale (number of participants, markets, cross-functional teams influenced).'
        ]
      },
      design_systems: {
        title: 'Design Systems Lead',
        coreSkills: ['design systems', 'design tokens', 'component library', 'accessibility', 'documentation', 'governance', 'cross-functional', 'prototyping', 'interaction design', 'ui/ux'],
        tools: ['figma', 'storybook', 'zeroheight', 'html', 'css', 'react', 'tokens studio', 'git', 'jira'],
        domainTerms: ['wcag', 'multi-brand', 'adoption rate', 'handoff', 'design ops', 'versioning', 'responsive', 'typography'],
        differentiators: ['adoption', 'components', 'wcag', 'velocity', 'teams', 'tokens', 'consistency', 'reduced dev time'],
        requiredSections: ['experience', 'skills', 'portfolio', 'education'],
        standards: [
          'Quantify system adoption across product squads, components shipped, and engineering time saved.',
          'Highlight WCAG 2.1 AA/AAA compliance, token architecture, and Figma-to-code parity.',
          'Include a portfolio or public Storybook/documentation link.',
          'Show governance, contribution models, and cross-org alignment.'
        ]
      }
    });

    Object.assign(DOMAIN_TAXONOMY.finance.roles, {
      ib_analyst: {
        title: 'Investment Banking Analyst',
        coreSkills: ['financial modeling', 'valuation', 'dcf', 'lbo', 'm&a', 'due diligence', 'comparable company analysis', 'pitch books', 'capital markets', 'accounting'],
        tools: ['excel', 'powerpoint', 'bloomberg', 'capital iq', 'factset', 'pitchbook', 'vba', 'refinitiv'],
        domainTerms: ['ebitda', 'enterprise value', 'accretion/dilution', 'cim', 'sell-side', 'buy-side', 'ipo', 'debt financing', 'transaction'],
        differentiators: ['billion', 'million', 'transaction', 'closed', 'sell-side', 'buy-side', 'ipo', 'deal team'],
        requiredSections: ['experience', 'education', 'skills'],
        standards: [
          'Include a dedicated Selected Transaction Experience block with deal size ($M/$B), sector, and role.',
          'Specify valuation methods (DCF, LBO, Precedent Transactions, Trading Comps) and terminal tools (CapIQ/Bloomberg).',
          'Keep formatting strictly 1-page, monochrome, reverse-chronological with zero visual clutter.',
          'Highlight GPA/honors, Series 79/63 or CFA progress if applicable.'
        ]
      },
      quant: {
        title: 'Quantitative Analyst / Researcher',
        coreSkills: ['quantitative research', 'stochastic calculus', 'statistics', 'time series', 'algorithmic trading', 'risk modeling', 'optimization', 'machine learning', 'derivatives pricing', 'backtesting'],
        tools: ['python', 'c++', 'r', 'sql', 'kdb+/q', 'numpy', 'pandas', 'pytorch', 'matlab', 'linux', 'git'],
        domainTerms: ['sharpe ratio', 'alpha', 'var', 'monte carlo', 'market microstructure', 'execution', 'portfolio optimization', 'factor model', 'volatility'],
        differentiators: ['sharpe', 'alpha', 'pnl', 'bps', 'latency', 'aum', 'backtest', 'published'],
        requiredSections: ['education', 'experience', 'projects', 'skills'],
        standards: [
          'Highlight advanced quantitative education (Math, Physics, CS, Financial Engineering) and publications/competitions.',
          'Show production C++/Python performance, statistical rigor, and backtesting/execution results.',
          'Quantify signal improvements (Sharpe, bps slippage reduced, VaR accuracy, simulation speedup).',
          'Keep language hyper-precise and free of fluff.'
        ]
      },
      accounting_audit: {
        title: 'Accountant / CPA / Audit & Tax',
        coreSkills: ['gaap', 'ifrs', 'general ledger', 'financial statements', 'reconciliation', 'month-end close', 'internal controls', 'sox', 'tax compliance', 'audit'],
        tools: ['excel', 'sap', 'netsuite', 'oracle', 'quickbooks', 'workday', 'alteryx', 'blackline', 'tableau'],
        domainTerms: ['asc 606', 'asc 842', 'sec reporting', '10-k', '10-q', 'variance analysis', 'accounts payable', 'accounts receivable', 'fixed assets'],
        differentiators: ['cpa', 'close cycle', 'audit', 'zero findings', 'sox', 'million', 'reconciled', 'big 4'],
        requiredSections: ['experience', 'education', 'certifications', 'skills'],
        standards: [
          'Display CPA, ACCA, or CA licensure status prominently next to your name or in Certifications.',
          'Quantify close-cycle reductions (e.g., cut month-end close from 10 to 5 days) and portfolio/ledger volume.',
          'Cite technical standards verbatim (US GAAP, IFRS, SOX 404, ASC 606, SEC 10-K/10-Q).',
          'List ERP and reconciliation software explicitly (NetSuite, SAP, BlackLine, Alteryx).'
        ]
      }
    });

    Object.assign(DOMAIN_TAXONOMY.marketing.roles, {
      seo_content: {
        title: 'SEO & Content Strategist',
        coreSkills: ['seo', 'content strategy', 'keyword research', 'technical seo', 'editorial calendar', 'copywriting', 'link building', 'analytics', 'conversion optimization', 'on-page seo'],
        tools: ['ahrefs', 'semrush', 'google search console', 'google analytics', 'screaming frog', 'wordpress', 'webflow', 'hubspot', 'looker studio'],
        domainTerms: ['organic traffic', 'serp', 'domain rating', 'core web vitals', 'schema markup', 'backlinks', 'content clusters', 'ctr', 'mql'],
        differentiators: ['organic traffic', 'top-3 rankings', 'pipeline', 'conversion', 'impressions', 'backlinks', 'arr'],
        requiredSections: ['experience', 'skills', 'education'],
        standards: [
          'Quantify organic traffic growth (%), top-3 SERP rankings won, and pipeline/revenue attributed to content.',
          'Balance technical SEO (crawlability, Core Web Vitals, schema) with editorial strategy.',
          'Include links to published portfolio pieces or case studies.',
          'Name core SEO stack verbatim (Ahrefs, SEMrush, GSC, GA4, Screaming Frog).'
        ]
      },
      brand_comms: {
        title: 'Brand & Communications Manager',
        coreSkills: ['brand strategy', 'campaigns', 'public relations', 'messaging', 'media relations', 'crisis communications', 'storytelling', 'agency management', 'budgeting', 'cross-functional'],
        tools: ['meltwater', 'cision', 'hubspot', 'figma', 'canva', 'sprout social', 'google analytics', 'asana', 'notion'],
        domainTerms: ['share of voice', 'brand awareness', 'earned media', 'press release', 'brand guidelines', 'rebrand', 'thought leadership', 'nps'],
        differentiators: ['earned media', 'tier-1 press', 'brand awareness', 'share of voice', 'rebrand', 'impressions', 'budget'],
        requiredSections: ['experience', 'skills', 'education'],
        standards: [
          'Quantify campaign reach, share-of-voice lift, tier-1 media placements, and brand awareness survey gains.',
          'Detail agency/vendor budget ownership and cross-channel brand launches or rebrands.',
          'Highlight executive thought leadership and crisis/PR management outcomes.',
          'Link to campaign portfolio or press coverage where public.'
        ]
      }
    });

    Object.assign(DOMAIN_TAXONOMY.sales.roles, {
      sdr_bdr: {
        title: 'SDR / BDR (Sales Development)',
        coreSkills: ['outbound prospecting', 'cold calling', 'cold email', 'lead qualification', 'pipeline generation', 'account research', 'crm hygiene', 'social selling', 'objection handling', 'discovery'],
        tools: ['salesforce', 'hubspot', 'outreach', 'salesloft', 'apollo', 'zoominfo', 'linkedin sales navigator', 'gong'],
        domainTerms: ['sql', 'sal', 'quota attainment', 'meetings booked', 'cadence', 'sequence', 'icp', 'bant', 'meddic', 'conversion rate'],
        differentiators: ['quota', '100%', '120%', 'pipeline', 'meetings booked', 'sql', 'ranked #1', 'promoted'],
        requiredSections: ['experience', 'skills', 'education'],
        standards: [
          'Lead with monthly/quarterly quota attainment (%), meetings booked, and qualified pipeline ($M) sourced.',
          'Highlight leaderboard rankings (e.g., #1 of 18 SDRs) and reply/connect rates.',
          'List outbound stack verbatim (Salesforce, Outreach/SalesLoft, ZoomInfo, Apollo, Sales Navigator).',
          'Show ICP research, multi-channel sequencing, and collaboration with AEs.'
        ]
      },
      sales_eng: {
        title: 'Solutions / Sales Engineer',
        coreSkills: ['technical discovery', 'product demos', 'poc', 'solution architecture', 'rfp', 'api', 'stakeholder management', 'objection handling', 'enterprise sales', 'value engineering'],
        tools: ['salesforce', 'aws', 'postman', 'sql', 'python', 'gong', 'docker', 'jira', 'figma'],
        domainTerms: ['technical win', 'proof of concept', 'acv', 'arr', 'meddpicc', 'security review', 'integration', 'c-suite', 'quota'],
        differentiators: ['technical win rate', 'arr influenced', 'poc', 'acv', 'enterprise', 'quota', 'closed-won'],
        requiredSections: ['experience', 'skills', 'education'],
        standards: [
          'Quantify ARR influenced, technical win rate (%), POC conversion rate, and enterprise deal sizes.',
          'Balance technical credibility (APIs, cloud architecture, security reviews) with consultative sales skills.',
          'Highlight RFP/RFI ownership and custom demo/prototype engineering.',
          'Show partnership with Enterprise AEs and Product feedback loops.'
        ]
      }
    });

    Object.assign(DOMAIN_TAXONOMY.operations.roles, {
      bizops: {
        title: 'Business Operations / Chief of Staff',
        coreSkills: ['strategic planning', 'executive communications', 'financial modeling', 'kpi', 'cross-functional', 'okr', 'process design', 'data analysis', 'board materials', 'change management'],
        tools: ['excel', 'sql', 'tableau', 'looker', 'notion', 'salesforce', 'powerpoint', 'asana', 'jira'],
        domainTerms: ['c-suite', 'board deck', 'qbr', 'operating cadence', 'headcount planning', 'go-to-market', 'unit economics', 'scaling'],
        differentiators: ['ceo', 'c-suite', 'board', 'million', 'efficiency', 'okr', 'launched', 'cross-functional'],
        requiredSections: ['experience', 'education', 'skills'],
        standards: [
          'Show direct C-suite/founder leverage: board decks, annual operating plans, and strategic initiatives.',
          'Quantify revenue impact, cost optimization, and cross-departmental KPI improvements.',
          'Demonstrate both analytical depth (SQL/Excel modeling) and executive communication.',
          'Highlight ambiguity navigation and 0-to-1 operational systems built.'
        ]
      },
      procurement: {
        title: 'Procurement & Vendor Manager',
        coreSkills: ['strategic sourcing', 'contract negotiation', 'vendor management', 'rfp', 'cost reduction', 'supplier performance', 'risk management', 'spend analysis', 'compliance', 'stakeholder management'],
        tools: ['sap ariba', 'coupa', 'excel', 'oracle', 'sql', 'tableau', 'power bi', 'docusign'],
        domainTerms: ['sla', 'tco', 'msa', 'sow', 'category management', 'savings', 'payment terms', 'esg', 'procurement'],
        differentiators: ['spend managed', 'cost savings', 'negotiated', 'million', 'vendors', 'sla', 'contract'],
        requiredSections: ['experience', 'skills', 'education'],
        standards: [
          'Quantify annual spend managed ($M), hard cost savings negotiated (%), and vendor SLA compliance.',
          'List procurement suites (Coupa, SAP Ariba) and contract types (MSA, SOW, SaaS/hardware sourcing).',
          'Highlight risk mitigation, dual-sourcing strategies, and working capital improvements.',
          'Include CPSM or CIPS certifications if earned.'
        ]
      }
    });

    Object.assign(DOMAIN_TAXONOMY.healthcare.roles, {
      nurse: {
        title: 'Registered Nurse (RN) / Clinical Care',
        coreSkills: ['patient care', 'clinical assessment', 'medication administration', 'care planning', 'triage', 'electronic health records', 'patient education', 'infection control', 'emergency response', 'interdisciplinary'],
        tools: ['epic', 'cerner', 'meditech', 'ehr', 'emr', 'pyxis', 'iv therapy', 'telemetry'],
        domainTerms: ['hipaa', 'bls', 'acls', 'icu', 'acute care', 'patient safety', 'hcahps', 'joint commission', 'discharge planning'],
        differentiators: ['rn', 'bsn', 'acls', 'bls', 'bed unit', 'patient ratio', 'hcahps', 'readmission'],
        requiredSections: ['certifications', 'experience', 'education', 'skills'],
        standards: [
          'Place active RN License (state + compact status), BLS, ACLS, and PALS certifications near the top.',
          'Specify unit acuity (ICU, ER, Med-Surg, Telemetry), bed count, and nurse-to-patient ratio.',
          'Name EHR systems verbatim (Epic, Cerner, Meditech).',
          'Quantify quality metrics (fall reduction, HCAHPS scores, readmission drops, precepting).'
        ]
      },
      bioinformatics: {
        title: 'Bioinformatics / Computational Biologist',
        coreSkills: ['bioinformatics', 'genomics', 'ngs', 'rnaseq', 'statistical modeling', 'pipeline development', 'python', 'r', 'data visualization', 'machine learning'],
        tools: ['python', 'r', 'bioconductor', 'nextflow', 'snakemake', 'bash', 'docker', 'aws', 'samtools', 'gatk', 'seurat', 'git'],
        domainTerms: ['single-cell', 'scrna-seq', 'variant calling', 'transcriptomics', 'proteomics', 'gwas', 'hpc', 'slurm', 'reproducibility'],
        differentiators: ['published', 'first-author', 'samples', 'pipeline', 'runtime', 'biomarker', 'clinical', 'github'],
        requiredSections: ['education', 'experience', 'publications', 'skills'],
        standards: [
          'Include Publications, Preprints, and GitHub bioinformatics pipeline repositories.',
          'Specify workflow managers (Nextflow, Snakemake), HPC/cloud environments, and assay types (scRNA-seq, WGS).',
          'Quantify cohort sizes analyzed, runtime/cost reductions, and biological discoveries validated.',
          'Pair computational stack (Python/R/Docker) with biological domain terminology.'
        ]
      }
    });

    // NEW DOMAINS 9–16
    Object.assign(DOMAIN_TAXONOMY, {
      hr: {
        name: 'Human Resources & People Ops',
        weights: { keywords: 25, impact: 24, structure: 16, parseability: 14, seniority: 11, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          recruiter: {
            title: 'Technical Recruiter / Talent Acquisition',
            coreSkills: ['full-cycle recruiting', 'sourcing', 'boolean search', 'stakeholder management', 'interviewing', 'offer negotiation', 'pipeline management', 'employer branding', 'dei', 'candidate experience'],
            tools: ['greenhouse', 'lever', 'workday', 'linkedin recruiter', 'gem', 'ashby', 'icims', 'excel', 'slack'],
            domainTerms: ['time-to-fill', 'offer acceptance rate', 'pass-through rate', 'hiring bar', 'calibration', 'headcount', 'passive candidates', 'ats'],
            differentiators: ['hires', 'offer acceptance', 'time-to-fill', 'agency spend saved', 'engineering hires', 'diversity', 'quota'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Quantify annual hires closed, offer acceptance rate (%), time-to-fill reduction, and agency fees saved.',
              'Name ATS & sourcing platforms verbatim (Greenhouse, Lever, Ashby, LinkedIn Recruiter, Gem).',
              'Specify hiring scope (Engineering, Executive, GTM, high-volume) and senior leadership partnerships.',
              'Highlight structured interviewing, DEI sourcing pipelines, and candidate NPS.'
            ]
          },
          hrbp: {
            title: 'HR Business Partner (HRBP)',
            coreSkills: ['employee relations', 'performance management', 'org design', 'talent management', 'compensation', 'change management', 'workforce planning', 'coaching', 'compliance', 'engagement'],
            tools: ['workday', 'bamboohr', 'lattice', 'culture amp', 'excel', 'adp', 'tableau', 'rippling'],
            domainTerms: ['attrition', 'retention', 'succession planning', 'enps', 'labor law', 'dei', 'calibration', 'total rewards', 'headcount'],
            differentiators: ['headcount', 'retention', 'attrition', 'enps', 'org design', 'shrm', 'sphr', 'executives'],
            requiredSections: ['experience', 'skills', 'education', 'certifications'],
            standards: [
              'State client-group headcount supported (e.g., 450+ employees across Engineering & Product).',
              'Quantify voluntary attrition drops, engagement/eNPS lift, and promotion/calibration cycle efficiency.',
              'Include HR certifications prominently (SHRM-CP/SCP, PHR/SPHR).',
              'List HRIS & analytics tools (Workday, Lattice, Culture Amp, Rippling).'
            ]
          },
          people_ops: {
            title: 'People Operations & Compensation Analyst',
            coreSkills: ['hris', 'compensation analysis', 'benefits administration', 'onboarding', 'people analytics', 'payroll', 'compliance', 'policy design', 'automation', 'reporting'],
            tools: ['workday', 'rippling', 'excel', 'sql', 'radford', 'pave', 'tableau', 'adp', 'gusto'],
            domainTerms: ['salary bands', 'equity', 'pay equity', 'fmla', 'ada', 'flsa', 'merit cycle', 'total rewards', 'onboarding'],
            differentiators: ['pay equity', 'merit cycle', 'automated', 'hours saved', 'employees', 'audit', 'compensation'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Quantify employee population supported, HRIS workflow automation savings, and merit/equity cycles run.',
              'Highlight compensation benchmarking tools (Radford, Pave, Mercer) and compliance mastery.',
              'Demonstrate Excel/SQL people-analytics capability for executive dashboards.',
              'Show clean operational ownership of onboarding, payroll accuracy, and audits.'
            ]
          }
        }
      },
      legal: {
        name: 'Legal, Policy & Compliance',
        weights: { keywords: 27, impact: 20, structure: 18, parseability: 14, seniority: 11, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          counsel: {
            title: 'Corporate Counsel / Attorney',
            coreSkills: ['contract negotiation', 'commercial agreements', 'corporate governance', 'risk mitigation', 'regulatory compliance', 'm&a', 'intellectual property', 'employment law', 'litigation management', 'legal research'],
            tools: ['ironclad', 'docusign', 'westlaw', 'lexisnexis', 'salesforce', 'clio', 'excel', 'word'],
            domainTerms: ['msa', 'dpa', 'saas agreements', 'ndas', 'gdpr', 'ccpa', 'board resolutions', 'outside counsel', 'redlining', 'bar admission'],
            differentiators: ['bar', 'jd', 'deal value', 'million', 'turnaround time', 'outside counsel spend', 'negotiated'],
            requiredSections: ['education', 'experience', 'certifications', 'skills'],
            standards: [
              'State Bar Admission(s) and JD credentials clearly near the top or in Education/Admissions.',
              'Quantify contract volume, deal sizes ($M), legal turnaround reductions, and outside counsel spend saved.',
              'Specify commercial instruments (MSA, DPA, SaaS, IP licensing) and CLM tools (Ironclad, DocuSign).',
              'Use crisp, conservative typography with zero decorative graphics.'
            ]
          },
          paralegal: {
            title: 'Paralegal / Legal Operations',
            coreSkills: ['legal research', 'document review', 'contract management', 'e-discovery', 'filing', 'case management', 'compliance', 'entity management', 'calendar management', 'redlining'],
            tools: ['relativity', 'westlaw', 'lexisnexis', 'ironclad', 'docusign', 'clio', 'excel', 'sharepoint'],
            domainTerms: ['litigation', 'discovery', 'bates numbering', 'sec filings', 'corporate minute books', 'clm', 'nda', 'subpoena'],
            differentiators: ['cases', 'contracts', 'turnaround', 'automated', 'filings', 'deadline', 'audit'],
            requiredSections: ['experience', 'education', 'skills'],
            standards: [
              'Quantify caseloads managed, contract turnaround speedups, and e-discovery document volumes.',
              'Name legal tech platforms verbatim (Relativity, Westlaw, LexisNexis, Ironclad, Clio).',
              'Include Paralegal Certificate or NALA/NFPA credentials if held.',
              'Highlight precision, deadline compliance, and Legal Ops workflow improvements.'
            ]
          },
          privacy_compliance: {
            title: 'Data Privacy & Regulatory Compliance',
            coreSkills: ['data privacy', 'regulatory compliance', 'risk assessment', 'audits', 'policy drafting', 'dpia', 'vendor risk', 'incident response', 'governance', 'training'],
            tools: ['onetrust', 'vanta', 'drata', 'servicenow', 'jira', 'excel', 'sql', 'confluence'],
            domainTerms: ['gdpr', 'ccpa', 'hipaa', 'soc2', 'iso 27001', 'dsar', 'dpa', 'ai governance', 'pci-dss', 'nist'],
            differentiators: ['cipp', 'soc2', 'iso 27001', 'zero findings', 'audit', 'dsar', 'remediated', 'global'],
            requiredSections: ['experience', 'certifications', 'skills', 'education'],
            standards: [
              'List privacy/compliance certifications prominently (CIPP/US, CIPP/E, CIPM, CISA, CRISC).',
              'Name exact regulations (GDPR, CCPA/CPRA, HIPAA, SOC2 Type II, ISO 27001, EU AI Act).',
              'Quantify audit pass rates, vendor assessments completed, and DSAR response SLA improvements.',
              'Include GRC tooling (OneTrust, Vanta, Drata, ServiceNow).'
            ]
          }
        }
      },
      engineering: {
        name: 'Mechanical, Electrical & Civil Eng.',
        weights: { keywords: 28, impact: 22, structure: 16, parseability: 14, seniority: 10, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          mechanical: {
            title: 'Mechanical Design Engineer',
            coreSkills: ['cad', '3d modeling', 'fea', 'gd&t', 'dfm', 'dfa', 'prototyping', 'thermal analysis', 'tolerance analysis', 'root cause analysis'],
            tools: ['solidworks', 'autocad', 'ansys', 'catia', 'creo', 'matlab', 'python', 'plm', 'teamcenter', 'cnc', '3d printing'],
            domainTerms: ['asme y14.5', 'bom', 'fmea', 'injection molding', 'sheet metal', 'eco', 'npi', 'iso 9001', 'six sigma'],
            differentiators: ['bom cost', 'weight reduction', 'units shipped', 'patent', 'yield', 'lead time', 'prototype'],
            requiredSections: ['experience', 'skills', 'projects', 'education'],
            standards: [
              'List CAD/FEA/PLM software verbatim (SolidWorks, ANSYS, Creo, Teamcenter) and ASME Y14.5 GD&T.',
              'Quantify BOM cost reductions, weight/thermal improvements, yield gains, and production volume.',
              'Include FE/PE licensure or CSWP/CSWE certifications if earned.',
              'Link a hardware design portfolio or patents where non-confidential.'
            ]
          },
          electrical: {
            title: 'Electrical / Hardware Engineer',
            coreSkills: ['circuit design', 'pcb layout', 'schematic capture', 'signal integrity', 'power electronics', 'testing', 'debugging', 'emc', 'hardware bring-up', 'analog'],
            tools: ['altium designer', 'cadence allegro', 'orcad', 'ltspice', 'matlab', 'oscilloscope', 'spectrum analyzer', 'python', 'verilog', 'fpga'],
            domainTerms: ['emi/emc', 'fcc', 'ul', 'dcdc', 'high-speed', 'bom', 'evt', 'dvt', 'pvt', 'fmea'],
            differentiators: ['layers', 'efficiency', 'emi pass', 'bom cost', 'power', 'pvt', 'production', 'mhz'],
            requiredSections: ['experience', 'skills', 'projects', 'education'],
            standards: [
              'Specify EDA tools (Altium, Cadence Allegro, OrCAD, LTspice) and lab test instrumentation.',
              'Highlight full hardware lifecycle (EVT, DVT, PVT) and regulatory passes (FCC, CE, UL, EMI/EMC).',
              'Quantify power efficiency (%), board layer/BOM savings, and shipped product volumes.',
              'Include FE/PE licensure or patent numbers if applicable.'
            ]
          },
          civil: {
            title: 'Civil / Structural Engineer',
            coreSkills: ['structural analysis', 'site design', 'grading', 'drainage', 'code compliance', 'project management', 'cost estimation', 'permitting', 'inspections', 'specifications'],
            tools: ['autocad', 'civil 3d', 'revit', 'sap2000', 'etabs', 'staad.pro', 'bluebeam', 'hec-ras', 'arcgis', 'excel'],
            domainTerms: ['pe license', 'eit', 'aashto', 'aci', 'aisc', 'asce 7', 'stormwater', 'rfi', 'submittals', 'geotechnical'],
            differentiators: ['pe', 'eit', 'million', 'projects', 'on-schedule', 'code', 'sq ft', 'permitted'],
            requiredSections: ['experience', 'certifications', 'education', 'skills'],
            standards: [
              'Display PE (Professional Engineer) or EIT/FE status prominently in your header or Certifications.',
              'Cite design codes (ASCE 7, ACI 318, AISC, AASHTO) and software (Civil 3D, Revit, ETABS, Bluebeam).',
              'Quantify project construction values ($M), acreage/sq ft designed, and schedule/budget performance.',
              'Highlight municipal permitting, RFI resolution, and multidisciplinary coordination.'
            ]
          },
          industrial: {
            title: 'Industrial / Manufacturing Engineer',
            coreSkills: ['lean manufacturing', 'six sigma', 'process optimization', 'time study', 'line balancing', 'root cause analysis', 'quality control', 'capacity planning', 'automation', 'ergonomics'],
            tools: ['minitab', 'autocad', 'excel', 'sql', 'sap', 'arena simulation', 'python', 'power bi', 'plc'],
            domainTerms: ['oee', 'kaizen', '5s', 'value stream mapping', 'spc', 'fmea', 'capex', 'scrap rate', 'takt time', 'iso 9001'],
            differentiators: ['oee', 'scrap', 'throughput', 'cost savings', 'cycle time', 'six sigma', 'downtime'],
            requiredSections: ['experience', 'skills', 'certifications', 'education'],
            standards: [
              'Quantify plant KPIs: OEE lift (%), scrap/defect reduction, cycle time cut, and annual cost savings ($K/$M).',
              'Include Lean Six Sigma Green/Black Belt certifications prominently.',
              'Highlight statistical tools (Minitab, SPC), Kaizen events led, and CapEx automation projects.',
              'Specify manufacturing environment (automotive, aerospace, CPG, electronics).'
            ]
          }
        }
      },
      media: {
        name: 'Media, Content & Creative',
        weights: { keywords: 24, impact: 24, structure: 16, parseability: 14, seniority: 12, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          video_editor: {
            title: 'Video Editor & Post-Production Specialist',
            coreSkills: ['video editing', 'color grading', 'motion graphics', 'sound design', 'storytelling', 'post-production', 'media management', 'codecs', 'pacing', 'multi-cam'],
            tools: ['davinci resolve', 'premiere pro', 'after effects', 'final cut pro', 'avid media composer', 'audition', 'photoshop', 'frame.io', 'ffmpeg'],
            domainTerms: ['dnxhr', 'prores', 'lut', 'proxy workflow', '4k', 'hdr', 'retention rate', 'deliverables', 'broadcast', 'youtube'],
            differentiators: ['views', 'retention', 'watch time', 'turnaround', 'campaigns', 'reel', 'portfolio', 'subscribers'],
            requiredSections: ['experience', 'skills', 'portfolio', 'education'],
            standards: [
              'A clickable Showreel / Portfolio URL in the top header is mandatory for post-production roles.',
              'Name NLE and color/VFX suites verbatim (DaVinci Resolve, Premiere Pro, After Effects, Frame.io).',
              'Quantify audience or production impact (views, retention %, turnaround time cut, campaigns delivered).',
              'Highlight technical workflow mastery (proxy pipelines, color spaces, codecs, audio mastering).'
            ]
          },
          graphic_designer: {
            title: 'Graphic & Brand Designer',
            coreSkills: ['brand identity', 'typography', 'layout design', 'visual design', 'illustration', 'print production', 'packaging', 'art direction', 'social assets', 'brand guidelines'],
            tools: ['illustrator', 'photoshop', 'indesign', 'figma', 'after effects', 'canva', 'lightroom', 'blender'],
            domainTerms: ['cmyk', 'rgb', 'prepress', 'design system', 'style guide', 'campaign', 'rebrand', 'grid system'],
            differentiators: ['portfolio', 'rebrand', 'campaigns', 'engagement', 'conversion', 'brand guidelines', 'clients'],
            requiredSections: ['experience', 'skills', 'portfolio', 'education'],
            standards: [
              'Include a live Portfolio / Behance / Dribbble URL in your contact header.',
              'Keep the ATS resume itself single-column and text-selectable — save heavy visuals for your portfolio.',
              'Quantify campaign performance, brand asset turnaround, and multi-channel launches.',
              'List Adobe Creative Cloud + Figma tools explicitly.'
            ]
          },
          tech_writer: {
            title: 'Technical Writer / Documentation Engineer',
            coreSkills: ['technical writing', 'api documentation', 'information architecture', 'docs-as-code', 'developer guides', 'editing', 'release notes', 'tutorials', 'style guides', 'sme interviews'],
            tools: ['markdown', 'git', 'github', 'openapi', 'swagger', 'docusaurus', 'sphinx', 'jira', 'confluence', 'postman', 'html'],
            domainTerms: ['sdk', 'rest api', 'single sourcing', 'diataxis', 'support deflection', 'onboarding', 'ci/cd', 'accessibility'],
            differentiators: ['support tickets', 'onboarding time', 'developers', 'api docs', 'published', 'portal', 'adoption'],
            requiredSections: ['experience', 'skills', 'portfolio', 'education'],
            standards: [
              'Link live documentation portals, API references, or writing samples in your header.',
              'Quantify documentation impact (support ticket deflection %, developer time-to-first-call reduced).',
              'Highlight Docs-as-Code workflows (Git, Markdown, OpenAPI/Swagger, Docusaurus/Mintlify).',
              'Demonstrate technical fluency interviewing engineers and testing APIs directly.'
            ]
          }
        }
      },
      education: {
        name: 'Education & EdTech',
        weights: { keywords: 26, impact: 22, structure: 16, parseability: 14, seniority: 12, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          instructional_designer: {
            title: 'Instructional Designer / L&D Specialist',
            coreSkills: ['instructional design', 'curriculum development', 'e-learning', 'learning objectives', 'assessment design', 'storyboarding', 'adult learning', 'lms administration', 'facilitation', 'needs analysis'],
            tools: ['articulate storyline', 'rise 360', 'adobe captivate', 'camtasia', 'vyond', 'canvas', 'cornerstone', 'figma', 'scorm', 'xapi'],
            domainTerms: ['addie', 'sam', 'kirkpatrick', 'blooms taxonomy', 'microlearning', 'blended learning', 'completion rate', 'enablement'],
            differentiators: ['completion rate', 'learners', 'ramp time', 'satisfaction', 'courses', 'portfolio', 'roi'],
            requiredSections: ['experience', 'skills', 'portfolio', 'education'],
            standards: [
              'Include an e-learning portfolio link showcasing Storyline/Rise or curriculum samples.',
              'Cite frameworks (ADDIE, SAM, Kirkpatrick) and standards (SCORM, xAPI, WCAG) verbatim.',
              'Quantify learner scale, course completion rates (%), and employee ramp-time reductions.',
              'Highlight SME collaboration and measurable training ROI.'
            ]
          },
          educator: {
            title: 'Educator / University Lecturer',
            coreSkills: ['curriculum design', 'classroom instruction', 'student assessment', 'differentiated instruction', 'mentoring', 'academic advising', 'lesson planning', 'educational technology', 'research', 'collaboration'],
            tools: ['canvas', 'blackboard', 'google classroom', 'zoom', 'moodle', 'excel', 'latex', 'powerpoint'],
            domainTerms: ['pedagogy', 'learning outcomes', 'accreditation', 'syllabus', 'rubrics', 'stem', 'student retention', 'evaluation'],
            differentiators: ['students', 'pass rate', 'evaluation score', 'retention', 'courses taught', 'grant', 'published'],
            requiredSections: ['education', 'experience', 'skills', 'certifications'],
            standards: [
              'Include teaching credentials, licenses, or advanced degrees prominently in Education/Certifications.',
              'Quantify class sizes taught, student pass/retention gains, and course evaluation ratings.',
              'Highlight curriculum innovations, LMS fluency, and student mentoring outcomes.',
              'Include publications, grants, or committee leadership where relevant.'
            ]
          }
        }
      },
      ecommerce: {
        name: 'E-Commerce, Retail & Hospitality',
        weights: { keywords: 25, impact: 26, structure: 15, parseability: 14, seniority: 10, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          ecom_manager: {
            title: 'E-Commerce / Marketplace Manager',
            coreSkills: ['ecommerce', 'conversion rate optimization', 'merchandising', 'marketplace management', 'inventory planning', 'p&l', 'digital marketing', 'analytics', 'customer retention', 'pricing'],
            tools: ['shopify', 'shopify plus', 'amazon seller central', 'google analytics', 'klaviyo', 'excel', 'sql', 'meta ads', 'google ads', 'netsuite'],
            domainTerms: ['aov', 'gmv', 'roas', 'ltv', 'cart abandonment', 'sku', 'd2c', 'fba', 'omnichannel', 'cvr'],
            differentiators: ['gmv', 'aov', 'conversion rate', 'revenue', 'roas', 'skus', 'million', 'yoy growth'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Quantify GMV/revenue owned ($M), YoY growth (%), AOV lift, conversion rate (CVR), and ROAS.',
              'Name platforms verbatim (Shopify Plus, Amazon Seller Central/FBA, Magento, Klaviyo, GA4).',
              'Show full-funnel P&L ownership from site merchandising to retention and inventory turn.',
              'Highlight A/B testing on product pages, checkout flows, and email/SMS lifecycles.'
            ]
          },
          category_manager: {
            title: 'Merchandising & Category Manager',
            coreSkills: ['category management', 'assortment planning', 'pricing strategy', 'vendor negotiation', 'forecasting', 'margin optimization', 'inventory management', 'market analysis', 'p&l', 'promotions'],
            tools: ['excel', 'sap', 'oracle', 'tableau', 'power bi', 'sql', 'nielsen', 'iri', 'jba'],
            domainTerms: ['gross margin', 'sell-through', 'gmroi', 'open-to-buy', 'sku rationalization', 'planogram', 'private label', 'markdown'],
            differentiators: ['gross margin', 'revenue', 'sell-through', 'skus', 'million', 'vendors', 'inventory turn'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Quantify category P&L ($M), gross margin bps expansion, sell-through %, and inventory turns.',
              'Highlight vendor negotiations, private-label launches, and SKU rationalization impact.',
              'Include retail analytics tools (Nielsen/IRI, SAP, Tableau, advanced Excel).',
              'Demonstrate cross-functional alignment with Supply Chain, Marketing, and Finance.'
            ]
          }
        }
      },
      realestate: {
        name: 'Architecture, Real Estate & Construction',
        weights: { keywords: 26, impact: 22, structure: 16, parseability: 14, seniority: 12, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          architect_bim: {
            title: 'Architectural Designer / BIM Specialist',
            coreSkills: ['architectural design', 'bim', 'construction documents', '3d modeling', 'code compliance', 'space planning', 'rendering', 'clash detection', 'consultant coordination', 'sustainability'],
            tools: ['revit', 'autocad', 'rhino', 'grasshopper', 'navisworks', 'sketchup', 'lumion', 'enscape', 'bluebeam', 'photoshop'],
            domainTerms: ['leed', 'schematic design', 'design development', 'ca', 'rfi', 'submittals', 'ada', 'ibc', 'bim 360'],
            differentiators: ['sq ft', 'million', 'leed', 'aia', 'ncarb', 'portfolio', 'projects', 'permitted'],
            requiredSections: ['experience', 'skills', 'portfolio', 'education'],
            standards: [
              'Include a Portfolio URL and list licensure/credentials (AIA, NCARB, LEED AP/GA) clearly.',
              'Specify software mastery (Revit, AutoCAD, Rhino, Navisworks, Bluebeam) and project phases (SD, DD, CD, CA).',
              'Quantify project square footage, construction budgets ($M), and clash/RFI reductions.',
              'Keep the ATS resume clean and text-based; showcase renderings in your portfolio.'
            ]
          },
          construction_pm: {
            title: 'Construction Project Manager',
            coreSkills: ['project management', 'budgeting', 'scheduling', 'subcontractor management', 'cost control', 'safety compliance', 'change orders', 'rfis', 'estimating', 'client relations'],
            tools: ['procore', 'primavera p6', 'ms project', 'bluebeam', 'excel', 'planswift', 'autodesk construction cloud', 'sage 300'],
            domainTerms: ['osha 30', 'gmp', 'critical path', 'submittals', 'punch list', 'closeout', 'design-build', 'leed', 'safety record'],
            differentiators: ['million', 'under budget', 'ahead of schedule', 'osha', 'zero incidents', 'sq ft', 'pmp'],
            requiredSections: ['experience', 'certifications', 'skills', 'education'],
            standards: [
              'Quantify total project value ($M), schedule variance, budget savings, and safety record (zero lost-time incidents).',
              'List construction management platforms verbatim (Procore, Primavera P6, Bluebeam, MS Project).',
              'Include safety/industry credentials (OSHA 30, PMP, CCM, LEED AP).',
              'Detail subcontractor buyout, GMP/change-order negotiation, and owner closeout.'
            ]
          },
          cre_analyst: {
            title: 'Commercial Real Estate Analyst',
            coreSkills: ['underwriting', 'financial modeling', 'valuation', 'due diligence', 'market research', 'asset management', 'acquisitions', 'cash flow', 'lease analysis', 'capital markets'],
            tools: ['argus enterprise', 'excel', 'costar', 'yardi', 'powerpoint', 'tableau', 'sql', 'realpage'],
            domainTerms: ['noi', 'cap rate', 'irr', 'equity multiple', 'dscr', 'ltv', 'waterfall', 'pro forma', 'multifamily', 'industrial'],
            differentiators: ['million', 'billion', 'irr', 'noi', 'units', 'sq ft', 'closed', 'underwrote'],
            requiredSections: ['experience', 'education', 'skills'],
            standards: [
              'Specify ARGUS Enterprise and Excel waterfall/pro forma modeling expertise explicitly.',
              'Quantify deal volume underwritten/closed ($M/$B), asset classes, NOI growth, and portfolio size (units/sq ft).',
              'Use institutional CRE terminology (Cap Rate, IRR, Equity Multiple, DSCR, LTV).',
              'Keep formatting institutional, 1-page, and numerically dense.'
            ]
          }
        }
      },
      it_support: {
        name: 'IT Infrastructure & Technical Support',
        weights: { keywords: 28, impact: 22, structure: 16, parseability: 14, seniority: 10, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          sysadmin: {
            title: 'IT Systems Administrator',
            coreSkills: ['systems administration', 'active directory', 'identity management', 'networking', 'virtualization', 'endpoint management', 'patching', 'backup', 'security', 'automation'],
            tools: ['windows server', 'linux', 'okta', 'intune', 'jamf', 'vmware', 'azure ad', 'powershell', 'bash', 'aws', 'servicenow', 'jira'],
            domainTerms: ['sso', 'mfa', 'mdm', 'group policy', 'dns', 'dhcp', 'vpn', 'sla', 'uptime', 'zero-touch'],
            differentiators: ['uptime', '99.9%', 'endpoints', 'users', 'tickets', 'automated', 'migration', 'mttr'],
            requiredSections: ['experience', 'certifications', 'skills', 'education'],
            standards: [
              'Quantify environment scale (endpoints/users supported, uptime %, ticket resolution SLA, migration scope).',
              'Include IT certifications prominently (CompTIA Security+/Network+, AZ-104, AWS SysOps, Jamf).',
              'Highlight PowerShell/Bash automation that eliminated repetitive manual provisioning.',
              'Name IAM/MDM stacks verbatim (Okta, Entra ID/Azure AD, Intune, Jamf, VMware).'
            ]
          },
          tech_support: {
            title: 'Technical Support Engineer (Tier 2/3)',
            coreSkills: ['troubleshooting', 'root cause analysis', 'api', 'sql', 'log analysis', 'escalation management', 'customer communication', 'bug reproduction', 'documentation', 'sla'],
            tools: ['zendesk', 'jira', 'datadog', 'splunk', 'postman', 'sql', 'chrome devtools', 'linux', 'salesforce', 'intercom'],
            domainTerms: ['csat', 'first response time', 'mttr', 'kb articles', 'saas', 'sso', 'saml', 'webhooks', 'escalation'],
            differentiators: ['csat', '98%', 'sla', 'tickets', 'mttr', 'deflection', 'enterprise', 'escalations'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Quantify CSAT (e.g., 98.4%), SLA compliance, average resolution time, and monthly ticket volume.',
              'Demonstrate technical debugging depth (SQL queries, API logs, Datadog/Splunk, SSO/SAML).',
              'Highlight knowledge-base articles authored that deflected recurring support volume.',
              'Show cross-functional bug escalation and reproduction workflows with Engineering.'
            ]
          },
          network_eng: {
            title: 'Network Engineer',
            coreSkills: ['routing', 'switching', 'firewalls', 'network security', 'wan', 'lan', 'wireless', 'troubleshooting', 'load balancing', 'automation'],
            tools: ['cisco', 'juniper', 'palo alto', 'fortinet', 'wireshark', 'bgp', 'ospf', 'vlan', 'python', 'ansible', 'solarwinds', 'aws'],
            domainTerms: ['sd-wan', 'mpls', 'vpn', 'ipsec', 'nat', 'acl', 'high availability', 'noc', 'packet loss', 'latency'],
            differentiators: ['ccna', 'ccnp', 'uptime', '99.99%', 'sites', 'latency', 'downtime', 'migration'],
            requiredSections: ['experience', 'certifications', 'skills', 'education'],
            standards: [
              'Display networking certifications prominently (CCNA, CCNP, CCIE, PCNSA, JNCIA).',
              'Name routing protocols (BGP, OSPF), firewall vendors (Palo Alto, Cisco, Fortinet), and SD-WAN stacks.',
              'Quantify network scale (sites/data centers, uptime %, latency/packet-loss reduction, zero-downtime cuts).',
              'Highlight Python/Ansible network automation and packet-level troubleshooting.'
            ]
          }
        }
      }
    });

    // Update badge to show total coverage & active domain weights
    const _baseUpdateRolePreview = updateRolePreview;
    updateRolePreview = function() {
      _baseUpdateRolePreview();
      const d = DOMAIN_TAXONOMY[state.domain];
      const badge = document.getElementById('roleWeightBadge');
      if (badge && d) {
        badge.textContent = `KW ${d.weights.keywords}% • Impact ${d.weights.impact}%`;
      }
    };

    // =========================================================================
    // 14. DEEP CYBERSECURITY, COMPUTER SCIENCE & IT EXPANSION (+24 ROLES -> 80)
    // =========================================================================
    DOMAIN_TAXONOMY.cybersecurity_domain = {
      name: 'Cybersecurity & Information Security',
      weights: { keywords: 30, impact: 20, structure: 16, parseability: 14, seniority: 10, differentiators: 10 },
      requiredLinks: ['linkedin'],
      roles: {
        soc_analyst: {
          title: 'SOC Analyst (Tier 1 / 2 / 3)',
          coreSkills: ['siem', 'incident triage', 'threat detection', 'log analysis', 'edr', 'phishing analysis', 'alert correlation', 'incident response', 'network monitoring', 'soar'],
          tools: ['splunk', 'microsoft sentinel', 'qradar', 'crowdstrike', 'wireshark', 'virustotal', 'python', 'kql', 'spl', 'servicenow', 'cortex xsoar'],
          domainTerms: ['mitre att&ck', 'mttd', 'mttr', 'ioc', 'playbooks', 'false positives', 'escalation', 'kill chain', 'tcp/ip', 'dns'],
          differentiators: ['mttr', 'mttd', 'false positives', 'alerts', 'playbooks', 'security+', 'cysa+', 'btl1', 'gcih'],
          requiredSections: ['experience', 'certifications', 'skills', 'education'],
          standards: [
            'Highlight SOC certifications prominently (CompTIA Security+, CySA+, BTL1, Splunk, GCIH).',
            'Quantify triage volume, MTTD/MTTR reductions, false-positive tuning (%), and SOAR playbooks built.',
            'List SIEM query languages (SPL, KQL) and EDR/SOAR tools verbatim.',
            'Reference MITRE ATT&CK mapping and escalation/containment outcomes.'
          ]
        },
        pentester: {
          title: 'Penetration Tester / Red Teamer',
          coreSkills: ['penetration testing', 'vulnerability assessment', 'web application security', 'network exploitation', 'active directory', 'red teaming', 'privilege escalation', 'threat emulation', 'remediation reporting', 'social engineering'],
          tools: ['burp suite', 'metasploit', 'nmap', 'cobalt strike', 'bloodhound', 'kali linux', 'python', 'bash', 'nuclei', 'ffuf', 'wireshark', 'ghidra'],
          domainTerms: ['owasp', 'cve', 'cvss', 'lateral movement', 'kerberoasting', 'c2', 'xss', 'sqli', 'ssrf', 'zero-day', 'bug bounty'],
          differentiators: ['oscp', 'crto', 'pnpt', 'cve', 'critical findings', 'bug bounty', 'red team', 'engagements'],
          requiredSections: ['experience', 'certifications', 'skills', 'projects'],
          standards: [
            'Place offensive certifications prominently (OSCP, OSEP, CRTO, PNPT, GPEN, eWPTX).',
            'Quantify engagements delivered, critical/high vulnerabilities uncovered, CVEs published, or bug bounty rank.',
            'Specify scope (Web App, API, Cloud, Internal AD, Mobile) and custom exploit/tooling scripts.',
            'Link GitHub security tools, write-ups, or HackTheBox/CVE disclosures where public.'
          ]
        },
        cloud_sec: {
          title: 'Cloud Security Engineer',
          coreSkills: ['cloud security', 'iam', 'cspm', 'infrastructure as code', 'container security', 'network security', 'zero trust', 'key management', 'threat detection', 'compliance'],
          tools: ['aws', 'azure', 'gcp', 'wiz', 'prisma cloud', 'terraform', 'kubernetes', 'docker', 'python', 'cloudtrail', 'guardduty', 'opa', 'vault'],
          domainTerms: ['least privilege', 'cis benchmarks', 'soc2', 'kms', 'waf', 'vpc', 'devsecops', 'workload protection', 'shift-left', 'sbom'],
          differentiators: ['misconfigurations', 'cspm', 'iam', 'aws security', 'ccsp', 'cks', 'zero trust', 'remediated'],
          requiredSections: ['experience', 'certifications', 'skills', 'education'],
          standards: [
            'Highlight cloud security credentials (AWS Security Specialty, CCSP, CKS, Azure AZ-500).',
            'Quantify misconfigurations eliminated, IAM least-privilege policies enforced, and accounts secured.',
            'Name CSPM/CNAPP platforms (Wiz, Prisma Cloud, Lacework) and IaC policy-as-code (OPA, Checkov, Terraform).',
            'Demonstrate Kubernetes/container hardening and automated guardrails in CI/CD.'
          ]
        },
        dfir: {
          title: 'Incident Response & Forensics (DFIR)',
          coreSkills: ['incident response', 'digital forensics', 'malware analysis', 'threat hunting', 'memory forensics', 'disk forensics', 'containment', 'eradication', 'root cause analysis', 'timeline analysis'],
          tools: ['velociraptor', 'volatility', 'autopsy', 'kape', 'crowdstrike', 'splunk', 'wireshark', 'yara', 'python', 'powershell', 'ghidra', 'ida pro'],
          domainTerms: ['ransomware', 'apt', 'mitre att&ck', 'chain of custody', 'ioc', 'postmortem', 'tabletop exercise', 'edr', 'siem'],
          differentiators: ['gcfa', 'gcih', 'grem', 'ransomware', 'containment', 'mttr', 'incidents', 'yara'],
          requiredSections: ['experience', 'certifications', 'skills', 'education'],
          standards: [
            'List SANS/GIAC or DFIR credentials prominently (GCFA, GCIH, GREM, EnCE).',
            'Quantify major incidents contained, dwell-time/MTTR reductions, and custom YARA/Sigma rules deployed.',
            'Name forensic acquisition & analysis tools verbatim (Velociraptor, Volatility, KAPE, Autopsy).',
            'Highlight executive incident command, legal/PR coordination, and post-incident hardening.'
          ]
        },
        sec_architect: {
          title: 'Security Architect',
          coreSkills: ['security architecture', 'zero trust', 'threat modeling', 'cryptography', 'network segmentation', 'cloud security', 'identity architecture', 'risk management', 'enterprise architecture', 'governance'],
          tools: ['aws', 'azure', 'gcp', 'terraform', 'kubernetes', 'okta', 'palo alto', 'cloudflare', 'vault', 'siem'],
          domainTerms: ['sabsa', 'togaf', 'nist', 'iso 27001', 'pki', 'mtls', 'microsegmentation', 'defense in depth', 'sd-wan', 'soc2'],
          differentiators: ['cissp', 'issap', 'ccsp', 'enterprise', 'zero trust', 'architecture', 'ciso', 'board'],
          requiredSections: ['experience', 'certifications', 'skills', 'education'],
          standards: [
            'Display senior architecture credentials (CISSP, CISSP-ISSAP, CCSP, SABSA).',
            'Show enterprise-wide security reference architectures, threat models, and Zero Trust roadmaps.',
            'Quantify risk posture improvements, security review velocity, and multi-cloud governance scale.',
            'Demonstrate CISO/executive advisory and cross-engineering design authority.'
          ]
        },
        cti_analyst: {
          title: 'Threat Intelligence Analyst (CTI)',
          coreSkills: ['threat intelligence', 'osint', 'threat hunting', 'malware tracking', 'actor profiling', 'diamond model', 'report writing', 'ioc management', 'vulnerability intelligence', 'briefings'],
          tools: ['recorded future', 'misp', 'opencti', 'virustotal', 'shodan', 'maltego', 'splunk', 'python', 'yara', 'sigma'],
          domainTerms: ['mitre att&ck', 'stix', 'taxii', 'apt', 'ttps', 'dark web', 'cyber kill chain', 'tlp', 'strategic intelligence'],
          differentiators: ['gcti', 'apt', 'ttps', 'briefings', 'yara', 'threat actors', 'detections', 'published'],
          requiredSections: ['experience', 'certifications', 'skills', 'education'],
          standards: [
            'Cite CTI frameworks verbatim (MITRE ATT&CK, Diamond Model, STIX/TAXII, Cyber Kill Chain).',
            'Quantify intelligence-driven detections shipped, threat briefs delivered to leadership, and proactive blocks.',
            'List TIP & OSINT tools (MISP, OpenCTI, Recorded Future, VirusTotal, Shodan).',
            'Include GCTI or related threat intelligence credentials/publications.'
          ]
        },
        grc_analyst: {
          title: 'Cybersecurity GRC Analyst',
          coreSkills: ['governance', 'risk assessment', 'compliance', 'security audits', 'vendor risk management', 'policy development', 'control testing', 'business continuity', 'gap analysis', 'remediation tracking'],
          tools: ['vanta', 'drata', 'onetrust', 'archer', 'servicenow', 'jira', 'excel', 'confluence', 'aws'],
          domainTerms: ['soc2', 'iso 27001', 'nist csf', 'nist 800-53', 'pci-dss', 'fedramp', 'hipaa', 'gdpr', 'sox', 'poam'],
          differentiators: ['cisa', 'crisc', 'cism', 'zero findings', 'soc2', 'iso 27001', 'fedramp', 'vendors'],
          requiredSections: ['experience', 'certifications', 'skills', 'education'],
          standards: [
            'Highlight GRC certifications prominently (CISA, CRISC, CISM, ISO 27001 Lead Auditor).',
            'Specify exact frameworks audited/achieved (SOC 2 Type II, ISO 27001, FedRAMP, PCI-DSS, NIST 800-53).',
            'Quantify audit pass rates (zero non-conformities), vendor reviews automated, and enterprise deals unblocked.',
            'List GRC automation platforms verbatim (Vanta, Drata, Archer, ServiceNow GRC).'
          ]
        },
        devsecops: {
          title: 'DevSecOps Engineer',
          coreSkills: ['devsecops', 'ci/cd', 'sast', 'dast', 'sca', 'container security', 'secrets management', 'infrastructure as code', 'automation', 'vulnerability management'],
          tools: ['github actions', 'gitlab ci', 'snyk', 'semgrep', 'sonarqube', 'trivy', 'hashicorp vault', 'docker', 'kubernetes', 'terraform', 'python', 'aws'],
          domainTerms: ['shift-left', 'sbom', 'slsa', 'supply chain security', 'image signing', 'cosign', 'opa', 'policy as code', 'mttr'],
          differentiators: ['shift-left', 'vulnerabilities', 'sbom', 'pipelines', 'automated', 'mttr', 'zero-day', 'ci/cd'],
          requiredSections: ['experience', 'skills', 'certifications', 'education'],
          standards: [
            'Quantify security gate coverage across repos, vulnerability MTTR reductions, and developer friction cut.',
            'Specify AppSec/pipeline tools (Snyk, Semgrep, Trivy, SonarQube, Vault, OPA, Cosign).',
            'Show software supply chain security (SBOM, SLSA, signed containers) and IaC scanning.',
            'Demonstrate hands-on coding (Python/Go/Bash) and CI/CD automation.'
          ]
        },
        iam_engineer: {
          title: 'IAM (Identity & Access) Engineer',
          coreSkills: ['iam', 'sso', 'mfa', 'privileged access management', 'directory services', 'lifecycle management', 'rbac', 'federation', 'access reviews', 'automation'],
          tools: ['okta', 'sailpoint', 'cyberark', 'entra id', 'active directory', 'ping identity', 'saviynt', 'powershell', 'python', 'terraform', 'aws iam'],
          domainTerms: ['saml', 'oidc', 'oauth 2.0', 'scim', 'pam', 'zero standing privileges', 'sox', 'least privilege', 'jit access'],
          differentiators: ['identities', 'apps integrated', 'sso', 'automated', 'sox', 'pam', 'onboarding time'],
          requiredSections: ['experience', 'certifications', 'skills', 'education'],
          standards: [
            'Quantify workforce/customer identities managed, apps onboarded to SSO/SCIM, and provisioning time cut.',
            'Name federation protocols (SAML 2.0, OIDC, OAuth 2.0, SCIM) and stacks (Okta, SailPoint, CyberArk, Entra ID).',
            'Highlight SOX/SOC2 access-review automation and Zero Standing Privileges (PAM/JIT).',
            'Include IAM certifications (Okta Certified, SailPoint, CyberArk Defender, CISSP).'
          ]
        }
      }
    };

    // Expand Computer Science & Software Engineering (+9 roles)
    Object.assign(DOMAIN_TAXONOMY.software.roles, {
      systems_kernel: {
        title: 'Systems / Kernel / OS Engineer',
        coreSkills: ['systems programming', 'operating systems', 'linux kernel', 'concurrency', 'memory management', 'networking', 'performance optimization', 'debugging', 'profiling', 'posix'],
        tools: ['c', 'c++', 'rust', 'linux', 'ebpf', 'gdb', 'perf', 'valgrind', 'strace', 'cmake', 'git', 'assembly'],
        domainTerms: ['lock-free', 'multithreading', 'virtual memory', 'syscalls', 'device drivers', 'tcp/ip', 'zero-copy', 'cache locality', 'numa'],
        differentiators: ['latency', 'microseconds', 'throughput', 'cpu', 'memory', 'kernel', 'ebpf', 'open-source'],
        requiredSections: ['experience', 'skills', 'projects', 'education'],
        standards: [
          'Quantify low-level performance gains (microsecond latency cuts, CPU/memory overhead saved, throughput).',
          'Highlight C/C++/Rust mastery, Linux kernel/eBPF, concurrency primitives, and profiling tools (perf, gdb).',
          'Include GitHub, kernel patches, or systems project links.',
          'Show deep understanding of hardware/OS interactions (NUMA, cache lines, zero-copy I/O).'
        ]
      },
      distributed_sys: {
        title: 'Distributed Systems Engineer',
        coreSkills: ['distributed systems', 'consensus', 'fault tolerance', 'replication', 'sharding', 'high availability', 'concurrency', 'rpc', 'messaging', 'scalability'],
        tools: ['go', 'rust', 'c++', 'java', 'kafka', 'grpc', 'protobuf', 'kubernetes', 'etcd', 'redis', 'cassandra', 'prometheus'],
        domainTerms: ['raft', 'paxos', 'cap theorem', 'eventual consistency', 'idempotency', 'backpressure', 'p99', 'tail latency', 'service mesh'],
        differentiators: ['qps', 'rps', 'p99', '99.99%', 'nodes', 'petabytes', 'throughput', 'zero-downtime'],
        requiredSections: ['experience', 'skills', 'projects', 'education'],
        standards: [
          'Quantify cluster scale (nodes, QPS/RPS, p99 tail latency, 99.99% availability, PB stored).',
          'Demonstrate distributed fundamentals (consensus, sharding, replication, backpressure, idempotency).',
          'Specify systems languages (Go, Rust, C++, Java) and RPC/streaming stacks (gRPC, Kafka).',
          'Highlight production incident resilience, chaos testing, and multi-region failover.'
        ]
      },
      platform_eng: {
        title: 'Platform / Infrastructure Engineer',
        coreSkills: ['platform engineering', 'internal developer platform', 'kubernetes', 'infrastructure as code', 'ci/cd', 'observability', 'automation', 'developer experience', 'cloud', 'networking'],
        tools: ['kubernetes', 'terraform', 'go', 'python', 'backstage', 'argocd', 'helm', 'docker', 'aws', 'gcp', 'github actions', 'datadog'],
        domainTerms: ['gitops', 'golden paths', 'self-service', 'dora metrics', 'deployment frequency', 'service mesh', 'istio', 'multi-tenant'],
        differentiators: ['deploy time', 'developers supported', 'dora', 'cloud spend', 'self-service', 'uptime', 'velocity'],
        requiredSections: ['experience', 'skills', 'education'],
        standards: [
          'Quantify developer productivity ROI (onboarding/deploy time cut, engineers supported, DORA metrics).',
          'Name GitOps & IDP tooling verbatim (Kubernetes, ArgoCD, Backstage, Terraform, Helm).',
          'Highlight custom Kubernetes operators/controllers or Go/Python automation.',
          'Show FinOps cloud efficiency alongside high platform reliability.'
        ]
      },
      compiler_pl: {
        title: 'Compiler & Languages Engineer',
        coreSkills: ['compilers', 'program analysis', 'code generation', 'optimization passes', 'parsing', 'type systems', 'runtime systems', 'static analysis', 'garbage collection', 'jit'],
        tools: ['c++', 'rust', 'llvm', 'mlir', 'clang', 'gcc', 'python', 'webassembly', 'gdb', 'cmake', 'git'],
        domainTerms: ['ast', 'ssa', 'ir', 'register allocation', 'vectorization', 'simd', 'gpu codegen', 'linker', 'bytecode', 'formal verification'],
        differentiators: ['speedup', 'compile time', 'binary size', 'llvm', 'mlir', 'benchmark', 'published', 'open-source'],
        requiredSections: ['experience', 'skills', 'projects', 'education'],
        standards: [
          'Quantify compiler wins (execution speedup %, compile-time reduction, binary/memory footprint cut).',
          'Specify compiler infrastructure (LLVM, MLIR, Clang, GCC, JVM/V8) and IR/optimization passes authored.',
          'Include GitHub contributions, upstream patches, or PL/compiler publications.',
          'Highlight C++/Rust depth and hardware target knowledge (x86, ARM, GPU/TPU).'
        ]
      },
      graphics_game: {
        title: 'Computer Graphics & Game Engine Eng.',
        coreSkills: ['computer graphics', 'rendering', 'shaders', '3d math', 'game engine', 'physics', 'optimization', 'memory management', 'gpu programming', 'tooling'],
        tools: ['c++', 'vulkan', 'directx 12', 'opengl', 'metal', 'hlsl', 'glsl', 'unreal engine', 'unity', 'renderdoc', 'cuda', 'git'],
        domainTerms: ['ray tracing', 'pbr', 'frame pacing', 'draw calls', 'lod', 'compute shaders', 'ecs', 'spatial partitioning', '60fps'],
        differentiators: ['fps', 'frame time', 'ms', 'shipped title', 'gpu', 'draw calls', 'vulkan', 'unreal'],
        requiredSections: ['experience', 'projects', 'skills', 'portfolio'],
        standards: [
          'Quantify rendering performance (frame-time ms cut, 60/120fps targets hit, VRAM saved, draw-call reduction).',
          'List graphics APIs (Vulkan, DX12, Metal, OpenGL), shader languages (HLSL/GLSL), and profiling (RenderDoc, Nsight).',
          'Include a GitHub repo, demo reel, or shipped titles list.',
          'Demonstrate strong C++ and linear algebra / real-time rendering architecture.'
        ]
      },
      cv_robotics: {
        title: 'Computer Vision & Robotics Engineer',
        coreSkills: ['computer vision', 'robotics', 'slam', 'perception', 'sensor fusion', 'deep learning', 'motion planning', 'control systems', 'object detection', 'calibration'],
        tools: ['c++', 'python', 'pytorch', 'opencv', 'ros2', 'cuda', 'tensorrt', 'onnx', 'eigen', 'pcl', 'gazebo', 'linux'],
        domainTerms: ['lidar', 'kalman filter', 'point cloud', '3d reconstruction', 'edge inference', 'kinematics', 'real-time', 'fps', 'embedded'],
        differentiators: ['map', 'fps', 'latency', 'edge', 'real-time', 'autonomous', 'published', 'patent'],
        requiredSections: ['experience', 'projects', 'skills', 'education'],
        standards: [
          'Quantify perception accuracy (mAP, IoU, localization error in cm) and real-time edge inference speed (FPS/ms).',
          'Specify C++/Python, ROS2, OpenCV, PyTorch, and GPU acceleration (CUDA/TensorRT).',
          'Include GitHub repos, robotics demo videos, or conference papers (CVPR, ICRA, IROS).',
          'Highlight hardware-in-the-loop testing and real-world sensor calibration.'
        ]
      },
      db_internals: {
        title: 'Database Internals / Storage Engineer',
        coreSkills: ['database internals', 'storage engines', 'query optimization', 'indexing', 'concurrency control', 'transactions', 'distributed storage', 'caching', 'recovery', 'systems programming'],
        tools: ['c++', 'rust', 'go', 'c', 'rocksdb', 'postgresql', 'sqlite', 'linux', 'ebpf', 'perf', 'git'],
        domainTerms: ['lsm-tree', 'b+ tree', 'mvcc', 'wal', 'compaction', 'acid', 'vectorized execution', 'columnar', 'parquet', 'io_uring'],
        differentiators: ['iops', 'throughput', 'p99', 'compression', 'query latency', 'tb', 'pb', 'benchmark'],
        requiredSections: ['experience', 'skills', 'projects', 'education'],
        standards: [
          'Quantify storage/query benchmarks (IOPS, compression ratio, p99 read/write latency, query speedup).',
          'Reference internals verbatim (LSM-trees, B+ trees, MVCC, WAL, vectorized execution, io_uring).',
          'Demonstrate C++/Rust/Go systems rigor and correctness testing (Jepsen, fuzzing).',
          'Link open-source database contributions or technical design blogs.'
        ]
      },
      blockchain_web3: {
        title: 'Blockchain / Smart Contract Engineer',
        coreSkills: ['smart contracts', 'solidity', 'blockchain', 'security auditing', 'gas optimization', 'cryptography', 'defi', 'protocol design', 'testing', 'web3'],
        tools: ['solidity', 'rust', 'foundry', 'hardhat', 'ethers.js', 'wagmi', 'typescript', 'slither', 'git', 'ipfs'],
        domainTerms: ['evm', 'erc-20', 'erc-721', 'zero-knowledge', 'zk-snarks', 'l2', 'rollups', 'fuzzing', 'formal verification', 'tvl'],
        differentiators: ['tvl', 'gas saved', 'audited', 'mainnet', 'zero exploits', 'protocol', 'github'],
        requiredSections: ['experience', 'projects', 'skills', 'education'],
        standards: [
          'Quantify mainnet TVL secured, gas cost reductions (%), and audit outcomes (zero critical exploits).',
          'Include GitHub repositories, verified contract addresses, or audit/CTF contest placements.',
          'List security testing stacks (Foundry fuzzing, Slither, invariant testing, formal verification).',
          'Specify chain ecosystems (EVM/Solidity, Solana/Rust, ZK/L2 rollups).'
        ]
      },
      cs_algorithms: {
        title: 'Algorithms & CS Research Engineer',
        coreSkills: ['algorithms', 'data structures', 'optimization', 'mathematical modeling', 'complexity analysis', 'simulation', 'graph algorithms', 'numerical methods', 'benchmarking', 'software engineering'],
        tools: ['c++', 'python', 'rust', 'matlab', 'gurobi', 'ortools', 'numpy', 'linux', 'latex', 'git'],
        domainTerms: ['np-hard', 'heuristics', 'dynamic programming', 'linear programming', 'combinatorial optimization', 'monte carlo', 'asymptotic', 'parallelism'],
        differentiators: ['speedup', 'runtime', 'optimal', 'published', 'patent', 'icpc', 'benchmark', 'million'],
        requiredSections: ['education', 'experience', 'projects', 'skills'],
        standards: [
          'Quantify algorithmic speedups (e.g., O(n^2) to O(n log n), 15x runtime cut, solution optimality gap).',
          'Highlight production C++/Python/Rust implementations alongside theoretical rigor.',
          'Include publications, patents, or competitive programming/research honors if relevant.',
          'Show measurable downstream system or cost impact of algorithmic improvements.'
        ]
      }
    });

    // Expand IT Infrastructure & Technical Support (+6 roles)
    Object.assign(DOMAIN_TAXONOMY.it_support.roles, {
      dba: {
        title: 'Database Administrator (DBA)',
        coreSkills: ['database administration', 'performance tuning', 'backup and recovery', 'high availability', 'replication', 'sql', 'security', 'capacity planning', 'migrations', 'automation'],
        tools: ['postgresql', 'oracle', 'sql server', 'mysql', 'aws rds', 'aurora', 'terraform', 'python', 'bash', 'powershell', 'datadog', 'pgbouncer'],
        domainTerms: ['rto', 'rpo', 'failover', 'indexing', 'query plans', 'partitioning', 'acid', 'patching', 'zero-downtime', 'encryption'],
        differentiators: ['uptime', '99.99%', 'query time', 'tb', 'rto', 'rpo', 'migration', 'cost savings'],
        requiredSections: ['experience', 'skills', 'certifications', 'education'],
        standards: [
          'Quantify database fleet scale (TB managed, instances, 99.99% uptime, query latency cuts, RTO/RPO).',
          'List RDBMS engines (PostgreSQL, Oracle, SQL Server, MySQL) and cloud managed DBs (RDS/Aurora).',
          'Highlight zero-downtime migrations, automated failover drills, and indexing/query-plan tuning.',
          'Include vendor DB certifications (AWS Database Specialty, Oracle OCP, Microsoft DP-300).'
        ]
      },
      cloud_virt: {
        title: 'Cloud & Virtualization Engineer',
        coreSkills: ['virtualization', 'hybrid cloud', 'storage', 'disaster recovery', 'networking', 'migrations', 'automation', 'capacity planning', 'patching', 'security'],
        tools: ['vmware', 'hyper-v', 'nutanix', 'aws', 'azure', 'veeam', 'terraform', 'ansible', 'powershell', 'linux', 'windows server'],
        domainTerms: ['vsphere', 'esxi', 'vcenter', 'san', 'nas', 'rto', 'rpo', 'high availability', 'vdi', 'finops'],
        differentiators: ['vms', 'uptime', 'rto', 'migration', 'cost reduction', 'clusters', 'vcp', 'az-104'],
        requiredSections: ['experience', 'certifications', 'skills', 'education'],
        standards: [
          'Quantify cluster scale (hosts/VMs managed, uptime %, DR failover times, hardware/cloud spend saved).',
          'Include virtualization & cloud credentials (VMware VCP, AZ-104/305, AWS SysOps/SAA).',
          'Detail storage (SAN/NAS), backup/DR (Veeam), and PowerShell/Terraform/Ansible automation.',
          'Show on-prem to cloud migration leadership with zero data loss.'
        ]
      },
      helpdesk_it: {
        title: 'IT Help Desk / Desktop Support Specialist',
        coreSkills: ['technical troubleshooting', 'active directory', 'ticketing', 'hardware support', 'os imaging', 'onboarding', 'endpoint management', 'networking', 'customer service', 'documentation'],
        tools: ['servicenow', 'jira service management', 'microsoft 365', 'intune', 'jamf', 'active directory', 'entra id', 'windows', 'macos', 'powershell'],
        domainTerms: ['sla', 'first contact resolution', 'csat', 'mdm', 'vpn', 'sso', 'mfa', 'kb articles', 'itil', 'asset management'],
        differentiators: ['csat', 'fcr', 'sla', 'tickets', 'a+', 'network+', 'security+', 'users supported'],
        requiredSections: ['experience', 'certifications', 'skills', 'education'],
        standards: [
          'Quantify ticket volume (e.g., 45+ tickets/week), First Contact Resolution (FCR %), CSAT, and SLA hit rate.',
          'List foundational IT certifications prominently (CompTIA A+, Network+, Security+, Microsoft MS-900).',
          'Name MDM/ITSM stacks verbatim (ServiceNow, Intune, Jamf, M365, Active Directory).',
          'Highlight PowerShell scripts or KB documentation created to cut recurring tickets.'
        ]
      },
      erp_admin: {
        title: 'Enterprise ERP / Salesforce / SAP Admin',
        coreSkills: ['system administration', 'configuration', 'workflow automation', 'data migration', 'user permissions', 'reporting', 'integrations', 'uat', 'change management', 'stakeholder training'],
        tools: ['salesforce', 'sap', 'workday', 'netsuite', 'oracle', 'apex', 'sql', 'excel', 'jira', 'mulesoft', 'zapier'],
        domainTerms: ['rbac', 'sox', 'sandbox', 'release management', 'crm', 'erp', 'sla', 'data hygiene', 'validation rules'],
        differentiators: ['users', 'automated', 'hours saved', 'certified', 'adoption', 'migration', 'data accuracy'],
        requiredSections: ['experience', 'certifications', 'skills', 'education'],
        standards: [
          'Display platform certifications prominently (Salesforce Certified Administrator, SAP, Workday Pro).',
          'Quantify user base supported, manual hours eliminated via Flows/automation, and data-quality gains.',
          'Highlight sandbox-to-production release governance, SOX/RBAC controls, and integrations.',
          'Show business-stakeholder partnership and end-user adoption metrics.'
        ]
      },
      it_service_mgr: {
        title: 'IT Service Delivery / ITIL Manager',
        coreSkills: ['itil', 'service delivery', 'incident management', 'problem management', 'change management', 'sla governance', 'vendor management', 'budgeting', 'stakeholder management', 'continuous improvement'],
        tools: ['servicenow', 'jira service management', 'pagerduty', 'excel', 'power bi', 'tableau', 'confluence', 'ms project'],
        domainTerms: ['cab', 'cmdb', 'mttr', 'ola', 'major incident', 'post-incident review', 'csi', 'csat', 'disaster recovery'],
        differentiators: ['sla', 'mttr', 'csat', 'budget', 'vendors', 'itil v4', 'pmp', 'p1 incidents'],
        requiredSections: ['experience', 'certifications', 'skills', 'education'],
        standards: [
          'Highlight ITIL v4, PMP, or ServiceNow certifications prominently.',
          'Quantify SLA adherence (%), P1 incident MTTR reductions, CSAT improvements, and IT budget/vendors managed.',
          'Demonstrate Change Advisory Board (CAB) governance, CMDB hygiene, and problem-management root-cause cuts.',
          'Show executive reporting and cross-regional service delivery ownership.'
        ]
      },
      sre_obs: {
        title: 'SRE / Observability Engineer',
        coreSkills: ['site reliability', 'observability', 'incident response', 'slo', 'automation', 'distributed tracing', 'alerting', 'capacity planning', 'chaos engineering', 'linux'],
        tools: ['datadog', 'prometheus', 'grafana', 'opentelemetry', 'pagerduty', 'kubernetes', 'terraform', 'python', 'go', 'aws', 'elk'],
        domainTerms: ['sli', 'error budget', 'mttr', 'mttd', 'toil reduction', 'blameless postmortem', 'on-call', 'alert fatigue', 'p99'],
        differentiators: ['99.99%', 'mttr', 'alert noise', 'toil', 'slo', 'uptime', 'cost savings'],
        requiredSections: ['experience', 'skills', 'education'],
        standards: [
          'Quantify reliability metrics (SLO adherence, MTTR drop, alert-fatigue/page volume cut %, toil hours automated).',
          'Name observability stacks verbatim (OpenTelemetry, Datadog, Prometheus, Grafana, ELK, PagerDuty).',
          'Highlight blameless postmortems, error-budget policies, and Go/Python reliability automation.',
          'Show telemetry cost optimization alongside faster incident diagnostics.'
        ]
      }
    });

    // Quick Search initialized once after full taxonomy load in Section 17 (#1)

    // =========================================================================
    // 15. GITHUB PAGES PRODUCTION UPGRADES + FULL DARK MODE + EXTRA DIAGNOSTICS
    // =========================================================================
    Object.assign(SAMPLE_RESUMES, {
      soc_mid: {
        domain: 'cybersecurity_domain', role: 'soc_analyst', level: 'mid', fileName: 'rohan_mehta_soc_analyst.pdf',
        text: `ROHAN MEHTA
Austin, TX | rohan.mehta@email.com | (512) 555-0184 | linkedin.com/in/rohanmehta-sec

PROFESSIONAL SUMMARY
SOC Analyst (Tier 2) with 4 years of hands-on SIEM monitoring, incident triage, EDR threat hunting, and SOAR playbook engineering across hybrid cloud and enterprise endpoints.

WORK EXPERIENCE
SOC Analyst II — SentinelGrid Security (Feb 2023 – Present)
- Triaged 65+ daily SIEM alerts across Splunk and Microsoft Sentinel, reducing Mean Time to Respond (MTTR) by 34% (48 min to 31 min) via custom SPL correlation rules.
- Engineered 14 automated Cortex XSOAR phishing and IOC enrichment playbooks, cutting Tier-1 false-positive escalations by 41% across 12,000 endpoints.
- Led containment of 3 credential-harvesting and lateral-movement incidents mapped to MITRE ATT&CK using CrowdStrike Falcon EDR and Wireshark packet captures.
- Authored 22 incident response runbooks and mentored 4 junior analysts during 24/7 shift rotations.

Junior Security Analyst — CloudShield MSP (Jun 2021 – Jan 2023)
- Monitored QRadar SIEM logs and DNS/firewall telemetry for 18 enterprise SMB clients, maintaining 99.2% SLA compliance.
- Investigated suspicious PowerShell execution and phishing campaigns using VirusTotal and Python triage scripts.

CERTIFICATIONS
CompTIA Security+ | CompTIA CySA+ | Blue Team Level 1 (BTL1)

EDUCATION
B.S. in Information Security, University of Texas at Dallas — 2021

SKILLS
SIEM & SOAR: Splunk (SPL), Microsoft Sentinel (KQL), QRadar, Cortex XSOAR
Security & Forensics: CrowdStrike Falcon EDR, Wireshark, MITRE ATT&CK, Phishing Analysis, Incident Triage, TCP/IP, Python`
      },
      backend_sr: {
        domain: 'software', role: 'distributed_sys', level: 'senior', fileName: 'elena_vance_distributed_systems.pdf',
        text: `ELENA VANCE
New York, NY | elena.vance@email.com | (212) 555-0177 | linkedin.com/in/elenavance-eng | github.com/evance-sys

SUMMARY
Senior Distributed Systems Engineer with 7 years of experience architecting high-throughput Go and Rust services, event-driven Kafka pipelines, and multi-region Kubernetes platforms serving 40K+ QPS.

EXPERIENCE
Senior Distributed Systems Engineer — LatticePay (Apr 2022 – Present)
- Architected a fault-tolerant ledger replication service in Go and gRPC handling 42,000 QPS across 3 AWS regions at 99.99% availability and 18ms p99 tail latency.
- Redesigned Kafka partitioning and backpressure controls over 1.4B daily events, eliminating consumer lag spikes and cutting cluster compute spend by $380K/year.
- Implemented idempotent payment workflows with PostgreSQL, Redis, and Raft-backed etcd coordination, reducing duplicate settlement incidents to zero.
- Mentored 5 engineers on load testing, chaos drills, and production observability using Prometheus and OpenTelemetry.

Software Engineer II — StreamCore Labs (Jul 2019 – Mar 2022)
- Built a low-latency Rust ingestion proxy replacing legacy Java services, cutting p99 latency by 56% and reducing pod memory usage by 48%.
- Engineered automated zero-downtime Kubernetes rollouts and Terraform infrastructure across 28 microservices.

PROJECTS
- raft-kv-rs (github.com/evance-sys/raft-kv-rs): Fault-tolerant key-value store in Rust implementing Raft leader election and log compaction.

EDUCATION
M.S. in Computer Science, Cornell University — 2019

SKILLS
Languages: Go, Rust, C++, Python, SQL
Distributed & Cloud: Kafka, gRPC, Protobuf, Kubernetes, Docker, etcd, Redis, PostgreSQL, AWS, Terraform, Prometheus`
      }
    });

    // Enhanced Theme System (Full Dark Mode + OS Auto-Detect + Chart & SVG Sync)
    let themeTransitionTimer = null;
    applyTheme = function(theme, animate = false) {
      if (animate) {
        document.documentElement.classList.add('theme-transitioning');
        clearTimeout(themeTransitionTimer);
        themeTransitionTimer = setTimeout(() => {
          document.documentElement.classList.remove('theme-transitioning');
        }, 620);
      }
      state.theme = theme;
      document.documentElement.setAttribute('data-theme', theme);
      const isDark = theme === 'dark';
      const lbl = document.getElementById('themeToggleLabel');
      const sun = document.getElementById('themeIconSun');
      const moon = document.getElementById('themeIconMoon');
      const meta = document.getElementById('themeColorMeta');
      const track = document.getElementById('scoreRingTrack');
      if (lbl) lbl.textContent = isDark ? 'Light' : 'Dark';
      if (sun) sun.classList.toggle('hidden', !isDark);
      if (moon) moon.classList.toggle('hidden', isDark);
      if (meta) meta.setAttribute('content', isDark ? '#111110' : '#FAF9F7');
      if (track) track.setAttribute('stroke', isDark ? '#2C2C29' : '#ECEAE4');
      try { localStorage.setItem('antiats_theme_v1', theme); } catch (e) {}

      // Sync Chart.js colors live on theme change
      if (state.lastReport && state.chartInstance) {
        renderDimensionChart(state.lastReport.dimensions);
      }
    };

    // Upgrade renderDimensionChart to adapt to Dark / Light theme cleanly
    renderDimensionChart = function(dimensions) {
      const ctx = document.getElementById('dimensionChart').getContext('2d');
      if (state.chartInstance) state.chartInstance.destroy();
      const isDark = state.theme === 'dark';
      const strokeMain = isDark ? '#F3F2EE' : '#111110';
      const fillMain = isDark ? 'rgba(243, 242, 238, 0.14)' : 'rgba(17, 17, 16, 0.08)';
      const gridColor = isDark ? '#2E2E2A' : '#E6E4DF';
      const labelColor = isDark ? '#B4B3AC' : '#575753';

      state.chartInstance = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: dimensions.map(d => d.label.split(' ')[0]),
          datasets: [{
            label: 'Your Resume (%)',
            data: dimensions.map(d => d.max > 0 ? Math.round((d.earned / d.max) * 100) : 0),
            backgroundColor: fillMain,
            borderColor: strokeMain,
            borderWidth: 1.75,
            pointBackgroundColor: strokeMain,
            pointRadius: 3
          }, {
            label: 'Industry Bar (75%)',
            data: dimensions.map(() => 75),
            backgroundColor: 'transparent',
            borderColor: isDark ? '#66655E' : '#B8B5AD',
            borderWidth: 1,
            borderDash: [4, 4],
            pointRadius: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { boxWidth: 10, font: { family: 'Inter', size: 11 }, color: labelColor }
            }
          },
          scales: {
            r: {
              min: 0, max: 100,
              ticks: { stepSize: 25, display: false },
              grid: { color: gridColor },
              angleLines: { color: gridColor },
              pointLabels: { font: { family: 'JetBrains Mono', size: 10 }, color: labelColor }
            }
          }
        }
      });
    };

    // URL Hash Sync for GitHub Pages Shareable Role Links
    function syncHashFromCalibration() {
      try {
        const hash = `#domain=${encodeURIComponent(state.domain)}&role=${encodeURIComponent(state.role)}&level=${encodeURIComponent(state.level)}&mode=${encodeURIComponent(state.judgingMode || 'standard')}`;
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', hash);
        }
      } catch (e) {}
    }

    function loadCalibrationFromHash() {
      try {
        const h = window.location.hash.replace(/^#/, '');
        if (!h) return;
        const params = new URLSearchParams(h);
        const d = params.get('domain');
        const r = params.get('role');
        const l = params.get('level');
        if (d && DOMAIN_TAXONOMY[d]) {
          state.domain = d;
          if (r && DOMAIN_TAXONOMY[d].roles[r]) state.role = r;
          populateDomains();
        }
        if (l && SENIORITY_BENCHMARKS[l]) setSeniority(l);
        const m = params.get('mode');
        if (m && JUDGING_MODES[m]) {
          const btn = document.querySelector(`.jmode-btn[data-jmode="${m}"]`);
          if (btn) btn.click();
        }
      } catch (e) {}
    }
    window.addEventListener('hashchange', loadCalibrationFromHash);

    const _origUpdatePreview = updateRolePreview;
    updateRolePreview = function() {
      _origUpdatePreview();
      syncHashFromCalibration();
    };

    // Extra Diagnostics inside renderProFeatures (Filename check, Ligatures, Section order, Repeated phrases, 4-tier KW bars, Audit timing)
    const _origRenderPro = renderProFeatures;
    renderProFeatures = function(report) {
      const t0 = performance.now();
      _origRenderPro(report);

      // 1. Filename, Ligature/Garbled Char, Section Order & Repeated 3-gram checks
      const hygieneUl = document.getElementById('hygieneChecksList');
      const extraHygiene = [];
      const fn = state.fileName || '';
      if (fn && fn !== 'Pasted Resume Text') {
        const badFn = /(final|copy|v\d|\(\d\)|document|untitled|resume\.pdf)/i.test(fn);
        extraHygiene.push({
          ok: !badFn,
          text: badFn ? `Filename "${fn}" looks generic — rename to FirstName_LastName_${report.roleTitle.split(' ')[0]}.pdf` : `Filename "${fn}" follows clean naming hygiene`
        });
      }
      const hasLigatures = /[\uFB00-\uFB06\uFFFD]/.test(report.rawText);
      extraHygiene.push({
        ok: !hasLigatures,
        text: hasLigatures ? 'Detected PDF ligature/encoding artifacts (ﬁ, ﬂ, ) that can break ATS word matching' : 'Clean UTF-8 character encoding (zero broken PDF ligatures)'
      });

      // Section Order check
      const expIdx = report.rawText.toLowerCase().search(/\b(work\s+|professional\s+)?experience\b/);
      const eduIdx = report.rawText.toLowerCase().search(/\beducation\b/);
      if (expIdx >= 0 && eduIdx >= 0) {
        const orderOk = state.level === 'entry' ? true : expIdx < eduIdx;
        extraHygiene.push({
          ok: orderOk,
          text: orderOk ? `Section order fits ${report.levelLabel} expectations` : `Education appears before Experience — for ${report.levelLabel} roles, move Experience above Education`
        });
      }

      // Repeated 3-word phrases
      const cleanTokens = report.rawText.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
      const triMap = new Map();
      for (let i = 0; i < cleanTokens.length - 2; i++) {
        const tri = `${cleanTokens[i]} ${cleanTokens[i + 1]} ${cleanTokens[i + 2]}`;
        if (!STOP_WORDS.has(cleanTokens[i]) && !STOP_WORDS.has(cleanTokens[i + 2])) {
          triMap.set(tri, (triMap.get(tri) || 0) + 1);
        }
      }
      const dupPhrases = Array.from(triMap.entries()).filter(([, c]) => c >= 3).map(([p, c]) => `"${p}" (${c}x)`).slice(0, 3);
      if (dupPhrases.length) {
        extraHygiene.push({ ok: false, text: `Repeated phrasing detected: ${dupPhrases.join(', ')}` });
      }

      if (hygieneUl) {
        hygieneUl.innerHTML += extraHygiene.map(h => `
          <li class="flex items-start gap-2 ${h.ok ? 'text-graphite' : 'text-amber-900'}">
            <span class="font-mono text-[11px] mt-0.5">${h.ok ? '✓' : '!'}</span>
            <span>${escapeHtml(h.text)}</span>
          </li>
        `).join('');
      }

      // 2. 4-Tier Keyword Confidence Bars
      const roleObj = DOMAIN_TAXONOMY[state.domain].roles[state.role];
      const tl = report.rawText.toLowerCase();
      const tiers = [
        { label: 'Core Skills', hit: roleObj.coreSkills.filter(k => hasTerm(tl, k)).length, total: roleObj.coreSkills.length },
        { label: 'Tools & Stack', hit: roleObj.tools.filter(k => hasTerm(tl, k)).length, total: roleObj.tools.length },
        { label: 'Domain Terms', hit: roleObj.domainTerms.filter(k => hasTerm(tl, k)).length, total: roleObj.domainTerms.length },
        { label: 'Differentiators', hit: roleObj.differentiators.filter(k => hasTerm(tl, k)).length, total: roleObj.differentiators.length }
      ];
      const tierBox = document.getElementById('keywordTierBars');
      if (tierBox) {
        tierBox.innerHTML = tiers.map(t => {
          const p = Math.round((t.hit / Math.max(1, t.total)) * 100);
          return `
            <div class="p-2 rounded bg-paper border border-hairline">
              <div class="flex justify-between text-[10px] font-mono mb-1">
                <span class="text-graphite">${t.label}</span>
                <span class="text-ink font-semibold">${t.hit}/${t.total} (${p}%)</span>
              </div>
              <div class="w-full h-1 bg-subtle rounded-full overflow-hidden">
                <div class="h-full ${p >= 60 ? 'bg-ink' : p >= 35 ? 'bg-amber-700' : 'bg-red-800'}" style="width:${p}%"></div>
              </div>
            </div>
          `;
        }).join('');
      }

      // 3. Preserve original text when re-scoring live (#4)
      if (!state.isLiveRescore) {
        state.originalAuditText = report.rawText;
      }
      state.isLiveRescore = false;
      updateLiveDiffCounter();

      // 4. Audit Timing Telemetry
      const timingBadge = document.getElementById('auditTimingBadge');
      if (timingBadge) {
        const ms = Math.max(4, Math.round(performance.now() - t0 + 8));
        timingBadge.textContent = `Audited in ${ms}ms • ${getTaxonomyStats().roles}-role rubric`;
      }
    };

    // Gap Search Filter on 15 Lacking Points
    state.gapSearchQuery = '';
    const _prevRenderLacking15 = renderLacking15;
    renderLacking15 = function() {
      _prevRenderLacking15();
      const q = (state.gapSearchQuery || '').trim().toLowerCase();
      if (!q) return;
      const cards = document.querySelectorAll('#lacking15List > div');
      cards.forEach(card => {
        const match = card.textContent.toLowerCase().includes(q);
        card.classList.toggle('hidden', !match);
      });
    };

    document.getElementById('gapSearchInput').addEventListener('input', e => {
      state.gapSearchQuery = e.target.value;
      if (state.lastReport) renderLacking15();
    });

    // Copy All 15 Gaps as Markdown Checklist
    document.getElementById('copyAll15Btn').addEventListener('click', () => {
      if (!state.lastReport) return;
      const md = state.lastReport.lacking15.map((g, i) => `- [ ] **${String(i + 1).padStart(2, '0')}. ${g.title}** (${g.severity.toUpperCase()}) — ${g.fix}`).join('\n');
      copyTextToClipboard(`### 15 Resume Fixes for ${state.lastReport.roleTitle}\n${md}`);
    });

    // Live Workbench Diff Counter, Auto-Save Draft, and Revert
    function updateLiveDiffCounter() {
      const ed = document.getElementById('liveEditorTextarea');
      const diffEl = document.getElementById('liveDiffCounter');
      if (!ed || !diffEl || !state.originalAuditText) return;
      const origWords = countWords(state.originalAuditText);
      const curWords = countWords(ed.value);
      const wDelta = curWords - origWords;
      const mRx = new RegExp(METRIC_REGEX.source, 'gi');
      const origMetrics = (state.originalAuditText.match(mRx) || []).length;
      const curMetrics = (ed.value.match(mRx) || []).length;
      const mDelta = curMetrics - origMetrics;
      diffEl.textContent = `Diff: ${wDelta >= 0 ? '+' : ''}${wDelta} words • ${mDelta >= 0 ? '+' : ''}${mDelta} metrics`;
      try { localStorage.setItem('antiats_workbench_draft_v1', ed.value); } catch (e) {}
    }

    document.getElementById('liveEditorTextarea').addEventListener('input', updateLiveDiffCounter);
    document.getElementById('revertEditorBtn').addEventListener('click', () => {
      if (!state.originalAuditText) return;
      const ed = document.getElementById('liveEditorTextarea');
      ed.value = state.originalAuditText;
      document.getElementById('liveEditorWordCount').textContent = `${countWords(ed.value)} words`;
      updateLiveDiffCounter();
      showToast('Reverted Workbench to original resume text');
    });

    document.getElementById('sendKwToWorkbenchBtn').addEventListener('click', () => {
      const sample = document.getElementById('kwHelperExample').textContent;
      const ed = document.getElementById('liveEditorTextarea');
      if (sample && ed) {
        ed.value = ed.value.trimEnd() + '\n- ' + sample;
        document.getElementById('liveEditorWordCount').textContent = `${countWords(ed.value)} words`;
        updateLiveDiffCounter();
      }
      switchTab('workbench');
      showToast('Inserted sample bullet into Live Workbench');
    });

    // Shareable Calibration Link Button
    document.getElementById('shareLinkBtn').addEventListener('click', () => {
      syncHashFromCalibration();
      copyTextToClipboard(window.location.href);
    });

    // Export / Import Local Audit History JSON Backup
    document.getElementById('exportHistoryBtn').addEventListener('click', () => {
      if (!state.history.length) { showToast('No audit history to export'); return; }
      const blob = new Blob([JSON.stringify(state.history, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'antiats-audit-history-backup.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Exported audit history backup');
    });

    document.getElementById('importHistoryInput').addEventListener('change', async e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!Array.isArray(parsed)) throw new Error('Invalid backup format');
        const valid = parsed.filter(h =>
          h && typeof h === 'object' && typeof h.resumeText === 'string' && h.resumeText.length > 10 &&
          typeof h.domain === 'string' && DOMAIN_TAXONOMY[h.domain] &&
          typeof h.role === 'string' && DOMAIN_TAXONOMY[h.domain].roles[h.role] &&
          typeof h.score === 'number'
        );
        if (!valid.length) throw new Error('No valid AntiATS audit entries found in file');
        state.history = [...valid, ...state.history].slice(0, 20);
        try { localStorage.setItem('antiats_history_v1', JSON.stringify(state.history)); } catch (err) {}
        renderHistoryUI();
        showToast(`Imported ${valid.length} validated audit(s)`);
      } catch (err) {
        showToast('Could not import backup JSON');
      }
      e.target.value = '';
    });

    // Clean GitHub Pages static host mode (no mutated DOM export)

    // Scroll-to-Top Floating Button
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    window.addEventListener('scroll', () => {
      const show = window.scrollY > 360;
      scrollTopBtn.classList.toggle('hidden', !show);
      scrollTopBtn.classList.toggle('flex', show);
    });
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Prevent accidental file-drop navigation outside dropzone
    window.addEventListener('dragover', e => e.preventDefault());
    window.addEventListener('drop', e => {
      if (!el.dropzone.contains(e.target)) e.preventDefault();
    });

    // Auto-detect OS Dark Mode if user hasn't explicitly chosen a theme yet
    (function initSystemTheme() {
      let saved = null;
      try { saved = (localStorage.getItem('antiats_theme_v1') || localStorage.getItem('calibre_theme_v1')); } catch (e) {}
      if (saved === 'dark' || saved === 'light') {
        applyTheme(saved);
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        applyTheme('dark');
      } else {
        applyTheme('light');
      }
    })();

    // =========================================================================
    // 16. UNIVERSAL AI IMPROVEMENT PROMPT GENERATOR
    // =========================================================================
    state.aiPromptMode = 'full';
    state.aiPromptIncludeResume = true;

    function buildUniversalAiPrompt(report) {
      if (!report) return '';
      const mode = state.aiPromptMode;
      const includeResume = state.aiPromptIncludeResume;
      const deductionsBlock = report.deductions.length
        ? report.deductions.map((d, i) => `${i + 1}. [-${d.points.toFixed(1)} pts | ${d.dimension}] ${d.rule}: ${d.reason} -> Fix: ${d.fix}`).join('\n')
        : 'None — focus on executive polish and competitive differentiation.';
      const gapsBlock = report.lacking15
        .map((g, i) => `${String(i + 1).padStart(2, '0')}. [${g.severity.toUpperCase()}] ${g.title}: ${g.finding} (Action: ${g.fix})`)
        .join('\n');
      const missingKw = report.missingKeywords.slice(0, 18).join(', ') || 'None';
      const weakBullets = (report.extras?.gradedBullets || [])
        .filter(b => b.status !== 'strong')
        .slice(0, 8)
        .map((b, i) => `${i + 1}. [${b.status.toUpperCase()}] "${b.text}"`)
        .join('\n');

      const modeInstruction = mode === 'bullets'
        ? `TASK: Rewrite ONLY the weak and unquantified experience bullets below using the Google XYZ formula ("Accomplished [X] as measured by [Y], by doing [Z]"). Provide a before-and-after table for each bullet.`
        : mode === 'targeted'
          ? `TASK: Perform a minimal-diff, surgical ATS optimization. Keep my existing structure and career timeline intact, but: (1) write a tailored 3-line Professional Summary for ${report.roleTitle}, (2) reorganize my Skills section into labeled categories integrating relevant missing keywords, and (3) sharpen the top 5 weakest bullets.`
          : `TASK: Rewrite my entire resume into a clean, single-column, ATS-compliant format calibrated for a ${report.levelLabel} ${report.roleTitle} (${report.domainName}) role, targeting a 90+ ATS score (above the ${report.shortlistBar}+ shortlist bar).`;

      const lines = [
        `Act as an expert Technical Recruiter, Hiring Manager, and ATS Optimization Specialist for ${report.domainName} (${report.roleTitle} — ${report.levelLabel}).`,
        ``,
        modeInstruction,
        ``,
        `=== CURRENT ATS AUDIT DIAGNOSTICS ===`,
        `- Target Role: ${report.roleTitle} (${report.domainName}) | Seniority: ${report.levelLabel}`,
        `- Current Calibrated ATS Score: ${report.score}/100 (Shortlist Threshold: ${report.shortlistBar}+ | Total Deducted: -${report.totalDeducted.toFixed(1)} pts)`,
        `- Word Count: ${report.wordCount} words (Benchmark: ${report.bench.minWords}–${report.bench.maxWords} words)`,
        `- Missing Mandatory Sections: ${report.missingReqSections.length ? report.missingReqSections.join(', ') : 'None'}`,
        `- Missing High-Priority Keywords & Tools: ${missingKw}`,
        ``,
        `=== EXACT SCORE DEDUCTIONS TO RESOLVE ===`,
        deductionsBlock,
        ``,
        `=== 15 SPECIFIC POINTS MY RESUME LACKS ===`,
        gapsBlock
      ];

      if (weakBullets) {
        lines.push(``, `=== WEAK / UNQUANTIFIED BULLETS TO UPGRADE ===`, weakBullets);
      }

      if (state.jdText && state.jdText.trim().length > 20) {
        lines.push(``, `=== TARGET JOB DESCRIPTION TO ALIGN WITH ===`, state.jdText.trim().slice(0, 1800));
      }

      lines.push(
        ``,
        `=== STRICT RULES & ANTI-HALLUCINATION GUARDRAILS ===`,
        `1. NEVER fabricate employers, job titles, degrees, certifications, or fake statistics I did not provide.`,
        `2. Where a bullet needs a metric that is not in my original resume, insert a clear bracketed placeholder like [X%], [$Y], or [N users] and list those questions at the end so I can fill in my real numbers.`,
        `3. Eliminate all passive phrases ("responsible for", "worked on", "helped with"), cliché buzzwords, and first-person pronouns ("I", "my", "we").`,
        `4. Use standard ATS-safe headings (PROFESSIONAL SUMMARY, WORK EXPERIENCE, PROJECTS, EDUCATION, SKILLS) in a clean single-column layout with no tables or icons.`,
        `5. Only weave in missing keywords that logically fit my actual background; list any remaining missing skills separately as "Confirm if you have experience with these before adding."`
      );

      if (includeResume) {
        lines.push(``, `=== MY CURRENT RESUME ===`, report.rawText.trim());
      } else {
        lines.push(``, `[Paste your resume text below this line]`);
      }

      return lines.join('\n');
    }

    function renderAiPromptSection(report) {
      const out = document.getElementById('aiPromptOutput');
      const countEl = document.getElementById('aiPromptCharCount');
      if (!out || !report) return;
      const promptText = buildUniversalAiPrompt(report);
      out.value = promptText;
      const approxTokens = Math.round(promptText.length / 4);
      if (countEl) countEl.textContent = `${promptText.length.toLocaleString()} chars (~${approxTokens.toLocaleString()} tokens)`;
    }

    const _prevRenderProForPrompt = renderProFeatures;
    renderProFeatures = function(report) {
      _prevRenderProForPrompt(report);
      renderAiPromptSection(report);
    };

    document.querySelectorAll('.ai-pmode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.aiPromptMode = btn.dataset.pmode;
        document.querySelectorAll('.ai-pmode-btn').forEach(b => {
          const active = b.dataset.pmode === state.aiPromptMode;
          b.className = active
            ? 'ai-pmode-btn px-2.5 py-1 text-xs font-medium rounded bg-surface text-ink shadow-sm transition-all'
            : 'ai-pmode-btn px-2.5 py-1 text-xs font-medium rounded text-graphite hover:text-ink transition-all';
        });
        if (state.lastReport) renderAiPromptSection(state.lastReport);
      });
    });

    document.getElementById('aiPromptIncludeResumeCb').addEventListener('change', e => {
      state.aiPromptIncludeResume = e.target.checked;
      if (state.lastReport) renderAiPromptSection(state.lastReport);
    });

    document.getElementById('copyAiPromptBtn').addEventListener('click', () => {
      const txt = document.getElementById('aiPromptOutput').value;
      if (txt) copyTextToClipboard(txt);
    });

    document.getElementById('downloadAiPromptBtn').addEventListener('click', () => {
      const txt = document.getElementById('aiPromptOutput').value;
      if (!txt || !state.lastReport) return;
      const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `antiats-ai-rewrite-prompt-${state.lastReport.roleTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Downloaded AI rewrite prompt (.txt)');
    });

    // =========================================================================
    // 17. EXPANDED DOMAINS (24 TOTAL, 112 ROLES) & INTERACTIVE JUDGING ENGINE
    // =========================================================================
    Object.assign(DOMAIN_TAXONOMY.product.roles, {
      ai_pm: {
        title: 'AI / ML Product Manager',
        coreSkills: ['ai product strategy', 'llm', 'evals', 'roadmap', 'user research', 'model lifecycle', 'guardrails', 'cross-functional', 'monetization', 'a/b testing'],
        tools: ['jira', 'figma', 'sql', 'amplitude', 'openai', 'python', 'notion', 'linear', 'datadog'],
        domainTerms: ['rag', 'hallucination', 'latency', 'token cost', 'human-in-the-loop', 'fine-tuning', 'ai safety', 'adoption', 'okr'],
        differentiators: ['ai feature', 'adoption', 'accuracy', 'arr', 'latency', 'launched', 'evals', 'retention'],
        requiredSections: ['experience', 'skills', 'education'],
        standards: [
          'Demonstrate shipped AI/ML features with clear offline evals and online adoption/revenue metrics.',
          'Show fluency in model trade-offs (latency, token cost, hallucination guardrails, data flywheels).',
          'Highlight partnership with ML Engineers, Designers, and Legal/Trust & Safety teams.',
          'Quantify business outcomes (ARR, retention, task automation rate) over hype.'
        ]
      }
    });

    Object.assign(DOMAIN_TAXONOMY.sales.roles, {
      revops: {
        title: 'Revenue Operations (RevOps) Analyst',
        coreSkills: ['revenue operations', 'crm administration', 'forecasting', 'territory planning', 'funnel analytics', 'commission modeling', 'data hygiene', 'attribution', 'process automation', 'reporting'],
        tools: ['salesforce', 'hubspot', 'sql', 'excel', 'tableau', 'looker', 'clari', 'gong', 'marketo', 'lean data', 'zapier'],
        domainTerms: ['arr', 'mql', 'sql', 'pipeline velocity', 'conversion rate', 'cac', 'ltv', 'quote-to-cash', 'cpq', 'sla'],
        differentiators: ['forecast accuracy', 'pipeline', 'conversion', 'hours saved', 'cpq', 'arr', 'automated'],
        requiredSections: ['experience', 'skills', 'education'],
        standards: [
          'Quantify forecast accuracy gains, sales-cycle velocity improvements, and hours saved via CRM automation.',
          'Name RevOps stack verbatim (Salesforce, HubSpot, Clari, CPQ, SQL, Tableau/Looker).',
          'Highlight GTM alignment across Marketing, Sales, and Customer Success funnels.',
          'Show ownership of territory design, quota capacity models, and board reporting.'
        ]
      }
    });

    Object.assign(DOMAIN_TAXONOMY.healthcare.roles, {
      pharmacist: {
        title: 'Clinical Pharmacist / PharmD',
        coreSkills: ['medication therapy management', 'clinical pharmacology', 'dispensing', 'drug interactions', 'patient counseling', 'formulary management', 'antimicrobial stewardship', 'compounding', 'compliance', 'interdisciplinary'],
        tools: ['epic', 'cerner', 'pyxis', 'omnicell', 'lexicomp', 'micromedex', 'ehr', 'rx'],
        domainTerms: ['pharmd', 'hipaa', 'dea', 'fda', 'bcps', 'mtm', 'adverse drug events', 'immunizations', 'joint commission'],
        differentiators: ['pharmd', 'bcps', 'interventions', 'cost savings', 'readmission', 'prescriptions', 'licensed'],
        requiredSections: ['certifications', 'experience', 'education', 'skills'],
        standards: [
          'List PharmD, active State Pharmacist License, and Board Certifications (BCPS, BCGP) at the top.',
          'Quantify clinical interventions, medication error reductions, and formulary cost savings ($K).',
          'Name clinical EHR & dispensing systems (Epic Willow, Cerner, Pyxis, Lexicomp).',
          'Highlight antimicrobial stewardship, transitions of care, or residency (PGY1/PGY2).'
        ]
      }
    });

    Object.assign(DOMAIN_TAXONOMY.media.roles, {
      journalist_producer: {
        title: 'Journalist / Editorial Producer',
        coreSkills: ['investigative reporting', 'editorial planning', 'interviewing', 'fact-checking', 'storytelling', 'copy editing', 'multimedia production', 'breaking news', 'audience development', 'seo'],
        tools: ['cms', 'wordpress', 'ap style', 'google analytics', 'chartbeat', 'premiere pro', 'audition', 'slack', 'social media'],
        domainTerms: ['byline', 'exclusive', 'deadline', 'broadcast', 'podcast', 'newsletter', 'pageviews', 'subscribers', 'media ethics'],
        differentiators: ['bylines', 'readers', 'subscribers', 'award', 'exclusive', 'portfolio', 'traffic', 'published'],
        requiredSections: ['experience', 'portfolio', 'skills', 'education'],
        standards: [
          'Include links to published clips, portfolio, or broadcast reel in your contact header.',
          'Quantify audience reach (pageviews, subscriber conversions, podcast downloads, newsletter open rates).',
          'Highlight breaking-news deadline execution, investigative impact, and AP/Chicago style mastery.',
          'Demonstrate multi-platform editorial fluency (web, audio, video, social).'
        ]
      }
    });

    // NEW DOMAINS 18–24 (28 new roles)
    Object.assign(DOMAIN_TAXONOMY, {
      aerospace_auto: {
        name: 'Aerospace, Automotive & EV',
        weights: { keywords: 29, impact: 21, structure: 16, parseability: 14, seniority: 10, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          aero_systems: {
            title: 'Aerospace Systems / Propulsion Eng.',
            coreSkills: ['systems engineering', 'propulsion', 'aerodynamics', 'requirements management', 'verification and validation', 'thermal analysis', 'cad', 'fea', 'flight hardware', 'test engineering'],
            tools: ['matlab', 'simulink', 'nx', 'catia', 'ansys', 'doors', 'python', 'c++', 'solidworks', 'labview'],
            domainTerms: ['do-178c', 'as9100', 'fmea', 'pdr', 'cdr', 'icd', 'hil', 'gnc', 'itar', 'mbse', 'sysml'],
            differentiators: ['flight', 'pdr', 'cdr', 'mass reduction', 'thrust', 'test campaign', 'as9100', 'patent'],
            requiredSections: ['experience', 'skills', 'projects', 'education'],
            standards: [
              'Reference aerospace lifecycle milestones (PDR, CDR, V&V, Flight Readiness) and standards (DO-178C, AS9100).',
              'Specify MBSE/CAD/simulation tools (MATLAB/Simulink, NX, CATIA, ANSYS, DOORS, SysML).',
              'Quantify mass/weight savings, thermal margins, test hours completed, or hardware launched.',
              'Highlight cross-disciplinary integration across structures, propulsion, and avionics.'
            ]
          },
          adas_av: {
            title: 'Autonomous Vehicle / ADAS Engineer',
            coreSkills: ['adas', 'autonomous driving', 'sensor fusion', 'motion planning', 'perception', 'control systems', 'simulation', 'functional safety', 'c++', 'real-time'],
            tools: ['c++', 'python', 'ros2', 'matlab', 'simulink', 'can', 'cuda', 'pytorch', 'carla', 'autosar', 'git'],
            domainTerms: ['iso 26262', 'asil', 'lidar', 'radar', 'kalman filter', 'hil', 'sil', 'slam', 'path planning', 'sotif'],
            differentiators: ['iso 26262', 'disengagements', 'latency', 'fleet', 'production vehicle', 'real-time', 'asil'],
            requiredSections: ['experience', 'skills', 'projects', 'education'],
            standards: [
              'Cite automotive safety standards verbatim (ISO 26262, ASIL-B/D, SOTIF, AUTOSAR).',
              'Quantify fleet miles validated, disengagement reductions, real-time loop latency (ms), and perception accuracy.',
              'Highlight C++/Python, ROS2, CAN bus, and SIL/HIL simulation pipelines.',
              'Show production vehicle launch or on-road autonomy deployment.'
            ]
          },
          ev_battery: {
            title: 'EV Powertrain & Battery Engineer',
            coreSkills: ['battery management system', 'bms', 'powertrain', 'thermal management', 'electrochemistry', 'cell testing', 'high voltage', 'pack design', 'dfmea', 'validation'],
            tools: ['matlab', 'simulink', 'can', 'vector canoe', 'ansys', 'solidworks', 'python', 'c', 'labview'],
            domainTerms: ['lithium-ion', 'soc', 'soh', 'cell balancing', 'hv safety', 'iso 26262', 'cycle life', 'fast charging', 'ul 2580'],
            differentiators: ['energy density', 'wh/kg', 'charge time', 'cycle life', 'bom cost', 'pack', 'production'],
            requiredSections: ['experience', 'skills', 'projects', 'education'],
            standards: [
              'Quantify battery/pack KPIs (energy density Wh/kg, fast-charge time cut, cycle life %, BOM $/kWh saved).',
              'Specify BMS algorithms (SoC/SoH estimation), Vector CANoe, MATLAB/Simulink, and HV safety standards.',
              'Highlight cell/pack validation, thermal runaway mitigation, and supplier/manufacturing scale-up.',
              'Include relevant patents, publications, or FSAE/Formula Electric experience for early-career roles.'
            ]
          },
          avionics: {
            title: 'Avionics & Flight Test Engineer',
            coreSkills: ['avionics', 'flight test', 'embedded systems', 'telemetry', 'hardware-in-the-loop', 'verification', 'instrumentation', 'navigation', 'communications', 'debugging'],
            tools: ['c', 'c++', 'matlab', 'labview', 'python', 'arinc 429', 'mil-std-1553', 'oscilloscope', 'fpga', 'vhdl'],
            domainTerms: ['do-178c', 'do-254', 'faa', 'hil', 'gnc', 'telemetry', 'flight readiness', 'rf', 'fault tree'],
            differentiators: ['flight hours', 'do-178c', 'faa', 'test cards', 'zero failures', 'telemetry', 'certified'],
            requiredSections: ['experience', 'skills', 'education', 'certifications'],
            standards: [
              'Cite avionics buses (ARINC 429, MIL-STD-1553, CAN) and certification standards (DO-178C, DO-254).',
              'Quantify flight test hours supported, test cards executed, and anomaly resolution speed.',
              'Highlight HIL testbench automation and hardware/software integration.',
              'List clearance eligibility or FAA/engineering credentials where applicable.'
            ]
          }
        }
      },
      energy_climate: {
        name: 'Energy, Climate & Sustainability',
        weights: { keywords: 27, impact: 23, structure: 16, parseability: 14, seniority: 10, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          esg_analyst: {
            title: 'ESG & Sustainability Analyst',
            coreSkills: ['esg reporting', 'carbon accounting', 'sustainability strategy', 'life cycle assessment', 'stakeholder engagement', 'data analysis', 'regulatory compliance', 'supply chain sustainability', 'benchmarking', 'disclosure'],
            tools: ['excel', 'tableau', 'power bi', 'sql', 'persefoni', 'watershed', 'simaPro', 'python', 'cdp'],
            domainTerms: ['ghg protocol', 'scope 1', 'scope 2', 'scope 3', 'gri', 'sasb', 'tcfd', 'csrd', 'sbti', 'net-zero', 'lca'],
            differentiators: ['co2e', 'emissions', 'net-zero', 'csrd', 'sbti', 'cdp score', 'audit', 'million'],
            requiredSections: ['experience', 'skills', 'education', 'certifications'],
            standards: [
              'Cite reporting frameworks verbatim (GHG Protocol Scope 1/2/3, CSRD, TCFD, GRI, SASB, SBTi).',
              'Quantify emissions reduced (tCO2e), CDP/EcoVadis rating gains, and supplier coverage.',
              'Highlight carbon accounting platforms (Watershed, Persefoni) and Excel/BI analytics.',
              'Include credentials (FSA Credential, LEED AP, GRI Certified) if earned.'
            ]
          },
          renewable_eng: {
            title: 'Renewable Energy (Solar / Wind) Eng.',
            coreSkills: ['solar pv', 'wind energy', 'energy storage', 'bess', 'grid interconnection', 'site assessment', 'yield modeling', 'electrical design', 'permitting', 'project engineering'],
            tools: ['pvsyst', 'autocad', 'helioscope', 'psse', 'etap', 'homer', 'arcgis', 'excel', 'python', 'matlab'],
            domainTerms: ['mw', 'mwh', 'ppa', 'ferc', 'nerc', 'nec', 'scada', 'epc', 'lcoe', 'capacity factor'],
            differentiators: ['mw', 'gw', 'mwh', 'lcoe', 'interconnection', 'pe license', 'commissioned', 'yield'],
            requiredSections: ['experience', 'skills', 'certifications', 'education'],
            standards: [
              'Quantify project capacity engineered/commissioned (MW/GW, MWh BESS) and LCOE/yield optimizations.',
              'List specialized tools verbatim (PVsyst, HelioScope, PSS/E, ETAP, AutoCAD, ArcGIS).',
              'Highlight grid interconnection studies, NEC/IEEE compliance, and EPC coordination.',
              'Include PE/EIT or NABCEP certifications prominently.'
            ]
          },
          env_engineer: {
            title: 'Environmental Engineer',
            coreSkills: ['environmental remediation', 'water quality', 'air permitting', 'site assessment', 'regulatory compliance', 'hydrology', 'waste management', 'field sampling', 'risk assessment', 'technical reporting'],
            tools: ['arcgis', 'autocad', 'hec-ras', 'modflow', 'excel', 'python', 'r', 'epa tools'],
            domainTerms: ['epa', 'nepa', 'cercla', 'rcra', 'clean water act', 'phase i esa', 'phase ii', 'npdes', 'stormwater'],
            differentiators: ['pe', 'eit', 'osha 40', 'permitted', 'sites', 'compliance', 'remediated', 'million'],
            requiredSections: ['experience', 'certifications', 'skills', 'education'],
            standards: [
              'List environmental credentials prominently (PE, EIT, 40-Hour HAZWOPER, LEED).',
              'Cite statutes/programs verbatim (NEPA, CERCLA, RCRA, Clean Water Act, Phase I/II ESA, NPDES).',
              'Quantify sites remediated, permits approved on schedule, and compliance cost reductions.',
              'Include GIS/CAD and hydrological modeling tools (ArcGIS, HEC-RAS, MODFLOW).'
            ]
          }
        }
      },
      gaming_esports: {
        name: 'Gaming & Interactive Entertainment',
        weights: { keywords: 25, impact: 23, structure: 16, parseability: 14, seniority: 12, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          game_designer: {
            title: 'Game / Systems Designer',
            coreSkills: ['game design', 'systems design', 'level design', 'balancing', 'economy design', 'prototyping', 'narrative', 'playtesting', 'documentation', 'player retention'],
            tools: ['unreal engine', 'unity', 'excel', 'blueprints', 'c#', 'lua', 'jira', 'confluence', 'figma', 'miro'],
            domainTerms: ['gdd', 'core loop', 'progression', 'monetization', 'liveops', 'd1 retention', 'd30', 'telemetry', 'combat'],
            differentiators: ['shipped', 'dau', 'retention', 'arpdau', 'portfolio', 'players', 'steam', 'liveops'],
            requiredSections: ['experience', 'portfolio', 'projects', 'skills'],
            standards: [
              'Include a playable Portfolio / Design Breakdown URL and list Shipped Titles prominently.',
              'Quantify player metrics impacted (D1/D7/D30 retention, session length, ARPDAU, playtest scores).',
              'Show engine implementation fluency (Unreal Blueprints, Unity C#, Lua, Excel economy modeling).',
              'Demonstrate cross-disciplinary iteration with Engineers, Artists, and QA.'
            ]
          },
          tech_artist: {
            title: 'Technical Artist / 3D Pipeline',
            coreSkills: ['shaders', 'rigging', 'pipeline automation', 'optimization', 'procedural generation', 'lighting', 'vfx', 'profiling', 'scripting', 'asset workflows'],
            tools: ['unreal engine', 'unity', 'houdini', 'maya', 'blender', 'python', 'hlsl', 'substance', 'renderdoc', 'perforce'],
            domainTerms: ['lod', 'draw calls', 'pbr', 'frame budget', 'usd', 'dcc', 'niagara', 'materials', '60fps'],
            differentiators: ['fps', 'frame time', 'draw calls', 'artists supported', 'reel', 'portfolio', 'automated'],
            requiredSections: ['experience', 'portfolio', 'skills', 'projects'],
            standards: [
              'A clickable Demo Reel / Technical Breakdown URL is mandatory in the header.',
              'Quantify performance budgets hit (ms saved, draw-call/VRAM cuts) and artist workflow hours automated.',
              'Name DCC & engine stack verbatim (Houdini, Maya, Unreal, Unity, Python, HLSL, Perforce).',
              'Show bridging between visual art direction and real-time engineering constraints.'
            ]
          },
          game_producer: {
            title: 'Game Producer / LiveOps Manager',
            coreSkills: ['game production', 'milestone planning', 'agile', 'liveops', 'roadmap', 'resource management', 'outsourcing', 'risk mitigation', 'stakeholder management', 'launch'],
            tools: ['jira', 'shotgrid', 'confluence', 'excel', 'asana', 'perforce', 'tableau', 'amplitude'],
            domainTerms: ['alpha', 'beta', 'gold master', 'certification', 'trc', 'sprint velocity', 'live events', 'retention', 'p&l'],
            differentiators: ['shipped', 'team size', 'budget', 'on-schedule', 'dau', 'revenue', 'liveops', 'aaa'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'List Shipped Titles, platforms (PC, PS5, Xbox, Mobile), and team sizes/budgets managed.',
              'Quantify milestone hit rates, LiveOps event revenue/engagement lift, and certification passes.',
              'Highlight Agile/Scrum mastery, outsource vendor pipelines, and cross-studio coordination.',
              'Name production tools verbatim (Jira, ShotGrid, Confluence, Perforce).'
            ]
          }
        }
      },
      gov_nonprofit: {
        name: 'Government, Policy & Non-Profit',
        weights: { keywords: 26, impact: 22, structure: 17, parseability: 14, seniority: 11, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          policy_analyst: {
            title: 'Public Policy Analyst / Public Affairs',
            coreSkills: ['policy analysis', 'legislative research', 'stakeholder engagement', 'policy briefs', 'quantitative analysis', 'program evaluation', 'regulatory review', 'advocacy', 'grant evaluation', 'briefings'],
            tools: ['excel', 'r', 'stata', 'python', 'arcgis', 'tableau', 'lexisnexis', 'sql'],
            domainTerms: ['legislation', 'cost-benefit analysis', 'public sector', 'white papers', 'testimony', 'coalition building', 'appropriations', 'equity'],
            differentiators: ['enacted', 'funding', 'million', 'published', 'briefed', 'coalition', 'mpp', 'mpa'],
            requiredSections: ['experience', 'education', 'skills', 'publications'],
            standards: [
              'Quantify policy impact (budget/funding influenced, bills drafted/passed, constituents served).',
              'Include Publications, Policy Briefs, or Testimony authored.',
              'Highlight quantitative evaluation tools (Stata, R, Excel, ArcGIS) alongside legislative writing.',
              'Keep formatting authoritative, structured, and completely jargon-free.'
            ]
          },
          grant_writer: {
            title: 'Grant Writer & Development Manager',
            coreSkills: ['grant writing', 'fundraising', 'proposal development', 'donor relations', 'budgeting', 'prospect research', 'compliance reporting', 'storytelling', 'stewardship', 'pipeline management'],
            tools: ['salesforce', 'raisers edge', 'bloomerang', 'foundation directory', 'grants.gov', 'excel', 'asana'],
            domainTerms: ['501(c)(3)', 'rfp', 'loi', 'federal grants', 'foundation grants', 'win rate', 'annual fund', 'capital campaign', 'logic model'],
            differentiators: ['million', 'raised', 'win rate', 'funded', 'grants awarded', 'donors', 'retention'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Lead with total funding secured ($M), grant win rate (%), and largest single award won.',
              'Specify funding sources (Federal/NIH/NSF, Corporate, Private Foundations) and CRM tools (Raiser\'s Edge, Salesforce).',
              'Quantify donor retention improvements and multi-year compliance reporting accuracy.',
              'Highlight cross-program budgeting and outcome evaluation.'
            ]
          },
          urban_planner: {
            title: 'Urban / Regional Planner',
            coreSkills: ['urban planning', 'zoning', 'land use', 'gis', 'community engagement', 'comprehensive planning', 'transportation planning', 'site plan review', 'environmental review', 'grant administration'],
            tools: ['arcgis', 'qgis', 'autocad', 'sketchup', 'adobe indesign', 'illustrator', 'excel', 'census data'],
            domainTerms: ['aicp', 'zoning code', 'ceqa', 'nepa', 'transit-oriented', 'affordable housing', 'public hearings', 'master plan'],
            differentiators: ['aicp', 'acres', 'adopted', 'grant', 'million', 'public hearings', 'master plan'],
            requiredSections: ['experience', 'education', 'certifications', 'skills'],
            standards: [
              'Display AICP certification and Master of Urban Planning (MUP) credentials prominently.',
              'Specify GIS/spatial analysis (ArcGIS/QGIS), zoning code reviews, and CEQA/NEPA fluency.',
              'Quantify plans adopted, public workshops facilitated, and federal/state planning grants secured.',
              'Link to public planning documents or GIS portfolio maps where available.'
            ]
          }
        }
      },
      semiconductors: {
        name: 'Semiconductors, VLSI & Telecom',
        weights: { keywords: 30, impact: 20, structure: 16, parseability: 14, seniority: 10, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          vlsi_rtl: {
            title: 'ASIC / VLSI / RTL Design Engineer',
            coreSkills: ['rtl design', 'verilog', 'systemverilog', 'digital design', 'synthesis', 'static timing analysis', 'low power', 'microarchitecture', 'fpga', 'clock domain crossing'],
            tools: ['systemverilog', 'verilog', 'synopsys', 'design compiler', 'primetime', 'cadence', 'vivado', 'vcs', 'python', 'tcl', 'perl', 'linux'],
            domainTerms: ['ppa', 'sta', 'cdc', 'upf', 'axi', 'pcie', 'ddr', 'tapeout', 'asic', 'soc', 'lint'],
            differentiators: ['tapeout', 'silicon', 'ghz', 'nm', 'power reduction', 'area', 'timing closure', 'patent'],
            requiredSections: ['experience', 'skills', 'projects', 'education'],
            standards: [
              'Highlight tapeouts achieved, process nodes (3nm/5nm/7nm), and PPA wins (Power, Performance, Area).',
              'List EDA tools verbatim (Synopsys Design Compiler/PrimeTime, Cadence Genus/Innovus, Vivado, VCS).',
              'Specify protocols (AXI, PCIe, DDR, UCIe, Ethernet) and scripting (Python, Tcl, Perl).',
              'Detail microarchitecture ownership, CDC/lint sign-off, and post-silicon bring-up.'
            ]
          },
          dv_uvm: {
            title: 'Design Verification Engineer (UVM)',
            coreSkills: ['design verification', 'uvm', 'systemverilog', 'constrained random', 'functional coverage', 'assertions', 'sva', 'testbench architecture', 'debugging', 'regression'],
            tools: ['systemverilog', 'uvm', 'vcs', 'xcelium', 'questa', 'verdi', 'python', 'perl', 'bash', 'git', 'jenkins'],
            domainTerms: ['code coverage', 'functional coverage', 'formal verification', 'scoreboard', 'axi', 'pcie', 'silicon bugs', 'tapeout'],
            differentiators: ['100% coverage', 'bugs found', 'tapeout', 'regression', 'uvm', 'zero silicon bugs', 'first-pass'],
            requiredSections: ['experience', 'skills', 'projects', 'education'],
            standards: [
              'Quantify coverage closure (100% functional/code coverage), critical pre-silicon bugs caught, and regression speedup.',
              'Name verification methodology & simulators verbatim (UVM, SystemVerilog, SVA, VCS, Xcelium, Questa, Verdi).',
              'Highlight VIP integration, formal verification, and Python/Perl regression automation.',
              'Show first-pass silicon success on complex SoC/IP blocks.'
            ]
          },
          rf_wireless: {
            title: 'RF / Wireless Communications Eng.',
            coreSkills: ['rf design', 'antenna design', 'link budget', 'signal processing', 'wireless protocols', 'emc', 'lab testing', 'impedance matching', 'pcb layout', 'regulatory compliance'],
            tools: ['ads', 'hfss', 'cst', 'matlab', 'vna', 'spectrum analyzer', 'altium', 'python', 'labview'],
            domainTerms: ['5g', 'lte', 'wi-fi 6', 'ble', 'uwb', 's-parameters', 'fcc', 'ce', 'sar', 'mimo', 'rf front-end'],
            differentiators: ['ghz', 'db', 'fcc pass', 'range', 'sensitivity', 'production', 'patent', 'efficiency'],
            requiredSections: ['experience', 'skills', 'projects', 'education'],
            standards: [
              'Quantify RF performance (dB gain/noise figure, range extension, EVM, PA efficiency, FCC/CE first-pass).',
              'Specify EM/RF tools (Keysight ADS, Ansys HFSS, CST) and lab instruments (VNA, Spectrum Analyzer).',
              'List wireless standards (5G NR, LTE, Wi-Fi 6/7, BLE, UWB, GNSS) and frequency bands.',
              'Highlight end-to-end board bring-up, tuning, and chamber testing.'
            ]
          }
        }
      },
      insurance_banking: {
        name: 'Insurance, Actuarial & Banking Ops',
        weights: { keywords: 27, impact: 23, structure: 16, parseability: 14, seniority: 10, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          actuary: {
            title: 'Actuarial Analyst',
            coreSkills: ['actuarial modeling', 'pricing', 'reserving', 'risk modeling', 'statistical analysis', 'loss ratios', 'valuation', 'forecasting', 'data analysis', 'regulatory filings'],
            tools: ['excel', 'vba', 'sql', 'r', 'python', 'sas', 'prophet', 'axis', 'tableau', 'emblem'],
            domainTerms: ['soa', 'cas', 'asa', 'fsa', 'acas', 'fcas', 'glm', 'ibnr', 'solvency', 'ifrs 17', 'mortality'],
            differentiators: ['exams passed', 'asa', 'fsa', 'acas', 'loss ratio', 'premium', 'million', 'reserve'],
            requiredSections: ['certifications', 'experience', 'education', 'skills'],
            standards: [
              'List Actuarial Exams Passed (Exam P, FM, FAM, SRM, PA, etc.) and SOA/CAS track at the very top.',
              'Quantify premium volume priced ($M), reserve accuracy, loss-ratio improvements, and automation hours saved.',
              'Name actuarial & statistical tools verbatim (SQL, R, Python, SAS, Prophet, AXIS, Emblem, Excel/VBA).',
              'Highlight regulatory filings (IFRS 17, state rate filings) and stakeholder communication.'
            ]
          },
          aml_kyc: {
            title: 'AML / KYC & Financial Crime Analyst',
            coreSkills: ['aml', 'kyc', 'transaction monitoring', 'sar filing', 'edd', 'sanctions screening', 'fraud investigation', 'regulatory compliance', 'risk rating', 'case management'],
            tools: ['actimize', 'mantas', 'lexisnexis', 'world-check', 'dow jones', 'sql', 'excel', 'tableau', 'chainalysis'],
            domainTerms: ['bsa', 'fincen', 'ofac', 'patriot act', 'pep', 'cdd', 'sar', 'fatf', 'alert tuning'],
            differentiators: ['cams', 'cfe', 'sars filed', 'false positives', 'sla', 'audit', 'zero findings', 'cases'],
            requiredSections: ['experience', 'certifications', 'skills', 'education'],
            standards: [
              'Display CAMS, CFE, or CGSS certifications prominently.',
              'Cite regulatory frameworks verbatim (BSA/AML, FinCEN, OFAC, KYC/CDD/EDD, SAR, FATF).',
              'Quantify monthly investigations closed, QA accuracy (%), SLA compliance, and false-positive reductions.',
              'List monitoring & screening platforms (NICE Actimize, World-Check, LexisNexis, Chainalysis).'
            ]
          },
          underwriter: {
            title: 'Credit Risk / Underwriting Analyst',
            coreSkills: ['credit underwriting', 'risk assessment', 'financial statement analysis', 'portfolio monitoring', 'cash flow analysis', 'pricing', 'covenants', 'due diligence', 'loss mitigation', 'credit memos'],
            tools: ['excel', 'sql', 'sas', 'python', 'bloomberg', 'moodys', 'salesforce', 'tableau'],
            domainTerms: ['dscr', 'ltv', 'pd', 'lgd', 'ead', 'basel', 'credit committee', 'default rate', 'spread', 'collateral'],
            differentiators: ['portfolio', 'million', 'default rate', 'turnaround', 'approved', 'loss ratio', 'cfa'],
            requiredSections: ['experience', 'education', 'skills'],
            standards: [
              'Quantify credit portfolio size ($M/$B), deals underwritten, default/delinquency rate vs. benchmark, and SLA.',
              'Cite risk metrics verbatim (DSCR, LTV, PD/LGD/EAD, debt/EBITDA, covenant structures).',
              'Demonstrate clear credit-memo writing and Credit Committee presentation experience.',
              'List financial/data stack (Excel modeling, SQL, Moody\'s, Bloomberg, SAS/Python).'
            ]
          }
        }
      },
      aviation_logistics: {
        name: 'Aviation, Maritime & Fulfillment Ops',
        weights: { keywords: 26, impact: 24, structure: 16, parseability: 14, seniority: 10, differentiators: 10 },
        requiredLinks: ['linkedin'],
        roles: {
          aviation_ops: {
            title: 'Aviation Operations / Flight Dispatch',
            coreSkills: ['flight operations', 'dispatch', 'safety management', 'crew scheduling', 'regulatory compliance', 'weight and balance', 'weather analysis', 'emergency response', 'airspace', 'fleet coordination'],
            tools: ['jeppesen', 'sabre', 'aims', 'flightaware', 'foreflight', 'excel', 'tableau', 'sms'],
            domainTerms: ['faa', 'icao', 'part 121', 'part 135', 'sms', 'mel', 'notam', 'otp', 'etops', 'turnaround'],
            differentiators: ['faa license', 'otp', 'on-time', 'flights', 'zero incidents', 'fuel savings', 'atp'],
            requiredSections: ['certifications', 'experience', 'education', 'skills'],
            standards: [
              'Place FAA Aircraft Dispatcher, ATP/CPL, or ICAO certifications and ratings at the top.',
              'Quantify daily flights managed, On-Time Performance (OTP %), fuel burn savings, and safety record.',
              'Cite regulatory parts verbatim (FAR Part 121/135, SMS, ETOPS, MEL/CDL).',
              'Name aviation ops platforms (Jeppesen, Sabre, AIMS, ForeFlight).'
            ]
          },
          fulfillment_ops: {
            title: 'Warehouse & Fulfillment Operations Lead',
            coreSkills: ['warehouse operations', 'fulfillment', 'inventory accuracy', 'labor planning', 'safety management', 'lean', 'kpi tracking', 'inbound/outbound', 'shipping', 'continuous improvement'],
            tools: ['wms', 'sap', 'manhattan wms', 'excel', 'sql', 'power bi', 'rf scanner', 'tms'],
            domainTerms: ['otif', 'pick accuracy', 'units per hour', 'osha', '5s', 'kaizen', 'shrinkage', 'dock-to-stock', 'sla'],
            differentiators: ['headcount', 'sq ft', 'otif', 'units/day', 'cost per unit', 'zero injuries', 'accuracy'],
            requiredSections: ['experience', 'skills', 'education'],
            standards: [
              'Quantify facility scale (sq ft, daily units shipped, associates led) and KPIs (99.8% accuracy, OTIF, cost/unit).',
              'Highlight OSHA safety record (days injury-free) and Lean/5S/Kaizen throughput gains.',
              'List WMS/ERP systems verbatim (Manhattan WMS, SAP EWM, Oracle, SQL/Excel).',
              'Show peak-season labor scaling and SLA compliance.'
            ]
          },
          trade_compliance: {
            title: 'Global Trade & Customs Compliance',
            coreSkills: ['customs compliance', 'import/export', 'tariff classification', 'hts', 'trade regulations', 'broker management', 'audits', 'sanctions screening', 'incoterms', 'supply chain security'],
            tools: ['sap gts', 'amber road', 'descartes', 'ace', 'excel', 'oracle', 'tableau'],
            domainTerms: ['hts', 'eccn', 'ear', 'itar', 'ctpat', 'usmca', 'fta', 'duty drawback', 'cbp', 'incoterms 2020'],
            differentiators: ['lcb', 'duty savings', 'million', 'zero penalties', 'ctpat', 'shipments', 'audited'],
            requiredSections: ['experience', 'certifications', 'skills', 'education'],
            standards: [
              'Display Licensed Customs Broker (LCB) or CCS/CES credentials prominently.',
              'Cite trade regimes verbatim (HTS, ECCN, EAR/ITAR, C-TPAT, USMCA, Incoterms 2020, Duty Drawback).',
              'Quantify duty/tariff savings ($K/$M), shipment volume cleared, and CBP audit pass rates.',
              'Name global trade software (SAP GTS, Amber Road, Descartes, ACE).'
            ]
          }
        }
      }
    });

    // Rebuild Quick Search index to include all 24 domains & 112 roles
    (function rebuildQuickSearchIndex() {
      const qsInput = document.getElementById('roleQuickSearch');
      const qsRes = document.getElementById('roleQuickResults');
      if (!qsInput || !qsRes) return;
      const cloned = qsInput.cloneNode(true);
      qsInput.replaceWith(cloned);
      const entries = [];
      Object.entries(DOMAIN_TAXONOMY).forEach(([dKey, dObj]) => {
        Object.entries(dObj.roles).forEach(([rKey, rObj]) => {
          entries.push({
            dKey, rKey, domainName: dObj.name, roleTitle: rObj.title,
            searchBlob: `${dObj.name} ${rObj.title} ${rObj.coreSkills.join(' ')} ${rObj.tools.join(' ')} ${rObj.domainTerms.join(' ')}`.toLowerCase()
          });
        });
      });
      cloned.addEventListener('input', () => {
        const q = cloned.value.trim().toLowerCase();
        if (q.length < 2) { qsRes.classList.add('hidden'); return; }
        const matches = entries.filter(item => item.searchBlob.includes(q)).slice(0, 10);
        if (!matches.length) {
          qsRes.innerHTML = `<div class="p-3 text-xs text-stone">No matching role found. Pick the closest domain below and add custom keywords.</div>`;
        } else {
          qsRes.innerHTML = matches.map(m => `
            <button type="button" data-d="${escapeHtml(m.dKey)}" data-r="${escapeHtml(m.rKey)}" class="quick-role-opt w-full text-left px-3 py-2 hover:bg-paper transition-colors flex items-center justify-between gap-2">
              <span class="text-xs font-medium text-ink">${escapeHtml(m.roleTitle)}</span>
              <span class="font-mono text-[10px] text-stone truncate max-w-[180px]">${escapeHtml(m.domainName)}</span>
            </button>
          `).join('');
          qsRes.querySelectorAll('.quick-role-opt').forEach(btn => {
            btn.addEventListener('click', () => {
              state.domain = btn.dataset.d;
              state.role = btn.dataset.r;
              populateDomains();
              cloned.value = '';
              qsRes.classList.add('hidden');
              showToast(`Selected ${DOMAIN_TAXONOMY[state.domain].roles[state.role].title}`);
            });
          });
        }
        qsRes.classList.remove('hidden');
      });
      document.addEventListener('click', e => {
        if (!cloned.contains(e.target) && !qsRes.contains(e.target)) {
          qsRes.classList.add('hidden');
        }
      });
    })();

    // =========================================================================
    // 18. JUDGING MODES, CUSTOM WEIGHT TUNER & ROLE VERDICT SCORECARD
    // =========================================================================
    const JUDGING_MODES = {
      standard: { label: 'Standard', hint: 'Balanced industry rubric', barDelta: 0, strictMult: 1.0, weightBias: null },
      strict:   { label: 'Strict Enterprise', hint: 'FAANG / Fortune 500 bar (+6 shortlist, 1.18x cuts)', barDelta: 6, strictMult: 1.18, weightBias: { keywords: 32, impact: 22, structure: 14, parseability: 14, seniority: 9, differentiators: 9 } },
      startup:  { label: 'Startup / Growth', hint: 'Prioritizes impact, shipping & proof-of-work', barDelta: 0, strictMult: 1.0, weightBias: { keywords: 22, impact: 30, structure: 12, parseability: 10, seniority: 10, differentiators: 16 } },
      academic: { label: 'Early / Academic', hint: 'Weights fundamentals, projects & education', barDelta: -4, strictMult: 0.92, weightBias: { keywords: 26, impact: 16, structure: 20, parseability: 14, seniority: 10, differentiators: 14 } }
    };

    state.judgingMode = 'standard';
    state.customWeights = null; // null = use domain/mode default

    function getActiveWeights(domainKey) {
      if (state.customWeights) return { ...state.customWeights };
      const modeCfg = JUDGING_MODES[state.judgingMode];
      if (modeCfg && modeCfg.weightBias) return { ...modeCfg.weightBias };
      return { ...DOMAIN_TAXONOMY[domainKey].weights };
    }

    // Wrap runAtsEngine to apply active Judging Mode & Custom Weights transparently
    const _coreRunAtsEngine = runAtsEngine;
    runAtsEngine = function(resumeText, domainKey, roleKey, levelKey, jdText, parserMeta) {
      const domain = DOMAIN_TAXONOMY[domainKey];
      const origWeights = { ...domain.weights };
      const activeWeights = getActiveWeights(domainKey);
      domain.weights = activeWeights;

      const rep = _coreRunAtsEngine(resumeText, domainKey, roleKey, levelKey, jdText, parserMeta);
      domain.weights = origWeights; // restore clean defaults

      const modeCfg = JUDGING_MODES[state.judgingMode] || JUDGING_MODES.standard;
      if (modeCfg.strictMult !== 1.0) {
        // Scale deductions per dimension and clamp each dimension's deductions to its max weight (#3)
        const dimMap = new Map(rep.dimensions.map(dim => [dim.key, { dim, running: 0 }]));
        rep.deductions.forEach(d => {
          const entry = dimMap.get(d.dimKey);
          const scaled = Math.round(d.points * modeCfg.strictMult * 10) / 10;
          if (entry) {
            const room = Math.max(0, Math.round((entry.dim.max - entry.running) * 10) / 10);
            d.points = Math.min(scaled, room);
            entry.running = Math.round((entry.running + d.points) * 10) / 10;
          } else {
            d.points = scaled;
          }
        });
        // Sync dimensions[].deducted and dimensions[].earned
        rep.dimensions.forEach(dim => {
          const dSum = Math.round(rep.deductions.filter(d => d.dimKey === dim.key).reduce((s, d) => s + d.points, 0) * 10) / 10;
          dim.deducted = Math.min(dim.max, dSum);
          dim.earned = Math.round((dim.max - dim.deducted) * 10) / 10;
        });
        // Sync lacking15[].pointsImpact
        const dedById = new Map(rep.deductions.map(d => [d.id, d.points]));
        rep.lacking15.forEach(g => {
          if (dedById.has(g.id)) g.pointsImpact = dedById.get(g.id);
        });
        rep.totalDeducted = Math.round(Math.min(100, rep.deductions.reduce((s, d) => s + d.points, 0)) * 10) / 10;
        rep.score = Math.max(0, Math.min(100, Math.round(100 - rep.totalDeducted)));
      }
      rep.shortlistBar = Math.min(92, Math.max(60, rep.shortlistBar + modeCfg.barDelta));
      rep.judgingModeLabel = state.customWeights ? 'Custom Weights' : `${modeCfg.label} Mode`;
      return rep;
    };

    // Content-aware Role Industry Standards evaluator (#5)
    function evaluateRoleStandards(report) {
      const tl = report.rawText.toLowerCase();
      const roleObj = DOMAIN_TAXONOMY[state.domain].roles[state.role];
      const metricRatio = report.parserDiagnostics.bulletCount
        ? report.parserDiagnostics.quantifiedCount / report.parserDiagnostics.bulletCount
        : 0;
      const toolHits = roleObj.tools.filter(t => hasTerm(tl, t)).length;
      const diffHits = roleObj.differentiators.filter(d => hasTerm(tl, d)).length;
      const hasGithubOrPort = /github\.com|portfolio|behance|dribbble|showreel|kaggle|scholar\.google/i.test(report.rawText);
      const hasCerts = report.detectedSections.includes('certifications') || /\b(cissp|oscp|security\+|aws|cpa|cfa|pmp|shrm|rn|pe license|itil|ccna|cisa)\b/i.test(report.rawText);

      return roleObj.standards.map(std => {
        const s = std.toLowerCase();
        if (/github|portfolio|reel|case stud|link/.test(s)) {
          return { standard: std, status: hasGithubOrPort ? 'pass' : 'missing', detail: hasGithubOrPort ? 'External proof/portfolio link detected.' : 'No GitHub, portfolio, or case-study URL found in resume.' };
        }
        if (/certif|licens|credential|bar admission|exam|cpa|cfa|rn|pe\b/.test(s)) {
          return { standard: std, status: hasCerts ? 'pass' : 'partial', detail: hasCerts ? 'Relevant credentials or certifications section detected.' : 'No certifications/licenses detected — add if held.' };
        }
        if (/quantif|metric|%|\$|latency|scale|quota|revenue|arr|roas|mttr|uptime/.test(s)) {
          const st = metricRatio >= 0.5 ? 'pass' : metricRatio >= 0.25 ? 'partial' : 'missing';
          return { standard: std, status: st, detail: `${Math.round(metricRatio * 100)}% of bullets contain quantified metrics.` };
        }
        if (/tool|stack|framework|software|platform|verbatim|sql|excel|erp|siem|cad/.test(s)) {
          const st = toolHits >= 4 ? 'pass' : toolHits >= 2 ? 'partial' : 'missing';
          return { standard: std, status: st, detail: `${toolHits} of ${roleObj.tools.length} role stack tools matched.` };
        }
        if (/single-column|format|section|group|heading|1-page|chronolog/.test(s)) {
          const ok = report.missingReqSections.length === 0 && !report.parserDiagnostics.multiColumnRisk.includes('Risk');
          return { standard: std, status: ok ? 'pass' : 'partial', detail: ok ? 'Structure & ATS formatting hygiene passed.' : 'Check missing sections or layout structure.' };
        }
        const st = diffHits >= 3 ? 'pass' : diffHits >= 1 ? 'partial' : 'missing';
        return { standard: std, status: st, detail: `${diffHits} high-signal role differentiator(s) detected.` };
      });
    }

    const _prevRenderProJudge = renderProFeatures;
    renderProFeatures = function(report) {
      _prevRenderProJudge(report);
      const pill = document.getElementById('activeJudgeModePill');
      if (pill) pill.textContent = report.judgingModeLabel || 'Standard Mode';

      const verdicts = evaluateRoleStandards(report);
      const grid = document.getElementById('roleJudgeVerdictsGrid');
      if (grid) {
        grid.innerHTML = verdicts.map((v, i) => {
          const badge = v.status === 'pass'
            ? '<span class="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-200">Pass</span>'
            : v.status === 'partial'
              ? '<span class="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200">Partial</span>'
              : '<span class="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-red-50 text-red-900 border border-red-200">Missing</span>';
          return `
            <div class="p-3 rounded-md bg-paper border border-hairline flex flex-col justify-between gap-2">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-[10px] text-stone">CRITERION 0${i + 1}</span>
                ${badge}
              </div>
              <p class="text-xs text-ink leading-snug">${escapeHtml(v.standard)}</p>
              <p class="text-[11px] text-graphite">${escapeHtml(v.detail)}</p>
            </div>
          `;
        }).join('');
      }
    };

    // Judging Mode Buttons
    document.querySelectorAll('.jmode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.judgingMode = btn.dataset.jmode;
        state.customWeights = null;
        document.querySelectorAll('.jmode-btn').forEach(b => {
          const active = b.dataset.jmode === state.judgingMode;
          b.className = active
            ? 'jmode-btn h-8 text-[11px] font-medium rounded border border-ink bg-ink text-white transition-colors'
            : 'jmode-btn h-8 text-[11px] font-medium rounded border border-hairline bg-paper text-graphite hover:border-ink transition-colors';
        });
        const hintEl = document.getElementById('judgingModeHint');
        if (hintEl) hintEl.textContent = JUDGING_MODES[state.judgingMode].hint;
        updateRolePreview();
      });
    });

    // Rubric Modal Inspector & Custom Weight Sliders
    const DIM_META = [
      { key: 'keywords', label: 'Keyword Architecture' },
      { key: 'impact', label: 'Quantified Impact' },
      { key: 'structure', label: 'Structural Completeness' },
      { key: 'parseability', label: 'ATS Parseability' },
      { key: 'seniority', label: 'Seniority Calibration' },
      { key: 'differentiators', label: 'Role Differentiators' }
    ];

    let draftWeights = null;

    function openRubricModal() {
      const domain = DOMAIN_TAXONOMY[state.domain];
      const role = domain.roles[state.role];
      draftWeights = getActiveWeights(state.domain);

      document.getElementById('rubricModalTitle').textContent = `${role.title} — Judging Rubric`;
      document.getElementById('rubricModalSub').textContent = `${domain.name} • ${SENIORITY_BENCHMARKS[state.level].label} • ${JUDGING_MODES[state.judgingMode].label} Mode`;

      renderRubricSliders();

      document.getElementById('rubricCorePills').innerHTML = role.coreSkills.map(k => `<span class="font-mono text-[10px] px-2 py-0.5 rounded bg-surface border border-hairline text-ink">${escapeHtml(k)}</span>`).join('');
      document.getElementById('rubricToolPills').innerHTML = role.tools.map(k => `<span class="font-mono text-[10px] px-2 py-0.5 rounded bg-surface border border-hairline text-graphite">${escapeHtml(k)}</span>`).join('');
      document.getElementById('rubricDiffPills').innerHTML = [...role.requiredSections.map(s => `SEC:${s.toUpperCase()}`), ...role.differentiators].map(k => `<span class="font-mono text-[10px] px-2 py-0.5 rounded bg-surface border border-hairline text-ink">${escapeHtml(k)}</span>`).join('');
      document.getElementById('rubricStandardsUl').innerHTML = role.standards.map(s => `<li>• ${escapeHtml(s)}</li>`).join('');

      const modal = document.getElementById('rubricModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      lucide.createIcons();
    }

    function updateRubricSliderLabels() {
      const total = Object.values(draftWeights).reduce((a, b) => a + b, 0) || 100;
      DIM_META.forEach(d => {
        const lbl = document.getElementById(`rubric-pct-${d.key}`);
        if (lbl) lbl.textContent = `${Math.round((draftWeights[d.key] / total) * 100)}%`;
      });
    }

    function renderRubricSliders() {
      const total = Object.values(draftWeights).reduce((a, b) => a + b, 0) || 100;
      document.getElementById('rubricSlidersGrid').innerHTML = DIM_META.map(d => {
        const normPct = Math.round((draftWeights[d.key] / total) * 100);
        return `
          <div class="p-3 rounded bg-paper border border-hairline space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-medium text-ink">${d.label}</span>
              <span id="rubric-pct-${d.key}" class="font-mono text-[11px] font-semibold text-ink tabular-nums">${normPct}%</span>
            </div>
            <input type="range" min="5" max="45" value="${draftWeights[d.key]}" data-wkey="${d.key}" class="rubric-slider w-full accent-ink cursor-pointer" />
          </div>
        `;
      }).join('');
      document.querySelectorAll('.rubric-slider').forEach(sl => {
        sl.addEventListener('input', e => {
          draftWeights[e.target.dataset.wkey] = Number(e.target.value);
          updateRubricSliderLabels();
        });
      });
    }

    function closeRubricModal() {
      const modal = document.getElementById('rubricModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    document.getElementById('openRubricBtn').addEventListener('click', openRubricModal);
    document.getElementById('openRubricFromResBtn').addEventListener('click', openRubricModal);
    document.getElementById('closeRubricBtn').addEventListener('click', closeRubricModal);
    document.getElementById('rubricModal').addEventListener('click', e => {
      if (e.target.id === 'rubricModal') closeRubricModal();
    });

    document.getElementById('resetWeightsBtn').addEventListener('click', () => {
      state.customWeights = null;
      draftWeights = getActiveWeights(state.domain);
      renderRubricSliders();
      showToast('Reset weights to industry default');
    });

    document.getElementById('applyWeightsBtn').addEventListener('click', () => {
      const sum = Object.values(draftWeights).reduce((a, b) => a + b, 0) || 100;
      const normalized = {};
      let acc = 0;
      DIM_META.forEach((d, i) => {
        if (i === DIM_META.length - 1) normalized[d.key] = Math.max(1, 100 - acc);
        else {
          const v = Math.round((draftWeights[d.key] / sum) * 100);
          normalized[d.key] = v;
          acc += v;
        }
      });
      state.customWeights = normalized;
      closeRubricModal();
      updateRolePreview();
      if (state.lastReport && !el.resultsView.classList.contains('hidden')) {
        const rep = runEnhancedAudit(state.lastReport.rawText, state.domain, state.role, state.level, state.jdText, state.parserMeta, false);
        renderReport(rep);
        showToast('Re-judged resume with custom rubric weights');
      } else {
        showToast('Applied custom judging weights');
      }
    });

    // Update badge with active judging weights
    const _prevUpdatePreviewJudge = updateRolePreview;
    updateRolePreview = function() {
      _prevUpdatePreviewJudge();
      const w = getActiveWeights(state.domain);
      const badge = document.getElementById('roleWeightBadge');
      if (badge && w) {
        badge.textContent = `KW ${w.keywords}% • Impact ${w.impact}%${state.customWeights ? ' (Custom)' : ''}`;
      }
    };

    function getTaxonomyStats() {
      const domainKeys = Object.keys(DOMAIN_TAXONOMY);
      const roles = domainKeys.reduce((sum, k) => sum + Object.keys(DOMAIN_TAXONOMY[k].roles).length, 0);
      return { domains: domainKeys.length, roles };
    }

    function syncTaxonomyLabels() {
      const { domains, roles } = getTaxonomyStats();
      const qEl = document.getElementById('taxonomyCountQuick');
      const fEl = document.getElementById('taxonomyCountFooter');
      if (qEl) qEl.textContent = `(${domains} domains, ${roles} roles)`;
      if (fEl) fEl.textContent = `${domains} Domains • ${roles} Roles • 100% Client-Side`;
    }

    // Boot
    syncTaxonomyLabels();
    populateDomains();
    setSeniority('mid');
    loadCalibrationFromHash();
    loadHistory();
    lucide.createIcons();
