// Section map: drives the nodes rail and every section header (pipeline label + readable title).
export const sections = [
  { id: 'home', num: '00', label: { en: 'Observe', fr: 'Observer' }, name: { en: 'Overview', fr: 'Aperçu' } },
  {
    id: 'status', num: '01', label: { en: 'Status', fr: 'Statut' }, name: { en: 'Now', fr: 'Maintenant' },
    title: { en: 'Current status', fr: 'Statut actuel' },
  },
  {
    id: 'cases', num: '02', label: { en: 'Understand', fr: 'Comprendre' }, name: { en: 'Case files', fr: 'Dossiers' },
    title: { en: 'Case files', fr: 'Dossiers' },
    intro: {
      en: 'Selected projects, each documented as a case file: context, my role, approach, evidence and results.',
      fr: 'Projets choisis, chacun documenté comme un dossier : contexte, mon rôle, approche, preuves et résultats.',
    },
  },
  {
    id: 'experience', num: '03', label: { en: 'Trace', fr: 'Tracer' }, name: { en: 'Experience', fr: 'Expérience' },
    title: { en: 'Experience', fr: 'Expérience' },
    intro: { en: 'Five internships, from 2023 to 2026.', fr: 'Cinq stages, de 2023 à 2026.' },
  },
  {
    id: 'skills', num: '04', label: { en: 'Qualify', fr: 'Qualifier' }, name: { en: 'Skills', fr: 'Compétences' },
    title: { en: 'Skills matrix', fr: 'Matrice de compétences' },
    intro: {
      en: 'Every skill points to where I used it. Hover or focus a cell to see the evidence; select it to filter the case files.',
      fr: "Chaque compétence renvoie à l'endroit où je l'ai utilisée. Survolez ou sélectionnez une cellule pour voir la preuve ; cliquez pour filtrer les dossiers.",
    },
  },
  {
    id: 'recognition', num: '05', label: { en: 'Validated', fr: 'Validé' }, name: { en: 'Recognition', fr: 'Distinctions' },
    title: { en: 'Recognition', fr: 'Distinctions' },
    intro: { en: 'Competition results and certifications.', fr: 'Résultats en compétition et certifications.' },
  },
  {
    id: 'education', num: '06', label: { en: 'Source', fr: 'Source' }, name: { en: 'Education', fr: 'Formation' },
    title: { en: 'Education', fr: 'Formation' },
  },
  {
    id: 'notes', num: '07', label: { en: 'Notes', fr: 'Notes' }, name: { en: 'Writing', fr: 'Publications' },
    title: { en: 'Writing', fr: 'Publications' },
    intro: { en: 'What I share on LinkedIn.', fr: 'Ce que je partage sur LinkedIn.' },
  },
  {
    id: 'contact', num: '08', label: { en: 'Decide', fr: 'Décider' }, name: { en: 'Contact', fr: 'Contact' },
    title: { en: 'Contact', fr: 'Contact' },
  },
];

