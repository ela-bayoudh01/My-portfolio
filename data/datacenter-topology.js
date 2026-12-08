// Mini Data Center — final GNS3 topology, redrawn as a blueprint (case file 003).
// Source of truth: the team's final architecture diagram + report (Tables 3.3, 5.1, 5.2, 6.1, 7.1).
// Lab addresses only: private 10.0.0.0/16 and RFC 5737 documentation ranges.
//
// Coordinates are in a 1240 × 1280 viewBox.
// node:  { id, x, y, icon, lp: label side 'r' | 'l' | 't' | 'b', lines: [name, ...detail lines], tip, ha }
//        tip: { ip, vlan, role: {en,fr}, sw }  → hover / focus tooltip
// link:  { a, b, kind, via: [[x, y], …] (orthogonal waypoints), bus: true (drop from the switch, then across), ha }
//        kind: 'net' | 'core1' (violet, via CORE-1) | 'core2' (ice, via CORE-2) | 'sync' | 'bond' | 'repl' | 'power'
// zone:  { x, y, w, h, kind: 'tier' | 'building' | 'rack' | 'band', label, note?, ha? }

export const VIEW = { w: 1240, h: 1280 };

const L = (en, fr) => ({ en, fr });

export const zones = [
  { kind: 'tier', x: 280, y: 24, w: 680, h: 166, label: 'ZONE · INTERNET' },
  { kind: 'tier', x: 280, y: 206, w: 680, h: 130, label: 'ZONE · EDGE · OPNsense HA', ha: true },
  { kind: 'tier', x: 280, y: 352, w: 680, h: 118, label: 'ZONE · CORE · VyOS', ha: true },

  { kind: 'building', x: 20, y: 492, w: 520, h: 708, label: L('IT BUILDING', 'BÂTIMENT IT') },
  { kind: 'rack', x: 32, y: 524, w: 242, h: 664, label: 'RACK 1', ha: true },
  { kind: 'rack', x: 282, y: 524, w: 246, h: 664, label: 'RACK 2', ha: true, end: true },
  { kind: 'band', x: 44, y: 572, w: 472, h: 92, label: L('VLAN 20 · DMZ · 10.0.20.0/24', 'VLAN 20 · DMZ · 10.0.20.0/24'),
    note: L('DMZ gateway = 10.0.20.254 (firewalls)', 'passerelle DMZ = 10.0.20.254 (pare-feu)') },
  { kind: 'band', x: 44, y: 672, w: 472, h: 188, label: L('VLAN 30 · SERVERS · 10.0.30.0/24', 'VLAN 30 · SERVEURS · 10.0.30.0/24') },
  { kind: 'band', x: 44, y: 868, w: 472, h: 120, label: L('VLAN 40 · DATABASES · 10.0.40.0/24', 'VLAN 40 · BDD · 10.0.40.0/24') },
  { kind: 'band', x: 44, y: 996, w: 472, h: 96, label: L('VLAN 50 · STORAGE · 10.0.50.0/24', 'VLAN 50 · STOCKAGE · 10.0.50.0/24') },
  { kind: 'band', x: 44, y: 1100, w: 472, h: 66, label: L('VLAN 72 · RACK PDUs · 10.0.72.0/24', 'VLAN 72 · PDU DES RACKS · 10.0.72.0/24') },

  { kind: 'building', x: 556, y: 492, w: 324, h: 708, label: L('TECHNICAL BUILDING', 'BÂTIMENT TECHNIQUE') },
  { kind: 'band', x: 568, y: 572, w: 300, h: 148, label: L('VLAN 70 · VIDEO · 10.0.70.0/24', 'VLAN 70 · VIDÉO · 10.0.70.0/24') },
  { kind: 'band', x: 568, y: 728, w: 300, h: 132, label: L('VLAN 71 · ACCESS · 10.0.71.0/24', 'VLAN 71 · ACCÈS · 10.0.71.0/24') },
  { kind: 'band', x: 568, y: 868, w: 300, h: 298, label: L('VLAN 72 · POWER & ENV · 10.0.72.0/24', 'VLAN 72 · ÉNERGIE & ENV · 10.0.72.0/24') },

  { kind: 'building', x: 896, y: 492, w: 324, h: 708, label: L('LOGISTICS BUILDING', 'BÂTIMENT LOGISTIQUE') },
  { kind: 'band', x: 908, y: 572, w: 300, h: 108, label: L('VLAN 10 · MGMT · 10.0.10.0/24', 'VLAN 10 · ADMIN · 10.0.10.0/24') },
  { kind: 'band', x: 908, y: 688, w: 300, h: 132, label: L('VLAN 80 · NOC-SOC · 10.0.80.0/24', 'VLAN 80 · NOC-SOC · 10.0.80.0/24') },
  { kind: 'band', x: 908, y: 828, w: 300, h: 338, label: L('VLAN 60 · SUPERVISION · 10.0.60.0/24', 'VLAN 60 · SUPERVISION · 10.0.60.0/24') },
];

