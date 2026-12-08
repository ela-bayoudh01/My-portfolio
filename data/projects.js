// Case files. Translatable fields are { en, fr }; plain strings are identical in both languages.
// size: 'xl' (2×2 tile) | 'wide' (2×1) | 'sm' (1×1). category: filter ids from ui.cases.
// diagram: blueprint SVG built from the case-file text (used until real screenshots exist).
//   nodes: { id, x, y, label, kind? 'key' | 'mine' | 'team' | 'alert' } in a 400×220 box
//   links: [from, to, kind?]   zones: [x, y, w, h, label]
// links / evidence: { kind: 'repo' | 'team-repo' | 'video', label, url }
export const projects = [
  {
    id: 'flow-guard',
    number: '001',
    short: 'Flow Guard',
    size: 'xl',
    category: ['network'],
    state: 'done',
    title: { en: 'Flow Guard — Network Flow Matrix & ACL', fr: 'Flow Guard — Matrice de flux réseau & ACL' },
    meta: { en: 'Internship · Nouvelair', fr: 'Stage · Nouvelair' },
    outcome: { en: '81% → 0.5% false positives over 3 iterations', fr: '81 % → 0,5 % de faux positifs en 3 itérations' },
    context: {
      en: 'Cybersecurity internship · Nouvelair Tunisia, Infrastructure & IS Security Dept. · 15 Jul – 15 Sep 2026',
      fr: 'Stage en cybersécurité · Nouvelair Tunisia, Département Infrastructure & Sécurité SI · 15 juil. – 15 sept. 2026',
    },
    role: {
      en: 'Built the tool; validated ACL decisions with the network manager.',
      fr: "Développement de l'outil ; validation des décisions ACL avec le responsable réseau.",
    },
    problem: {
      en: 'The infrastructure team had no consolidated view of the traffic actually crossing its Cisco FTD firewalls, which made it hard to spot overly permissive or ungoverned rules.',
      fr: "L'équipe infrastructure n'avait aucune vue consolidée du trafic traversant réellement ses firewalls Cisco FTD, ce qui rendait difficile la détection de règles trop permissives ou non gouvernées.",
    },
    approach: {
      en: 'A pipeline parses Cisco FTD firewall logs into consolidated network flows and builds a Source→Destination matrix, scored against 4 explicit, traceable criteria — deliberately rule-based rather than ML, for explainability. A periodic validation cycle compares the live matrix with the last validated baseline (new / modified / compliant / disappeared / rule-not-applied) and produces justified, traceable decisions as PDF decision sheets for subnet-level policies.',
      fr: "Un pipeline parse les logs des firewalls Cisco FTD, les consolide en flux réseau et construit une matrice Source→Destination, notée selon 4 critères explicites et traçables — volontairement à base de règles plutôt que de ML, pour rester explicable. Un cycle de validation périodique compare la matrice en direct à la dernière référence validée (nouveau / modifié / conforme / disparu / règle non appliquée) et produit des décisions justifiées et traçables sous forme de fiches de décision PDF, pour des politiques au niveau sous-réseau.",
    },
    results: {
      en: [
        'False "medium" criticality cut from 81% to 0.5% over 3 iterations',
        '323 automated tests',
        'Human-in-the-loop by design — the tool never modifies the firewall',
      ],
      fr: [
        'Faux positifs de criticité « moyenne » réduits de 81 % à 0,5 % en 3 itérations',
        '323 tests automatisés',
        "Human-in-the-loop par conception — l'outil ne modifie jamais le firewall",
      ],
    },
    next: {
      en: 'Extend the scoring engine toward least-privilege ACL rule proposals.',
      fr: 'Étendre le moteur de scoring vers des propositions de règles ACL en moindre privilège.',
    },
    stack: ['FastAPI', 'React', 'TypeScript', 'SQLAlchemy', 'SQLite', 'Vite', 'MUI', 'AG Grid'],
    evidence: [
      {
        kind: 'video',
        label: { en: '2-minute demo video (fictive data) — on LinkedIn', fr: 'Vidéo de démo de 2 minutes (données fictives) — sur LinkedIn' },
        url: 'https://www.linkedin.com/in/ela-bayoudh/',
      },
    ],
    links: [],
    diagram: {
      alt: {
        en: 'Pipeline: firewall logs, parser, flows, source-to-destination matrix, scoring on 4 rules, validation cycle against a baseline, then decision sheets reviewed by an analyst.',
        fr: 'Pipeline : logs firewall, parser, flux, matrice source-destination, scoring sur 4 règles, cycle de validation face à une référence, puis fiches de décision revues par un analyste.',
      },
      nodes: [
        { id: 'logs', x: 50, y: 45, label: 'FTD LOGS' },
        { id: 'parser', x: 140, y: 45, label: 'PARSER' },
        { id: 'flows', x: 220, y: 45, label: { en: 'FLOWS', fr: 'FLUX' } },
        { id: 'matrix', x: 320, y: 45, label: { en: 'SRC→DST MATRIX', fr: 'MATRICE SRC→DST' }, kind: 'key' },
        { id: 'score', x: 320, y: 115, label: { en: 'SCORING · 4 RULES', fr: 'SCORING · 4 RÈGLES' } },
        { id: 'cycle', x: 180, y: 115, label: { en: 'VALIDATION CYCLE', fr: 'CYCLE DE VALIDATION' } },
        { id: 'baseline', x: 180, y: 185, label: { en: 'BASELINE', fr: 'RÉFÉRENCE' } },
        { id: 'sheets', x: 65, y: 115, label: { en: 'DECISION SHEETS', fr: 'FICHES DÉCISION' }, kind: 'key' },
        { id: 'analyst', x: 65, y: 185, label: { en: 'ANALYST', fr: 'ANALYSTE' } },
      ],
      links: [
        ['logs', 'parser'], ['parser', 'flows'], ['flows', 'matrix'], ['matrix', 'score'],
        ['score', 'cycle'], ['baseline', 'cycle'], ['cycle', 'sheets'], ['analyst', 'sheets'],
      ],
    },
  },
  {
    id: 'home-lab-soc',
    number: '002',
    short: 'SOC Lab',
    size: 'wide',
    category: ['soc'],
    state: 'done',
    title: { en: 'SOC Detection & Incident Response Home Lab', fr: 'Home lab SOC — détection & réponse à incident' },
    meta: { en: 'Personal project', fr: 'Projet personnel' },
    outcome: {
      en: '2 custom correlation rules catch cases the native rules miss',
      fr: '2 règles de corrélation qui détectent ce que les règles natives manquent',
    },
    context: { en: 'Personal project · 2026', fr: 'Projet personnel · 2026' },
    role: {
      en: 'Built the lab, ran the attack scenarios, wrote the detection rules and the incident report.',
      fr: "Construction du lab, exécution des scénarios d'attaque, écriture des règles de détection et du rapport d'incident.",
    },
    problem: {
      en: 'Understand hands-on — not just in theory — how a SOC detects, correlates and investigates real security incidents, by building an end-to-end environment.',
      fr: "Comprendre en pratique — pas seulement en théorie — comment un SOC détecte, corrèle et investigue de vrais incidents, en construisant un environnement de bout en bout.",
    },
    approach: {
      en: '4 VMs on an isolated NAT network: Wazuh SIEM (manager, indexer, dashboard via Docker) on Ubuntu Server, a Windows 11 endpoint with Sysmon, an Ubuntu endpoint and a Kali Linux attacker. Installed, hardened and enrolled the agents, then reproduced SSH/RDP brute-force and sensitive-file modification (FIM) and investigated the alerts.',
      fr: "4 VM sur un réseau NAT isolé : Wazuh SIEM (manager, indexer, dashboard via Docker) sur Ubuntu Server, un endpoint Windows 11 avec Sysmon, un endpoint Ubuntu et un attaquant Kali Linux. Installation, durcissement et enrôlement des agents, puis reproduction de brute-force SSH/RDP et de modification de fichiers sensibles (FIM), avec investigation des alertes.",
    },
    results: {
      en: [
        'SSH brute-force detected (Wazuh rule 5763) and RDP brute-force detected (rule 60204), with a structured incident report',
        'FIM (File Integrity Monitoring) detection operational',
        '2 custom correlation rules (100010, 100011) detect brute-force + successful login in either order',
        'Compared against native rules 40111/40112 and kept the custom ones — tests showed they catch cases the native rules miss',
      ],
      fr: [
        "Brute-force SSH détecté (règle Wazuh 5763) et brute-force RDP détecté (règle 60204), avec un rapport d'incident structuré",
        'Détection FIM (File Integrity Monitoring) opérationnelle',
        "2 règles de corrélation personnalisées (100010, 100011) détectent un brute-force suivi d'une connexion réussie, dans les deux ordres",
        "Comparées aux règles natives 40111/40112 et conservées — les tests ont montré qu'elles détectent des cas que les règles natives manquent",
      ],
    },
    next: {
      en: 'Investigate PowerShell abuse (T1059.001) and add Active Response.',
      fr: "Investiguer l'abus de PowerShell (T1059.001) et ajouter de l'Active Response.",
    },
    stack: ['Wazuh SIEM', 'Sysmon', 'Docker', 'Kali Linux', 'VMware'],
    mitre: ['T1110 Brute Force', 'T1078 Valid Accounts'],
    evidence: [],
    links: [],
    diagram: {
      alt: {
        en: 'Isolated NAT network: a Windows 11 endpoint with Sysmon and an Ubuntu endpoint report to the Wazuh SOC server; a Kali machine attacks both endpoints.',
        fr: 'Réseau NAT isolé : un endpoint Windows 11 avec Sysmon et un endpoint Ubuntu remontent vers le serveur SOC Wazuh ; une machine Kali attaque les deux endpoints.',
      },
      zones: [[16, 22, 368, 186, { en: 'NAT · ISOLATED', fr: 'NAT · ISOLÉ' }]],
      nodes: [
        { id: 'soc', x: 200, y: 62, label: 'SOC-WAZUH', kind: 'key' },
        { id: 'win', x: 92, y: 125, label: 'WIN11 + SYSMON' },
        { id: 'ubu', x: 200, y: 180, label: 'UBUNTU ENDPOINT' },
        { id: 'kali', x: 315, y: 125, label: 'KALI ATTACKER', kind: 'alert' },
      ],
      links: [['win', 'soc'], ['ubu', 'soc'], ['kali', 'win', 'alert'], ['kali', 'ubu', 'alert']],
    },
  },
  {
    id: 'mini-datacenter',
    number: '003',
    short: 'Mini Data Center',
    size: 'wide',
    category: ['cloud', 'network'],
    state: 'done',
    title: { en: 'Mini Data Center — Design & GNS3 Simulation', fr: 'Mini Data Center — Conception & simulation GNS3' },
    meta: { en: 'Team project · My part: HA & supervision', fr: "Projet d'équipe · Ma partie : HA & supervision" },
    outcome: {
      en: 'Validated by the jury, including a live high-availability test',
      fr: 'Validé par le jury, avec un test de haute disponibilité en direct',
    },
    context: {
      en: 'Team project · module "Projet Data Center" · ESPRIM · Sep – Nov 2026',
      fr: "Projet d'équipe · module « Projet Data Center » · ESPRIM · sept. – nov. 2026",
    },
    role: {
      en: 'Technical design of redundancy and high availability through NOC/SOC supervision — I presented this part at the defense.',
      fr: "Conception technique de la redondance et de la haute disponibilité via la supervision NOC/SOC — partie que j'ai présentée en soutenance.",
    },
    problem: {
      en: 'Design a small enterprise data center — site, buildings, Tier classification, power, cooling and physical security plans — and prove it works in a simulation using only free tools and images.',
      fr: "Concevoir un petit data center d'entreprise — site, bâtiments, classification Tier, plans d'alimentation, de climatisation et de sécurité physique — et prouver qu'il fonctionne en simulation, avec uniquement des outils et images libres.",
    },
    approach: {
      en: '3 zones modelled in GNS3 — an IT building (white room, duplicated racks), a technical building (cameras, biometrics, sensors) and a logistics building (admin PCs, SOC, NOC) — connected through a core router and an OPNsense firewall to the Internet, with SAN storage (iSCSI; FC/FCoE studied), an LDAP directory, a redundancy design and NOC/SOC supervision.',
      fr: "3 zones modélisées sous GNS3 — un bâtiment IT (salle blanche, baies dupliquées), un bâtiment technique (caméras, biométrie, capteurs) et un bâtiment logistique (postes admin, SOC, NOC) — reliées par un routeur cœur et un firewall OPNsense vers Internet, avec stockage SAN (iSCSI ; FC/FCoE étudiés), un annuaire LDAP, une conception redondante et une supervision NOC/SOC.",
    },
    results: {
      en: ['Validated by the jury, including a live high-availability test'],
      fr: ['Validé par le jury, avec un test de haute disponibilité en direct'],
    },
    stack: ['GNS3', 'OPNsense', 'SAN (iSCSI)', 'LDAP', 'Linux'],
    evidence: [],
    links: [],
    diagram: {
      alt: {
        en: 'The IT building (with SAN storage and LDAP), the technical building and the logistics building (SOC and NOC) connect to a core router, then an OPNsense firewall, then the Internet.',
        fr: "Le bâtiment IT (avec stockage SAN et LDAP), le bâtiment technique et le bâtiment logistique (SOC et NOC) sont reliés à un routeur cœur, puis à un firewall OPNsense, puis à Internet.",
      },
      nodes: [
        { id: 'san', x: 62, y: 25, label: 'SAN · iSCSI' },
        { id: 'ldap', x: 168, y: 25, label: 'LDAP' },
        { id: 'it', x: 92, y: 82, label: { en: 'IT BLDG · RACKS', fr: 'BÂT. IT · BAIES' } },
        { id: 'tech', x: 92, y: 138, label: { en: 'TECH BLDG', fr: 'BÂT. TECHNIQUE' } },
        { id: 'log', x: 100, y: 192, label: { en: 'LOGISTICS · SOC/NOC', fr: 'LOGISTIQUE · SOC/NOC' }, kind: 'mine' },
        { id: 'core', x: 238, y: 138, label: { en: 'CORE ROUTER', fr: 'ROUTEUR CŒUR' }, kind: 'key' },
        { id: 'fw', x: 335, y: 138, label: 'OPNSENSE', kind: 'key' },
        { id: 'net', x: 335, y: 70, label: 'INTERNET' },
      ],
      links: [['san', 'it'], ['ldap', 'it'], ['it', 'core'], ['tech', 'core'], ['log', 'core'], ['core', 'fw'], ['fw', 'net']],
    },
  },
  {
    id: 'devsecops-pipeline',
    number: '004',
    short: 'DevSecOps Pipeline',
    size: 'sm',
    category: ['devsecops'],
    state: 'done',
    title: { en: 'DevSecOps Automated Security Pipeline', fr: 'Pipeline DevSecOps de sécurité automatisée' },
    meta: { en: 'Personal project', fr: 'Projet personnel' },
    outcome: {
      en: 'Leaked secrets or critical CVEs block the deploy on every push',
      fr: 'Un secret exposé ou une CVE critique bloque le déploiement à chaque push',
    },
    context: { en: 'Personal project · Apr 2026', fr: 'Projet personnel · avr. 2026' },
    role: {
      en: 'Designed and built the pipeline and solved the blocking issues listed below.',
      fr: 'Conception et réalisation du pipeline, et résolution des problèmes bloquants listés ci-dessous.',
    },
    problem: {
      en: 'Learn DevSecOps hands-on by building a real pipeline — with the real problems that come with it — rather than following a tutorial.',
      fr: 'Apprendre le DevSecOps en pratique en construisant un vrai pipeline — avec les vrais problèmes que cela implique — plutôt que de suivre un tutoriel.',
    },
    approach: {
      en: 'GitHub Actions pipeline: every push to main runs a secrets scan (Gitleaks), builds a multi-stage Docker image served by nginx, scans it for vulnerabilities (Trivy), and only then deploys to Railway.',
      fr: "Pipeline GitHub Actions : chaque push sur main lance un scan de secrets (Gitleaks), construit une image Docker multi-stage servie par nginx, la scanne (Trivy), puis seulement déploie sur Railway.",
    },
    results: {
      en: [
        'Gitleaks (secrets) and Trivy (CRITICAL CVEs) gates block deployment to Railway on every push to main',
        "Gitleaks' official Action only warns on the free tier → installed Gitleaks on the runner so the gate truly blocks",
        'Removed secrets were still detected in the Git history → handled the history',
        "Unstable Railway CLI → replaced with direct calls to Railway's GraphQL API",
        'Multi-stage Docker build served by nginx',
      ],
      fr: [
        'Les contrôles Gitleaks (secrets) et Trivy (CVE CRITICAL) bloquent le déploiement sur Railway à chaque push sur main',
        "L'Action officielle Gitleaks ne fait qu'avertir en version gratuite → installation de Gitleaks sur le runner pour un vrai blocage",
        "Des secrets supprimés restaient détectés dans l'historique Git → traitement de l'historique",
        "CLI Railway instable → remplacé par des appels directs à l'API GraphQL de Railway",
        'Build Docker multi-stage servi par nginx',
      ],
    },
    stack: ['GitHub Actions', 'Gitleaks', 'Trivy', 'Docker', 'nginx', 'Railway', 'React'],
    evidence: [],
    links: [
      { kind: 'repo', label: { en: 'Repository', fr: 'Dépôt' }, url: 'https://github.com/ela-bayoudh01/devsecops-secure-pipeline' },
    ],
    diagram: {
      alt: {
        en: 'Push to main, Gitleaks secrets scan, Docker build, Trivy image scan, then deploy to Railway; a failed scan blocks the deployment.',
        fr: "Push sur main, scan de secrets Gitleaks, build Docker, scan d'image Trivy, puis déploiement sur Railway ; un scan en échec bloque le déploiement.",
      },
      nodes: [
        { id: 'push', x: 52, y: 60, label: 'PUSH · MAIN' },
        { id: 'leaks', x: 140, y: 60, label: 'GITLEAKS', kind: 'key' },
        { id: 'build', x: 232, y: 60, label: 'DOCKER BUILD' },
        { id: 'trivy', x: 326, y: 60, label: 'TRIVY', kind: 'key' },
        { id: 'deploy', x: 300, y: 160, label: { en: 'DEPLOY · RAILWAY API', fr: 'DÉPLOIEMENT · API RAILWAY' } },
        { id: 'block', x: 140, y: 160, label: { en: 'BLOCKED', fr: 'BLOQUÉ' }, kind: 'alert' },
      ],
      links: [
        ['push', 'leaks'], ['leaks', 'build'], ['build', 'trivy'], ['trivy', 'deploy'],
        ['leaks', 'block', 'alert'], ['trivy', 'block', 'alert'],
      ],
    },
  },
  {
    id: 'sentinelbank',
    number: '005',
    short: 'SentinelBank',
    size: 'sm',
    category: ['appsec', 'cloud'],
    state: 'done',
    title: { en: 'SentinelBank — Secure Cloud-Native Banking Platform', fr: 'SentinelBank — Plateforme bancaire cloud-native sécurisée' },
    meta: {
      en: 'Team of 5 · My part: Account Service + Angular front + Keycloak security',
      fr: 'Équipe de 5 · Ma partie : Account Service + front Angular + sécurité Keycloak',
    },
    outcome: {
      en: 'Keycloak-secured Account Service in a Zero Trust microservices platform',
      fr: 'Account Service sécurisé par Keycloak dans une plateforme microservices Zero Trust',
    },
    context: { en: 'Team project · ESPRIM · Jan – May 2026 · team of 5, Scrum', fr: "Projet d'équipe · ESPRIM · janv. – mai 2026 · équipe de 5, Scrum" },
    role: {
      en: 'Account Service microservice (Spring Boot, Spring Data JPA), its Angular front end, and Keycloak security: OAuth 2.0 / OpenID Connect, RBAC, JWT validation.',
      fr: 'Microservice Account Service (Spring Boot, Spring Data JPA), son front Angular, et la sécurité Keycloak : OAuth 2.0 / OpenID Connect, RBAC, validation JWT.',
    },
    problem: {
      en: 'Design a modern banking platform meeting NIST, OWASP and PCI DSS security expectations, on a Zero Trust microservices architecture.',
      fr: 'Concevoir une plateforme bancaire moderne répondant aux exigences de sécurité NIST, OWASP et PCI DSS, sur une architecture microservices Zero Trust.',
    },
    approach: {
      en: 'Every request is authenticated through Keycloak and its JWT is validated at the API Gateway before reaching a service; roles drive access (RBAC). The other services and the private OpenStack cloud hosting the platform were built by teammates.',
      fr: "Chaque requête est authentifiée via Keycloak et son JWT est validé à l'API Gateway avant d'atteindre un service ; les rôles pilotent les accès (RBAC). Les autres services et le cloud privé OpenStack qui héberge la plateforme ont été réalisés par mes coéquipiers.",
    },
    results: {
      en: [
        'Account Service developed and integrated into the overall architecture',
        'End-to-end secure authentication and authorisation (Keycloak, RBAC, JWT)',
      ],
      fr: [
        "Account Service développé et intégré à l'architecture globale",
        'Authentification et autorisation sécurisées de bout en bout (Keycloak, RBAC, JWT)',
      ],
    },
    stack: ['Java / Spring Boot', 'Angular', 'Keycloak', 'MySQL', 'Docker'],
    evidence: [],
    // Team repos are no longer public (404 on 2026-12-08); add them back here if they reopen.
    links: [],
    diagram: {
      alt: {
        en: 'Angular front end and API Gateway authenticate through Keycloak; the gateway validates JWTs and routes to the Account Service (my part) backed by MySQL, and to the other services built by teammates.',
        fr: "Le front Angular et l'API Gateway s'authentifient via Keycloak ; la gateway valide les JWT et route vers l'Account Service (ma partie) adossé à MySQL, et vers les autres services réalisés par l'équipe.",
      },
      nodes: [
        { id: 'front', x: 70, y: 62, label: 'ANGULAR FRONT', kind: 'mine' },
        { id: 'gw', x: 200, y: 62, label: 'API GATEWAY · JWT' },
        { id: 'acct', x: 322, y: 62, label: 'ACCOUNT SERVICE', kind: 'mine' },
        { id: 'kc', x: 84, y: 165, label: 'KEYCLOAK · OIDC/RBAC', kind: 'mine' },
        { id: 'other', x: 226, y: 165, label: { en: 'OTHER SERVICES · TEAM', fr: 'AUTRES SERVICES · ÉQUIPE' }, kind: 'team' },
        { id: 'db', x: 340, y: 165, label: 'MYSQL' },
      ],
      links: [['front', 'gw'], ['gw', 'acct'], ['acct', 'db'], ['gw', 'other'], ['front', 'kc'], ['gw', 'kc']],
    },
  },
];

