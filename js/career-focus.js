import Storage from './storage.js';
import Utils from './utils.js';

// Curated MNC & Top Startup Directory with Direct Career Portal URLs
export const CURATED_COMPANIES = [
    // ══════════════════════════════════════════════
    // Top MNCs & Big Tech Giants (FAANG / Fortune 500)
    // ══════════════════════════════════════════════
    {
        name: 'Google',
        careerUrl: 'https://careers.google.com',
        type: 'MNC',
        domain: 'Cloud, Search & AI',
        tags: ['MNC', 'FAANG', 'AI / Cloud'],
        description: 'Global technology leader in search, AI, cloud computing, Android, and hardware.'
    },
    {
        name: 'Microsoft',
        careerUrl: 'https://careers.microsoft.com',
        type: 'MNC',
        domain: 'Enterprise, Azure & AI',
        tags: ['MNC', 'Enterprise', 'AI / Cloud'],
        description: 'Empowering digital transformation across enterprise software, Windows, and Azure cloud.'
    },
    {
        name: 'Amazon',
        careerUrl: 'https://www.amazon.jobs',
        type: 'MNC',
        domain: 'AWS, E-Commerce & Logistics',
        tags: ['MNC', 'FAANG', 'Cloud'],
        description: 'World-scale cloud infrastructure (AWS) and global customer fulfillment operations.'
    },
    {
        name: 'Apple',
        careerUrl: 'https://jobs.apple.com',
        type: 'MNC',
        domain: 'Hardware, iOS & Services',
        tags: ['MNC', 'FAANG', 'Consumer Tech'],
        description: 'Pioneering consumer electronics, operating systems, Apple Silicon, and digital services.'
    },
    {
        name: 'Meta',
        careerUrl: 'https://www.metacareers.com',
        type: 'MNC',
        domain: 'Social Tech, VR & AI',
        tags: ['MNC', 'FAANG', 'Social & AI'],
        description: 'Connecting billions of people across Instagram, WhatsApp, Facebook, Quest, and Llama AI.'
    },
    {
        name: 'Netflix',
        careerUrl: 'https://jobs.netflix.com',
        type: 'MNC',
        domain: 'Streaming & Distributed Systems',
        tags: ['MNC', 'FAANG', 'Media & Tech'],
        description: 'Leading global streaming entertainment service with cutting-edge engineering culture.'
    },
    {
        name: 'NVIDIA',
        careerUrl: 'https://www.nvidia.com/en-us/about-nvidia/careers/',
        type: 'MNC',
        domain: 'AI Compute & GPU Architecture',
        tags: ['MNC', 'AI & Hardware'],
        description: 'The engine of generative AI, accelerated computing, CUDA, and deep learning platforms.'
    },
    {
        name: 'Adobe',
        careerUrl: 'https://careers.adobe.com',
        type: 'MNC',
        domain: 'Creative Cloud & Document Tech',
        tags: ['MNC', 'Creative SaaS'],
        description: 'Revolutionizing creative media, digital publishing, Photoshop, and enterprise marketing.'
    },
    {
        name: 'Salesforce',
        careerUrl: 'https://careers.salesforce.com',
        type: 'MNC',
        domain: 'CRM, Enterprise & Data Cloud',
        tags: ['MNC', 'Enterprise SaaS'],
        description: 'World #1 customer relationship management, Slack, Tableau, and enterprise cloud platform.'
    },
    {
        name: 'Uber',
        careerUrl: 'https://www.uber.com/careers',
        type: 'MNC',
        domain: 'Mobility, Delivery & Logistics',
        tags: ['MNC', 'Mobility & Scale'],
        description: 'Transforming urban transit and global delivery with real-time algorithmic platforms.'
    },
    {
        name: 'Oracle',
        careerUrl: 'https://www.oracle.com/corporate/careers/',
        type: 'MNC',
        domain: 'Cloud Infrastructure & Database',
        tags: ['MNC', 'Database & Cloud'],
        description: 'Mission-critical enterprise software, database management, and high-performance OCI cloud.'
    },
    {
        name: 'Cisco',
        careerUrl: 'https://jobs.cisco.com',
        type: 'MNC',
        domain: 'Networking & Cybersecurity',
        tags: ['MNC', 'Security & Networks'],
        description: 'Powering the Internet infrastructure, telecommunications, and enterprise threat protection.'
    },
    {
        name: 'IBM',
        careerUrl: 'https://www.ibm.com/careers',
        type: 'MNC',
        domain: 'Hybrid Cloud & Enterprise AI',
        tags: ['MNC', 'Enterprise & Consulting'],
        description: 'Hybrid cloud transformation via Red Hat, quantum computing, and watsonx enterprise AI.'
    },
    {
        name: 'Intel',
        careerUrl: 'https://jobs.intel.com',
        type: 'MNC',
        domain: 'Semiconductors & Foundry',
        tags: ['MNC', 'Hardware'],
        description: 'Global semiconductor innovation, x86 silicon manufacturing, and chip architecture.'
    },
    {
        name: 'AMD',
        careerUrl: 'https://www.amd.com/en/corporate/careers',
        type: 'MNC',
        domain: 'High-Performance Computing & GPUs',
        tags: ['MNC', 'Hardware', 'AI / Cloud'],
        description: 'High-performance computing chips, Ryzen processors, and Instinct AI accelerators.'
    },
    {
        name: 'Qualcomm',
        careerUrl: 'https://www.qualcomm.com/company/careers',
        type: 'MNC',
        domain: 'Wireless Tech, 5G & Snapdragon',
        tags: ['MNC', 'Wireless & Hardware'],
        description: 'Pioneering mobile processors, 5G wireless technology, and edge computing chips.'
    },
    {
        name: 'Broadcom',
        careerUrl: 'https://www.broadcom.com/company/careers',
        type: 'MNC',
        domain: 'Enterprise Virtualization & Silicon',
        tags: ['MNC', 'Hardware & Cloud'],
        description: 'Infrastructure software, VMware cloud solutions, and semiconductor technology.'
    },
    {
        name: 'ServiceNow',
        careerUrl: 'https://careers.servicenow.com',
        type: 'MNC',
        domain: 'Enterprise Workflow Automation',
        tags: ['MNC', 'Enterprise SaaS'],
        description: 'Making the world work better for everyone through cloud-based digital workflow platforms.'
    },
    {
        name: 'Atlassian',
        careerUrl: 'https://www.atlassian.com/company/careers',
        type: 'MNC',
        domain: 'Developer Tools & Collaboration',
        tags: ['MNC', 'Developer Tools'],
        description: 'Powering team collaboration with Jira, Confluence, Trello, and Bitbucket.'
    },
    {
        name: 'Spotify',
        careerUrl: 'https://www.lifeatspotify.com/jobs',
        type: 'MNC',
        domain: 'Audio Streaming & Recommendation AI',
        tags: ['MNC', 'Media & Tech'],
        description: 'Leading global audio streaming subscription service revolutionizing music and podcasts.'
    },
    {
        name: 'PayPal',
        careerUrl: 'https://careers.pypl.com',
        type: 'MNC',
        domain: 'Global Digital Payments & Commerce',
        tags: ['MNC', 'Fintech'],
        description: 'Digital payment platform enabling hundreds of millions of consumers and merchants globally.'
    },
    {
        name: 'Intuit',
        careerUrl: 'https://jobs.intuit.com',
        type: 'MNC',
        domain: 'Financial SaaS, TurboTax & QuickBooks',
        tags: ['MNC', 'Fintech & SaaS'],
        description: 'Global financial technology platform powering prosperity with TurboTax, Credit Karma, and QuickBooks.'
    },
    {
        name: 'LinkedIn',
        careerUrl: 'https://careers.linkedin.com',
        type: 'MNC',
        domain: 'Professional Network & Graph Systems',
        tags: ['MNC', 'Social & Big Data'],
        description: 'World’s largest professional network connecting global professionals to make them more productive.'
    },
    {
        name: 'SAP',
        careerUrl: 'https://jobs.sap.com',
        type: 'MNC',
        domain: 'Enterprise ERP & Supply Chain',
        tags: ['MNC', 'Enterprise SaaS'],
        description: 'Market leader in enterprise application software, helping companies of all sizes run at their best.'
    },
    {
        name: 'Workday',
        careerUrl: 'https://www.workday.com/en-us/company/careers.html',
        type: 'MNC',
        domain: 'Cloud HR & Financial Management',
        tags: ['MNC', 'Enterprise SaaS'],
        description: 'Leading provider of enterprise cloud applications for finance, HR, and planning.'
    },
    {
        name: 'Palantir',
        careerUrl: 'https://www.palantir.com/careers',
        type: 'MNC',
        domain: 'Defense Tech, Foundry & Big Data',
        tags: ['MNC', 'Data & AI', 'Enterprise'],
        description: 'Building software that empowers organizations to effectively integrate their data, decisions, and operations.'
    },
    {
        name: 'Tesla',
        careerUrl: 'https://www.tesla.com/careers',
        type: 'MNC',
        domain: 'Automotive AI, Robotics & Energy',
        tags: ['MNC', 'AI & Hardware'],
        description: 'Pioneering electric vehicles, autonomous driving neural networks, Optimus humanoid robotics, and clean energy.'
    },
    {
        name: 'Samsung',
        careerUrl: 'https://www.samsung.com/us/careers/',
        type: 'MNC',
        domain: 'Consumer Tech & Semiconductor',
        tags: ['MNC', 'Hardware'],
        description: 'Global electronics powerhouse leading mobile displays, memory technology, and consumer devices.'
    },
    {
        name: 'TSMC',
        careerUrl: 'https://www.tsmc.com/english/careers',
        type: 'MNC',
        domain: 'Semiconductor Foundry & Advanced Chips',
        tags: ['MNC', 'Hardware'],
        description: 'World’s largest dedicated semiconductor foundry manufacturing chips for leading tech giants.'
    },
    {
        name: 'DeepMind',
        careerUrl: 'https://www.google.com/about/careers/applications/jobs/results/?q=DeepMind',
        type: 'MNC',
        domain: 'Artificial General Intelligence Research',
        tags: ['MNC', 'FAANG', 'AI Research'],
        description: 'Pioneering fundamental AI breakthroughs including AlphaFold, Gemini, and reinforcement learning systems.'
    },

    // ══════════════════════════════════════════════
    // Cybersecurity, Cloud & Infrastructure MNCs
    // ══════════════════════════════════════════════
    {
        name: 'Cloudflare',
        careerUrl: 'https://www.cloudflare.com/careers',
        type: 'MNC',
        domain: 'Edge Cloud & Internet Security',
        tags: ['MNC', 'Cloud & Security'],
        description: 'Building a better internet with global edge networks, DDoS mitigation, and serverless Workers.'
    },
    {
        name: 'CrowdStrike',
        careerUrl: 'https://www.crowdstrike.com/careers',
        type: 'MNC',
        domain: 'Endpoint Protection & Cyber Intelligence',
        tags: ['MNC', 'Security'],
        description: 'Cloud-native endpoint cybersecurity platform defending enterprises against modern breaches.'
    },
    {
        name: 'Palo Alto Networks',
        careerUrl: 'https://www.paloaltonetworks.com/careers',
        type: 'MNC',
        domain: 'Enterprise Security & SASE',
        tags: ['MNC', 'Security'],
        description: 'Global cybersecurity leader pioneering next-generation firewalls, cloud security, and AI SOC.'
    },
    {
        name: 'Datadog',
        careerUrl: 'https://www.datadoghq.com/careers',
        type: 'MNC',
        domain: 'Cloud Observability & Performance APM',
        tags: ['MNC', 'Cloud'],
        description: 'Monitoring and analytics platform for cloud-scale infrastructure, application logs, and security.'
    },
    {
        name: 'MongoDB',
        careerUrl: 'https://www.mongodb.com/careers',
        type: 'MNC',
        domain: 'Multi-Cloud Developer Data Platform',
        tags: ['MNC', 'Database'],
        description: 'Leading document-based NoSQL database platform powering modern scalable web and mobile applications.'
    },
    {
        name: 'HashiCorp',
        careerUrl: 'https://www.hashicorp.com/careers',
        type: 'MNC',
        domain: 'Multi-Cloud Infrastructure Automation',
        tags: ['MNC', 'Cloud'],
        description: 'Enabling cloud infrastructure automation with Terraform, Vault, Consul, and Nomad.'
    },
    {
        name: 'Elastic',
        careerUrl: 'https://www.elastic.co/careers',
        type: 'MNC',
        domain: 'Search AI, Analytics & Elasticsearch',
        tags: ['MNC', 'Search & Data'],
        description: 'Creators of Elasticsearch powering real-time search, vector database, and security analytics.'
    },

    // ══════════════════════════════════════════════
    // Premier Financial Tech, Banking & Quant Trading
    // ══════════════════════════════════════════════
    {
        name: 'Goldman Sachs',
        careerUrl: 'https://www.goldmansachs.com/careers',
        type: 'MNC',
        domain: 'Fintech & Investment Banking',
        tags: ['MNC', 'Fintech'],
        description: 'High-frequency algorithmic trading, quantitative finance, and wealth technology.'
    },
    {
        name: 'JPMorgan Chase',
        careerUrl: 'https://careers.jpmorgan.com',
        type: 'MNC',
        domain: 'Global Banking & Financial Tech',
        tags: ['MNC', 'Fintech'],
        description: 'World-leading financial services firm investing billions annually in modern technology.'
    },
    {
        name: 'Morgan Stanley',
        careerUrl: 'https://www.morganstanley.com/careers',
        type: 'MNC',
        domain: 'Wealth Tech & Investment Banking',
        tags: ['MNC', 'Fintech'],
        description: 'Global financial services leader advising, originating, and managing capital worldwide.'
    },
    {
        name: 'Citadel',
        careerUrl: 'https://www.citadel.com/careers',
        type: 'MNC',
        domain: 'Quantitative Trading & Hedge Fund Tech',
        tags: ['MNC', 'Fintech & Trading'],
        description: 'Premier global market maker and quantitative trading platform leveraging ultra-low latency technology.'
    },
    {
        name: 'Jane Street',
        careerUrl: 'https://www.janestreet.com/join-jane-street',
        type: 'MNC',
        domain: 'Proprietary Quantitative Trading & OCaml',
        tags: ['MNC', 'Fintech & Trading'],
        description: 'Quantitative trading firm operating at scale globally using functional programming and deep tech.'
    },
    {
        name: 'Two Sigma',
        careerUrl: 'https://www.twosigma.com/careers',
        type: 'MNC',
        domain: 'Financial Data Science & Algorithmic Trading',
        tags: ['MNC', 'Fintech & Trading'],
        description: 'Applying machine learning, big data analytics, and distributed computing to systematic investing.'
    },
    {
        name: 'Capital One',
        careerUrl: 'https://www.capitalonecareers.com',
        type: 'MNC',
        domain: 'Digital Banking & Cloud Architecture',
        tags: ['MNC', 'Fintech'],
        description: 'Cloud-first financial institution leveraging machine learning and microservices for consumer banking.'
    },
    {
        name: 'Bloomberg',
        careerUrl: 'https://www.bloomberg.com/careers',
        type: 'MNC',
        domain: 'Financial Data & Realtime Terminal',
        tags: ['MNC', 'Fintech & Media'],
        description: 'Delivering business and financial information, news, and insights via the Bloomberg Terminal.'
    },
    {
        name: 'BlackRock',
        careerUrl: 'https://careers.blackrock.com',
        type: 'MNC',
        domain: 'Asset Management & Aladdin Platform',
        tags: ['MNC', 'Fintech'],
        description: 'World’s largest asset manager powered by the Aladdin unified investment platform.'
    },
    {
        name: 'DE Shaw',
        careerUrl: 'https://www.deshaw.com/careers',
        type: 'MNC',
        domain: 'Quantitative Trading & Investment Technology',
        tags: ['MNC', 'Fintech & Trading'],
        description: 'Global investment and technology development firm.'
    },
    {
        name: 'Visa',
        careerUrl: 'https://usa.visa.com/careers.html',
        type: 'MNC',
        domain: 'Global Payments Network & Cryptography',
        tags: ['MNC', 'Fintech & Payments'],
        description: 'World leader in digital payments, facilitating transactions between consumers, merchants, and banks.'
    },
    {
        name: 'Mastercard',
        careerUrl: 'https://careers.mastercard.com',
        type: 'MNC',
        domain: 'Payment Processing & Cyber Intelligence',
        tags: ['MNC', 'Fintech & Payments'],
        description: 'Global technology company in the payments industry connecting billions of transactions.'
    },

    // ══════════════════════════════════════════════
    // Global IT & Consulting MNCs
    // ══════════════════════════════════════════════
    {
        name: 'Accenture',
        careerUrl: 'https://www.accenture.com/careers',
        type: 'MNC',
        domain: 'Global IT Consulting & Cloud',
        tags: ['MNC', 'IT & Consulting'],
        description: 'Global professional services company with leading capabilities in digital, cloud, and security.'
    },
    {
        name: 'TCS',
        careerUrl: 'https://www.tcs.com/careers',
        type: 'MNC',
        domain: 'Enterprise IT Services & Automation',
        tags: ['MNC', 'Global IT & Services'],
        description: 'Tata Consultancy Services: India’s flagship IT services and consulting powerhouse.'
    },
    {
        name: 'Infosys',
        careerUrl: 'https://www.infosys.com/careers',
        type: 'MNC',
        domain: 'Digital Services & AI Consulting',
        tags: ['MNC', 'Global IT & Services'],
        description: 'Global leader in next-generation digital services, consulting, and enterprise AI.'
    },
    {
        name: 'Wipro',
        careerUrl: 'https://careers.wipro.com',
        type: 'MNC',
        domain: 'Cloud Transformation & Cybersecurity',
        tags: ['MNC', 'IT & Consulting'],
        description: 'Leading global information technology, consulting, and business process services company.'
    },
    {
        name: 'Cognizant',
        careerUrl: 'https://careers.cognizant.com',
        type: 'MNC',
        domain: 'Modern Software & Digital Engineering',
        tags: ['MNC', 'IT & Consulting'],
        description: 'Engineering modern businesses to improve everyday life through cloud and AI technology.'
    },

    // ══════════════════════════════════════════════
    // Frontier AI & DeepTech Unicorn Startups
    // ══════════════════════════════════════════════
    {
        name: 'OpenAI',
        careerUrl: 'https://openai.com/careers',
        type: 'Top startup',
        domain: 'Generative AI & Frontier Models',
        tags: ['Top startup', 'AI Research'],
        description: 'Creators of ChatGPT, GPT-4, Sora, and pioneers of artificial general intelligence (AGI).'
    },
    {
        name: 'Anthropic',
        careerUrl: 'https://www.anthropic.com/careers',
        type: 'Top startup',
        domain: 'Constitutional AI & Safety',
        tags: ['Top startup', 'AI Research'],
        description: 'AI safety and research company building the Claude family of intelligent models.'
    },
    {
        name: 'Cursor',
        careerUrl: 'https://cursor.com/careers',
        type: 'Top startup',
        domain: 'AI-First Code Editor & Developer Tools',
        tags: ['Top startup', 'AI Tools'],
        description: 'Building the world’s most productive AI-powered code editor and intelligent development environment.'
    },
    {
        name: 'Midjourney',
        careerUrl: 'https://www.midjourney.com/jobs',
        type: 'Top startup',
        domain: 'Generative Image & Visual Synthesis',
        tags: ['Top startup', 'AI Research'],
        description: 'Independent research lab expanding human imaginative powers with generative text-to-image models.'
    },
    {
        name: 'Runway',
        careerUrl: 'https://runwayml.com/careers',
        type: 'Top startup',
        domain: 'Generative Video & Multimodal AI',
        tags: ['Top startup', 'AI Research'],
        description: 'Applied AI research company pioneering text-to-video generation and creative tools.'
    },
    {
        name: 'Groq',
        careerUrl: 'https://groq.com/careers',
        type: 'Top startup',
        domain: 'LPU AI Inference Engine & Hardware',
        tags: ['Top startup', 'AI Infrastructure'],
        description: 'Creator of the Language Processing Unit (LPU) offering ultra-low-latency LLM inference.'
    },
    {
        name: 'ElevenLabs',
        careerUrl: 'https://elevenlabs.io/careers',
        type: 'Top startup',
        domain: 'Voice AI & Audio Synthesis',
        tags: ['Top startup', 'AI Audio'],
        description: 'Industry leader in realistic AI voice generation, speech synthesis, and dubbing.'
    },
    {
        name: 'Cognition AI',
        careerUrl: 'https://www.cognition.ai/careers',
        type: 'Top startup',
        domain: 'Autonomous AI Software Engineers',
        tags: ['Top startup', 'AI Code'],
        description: 'Applied AI lab building Devin, the first autonomous AI software engineer.'
    },
    {
        name: 'Pinecone',
        careerUrl: 'https://www.pinecone.io/careers',
        type: 'Top startup',
        domain: 'Vector Database for AI Applications',
        tags: ['Top startup', 'AI Infrastructure'],
        description: 'High-performance vector database infrastructure for vector search and RAG applications.'
    },
    {
        name: 'LangChain',
        careerUrl: 'https://www.langchain.com/careers',
        type: 'Top startup',
        domain: 'LLM Application Framework & LangGraph',
        tags: ['Top startup', 'AI Tools'],
        description: 'Open source framework empowering developers to build agentic, stateful LLM applications.'
    },
    {
        name: 'Character.ai',
        careerUrl: 'https://character.ai/careers',
        type: 'Top startup',
        domain: 'Conversational Neural Agents',
        tags: ['Top startup', 'AI Research'],
        description: 'Building full-stack conversational LLMs for interactive, personalized AI character experiences.'
    },
    {
        name: 'Scale AI',
        careerUrl: 'https://scale.com/careers',
        type: 'Top startup',
        domain: 'Data Engine for Generative AI',
        tags: ['Top startup', 'AI Infrastructure'],
        description: 'Providing the data infrastructure for the world’s leading generative AI models and enterprises.'
    },
    {
        name: 'Hugging Face',
        careerUrl: 'https://huggingface.co/jobs',
        type: 'Top startup',
        domain: 'Open Source Machine Learning & Hub',
        tags: ['Top startup', 'AI Community'],
        description: 'The platform where the machine learning community collaborates on models, datasets, and apps.'
    },
    {
        name: 'Cohere',
        careerUrl: 'https://cohere.com/careers',
        type: 'Top startup',
        domain: 'Enterprise LLMs & Neural Search',
        tags: ['Top startup', 'AI / Cloud'],
        description: 'Enterprise AI platform providing world-class LLMs and multilingual search capabilities.'
    },
    {
        name: 'Perplexity AI',
        careerUrl: 'https://www.perplexity.ai/careers',
        type: 'Top startup',
        domain: 'Conversational Answer Engine',
        tags: ['Top startup', 'AI Search'],
        description: 'AI-first conversational search engine providing direct, cited answers to complex queries.'
    },
    {
        name: 'Mistral AI',
        careerUrl: 'https://mistral.ai/jobs',
        type: 'Top startup',
        domain: 'Open Weight Frontier Models',
        tags: ['Top startup', 'AI Research'],
        description: 'European AI champion building state-of-the-art open and commercial language models.'
    },
    {
        name: 'Databricks',
        careerUrl: 'https://www.databricks.com/company/careers',
        type: 'Top startup',
        domain: 'Data Lakehouse & Apache Spark',
        tags: ['Top startup', 'Data & AI'],
        description: 'Unified lakehouse platform unifying data engineering, governance, BI, and ML models.'
    },

    // ══════════════════════════════════════════════
    // High-Growth Global Unicorns, DevTools & SaaS
    // ══════════════════════════════════════════════
    {
        name: 'Stripe',
        careerUrl: 'https://stripe.com/jobs',
        type: 'Top startup',
        domain: 'Financial Infrastructure & Billing',
        tags: ['Top startup', 'Fintech'],
        description: 'Developer-first payment processing and financial infrastructure for the internet.'
    },
    {
        name: 'Rippling',
        careerUrl: 'https://www.rippling.com/careers',
        type: 'Top startup',
        domain: 'HR, IT & Finance Automation',
        tags: ['Top startup', 'Enterprise SaaS'],
        description: 'Workforce platform connecting HR, IT, and finance operations.'
    },
    {
        name: 'Sprinklr',
        careerUrl: 'https://www.sprinklr.com/careers/',
        type: 'MNC',
        domain: 'Customer Experience Management',
        tags: ['MNC', 'Enterprise SaaS'],
        description: 'Unified customer experience management platform for global brands.'
    },
    {
        name: 'Glean',
        careerUrl: 'https://www.glean.com/careers',
        type: 'Top startup',
        domain: 'Enterprise AI Search',
        tags: ['Top startup', 'AI & Search'],
        description: 'Work AI platform connecting enterprise knowledge and applications.'
    },
    {
        name: 'Confluent',
        careerUrl: 'https://www.confluent.io/careers/',
        type: 'MNC',
        domain: 'Data Streaming & Apache Kafka',
        tags: ['MNC', 'Data Infrastructure'],
        description: 'Data streaming platform built around Apache Kafka.'
    },
    {
        name: 'Sprout Social',
        careerUrl: 'https://sproutsocial.com/careers/',
        type: 'MNC',
        domain: 'Social Media Management',
        tags: ['MNC', 'Social Tech'],
        description: 'Social media management and analytics platform for businesses.'
    },
    {
        name: 'Zeta',
        careerUrl: 'https://www.zeta.tech/careers',
        type: 'Top startup',
        domain: 'Banking & Payments Technology',
        tags: ['Top startup', 'Fintech'],
        description: 'Banking technology platform powering modern card and payment products.'
    },
    {
        name: 'BlackBox',
        type: 'Top startup',
        domain: 'AI Developer Tools',
        tags: ['Top startup', 'AI & Developer Tools'],
        description: 'AI-powered tools that help developers search, understand, and write code.'
    },
    {
        name: 'Intelligence',
        type: 'Other',
        domain: 'Technology & Software',
        tags: ['Other'],
        description: 'Technology company focused on intelligent software and data-driven solutions.'
    },
    {
        name: 'Figma',
        careerUrl: 'https://www.figma.com/careers',
        type: 'Top startup',
        domain: 'Collaborative Design Platform',
        tags: ['Top startup', 'Design & Web'],
        description: 'Browser-native collaborative interface design, FigJam whiteboard, and Dev Mode.'
    },
    {
        name: 'Canva',
        careerUrl: 'https://www.canva.com/careers',
        type: 'Top startup',
        domain: 'Visual Communication & Design',
        tags: ['Top startup', 'Productivity'],
        description: 'Empowering the world to design everything from social graphics to presentations.'
    },
    {
        name: 'Notion',
        careerUrl: 'https://www.notion.so/careers',
        type: 'Top startup',
        domain: 'Connected Workspace & Docs',
        tags: ['Top startup', 'Productivity & AI'],
        description: 'All-in-one productivity workspace for notes, projects, wikis, and team collaboration.'
    },
    {
        name: 'Docker',
        careerUrl: 'https://www.docker.com/careers',
        type: 'Top startup',
        domain: 'Container Platform & Dev Tooling',
        tags: ['Top startup', 'Developer Tools'],
        description: 'Industry standard containerization platform simplifying application deployment and development.'
    },
    {
        name: 'Sentry',
        careerUrl: 'https://sentry.io/careers',
        type: 'Top startup',
        domain: 'Code Error Monitoring & APM',
        tags: ['Top startup', 'Developer Tools'],
        description: 'Real-time code error tracking and application performance monitoring platform.'
    },
    {
        name: 'Webflow',
        careerUrl: 'https://webflow.com/careers',
        type: 'Top startup',
        domain: 'Visual Web Development & CMS',
        tags: ['Top startup', 'Design & Web'],
        description: 'Empowering creators and teams to build custom production websites visually.'
    },
    {
        name: 'Reddit',
        careerUrl: 'https://www.redditinc.com/careers',
        type: 'Top startup',
        domain: 'Global Community & Social Platform',
        tags: ['Top startup', 'Social Tech'],
        description: 'Home to thousands of online communities discussing news, tech, hobbies, and ideas.'
    },
    {
        name: 'Epic Games',
        careerUrl: 'https://www.epicgames.com/site/en-US/careers',
        type: 'Top startup',
        domain: 'Unreal Engine & Interactive Gaming',
        tags: ['Top startup', 'Gaming'],
        description: 'Creators of Unreal Engine, Fortnite, and real-time 3D graphics technology.'
    },
    {
        name: 'Roblox',
        careerUrl: 'https://careers.roblox.com',
        type: 'Top startup',
        domain: '3D Metaverse & Immersive Platform',
        tags: ['Top startup', 'Gaming'],
        description: 'Global 3D immersive platform connecting tens of millions of daily active creators and users.'
    },
    {
        name: 'Airbnb',
        careerUrl: 'https://careers.airbnb.com',
        type: 'Top startup',
        domain: 'Travel & Global Marketplace',
        tags: ['Top startup', 'Consumer Tech'],
        description: 'Online marketplace connecting travelers with unique accommodations worldwide.'
    },
    {
        name: 'Snowflake',
        careerUrl: 'https://careers.snowflake.com',
        type: 'Top startup',
        domain: 'Cloud Data Warehouse',
        tags: ['Top startup', 'Data Infrastructure'],
        description: 'Cloud-native data warehouse enabling massive concurrent data processing and analytics.'
    },
    {
        name: 'Discord',
        careerUrl: 'https://discord.com/careers',
        type: 'Top startup',
        domain: 'Realtime Voice & Chat Platform',
        tags: ['Top startup', 'Realtime Systems'],
        description: 'Low-latency voice, video, and text communication platform for global communities.'
    },
    {
        name: 'Linear',
        careerUrl: 'https://linear.app/careers',
        type: 'Top startup',
        domain: 'Modern Software Project Tracker',
        tags: ['Top startup', 'Developer Tools'],
        description: 'Streamlined issue tracking and product roadmap tool beloved by high-growth startups.'
    },
    {
        name: 'Vercel',
        careerUrl: 'https://vercel.com/careers',
        type: 'Top startup',
        domain: 'Frontend Cloud & Next.js',
        tags: ['Top startup', 'Developer Platform'],
        description: 'Creators of Next.js providing the ultimate developer experience for modern web apps.'
    },
    {
        name: 'Supabase',
        careerUrl: 'https://supabase.com/careers',
        type: 'Top startup',
        domain: 'Open Source Firebase Alternative',
        tags: ['Top startup', 'Developer Tools'],
        description: 'Open source Postgres platform with instant REST, GraphQL, Auth, and Realtime.'
    },
    {
        name: 'Retool',
        careerUrl: 'https://retool.com/careers',
        type: 'Top startup',
        domain: 'Low-Code Internal Tools Platform',
        tags: ['Top startup', 'Developer Tools'],
        description: 'Fast way to build internal tools, connect to any database, and deploy custom workflows.'
    },
    {
        name: 'Airtable',
        careerUrl: 'https://airtable.com/careers',
        type: 'Top startup',
        domain: 'Connected App Platform & Databases',
        tags: ['Top startup', 'Productivity'],
        description: 'Low-code platform for building collaborative applications and relational databases.'
    },
    {
        name: 'Miro',
        careerUrl: 'https://miro.com/careers',
        type: 'Top startup',
        domain: 'Visual Workspace for Innovation',
        tags: ['Top startup', 'Productivity'],
        description: 'Visual collaboration platform enabling distributed teams to innovate and plan together.'
    },
    {
        name: 'GitLab',
        careerUrl: 'https://about.gitlab.com/jobs',
        type: 'Top startup',
        domain: 'The DevSecOps Platform',
        tags: ['Top startup', 'Developer Tools'],
        description: 'Single application for the entire software development lifecycle, from planning to deployment.'
    },
    {
        name: 'Brex',
        careerUrl: 'https://www.brex.com/careers',
        type: 'Top startup',
        domain: 'Corporate Cards & Spend Management',
        tags: ['Top startup', 'Fintech'],
        description: 'AI-powered spend management, corporate credit cards, and global travel platform.'
    },
    {
        name: 'Ramp',
        careerUrl: 'https://ramp.com/careers',
        type: 'Top startup',
        domain: 'Finance Automation & Corporate Cards',
        tags: ['Top startup', 'Fintech'],
        description: 'Ultimate finance platform designed to save businesses time and money with corporate cards.'
    },
    {
        name: 'DoorDash',
        careerUrl: 'https://careers.doordash.com',
        type: 'Top startup',
        domain: 'Local Commerce & Logistics',
        tags: ['Top startup', 'Logistics'],
        description: 'Connecting consumers with their favorite local businesses across 30+ countries.'
    },
    {
        name: 'Instacart',
        careerUrl: 'https://instacart.careers',
        type: 'Top startup',
        domain: 'Online Grocery & Delivery Tech',
        tags: ['Top startup', 'E-Commerce'],
        description: 'Leading grocery technology company in North America partnering with grocers.'
    },
    {
        name: 'ByteDance',
        careerUrl: 'https://jobs.bytedance.com',
        type: 'Top startup',
        domain: 'Content Discovery & Algorithms',
        tags: ['Top startup', 'Social & Big Data'],
        description: 'Global tech company operating TikTok, creating content platforms that inform and inspire.'
    },
    {
        name: 'Postman',
        careerUrl: 'https://www.postman.com/careers',
        type: 'Top startup',
        domain: 'API Lifecycle & Development',
        tags: ['Top startup', 'Developer Platform'],
        description: 'Industry-standard collaboration platform for building, testing, and managing APIs.'
    },

    // ══════════════════════════════════════════════
    // Top High-Growth Asian / Indian Tech Unicorns
    // ══════════════════════════════════════════════
    {
        name: 'Razorpay',
        careerUrl: 'https://razorpay.com/jobs',
        type: 'Top startup',
        domain: 'Fintech, Neo-banking & Payments',
        tags: ['Top startup', 'Fintech'],
        description: 'India’s premier payment gateway and banking suite for modern businesses.'
    },
    {
        name: 'Swiggy',
        careerUrl: 'https://careers.swiggy.com',
        type: 'Top startup',
        domain: 'On-Demand Delivery & Instamart',
        tags: ['Top startup', 'Logistics & Tech'],
        description: 'Leading hyper-local convenience and food delivery platform serving millions daily.'
    },
    {
        name: 'Zomato',
        careerUrl: 'https://www.zomato.com/careers',
        type: 'Top startup',
        domain: 'FoodTech & Blinkit Quick Commerce',
        tags: ['Top startup', 'E-Commerce'],
        description: 'Pioneering restaurant discovery, food delivery, and 10-minute quick commerce with Blinkit.'
    },
    {
        name: 'Zepto',
        careerUrl: 'https://www.zeptonow.com/careers',
        type: 'Top startup',
        domain: 'Quick Commerce & Micro-Warehousing',
        tags: ['Top startup', 'Logistics'],
        description: 'Fastest-growing quick commerce unicorn startup revolutionizing 10-minute grocery delivery.'
    },
    {
        name: 'Zerodha',
        careerUrl: 'https://zerodha.com/careers',
        type: 'Top startup',
        domain: 'Discount Broking & Fintech',
        tags: ['Top startup', 'Fintech'],
        description: 'Bootstrapped fintech giant driving India’s retail capital markets and trading tech.'
    },
    {
        name: 'CRED',
        careerUrl: 'https://cred.club/careers',
        type: 'Top startup',
        domain: 'Fintech & High-Trust Ecosystem',
        tags: ['Top startup', 'Fintech'],
        description: 'Rewarding creditworthy individuals with premium lifestyle and financial products.'
    },
    {
        name: 'Paytm',
        careerUrl: 'https://paytm.com/careers',
        type: 'Top startup',
        domain: 'Payments, Soundbox & Digital Banking',
        tags: ['Top startup', 'Fintech'],
        description: 'Pioneer of mobile QR payments, Soundbox, and digital financial services.'
    },
    {
        name: 'Freshworks',
        careerUrl: 'https://www.freshworks.com/company/careers/',
        type: 'Top startup',
        domain: 'Customer Service & ITSM Cloud SaaS',
        tags: ['Top startup', 'SaaS'],
        description: 'Modern customer engagement and IT service management software for businesses worldwide.'
    },
    {
        name: 'Groww',
        careerUrl: 'https://groww.in/careers',
        type: 'Top startup',
        domain: 'Investment & Wealth Tech Platform',
        tags: ['Top startup', 'Fintech'],
        description: 'Leading digital investment platform simplifying direct mutual funds, stocks, and trading.'
    },
    {
        name: 'Urban Company',
        careerUrl: 'https://www.urbancompany.com/careers',
        type: 'Top startup',
        domain: 'On-Demand Home Services Marketplace',
        tags: ['Top startup', 'Consumer Tech'],
        description: 'Asia’s largest home services platform connecting skilled professionals with households.'
    },
    {
        name: 'Ola',
        careerUrl: 'https://www.olacabs.com/careers',
        type: 'Top startup',
        domain: 'Ride-Hailing & Electric Mobility',
        tags: ['Top startup', 'Mobility'],
        description: 'Transforming urban mobility with ride-hailing and EV manufacturing.'
    },
    {
        name: 'Flipkart',
        careerUrl: 'https://www.flipkartcareers.com',
        type: 'Top startup',
        domain: 'E-Commerce & Supply Chain Tech',
        tags: ['Top startup', 'E-Commerce'],
        description: 'India’s homegrown e-commerce marketplace leading customer tech and supply chain scale.'
    },
    {
        name: 'PhonePe',
        careerUrl: 'https://www.phonepe.com/careers',
        type: 'Top startup',
        domain: 'Digital Payments & Financial Services',
        tags: ['Top startup', 'Fintech'],
        description: 'Leading digital payments company processing billions of UPI transactions monthly.'
    },
    {
        name: 'Meesho',
        careerUrl: 'https://www.meesho.io/jobs',
        type: 'Top startup',
        domain: 'Social Commerce & Retail Tech',
        tags: ['Top startup', 'E-Commerce'],
        description: 'Empowering small businesses and millions of customers through democratized e-commerce.'
    },
    {
        name: 'Capgemini',
        careerUrl: 'https://www.capgemini.com/careers/',
        type: 'MNC',
        domain: 'IT Consulting & Digital Transformation',
        tags: ['MNC', 'IT & Consulting'],
        description: 'Global technology consulting and professional services company.'
    },
    {
        name: 'HCL Tech',
        careerUrl: 'https://www.hcltech.com/careers',
        type: 'MNC',
        domain: 'IT Services & Engineering',
        tags: ['MNC', 'IT & Consulting'],
        description: 'Global technology company delivering IT services, engineering, and digital solutions.'
    },
    {
        name: 'Rubrik',
        careerUrl: 'https://www.rubrik.com/company/careers',
        type: 'MNC',
        domain: 'Cybersecurity & Data Resilience',
        tags: ['MNC', 'Security & Cloud'],
        description: 'Cybersecurity company focused on data security and operational resilience.'
    },
    {
        name: 'Adani',
        careerUrl: 'https://www.adani.com/careers',
        type: 'MNC',
        domain: 'Infrastructure & Energy',
        tags: ['MNC', 'Infrastructure'],
        description: 'Diversified group operating across infrastructure, energy, logistics, and related sectors.'
    },
    {
        name: 'Eternal',
        careerUrl: 'https://www.eternal.com/careers',
        type: 'MNC',
        domain: 'Food Delivery & Quick Commerce',
        tags: ['MNC', 'Consumer Tech'],
        description: 'Indian consumer internet company behind food delivery and quick-commerce platforms.'
    },
    {
        name: 'Jio',
        careerUrl: 'https://careers.jio.com',
        type: 'MNC',
        domain: 'Telecommunications & Digital Services',
        tags: ['MNC', 'Telecommunications'],
        description: 'Indian telecommunications and digital services company.'
    },
    {
        name: 'Microsoft (Intl)',
        careerUrl: 'https://careers.microsoft.com',
        type: 'MNC',
        domain: 'Enterprise, Azure & AI',
        tags: ['MNC', 'Enterprise', 'AI / Cloud'],
        description: 'Microsoft career opportunities for international roles.'
    },
    {
        name: 'Mercer (Intl)',
        careerUrl: 'https://careers.mercer.com',
        type: 'MNC',
        domain: 'Consulting, Benefits & Investments',
        tags: ['MNC', 'Consulting'],
        description: 'Global consulting firm specializing in workforce, health, retirement, and investments.'
    },
    {
        name: 'Cargill',
        careerUrl: 'https://careers.cargill.com',
        type: 'MNC',
        domain: 'Agriculture, Food & Supply Chain',
        tags: ['MNC', 'Agriculture & Food'],
        description: 'Global agriculture and food company connecting producers, customers, and communities.'
    },
    {
        name: 'Josh Technology',
        careerUrl: 'https://www.joshtechnologygroup.com/careers',
        type: 'Top startup',
        domain: 'Software Product Engineering',
        tags: ['Top startup', 'Software & IT'],
        description: 'Software engineering and product development company.'
    },
    {
        name: 'HackerRank',
        careerUrl: 'https://www.hackerrank.com/careers',
        type: 'Top startup',
        domain: 'Developer Skills & Technical Hiring',
        tags: ['Top startup', 'Developer Tools'],
        description: 'Developer skills platform for technical assessments, learning, and hiring.'
    },
    {
        name: 'Walmart',
        careerUrl: 'https://careers.walmart.com',
        type: 'MNC',
        domain: 'Retail, E-Commerce & Supply Chain',
        tags: ['MNC', 'Retail & E-Commerce'],
        description: 'Global retailer operating stores, e-commerce platforms, and large-scale supply chains.'
    },
    {
        name: 'AT&T Data',
        careerUrl: 'https://www.att.jobs',
        type: 'MNC',
        domain: 'Telecommunications & Data',
        tags: ['MNC', 'Telecommunications'],
        description: 'AT&T roles across telecommunications, data, and digital infrastructure.'
    },
    {
        name: 'L&T',
        careerUrl: 'https://www.larsentoubro.com/corporate/careers/',
        type: 'MNC',
        domain: 'Engineering, Construction & Technology',
        tags: ['MNC', 'Engineering'],
        description: 'Indian multinational operating in engineering, construction, manufacturing, and technology.'
    },
    {
        name: 'KPMG',
        careerUrl: 'https://kpmg.com/xx/en/careers.html',
        type: 'MNC',
        domain: 'Audit, Tax & Advisory',
        tags: ['MNC', 'IT & Consulting'],
        description: 'Global professional services network providing audit, tax, and advisory services.'
    },
    {
        name: 'Red Hat',
        careerUrl: 'https://www.redhat.com/en/jobs',
        type: 'MNC',
        domain: 'Enterprise Open Source & Cloud',
        tags: ['MNC', 'Enterprise & Cloud'],
        description: 'Enterprise open-source software company specializing in Linux and hybrid cloud.'
    },
    {
        name: 'Naukri.com',
        careerUrl: 'https://www.infoedge.in/careers',
        type: 'MNC',
        domain: 'Online Recruitment & Job Search',
        tags: ['MNC', 'Recruitment Tech'],
        description: 'Online recruitment platform operated by Info Edge India.'
    },
    {
        name: 'Siemens',
        careerUrl: 'https://www.siemens.com/global/en/company/jobs.html',
        type: 'MNC',
        domain: 'Industrial Technology & Automation',
        tags: ['MNC', 'Industrial Technology'],
        description: 'Global technology company focused on industry, infrastructure, mobility, and healthcare.'
    },
    {
        name: 'Honeywell',
        careerUrl: 'https://careers.honeywell.com',
        type: 'MNC',
        domain: 'Aerospace, Automation & Building Technology',
        tags: ['MNC', 'Industrial Technology'],
        description: 'Global technology company serving aerospace, buildings, and industrial sectors.'
    },
    {
        name: 'Juspay',
        careerUrl: 'https://juspay.io/careers',
        type: 'Top startup',
        domain: 'Payments Infrastructure',
        tags: ['Top startup', 'Fintech'],
        description: 'Payments technology company building payment infrastructure and orchestration platforms.'
    },
    {
        name: 'IPE',
        careerUrl: 'https://www.ipeglobal.com/careers/',
        type: 'MNC',
        domain: 'Development Consulting',
        tags: ['MNC', 'Consulting'],
        description: 'International development consulting and advisory organization.'
    },
    {
        name: 'DeltaX',
        careerUrl: 'https://www.deltax.com/careers',
        type: 'Top startup',
        domain: 'Digital Advertising & Marketing Technology',
        tags: ['Top startup', 'Marketing Technology'],
        description: 'Marketing technology company providing digital advertising and campaign management tools.'
    },
    {
        name: 'CoinSwitch',
        careerUrl: 'https://coinswitch.co/careers',
        type: 'Top startup',
        domain: 'Crypto & Fintech',
        tags: ['Top startup', 'Fintech'],
        description: 'Indian fintech platform offering access to digital assets and investment products.'
    },
    {
        name: 'Anakin',
        careerUrl: 'https://www.anakin.ai/careers',
        type: 'Top startup',
        domain: 'AI & E-Commerce Intelligence',
        tags: ['Top startup', 'AI & Data'],
        description: 'Technology company applying data and AI to e-commerce intelligence.'
    },
    {
        name: 'Joveo (Intl)',
        careerUrl: 'https://www.joveo.com/careers/',
        type: 'Top startup',
        domain: 'AI-Powered Recruitment Marketing',
        tags: ['Top startup', 'Recruitment Tech'],
        description: 'Global recruitment marketing platform using AI and data to optimize hiring.'
    },
    {
        name: 'Navi',
        careerUrl: 'https://navi.com/careers',
        type: 'Top startup',
        domain: 'Digital Lending & Financial Services',
        tags: ['Top startup', 'Fintech'],
        description: 'Indian financial services company offering digital lending, insurance, and investment products.'
    },
    {
        name: 'Demandbase',
        careerUrl: 'https://www.demandbase.com/careers/',
        type: 'MNC',
        domain: 'B2B Marketing & Sales Intelligence',
        tags: ['MNC', 'Marketing Technology'],
        description: 'B2B go-to-market platform for account-based marketing, sales, and advertising.'
    },
    {
        name: 'JP Morgan',
        careerUrl: 'https://careers.jpmorgan.com',
        type: 'MNC',
        domain: 'Global Banking & Financial Technology',
        tags: ['MNC', 'Fintech'],
        description: 'Global financial services firm with technology careers across banking and markets.'
    },
    {
        name: 'ElevenLabs (Intl)',
        careerUrl: 'https://elevenlabs.io/careers',
        type: 'Top startup',
        domain: 'Voice AI & Audio Synthesis',
        tags: ['Top startup', 'AI Audio'],
        description: 'International career opportunities at the voice AI and audio technology company.'
    },
    {
        name: 'Tesla (Intl)',
        careerUrl: 'https://www.tesla.com/careers',
        type: 'MNC',
        domain: 'Automotive AI, Robotics & Energy',
        tags: ['MNC', 'AI & Hardware'],
        description: 'International career opportunities in electric vehicles, robotics, and clean energy.'
    },

    // ══════════════════════════════════════════════
    // Additional Technology, Consumer & Services Companies
    // ══════════════════════════════════════════════
    {
        name: 'BrowserStack',
        careerUrl: 'https://www.browserstack.com/careers',
        type: 'Top startup',
        domain: 'Browser Testing & Developer Tools',
        tags: ['Top startup', 'Developer Tools'],
        description: 'Cloud-based testing platform for web and mobile applications.'
    },
    {
        name: 'Hasura',
        careerUrl: 'https://hasura.io/careers',
        type: 'Top startup',
        domain: 'GraphQL & Data APIs',
        tags: ['Top startup', 'Developer Tools'],
        description: 'Developer platform for building APIs over databases and services.'
    },
    {
        name: 'Chargebee',
        careerUrl: 'https://www.chargebee.com/careers/',
        type: 'Top startup',
        domain: 'Subscription Billing & Revenue Operations',
        tags: ['Top startup', 'SaaS'],
        description: 'Subscription billing and revenue management platform.'
    },
    {
        name: 'Dream11',
        careerUrl: 'https://www.dream11.com/careers',
        type: 'Top startup',
        domain: 'Fantasy Sports & Consumer Technology',
        tags: ['Top startup', 'Consumer Tech'],
        description: 'Indian fantasy sports platform and sports technology company.'
    },
    {
        name: 'BigBasket',
        careerUrl: 'https://www.bigbasket.com/careers/',
        type: 'Top startup',
        domain: 'Online Grocery & Retail',
        tags: ['Top startup', 'E-Commerce'],
        description: 'Online grocery and food delivery platform.'
    },
    {
        name: 'BookMyShow',
        careerUrl: 'https://in.bookmyshow.com/careers',
        type: 'Top startup',
        domain: 'Entertainment Ticketing & Experiences',
        tags: ['Top startup', 'Consumer Tech'],
        description: 'Ticketing and discovery platform for movies, events, and live entertainment.'
    },
    {
        name: 'MakeMyTrip',
        careerUrl: 'https://careers.makemytrip.com/',
        type: 'MNC',
        domain: 'Travel & Hospitality Technology',
        tags: ['MNC', 'Travel Tech'],
        description: 'Online travel company offering flight, hotel, and holiday bookings.'
    },
    {
        name: 'Lenskart',
        careerUrl: 'https://careers.lenskart.com/',
        type: 'Top startup',
        domain: 'Eyewear & Retail Technology',
        tags: ['Top startup', 'Consumer Tech'],
        description: 'Omnichannel eyewear retailer combining online services and physical stores.'
    },
    {
        name: 'CoinDCX',
        careerUrl: 'https://coindcx.com/careers/',
        type: 'Top startup',
        domain: 'Digital Assets & Fintech',
        tags: ['Top startup', 'Fintech'],
        description: 'Indian digital asset platform and cryptocurrency exchange.'
    },
    {
        name: 'InMobi',
        careerUrl: 'https://www.inmobi.com/company/careers/',
        type: 'MNC',
        domain: 'Mobile Advertising & Marketing Technology',
        tags: ['MNC', 'Marketing Technology'],
        description: 'Global mobile advertising and marketing technology company.'
    },
    {
        name: 'Harness',
        careerUrl: 'https://www.harness.io/company/careers',
        type: 'Top startup',
        domain: 'Software Delivery & Developer Platform',
        tags: ['Top startup', 'Developer Tools'],
        description: 'Software delivery platform for continuous integration, deployment, and testing.'
    },
    {
        name: 'DevRev',
        careerUrl: 'https://devrev.ai/careers',
        type: 'Top startup',
        domain: 'Customer Support & Product Development',
        tags: ['Top startup', 'AI & SaaS'],
        description: 'AI-powered platform connecting customer support and product development workflows.'
    },
    {
        name: 'Druva',
        careerUrl: 'https://www.druva.com/about/careers',
        type: 'MNC',
        domain: 'Cloud Data Protection & Security',
        tags: ['MNC', 'Security & Cloud'],
        description: 'Cloud-native data protection and cyber resilience platform.'
    },
    {
        name: 'Airtel',
        careerUrl: 'https://www.airtel.in/careers/',
        type: 'MNC',
        domain: 'Telecommunications & Digital Services',
        tags: ['MNC', 'Telecommunications'],
        description: 'Telecommunications and digital services provider operating across multiple markets.'
    },
    {
        name: 'SAP Labs',
        careerUrl: 'https://jobs.sap.com/',
        type: 'MNC',
        domain: 'Enterprise Software & Product Engineering',
        tags: ['MNC', 'Enterprise SaaS'],
        description: 'SAP engineering and product development organization.'
    },
    {
        name: 'HP',
        careerUrl: 'https://jobs.hp.com/',
        type: 'MNC',
        domain: 'Personal Computing & Printing',
        tags: ['MNC', 'Hardware'],
        description: 'Global technology company focused on personal systems, printing, and related services.'
    },
    {
        name: 'PayU',
        careerUrl: 'https://careers.payu.com/',
        type: 'MNC',
        domain: 'Digital Payments & Fintech',
        tags: ['MNC', 'Fintech'],
        description: 'Global fintech company providing online payment and financial services.'
    },
    {
        name: 'Nagarro',
        careerUrl: 'https://www.nagarro.com/en/careers',
        type: 'MNC',
        domain: 'Digital Engineering & IT Consulting',
        tags: ['MNC', 'IT & Consulting'],
        description: 'Global digital engineering and technology consulting company.'
    },
    {
        name: 'Mu Sigma',
        careerUrl: 'https://www.mu-sigma.com/careers/',
        type: 'MNC',
        domain: 'Decision Sciences & Data Analytics',
        tags: ['MNC', 'Data & Analytics'],
        description: 'Decision sciences company using data analytics to support business decisions.'
    },
    {
        name: 'Fractal Analytics',
        careerUrl: 'https://fractal.ai/careers/',
        type: 'MNC',
        domain: 'Artificial Intelligence & Analytics',
        tags: ['MNC', 'AI & Data'],
        description: 'Enterprise AI and analytics company supporting data-driven decision-making.'
    },
    {
        name: 'Tata Elxsi',
        careerUrl: 'https://www.tataelxsi.com/careers',
        type: 'MNC',
        domain: 'Design, Engineering & Technology',
        tags: ['MNC', 'Engineering'],
        description: 'Design and technology services company serving automotive, media, and healthcare sectors.'
    },
    {
        name: 'Persistent Systems',
        careerUrl: 'https://www.persistent.com/careers/',
        type: 'MNC',
        domain: 'Software Engineering & Digital Transformation',
        tags: ['MNC', 'IT & Consulting'],
        description: 'Technology services company focused on software engineering and digital transformation.'
    },
    {
        name: 'Thoughtworks',
        careerUrl: 'https://www.thoughtworks.com/careers',
        type: 'MNC',
        domain: 'Software Consulting & Digital Engineering',
        tags: ['MNC', 'IT & Consulting'],
        description: 'Technology consultancy focused on software design, engineering, and delivery.'
    },
    {
        name: 'EPAM Systems',
        careerUrl: 'https://www.epam.com/careers',
        type: 'MNC',
        domain: 'Digital Engineering & Product Development',
        tags: ['MNC', 'IT & Consulting'],
        description: 'Global digital engineering and product development services company.'
    },
    {
        name: 'Myntra',
        careerUrl: 'https://careers.myntra.com/',
        type: 'Top startup',
        domain: 'Fashion E-Commerce & Retail Technology',
        tags: ['Top startup', 'E-Commerce'],
        description: 'Indian fashion e-commerce platform.'
    }
];