const sim = L('simulated', 'simulé');
const OVS = 'Open vSwitch';
const MINI = L('Linux minimal (Docker)', 'Linux minimal (Docker)');

export const nodes = [
  // ── Tier 1 · Internet
  { id: 'client', x: 620, y: 62, icon: 'client', lp: 'r', lines: ['CLIENT-EXT', '192.0.2.100'],
    tip: { ip: '192.0.2.100', role: L('External client (simulated Internet)', 'Client externe (Internet simulé)') } },
  { id: 'swnet', x: 620, y: 140, icon: 'cloud', lp: 'b', lines: ['SW-INTERNET', '192.0.2.0/24'],
    tip: { ip: '192.0.2.0/24', role: L('Simulated Internet segment', 'Segment Internet simulé') } },
  { id: 'faia', x: 450, y: 140, icon: 'router', lp: 't', lines: ['FAI-A', '192.0.2.1 · 203.0.113.1'],
    tip: { ip: '192.0.2.1 · 203.0.113.1', role: L('ISP A router (simulated), uplink of FW-1', 'Routeur FAI A (simulé), accès de FW-1') } },
  { id: 'faib', x: 790, y: 140, icon: 'router', lp: 't', lines: ['FAI-B', '192.0.2.2 · 198.51.100.1'],
    tip: { ip: '192.0.2.2 · 198.51.100.1', role: L('ISP B router (simulated), uplink of FW-2', 'Routeur FAI B (simulé), accès de FW-2') } },

  // ── Tier 2 · Edge
  { id: 'fw1', x: 450, y: 275, icon: 'firewall', lp: 'l', ha: true, lines: ['FW-1', 'WAN 203.0.113.2', 'LAN 10.0.0.252'],
    tip: { ip: 'WAN 203.0.113.2 · LAN 10.0.0.252', vlan: '99 · 20', sw: 'OPNsense',
      role: L('Firewall · CARP master · NAT to WEB-1', 'Pare-feu · maître CARP · NAT vers WEB-1') } },
  { id: 'fw2', x: 790, y: 275, icon: 'firewall', lp: 'r', ha: true, lines: ['FW-2', 'WAN 198.51.100.2'],
    tip: { ip: 'WAN 198.51.100.2 · LAN 10.0.0.253', vlan: '99 · 20', sw: 'OPNsense',
      role: L('Firewall · CARP backup · pfsync peer', 'Pare-feu · secours CARP · pair pfsync') } },

  // ── Tier 3 · Core
  { id: 'core1', x: 450, y: 405, icon: 'core', lp: 'l', ha: true,
    lines: ['CORE-1', '10.0.x.2 · VRRP 110', L('MASTER · STP root', 'MASTER · racine STP')],
    tip: { ip: '10.0.x.2', vlan: L('all routed VLANs', 'tous les VLAN routés'), sw: 'VyOS',
      role: L('VRRP master (110) · STP root', 'Maître VRRP (110) · racine STP') } },
  { id: 'core2', x: 790, y: 405, icon: 'core', lp: 'r', ha: true,
    lines: ['CORE-2', '10.0.x.3 · VRRP 100', 'BACKUP'],
    tip: { ip: '10.0.x.3', vlan: L('all routed VLANs', 'tous les VLAN routés'), sw: 'VyOS',
      role: L('VRRP backup (100)', 'Secours VRRP (100)') } },

  // ── IT building · access switches
  { id: 'acc1', x: 60, y: 552, icon: 'switch', lp: 'r', ha: true, lines: ['ACC-1'],
    tip: { sw: OVS, role: L('Rack 1 access switch · two uplinks', 'Commutateur d’accès du rack 1 · deux liens montants') } },
  { id: 'acc2', x: 500, y: 552, icon: 'switch', lp: 'l', ha: true, lines: ['ACC-2'],
    tip: { sw: OVS, role: L('Rack 2 access switch · two uplinks', 'Commutateur d’accès du rack 2 · deux liens montants') } },
  // VLAN 20
  { id: 'web1', x: 120, y: 638, icon: 'server', lp: 'r', ha: true, lines: ['WEB-1', '10.0.20.11'],
    tip: { ip: '10.0.20.11', vlan: '20', sw: MINI, role: L('Web server · published by NAT 203.0.113.2:80', 'Serveur web · publié par NAT 203.0.113.2:80') } },
  { id: 'web2', x: 436, y: 638, icon: 'server', lp: 'l', ha: true, lines: ['WEB-2', '10.0.20.12'],
    tip: { ip: '10.0.20.12', vlan: '20', sw: MINI, role: L('Web server · rack 2 copy', 'Serveur web · copie du rack 2') } },
  // VLAN 30
  { id: 'ldap', x: 278, y: 716, icon: 'ldap', lp: 'b', ha: true, lines: ['LDAP-1', '10.0.30.40'],
    tip: { ip: '10.0.30.40', vlan: '30', sw: 'Alpine · OpenLDAP 2.6.8',
      role: L('Directory · Zabbix login for NOC operators · bond to ACC-1 + ACC-2', 'Annuaire · connexion Zabbix des opérateurs NOC · bond vers ACC-1 + ACC-2') } },
  { id: 'dns1', x: 120, y: 786, icon: 'server', lp: 'r', ha: true, lines: ['DNS-1', '10.0.30.21'],
    tip: { ip: '10.0.30.21', vlan: '30', sw: 'Alpine · dnsmasq', role: L('DNS · zone dc.local', 'DNS · zone dc.local') } },
  { id: 'dns2', x: 436, y: 786, icon: 'server', lp: 'l', ha: true, lines: ['DNS-2', '10.0.30.22'],
    tip: { ip: '10.0.30.22', vlan: '30', sw: 'Alpine · dnsmasq', role: L('DNS · zone dc.local · answers when DNS-1 is down', 'DNS · zone dc.local · répond si DNS-1 tombe') } },
  { id: 'app1', x: 120, y: 828, icon: 'server', lp: 'r', ha: true, lines: ['APP-1', '10.0.30.11'],
    tip: { ip: '10.0.30.11', vlan: '30', sw: MINI, role: L('Application server', 'Serveur d’application') } },
  { id: 'app2', x: 436, y: 828, icon: 'server', lp: 'l', ha: true, lines: ['APP-2', '10.0.30.12'],
    tip: { ip: '10.0.30.12', vlan: '30', sw: MINI, role: L('Application server · rack 2 copy', 'Serveur d’application · copie du rack 2') } },
  // VLAN 40
  { id: 'bdd1', x: 120, y: 914, icon: 'db', lp: 'r', ha: true, lines: ['BDD-1', '10.0.40.11', L('master', 'maître')],
    tip: { ip: '10.0.40.11', vlan: '40', sw: 'Debian 12 · MariaDB', role: L('Database master · accepts writes', 'Base maître · accepte les écritures') } },
  { id: 'bdd2', x: 436, y: 914, icon: 'db', lp: 'l', ha: true, lines: ['BDD-2', '10.0.40.12', L('read-only replica', 'réplique lecture seule')],
    tip: { ip: '10.0.40.12', vlan: '40', sw: 'Debian 12 · MariaDB', role: L('Read-only replica · direct writes refused (ERROR 1290)', 'Réplique en lecture seule · écriture directe refusée (ERROR 1290)') } },
  // VLAN 50
  { id: 'nas', x: 278, y: 1036, icon: 'nas', lp: 'b', ha: true, lines: ['NAS-1', '10.0.50.10'],
    tip: { ip: '10.0.50.10', vlan: '50', sw: 'OpenMediaVault 8',
      role: L('NAS · NFS / SMB, all_squash · active-backup bond to both racks', 'NAS · NFS / SMB, all_squash · bond actif-secours vers les deux racks') } },
  // VLAN 72 (racks)
  { id: 'pdua', x: 120, y: 1142, icon: 'pdu', lp: 'r', lines: ['PDU-A', '10.0.72.31'],
    tip: { ip: '10.0.72.31', vlan: '72', role: L('Rack 1 power distribution', 'Distribution électrique du rack 1') } },
  { id: 'pdub', x: 436, y: 1142, icon: 'pdu', lp: 'l', lines: ['PDU-B', '10.0.72.32'],
    tip: { ip: '10.0.72.32', vlan: '72', role: L('Rack 2 power distribution', 'Distribution électrique du rack 2') } },

  // ── Technical building
  { id: 'swtech', x: 580, y: 552, icon: 'switch', lp: 'r', ha: true, lines: ['SW-TECH'],
    tip: { sw: OVS, role: L('Technical building switch · two uplinks', 'Commutateur du bâtiment technique · deux liens montants') } },
  { id: 'nvr', x: 630, y: 628, icon: 'nvr', lp: 'r', lines: ['NVR', '10.0.70.10'],
    tip: { ip: '10.0.70.10', vlan: '70', role: L('Video recorder · archives on the NAS', 'Enregistreur vidéo · archives sur le NAS') } },
  { id: 'cam1', x: 760, y: 658, icon: 'camera', lp: 'r', lines: ['CAM-1', '10.0.70.11'],
    tip: { ip: '10.0.70.11', vlan: '70', role: L('IT room camera', 'Caméra de la salle IT') } },
  { id: 'cam2', x: 630, y: 688, icon: 'camera', lp: 'r', lines: ['CAM-2', '10.0.70.12'],
    tip: { ip: '10.0.70.12', vlan: '70', role: L('IT room camera', 'Caméra de la salle IT') } },
  { id: 'ctrl', x: 630, y: 782, icon: 'server', lp: 'r', lines: ['CTRL-ACCES', '10.0.71.10'],
    tip: { ip: '10.0.71.10', vlan: '71', sw: L('Alpine · Python MQTT broker', 'Alpine · broker MQTT en Python'),
      role: L('Access controller · MQTT broker, per-device accounts and ACLs', 'Contrôleur d’accès · broker MQTT, comptes et ACL par appareil') } },
  { id: 'bio', x: 760, y: 816, icon: 'reader', lp: 'r', lines: ['BIO-1', '10.0.71.11'],
    tip: { ip: '10.0.71.11', vlan: '71', sw: 'Alpine', role: L('Biometric reader (simulated) → CTRL-ACCES over MQTT', 'Lecteur biométrique (simulé) → CTRL-ACCES via MQTT') } },
  { id: 'env', x: 630, y: 1050, icon: 'sensor', lp: 'r', lines: ['ENV-1', '10.0.72.21'],
    tip: { ip: '10.0.72.21', vlan: '72', role: L('Environment sensors: temperature, humidity, water leak, door', 'Capteurs d’environnement : température, humidité, fuite d’eau, porte') } },
  { id: 'upsa', x: 630, y: 1110, icon: 'ups', lp: 'r', lines: ['UPS-A', '10.0.72.11'],
    tip: { ip: '10.0.72.11', vlan: '72', role: L('UPS of power path A', 'Onduleur du chemin A') } },
  { id: 'upsb', x: 760, y: 1142, icon: 'ups', lp: 'r', lines: ['UPS-B', '10.0.72.12'],
    tip: { ip: '10.0.72.12', vlan: '72', role: L('UPS of power path B', 'Onduleur du chemin B') } },

  // ── Logistics building
  { id: 'swlog', x: 920, y: 552, icon: 'switch', lp: 'r', ha: true, lines: ['SW-LOG'],
    tip: { sw: OVS, role: L('Logistics building switch · two uplinks', 'Commutateur du bâtiment logistique · deux liens montants') } },
  { id: 'pcadmin', x: 970, y: 628, icon: 'pc', lp: 'r', lines: ['PC-ADMIN', '10.0.10.50'],
    tip: { ip: '10.0.10.50', vlan: '10', role: L('Administration workstation', 'Poste d’administration') } },
  { id: 'noc', x: 970, y: 744, icon: 'pc', lp: 'r', lines: ['POSTE-NOC', '10.0.80.11'],
    tip: { ip: '10.0.80.11', vlan: '80', role: L('NOC operator workstation', 'Poste opérateur NOC') } },
  { id: 'soc', x: 1100, y: 778, icon: 'pc', lp: 'r', lines: ['POSTE-SOC', '10.0.80.12'],
    tip: { ip: '10.0.80.12', vlan: '80', role: L('SOC analyst workstation', 'Poste analyste SOC') } },
  { id: 'superv', x: 970, y: 884, icon: 'server', lp: 'r', lines: ['SUPERV', '10.0.60.10'],
    tip: { ip: '10.0.60.10', vlan: '60', role: L('Log archive server', 'Serveur d’archivage des journaux') } },
  { id: 'siem', x: 1100, y: 918, icon: 'server', lp: 'r', lines: ['SIEM', '10.0.60.20'],
    tip: { ip: '10.0.60.20', vlan: '60', sw: 'Wazuh 4.12', role: L('SOC: firewall syslog, agents, attack detection', 'SOC : syslog des pare-feu, agents, détection d’attaques') } },
  { id: 'zabbix', x: 970, y: 952, icon: 'server', lp: 'r', lines: ['ZABBIX', '10.0.60.30'],
    tip: { ip: '10.0.60.30', vlan: '60', sw: 'Debian · Zabbix 7.0', role: L('NOC: availability, SNMP on the cores, UPS / environment', 'NOC : disponibilité, SNMP des cœurs, onduleurs / environnement') } },
];

