export const hero = {
  // Non-breaking spaces keep each "·" with the item before it, so a line never starts with a separator.
  eyebrow: {
    en: 'Final-year Cloud & Cybersecurity engineering student · ESPRIM · Monastir, TN',
    fr: 'Étudiante ingénieure Cloud & Cybersécurité · Dernière année · ESPRIM · Monastir',
  },
  // The last word is rendered in the accent color.
  headline: {
    en: 'I turn security noise into decisions.',
    fr: 'Je transforme le bruit sécurité en décisions.',
  },
  sub: {
    en: 'Blue-team focused: network security, SOC detection and DevSecOps. Final-year engineering student, graduating 2027.',
    fr: 'Orientée blue-team : sécurité réseau, détection SOC et DevSecOps. Étudiante ingénieure en dernière année, diplômée en 2027.',
  },
  metrics: [
    { value: '81% → 0.5%', ref: 'Flow Guard', label: { en: 'false positives cut', fr: 'faux positifs réduits' } },
    { value: '323', ref: 'Flow Guard', label: { en: 'automated tests', fr: 'tests automatisés' } },
    { value: '2×', ref: { en: 'Awards', fr: 'Distinctions' }, label: { en: 'hackathon 1st place', fr: '1re place en hackathon' } },
    { value: '5', ref: { en: 'Experience', fr: 'Expérience' }, label: { en: 'internships', fr: 'stages' } },
  ],
};

export const rail = {
  role: { en: 'Cloud & Cybersecurity · Blue team', fr: 'Cloud & Cybersécurité · Blue team' },
};

export const contact = {
  lead: {
    en: "Have a SOC, network or cloud security problem? Let's talk.",
    fr: 'Un problème de sécurité SOC, réseau ou cloud ? Parlons-en.',
  },
  links: [
    { label: { en: 'Email', fr: 'Email' }, value: 'elaabayoudhpro@gmail.com', href: 'mailto:elaabayoudhpro@gmail.com', icon: 'email', copy: true },
    { label: { en: 'LinkedIn', fr: 'LinkedIn' }, value: 'linkedin.com/in/ela-bayoudh', href: 'https://www.linkedin.com/in/ela-bayoudh/', icon: 'linkedin' },
    { label: { en: 'GitHub', fr: 'GitHub' }, value: 'github.com/ela-bayoudh01', href: 'https://github.com/ela-bayoudh01', icon: 'github' },
  ],
};

export const footer = {
  copy: { en: '© 2026 Ela Bayoudh — All rights reserved', fr: '© 2026 Ela Bayoudh — Tous droits réservés' },
  links: [
    { label: { en: 'GitHub', fr: 'GitHub' }, href: 'https://github.com/ela-bayoudh01' },
    { label: { en: 'LinkedIn', fr: 'LinkedIn' }, href: 'https://www.linkedin.com/in/ela-bayoudh/' },
    { label: { en: 'Email', fr: 'Email' }, href: 'mailto:elaabayoudhpro@gmail.com' },
  ],
};
