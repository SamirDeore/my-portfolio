export interface CertificateAsset {
  id: 'ejpt' | 'springer' | 'jetir';
  src: string;
  pdfSrc?: string;
  title: string;
  subtitle: string;
  alt: string;
}

export interface NavItem {
  id: string;
  label: string;
  index: string;
}

export interface RoleEntry {
  title: string;
  affiliation?: string;
  date: string;
  bullets: Array<{ text: string; strong?: string[] }>;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface WorkflowStep {
  num: string;
  title: string;
  desc: string;
}

export interface ModuleItem {
  num: string;
  title: string;
  desc: string;
}

export interface MetaKV {
  key: string;
  value: string;
}

export interface ProjectEntry {
  id: string;
  index: string;
  featured?: boolean;
  badges: Array<{ label: string; accent?: boolean }>;
  title: string;
  summary: string;
  metrics: ProjectMetric[];
  tags: string[];
  paperUrl?: string;
  paperLabel?: string;
  certificateId?: CertificateAsset['id'];
  expandClosedLabel: string;
  expandOpenLabel: string;
  modules?: ModuleItem[];
  workflow?: WorkflowStep[];
  highlights?: Array<{ prefix?: string; strong?: string; suffix?: string }>;
  notes?: Array<{ label: string; body: string }>;
  metaTitle?: string;
  meta?: MetaKV[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Samiran Satish Deore',
  shortName: 'Samiran Deore',
  monogram: 'SD',
  role: 'Red Team Analyst & Security Researcher',
  location: 'Mumbai, Maharashtra',
  cityCountry: 'Mumbai, India',
  email: 'samiransatishdeore@gmail.com',
  phone: '+91 7066819057',
  phoneHref: 'tel:+917066819057',
  linkedinUrl: 'https://linkedin.com/in/samiran-deore',
  linkedinLabel: 'LinkedIn',
  ejptVerifyUrl: 'https://certs.ine.com',
  resumeUrl: '/assets/Samiran_Resume.pdf',
  resumeDownloadName: 'Samiran_Satish_Deore_Resume.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', index: '00' },
  { id: 'certifications', label: 'Certs & CVEs', index: '01' },
  { id: 'experience', label: 'Experience', index: '02' },
  { id: 'projects', label: 'Projects', index: '03' },
  { id: 'skills', label: 'Skills', index: '04' },
  { id: 'credentials', label: 'Education', index: '05' },
  { id: 'contact', label: 'Contact', index: '06' },
];

export interface CertificationEntry {
  id: string;
  code: string;
  name: string;
  issuer: string;
  status: 'Completed' | 'Preparing for Exam';
  meta: string;
  logo: string;
  logoFit: 'cover' | 'contain';
  certificateId?: CertificateAsset['id'];
  verifyUrl?: string;
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'cpts',
    code: 'CPTS',
    name: 'Certified Penetration Testing Specialist',
    issuer: 'Hack The Box',
    status: 'Preparing for Exam',
    meta: 'In preparation for exam',
    logo: '/assets/logos/cpts.jpeg',
    logoFit: 'cover',
  },
  {
    id: 'ejpt',
    code: 'eJPT',
    name: 'eLearnSecurity Junior Penetration Tester',
    issuer: 'INE Security',
    status: 'Completed',
    meta: 'May 2026 · ID: 182712792',
    logo: '/assets/logos/ejpt.png',
    logoFit: 'contain',
    certificateId: 'ejpt',
    verifyUrl: 'https://certs.ine.com',
  },
];

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  location?: string;
}

export const EDUCATION: EducationEntry[] = [
  {
    degree: 'B.Tech in Cyber Security',
    institution: 'Shah and Anchor Kutchhi Engineering College',
    period: 'Nov 2022 – May 2025',
    location: 'Mumbai, India',
  },
  {
    degree: 'Diploma in Computer Engineering',
    institution: 'Vidyalankar Polytechnic',
    period: '2019 – 2022',
    location: 'Mumbai, India',
  },
];

