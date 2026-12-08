// Case files. Translatable fields are { en, fr }; plain strings are identical in both languages.
// size: 'xl' (2×2 tile) | 'wide' (2×1) | 'sm' (1×1). category: filter ids from ui.cases.
// diagram: blueprint SVG built from the case-file text (used until real screenshots exist).
//   nodes: { id, x, y, label, kind? 'key' | 'mine' | 'team' | 'alert' } in a 400×220 box
//   links: [from, to, kind?]   zones: [x, y, w, h, label]
// links / evidence: { kind: 'repo' | 'team-repo' | 'video', label, url }
//   evidence images: { kind: 'image', src, w, h, caption, alt } → gallery in the case file
// approach: a paragraph, or a list of bullets. topology: 'datacenter' → interactive blueprint (dcTopology.js)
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
    title: { en: 'Mini Data Center: Tier III design & GNS3 simulation', fr: 'Mini Data Center : conception Tier III & simulation GNS3' },
    meta: { en: 'Team of 5 · My part: HA to supervision', fr: 'Équipe de 5 · Ma partie : de la HA à la supervision' },
    outcome: {
      en: 'Designed a Tier III mini data center and proved it in a 30+ node GNS3 lab: no single point of failure, Zero Trust segmentation, NOC/SOC supervision.',
      fr: "Conception d'un mini data center Tier III, prouvée par une maquette GNS3 de plus de 30 nœuds : aucun point unique de défaillance, segmentation Zero Trust, supervision NOC/SOC.",
    },
    context: {
      en: 'Team project (5 students) · module "Projet Data Center" · ESPRIM · Sep – Nov 2026 · validated by a jury',
      fr: "Projet d'équipe (5 étudiants) · module « Projet Data Center » · ESPRIM · sept. – nov. 2026 · validé par un jury",
    },
    role: {
      en: 'Technical design from high availability to supervision: redundancy (VRRP, LACP, CARP + pfsync), network security and flow control, infrastructure services (DNS, LDAP, MariaDB replication, NAS) and NOC/SOC monitoring. I presented this part to the jury.',
      fr: "Conception technique de la haute disponibilité à la supervision : redondance (VRRP, LACP, CARP + pfsync), sécurité réseau et contrôle des flux, services d'infrastructure (DNS, LDAP, réplication MariaDB, NAS) et supervision NOC/SOC. J'ai présenté cette partie au jury.",
    },
    problem: {
      en: 'Design a secure, highly available data center (site, buildings, surfaces, power, cooling, physical security) and prove the design works with free tools only.',
      fr: 'Concevoir un data center sécurisé et hautement disponible (site, bâtiments, surfaces, énergie, climatisation, sécurité physique) et prouver que la conception fonctionne, avec des outils gratuits uniquement.',
    },
    approach: {
      en: [
        'Design baseline: ANSI/TIA-942, target Tier III (concurrent maintainability); 192 m² building split into 3 zones: IT, technical, logistics.',
        'Dual ISP (FAI-A / FAI-B) → 2 OPNsense firewalls in CARP + pfsync → 2 VyOS cores in VRRP (CORE-1 master, priority 110 + STP root) linked by LACP bond0 → dual-homed access switches (Open vSwitch).',
        '10 service VLANs (+ transit VLAN 99) with inter-VLAN default-deny on the cores and on the firewalls (Zero Trust); unused ports parked in VLAN 999.',
        'DMZ (WEB-1 / WEB-2) published only through NAT 203.0.113.2:80 → WEB-1; DMZ → internal networks is always denied.',
        'Mirrored racks: every service exists twice (WEB, APP, DNS, BDD), one copy per rack.',
        'Services: DNS-1 / DNS-2 (dnsmasq, zone dc.local), OpenLDAP (Zabbix login for NOC operators, read-only), MariaDB master → read-only replica, NAS OpenMediaVault (NFS / SMB, all_squash, active-backup bond to both racks).',
        'Supervision: Zabbix (NOC: availability, SNMP on the cores, UPS / environment) + Wazuh SIEM (SOC: firewall syslog, agents, attack detection).',
        'Simulated IoT physical access control: biometric reader BIO-1 → controller over MQTT, with per-device accounts and ACLs.',
      ],
      fr: [
        'Référentiel : ANSI/TIA-942, objectif Tier III (maintenabilité sans interruption) ; bâtiment de 192 m² découpé en 3 zones : IT, technique, logistique.',
        'Double FAI (FAI-A / FAI-B) → 2 pare-feu OPNsense en CARP + pfsync → 2 cœurs VyOS en VRRP (CORE-1 maître, priorité 110 + racine STP) reliés par l’agrégat LACP bond0 → commutateurs d’accès à double attachement (Open vSwitch).',
        '10 VLAN de service (+ VLAN 99 de transit) avec refus inter-VLAN par défaut sur les cœurs et sur les pare-feu (Zero Trust) ; ports inutilisés parqués dans le VLAN 999.',
        'DMZ (WEB-1 / WEB-2) publiée uniquement par NAT 203.0.113.2:80 → WEB-1 ; DMZ → réseaux internes est toujours refusé.',
        'Racks en miroir : chaque service existe en double (WEB, APP, DNS, BDD), une copie par rack.',
        'Services : DNS-1 / DNS-2 (dnsmasq, zone dc.local), OpenLDAP (connexion Zabbix des opérateurs NOC, en lecture seule), MariaDB maître → réplique en lecture seule, NAS OpenMediaVault (NFS / SMB, all_squash, bond actif-secours vers les deux racks).',
        'Supervision : Zabbix (NOC : disponibilité, SNMP sur les cœurs, onduleurs / environnement) + SIEM Wazuh (SOC : syslog des pare-feu, agents, détection d’attaques).',
        'Contrôle d’accès physique IoT simulé : lecteur biométrique BIO-1 → contrôleur via MQTT, avec comptes et ACL par appareil.',
      ],
    },
    results: {
      en: [
        'CORE-1 shut down during a continuous ping: 48 packets lost (~50 s), then CORE-2 takes over every VLAN; CORE-1 resumes master on return (preemption).',
        'FW-1 shut down: FW-2 becomes master on both VIPs with sessions preserved (pfsync); the site stays reachable.',
        'Whole rack 1 switch (ACC-1) down: WEB-2, DNS-2 and APP-2 keep answering with no loss.',
        'NAS link cut: 2–3 packets lost (~2 s), then failover to the second NIC.',
        'Replication: a row inserted on BDD-1 appears on BDD-2; writing directly on BDD-2 is refused (ERROR 1290).',
        'DMZ isolation: WEB-1 → internal = 100% loss and a firewall "DMZ → internal denied" log.',
        'Detection: SSH brute force detected by Wazuh (rules 5710 and 5712, level 10); unavailable UPS-A / CORE-2 raised High alerts in Zabbix.',
      ],
      fr: [
        'Arrêt de CORE-1 pendant un ping continu : 48 paquets perdus (~50 s), puis CORE-2 reprend tous les VLAN ; CORE-1 redevient maître à son retour (préemption).',
        'Arrêt de FW-1 : FW-2 devient maître sur les deux VIP en conservant les sessions (pfsync) ; le site reste joignable.',
        'Commutateur du rack 1 (ACC-1) arrêté : WEB-2, DNS-2 et APP-2 continuent de répondre, sans perte.',
        'Coupure du lien du NAS : 2 à 3 paquets perdus (~2 s), puis bascule sur la deuxième carte réseau.',
        'Réplication : une ligne insérée sur BDD-1 apparaît sur BDD-2 ; l’écriture directe sur BDD-2 est refusée (ERROR 1290).',
        'Isolation de la DMZ : WEB-1 → interne = 100 % de pertes et un journal pare-feu « DMZ vers interne interdit ».',
        'Détection : force brute SSH détectée par Wazuh (règles 5710 et 5712, niveau 10) ; UPS-A / CORE-2 indisponibles ont levé des alertes High dans Zabbix.',
      ],
    },
    next: {
      en: 'Close the known limits of the lab: HTTPS + a WAF in front of WEB, a load balancer instead of the manual WEB-1 → WEB-2 switch, automated database promotion and restore tests (RTO / RPO), LDAPS and MQTT over TLS, and firewall configuration sync (XMLRPC).',
      fr: "Combler les limites connues de la maquette : HTTPS + un WAF devant WEB, un répartiteur de charge à la place de la bascule manuelle WEB-1 → WEB-2, la promotion automatique de la base et des tests de restauration (RTO / RPO), LDAPS et MQTT sur TLS, et la synchronisation de configuration des pare-feu (XMLRPC).",
    },
    stack: ['GNS3', 'VyOS', 'OPNsense', 'Open vSwitch', 'Docker', 'MariaDB', 'OpenMediaVault', 'OpenLDAP', 'dnsmasq', 'Zabbix 7.0', 'Wazuh 4.12', 'MQTT'],
    // Interactive blueprint of the real topology: data/datacenter-topology.js
    topology: 'datacenter',
    evidence: [
      {
        kind: 'image', src: 'assets/img/mini-datacenter/gns3-topology.webp', w: 1600, h: 1423,
        caption: { en: 'Final GNS3 topology', fr: 'Topologie GNS3 finale' },
        alt: {
          en: 'The team’s original GNS3 diagram: simulated Internet with FAI-A and FAI-B, firewalls FW-1 and FW-2, cores CORE-1 and CORE-2, then the IT, technical and logistics buildings with every VLAN and address.',
          fr: "Le schéma GNS3 original de l'équipe : Internet simulé avec FAI-A et FAI-B, pare-feu FW-1 et FW-2, cœurs CORE-1 et CORE-2, puis les bâtiments IT, technique et logistique avec chaque VLAN et chaque adresse.",
        },
      },
      {
        kind: 'image', src: 'assets/img/mini-datacenter/floor-plan.webp', w: 1600, h: 900,
        caption: { en: 'Physical floor plan (192 m², 3 zones)', fr: 'Plan physique (192 m², 3 zones)' },
        alt: {
          en: 'Floor plan of the 16 m × 12 m building: electrical and battery rooms, IT room with two rack rows and hot / cold aisles, meet-me room, NOC/SOC room, offices, and an outdoor technical zone with generators and chillers.',
          fr: 'Plan du bâtiment de 16 m × 12 m : local électrique et local batteries, salle IT avec deux rangées de racks et allées chaudes / froides, salle MMR, salle NOC/SOC, bureaux, et zone technique extérieure avec groupes électrogènes et groupes froids.',
        },
      },
      {
        kind: 'image', src: 'assets/img/mini-datacenter/vrrp-core2-master.webp', w: 1160, h: 975,
        caption: { en: 'CORE-1 down: CORE-2 becomes VRRP master', fr: 'CORE-1 arrêté : CORE-2 devient maître VRRP' },
        alt: {
          en: 'VyOS terminal on CORE-2: "show vrrp" lists VLANs 10 to 99 as BACKUP, then all of them as MASTER after CORE-1 is shut down.',
          fr: "Terminal VyOS sur CORE-2 : « show vrrp » affiche les VLAN 10 à 99 en BACKUP, puis tous en MASTER après l'arrêt de CORE-1.",
        },
      },
      {
        kind: 'image', src: 'assets/img/mini-datacenter/carp-fw2-master.webp', w: 1180, h: 937,
        caption: { en: 'FW-1 down: FW-2 becomes CARP master', fr: 'FW-1 arrêté : FW-2 devient maître CARP' },
        alt: {
          en: 'OPNsense virtual IP status on FW-2: the DMZ VIP 10.0.20.254 and the LAN VIP 10.0.0.254 are both MASTER.',
          fr: "Statut des IP virtuelles OPNsense sur FW-2 : la VIP DMZ 10.0.20.254 et la VIP LAN 10.0.0.254 sont toutes deux MASTER.",
        },
      },
      {
        kind: 'image', src: 'assets/img/mini-datacenter/dmz-isolation.webp', w: 1421, h: 487,
        caption: { en: 'DMZ isolation: WEB-1 cannot reach internal networks', fr: 'Isolation de la DMZ : WEB-1 ne joint pas les réseaux internes' },
        alt: {
          en: 'Terminal on WEB-1: pings to 10.0.30.11 and 10.0.10.50 get 100% packet loss, while the external client 192.0.2.100 answers.',
          fr: 'Terminal sur WEB-1 : les pings vers 10.0.30.11 et 10.0.10.50 donnent 100 % de pertes, alors que le client externe 192.0.2.100 répond.',
        },
      },
      {
        kind: 'image', src: 'assets/img/mini-datacenter/mariadb-replication.webp', w: 1600, h: 1050,
        caption: { en: 'MariaDB master → read-only replica', fr: 'MariaDB maître → réplique en lecture seule' },
        alt: {
          en: 'Replication diagram (in French): APP-1 writes to BDD-1, BDD-2 reads its binlog continuously and replays each change; direct writes on BDD-2 are refused (ERROR 1290); backups go to NAS-1 over NFS.',
          fr: 'Schéma de réplication : APP-1 écrit sur BDD-1, BDD-2 lit son binlog en continu et rejoue chaque modification ; les écritures directes sur BDD-2 sont refusées (ERROR 1290) ; les sauvegardes partent vers NAS-1 en NFS.',
        },
      },
      {
        kind: 'image', src: 'assets/img/mini-datacenter/wazuh-ssh-bruteforce.webp', w: 1286, h: 957,
        caption: { en: 'Wazuh detects an SSH brute-force attack', fr: 'Wazuh détecte une attaque SSH par force brute' },
        alt: {
          en: 'Wazuh Threat Hunting view: ten alerts on agent BDD-1, rule 5710 (level 5) and rule 5712 "brute force" (level 10).',
          fr: 'Vue Threat Hunting de Wazuh : dix alertes sur l’agent BDD-1, règle 5710 (niveau 5) et règle 5712 « brute force » (niveau 10).',
        },
      },
      {
        kind: 'image', src: 'assets/img/mini-datacenter/zabbix-dashboard.webp', w: 1277, h: 955,
        caption: { en: 'Zabbix NOC dashboard', fr: 'Tableau de bord NOC Zabbix' },
        alt: {
          en: 'Zabbix "DC-NOC" global view with host availability, problems by severity and the current problems list.',
          fr: 'Vue globale Zabbix « DC-NOC » avec la disponibilité des hôtes, les problèmes par sévérité et la liste des problèmes en cours.',
        },
      },
      {
        kind: 'image', src: 'assets/img/mini-datacenter/bio1-access-control.webp', w: 1233, h: 941,
        caption: { en: 'Simulated biometric access control (MQTT)', fr: "Contrôle d'accès biométrique simulé (MQTT)" },
        alt: {
          en: 'BIO-1 terminal: a known fingerprint opens the door, an unknown fingerprint (EMP-999) keeps it closed; each scan is sent to CTRL-ACCES at 10.0.71.10.',
          fr: 'Terminal BIO-1 : une empreinte connue ouvre la porte, une empreinte inconnue (EMP-999) la laisse fermée ; chaque lecture est envoyée à CTRL-ACCES (10.0.71.10).',
        },
      },
    ],
    links: [],
    // Simplified view (case tile + small screens): tiers, buildings and VLAN counts, no addresses.
    diagram: {
      alt: {
        en: 'Simplified view: Internet with two ISPs, two firewalls in CARP, two cores in VRRP, then the IT building (5 VLANs), the technical building (3 VLANs) and the logistics building (3 VLANs), each linked to both cores.',
        fr: 'Vue simplifiée : Internet avec deux FAI, deux pare-feu en CARP, deux cœurs en VRRP, puis le bâtiment IT (5 VLAN), le bâtiment technique (3 VLAN) et le bâtiment logistique (3 VLAN), chacun relié aux deux cœurs.',
      },
      zones: [[40, 56, 300, 40, { en: 'EDGE · CARP', fr: 'EDGE · CARP' }], [40, 104, 300, 40, { en: 'CORE · VRRP', fr: 'CŒUR · VRRP' }]],
      nodes: [
        { id: 'net', x: 230, y: 24, label: { en: 'INTERNET · FAI-A / FAI-B', fr: 'INTERNET · FAI-A / FAI-B' } },
        { id: 'fw1', x: 170, y: 76, label: 'FW-1', kind: 'key' },
        { id: 'fw2', x: 290, y: 76, label: 'FW-2', kind: 'key' },
        { id: 'c1', x: 170, y: 124, label: 'CORE-1', kind: 'key' },
        { id: 'c2', x: 290, y: 124, label: 'CORE-2', kind: 'key' },
        { id: 'it', x: 66, y: 190, label: { en: 'IT · 5 VLANS', fr: 'IT · 5 VLAN' } },
        { id: 'tech', x: 200, y: 190, label: { en: 'TECH · 3 VLANS', fr: 'TECHNIQUE · 3 VLAN' } },
        { id: 'log', x: 334, y: 190, label: { en: 'LOGISTICS · 3 VLANS', fr: 'LOGISTIQUE · 3 VLAN' } },
      ],
      links: [
        ['net', 'fw1'], ['net', 'fw2'], ['fw1', 'fw2'], ['fw1', 'c1'], ['fw1', 'c2'], ['fw2', 'c1'], ['fw2', 'c2'], ['c1', 'c2'],
        ['c1', 'it'], ['c2', 'it'], ['c1', 'tech'], ['c2', 'tech'], ['c1', 'log'], ['c2', 'log'],
      ],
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
