// Single source of truth for the portfolio content.
// Facts come from the LinkedIn profile and ENGINEERING_PROFILE.md (Nov 2026).
// Keep the payment aggregator unnamed and the gaming platform confidential.

export const person = {
  name: 'Abuthakir S',
  title: 'Software Engineer (SDE-I)',
  company: 'Assure Technologies',
  location: 'Dubai, UAE',
  email: 'abuiron80@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abuthakir-s/',
  github: 'https://github.com/abuiron',
  resume: 'https://drive.google.com/file/d/1-QjvTyOWzQenUXMdZx75u94Kiv60SXlw/view?usp=drivesdk',
  openTo: 'Software Engineering, FinTech, DevOps and AI roles · UAE/GCC or remote',
  // rotating word in the hero: "I build ___"
  builds: ['payment systems', '3D web experiences', 'microservices', 'cloud infrastructure', 'AI agents', 'products that ship'],
};

export const chapters = [
  { id: 'top', n: '00', label: 'Intro' },
  { id: 'who', n: '01', label: 'Who I am' },
  { id: 'skills', n: '02', label: 'Skill tour' },
  { id: 'delivery', n: '03', label: 'How I deliver' },
  { id: 'work', n: '04', label: 'Work' },
  { id: 'journey', n: '05', label: 'Journey' },
  { id: 'proof', n: '06', label: 'Under pressure' },
  { id: 'contact', n: '07', label: 'Contact' },
];

// Words wrapped in *stars* light up in the accent colour.
export const manifesto =
  "I'm Abuthakir, a software engineer in Dubai who builds *fintech* products. I don't stop at a screen or an endpoint. I design the *interface*, build the *APIs*, ship the *containers*, run the *cluster*, and stay for the *fix* when production breaks. Then I *automate* the work nobody should do twice.";

export const roles = [
  {
    n: '01',
    title: 'The Builder',
    line: 'I take a product from the first screen to launch day.',
    proof: ['The complete FraudBuster UI', 'A real-time gaming platform on 8+ services, end to end', '3 company websites, one with a Three.js 3D model', '10+ live e-commerce stores'],
  },
  {
    n: '02',
    title: 'The Operator',
    line: 'I run what I build, and I stay for the fix.',
    proof: ['Multi-region AWS servers', 'Dockerfiles → Jenkins → ECR → Kubernetes', 'Production incidents traced to the root cause', 'Reusable Terraform for EKS'],
  },
  {
    n: '03',
    title: 'The Lead',
    line: 'Second-in-command to our Team Lead.',
    proof: ['The tech team comes to me for technical direction', 'Day-to-day support for developers, testers and DevOps', 'Growing into leading the whole tech team', 'Led a MERN team as an intern at Zidio'],
  },
];

export const stats = [
  { value: 10, suffix: '+', label: 'live e-commerce stores built' },
  { value: 8, suffix: '+', label: 'services in one real-time platform' },
  { value: 3, suffix: '', label: 'company websites, one with a 3D model' },
  { value: 150, suffix: '+', label: 'DSA problems in Java and C/C++' },
];