// Fixed interface chrome (buttons, labels, aria text) — not list content.
export const ui = {
  en: {
    nav: { label: 'Sections', toggle: 'Open or close the menu' },
    a11y: { skip: 'Skip to content' },
    rail: { portrait: 'Ela Bayoudh — show or hide the photo' },
    hero: { downloadCv: 'Download CV', openCases: 'Open case files' },
    state: { done: 'Done', ongoing: 'Ongoing' },
    cases: {
      filters: 'Filter case files',
      all: 'All', network: 'Network', soc: 'SOC', cloud: 'Cloud & Infra', devsecops: 'DevSecOps', appsec: 'AppSec',
      skill: 'Skill', clear: 'Clear the skill filter', empty: 'No case file matches this filter.',
      open: 'Open case file', more: 'More work', seeAwards: 'See recognition',
    },
    caseFile: {
      close: 'Close case file', context: 'Context', role: 'My role', problem: 'Problem', approach: 'Approach',
      evidence: 'Evidence', results: 'Results', next: "What I'd do next", links: 'Links',
      mine: 'Highlighted: my part', stack: 'Stack', mitre: 'MITRE ATT&CK', architecture: 'Architecture',
    },
    datacenter: {
      legend: 'Legend', views: 'Diagram view',
      arch: 'Architecture', ha: 'High availability', flows: 'Security flows',
      simulate: 'Simulate CORE-1 failure', reset: 'Reset', lost: 'packets lost',
      simOutage: 'CORE-1 is down: packets are lost until CORE-2 takes over.',
      simResult: '48 packets lost (~50 s), automatic recovery: CORE-2 is now VRRP master on every VLAN.',
      simBack: 'CORE-1 is back and becomes master again (preemption).',
      hintArch: 'Hover, focus or tap a node for its details. Arrow keys move between nodes.',
      hintHa: 'Redundant pairs stay lit. Replay the CORE-1 failure test with the button above.',
      allowed: 'Allowed', denied: 'Denied',
      viewFull: 'View full diagram', closeFull: 'Close the diagram', zoomIn: 'Zoom in', zoomOut: 'Zoom out',
      table: 'VLAN plan: text version of the diagram', use: 'Use', subnet: 'Subnet', hosts: 'Hosts',
      tableNote: 'All addresses are static (no DHCP, by design). In every routed VLAN, CORE-1 is .2, CORE-2 is .3 and the VRRP gateway is .1.',
      svgTitle: 'Mini Data Center: final GNS3 topology',
      svgDesc: 'A simulated Internet with two ISPs feeds two OPNsense firewalls in CARP, then two VyOS cores in VRRP joined by an LACP bond. Below are three buildings: the IT building with two mirrored racks, the technical building and the logistics building. Every building switch has one uplink to each core. The VLAN table below lists every node and address.',
    },
    experience: { routeLabel: 'Internship route, 2023 to 2026', openCase: 'Open the Flow Guard case file' },
    skills: {
      legend: 'Legend', confirmed: 'Confirmed practice', working: 'Working knowledge', notions: 'Notions',
      usedIn: 'Used in:', noEvidence: 'No project evidence yet',
    },
    recognition: {
      critical: 'Critical', high: 'High', first: '1st place', second: '2nd place',
      certifications: 'Certifications', courses: 'Courses',
    },
    education: { leadership: 'Leadership', languages: 'Languages' },
    notes: { read: 'Read on LinkedIn' },
    contact: { copy: 'Copy email', copied: 'Email copied to clipboard', copyFailed: 'Copy failed — select the address instead' },
  },
  fr: {
    nav: { label: 'Sections', toggle: 'Ouvrir ou fermer le menu' },
    a11y: { skip: 'Aller au contenu' },
    rail: { portrait: 'Ela Bayoudh — afficher ou masquer la photo' },
    hero: { downloadCv: 'Télécharger le CV', openCases: 'Ouvrir les dossiers' },
    state: { done: 'Terminé', ongoing: 'En cours' },
    cases: {
      filters: 'Filtrer les dossiers',
      all: 'Tous', network: 'Réseau', soc: 'SOC', cloud: 'Cloud & Infra', devsecops: 'DevSecOps', appsec: 'AppSec',
      skill: 'Compétence', clear: 'Retirer le filtre de compétence', empty: 'Aucun dossier ne correspond à ce filtre.',
      open: 'Ouvrir le dossier', more: 'Autres travaux', seeAwards: 'Voir les distinctions',
    },
    caseFile: {
      close: 'Fermer le dossier', context: 'Contexte', role: 'Mon rôle', problem: 'Problème', approach: 'Approche',
      evidence: 'Preuves', results: 'Résultats', next: 'Prochaine étape', links: 'Liens',
      mine: 'En surbrillance : ma partie', stack: 'Stack', mitre: 'MITRE ATT&CK', architecture: 'Architecture',
    },
    datacenter: {
      legend: 'Légende', views: 'Vue du schéma',
      arch: 'Architecture', ha: 'Haute disponibilité', flows: 'Flux de sécurité',
      simulate: 'Simuler une panne de CORE-1', reset: 'Réinitialiser', lost: 'paquets perdus',
      simOutage: 'CORE-1 est arrêté : des paquets sont perdus jusqu’à ce que CORE-2 prenne le relais.',
      simResult: '48 paquets perdus (~50 s), reprise automatique : CORE-2 est maintenant maître VRRP sur tous les VLAN.',
      simBack: 'CORE-1 est revenu et redevient maître (préemption).',
      hintArch: 'Survolez, sélectionnez ou touchez un nœud pour voir ses détails. Les flèches du clavier passent d’un nœud à l’autre.',
      hintHa: 'Les paires redondantes restent allumées. Rejouez le test de panne de CORE-1 avec le bouton ci-dessus.',
      allowed: 'Autorisé', denied: 'Refusé',
      viewFull: 'Voir le schéma complet', closeFull: 'Fermer le schéma', zoomIn: 'Zoomer', zoomOut: 'Dézoomer',
      table: 'Plan des VLAN : version texte du schéma', use: 'Usage', subnet: 'Sous-réseau', hosts: 'Hôtes',
      tableNote: 'Toutes les adresses sont statiques (pas de DHCP, par choix). Dans chaque VLAN routé, CORE-1 est en .2, CORE-2 en .3 et la passerelle VRRP en .1.',
      svgTitle: 'Mini Data Center : topologie GNS3 finale',
      svgDesc: 'Un Internet simulé avec deux FAI alimente deux pare-feu OPNsense en CARP, puis deux cœurs VyOS en VRRP reliés par un agrégat LACP. En dessous, trois bâtiments : le bâtiment IT avec deux racks en miroir, le bâtiment technique et le bâtiment logistique. Chaque commutateur de bâtiment a un lien montant vers chaque cœur. Le tableau des VLAN ci-dessous liste chaque nœud et chaque adresse.',
    },
    experience: { routeLabel: 'Parcours de stages, de 2023 à 2026', openCase: 'Ouvrir le dossier Flow Guard' },
    skills: {
      legend: 'Légende', confirmed: 'Pratique confirmée', working: 'Connaissances pratiques', notions: 'Notions',
      usedIn: 'Utilisé dans :', noEvidence: 'Pas encore de preuve en projet',
    },
    recognition: {
      critical: 'Critique', high: 'Élevé', first: '1re place', second: '2e place',
      certifications: 'Certifications', courses: 'Cours',
    },
    education: { leadership: 'Engagement', languages: 'Langues' },
    notes: { read: 'Lire sur LinkedIn' },
    contact: { copy: "Copier l'email", copied: 'Email copié dans le presse-papiers', copyFailed: "Échec de la copie — sélectionnez l'adresse" },
  },
};