export interface CveDisclosureEntry {
  slot: string;
  title: string;
  severity: 'High – Critical';
  status: 'Pending Acknowledgement';
}

/* Strictly grounded in resume wording: 5 independently submitted vulnerability
   reports on a device, self-assessed as High to Critical severity, under review.
   No unpublished target, vendor, or device details are exposed. */
export const CVE_DISCLOSURES: CveDisclosureEntry[] = [
  { slot: 'SUBMISSION 01', title: 'Vulnerability Report #1', severity: 'High – Critical', status: 'Pending Acknowledgement' },
  { slot: 'SUBMISSION 02', title: 'Vulnerability Report #2', severity: 'High – Critical', status: 'Pending Acknowledgement' },
  { slot: 'SUBMISSION 03', title: 'Vulnerability Report #3', severity: 'High – Critical', status: 'Pending Acknowledgement' },
  { slot: 'SUBMISSION 04', title: 'Vulnerability Report #4', severity: 'High – Critical', status: 'Pending Acknowledgement' },
  { slot: 'SUBMISSION 05', title: 'Vulnerability Report #5', severity: 'High – Critical', status: 'Pending Acknowledgement' },
];

export const HERO_METRICS: Array<{ value: string; label: string; badge?: string; isDynamicExp?: boolean }> = [
  { value: '', label: 'Web, API & network penetration testing experience', isDynamicExp: true },
  { value: '5', label: 'High-to-Critical vulnerability reports submitted for CVE review', badge: 'Pending' },
  { value: 'eJPT', label: 'eLearnSecurity Junior Penetration Tester, INE Security' },
  { value: '2', label: 'Peer-reviewed publications (Springer Nature & JETIR)' },
];

export const CERTIFICATES: Record<CertificateAsset['id'], CertificateAsset> = {
  ejpt: {
    id: 'ejpt',
    src: '/assets/certificates/ejpt-certificate.png',
    title: 'eJPT: Junior Penetration Tester Certificate',
    subtitle: 'INE Security · Awarded May 18, 2026 · Certification ID: 182712792',
    alt: 'INE Security eJPT Junior Penetration Tester certificate awarded to Samiran Deore',
  },
  springer: {
    id: 'springer',
    src: '/assets/certificates/springer-certificate.jpg',
    pdfSrc: '/assets/certificates/springer-certificate.pdf',
    title: 'Springer Nature: ICT4SD 2025 Certificate',
    subtitle: '10th International Conference on ICT for Sustainable Development · Goa, India · 17–19 July 2025',
    alt: 'ICT4SD 2025 certificate issued with Springer Nature naming Samiran Deore as co-author',
  },
  jetir: {
    id: 'jetir',
    src: '/assets/certificates/jetir-certificate.jpg',
    title: 'JETIR: Certificate of Publication',
    subtitle: 'ISSN 2349-5162 · Volume 11, Issue 6 · June 2024 · Paper ID: JETIR2406227',
    alt: 'JETIR Certificate of Publication awarded to Samiran Deore for Fake News Detection System',
  },
};