// The skill tour. `scene` picks the particle shape behind each group.
export const skillGroups = [
  {
    key: 'frontend',
    title: 'Frontend, 3D & Mobile',
    accent: '#39d6ff',
    line: 'Interfaces clients remember, from responsive React to 3D scenes you can grab.',
    does: [
      'Client-facing React UIs that clients appreciated',
      'Interactive Three.js models people drag, zoom and click',
      'Web and mobile apps in Ionic React, Flutter and React Native',
    ],
    tools: ['React', 'Three.js', 'Tailwind CSS', 'Redux Toolkit', 'Vite', 'Material UI', 'Ant Design', 'Bootstrap', 'SCSS', 'Ionic React', 'Flutter', 'React Native'],
    proof: ['assure', 'fraudbuster', 'alphateam', 'gadzy'],
  },
  {
    key: 'backend',
    title: 'Backend & APIs',
    accent: '#7c9cff',
    line: 'Services that hold up: REST APIs, WebSockets, microservices and trusted links between them.',
    does: [
      'REST APIs in Node.js and Express, with JWT auth',
      'Node/Express services for a real-time platform, with WebSocket chat',
      'API gateway, a database per service, shared-key calls',
    ],
    tools: ['Node.js', 'Express', 'Java', 'Python', 'REST APIs', 'WebSockets', 'Microservices', 'API gateway', 'JWT', 'OAuth 2.0', 'Webhooks'],
    proof: ['gaming', 'looksmatter', 'p2m'],
  },
  {
    key: 'fintech',
    title: 'Payments & FinTech',
    accent: '#ffb547',
    line: 'Money movement and identity checks, running in production.',
    does: [
      'P2M pay-in and payout for merchants in multiple countries',
      'Payment gateway integration in a live product',
      'KYC/KYB: mobile-to-VPA, PAN, bank account + IFSC, GST, face match',
    ],
    tools: ['Pay-in / Payout', 'Payment gateways', 'UPI', 'Payment state machines', 'Webhooks', 'KYC / KYB', 'Fraud checks', 'AES-256', 'HMAC-SHA256'],
    proof: ['p2m', 'fraudbuster', 'looksmatter'],
  },
  {
    key: 'data',
    title: 'Data',
    accent: '#5eead4',
    line: 'The right store for the job: documents, relational tables or a cache.',
    does: [
      'MongoDB for products, orders and app data',
      'PostgreSQL and MySQL for relational data',
      'Redis volume checks that cut DB queries; unique indexes on transaction and order IDs',
    ],
    tools: ['MongoDB', 'MongoDB Atlas', 'PostgreSQL', 'MySQL', 'Redis', 'SQL', 'Unique indexes'],
    proof: ['p2m', 'looksmatter', 'iac'],
  },
  {
    key: 'cloud',
    title: 'Cloud on AWS',
    accent: '#60a5fa',
    line: 'Multi-region servers, and serverless where it fits.',
    does: [
      'Multi-region AWS servers for our products',
      'Serverless e-commerce: S3 + CloudFront, API Gateway + Lambda, MongoDB Atlas',
      'VPC, EKS, WAF, KMS and Secrets Manager as Terraform modules',
    ],
    tools: ['AWS', 'Lambda', 'API Gateway', 'S3', 'CloudFront', 'EC2', 'EKS', 'ECR', 'CloudWatch', 'WAF', 'Route 53', 'Secrets Manager'],
    proof: ['p2m', 'iac', 'stores'],
  },
  {
    key: 'devops',
    title: 'DevOps & Observability',
    accent: '#ff7a1a',
    line: "From commit to running pod, and the investigation when it isn't running.",
    does: [
      'Dockerfiles for services in several languages',
      'Jenkins CI/CD into Amazon ECR and Kubernetes',
      'Debugging live clusters with K9s, kubectl, Grafana, Prometheus and Loki',
    ],
    tools: ['Docker', 'Kubernetes', 'Helm', 'Jenkins', 'GitHub Actions', 'Terraform', 'K9s', 'kubectl', 'APISIX', 'Grafana', 'Prometheus', 'Loki'],
    proof: ['iac', 'looksmatter', 'gaming'],
  },
  {
    key: 'ai',
    title: 'AI & Automation',
    accent: '#c084fc',
    line: 'AI as a teammate: agents and workflows that take routine work off people.',
    does: [
      'AI agents that take routine work off our support team',
      'n8n workflows that cut manual work across the company',
      'Shipping faster with Claude, Codex and GitHub Copilot',
    ],
    tools: ['AI agents', 'n8n', 'Claude Code', 'OpenAI Codex', 'GitHub Copilot', 'Claude', 'Prompting'],
    proof: [],
  },
];

export const languages = ['Java', 'JavaScript', 'TypeScript', 'Python', 'C', 'C++', 'SQL', 'Bash'];

