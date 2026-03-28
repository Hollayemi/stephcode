/* ─── TYPES ──────────────────────────────────────────────── */
interface Project { id: number; image?: string | string[]; title: string; company: string; description: string; tags: string[]; file: string }
interface ExpEntry { role: string; company: string; type: string; dot: "green" | "orange"; desc: string }
export interface Stat { n: number; s: string; l: string }

/* ─── DATA ───────────────────────────────────────────────── */
export const STACK = [
  { image:"/stacks/linux.png", name: "linux" }, { image:"/stacks/csharp.png", name: "C#" },
  { image:"/stacks/argo.png", name: "Argo" }, //{ image:"/stacks/csharp.png", name: "C#" },
  { image:"/stacks/ubuntu.png", name: "Ununtu" }, { image:"/stacks/oracle.png", name: "Oracle" },
  { image:"/stacks/dotnet.png", name: ".Net" }, { image:"/stacks/zoho.png", name: "ZOHO" },
  { image:"/stacks/redhat.png", name: "RedHat" }, { image:"/stacks/CompTia.png", name: "CompTia" },
  { image:"/stacks/mysql.png", name: " MYSQL" }, { image:"/stacks/Sqlserver.png", name: "Sqlserver" },
  { image:"/stacks/Docker.png", name: "Docker" }, { image:"/stacks/Kubernetes.png", name: "Kubernetes" },
  { image:"/stacks/AWS.png", name: "AWS" }, { image:"/stacks/Azure.png", name: "Azure" },
  { image:"/stacks/ansible.png", name: "Ansible" }, // { image:"/stacks/Terraform.png", name: "Terraform" },
  { image:"/stacks/Jenkins.png", name: "Jenkins" }, { image:"/stacks/Gitlab.png", name: "GitLab CI" },
  { image:"/stacks/Grafana.png", name: "Grafana" }, //{ image:"/stacks/Prometheus.png", name: "Prometheus" },
  { image:"/stacks/Python.png", name: "Python" }, //{ image:"/stacks/Nodejs.png", name: "Node.js" }, 
 // { image:"/stacks/pgsql.png", name: "PostgreSQL" }, // { image:"/stacks/Mongodb.png", name: "MongoDB" },
  { image:"/stacks/Redis.png", name: "Redis" }, { image:"/stacks/DevSecOps.png", name: "DevSecOps" },
  { image:"/stacks/Nginx.png", name: "Nginx" }, // { image:"/stacks/Git.png", name: "GitHub" },
  { image:"/stacks/datadog.png", name: "Datadog" }, { image:"/stacks/apache.png", name: "Apache" },
  { image:"/stacks/claude.png", name: "Claude" }, // { image:"/stacks/chef.png", name: "Chef" },
  { image:"/stacks/forge.png", name: "Forge" }, //{ image:"/stacks/cli.png", name: "CLI" },
];