export const COE_LAB_ORG = {
  name: 'COE CNDS Lab, VJTI',
  focus: 'Security Research · Progression across 4 roles',
  tenure: 'July 2025 – Present',
  location: 'Mumbai, India',
  roles: [
    {
      title: 'Junior Researcher, Security Research',
      date: 'Dec 2026 – Present',
      bullets: [
        { text: 'Perform network penetration testing, assessing exposed services, protocols, and device configurations for exploitable weaknesses.' },
        { text: 'Conduct end-to-end VAPT, from reconnaissance and vulnerability assessment to exploitation and validation.' },
        {
          text: 'Independently discovered and submitted 5 vulnerability reports on a device for CVE acknowledgement, self-assessed as High to Critical severity; currently under review.',
          strong: ['5 vulnerability reports'],
        },
      ],
    },
    {
      title: 'Security Engineer',
      affiliation: '(via Pelorus Technologies (P) Limited)',
      date: 'Apr 2026 – Dec 2026',
      bullets: [
        { text: 'Performed web and API penetration testing against OWASP Top 10, assessing authentication, input validation, and access-control flaws using Burp Suite on internal Linux (Ubuntu) consoles.' },
        { text: 'Validated identified vulnerabilities, re-tested after fixes, and documented findings with clear reproduction steps and remediation guidance for development teams.' },
      ],
    },
    {
      title: 'Junior Researcher, Security Research',
      date: 'Nov 2025 – Apr 2026',
      bullets: [
        { text: 'Conducted web VAPT on 5+ device-management consoles with Burp Suite, examining authentication bypass, IDOR, and command injection per OWASP and API best practices.' },
        { text: 'Reviewed 4+ enterprise firmware images via Ghidra static analysis and source-code review to identify weak endpoints and recreate CVE-class vulnerability patterns.' },
        { text: 'Researched 10+ protocol-level CVEs across SNMP, FTP, TFTP, Telnet, UDP, and RPC, mapping impact with CVSS scoring and MITRE ATT&CK TTPs.' },
        { text: 'Reduced manual analysis effort by roughly 35% by integrating AI-assisted tooling into vulnerability triage, reporting, and disclosure workflows.' },
      ],
    },
    {
      title: 'VAPT Intern, Security Research',
      date: 'July 2025 – Nov 2025',
      bullets: [
        { text: 'Performed web penetration testing on enterprise interfaces per OWASP Top 10 and NIST, recreating 15+ documented CVEs spanning command injection, SQL injection, authentication bypass, and privilege escalation.' },
        { text: 'Validated 8+ vulnerability classes with Burp Suite, Metasploit, and custom Python scripts in controlled labs without impacting production systems.' },
        { text: 'Compiled 12+ technical reports with CVSS scoring detailing reproduction steps, impact analysis, and remediation guidance.' },
      ],
    },
  ] as RoleEntry[],
};

