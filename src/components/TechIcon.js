// Logos for every skill on the site.
// Brand logos: devicon (MIT) and simple-icons (CC0), copied to src/assets/tech.
// Ideas with no logo (AWS services, payments, patterns) get a drawn glyph.
import java from '../assets/tech/java.svg';
import javascript from '../assets/tech/javascript.svg';
import typescript from '../assets/tech/typescript.svg';
import python from '../assets/tech/python.svg';
import c from '../assets/tech/c.svg';
import cplusplus from '../assets/tech/cplusplus.svg';
import bash from '../assets/tech/bash.svg';
import html5 from '../assets/tech/html5.svg';
import css3 from '../assets/tech/css3.svg';
import sass from '../assets/tech/sass.svg';
import react from '../assets/tech/react.svg';
import redux from '../assets/tech/redux.svg';
import threejs from '../assets/tech/threejs.svg';
import vite from '../assets/tech/vite.svg';
import tailwind from '../assets/tech/tailwind.svg';
import materialui from '../assets/tech/materialui.svg';
import antdesign from '../assets/tech/antdesign.svg';
import bootstrap from '../assets/tech/bootstrap.svg';
import ionic from '../assets/tech/ionic.svg';
import capacitor from '../assets/tech/capacitor.svg';
import flutter from '../assets/tech/flutter.svg';
import nodejs from '../assets/tech/nodejs.svg';
import express from '../assets/tech/express.svg';
import jwt from '../assets/tech/jwt.svg';
import oauth from '../assets/tech/oauth.svg';
import mongodb from '../assets/tech/mongodb.svg';
import postgresql from '../assets/tech/postgresql.svg';
import mysql from '../assets/tech/mysql.svg';
import redis from '../assets/tech/redis.svg';
import aws from '../assets/tech/aws.svg';
import docker from '../assets/tech/docker.svg';
import kubernetes from '../assets/tech/kubernetes.svg';
import helm from '../assets/tech/helm.svg';
import terraform from '../assets/tech/terraform.svg';
import jenkins from '../assets/tech/jenkins.svg';
import githubactions from '../assets/tech/githubactions.svg';
import git from '../assets/tech/git.svg';
import bitbucket from '../assets/tech/bitbucket.svg';
import linux from '../assets/tech/linux.svg';
import grafana from '../assets/tech/grafana.svg';
import prometheus from '../assets/tech/prometheus.svg';
import loki from '../assets/tech/loki.svg';
import jest from '../assets/tech/jest.svg';
import postman from '../assets/tech/postman.svg';
import n8n from '../assets/tech/n8n.svg';
import claude from '../assets/tech/claude.svg';
import claudecode from '../assets/tech/claudecode.svg';
import copilot from '../assets/tech/copilot.svg';
import netlify from '../assets/tech/netlify.svg';

const FILES = {
  java, javascript, typescript, python, c, cplusplus, bash, html5, css3, sass,
  react, redux, threejs, vite, tailwind, materialui, antdesign, bootstrap, ionic, capacitor, flutter,
  nodejs, express, jwt, oauth, mongodb, postgresql, mysql, redis,
  aws, docker, kubernetes, helm, terraform, jenkins, githubactions, git, bitbucket, linux,
  grafana, prometheus, loki, jest, postman, n8n, claude, claudecode, copilot, netlify,
};

// Dark logos that would vanish on the dark theme: drawn white instead.
const MONO = new Set(['express', 'threejs', 'helm', 'linux', 'bash']);

// AWS service glyphs: white line art on the AWS category colour.
const AWS_COMPUTE = '#ED7100';
const AWS_STORAGE = '#3F8624';
const AWS_NET = '#8C4FFF';
const AWS_SEC = '#DD344C';
const AWS_MGMT = '#E7157B';
const AWS_APP = '#E7157B';

const shield = 'M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6Z';
const lock = 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2.5';
const cylinder = 'M5 6c0 1.6 3.1 3 7 3s7-1.4 7-3-3.1-3-7-3-7 1.4-7 3Zm0 0v12c0 1.6 3.1 3 7 3s7-1.4 7-3V6M5 12c0 1.6 3.1 3 7 3s7-1.4 7-3';