// "More work": compact rows, no case file. link: external URL or an in-page anchor.
export const moreWork = [
  {
    id: 'medlink',
    short: 'MedLink',
    category: ['appsec'],
    title: { en: 'MedLink', fr: 'MedLink' },
    desc: {
      en: 'Secure clinic web portal · team of 5 · my part: the appointment-booking epic (backend + React)',
      fr: 'Portail web sécurisé de clinique · équipe de 5 · ma partie : l’epic de prise de rendez-vous (backend + React)',
    },
    period: { en: 'Sep 2026 → ongoing', fr: 'sept. 2026 → en cours' },
  },
  {
    id: 'privacy-audit',
    short: { en: 'Privacy by Design audit', fr: 'Audit Privacy by Design' },
    category: [],
    title: { en: 'Privacy by Design audit — MediSuivi', fr: 'Audit Privacy by Design — MediSuivi' },
    desc: {
      en: 'Team GDPR / privacy audit of a fictional health app; I presented the 13 gaps we identified',
      fr: "Audit RGPD / vie privée en équipe d'une application de santé fictive ; j'ai présenté les 13 écarts identifiés",
    },
    period: { en: 'Nov 2026', fr: 'nov. 2026' },
  },
  {
    id: 'crypto',
    short: { en: 'Cryptography mini-project', fr: 'Mini-projet de cryptographie' },
    category: [],
    title: { en: 'Cryptography mini-project', fr: 'Mini-projet de cryptographie' },
    desc: { en: 'Caesar, Vigenère and an educational RSA in Python', fr: 'César, Vigenère et un RSA pédagogique en Python' },
    link: { kind: 'repo', url: 'https://github.com/ela-bayoudh01/mini-projet-cryptographie' },
  },
  {
    id: 'cisco-eh-labs',
    short: 'Cisco Ethical Hacker labs',
    category: [],
    title: { en: 'Cisco Ethical Hacker labs', fr: 'Labs Cisco Ethical Hacker' },
    desc: {
      en: 'Recon & enumeration on Kali vs Metasploitable2 — Google dorking, Shodan, Nmap, Scapy',
      fr: 'Reconnaissance & énumération depuis Kali contre Metasploitable2 — Google dorking, Shodan, Nmap, Scapy',
    },
  },
  {
    id: 'easylex',
    short: 'EasyLex',
    category: [],
    title: { en: 'EasyLex', fr: 'EasyLex' },
    desc: { en: 'AI tool for children with dyslexia — GreeNovation, 1st place', fr: 'Outil IA pour les enfants dyslexiques — GreeNovation, 1re place' },
    link: { kind: 'anchor', url: '#recognition' },
  },
  {
    id: 'comptaflow',
    short: 'ComptaFlow',
    category: [],
    title: { en: 'ComptaFlow', fr: 'ComptaFlow' },
    desc: { en: 'AI agents for accounting — Insight 2.0, 1st place', fr: 'Agents IA pour la comptabilité — Insight 2.0, 1re place' },
    link: { kind: 'anchor', url: '#recognition' },
  },
];