const RACK1 = ['web1', 'dns1', 'app1', 'bdd1', 'pdua'];
const RACK2 = ['web2', 'dns2', 'app2', 'bdd2', 'pdub'];
const TECH = ['nvr', 'cam1', 'cam2', 'ctrl', 'bio', 'env', 'upsa', 'upsb'];
const LOG = ['pcadmin', 'noc', 'soc', 'superv', 'siem', 'zabbix'];
const SWITCHES = ['acc1', 'acc2', 'swtech', 'swlog'];

export const links = [
  { a: 'client', b: 'swnet', kind: 'net' },
  { a: 'faia', b: 'swnet', kind: 'net' },
  { a: 'swnet', b: 'faib', kind: 'net' },
  { a: 'faia', b: 'fw1', kind: 'net' },
  { a: 'faib', b: 'fw2', kind: 'net' },
  // Each firewall reaches both cores (lagg0 failover, trunk VLAN 99 + 20)
  { a: 'fw1', b: 'core1', kind: 'core1', ha: true },
  { a: 'fw2', b: 'core1', kind: 'core1', ha: true },
  { a: 'fw1', b: 'core2', kind: 'core2', ha: true },
  { a: 'fw2', b: 'core2', kind: 'core2', ha: true },
  { a: 'fw1', b: 'fw2', kind: 'sync', ha: true },
  { a: 'core1', b: 'core2', kind: 'bond', ha: true },
  // Every access switch has two uplinks: one per core
  ...SWITCHES.map(s => ({ a: 'core1', b: s, kind: 'core1', ha: true })),
  ...SWITCHES.map(s => ({ a: 'core2', b: s, kind: 'core2', ha: true })),
  // Access ports: drop from the switch, then across
  ...RACK1.map(n => ({ a: 'acc1', b: n, kind: 'net', bus: true })),
  ...RACK2.map(n => ({ a: 'acc2', b: n, kind: 'net', bus: true })),
  // Dual-homed: LDAP-1 and NAS-1 have a bond to both racks
  { a: 'acc1', b: 'ldap', kind: 'net', bus: true, ha: true },
  { a: 'acc2', b: 'ldap', kind: 'net', bus: true, ha: true },
  { a: 'acc1', b: 'nas', kind: 'net', bus: true, ha: true },
  { a: 'acc2', b: 'nas', kind: 'net', bus: true, ha: true },
  ...TECH.map(n => ({ a: 'swtech', b: n, kind: 'net', bus: true })),
  ...LOG.map(n => ({ a: 'swlog', b: n, kind: 'net', bus: true })),
  // MariaDB master → read-only replica
  { a: 'bdd1', b: 'bdd2', kind: 'repl', ha: true, via: [[120, 962], [436, 962]] },
  // Electrical, not network
  { a: 'pdua', b: 'upsa', kind: 'power', via: [[120, 1220], [630, 1220]] },
  { a: 'pdub', b: 'upsb', kind: 'power', via: [[436, 1212], [760, 1212]] },
];