export const TITANIUM_INTERNSHIP = {
  badge: 'Internship',
  org: 'Titanium Technologies',
  role: 'Cyber Security Intern, SOC / SIEM',
  tenure: 'Mar 2025 – May 2025',
  location: 'Mumbai, India',
  bullets: [
    'Monitored 500+ daily security logs across SIEM dashboards and Wireshark, investigating packet captures and correlating anomalous traffic with MITRE ATT&CK techniques to support incident detection.',
  ],
};

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'stegoscan',
    index: '01 / 04',
    featured: true,
    badges: [
      { label: 'Featured · Most Recent', accent: true },
      { label: 'Digital Forensics' },
    ],
    title: 'StegoScan: Deterministic Digital Forensics Framework',
    summary:
      'Architected a privacy-preserving forensic pipeline with 5 deterministic analysis modules, engineered for legal admissibility under the Daubert Standard and validated on BOSSBase and CASIA V2.0 datasets. Designed a protocol-synchronized LSB steganography engine with 32-bit header verification and a computer vision QR threat scanner tracing up to 10 redirect hops to unmask phishing payloads.',
    metrics: [
      { value: '5 Modules', label: 'Deterministic forensic suite' },
      { value: '32-bit', label: 'LSB length header verification' },
      { value: '10 Hops', label: 'Max QR redirect trace depth' },
      { value: 'Local-First', label: 'Privacy-preserving execution' },
    ],
    tags: [
      'Python',
      'Flask',
      'OpenCV',
      'NumPy',
      'Pillow',
      'piexif',
      'pyzbar',
      'BeautifulSoup4',
      'HTML5 Canvas',
      'JavaScript',
    ],
    expandClosedLabel: 'View Technical Breakdown',
    expandOpenLabel: 'Hide Technical Breakdown',
    modules: [
      {
        num: 'MODULE 01',
        title: 'Error Level Analysis (ELA)',
        desc: 'Client-side JPEG re-compression difference engine with adjustable quality, scale, and threshold controls, colorized difference maps, edge detection, auto-highlighting of suspicious regions, side-by-side comparison slider, zoom/magnifier, pixel inspector, and original vs. ELA histograms.',
      },
      {
        num: 'MODULE 02',
        title: 'EXIF & Metadata Forensics',
        desc: 'Dual-parser metadata extraction using Pillow with piexif fallback to surface file properties, dimensions, camera make/model/software, and GPS coordinates converted from DMS to decimal format with map lookup support.',
      },
      {
        num: 'MODULE 03',
        title: 'LSB Steganography & Steganalysis',
        desc: 'RGB pixel-plane encode/decode engine using a 32-bit binary length header, explicit bitmasking, and delimiter verification. Supports optional SHA-256-derived XOR payload encryption (Base64 encoded) and a chi-square pair-coincidence detector scoring images 0–1 (Clean / Suspicious / Likely Stego).',
      },
      {
        num: 'MODULE 04',
        title: 'QR Code Threat Scanner',
        desc: 'Multi-stage detector combining OpenCV (grayscale, binary/adaptive thresholds, blur, Canny edges, histogram equalization, multi-scale, and 90°/180°/270° rotation) with pyzbar fallback. Flags HTTP links, suspicious TLDs, shorteners, raw IPs, executable downloads, open/WEP WiFi, and Base64 payloads, then traces up to 10 HTTP redirect hops and inspects landing pages for insecure login forms, permission prompts, and scam indicators. Includes QR generation.',
      },
      {
        num: 'MODULE 05',
        title: 'Tracking Pixel Embedder & Detector',
        desc: 'Embeds 1×1 tracking pixels at selectable coordinates (random, corners, center) and scans received images across 8-neighbor grids for isolated near-white pixels. Serves a 1×1 transparent GIF beacon with no-cache headers and logs access metadata in local JSON with one-click log reset.',
      },
    ],
    workflow: [
      { num: '01', title: 'Ingest', desc: 'Evidence uploaded via web interface (PNG, JPG, JPEG, GIF, WEBP; BMP supported for QR).' },
      { num: '02', title: 'Validate', desc: '16 MB upload cap, extension allowlist, and sanitized temporary filenames.' },
      { num: '03', title: 'Analyze', desc: 'Deterministic processing across ELA, EXIF, LSB, QR, or tracking-pixel modules.' },
      { num: '04', title: 'Purge', desc: 'Server-side temporary files deleted immediately after processing completes.' },
      { num: '05', title: 'Report', desc: 'Structured JSON findings, severity flags, probability verdicts, and visual overlays.' },
    ],
    notes: [
      {
        label: 'Validation & Legal Admissibility',
        body: 'Engineered for repeatability and legal admissibility under the Daubert Standard, and validated against the BOSSBase and CASIA V2.0 benchmark datasets.',
      },
      {
        label: 'Verified Stack',
        body: 'Python, Flask (Blueprints, Flask-CORS, Flask-WTF), Werkzeug, OpenCV, Pillow, NumPy, piexif, pyzbar, qrcode, requests, BeautifulSoup4, lxml, HTML5 Canvas, and JavaScript. All image analysis runs locally with no external image transmission.',
      },
    ],
  },
  {
    id: 'bot-detection',
    index: '02 / 04',
    badges: [
      { label: 'Published in Springer Nature', accent: true },
      { label: 'ICT4SD 2025' },
    ],
    title: 'Critical Security Alert: Suspicious Bot Detection',
    summary:
      'Developed a real-time passive bot detection system using FastAPI and XGBoost to defend against DoS and DDoS attacks without intrusive CAPTCHA puzzles. Collected 5,000+ user behaviour signals (mouse movement, typing patterns, device metadata) through a React.js interface, designed with a privacy-compliant architecture and UIDAI infrastructure integration.',
    metrics: [
      { value: '92%', label: 'Detection accuracy' },
      { value: '5,000+', label: 'Behaviour signals collected' },
      { value: '+18%', label: 'Accuracy vs legacy CAPTCHA' },
    ],
    tags: ['FastAPI', 'XGBoost', 'React.js', 'Scikit-learn', 'MongoDB', 'Python', 'AES-256'],
    paperUrl: 'https://link.springer.com/chapter/10.1007/978-3-032-06700-5_49',
    paperLabel: 'Read Springer Paper',
    certificateId: 'springer',
    expandClosedLabel: 'View Details',
    expandOpenLabel: 'Hide Details',
    highlights: [
      { prefix: 'Developed a real-time passive bot detection system using FastAPI and XGBoost with ', strong: '92% detection accuracy', suffix: '.' },
      { prefix: 'Collected ', strong: '5,000+ user behaviour signals', suffix: ' (mouse movement, typing patterns, device metadata) through a React.js interface.' },
      { prefix: 'Replaced traditional CAPTCHA with non-intrusive behavioural analysis, improving accessibility and user experience.' },
      { prefix: 'Benchmarked against legacy CAPTCHA systems on public datasets, achieving ', strong: '18% higher accuracy', suffix: '.' },
      { prefix: 'Designed to defend against DoS and DDoS attacks through passive, AI-driven validation.' },
      { prefix: 'Highlights a privacy-compliant architecture and integration with ', strong: 'UIDAI infrastructure', suffix: '.' },
    ],
    notes: [
      {
        label: 'Architecture & Privacy Controls',
        body: 'Implements a passive CAPTCHA (pCAPTCHA) flow: a client loader script verifies integrity, captures behavioural cues (such as mouse velocity and keystroke timing intervals), and submits them via POST to a FastAPI backend. Scikit-learn handles preprocessing before XGBoost scores the session and returns a signed verification token; MongoDB stores encrypted interaction records using AES-256 without collecting personally identifiable information (PII).',
      },
    ],
    metaTitle: 'Publication Details',
    meta: [
      { key: 'Venue', value: '10th International Conference on ICT for Sustainable Development (ICT4SD 2025)' },
      { key: 'Publisher', value: 'Springer Nature' },
      { key: 'Conference Date & Location', value: '17–19 July 2025 · Goa, India' },
      { key: 'Co-Authors', value: 'Kaushal Kotkar, Samiran Deore, Riddhi Tak, Tejal Deshmukh, Rupali Vairagade, Nilakshi Jain' },
    ],
  },
  {
    id: 'fake-news',
    index: '03 / 04',
    badges: [
      { label: 'Published in JETIR', accent: true },
      { label: 'June 2024' },
    ],
    title: 'Fake News Detection System',
    summary:
      'Developed a machine learning pipeline using TF-IDF and Logistic Regression to classify fake and real news across 10,000+ preprocessed records, applying NLP and cybersecurity principles to flag misinformation in digital media and web sources.',
    metrics: [
      { value: '85%', label: 'Classification accuracy' },
      { value: '10,000+', label: 'News records preprocessed' },
      { value: '+12%', label: 'F1-score vs baselines' },
    ],
    tags: ['Python', 'TF-IDF', 'Logistic Regression', 'NLP', 'Scikit-learn', 'Feature Engineering'],
    paperUrl: 'https://www.jetir.org/view?paper=JETIR2406227',
    paperLabel: 'Read JETIR Paper',
    certificateId: 'jetir',
    expandClosedLabel: 'View Details',
    expandOpenLabel: 'Hide Details',
    highlights: [
      { prefix: 'Developed a machine learning pipeline using TF-IDF and Logistic Regression to classify fake and real news with ', strong: '85% accuracy', suffix: '.' },
      { prefix: 'Preprocessed ', strong: '10,000+ news records', suffix: ' using tokenization, stopword removal, and vectorization.' },
      { prefix: 'Applied NLP and cybersecurity principles to flag misinformation in digital media and web sources.' },
      { prefix: 'Benchmarked against baseline classifiers, achieving a ', strong: '12% improvement in F1-score', suffix: ' on real-world datasets.' },
    ],
    notes: [
      {
        label: 'Pipeline Methodology',
        body: 'Raw articles undergo cleaning, lowercasing, tokenization, stopword/punctuation removal, and stemming/lemmatization before TF-IDF and linguistic feature extraction. A supervised Logistic Regression classifier is tuned with cross-validation and hyperparameter optimization to deliver binary labels and probability scores, evaluated on accuracy, precision, recall, and F1-score.',
      },
    ],
    metaTitle: 'Publication Details',
    meta: [
      { key: 'Paper Title', value: 'Fake News Detection System Using Logistic Regression, NLP & Feature Engineering' },
      { key: 'Journal', value: 'JETIR (ISSN: 2349-5162) · Vol. 11, Issue 6' },
      { key: 'Publication Date', value: '10 June 2024' },
      { key: 'Paper / Registration ID', value: 'JETIR2406227 · Reg. ID 539034' },
    ],
  },
  {
    id: 'azure-siem',
    index: '04 / 04',
    badges: [{ label: 'Cloud Security · SOC' }],
    title: 'SIEM Implementation using Azure Cloud',
    summary:
      'Deployed a cloud-native SIEM using Azure Sentinel and Log Analytics with automated shell-scripted log parsing, IP-based geolocation tracking, and custom correlation dashboards to accelerate SOC threat detection and incident response.',
    metrics: [
      { value: '200+ / hr', label: 'Log events monitored' },
      { value: '−30%', label: 'Avg. incident response time' },
      { value: '10+', label: 'Dashboards & correlation rules' },
      { value: '−18%', label: 'Fewer false positives' },
    ],
    tags: ['Azure Sentinel', 'Log Analytics', 'Microsoft Azure', 'Azure Security Center', 'Shell Scripting', 'Syslog', 'SIEM'],
    expandClosedLabel: 'View Details',
    expandOpenLabel: 'Hide Details',
    highlights: [
      { prefix: 'Deployed a cloud-native SIEM using Azure Sentinel and Log Analytics to monitor ', strong: '200+ log events per hour', suffix: '.' },
      { prefix: 'Automated alert generation and log parsing with shell scripting, reducing average incident response time by ', strong: '30%', suffix: '.' },
      { prefix: 'Implemented IP-based geolocation tracking to flag suspicious login attempts across regions.' },
      { prefix: 'Designed ', strong: '10+ real-time dashboards', suffix: ' and custom correlation rules to improve threat visibility and analyst efficiency.' },
      { prefix: 'Benchmarked anomaly detection improvements, resulting in ', strong: '18% fewer false positives', suffix: '.' },
    ],
    workflow: [
      { num: '01', title: 'Collect', desc: 'Ingest logs from endpoints, servers, applications, and network devices (Syslog).' },
      { num: '02', title: 'Normalize', desc: 'Standardize heterogeneous event logs via automated shell-scripted parsing.' },
      { num: '03', title: 'Correlate', desc: 'Apply custom rules and IP geolocation tracking in Azure Sentinel.' },
      { num: '04', title: 'Alert', desc: 'Surface suspicious logins and anomalies across 10+ live dashboards.' },
      { num: '05', title: 'Respond', desc: 'Support SOC triage, incident investigation, and compliance reporting.' },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Web & API Security',
    items: [
      'OWASP Top 10', 'REST API', 'GraphQL', 'SOAP', 'WebSockets', 'JWT', 'OAuth 2.0',
      'SAML', 'SSO', 'Authentication & Session Management', 'XSS', 'SQL Injection', 'IDOR',
      'Command Injection', 'SSRF', 'CSRF', 'SSTI', 'CORS Misconfiguration',
      'Insecure Deserialization', 'HTTP Request Smuggling',
    ],
  },
  {
    category: 'Security Tools',
    items: [
      'Burp Suite', 'OWASP ZAP', 'Postman', 'Nmap', 'Metasploit', 'Nessus', 'OpenVAS',
      'Nuclei', 'Nikto', 'SQLmap', 'Ffuf', 'Wfuzz', 'Wireshark', 'Hashcat',
      'Kali Linux', 'IDA Pro', 'Ghidra',
    ],
  },
  {
    category: 'Network & Protocol Security',
    items: [
      'SNMP', 'FTP', 'TFTP', 'Telnet', 'UDP', 'RPC', 'SSL/TLS Auditing',
      'VPN/IPsec Testing', 'VLAN Hopping', 'Lateral Movement', 'Pivoting',
      'Active Directory Exploitation', 'IDS/IPS Evasion',
    ],
  },
  {
    category: 'SOC, Cloud & Frameworks',
    items: [
      'Splunk', 'Azure Sentinel', 'SIEM', 'Threat Hunting', 'Incident Response',
      'Patch Diffing', 'MITRE ATT&CK', 'NIST CSF', 'CVSS', 'Microsoft Azure',
      'Docker', 'Git', 'Linux/Unix', 'CI/CD',
    ],
  },
  {
    category: 'Security Concepts',
    items: [
      'VAPT', 'Source-Code Review', 'CVE Research & Recreation', 'Exploit Analysis',
      'Static & Dynamic Analysis', 'Privilege Escalation', 'Memory Corruption',
      'Remote Code Execution (RCE)', 'AI-Assisted Vulnerability Triage',
    ],
  },
  {
    category: 'Languages',
    items: ['Python', 'Bash', 'C', 'C++', 'JavaScript', 'SQL'],
  },
];

