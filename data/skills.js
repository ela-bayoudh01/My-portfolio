// Skills matrix: columns = domains, cells = skills.
// level: 'confirmed' | 'working' | 'notions'. A skill without evidence is 'notions' at most.
// evidence refs: a case/more-work id ('flow-guard'), an internship ('exp:pura') or an award ('award:mini-ctf').
export const skillGroups = [
  {
    category: { en: 'Network Security', fr: 'Sécurité réseau' },
    items: [
      { name: { en: 'Cisco FTD log analysis', fr: 'Analyse de logs Cisco FTD' }, level: 'confirmed', evidence: ['flow-guard'] },
      { name: { en: 'Network flow analysis', fr: 'Analyse de flux réseau' }, level: 'confirmed', evidence: ['flow-guard'] },
      { name: { en: 'ACL / least privilege', fr: 'ACL / moindre privilège' }, level: 'confirmed', evidence: ['flow-guard'] },
      { name: { en: 'Segmentation', fr: 'Segmentation' }, level: 'confirmed', evidence: ['flow-guard', 'mini-datacenter'] },
      { name: 'OPNsense', level: 'working', evidence: ['mini-datacenter'] },
      { name: 'VyOS', level: 'working', evidence: ['mini-datacenter'] },
      { name: 'Zero Trust', level: 'working', evidence: ['sentinelbank'] },
      { name: 'pfSense (NAT, rules, OpenVPN)', level: 'notions', evidence: [] },
      { name: { en: 'VPN design', fr: 'Conception VPN' }, level: 'notions', evidence: [] },
    ],
  },
  {
    category: { en: 'Detection & Response', fr: 'Détection & réponse' },
    items: [
      { name: 'Wazuh SIEM', level: 'confirmed', evidence: ['home-lab-soc', 'mini-datacenter'] },
      { name: 'Sysmon', level: 'confirmed', evidence: ['home-lab-soc'] },
      { name: { en: 'Alert triage & investigation', fr: "Triage & investigation d'alertes" }, level: 'confirmed', evidence: ['home-lab-soc'] },
      { name: { en: 'Custom detection rules (Wazuh XML)', fr: 'Règles de détection (Wazuh XML)' }, level: 'confirmed', evidence: ['home-lab-soc'] },
      { name: { en: 'MITRE ATT&CK mapping', fr: 'Mapping MITRE ATT&CK' }, level: 'working', evidence: ['home-lab-soc'] },
      { name: 'Windows Event IDs', level: 'working', evidence: ['home-lab-soc'] },
      { name: 'CTF (web, crypto, forensics)', level: 'working', evidence: ['award:mini-ctf'] },
      { name: 'SOAR', level: 'notions', evidence: [] },
      { name: 'Digital Forensics', level: 'notions', evidence: [] },
    ],
  },
  {
    category: { en: 'Offensive (for defense)', fr: 'Offensif (pour défendre)' },
    items: [
      { name: 'Nmap', level: 'working', evidence: ['cisco-eh-labs'] },
      { name: 'Kali Linux', level: 'working', evidence: ['home-lab-soc', 'cisco-eh-labs'] },
      { name: 'OSINT (dorking, Shodan)', level: 'working', evidence: ['cisco-eh-labs'] },
      { name: 'Scapy', level: 'notions', evidence: ['cisco-eh-labs'] },
      { name: 'Metasploit (labs)', level: 'notions', evidence: [] },
    ],
  },
  {
    category: { en: 'Cloud & Infrastructure', fr: 'Cloud & infrastructure' },
    items: [
      { name: 'Linux', level: 'confirmed', evidence: ['home-lab-soc', 'mini-datacenter'] },
      { name: 'Docker', level: 'confirmed', evidence: ['home-lab-soc', 'devsecops-pipeline', 'sentinelbank', 'mini-datacenter'] },
      { name: 'VMware', level: 'confirmed', evidence: ['home-lab-soc'] },
      { name: 'GNS3', level: 'working', evidence: ['mini-datacenter'] },
      { name: { en: 'VRRP / CARP / LACP (high availability)', fr: 'VRRP / CARP / LACP (haute disponibilité)' }, level: 'working', evidence: ['mini-datacenter'] },
      { name: 'OpenLDAP', level: 'working', evidence: ['mini-datacenter'] },
      { name: { en: 'MariaDB replication', fr: 'Réplication MariaDB' }, level: 'working', evidence: ['mini-datacenter'] },
      { name: 'NAS (NFS / SMB)', level: 'working', evidence: ['mini-datacenter'] },
      { name: 'Zabbix', level: 'working', evidence: ['mini-datacenter'] },
      { name: 'OpenStack (MicroStack)', level: 'notions', evidence: [] },
      { name: 'Windows Server (AD DS, DNS, GPO)', level: 'notions', evidence: [] },
      { name: 'Kubernetes', level: 'notions', evidence: [] },
      { name: 'Azure', level: 'notions', evidence: [] },
    ],
  },
  {
    category: { en: 'DevSecOps & AppSec', fr: 'DevSecOps & AppSec' },
    items: [
      { name: 'GitHub Actions', level: 'confirmed', evidence: ['devsecops-pipeline'] },
      { name: 'Gitleaks', level: 'confirmed', evidence: ['devsecops-pipeline'] },
      { name: 'Trivy', level: 'confirmed', evidence: ['devsecops-pipeline'] },
      { name: { en: 'Secret scanning / security gates', fr: 'Scan de secrets / security gates' }, level: 'confirmed', evidence: ['devsecops-pipeline'] },
      { name: 'JWT', level: 'confirmed', evidence: ['sentinelbank', 'exp:pura'] },
      { name: 'Keycloak (OAuth 2.0 / OIDC)', level: 'working', evidence: ['sentinelbank'] },
      { name: 'RBAC', level: 'working', evidence: ['sentinelbank', 'exp:pura'] },
      { name: 'OWASP Top 10', level: 'working', evidence: ['sentinelbank'] },
    ],
  },
  {
    category: { en: 'Development', fr: 'Développement' },
    items: [
      { name: 'Python', level: 'confirmed', evidence: ['flow-guard', 'crypto'] },
      { name: 'FastAPI', level: 'confirmed', evidence: ['flow-guard'] },
      { name: 'TypeScript / JavaScript', level: 'confirmed', evidence: ['flow-guard', 'sentinelbank'] },
      { name: 'React', level: 'confirmed', evidence: ['flow-guard', 'exp:electrocontact'] },
      { name: 'SQL', level: 'confirmed', evidence: ['flow-guard', 'sentinelbank', 'exp:electrocontact'] },
      { name: 'Java / Spring Boot', level: 'working', evidence: ['sentinelbank'] },
      { name: 'Angular', level: 'working', evidence: ['sentinelbank'] },
      { name: 'Node.js / NestJS', level: 'working', evidence: ['exp:pura', 'exp:electrocontact'] },
      { name: 'Bash', level: 'notions', evidence: [] },
      { name: 'PHP / Symfony', level: 'notions', evidence: [] },
    ],
  },
  {
    category: { en: 'GRC', fr: 'GRC' },
    items: [
      { name: { en: 'Privacy by Design audit', fr: 'Audit Privacy by Design' }, level: 'working', evidence: ['privacy-audit'] },
      { name: { en: 'ISO 27001, NIST, PCI DSS (coursework)', fr: 'ISO 27001, NIST, PCI DSS (cours)' }, level: 'notions', evidence: [] },
    ],
  },
];