const COMPANY_MARKS = new Map([
    ['Google', ['@']], ['Microsoft', ['@']], ['Amazon', ['@']], ['Meta', ['@']], ['Netflix', ['@']],
    ['PhonePe', ['@']], ['Paytm', ['@']], ['Cognizant', ['@', '*']], ['Accenture', ['*']], ['IBM', ['*']],
    ['Capgemini', ['*']], ['HCL Tech', ['*']], ['Rubrik', ['@']], ['TCS', ['*']], ['Swiggy', ['@']],
    ['NVIDIA', ['@']], ['Anthropic', ['@']], ['OpenAI', ['@']], ['PayPal', ['*']], ['Salesforce', ['*']],
    ['Microsoft (Intl)', ['@']], ['Mercer (Intl)', ['@']], ['Infosys', ['*']], ['Cargill', ['*']],
    ['Josh Technology', ['*']], ['CRED', ['@']], ['MongoDB', ['@']], ['HackerRank', ['@']], ['Apple', ['@']],
    ['Wipro', ['*']], ['Adobe', ['@']], ['Oracle', ['@']], ['Cisco', ['@']], ['Atlassian', ['@']],
    ['Walmart', ['@']], ['AT&T Data', ['@']], ['Samsung', ['@']], ['ServiceNow', ['*']], ['LinkedIn', ['@']],
    ['Groww', ['@']], ['Postman', ['*']], ['KPMG', ['*']], ['Red Hat', ['*']], ['GitLab', ['*']],
    ['Naukri.com', ['*']], ['Siemens', ['*']], ['Juspay', ['*']], ['IPE', ['*']], ['Qualcomm', ['@']],
    ['DeltaX', ['*']], ['CoinSwitch', ['@']], ['Anakin', ['*']], ['Joveo (Intl)', ['@']], ['Navi', ['*']],
    ['Cursor', ['@']], ['ElevenLabs (Intl)', ['*']], ['Flipkart', ['*']], ['JP Morgan', ['@']],
    ['Mastercard', ['*']], ['Tesla (Intl)', ['*']], ['Visa', ['*']], ['Goldman Sachs', ['@']]
]);