export const PUBLICATIONS = [
  {
    title: 'Critical Security Alert: Suspicious Bot Detection',
    meta: 'Springer Nature · 10th International Conference on ICT for Sustainable Development (ICT4SD 2025) · 17–19 July 2025',
    paperUrl: 'https://link.springer.com/chapter/10.1007/978-3-032-06700-5_49',
    certificateId: 'springer' as const,
  },
  {
    title: 'Fake News Detection System',
    meta: 'Journal of Emerging Technologies and Innovative Research (JETIR) · ISSN 2349-5162 · Vol. 11, Issue 6 · June 2024',
    paperUrl: 'https://www.jetir.org/view?paper=JETIR2406227',
    certificateId: 'jetir' as const,
  },
];

export interface AmbientFragment {
  text: string;
  x: string;
  y: string;
  dur: string;
  delay: string;
  dir: 'a' | 'b';
}

/* Strictly synthetic / resume-grounded red-team & security research fragments.
   Gently drifting in the background; zero real targets or unpublished reports. */
export const AMBIENT_FRAGMENTS: AmbientFragment[] = [
  { text: 'OWASP Top 10 · Auth Bypass', x: '4%', y: '16%', dur: '24s', delay: '0s', dir: 'a' },
  { text: 'MITRE ATT&CK · T1190', x: '72%', y: '14%', dur: '28s', delay: '-5s', dir: 'b' },
  { text: 'Ghidra · Static Firmware', x: '8%', y: '38%', dur: '26s', delay: '-9s', dir: 'a' },
  { text: 'SNMP · FTP · TFTP · Telnet · RPC', x: '68%', y: '34%', dur: '30s', delay: '-3s', dir: 'b' },
  { text: 'nmap -sV -Pn 192.0.2.10', x: '18%', y: '62%', dur: '27s', delay: '-12s', dir: 'b' },
  { text: 'Burp Suite · IDOR & SSRF', x: '74%', y: '58%', dur: '23s', delay: '-7s', dir: 'a' },
  { text: 'AD · Pivoting · Lateral Movement', x: '5%', y: '80%', dur: '29s', delay: '-15s', dir: 'a' },
  { text: 'CVSS · Triage & Remediation', x: '66%', y: '79%', dur: '25s', delay: '-11s', dir: 'b' },
  { text: 'StegoScan · 32-bit LSB Header', x: '34%', y: '24%', dur: '31s', delay: '-18s', dir: 'b' },
  { text: '0x7f 0x45 0x4c 0x46 · ELF', x: '44%', y: '70%', dur: '26s', delay: '-6s', dir: 'a' },
  { text: 'Azure Sentinel · SIEM · KQL', x: '26%', y: '89%', dur: '24s', delay: '-14s', dir: 'b' },
  { text: 'GET /api/v1/health · TLSv1.3', x: '54%', y: '48%', dur: '28s', delay: '-20s', dir: 'a' },
];
