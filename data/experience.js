// Internship route, oldest → newest. The last entry is the route's final node.
// short: label on the route node. caseId links an entry to its case file.
export const experience = [
  {
    id: 'sancella',
    short: 'SOTUPA-SANCELLA',
    year: '2023',
    date: { en: 'Jun – Jul 2023', fr: 'juin – juil. 2023' },
    role: { en: 'Networking / IT Intern', fr: 'Stagiaire réseau / IT' },
    company: 'SOTUPA-SANCELLA',
    place: { en: 'Ksibet el Mediouni, Monastir', fr: 'Ksibet el Mediouni, Monastir' },
    bullets: {
      en: ['Observed enterprise network equipment configuration and industrial security practices in a live production environment'],
      fr: ["Observation de la configuration d'équipements réseau d'entreprise et des pratiques de sécurité industrielle en environnement de production"],
    },
  },
  {
    id: 'proxym',
    short: 'Proxym-IT',
    year: '2023',
    date: { en: 'Jul – Aug 2023', fr: 'juil. – août 2023' },
    role: { en: 'Web Development Intern', fr: 'Stagiaire en développement web' },
    company: 'Proxym-IT',
    place: { en: 'Sousse', fr: 'Sousse' },
    bullets: {
      en: ['SeatFlix: online cinema-booking platform — authentication, movie listings and seat reservation'],
      fr: ['SeatFlix : plateforme de réservation de cinéma en ligne — authentification, catalogue de films et réservation de sièges'],
    },
  },
  {
    id: 'pura',
    short: 'PURA Solutions',
    year: '2024',
    date: { en: 'Feb – Jun 2024', fr: 'févr. – juin 2024' },
    role: { en: "Software Engineering Intern (Bachelor's final project)", fr: 'Stagiaire en génie logiciel (projet de licence)' },
    company: 'PURA Solutions',
    place: { en: 'Sousse', fr: 'Sousse' },
    bullets: {
      en: ['DataRoom: secure sharing of confidential accounting documents on OVH cloud', 'JWT authentication and role-based access, built with NestJS'],
      fr: ['DataRoom : partage sécurisé de documents comptables confidentiels sur le cloud OVH', "Authentification JWT et contrôle d'accès par rôles, développé avec NestJS"],
    },
  },
  {
    id: 'electrocontact',
    short: 'Electrocontact',
    year: '2025',
    date: { en: 'Jul – Aug 2025', fr: 'juil. – août 2025' },
    role: { en: 'Software Development Intern', fr: 'Stagiaire en développement logiciel' },
    company: 'Electrocontact Tunisie (Motherson Group)',
    place: { en: 'Ksar Hellal', fr: 'Ksar Hellal' },
    bullets: {
      en: ['Real-time production traceability platform', 'Live dashboards, order and production-flow tracking', 'React, Node.js, MySQL'],
      fr: ['Plateforme de traçabilité de production en temps réel', 'Tableaux de bord en direct, suivi des commandes et des flux de production', 'React, Node.js, MySQL'],
    },
  },
  {
    id: 'nouvelair',
    short: 'Nouvelair',
    year: '2026',
    date: { en: '15 Jul – 15 Sep 2026 (2 months)', fr: '15 juil. – 15 sept. 2026 (2 mois)' },
    role: { en: 'Cybersecurity Intern — Network Security', fr: 'Stagiaire en cybersécurité — Sécurité réseau' },
    company: 'Nouvelair Tunisia',
    place: { en: 'Infrastructure & IS Security Dept.', fr: 'Département Infrastructure & Sécurité SI' },
    bullets: {
      en: ['Built Flow Guard: network flow governance from Cisco FTD logs', '81% → 0.5% false positives over 3 iterations', 'Worked with the network manager to validate ACL decisions'],
      fr: ['Développement de Flow Guard : gouvernance des flux réseau à partir des logs Cisco FTD', '81 % → 0,5 % de faux positifs en 3 itérations', 'Validation des décisions ACL avec le responsable réseau'],
    },
    caseId: 'flow-guard',
  },
];