export const GLYPHS = {
  // AWS
  ec2: { bg: AWS_COMPUTE, d: 'M7.5 7.5h9v9h-9zM10 3.5v4M14 3.5v4M10 16.5v4M14 16.5v4M3.5 10h4M3.5 14h4M16.5 10h4M16.5 14h4' },
  lambda: { bg: AWS_COMPUTE, d: 'M6.5 4.5h3.2l7.6 15h2.2M12.6 10.3 6.5 19.5' },
  eks: { bg: AWS_COMPUTE, d: 'M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4ZM9.5 8.2v7.6M14.8 8.2 9.6 12l5.2 3.8' },
  ecr: { bg: AWS_COMPUTE, d: 'M4.5 8 12 4l7.5 4v8L12 20l-7.5-4ZM4.5 8 12 12l7.5-4M12 12v8' },
  s3: { bg: AWS_STORAGE, d: 'M4.5 6.5c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8S16.1 3.7 12 3.7 4.5 4.9 4.5 6.5Zm0 0 1.8 12.3c.3 1.1 2.7 1.9 5.7 1.9s5.4-.8 5.7-1.9l1.8-12.3' },
  efs: { bg: AWS_STORAGE, d: 'M3.5 6.5h6l2 2h9v10.5h-17ZM7 13h10M7 16h6' },
  cloudfront: { bg: AWS_NET, d: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM3.5 12h17M12 3.5c2.3 2.3 3.5 5.2 3.5 8.5s-1.2 6.2-3.5 8.5c-2.3-2.3-3.5-5.2-3.5-8.5s1.2-6.2 3.5-8.5Z' },
  apigw: { bg: AWS_APP, d: 'M8 6.5 3.5 12 8 17.5M16 6.5l4.5 5.5-4.5 5.5M10 12h.01M14 12h.01' },
  alb: { bg: AWS_NET, d: 'M3.5 12h5M8.5 12l4-5.5h7.5M8.5 12l4 5.5h7.5M12.5 12h7.5M17.5 4l2.5 2.5-2.5 2.5M17.5 15l2.5 2.5-2.5 2.5' },
  route53: { bg: AWS_NET, d: 'M12 20.5s-6.5-5.6-6.5-10.8a6.5 6.5 0 0 1 13 0c0 5.2-6.5 10.8-6.5 10.8ZM12 6.8a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8Z' },
  vpc: { bg: AWS_NET, d: 'M7.2 18h9.6a3.8 3.8 0 0 0 .5-7.6 5.8 5.8 0 0 0-11.1 1.4A3.2 3.2 0 0 0 7.2 18ZM9.5 14.5h5' },
  waf: { bg: AWS_SEC, d: `${shield}M8.5 10h7M8.5 13.5h7M12 10v3.5` },
  kms: { bg: AWS_SEC, d: 'M15 3.5a5.5 5.5 0 1 1-5.2 7.3L3.5 17.1v3.4H7V18h2.5v-2.5H12l.8-.8A5.5 5.5 0 0 1 15 3.5ZM16.4 7.6h.01' },
  secrets: { bg: AWS_SEC, d: lock },
  iam: { bg: AWS_SEC, d: 'M12 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM5 20c1-3.9 3.7-6 7-6s6 2.1 7 6' },
  cloudwatch: { bg: AWS_MGMT, d: 'M3.5 16.5 8.5 11l4 3 7-8M15.5 6h4v4M3.5 20.5h17' },

  // patterns and practice (tinted with the group colour)
  rest: { d: 'M8.5 4C6.6 4 5.6 5 5.6 7v2.2c0 1.6-.8 2.8-2.1 2.8 1.3 0 2.1 1.2 2.1 2.8V17c0 2 1 3 2.9 3M15.5 4c1.9 0 2.9 1 2.9 3v2.2c0 1.6.8 2.8 2.1 2.8-1.3 0-2.1 1.2-2.1 2.8V17c0 2-1 3-2.9 3' },
  websocket: { d: 'M4 8.5h15l-3.5-3.5M20 15.5H5L8.5 19' },
  micro: { d: 'M12 3a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM5 16a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM19 16a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM12 8v4M12 12l-5.3 4.3M12 12l5.3 4.3' },
  webhook: { d: 'M13 3 5 13.5h6l-1 7.5 8-10.5h-6Z' },
  gateway: { d: 'M4 20.5V9l8-5.5L20 9v11.5M9 20.5v-6h6v6M4 20.5h16' },
  payinout: { d: 'M7 4 3.5 7.5 7 11M3.5 7.5H17M17 13l3.5 3.5L17 20M20.5 16.5H7' },
  card: { d: 'M3 6h18v12H3zM3 10h18M7 14.5h4' },
  upi: { d: 'M8 2.5h8a1 1 0 0 1 1 1v17a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1ZM11 18h2M9.5 10 12 7.5l2.5 2.5M12 7.5v6' },
  states: { d: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM9 6h6a3 3 0 0 1 3 3v6M15.5 12.5 18 15l2.5-2.5' },
  kyc: { d: 'M3 5h18v14H3zM9 8.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM5.5 16.5c.7-1.6 2-2.4 3.5-2.4s2.8.8 3.5 2.4M14.5 10h4M14.5 13.5h4' },
  fraud: { d: `${shield}M8.5 12l2.5 2.5 4.5-5` },
  lock: { d: lock },
  hash: { d: 'M9.5 3 7.5 21M16.5 3l-2 18M4 8.5h16.5M3.5 15.5H20' },
  sql: { d: cylinder },
  model: { d: 'M3.5 4h7v6h-7zM13.5 14h7v6h-7zM7 10v7h6.5' },
  index: { d: 'M4 6h16M4 12h10M4 18h7M18 11v9M15 17l3 3 3-3' },
  design: { d: 'M12 3 2.5 8l9.5 5 9.5-5L12 3ZM2.5 12.5l9.5 5 9.5-5M2.5 16.5l9.5 5 9.5-5' },
  apisix: { d: 'M5 3.5v17M5 7h10.5l3.5 3.5-3.5 3.5H5' },
  k9s: { d: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Z' },
  term: { d: 'M3.5 5h17v14h-17zM7.5 10l3 2.5-3 2.5M12.5 15.5h4' },
  ssh: { d: 'M3.5 5h17v14h-17zM7 10l2.5 2L7 14M13 13.5h4.5v3.5H13zM14 13.5v-1a1.25 1.25 0 0 1 2.5 0v1' },
  cicd: { d: 'M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6M17.7 3v3.4h-3.4M6.3 21v-3.4h3.4' },
  test: { d: 'M9 11.5l3 3 8.5-8.5M20 12.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h11' },
  agent: { d: 'M5 8.5h14v11H5zM12 4.5v4M12 4.5h.01M9.2 13h.01M14.8 13h.01M9.5 16.5h5M2.5 12.5v3M21.5 12.5v3' },
  sparkle: { d: 'M11 3.5l1.8 4.9 4.9 1.8-4.9 1.8L11 16.9l-1.8-4.9-4.9-1.8 4.9-1.8ZM18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z' },
  prompt: { d: 'M4 4.5h16v11H9.5l-5.5 4.5ZM8 8.5h8M8 11.5h5' },
  code: { d: 'M8 7.5 3.5 12 8 16.5M16 7.5l4.5 4.5-4.5 4.5M13.5 4.5l-3 15' },
  tools: { d: 'M14.6 4.2a4.2 4.2 0 0 0-5 5.4L4 15.2V19.5h4.3l5.6-5.6a4.2 4.2 0 0 0 5.4-5l-2.7 2.7-2.5-.6-.6-2.5Z' },
  compose: { d: 'M4 4.5h7v7H4zM13 4.5h7v7h-7zM4 13.5h7v7H4zM13 13.5h7v7h-7z' },
};

// Every skill name used on the site → its logo or glyph.
const BY_NAME = {
  Java: 'java', JavaScript: 'javascript', TypeScript: 'typescript', Python: 'python', C: 'c', 'C++': 'cplusplus',
  SQL: 'sql', Bash: 'bash', HTML5: 'html5', CSS3: 'css3', SCSS: 'sass',
  React: 'react', 'React.js': 'react', 'React Native': 'react', 'Redux Toolkit': 'redux', Redux: 'redux', 'Three.js': 'threejs',
  Vite: 'vite', 'Tailwind CSS': 'tailwind', Tailwind: 'tailwind', 'Material UI': 'materialui', 'Ant Design': 'antdesign',
  Bootstrap: 'bootstrap', 'Ionic React': 'ionic', Capacitor: 'capacitor', Flutter: 'flutter',
  'Node.js': 'nodejs', Express: 'express', 'Express.js': 'express', 'REST APIs': 'rest', WebSockets: 'websocket',
  Microservices: 'micro', '8+ microservices': 'micro', '8+ services': 'micro', Webhooks: 'webhook', JWT: 'jwt', 'OAuth 2.0': 'oauth',
  'API gateway': 'gateway', 'System design': 'design',
  'Pay-in / Payout': 'payinout', 'Pay-in': 'payinout', Payout: 'payinout', 'Payment gateways': 'card', 'Payment gateway': 'card', PG: 'card',
  UPI: 'upi', 'Payment state machines': 'states', 'KYC / KYB': 'kyc', 'KYC/KYB': 'kyc', 'Fraud checks': 'fraud',
  'AES-256': 'lock', 'HMAC-SHA256': 'hash',
  MongoDB: 'mongodb', 'MongoDB Atlas': 'mongodb', PostgreSQL: 'postgresql', MySQL: 'mysql', Redis: 'redis',
  'Data modelling': 'model', Indexing: 'index', 'Unique indexes': 'index',
  AWS: 'aws', EC2: 'ec2', EKS: 'eks', ECR: 'ecr', Lambda: 'lambda', 'AWS Lambda': 'lambda', 'API Gateway': 'apigw', S3: 's3', CloudFront: 'cloudfront',
  ALB: 'alb', 'Route 53': 'route53', WAF: 'waf', KMS: 'kms', 'Secrets Manager': 'secrets', IAM: 'iam', VPC: 'vpc', EFS: 'efs', CloudWatch: 'cloudwatch',
  Docker: 'docker', 'Docker Compose': 'compose', Kubernetes: 'kubernetes', K8s: 'kubernetes', Helm: 'helm', kubectl: 'term', K9s: 'k9s',
  Terraform: 'terraform', Jenkins: 'jenkins', 'GitHub Actions': 'githubactions', 'CI/CD': 'cicd', Git: 'git', Bitbucket: 'bitbucket',
  APISIX: 'apisix', Linux: 'linux', SSH: 'ssh', Netlify: 'netlify', 'Internal tools': 'tools',
  Grafana: 'grafana', Prometheus: 'prometheus', Loki: 'loki', Jest: 'jest', Postman: 'postman', 'E2E testing': 'test',
  'Claude Code': 'claudecode', 'OpenAI Codex': 'code', 'GitHub Copilot': 'copilot', Claude: 'claude', 'AI agents': 'agent',
  n8n: 'n8n', 'Generative AI': 'sparkle', Prompting: 'prompt', 'Prompt engineering': 'prompt',
};

export const hasIcon = (name) => Boolean(BY_NAME[name]);

export default function TechIcon({ name, size = 22, accent, lazy = true }) {
  const key = BY_NAME[name] || name;
  const file = FILES[key];
  if (file) {
    return (
      <img
        className={`ti-img${MONO.has(key) ? ' ti-mono' : ''}`}
        src={file}
        width={size}
        height={size}
        alt=""
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        draggable="false"
      />
    );
  }
  const g = GLYPHS[key];
  if (!g) return null;
  const solid = Boolean(g.bg);
  return (
    <svg
      className={`ti-glyph${solid ? ' ti-solid' : ''}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={solid ? { background: g.bg } : accent ? { color: accent } : undefined}
    >
      <path d={g.d} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// A chip with the logo in front of the name.
export function TechChip({ name, accent, className = 'chip' }) {
  return (
    <span className={`${className} tchip`}>
      <TechIcon name={name} size={16} accent={accent} />
      {name}
    </span>
  );
}