for (const company of CURATED_COMPANIES) {
    const marks = COMPANY_MARKS.get(company.name);
    if (marks) {
        company.tags.push(...marks.filter(mark => !company.tags.includes(mark)));
    }
}

let state = {
    search: '',
    selectedTag: 'all',
    sortBy: 'recommended',
    trackedApplications: [],
    unifiedCompanies: []
};

if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        Utils.renderSidebar('career-focus');
        initEventListeners();
        refreshData();
    });
}

function currentUserId() {
    const user = Storage.getCurrentUser() || Storage.getGuestUser();
    return user.id;
}

function initEventListeners() {
    // Search input
    const searchInput = document.getElementById('careerSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            state.search = e.target.value.trim().toLowerCase();
            renderCompanyGrid();
        });
    }

    // Sort select
    const sortSelect = document.getElementById('careerSort');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            state.sortBy = e.target.value;
            renderCompanyGrid();
        });
    }

    // Filter Chips
    const chipsContainer = document.getElementById('careerTagChips');
    if (chipsContainer) {
        chipsContainer.addEventListener('click', (e) => {
            const chip = e.target.closest('.career-chip');
            if (!chip) return;
            chipsContainer.querySelectorAll('.career-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            state.selectedTag = chip.dataset.tag || 'all';
            renderCompanyGrid();
        });
    }

    // Quick Paste Banner Form
    const quickPasteForm = document.getElementById('quickPasteForm');
    if (quickPasteForm) {
        quickPasteForm.addEventListener('submit', handleQuickPaste);
    }

    // Modal Events
    const openModalBtn = document.getElementById('openAddCareerModalBtn');
    if (openModalBtn) {
        openModalBtn.addEventListener('click', () => openTrackModal());
    }

    const closeModalBtn = document.getElementById('closeCareerModal');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeTrackModal);
    }

    const cancelModalBtn = document.getElementById('cancelCareerEdit');
    if (cancelModalBtn) {
        cancelModalBtn.addEventListener('click', closeTrackModal);
    }

    const careerForm = document.getElementById('careerFocusForm');
    if (careerForm) {
        careerForm.addEventListener('submit', handleSaveCompany);
    }

    // Grid Action Delegation
    const grid = document.getElementById('careerGrid');
    if (grid) {
        grid.addEventListener('click', handleGridAction);
    }

    const applicationDetailsForm = document.getElementById('applicationDetailsForm');
    if (applicationDetailsForm) {
        applicationDetailsForm.addEventListener('submit', handleSaveApplicationDetails);
    }

    const closeApplicationDetails = document.getElementById('closeApplicationDetails');
    const cancelApplicationDetails = document.getElementById('cancelApplicationDetails');
    if (closeApplicationDetails) closeApplicationDetails.addEventListener('click', closeApplicationDetailsModal);
    if (cancelApplicationDetails) cancelApplicationDetails.addEventListener('click', closeApplicationDetailsModal);

    const applicationDetailsModal = document.getElementById('applicationDetailsModal');
    if (applicationDetailsModal) {
        applicationDetailsModal.addEventListener('click', (e) => {
            if (e.target.id === 'applicationDetailsModal') closeApplicationDetailsModal();
        });
    }

    // Close on Escape or backdrop click
    const modal = document.getElementById('careerFocusModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target.id === 'careerFocusModal') closeTrackModal();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeTrackModal();
            closeApplicationDetailsModal();
        }
    });
}