// Fixed annotations. mode: shown only in that view ('ha' | 'flows'); otherwise always.
// anchor: 'start' | 'middle' | 'end'. tone: 'muted' (default) | 'accent' | 'rose'.
export const notes = [
  { ha: true, x: 620, y: 262, anchor: 'middle', text: 'HA-SYNC 10.0.255.0/30 · pfsync' },
  { ha: true, x: 620, y: 322, anchor: 'middle', text: 'lagg0 failover · trunk VLAN 99 + 20' },
  { ha: true, x: 976, y: 262, anchor: 'start', text: L('CARP VIP 10.0.0.254 (internal)', 'CARP VIP 10.0.0.254 (interne)') },
  { ha: true, x: 976, y: 278, anchor: 'start', text: L('10.0.20.254 (DMZ gateway)', '10.0.20.254 (passerelle DMZ)') },
  { ha: true, x: 620, y: 389, anchor: 'middle', text: 'bond0 LACP 802.3ad · VIP VRRP .1' },
  { ha: true, x: 278, y: 956, anchor: 'middle', text: L('replication', 'réplication'), tone: 'accent' },
  { x: 380, y: 1240, anchor: 'middle', text: L('power link, not network', 'liaison électrique, pas réseau'), tone: 'rose' },
  { x: 620, y: 1268, anchor: 'middle', text: L('10 service VLANs + transit VLAN 99 · unused ports → VLAN 999 · inter-VLAN default deny', '10 VLAN de service + VLAN 99 de transit · ports libres → VLAN 999 · inter-VLAN refusé par défaut') },

  // HIGH AVAILABILITY callouts
  { mode: 'ha', x: 620, y: 240, anchor: 'middle', tone: 'accent', text: L('CARP + pfsync · sessions survive a firewall loss', 'CARP + pfsync · les sessions survivent à la perte d’un pare-feu') },
  { mode: 'ha', x: 620, y: 456, anchor: 'middle', tone: 'accent', text: L('VRRP 110 / 100 · gateway .1 follows the master', 'VRRP 110 / 100 · la passerelle .1 suit le maître') },
  { mode: 'ha', x: 278, y: 703, anchor: 'middle', tone: 'accent', text: L('bond ACC-1 + ACC-2', 'bond ACC-1 + ACC-2') },
  { mode: 'ha', x: 278, y: 790, anchor: 'middle', tone: 'accent', text: 'DNS-1 ⇄ DNS-2' },
  { mode: 'ha', x: 278, y: 832, anchor: 'middle', tone: 'accent', text: 'APP-1 ⇄ APP-2' },
  { mode: 'ha', x: 278, y: 642, anchor: 'middle', tone: 'accent', text: 'WEB-1 ⇄ WEB-2' },
  { mode: 'ha', x: 278, y: 1086, anchor: 'middle', tone: 'accent', text: L('active-backup bond', 'bond actif-secours') },
  { mode: 'ha', x: 278, y: 1182, anchor: 'middle', tone: 'accent', text: L('mirrored racks', 'racks en miroir') },

  // SECURITY FLOWS callouts
  { mode: 'flows', x: 432, y: 312, anchor: 'end', tone: 'accent', text: 'NAT 203.0.113.2:80 → WEB-1' },
];