// Everything on the résumé's "Technical Skills" list, shown as marquee rows.
// Names must match TechIcon's BY_NAME so each one gets its logo.
export const stack = [
  { key: 'lang', title: 'Languages', accent: '#ffb547', items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'C', 'C++', 'SQL', 'Bash', 'HTML5', 'CSS3', 'SCSS'] },
  { key: 'frontend', title: 'Frontend & Mobile', accent: '#39d6ff', items: ['React', 'Redux Toolkit', 'Three.js', 'Vite', 'Tailwind CSS', 'Material UI', 'Ant Design', 'Bootstrap', 'Ionic React', 'Capacitor', 'React Native', 'Flutter'] },
  { key: 'backend', title: 'Backend & APIs', accent: '#7c9cff', items: ['Node.js', 'Express', 'REST APIs', 'WebSockets', 'Microservices', 'API gateway', 'Webhooks', 'JWT', 'OAuth 2.0', 'System design'] },
  { key: 'fintech', title: 'Payments & FinTech', accent: '#ffb547', items: ['Pay-in / Payout', 'Payment gateways', 'UPI', 'Payment state machines', 'KYC / KYB', 'Fraud checks', 'AES-256', 'HMAC-SHA256'] },
  { key: 'data', title: 'Databases & Caching', accent: '#5eead4', items: ['MongoDB', 'MongoDB Atlas', 'PostgreSQL', 'MySQL', 'Redis', 'Data modelling', 'Unique indexes'] },
  { key: 'cloud', title: 'Cloud · AWS', accent: '#60a5fa', items: ['AWS', 'EC2', 'EKS', 'ECR', 'Lambda', 'API Gateway', 'S3', 'CloudFront', 'ALB', 'Route 53', 'WAF', 'KMS', 'Secrets Manager', 'IAM', 'VPC', 'EFS', 'CloudWatch'] },
  { key: 'devops', title: 'DevOps & IaC', accent: '#ff7a1a', items: ['Docker', 'Docker Compose', 'Kubernetes', 'Helm', 'kubectl', 'K9s', 'Terraform', 'Jenkins', 'GitHub Actions', 'CI/CD', 'Git', 'Bitbucket', 'APISIX', 'Linux', 'SSH'] },
  { key: 'obs', title: 'Observability & Testing', accent: '#4ade80', items: ['Grafana', 'Prometheus', 'Loki', 'CloudWatch', 'Jest', 'Postman', 'E2E testing'] },
  { key: 'ai', title: 'AI & Automation', accent: '#c084fc', items: ['Claude Code', 'OpenAI Codex', 'GitHub Copilot', 'Claude', 'AI agents', 'n8n', 'Generative AI', 'Prompt engineering'] },
];

// How I deliver a product: the loop shown in chapter 03.
export const delivery = [
  { key: 'design', title: 'Design', body: 'Responsive, client-facing UI first. When a diagram can’t explain it, I build a 3D model people can play with.', tools: ['React', 'Tailwind', 'Three.js'] },
  { key: 'build', title: 'Build', body: 'APIs, services and data models that stay simple to change: Node.js, Express, Java, MongoDB, PostgreSQL and Redis.', tools: ['Node.js', 'Java', 'Redis'] },
  { key: 'integrate', title: 'Integrate', body: 'Payment gateways, webhooks, KYC/KYB checks and trusted service-to-service calls.', tools: ['PG', 'Webhooks', 'KYC/KYB'] },
  { key: 'ship', title: 'Ship', body: 'Dockerfiles, Jenkins pipelines, ECR images and Kubernetes deploys, with infrastructure written as Terraform.', tools: ['Docker', 'Jenkins', 'K8s'] },
  { key: 'operate', title: 'Operate', body: 'Multi-region AWS, K9s, Grafana, Prometheus, Loki and CloudWatch. When production breaks, I find the cause.', tools: ['AWS', 'K9s', 'Grafana'] },
  { key: 'automate', title: 'Automate', body: 'n8n workflows and AI agents that take the routine work off the team, so the next cycle is faster.', tools: ['n8n', 'AI agents', 'Claude'] },
];