export function refreshData() {
    const userId = currentUserId();
    state.trackedApplications = Storage.getCompanyApplications(userId) || [];
    state.unifiedCompanies = buildUnifiedCompanies(CURATED_COMPANIES, state.trackedApplications);
    updateStats();
    renderCompanyGrid();
}

/**
 * Merges curated companies with linked tracker entries and combines duplicate names.
 */
export function buildUnifiedCompanies(curatedList, trackedList) {
    const result = [];
    const trackedByName = new Map();
    for (const app of trackedList) {
        const key = normalizeCompanyName(app.company);
        if (!key) continue;
        const group = trackedByName.get(key) || [];
        group.push(app);
        trackedByName.set(key, group);
    }

    const mergedTracked = new Map(
        [...trackedByName].map(([key, applications]) => [key, mergeTrackedApplications(applications)])
    );
    const matchedTrackedNames = new Set();
    const curatedNames = new Set();

    // 1. Process Curated List & check if user has tracked them
    for (const item of curatedList) {
        const itemKey = normalizeCompanyName(item.name);
        if (!itemKey || curatedNames.has(itemKey)) continue;
        curatedNames.add(itemKey);
        const tracked = mergedTracked.get(itemKey);

        if (tracked) {
            matchedTrackedNames.add(itemKey);
            result.push({
                ...item,
                careerUrl: tracked.companyUrl || item.careerUrl,
                jobUrl: tracked.jobUrl || '',
                isTracked: true,
                pinned: tracked.pinned === true,
                status: tracked.status || 'Interested',
                role: tracked.role || '',
                location: tracked.location || '',
                notes: tracked.notes || '',
                applications: tracked.applications,
                trackedId: tracked.id,
                appliedDate: tracked.appliedDate || '',
                updatedAt: tracked.updatedAt || tracked.createdAt || '',
                source: 'both' // Curated + Tracked by user
            });
        } else {
            result.push({
                ...item,
                jobUrl: '',
                isTracked: false,
                pinned: false,
                status: null,
                role: '',
                location: '',
                notes: '',
                applications: [],
                trackedId: null,
                appliedDate: '',
                updatedAt: '',
                source: 'curated'
            });
        }
    }

    // 2. Add linked companies from Company Tracker that are not in the curated list.
    for (const [key, app] of mergedTracked) {
        if (!matchedTrackedNames.has(key) && app.companyUrl) {
            const appType = app.companyType || 'MNC'; // default or custom
            const tags = ['From Company Tracker'];
            if (app.companyType) {
                tags.push(app.companyType);
            }
            if (app.pinned) {
                tags.push('Pinned');
            }

            result.push({
                name: app.company,
                careerUrl: app.companyUrl,
                jobUrl: app.jobUrl || '',
                type: appType,
                domain: app.location || 'Pasted Career URL',
                tags,
                description: app.notes || (app.role ? `Tracked role: ${app.role}` : 'Added via Company Tracker.'),
                isTracked: true,
                pinned: app.pinned === true,
                status: app.status || 'Interested',
                role: app.role || '',
                location: app.location || '',
                notes: app.notes || '',
                applications: app.applications,
                trackedId: app.id,
                appliedDate: app.appliedDate || '',
                updatedAt: app.updatedAt || app.createdAt || '',
                source: 'tracker-only'
            });
        }
    }

    return result;
}