export const EXPERIENCES: ExpEntry[] = [
  { role: "CTO & Co-Founder", company: "Emerge Technologies", type: "Founder", dot: "orange", desc: "Leading product vision, engineering culture, and infrastructure strategy. Building Africa's next-generation technology company, from architecture to team to go-to-market." },
  { role: "DevOps / DevSecOps / IT Consultant", company: "Oasis Technologies", type: "Migration", dot: "green", desc: "Led full infrastructure migration from on-premises to cloud. Designed DevSecOps pipelines, security hardening, compliance frameworks, and zero-downtime cutover strategy." },
  { role: "DevOps Engineer", company: "TAJBANK", type: "Banking", dot: "orange", desc: "Architected AML (Anti-Money Laundering) and IT control solution infrastructure. Built monitoring, automated alerting, and compliance automation pipelines for a tier-1 licensed bank." },
  { role: "Infrastructure & Monitoring Engineer", company: "1xBet", type: "USSD / Telecom", dot: "green", desc: "Designed and managed USSD service infrastructure and real-time monitoring for one of Africa's largest betting platforms. Zero-downtime tolerance, built for millions of concurrent sessions." },
  { role: "USSD Infrastructure & Monitoring Engineer", company: "LAPO MFB", type: "Microfinance", dot: "orange", desc: "Built robust USSD infrastructure and monitoring stack for LAPO Microfinance Bank, enabling reliable financial access for thousands of unbanked customers across Nigeria." },
  { role: "DevOps Engineer", company: "Fidelity Bank", type: "FinTech", dot: "green", desc: "Deployed and maintained Swift Parser FX reporting system. Built CI/CD pipelines, automated deployment workflows, and high-availability infrastructure for foreign exchange operations." },
  { role: "DevOps / Infrastructure / DevSecOps", company: "Zojatech", type: "Multi-Product", dot: "orange", desc: "End-to-end infrastructure across ZojaPay, Mance, Revvex, SmartSend, and Antan. Microservices, cross-border payment systems, budget platform backends, and full DevSecOps." },
  { role: "DevOps Engineer", company: "Lawpavilion", type: "LegalTech", dot: "green", desc: "Infrastructure automation and deployment pipelines for Nigeria's leading legal research platform. Scaled services to handle peak demand during high-volume legal periods." },
  { role: "Backend Engineer / Junior DevOps", company: "Novaji Introserve", type: "Wellness / SMS", dot: "orange", desc: "Built backend services for wellness living platform and SMS management portal. Designed SMS routing logic, REST API integrations, and early DevOps automation workflows." },
  { role: "DevOps Engineer", company: "Sterling · Union · First · Access Banks", type: "Banking", dot: "green", desc: "Designed and containerized legal process management and document workflow systems deployed across four major Nigerian banks. Kubernetes orchestration, secure document handling." },
  { role: "Backend Engineer", company: "Prunedge · Keystone Bank", type: "Payroll", dot: "orange", desc: "Built enterprise payroll management system backend for Keystone Bank. Salary computation engine, tax automation, and deep integration with core banking APIs." },
];