// Featured work, in tour order. `art` is used when there is no screenshot.
export const projects = [
  {
    id: 'p2m',
    title: 'P2M Payment Aggregator',
    category: 'FinTech · core product',
    domain: 'confidential',
    art: 'payments',
    oneLiner: 'Pay-ins and payouts for merchants in multiple countries.',
    role: 'Developer on our main product, from API to deployment',
    stack: ['Node.js', 'Microservices', 'Redis', 'MongoDB', 'Webhooks', 'Docker', 'Kubernetes', 'AWS'],
    brief: 'Our main product is a payment aggregator: merchants collect money from customers (pay-in) and send money out (payout). The product name stays confidential.',
    built: [
      'Pay-in and payout flows for the P2M product',
      'Webhooks that tell merchants what happened to each payment',
      'Redis for transaction-volume checks, so repeat lookups skip the database',
      'Unique indexes on transaction ID and order ID, so a retry can never create a duplicate',
      'Multi-region AWS servers, Dockerfiles, Jenkins pipelines, ECR and Kubernetes deploys',
    ],
    flow: ['Customer pays', 'Pay-in API', 'Redis', 'Webhook', 'Merchant', 'Payout'],
    outcome: 'Live in production for merchants in multiple countries.',
  },
  {
    id: 'fraudbuster',
    title: 'FraudBuster',
    category: 'FinTech · KYC / KYB',
    domain: 'fraudbuster.in',
    image: '/work/fraudbuster.jpg',
    link: 'https://fraudbuster.in/',
    oneLiner: 'KYC, KYB and fraud checks for Indian fintech onboarding.',
    role: 'I built the complete UI and worked on the backend and servers',
    stack: ['React', 'Vite', 'REST APIs', 'Webhooks', 'Node.js'],
    brief: 'A platform that helps fintech businesses verify people and companies before they onboard them, and spot fraud early.',
    built: [
      'The complete product UI in React and Vite',
      'Check flows: VPA lookup by mobile number, PAN and masked Aadhaar by mobile, penny-less bank account + IFSC, GST (KYB) and face match',
      'Backend and server work alongside the API team',
    ],
    flow: ['Business signs up', 'Choose a check', 'Verification API', 'Risk & audit trail', 'Webhook result'],
    outcome: 'Live at fraudbuster.in.',
  },
  {
    id: 'assure',
    title: 'Assure Technologies website',
    category: 'Three.js · company site',
    domain: 'assuretechnologies.ae',
    image: '/work/assure.jpg',
    link: 'https://assuretechnologies.ae/',
    oneLiner: 'A company site with a 3D model of how our technology powers payments.',
    role: 'Designed and built it end to end',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Three.js', 'Netlify'],
    brief: 'Our company website had to explain a payment stack to merchants and partners in seconds. I turned it into a 3D model you can play with.',
    built: [
      'A live 3D model with four layers: merchant experiences, our technology layer, payment partners and settlement rails',
      'Drag to rotate, zoom, click a layer to inspect it, with auto-rotate, stack and reset controls',
      'About 25 pages: partner profiles, 11 service pages, industries, CSR, blog and a summit booking page',
      'A brochure viewer, plus contact and careers forms with CV upload on Netlify Forms',
    ],
    flow: ['Merchants', 'Assure tech layer', 'Payment partners', 'Settlement rails'],
    outcome: 'One of the two pieces of work that earned me the most recognition at the company.',
  },
  {
    id: 'gaming',
    title: 'Gaming platform',
    category: 'Confidential · delivered end to end',
    domain: 'confidential',
    art: 'micro',
    oneLiner: 'A real-time gaming product on 8+ services: Node/Express backends, dashboards, a Flutter app and a website.',
    role: 'Delivered it end to end, from the first service to launch',
    stack: ['Node.js', 'Express', 'WebSockets', 'React', 'Vite', 'Flutter', 'Payment gateway', 'Docker', 'Kubernetes'],
    brief: 'A full real-time gaming product for a client. The name and details stay confidential.',
    built: [
      'Master control: a React + Vite admin dashboard on a Node/Express backend with a WebSocket chat system',
      'Player app in Flutter, on its own Node/Express backend',
      'Reseller dashboard in React + Vite, with a Node/Express backend',
      'Payment service in Node/Express, integrated with the payment gateway',
      'A React website, plus the containers, pipelines and deployment through to launch',
    ],
    flow: ['Flutter app', 'Node/Express APIs', 'WebSocket chat', 'Payment service', 'Admin + reseller'],
    outcome: 'Delivered end to end.',
  },
  {
    id: 'alphateam',
    title: 'Alpha Team',
    category: 'Website · 57 pages',
    domain: 'alphateam.ae',
    image: '/work/alphateam.jpg',
    link: 'https://alphateam.ae/',
    oneLiner: 'A documents-clearing company in Dubai, with live file tracking.',
    role: 'Designed and built it end to end',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Three.js', 'Netlify'],
    brief: 'Alpha Team handles documents clearing, PRO work and business setup in Dubai. Their clients wanted to know where their file is without calling.',
    built: [
      'A /track page: enter an ATD reference and see which of six stages your file has reached',
      '57 pages covering business setup in all seven emirates, free zone, mainland and offshore',
      'A Three.js hero, a live Dubai-time status bar, Ctrl+K search and a concierge-desk widget',
      'Full Open Graph tags, so every shared link shows a preview',
    ],
    flow: ['Client', 'Reference no.', 'File stage 1–6', 'Status shown'],
    outcome: 'The other piece of work that earned me the most recognition.',
  },
  {
    id: 'bizplan',
    title: 'BIZPLAN',
    category: 'Website + internal platform',
    domain: 'bizplanuae.com',
    image: '/work/bizplan.jpg',
    link: 'https://bizplanuae.com/',
    oneLiner: 'A group-company website, plus the platform BIZPLAN runs its staff on.',
    role: 'Built the website and the internal platform',
    stack: ['React', 'Vite', 'Internal tools'],
    brief: 'BIZPLAN Corporate Services is a group company of Assure Technologies. It needed a public website and a way to manage its people and their work.',
    built: [
      'A corporate website: about 20 pages, including 11 service pages, careers, FAQ and blog',
      'An internal platform BIZPLAN uses to manage all staff and track their tasks',
    ],
    flow: ['Staff', 'Tasks', 'Progress tracking', 'Management view'],
    outcome: 'Used every day inside BIZPLAN.',
  },
  {
    id: 'stores',
    title: '10+ e-commerce stores',
    category: 'E-commerce · live',
    domain: 'many domains',
    art: 'stores',
    oneLiner: 'Online stores for fashion, accessories, sweets, meat and sports goods.',
    role: 'Built them end to end, at Assure Technologies and as a freelancer',
    stack: ['React', 'Node.js', 'MongoDB Atlas', 'Tailwind CSS', 'AWS Lambda', 'API Gateway', 'S3', 'CloudFront'],
    brief: 'Real businesses that needed to sell online: catalogue, cart, checkout and an admin to run it all.',
    built: [
      '10+ stores across clothing, accessories, sweets, meat, sports goods and more, all live',
      'Serverless builds: S3 + CloudFront in front, API Gateway + Lambda behind, MongoDB Atlas for data',
    ],
    flow: ['Catalogue', 'Cart', 'Checkout', 'Order admin'],
    outcome: 'All live and selling.',
  },
  {
    id: 'looksmatter',
    title: 'LOOKSMATTER',
    category: 'E-commerce · microservices · open source',
    domain: 'github.com/abuiron',
    art: 'gateway',
    link: 'https://github.com/abuiron/looksmatter_bc',
    oneLiner: 'A fashion store split into microservices, with UPI payments and 21 end-to-end tests.',
    role: 'Designed and built the backend, the storefront and the infrastructure',
    stack: ['Node.js', 'Express', 'MongoDB', 'React', 'TypeScript', 'Docker', 'Terraform'],
    brief: 'A full-stack fashion e-commerce platform. I split the backend into an API gateway and two services, each with its own database, and wrote the Terraform that runs it on AWS EKS.',
    built: [
      'An API gateway, a core service and an order service, each owning its own MongoDB database',
      'Internal calls with a shared key, timeouts, safe retries and request ids that follow a checkout across services',
      'UPI payments through an encrypted gateway adapter (AES-256 + HMAC) and a payment state machine that ignores retried or late webhooks',
      '21 end-to-end journeys against real services and a mock UPI provider, including service outages and a data migration',
      'A React + TypeScript storefront and admin, and Terraform for EKS in its own repo',
    ],
    flow: ['Storefront', 'API gateway', 'Core service', 'Order service', 'UPI provider'],
    outcome: 'Open source on GitHub: backend, storefront and Terraform.',
  },
  {
    id: 'iac',
    title: 'Reusable Terraform IaC',
    category: 'DevOps · open source · in progress',
    domain: 'github.com/abuiron',
    art: 'iac',
    link: 'https://github.com/abuiron/Terraform_IAC_for_Ecom_Microservices',
    oneLiner: 'Terraform modules for an e-commerce microservices platform on AWS EKS.',
    role: 'Author. Work in progress on my public GitHub',
    stack: ['Terraform', 'EKS', 'VPC', 'WAF', 'KMS', 'CloudFront', 'MongoDB Atlas'],
    brief: 'Infrastructure I can reuse for any e-commerce microservices platform, written so each environment is one command. It runs LOOKSMATTER on AWS EKS.',
    built: [
      'network: VPC across 3 AZs, NAT per zone, flow logs and endpoints',
      'eks-cluster: EKS Auto Mode, access entries, KMS secret encryption, control-plane logs',
      'k8s-microservice: zero-downtime rollouts, startup/readiness/liveness probes, HPA, PDB, non-root',
      'api-firewall (WAF), mongodb-atlas, storefront-cdn (S3 + CloudFront + OAC), uploads-storage (EFS)',
      'Scripts that build and push images tagged by commit, and refuse dirty trees',
    ],
    flow: ['network', 'eks-cluster', 'k8s-microservice', 'api-firewall', 'storefront-cdn'],
    outcome: 'Public on GitHub and growing.',
  },
  {
    id: 'gadzy',
    title: 'Gadzy',
    category: 'Web + mobile app',
    domain: 'gadzy.ae',
    art: 'mobile',
    link: 'https://gadzy.ae/',
    oneLiner: 'A UAE electronics-resale app that prices your device for you.',
    role: 'Built the app, the API and the admin',
    stack: ['Ionic React', 'Node.js', 'MongoDB', 'JWT'],
    brief: 'People in the UAE wanted a fair price for their used electronics without haggling.',
    built: [
      'A price-evaluation engine that turns device details into an offer',
      'Image upload, JWT auth and an admin dashboard',
      'One codebase for web and mobile with Ionic React',
    ],
    flow: ['Device details', 'Price engine', 'Offer', 'Admin review'],
    outcome: 'Live at gadzy.ae.',
  },
];