function normalizeCompanyName(name) {
    return String(name || '').trim().replace(/\s+/g, ' ').toLowerCase();
}

function mergeTrackedApplications(applications) {
    const sorted = [...applications].sort((a, b) =>
        String(b.updatedAt || b.createdAt || '').localeCompare(String(a.updatedAt || a.createdAt || ''))
    );
    const merged = { ...sorted[0] };
    const fields = [
        'company', 'role', 'companyType', 'status', 'location', 'expectedSalary',
        'followUpDate', 'companyUrl', 'jobUrl', 'appliedDate'
    ];

    for (const field of fields) {
        const value = sorted.find(application => String(application[field] || '').trim())?.[field];
        if (value) merged[field] = value;
    }

    merged.company = String(merged.company || '').trim().replace(/\s+/g, ' ');
    merged.pinned = sorted.some(application => application.pinned === true);
    merged.notes = [...new Set(sorted.map(application => String(application.notes || '').trim()).filter(Boolean))]
        .join('\n');
    merged.applications = sorted;
    return merged;
}

function updateStats() {
    const list = state.unifiedCompanies;
    const totalCount = list.length;
    const mncCount = list.filter(c => c.type === 'MNC' || c.tags.includes('MNC')).length;
    const startupCount = list.filter(c => c.type === 'Top startup' || c.tags.includes('Top startup')).length;
    const trackedCount = list.filter(c => c.isTracked).length;

    const elTotal = document.getElementById('statTotalCompanies');
    if (elTotal) elTotal.textContent = String(totalCount);

    const elMnc = document.getElementById('statMncCount');
    if (elMnc) elMnc.textContent = String(mncCount);

    const elStartup = document.getElementById('statStartupCount');
    if (elStartup) elStartup.textContent = String(startupCount);

    const elTracked = document.getElementById('statTrackedCount');
    if (elTracked) elTracked.textContent = String(trackedCount);

    // Update chip counts
    updateChipBadge('all', totalCount);
    updateChipBadge('mnc', mncCount);
    updateChipBadge('startup', startupCount);
    updateChipBadge('faang', list.filter(c => c.tags.includes('FAANG')).length);
    updateChipBadge('tracker', trackedCount);
    updateChipBadge('pinned', list.filter(c => c.pinned).length);
}

