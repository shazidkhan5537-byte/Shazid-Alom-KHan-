export type CompetencyDomain = 'all' | 'networking' | 'support' | 'documentation';

export type ExperienceFilter = 'all' | 'networking' | 'support' | 'isp';

export interface OperationalPillar {
  id: string;
  index: string;
  kicker: string;
  title: string;
  summary: string;
  stackLabel: string;
  highlights: string[];
  deliverables: string[];
  topologyNode: string;
}

export interface CompetencyCard {
  id: string;
  domain: Exclude<CompetencyDomain, 'all'>;
  domainLabel: string;
  title: string;
  description: string;
  items: string[];
}

export interface CertificationModule {
  id: string;
  code: string;
  title: string;
  issuer: string;
  summary: string;
  topics: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  level: string;
  degree: string;
  institution: string;
  result?: string;
}

export interface ExperienceDeliverable {
  id: string;
  text: string;
  domains: Array<Exclude<ExperienceFilter, 'all'>>;
}

export interface ExperienceRole {
  id: string;
  period: string;
  employmentType: string;
  location: string;
  roleTitle: string;
  organization: string;
  summary: string;
  deliverables: ExperienceDeliverable[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PROFILE = {
  name: 'Shazid Alom Khan',
  shortRole: 'IT Support & Network Professional',
  currentRole: 'Executive - IT',
  organization: 'Betopia Group',
  workLocation: 'Aqua Tower, 43, Mohakhali C/A, Dhaka',
  homeLocation: 'Bandor, Narayanganj, Bangladesh',
  email: 'shazidalomkhan2@gmail.com',
  phone: '+8801879697845',
  linkedinUrl: 'https://www.linkedin.com/in/shazidalomkhan',
  linkedinDisplay: 'linkedin.com/in/shazidalomkhan',
  portraitUrl: '/assets/aistudio/WhatsApp_Image_2026-09-13_at_7.57.17_PM_0ed4d4f0.jpeg',
  cvPdfUrl: '/assets/aistudio/shazid_alom_khan__491e05b5.pdf',
  heroTitleStart: 'Keeping Enterprise',
  heroTitleAccent: 'Networks',
  heroTitleEnd: 'Always Reliable.',
  heroSummary:
    'IT Support and Network professional with hands-on experience in corporate and ISP environments—skilled in network troubleshooting, MikroTik (MTCNA), LAN/WAN, TCP/IP, DNS, DHCP, and SLA-driven endpoint operations at Betopia Group.',
} as const;

export const HERO_METRICS = [
  {
    id: 'role',
    label: 'Current Role',
    value: 'Executive - IT',
    detail: 'Betopia Group · May 2026 – Present',
  },
  {
    id: 'cert',
    label: 'Certification',
    value: 'MikroTik MTCNA',
    detail: 'Routing · Switching · Bandwidth Control',
  },
  {
    id: 'edu',
    label: 'Education',
    value: 'BSc in CSE',
    detail: 'Uttara University · Diploma GPA 3.32',
  },
  {
    id: 'ops',
    label: 'Core Focus',
    value: 'Corporate & ISP',
    detail: 'LAN/WAN · DNS/DHCP · SLA Support',
  },
] as const;

export const OPERATIONAL_PILLARS: OperationalPillar[] = [
  {
    id: 'lan-wan',
    index: '01',
    kicker: 'Network Infrastructure',
    title: 'LAN/WAN & Core Routing',
    summary:
      'Administering routers, switches, and access points across multiple corporate floors for stable, resilient connectivity.',
    stackLabel: 'MikroTik · Switches · APs',
    topologyNode: 'Core Gateway & Multi-Floor Switching',
    highlights: [
      'Multi-floor router, switch, and access point administration',
      'Bandwidth degradation diagnostics & throughput optimization',
      'Proactive connectivity monitoring across business units',
    ],
    deliverables: [
      'Administered and supported LAN/WAN infrastructure including routers, switches, and access points, ensuring stable and secure network performance.',
      'Diagnosed and resolved network connectivity, internet speed degradation, and bandwidth-related issues, significantly improving user experience and operational efficiency.',
      'Monitored system and network performance, proactively identifying potential issues and implementing preventive measures to ensure uninterrupted operations.',
    ],
  },
  {
    id: 'ip-addressing',
    index: '02',
    kicker: 'Addressing & Services',
    title: 'TCP/IP, DNS, DHCP & Public IP',
    summary:
      'Managing structured IP addressing schemes, DNS/DHCP provisioning, Public IP allocation, and multi-device profiles.',
    stackLabel: 'TCP/IP · DNS · DHCP · VLAN',
    topologyNode: 'Addressing, VLAN & Policy Layer',
    highlights: [
      'Corporate IP addressing & VLAN segmentation',
      'Public IP allocation & multi-device profile routing',
      'Deterministic DNS resolution & DHCP lease governance',
    ],
    deliverables: [
      'Supported IP configuration, DNS, DHCP, and network addressing schemes, including Public IP allocation and multi-device profile configuration.',
      'Configured IP settings, DNS, DHCP, and basic network parameters across corporate and ISP customer topologies.',
      'Collaborated with cross-functional teams to support business operations, implement IT solutions, and improve overall system reliability and performance.',
    ],
  },
  {
    id: 'endpoint-support',
    index: '03',
    kicker: 'End-User Enablement',
    title: 'Multi-Floor Endpoint & SLA Ops',
    summary:
      'Delivering remote and on-site troubleshooting for desktops, laptops, printers, and display hardware within SLA timelines.',
    stackLabel: 'Desktops · Printers · OS · SLA',
    topologyNode: 'Workstations & Peripherals Layer',
    highlights: [
      'Remote & on-site SLA-compliant incident resolution',
      'Desktop, laptop, printer & HDMI/VGA display diagnostics',
      'OS, application & corporate network access provisioning',
    ],
    deliverables: [
      'Managed end-to-end IT support operations across multiple floors, ensuring high availability of network, systems, and user endpoints in a fast-paced corporate environment.',
      'Provided advanced troubleshooting for hardware and software issues including desktops, laptops, printers, and display interfaces (HDMI/VGA), minimizing downtime.',
      'Delivered remote and on-site technical support to end users, resolving issues related to OS, applications, and network access within defined SLA timelines.',
    ],
  },
  {
    id: 'compliance-assets',
    index: '04',
    kicker: 'Governance & Audits',
    title: 'Compliance, Assets & Service Logs',
    summary:
      'Maintaining audit-ready IT asset records, standardized documentation, and enterprise security policy compliance.',
    stackLabel: 'Asset Logs · SOPs · Security',
    topologyNode: 'Audit, Asset Registry & SLA Logs',
    highlights: [
      'Enterprise infrastructure deployment & security compliance',
      'Structured IT asset inventory & lifecycle tracking',
      'Service log documentation & process standardization',
    ],
    deliverables: [
      'Assisted in deployment, maintenance, and troubleshooting of enterprise IT infrastructure, ensuring compliance with organizational standards and security policies.',
      'Maintained IT asset records, documentation, and service logs to ensure audit readiness and efficient resource tracking.',
      'Prevented recurring downtime by documenting root-cause resolutions and standard operating procedures.',
    ],
  },
];

export const COMPETENCY_CARDS: CompetencyCard[] = [
  {
    id: 'network-engineering',
    domain: 'networking',
    domainLabel: 'Network Engineering',
    title: 'Routing, Switching & LAN/WAN',
    description:
      'Designing, segmenting, and troubleshooting corporate and broadband LAN/WAN topologies for consistent uptime.',
    items: [
      'TCP/IP · Subnetting & Addressing',
      'Routing & Switching · VLAN Configuration',
      'LAN/WAN Management & Network Troubleshooting',
    ],
  },
  {
    id: 'mikrotik-routing',
    domain: 'networking',
    domainLabel: 'Network Engineering',
    title: 'MikroTik & ISP Broadband Ops',
    description:
      'Hands-on gateway configuration, Public IP allocation, ONT/modem provisioning, and bandwidth fault isolation.',
    items: [
      'MikroTik (MTCNA) · RouterOS Administration',
      'DNS, DHCP & Public IP Allocation',
      'ONTs, Modems, Routers & Access Points',
    ],
  },
  {
    id: 'it-support-ops',
    domain: 'support',
    domainLabel: 'IT Support Operations',
    title: 'End-User & SLA Incident Support',
    description:
      'Fast, structured L1/L2 remote and on-site resolution for corporate staff and residential/business ISP clients.',
    items: [
      'End-User Support · Remote Troubleshooting',
      'SLA-Based Incident Resolution',
      'OS, Application & Access Provisioning',
    ],
  },
  {
    id: 'hardware-maintenance',
    domain: 'support',
    domainLabel: 'IT Support Operations',
    title: 'Hardware & Peripheral Diagnostics',
    description:
      'Keeping multi-floor workstations, meeting rooms, and shared office peripherals operating without interruption.',
    items: [
      'Desktops, Laptops & Workstation Care',
      'Network Printers & Shared Peripherals',
      'Display Interfaces (HDMI / VGA) & Cabling',
    ],
  },
  {
    id: 'documentation-assets',
    domain: 'documentation',
    domainLabel: 'Documentation & Compliance',
    title: 'Asset Management & Service Logs',
    description:
      'Maintaining clear operational visibility through accurate asset tracking, incident histories, and audit logs.',
    items: [
      'IT Asset Records & Inventory Tracking',
      'Service Logs & Incident Histories',
      'Audit Readiness & Resource Governance',
    ],
  },
  {
    id: 'process-standards',
    domain: 'documentation',
    domainLabel: 'Documentation & Compliance',
    title: 'Standards & Preventive Care',
    description:
      'Aligning infrastructure deployments with corporate security policies and repeatable troubleshooting runbooks.',
    items: [
      'Technical Documentation & Runbooks',
      'Process Standardization & SOPs',
      'Proactive Health Checks & Security Compliance',
    ],
  },
];

export const CERTIFICATIONS: CertificationModule[] = [
  {
    id: 'mtcna',
    code: 'MTCNA',
    title: 'MikroTik Certified Network Associate',
    issuer: 'MikroTik',
    summary:
      'Verified proficiency in RouterOS deployment, bridging, static routing, wireless configuration, firewall basics, queues, and network diagnostics.',
    topics: [
      'RouterOS CLI & Winbox administration',
      'TCP/IP subnetting, DHCP server/client & DNS caching',
      'NAT, basic firewall filtering & address lists',
      'Simple queues & bandwidth management',
      'Bridging, wireless AP/station links & tunnels',
      'Torch, ping, traceroute & interface diagnostics',
    ],
  },
  {
    id: 'corp-isp-ops',
    code: 'LAN / WAN',
    title: 'Enterprise & ISP Network Operations',
    issuer: 'Applied Field Practice',
    summary:
      'Practical infrastructure execution across multi-floor corporate offices (Betopia Group) and ISP broadband customer deployments (Internet@Home LTD).',
    topics: [
      'Multi-floor switch, router & access point management',
      'Public IP allocation & multi-device profile setup',
      'ONT / Modem configuration & Wi-Fi coverage tuning',
      'Bandwidth degradation isolation & field escalation',
    ],
  },
  {
    id: 'sla-compliance',
    code: 'SLA & Audit',
    title: 'IT Service Management & Documentation',
    issuer: 'Corporate Operations',
    summary:
      'Structured ticket resolution, hardware lifecycle logging, and security-compliant workstation administration across cross-functional teams.',
    topics: [
      'SLA-based remote & on-site incident handling',
      'IT asset registry & audit documentation',
      'Workstation, printer & display interface diagnostics',
      'Security policy enforcement & user access control',
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'bsc-cse',
    period: '2026 – Present',
    level: 'Undergraduate Engineering',
    degree: 'Bachelor of Science (BSc) — Computer Science & Engineering',
    institution: 'Uttara University',
  },
  {
    id: 'diploma-cs',
    period: 'Session 2020–2021',
    level: 'Technical Diploma',
    degree: 'Diploma in Computer Science',
    institution: 'Munshiganj Polytechnic Institute',
    result: 'CGPA 3.32 / 4.00',
  },
  {
    id: 'ssc-science',
    period: '2020',
    level: 'Secondary Education',
    degree: 'Secondary School Certificate (SSC) — Science',
    institution: 'Giasuddin Islamic School & College',
    result: 'GPA 4.28 / 5.00',
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'betopia-group',
    period: 'May 2026 – Present',
    employmentType: 'Full-Time · Corporate IT Operations',
    location: 'Aqua Tower, 43, Mohakhali C/A, Dhaka',
    roleTitle: 'Executive - IT',
    organization: 'Betopia Group',
    summary:
      'Managing multi-floor corporate IT support operations, LAN/WAN infrastructure, IP addressing schemes, and audit-ready asset compliance in a fast-paced enterprise headquarters.',
    deliverables: [
      {
        id: 'bg-1',
        text: 'Managed end-to-end IT support operations across multiple floors, ensuring high availability of network, systems, and user endpoints in a fast-paced corporate environment.',
        domains: ['support'],
      },
      {
        id: 'bg-2',
        text: 'Diagnosed and resolved network connectivity, internet speed degradation, and bandwidth-related issues, significantly improving user experience and operational efficiency.',
        domains: ['networking'],
      },
      {
        id: 'bg-3',
        text: 'Administered and supported LAN/WAN infrastructure including routers, switches, and access points, ensuring stable and secure network performance.',
        domains: ['networking'],
      },
      {
        id: 'bg-4',
        text: 'Provided advanced troubleshooting for hardware and software issues including desktops, laptops, printers, and display interfaces (HDMI/VGA), minimizing downtime.',
        domains: ['support'],
      },
      {
        id: 'bg-5',
        text: 'Delivered remote and on-site technical support to end users, resolving issues related to OS, applications, and network access within defined SLA timelines.',
        domains: ['support'],
      },
      {
        id: 'bg-6',
        text: 'Monitored system and network performance, proactively identifying potential issues and implementing preventive measures to ensure uninterrupted operations.',
        domains: ['networking', 'support'],
      },
      {
        id: 'bg-7',
        text: 'Supported IP configuration, DNS, DHCP, and network addressing schemes, including Public IP allocation and multi-device profile configuration.',
        domains: ['networking'],
      },
      {
        id: 'bg-8',
        text: 'Assisted in deployment, maintenance, and troubleshooting of enterprise IT infrastructure, ensuring compliance with organizational standards and security policies.',
        domains: ['networking', 'support'],
      },
      {
        id: 'bg-9',
        text: 'Maintained IT asset records, documentation, and service logs to ensure audit readiness and efficient resource tracking.',
        domains: ['support'],
      },
      {
        id: 'bg-10',
        text: 'Collaborated with cross-functional teams to support business operations, implement IT solutions, and improve overall system reliability and performance.',
        domains: ['support'],
      },
    ],
  },
  {
    id: 'internet-at-home',
    period: '16 Nov 2024 – 31 Jun 2025',
    employmentType: 'Full-Time · ISP Operations',
    location: 'House 45, Road D/15, Banani, Dhaka',
    roleTitle: 'Support Engineer',
    organization: 'Internet@Home LTD',
    summary:
      'Delivered L1 technical support and broadband/corporate network diagnostics—configuring routers, ONTs/modems, DNS/DHCP settings, and coordinating field fault resolution.',
    deliverables: [
      {
        id: 'iah-1',
        text: 'Provided end-to-end technical support for home broadband users and delivered corporate internet support with structured network issue resolution.',
        domains: ['isp', 'support'],
      },
      {
        id: 'iah-2',
        text: 'Diagnosed and troubleshot internet connectivity, speed, and network-related issues while monitoring network performance.',
        domains: ['isp', 'networking'],
      },
      {
        id: 'iah-3',
        text: 'Configured and supported routers, ONTs/Modems, and customer network devices alongside IP settings, DNS, and DHCP parameters.',
        domains: ['isp', 'networking'],
      },
      {
        id: 'iah-4',
        text: 'Resolved LAN, Wi-Fi, and internet access issues for residential and corporate clients via remote troubleshooting and guided user support.',
        domains: ['isp', 'support'],
      },
      {
        id: 'iah-5',
        text: 'Coordinated with field engineers for on-site fault resolution and provided reliable first-level (L1) technical support for ISP services.',
        domains: ['isp', 'support'],
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What kind of IT & Network roles are you focused on?',
    answer:
      'I specialize in corporate IT infrastructure, Network Support Engineering, and Systems Administration—covering MikroTik routing, multi-floor LAN/WAN maintenance, IP/DNS/DHCP management, and SLA-driven endpoint support.',
  },
  {
    id: 'faq-2',
    question: 'How does your ISP background help in corporate environments?',
    answer:
      'Working as a Support Engineer at Internet@Home LTD trained me to isolate last-mile broadband, ONT/modem, Wi-Fi, and bandwidth bottlenecks rapidly under live user pressure. In corporate headquarters like Betopia Group, that translates into faster root-cause diagnostics and higher uptime.',
  },
  {
    id: 'faq-3',
    question: 'Which networking tools and protocols do you work with daily?',
    answer:
      'I hold an MTCNA (MikroTik Certified Network Associate) certification and work daily with MikroTik RouterOS, TCP/IP addressing, VLAN configuration, DNS, DHCP, Public IP allocation, managed switches, access points, and structured service logs.',
  },
  {
    id: 'faq-4',
    question: 'Are you available for full-time opportunities or technical consultations?',
    answer:
      'Yes. I am currently based in Dhaka and Narayanganj, pursuing my BSc in Computer Science & Engineering at Uttara University alongside full-time work. You can reach me directly by email or LinkedIn to discuss opportunities.',
  },
];