export const earlier = [
  { title: 'Online Assessment Platform', tags: 'React · Redux · Node · MongoDB', link: 'https://online-assessment-portal.netlify.app' },
  { title: 'Fashify Hub', tags: 'React · Redux · Node · MongoDB', link: 'https://fashifyhub.netlify.app' },
  { title: 'Job Searchy', tags: 'React · Redux · Node · MongoDB', link: 'https://jobsea.netlify.app' },
  { title: 'Food Journey', tags: 'React · Node · NodeMailer', link: 'https://foodjourney.netlify.app' },
  { title: 'Products Compare', tags: 'React · Ant Design', link: 'https://atproductscompareapp.netlify.app/' },
  { title: 'Learning Hub', tags: 'React · Router', link: 'https://react-router-task-by-at.netlify.app/' },
];

// Career path, oldest first (it is drawn as a climb).
export const journey = [
  {
    date: 'Nov 2023',
    role: 'Freelance Web Developer',
    company: 'Self-employed · Remote',
    body: 'Started shipping for real clients: online stores for fashion, accessories, sweets, meat and sports goods.',
    tags: ['E-commerce', 'React', 'Tailwind'],
  },
  {
    date: 'Feb 2024',
    role: 'MERN Stack Development',
    company: 'GUVI Geek Networks · IIT Madras Research Park',
    body: 'Full-stack MERN programme and projects; MERN certification from HCL GUVI.',
    tags: ['MERN'],
  },
  {
    date: 'Jul 2024',
    role: 'Web Development Intern · Team Lead',
    company: 'Zidio Development · Bengaluru',
    body: 'Led the intern team that built a MERN job-search portal. My first time leading people.',
    tags: ['Team lead', 'MERN'],
  },
  {
    date: 'Aug 2024',
    role: 'Full Stack Developer',
    company: 'Cozy Home Appliances · Tamil Nadu',
    body: 'Sole developer: inventory, billing and service-request apps, built and run end to end.',
    tags: ['MERN', 'Dashboards', 'Deployment'],
  },
  {
    date: 'Sep 2025',
    role: 'Software Developer',
    company: 'Assure Technologies · Dubai',
    body: 'Moved to Dubai to build fintech products. Client-facing React UIs and REST integrations on two live products.',
    tags: ['FinTech', 'React', 'REST APIs'],
  },
  {
    date: 'Feb 2026 – now',
    role: 'Software Development Engineer I',
    company: 'Assure Technologies · Dubai',
    now: true,
    body: 'Promoted to SDE-I. I own products end to end: payments, KYC/KYB, microservices, AWS and Kubernetes. Second-in-command to our Team Lead, and the person the tech team comes to for direction.',
    tags: ['Payments', 'Microservices', 'AWS', 'Kubernetes', 'AI agents', 'Leadership'],
  },
];