function updateChipBadge(tagKey, count) {
    const chip = document.querySelector(`.career-chip[data-tag="${tagKey}"] .career-chip-count`);
    if (chip) chip.textContent = String(count);
}

function renderCompanyGrid() {
    const grid = document.getElementById('careerGrid');
    if (!grid) return;

    const query = state.search;
    const tag = state.selectedTag;
    const sort = state.sortBy;

    const filtered = state.unifiedCompanies.filter(company => {
        // Tag filter
        if (tag === 'mnc' && company.type !== 'MNC' && !company.tags.includes('MNC')) return false;
        if (tag === 'startup' && company.type !== 'Top startup' && !company.tags.includes('Top startup')) return false;
        if (tag === 'faang' && !company.tags.includes('FAANG')) return false;
        if (tag === 'tracker' && !company.isTracked) return false;
        if (tag === 'pinned' && !company.pinned) return false;

        // Search filter
        if (query) {
            const matchName = company.name.toLowerCase().includes(query);
            const matchDomain = (company.domain || '').toLowerCase().includes(query);
            const matchRole = (company.role || '').toLowerCase().includes(query);
            const matchDesc = (company.description || '').toLowerCase().includes(query);
            const matchTags = company.tags.some(t => t.toLowerCase().includes(query));
            if (!matchName && !matchDomain && !matchRole && !matchDesc && !matchTags) {
                return false;
            }
        }

        return true;
    });

    // Sorting
    filtered.sort((a, b) => {
        if (sort === 'name') {
            return a.name.localeCompare(b.name);
        }
        if (sort === 'tracked') {
            if (a.isTracked && !b.isTracked) return -1;
            if (!a.isTracked && b.isTracked) return 1;
            return a.name.localeCompare(b.name);
        }
        if (sort === 'category') {
            return a.type.localeCompare(b.type) || a.name.localeCompare(b.name);
        }
        // Recommended: Tracked/Pinned first, then Curated
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        if (a.isTracked !== b.isTracked) return a.isTracked ? -1 : 1;
        return a.name.localeCompare(b.name);
    });

    grid.setAttribute('aria-busy', 'false');

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="career-empty">
                <div class="career-empty-icon" aria-hidden="true">${Utils.icon('target')}</div>
                <h3>No focus companies found</h3>
                <p>No companies match your current search or tag filters. Try clearing filters or paste a career URL above.</p>
                <button class="btn btn-primary" onclick="window.clearCareerFilters()">Clear All Filters</button>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(renderCompanyCard).join('');
}