// Legend (top-left corner of the drawing)
export const legend = [
  { kind: 'core1', text: L('path via CORE-1', 'chemin via CORE-1') },
  { kind: 'core2', text: L('path via CORE-2', 'chemin via CORE-2') },
  { kind: 'sync', text: L('HA sync (pfsync)', 'synchro HA (pfsync)') },
  { kind: 'repl', text: L('replication', 'réplication') },
  { kind: 'power', text: L('power link, not network', 'liaison électrique, pas réseau') },
];

// SECURITY FLOWS view. paths: node-id chains that follow the drawn links.
export const flows = [
  { id: 'nat', allow: true, paths: [['client', 'swnet', 'faia', 'fw1', 'core1', 'acc1', 'web1']],
    label: L('Internet → NAT 203.0.113.2:80 → WEB-1', 'Internet → NAT 203.0.113.2:80 → WEB-1') },
  { id: 'admin', allow: true,
    paths: [['pcadmin', 'swlog', 'core1', 'acc1'], ['pcadmin', 'swlog', 'core1', 'acc2'], ['pcadmin', 'swlog', 'core1', 'swtech']],
    label: L('PC-ADMIN (VLAN 10) → all VLANs', 'PC-ADMIN (VLAN 10) → tous les VLAN') },
  { id: 'superv', allow: true,
    paths: [['zabbix', 'swlog', 'core1', 'acc1'], ['zabbix', 'swlog', 'core1', 'acc2'], ['zabbix', 'swlog', 'core1', 'swtech']],
    label: L('Supervision (VLAN 60) → all VLANs (ICMP, SNMP, agents, LDAP)', 'Supervision (VLAN 60) → tous les VLAN (ICMP, SNMP, agents, LDAP)') },
  { id: 'sql', allow: true, paths: [['app1', 'acc1', 'core1', 'acc1', 'bdd1']],
    label: L('APP (VLAN 30) → MariaDB (TCP 3306)', 'APP (VLAN 30) → MariaDB (TCP 3306)') },
  { id: 'logs', allow: true, paths: [['fw1', 'core1', 'swlog', 'siem'], ['fw2', 'core1', 'swlog', 'siem']],
    label: L('Firewall logs → SIEM (Wazuh)', 'Journaux des pare-feu → SIEM (Wazuh)') },
  { id: 'dmz', allow: false, paths: [['web1', 'acc1', 'core1', 'fw1']],
    label: L('DMZ → internal networks: always denied', 'DMZ → réseaux internes : toujours refusé') },
  { id: 'default', allow: false, paths: [['cam1', 'swtech', 'core1']],
    label: L('Everything else: default deny', 'Tout le reste : refus par défaut') },
];

