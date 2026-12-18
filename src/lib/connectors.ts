import type { ImageMetadata } from 'astro';

// The 34 connectors (aio: crates/handbook/content/en/pl-connectors-*), as the vendors' logos.
// `label` sits beside a logo that is only an icon; `h` is the logo's height in px where 24
// would make it look too big or too small next to the others. The files are the vendors'
// versions for dark backgrounds: brand colours kept, dark wordmarks in white. WebDAV shows the servers it
// reads (Nextcloud, ownCloud); both S3 connectors share one tile. `kind` keys the groups in i18n
// (`connectors`); the order is the homepage's, whose two rows split it at 18.
export type Kind = 'endpoint' | 'vulnerabilities' | 'network' | 'identity' | 'itsm' | 'code' | 'awareness' | 'storage' | 'documents';
export type Connector = { id: string; name: string; label?: string; h?: number; kind: Kind };

export const connectors: Connector[] = [
  { id: 'crowdstrike', name: 'CrowdStrike Falcon', h: 26, kind: 'endpoint' },
  { id: 'sentinelone', name: 'SentinelOne', kind: 'endpoint' },
  { id: 'sophos', name: 'Sophos Central', h: 18, kind: 'endpoint' },
  { id: 'bitdefender', name: 'Bitdefender GravityZone', h: 18, kind: 'endpoint' },
  { id: 'huntress', name: 'Huntress', h: 36, kind: 'endpoint' },
  { id: 'qualys', name: 'Qualys', h: 26, kind: 'vulnerabilities' },
  { id: 'tenable', name: 'Tenable', kind: 'vulnerabilities' },
  { id: 'rapid7', name: 'Rapid7 InsightVM', h: 20, kind: 'vulnerabilities' },
  { id: 'defectdojo', name: 'DefectDojo', kind: 'code' },
  { id: 'wiz', name: 'Wiz', h: 26, kind: 'vulnerabilities' },
  { id: 'paloalto', name: 'Palo Alto Networks', kind: 'network' },
  { id: 'darktrace', name: 'Darktrace', kind: 'network' },
  { id: 'forescout', name: 'Forescout', kind: 'network' },
  { id: 'qradar', name: 'IBM QRadar', label: 'QRadar', kind: 'network' },
  { id: 'wazuh', name: 'Wazuh', h: 22, kind: 'endpoint' },
  { id: 'knowbe4', name: 'KnowBe4', h: 20, kind: 'awareness' },
  { id: 'snyk', name: 'Snyk', h: 26, kind: 'code' },
  { id: 'sonarqube', name: 'SonarQube', kind: 'code' },
  { id: 'microsoft365', name: 'Microsoft 365', label: 'Microsoft 365', h: 22, kind: 'identity' },
  { id: 'googleworkspace', name: 'Google Workspace', kind: 'identity' },
  { id: 'activedirectory', name: 'Active Directory', label: 'Active Directory', h: 22, kind: 'identity' },
  { id: 'azure', name: 'Microsoft Azure', label: 'Azure', h: 22, kind: 'identity' },
  { id: 'servicenow', name: 'ServiceNow', h: 18, kind: 'itsm' },
  { id: 'glpi', name: 'GLPI', h: 40, kind: 'itsm' },
  { id: 'cmdbuild', name: 'CMDBuild', h: 40, kind: 'itsm' },
  { id: 'ninjaone', name: 'NinjaOne', h: 20, kind: 'endpoint' },
  { id: 'fleet', name: 'Fleet', kind: 'endpoint' },
  { id: 'github', name: 'GitHub', h: 22, kind: 'code' },
  { id: 'sharepoint', name: 'SharePoint', label: 'SharePoint', h: 22, kind: 'documents' },
  { id: 'onedrive', name: 'OneDrive', label: 'OneDrive', h: 20, kind: 'documents' },
  { id: 'googledrive', name: 'Google Drive', label: 'Google Drive', h: 22, kind: 'documents' },
  { id: 'dropbox', name: 'Dropbox', h: 30, kind: 'documents' },
  { id: 'nextcloud', name: 'Nextcloud', h: 40, kind: 'documents' },
  { id: 'owncloud', name: 'ownCloud', h: 40, kind: 'documents' },
  { id: 'amazons3', name: 'Amazon S3 and S3-compatible storage', label: 'Amazon S3', h: 22, kind: 'storage' },
];

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/connectors/*', { eager: true });
export const logo = (id: string) => Object.entries(files).find(([path]) => path.includes(`/${id}.`))![1].default;
export const connector = (id: string) => connectors.find((c) => c.id === id)!;