if (typeof window !== 'undefined') {
    window.clearCareerFilters = () => {
        state.search = '';
        state.selectedTag = 'all';
        const searchInput = document.getElementById('careerSearch');
        if (searchInput) searchInput.value = '';
        document.querySelectorAll('.career-chip').forEach(c => {
            c.classList.toggle('active', c.dataset.tag === 'all');
        });
        renderCompanyGrid();
    };
}

function renderCompanyCard(company) {
    const isMnc = company.type === 'MNC' || company.tags.includes('MNC');
    const isStartup = company.type === 'Top startup' || company.tags.includes('Top startup');
    const isFaang = company.tags.includes('FAANG');
    const isCustom = company.source === 'tracker-only';

    let avatarClass = 'avatar-custom';
    if (isFaang) avatarClass = 'avatar-faang';
    else if (isMnc) avatarClass = 'avatar-mnc';
    else if (isStartup) avatarClass = 'avatar-startup';

    const safeCareerUrl = getSafeUrl(company.careerUrl);
    const safeJobUrl = getSafeUrl(company.jobUrl);

    // Tags rendering
    const tagsHtml = [];
    if (company.source === 'tracker-only' || company.isTracked) {
        tagsHtml.push(`<span class="career-tag tag-tracker">${Utils.icon('clipboard-list')} In Tracker</span>`);
    }
    if (isFaang) {
        tagsHtml.push(`<span class="career-tag tag-faang">FAANG</span>`);
    }
    if (isMnc) {
        tagsHtml.push(`<span class="career-tag tag-mnc">MNC</span>`);
    }
    if (isStartup) {
        tagsHtml.push(`<span class="career-tag tag-startup">Top startup</span>`);
    }
    if (company.status) {
        const statusClass = `status-${company.status.toLowerCase()}`;
        tagsHtml.push(`<span class="career-tag tag-status ${Utils.escapeHtml(statusClass)}">${Utils.escapeHtml(company.status)}</span>`);
    }
    for (const mark of company.tags.filter(tag => tag === '@' || tag === '*')) {
        tagsHtml.push(`<span class="career-tag tag-marker">${Utils.escapeHtml(mark)}</span>`);
    }

    const cardClass = [
        'career-card',
        company.isTracked ? 'is-tracked' : '',
        company.source === 'tracker-only' ? 'from-tracker-only' : ''
    ].filter(Boolean).join(' ');

    return `
        <article class="${cardClass}" data-company-name="${Utils.escapeHtml(company.name)}">
            <div class="career-card-top">
                <div class="career-avatar ${avatarClass}" aria-hidden="true">
                    ${Utils.escapeHtml(company.name.slice(0, 2).toUpperCase())}
                </div>
                <div class="career-card-tags">
                    ${company.pinned ? `<span class="company-pin-badge">${Utils.icon('pin')} Pinned</span>` : ''}
                    ${tagsHtml.join('')}
                </div>
            </div>

            <h2 class="career-card-title">
                ${Utils.escapeHtml(company.name)}
            </h2>

            <div class="career-card-subtitle">
                <span>${Utils.icon('tag')} ${Utils.escapeHtml(company.type)}</span>
                <span>•</span>
                <span>${Utils.icon('map-pin')} ${Utils.escapeHtml(company.domain || 'Global')}</span>
            </div>

            <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 12px; line-height: 1.45;">
                ${Utils.escapeHtml(company.description || '')}
            </p>

            ${company.isTracked ? (company.applications || [company]).map(application => `
                <div class="career-tracked-note">
                    <strong>${Utils.icon('target')} Role: ${Utils.escapeHtml(application.role || 'Not set')}</strong>
                    ${application.location ? `<span>Location: ${Utils.escapeHtml(application.location)}</span>` : ''}
                    <span>${Utils.icon('calendar-days')} Applied: ${application.appliedDate ? Utils.escapeHtml(Utils.formatDate(application.appliedDate)) : 'Date not set'}</span>
                    ${application.status ? `<span>Stage: ${Utils.escapeHtml(application.status)}</span>` : ''}
                    ${application.id ? `
                        <button class="btn btn-outline btn-sm career-application-edit" type="button"
                            data-action="edit-application" data-application-id="${Utils.escapeHtml(application.id)}">
                            ${Utils.icon('pencil')} Edit role &amp; date
                        </button>
                    ` : ''}
                </div>
            `).join('') : ''}

            ${safeCareerUrl ? `
                <div class="career-url-snippet" title="${Utils.escapeHtml(safeCareerUrl)}">
                    <span>${Utils.icon('globe')} ${Utils.escapeHtml(safeCareerUrl)}</span>
                </div>
            ` : ''}

            <div class="career-card-actions">
                ${safeCareerUrl ? `
                    <a href="${Utils.escapeHtml(safeCareerUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-visit-career" id="visit_${Utils.escapeHtml(company.name.replace(/\s+/g, '_'))}">
                        ${Utils.icon('globe')} Visit Career Page ↗
                    </a>
                ` : `
                    <button class="btn btn-outline" type="button" data-action="add-url" data-company="${Utils.escapeHtml(company.name)}">
                        ${Utils.icon('link')} Add Career URL
                    </button>
                `}

                ${safeJobUrl ? `
                    <a href="${Utils.escapeHtml(safeJobUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" title="View specific job posting">
                        ${Utils.icon('briefcase-business')} Job Posting ↗
                    </a>
                ` : ''}

                ${!company.isTracked ? `
                    <button class="btn btn-track-action" type="button" data-action="track" data-company="${Utils.escapeHtml(company.name)}">
                        ＋ Track Company
                    </button>
                ` : ''}
            </div>
        </article>
    `;
}