// HIGH AVAILABILITY view: normal traffic toward the edge, before and after CORE-1 fails.
export const haRoutes = {
  normal: SWITCHES.map(s => [s, 'core1', 'fw1']),
  failover: SWITCHES.map(s => [s, 'core2', 'fw1']),
};

// Text alternative: the VLAN plan (Table 5.1 of the report) with the hosts drawn above.
export const vlanTable = [
  { vlan: '10', name: L('Management', 'Administration'), subnet: '10.0.10.0/24', hosts: 'PC-ADMIN .50' },
  { vlan: '20', name: L('DMZ (web servers)', 'DMZ (serveurs web)'), subnet: '10.0.20.0/24',
    hosts: L('WEB-1 .11 (rack 1) · WEB-2 .12 (rack 2) · gateway .254 = firewalls (CARP)', 'WEB-1 .11 (rack 1) · WEB-2 .12 (rack 2) · passerelle .254 = pare-feu (CARP)') },
  { vlan: '30', name: L('Servers', 'Serveurs'), subnet: '10.0.30.0/24',
    hosts: L('APP-1 .11 · DNS-1 .21 · LDAP-1 .40 (rack 1, bonded to both racks) · APP-2 .12 · DNS-2 .22 (rack 2)', 'APP-1 .11 · DNS-1 .21 · LDAP-1 .40 (rack 1, bond vers les deux racks) · APP-2 .12 · DNS-2 .22 (rack 2)') },
  { vlan: '40', name: L('Databases', 'Bases de données'), subnet: '10.0.40.0/24',
    hosts: L('BDD-1 .11 (master, rack 1) → BDD-2 .12 (read-only replica, rack 2)', 'BDD-1 .11 (maître, rack 1) → BDD-2 .12 (réplique lecture seule, rack 2)') },
  { vlan: '50', name: L('Storage', 'Stockage'), subnet: '10.0.50.0/24',
    hosts: L('NAS-1 .10 (bonded to ACC-1 and ACC-2)', 'NAS-1 .10 (bond vers ACC-1 et ACC-2)') },
  { vlan: '60', name: L('Supervision', 'Supervision'), subnet: '10.0.60.0/24',
    hosts: 'SUPERV .10 · SIEM (Wazuh) .20 · ZABBIX .30' },
  { vlan: '70', name: L('Video', 'Vidéo'), subnet: '10.0.70.0/24', hosts: 'NVR .10 · CAM-1 .11 · CAM-2 .12' },
  { vlan: '71', name: L('Access control', 'Contrôle d’accès'), subnet: '10.0.71.0/24',
    hosts: L('CTRL-ACCES .10 (MQTT broker) · BIO-1 .11', 'CTRL-ACCES .10 (broker MQTT) · BIO-1 .11') },
  { vlan: '72', name: L('Power, environment & rack PDUs', 'Énergie, environnement & PDU des racks'), subnet: '10.0.72.0/24',
    hosts: 'UPS-A .11 · UPS-B .12 · ENV-1 .21 · PDU-A .31 · PDU-B .32' },
  { vlan: '80', name: 'NOC-SOC', subnet: '10.0.80.0/24', hosts: 'POSTE-NOC .11 · POSTE-SOC .12' },
  { vlan: '99', name: L('Transit to the firewalls', 'Transit vers les pare-feu'), subnet: '10.0.0.0/24',
    hosts: L('FW-1 .252 · FW-2 .253 · CARP VIP .254 · VRRP VIP .1', 'FW-1 .252 · FW-2 .253 · VIP CARP .254 · VIP VRRP .1') },
  { vlan: '999', name: L('Unused ports (parking)', 'Ports inutilisés (parking)'), subnet: '—', hosts: '—' },
  { vlan: '—', name: 'HA-SYNC', subnet: '10.0.255.0/30', hosts: L('FW-1 ↔ FW-2 (pfsync)', 'FW-1 ↔ FW-2 (pfsync)') },
];