export const PROJECTS: Project[] = [
  { id: 1, image: "/images/TAJBank.png", title: "AML / IT Control Solution", company: "TAJBANK", file: "tajbank_aml.yml", description: "Full DevOps engineering for Anti-Money Laundering infrastructure. Real-time detection pipelines, compliance alerts, and audit trails for a CBN-licensed bank.", tags: ["AML", "Compliance", "DevOps", "Monitoring"] },
  { id: 2, image: "/images/oasis.png", title: "On-Prem → Cloud Migration", company: "Oasis Technologies", file: "cloud_migration.tf", description: "Complete lift-and-shift migration. Hybrid architecture, Terraform provisioning, and DevSecOps pipelines, zero service disruption throughout.", tags: ["Cloud", "Terraform", "DevSecOps", "Migration"] },
  { id: 3,  image: "/images/1xbet.png", title: "USSD Service Infrastructure", company: "1xBet", file: "ussd_gateway.sh", description: "Highly available USSD infrastructure and real-time monitoring for millions of daily transactions across gaming and microfinance platforms.", tags: ["USSD", "High Availability", "Telecom", "Monitoring"] },
  { id: 4,  image: "/images/lapo.png", title: "USSD Service Infrastructure", company: "LAPO MFB", file: "ussd_gateway.sh", description: "Highly available USSD infrastructure and real-time monitoring for millions of daily transactions across gaming and microfinance platforms.", tags: ["USSD", "High Availability", "Telecom", "Monitoring"] },
  { id: 5,  image: "/images/fidelity.png", title: "Swift Parser FX Reporting", company: "Fidelity Bank", file: "swift_parser.py", description: "DevOps engineering for Swift message parsing and FX reporting. Automated deployment, real-time data pipelines, and HA architecture for critical financial operations.", tags: ["Swift", "FX", "CI/CD", "FinTech"] },
  { id: 6,  image:  "/images/access.png", title: "Legal Process Flow & DocMgmt", company: "Access Bank", file: "legal_flow.k8s", description: "Containerized legal process management systems deployed across four tier-1 Nigerian banks. Kubernetes orchestration and secure document handling.", tags: ["Docker", "K8s", "Legal", "4 Banks"] },
  { id: 7,  image: "/images/first.png", title: "Legal Process Flow & DocMgmt", company: "First Bank", file: "legal_flow.k8s", description: "Containerized legal process management systems deployed across four tier-1 Nigerian banks. Kubernetes orchestration and secure document handling.", tags: ["Docker", "K8s", "Legal", "4 Banks"] },
  { id: 8,  image: "/images/union.png", title: "Legal Process Flow & DocMgmt", company: "Union Bank", file: "legal_flow.k8s", description: "Containerized legal process management systems deployed across four tier-1 Nigerian banks. Kubernetes orchestration and secure document handling.", tags: ["Docker", "K8s", "Legal", "4 Banks"] },
  { id: 9,  image: "/images/sterling.png", title: "Legal Process Flow & DocMgmt", company: "Sterling Bank", file: "legal_flow.k8s", description: "Containerized legal process management systems deployed across four tier-1 Nigerian banks. Kubernetes orchestration and secure document handling.", tags: ["Docker", "K8s", "Legal", "4 Banks"] },
  { id: 10,image: "/images/Zojatech.png", title: "Zojatech Multi-Product Platform", company: "Zojatech", file: "zojatech_infra.k8s", description: "DevOps & DevSecOps infrastructure across ZojaPay, Mance, Revvex, SmartSend, and Antan, five products, one unified infrastructure strategy.", tags: ["Microservices", "Payments", "DevSecOps", "Multi-Cloud"] },
  { id: 11, image: "/images/ministry.png", title: "Ministry of Justice Web App", company: "Borno & Delta State Govts", file: "justice_app.yml", description: "Government-grade web application infrastructure for two state Ministries of Justice. Secure hosting, CI/CD pipelines, and monitoring for public-sector digital transformation.", tags: ["GovTech", "Security", "DevOps", "Compliance"] },
  { id: 12, image: "/images/keystone.png", title: "Enterprise Payroll System", company: "Prunedge · Keystone Bank", file: "payroll_engine.ts", description: "Backend payroll management system for Keystone Bank. Salary computation engine, tax automation, and core banking API integrations at enterprise scale.", tags: ["Node.js", "Banking", "Backend", "APIs"] },
  { id: 13, image: "/images/novajii.png", title: "Wellness & SMS Management Portal", company: "Novaji Introserve", file: "sms_portal.js", description: "Backend systems for a wellness platform and enterprise SMS management portal. REST APIs, bulk SMS routing logic, and delivery tracking pipelines.", tags: ["SMS", "Backend", "APIs", "Wellness"] },
  { id: 14, image: "/images/bar.png", title: "NBA Stamp web app", company: "Nigerian Bar Association", file: "nba_stamp.js", description: "Designed and developed backend infrastructure for the NBA Stamp Web Application under the Nigerian Bar Association. Built scalable RESTful APIs to power stamp verification workflows and enterprise-grade SMS management systems.",   tags: ["SMS", "Backend", "APIs", "Wellness"] },
];

export const TERMINAL_LINES = [
  { type: "cmd", text: "whoami" },
  { type: "orange", text: "Senior DevOps & Backend Engineer · CTO @ Emerge" },
  { type: "blank" },
  { type: "cmd", text: "cat ./stack.txt | grep infra" },
  { type: "dim", text: "▸  Cloud Architecture  (AWS · Azure · GCP)" },
  { type: "dim", text: "▸  Container Orchestration  (Docker · K8s)" },
  { type: "dim", text: "▸  CI/CD Pipelines  (Jenkins · GitLab · Actions)" },
  { type: "dim", text: "▸  DevSecOps · Compliance Automation" },
  { type: "dim", text: "▸  USSD Service Infrastructure" },
  { type: "blank" },
  { type: "cmd", text: "kubectl get deployments --all-namespaces | wc -l" },
  { type: "green", text: "42 deployments running across 12 enterprise clients" },
  { type: "blank" },
  { type: "cmd", text: "uptime --pretty" },
  { type: "green", text: "up 3 years, 7 months  ·  SLA: 99.97% ✓" },
  { type: "blank" },
  { type: "cursor" },
];