function handleGridAction(event) {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const action = button.dataset.action;
    const companyName = button.dataset.company;
    if (action === 'edit-application') {
        openApplicationDetailsModal(button.dataset.applicationId);
        return;
    }

    const company = state.unifiedCompanies.find(c => c.name === companyName);
    if (!company) return;

    if (action === 'track' || action === 'add-url') {
        openTrackModal(company);
    }
}

function handleQuickPaste(event) {
    event.preventDefault();
    const input = document.getElementById('quickCareerUrl');
    const rawUrl = input.value.trim();
    const safeUrl = getSafeUrl(rawUrl);

    if (!safeUrl) {
        Utils.showToast('Please enter a valid http or https URL.', 'error');
        return;
    }

    // Auto-detect company name from domain if possible
    let detectedName = '';
    try {
        const parsed = new URL(safeUrl);
        const parts = parsed.hostname.replace('www.', '').replace('careers.', '').replace('jobs.', '').split('.');
        if (parts.length > 0 && parts[0]) {
            detectedName = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
        }
    } catch {
        // fallback
    }

    openTrackModal({
        name: detectedName,
        careerUrl: safeUrl,
        type: 'MNC',
        status: 'Interested',
        role: ''
    });

    input.value = '';
}

function openTrackModal(prefill = null) {
    const form = document.getElementById('careerFocusForm');
    form.reset();

    const titleEl = document.getElementById('careerModalTitle');
    const idInput = document.getElementById('careerModalCompanyId');
    const nameInput = document.getElementById('modalCompanyName');
    const typeInput = document.getElementById('modalCompanyType');
    const urlInput = document.getElementById('modalCareerUrl');
    const jobUrlInput = document.getElementById('modalJobUrl');
    const roleInput = document.getElementById('modalJobRole');
    const appliedDateInput = document.getElementById('modalAppliedDate');
    const statusInput = document.getElementById('modalApplicationStatus');
    const pinnedInput = document.getElementById('modalCompanyPinned');
    const notesInput = document.getElementById('modalCompanyNotes');

    if (prefill) {
        titleEl.textContent = prefill.isTracked ? `Edit ${prefill.name} in Tracker` : `Track ${prefill.name || 'Company'}`;
        idInput.value = prefill.trackedId || '';
        nameInput.value = prefill.name || '';
        typeInput.value = prefill.type || 'MNC';
        urlInput.value = prefill.careerUrl || '';
        jobUrlInput.value = prefill.jobUrl || '';
        roleInput.value = prefill.role || '';
        appliedDateInput.value = prefill.appliedDate || '';
        statusInput.value = prefill.status || 'Interested';
        pinnedInput.checked = prefill.pinned === true;
        notesInput.value = prefill.notes || '';
    } else {
        titleEl.textContent = 'Add Goal Career Focus Company';
        idInput.value = '';
        nameInput.value = '';
        typeInput.value = 'MNC';
        urlInput.value = '';
        jobUrlInput.value = '';
        roleInput.value = '';
        appliedDateInput.value = '';
        statusInput.value = 'Interested';
        pinnedInput.checked = false;
        notesInput.value = '';
    }

    document.getElementById('careerFocusModal').style.display = 'flex';
    nameInput.focus();
}

function closeTrackModal() {
    const modal = document.getElementById('careerFocusModal');
    if (modal) modal.style.display = 'none';
}

function openApplicationDetailsModal(applicationId) {
    const application = state.trackedApplications.find(item => item.id === applicationId);
    if (!application) {
        Utils.showToast('This tracked application could not be found.', 'error');
        return;
    }

    document.getElementById('applicationDetailsId').value = application.id;
    document.getElementById('applicationDetailsCompany').textContent = application.company;
    document.getElementById('applicationDetailsRole').value = application.role || '';
    document.getElementById('applicationDetailsDate').value = application.appliedDate || '';
    document.getElementById('applicationDetailsModal').style.display = 'flex';
    document.getElementById('applicationDetailsRole').focus();
}

function closeApplicationDetailsModal() {
    const modal = document.getElementById('applicationDetailsModal');
    if (modal) modal.style.display = 'none';
}

function handleSaveApplicationDetails(event) {
    event.preventDefault();
    const userId = currentUserId();
    const applicationId = document.getElementById('applicationDetailsId').value;
    const application = state.trackedApplications.find(item => item.id === applicationId);
    if (!application) {
        Utils.showToast('This tracked application could not be found.', 'error');
        closeApplicationDetailsModal();
        return;
    }

    Storage.upsertCompanyApplication(userId, {
        ...application,
        role: document.getElementById('applicationDetailsRole').value.trim(),
        appliedDate: document.getElementById('applicationDetailsDate').value,
        updatedAt: new Date().toISOString()
    });
    closeApplicationDetailsModal();
    refreshData();
    Utils.showToast(`${application.company} role and application date updated.`);
}

function handleSaveCompany(event) {
    event.preventDefault();
    const userId = currentUserId();
    const id = document.getElementById('careerModalCompanyId').value;
    const name = document.getElementById('modalCompanyName').value.trim();
    const companyType = document.getElementById('modalCompanyType').value;
    const careerUrlInput = document.getElementById('modalCareerUrl').value.trim();
    const jobUrlInput = document.getElementById('modalJobUrl').value.trim();
    const role = document.getElementById('modalJobRole').value.trim();
    const appliedDateInput = document.getElementById('modalAppliedDate').value;
    const status = document.getElementById('modalApplicationStatus').value;
    const pinned = document.getElementById('modalCompanyPinned').checked;
    const notes = document.getElementById('modalCompanyNotes').value.trim();

    const companyUrl = getSafeUrl(careerUrlInput);
    const jobUrl = getSafeUrl(jobUrlInput);

    if (careerUrlInput && !companyUrl) {
        Utils.showToast('Please enter a valid HTTP or HTTPS career URL.', 'error');
        return;
    }
    if (jobUrlInput && !jobUrl) {
        Utils.showToast('Please enter a valid HTTP or HTTPS job URL.', 'error');
        return;
    }

    const matchingApplications = state.trackedApplications.filter(application =>
        (id && application.id === id) || normalizeCompanyName(application.company) === normalizeCompanyName(name)
    );
    const existing = matchingApplications.length ? mergeTrackedApplications(matchingApplications) : null;

    const timestamp = new Date().toISOString();
    const application = {
        id: id || (existing ? existing.id : Utils.generateId()),
        userId,
        company: name,
        role,
        companyType,
        status,
        pinned,
        location: existing ? existing.location || '' : 'Remote / Hybrid',
        expectedSalary: existing ? existing.expectedSalary || '' : '',
        appliedDate: appliedDateInput || (existing ? '' : (status === 'Applied' ? timestamp.split('T')[0] : '')),
        followUpDate: existing ? existing.followUpDate || '' : '',
        companyUrl: companyUrl || (existing ? existing.companyUrl : ''),
        jobUrl: jobUrl || (existing ? existing.jobUrl : ''),
        notes,
        createdAt: existing ? existing.createdAt : timestamp,
        updatedAt: timestamp
    };

    const matchingIds = new Set(matchingApplications.map(item => item.id));
    const remainingApplications = state.trackedApplications.filter(item => !matchingIds.has(item.id));
    Storage.saveCompanyApplications(userId, [...remainingApplications, application]);
    closeTrackModal();
    refreshData();
    Utils.showToast(`${name} saved! Synced with Company Tracker.`);
}

export function getSafeUrl(value) {
    if (!value) return '';
    try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
    } catch {
        return '';
    }
}