export const incidents = [
  {
    code: 'READY',
    title: 'Pipeline green, app failing',
    lesson: 'A finished deploy is not a working release.',
    lines: [
      ['cmd', 'pipeline status'],
      ['ok', '✓ deploy finished · pipeline green'],
      ['err', '✗ app returns errors right after release'],
      ['cmd', 'logs --since release'],
      ['out', 'requests arrive before dependencies are ready'],
      ['note', '# fix: readiness checks hold traffic until the app is ready'],
      ['note', '# "release succeeded" now means "app is serving"'],
      ['ok', '✓ traffic waits for a ready app'],
    ],
  },
  {
    code: '503',
    title: 'UI down, APIs fine',
    lesson: 'Trace the release, not just the error.',
    lines: [
      ['cmd', 'curl -I https://app/'],
      ['err', 'HTTP/1.1 503 Service Unavailable'],
      ['cmd', 'curl -I https://app/api'],
      ['ok', 'HTTP/1.1 200 OK'],
      ['out', 'jenkins: last build SUCCESS'],
      ['cmd', 'k9s › deployments › ui'],
      ['err', 'replicas: 0'],
      ['note', '# a temporary test change rode in with the next deploy'],
      ['cmd', 'set replicas: 2'],
      ['ok', '✓ UI recovered'],
    ],
  },
  {
    code: 'DNS',
    title: 'Domain moved, frontend lost',
    lesson: 'Healthy pods can still be unreachable.',
    lines: [
      ['out', 'domain migrated · pods Running'],
      ['err', '✗ frontend unreachable on the new domain'],
      ['cmd', 'k9s › ingress › describe'],
      ['err', 'host: <old domain>'],
      ['cmd', 'kubectl apply -f ingress.yaml'],
      ['cmd', 'update APISIX route'],
      ['ok', '✓ frontend restored'],
    ],
  },
];

export const beyond = [
  { k: 'Education', title: 'B.Sc. Computer Science', sub: 'Sri Ram Nallamani Yadava College of Arts & Science · 2021–2024 · 8.65 CGPA' },
  { k: 'Certified', title: 'Python · MERN Full Stack', sub: 'Certified Python Developer, LIVEWIRE India (2023) · MERN Full Stack, HCL GUVI (2024)' },
  { k: 'Practice', title: '150+ DSA problems', sub: 'Java and C/C++ · LeetCode, GeeksforGeeks, CodeKata' },
  { k: 'Writing', title: 'Daily LinkedIn posts', sub: 'Real development, DevOps and AI-automation problems, and how I solved them' },
];
