// The regulatory libraries that ship with resysto (aio: library/frameworks/*.yaml), with the
// number of requirements each one assesses (`assessable` nodes). Every one of those requirements
// maps to the common catalogue (aio: library/requirements-core.yaml), so an answer is reused
// across frameworks. National: `cc` is the member state, its NIS 2 transposition listed first.
import type { Lang } from '../i18n';
import { libraryNames } from './libraries.i18n';

export type Library = { id: string; name: string; n: number; group: 'eu' | 'int' | 'national'; cc?: string };

export const libraries: Library[] = [
  { id: 'eu-nis2-directive-2022', name: 'NIS 2 directive, (EU) 2022/2555', n: 31, group: 'eu' },
  { id: 'eu-nis2-reg2690-2024', name: 'NIS 2 Implementing Regulation (EU) 2024/2690', n: 161, group: 'eu' },
  { id: 'eu-dora-2022', name: 'DORA, Regulation (EU) 2022/2554', n: 25, group: 'eu' },
  { id: 'eu-dora-rts-2024-1774', name: 'DORA RTS on ICT risk management, (EU) 2024/1774', n: 109, group: 'eu' },
  { id: 'eu-dora-rts-2024-1772', name: 'DORA RTS on incident classification, (EU) 2024/1772', n: 27, group: 'eu' },
  { id: 'eu-dora-rts-2024-1773', name: 'DORA RTS on ICT subcontracting, (EU) 2024/1773', n: 28, group: 'eu' },
  { id: 'eu-dora-its-2024-2956', name: 'DORA ITS on the register of information, (EU) 2024/2956', n: 14, group: 'eu' },
  { id: 'eu-cra-2024', name: 'Cyber Resilience Act', n: 32, group: 'eu' },
  { id: 'eu-enisa-sme-cra-maturity-1.1', name: 'ENISA SME cyber resilience maturity model 1.1', n: 25, group: 'eu' },
  { id: 'eu-ai-act-2024', name: 'AI Act', n: 32, group: 'eu' },
  { id: 'eu-gpai-code-of-practice-2025', name: 'General-Purpose AI Code of Practice', n: 40, group: 'eu' },
  { id: 'eu-gdpr-2016', name: 'GDPR', n: 42, group: 'eu' },
  { id: 'eu-data-act-2023', name: 'Data Act', n: 158, group: 'eu' },
  { id: 'eu-machinery-regulation-2023', name: 'Machinery Regulation, cybersecurity requirements', n: 17, group: 'eu' },
  { id: 'int-iso-27001-2022', name: 'ISO/IEC 27001:2022', n: 123, group: 'int' },
  { id: 'int-iso-27017-2015', name: 'ISO/IEC 27017:2015', n: 44, group: 'int' },
  { id: 'int-iso-27018-2025', name: 'ISO/IEC 27018:2025', n: 38, group: 'int' },
  { id: 'int-iso-42001-2023', name: 'ISO/IEC 42001:2023', n: 70, group: 'int' },
  { id: 'int-iso-22301-2019', name: 'ISO 22301:2019', n: 46, group: 'int' },
  { id: 'int-nist-csf-2.0', name: 'NIST CSF 2.0', n: 106, group: 'int' },
  { id: 'int-nist-sp-800-82-r3', name: 'NIST SP 800-82r3, OT overlay', n: 290, group: 'int' },
  { id: 'int-nist-ir-8428-2022', name: 'NISTIR 8428, incident response for OT', n: 13, group: 'int' },
  { id: 'int-cis-controls-8.1', name: 'CIS Controls v8.1', n: 153, group: 'int' },
  { id: 'int-cisa-cpg-1.0.1', name: 'CISA Cross-Sector Performance Goals 1.0.1', n: 38, group: 'int' },
  { id: 'int-iec-62443-3-3-2013', name: 'IEC 62443-3-3', n: 100, group: 'int' },
  { id: 'int-iec-62443-2-4-2015', name: 'IEC 62443-2-4', n: 123, group: 'int' },
  { id: 'agosec-pcf-2.4', name: 'AgoSec Assessment Framework 2.4', n: 48, group: 'int' },
  { id: 'at-nis2-nisg-2026', name: 'NISG 2026', n: 42, group: 'national', cc: 'AT' },
  { id: 'at-nis2-nisv-2026', name: 'NISV 2026', n: 5, group: 'national', cc: 'AT' },
  { id: 'be-nis2-law-2024', name: 'NIS2 law of 26 April 2024', n: 39, group: 'national', cc: 'BE' },
  { id: 'be-nis2-ar-2024', name: 'Royal decree of 9 June 2024', n: 15, group: 'national', cc: 'BE' },
  { id: 'bg-nis2-zks-2026', name: 'Cybersecurity Act (ZKS)', n: 41, group: 'national', cc: 'BG' },
  { id: 'bg-nmimis-2019', name: 'Ordinance on minimum security requirements', n: 150, group: 'national', cc: 'BG' },
  { id: 'bg-crc-pravila-sigurnost-2022', name: 'CRC rules for electronic communications', n: 165, group: 'national', cc: 'BG' },
  { id: 'cy-nis2-law-60-2025', name: 'Law 60(I)/2025', n: 34, group: 'national', cc: 'CY' },
  { id: 'cy-nis2-dsa-kdp-281-2026', name: 'DSA decision 281/2026, incident notification', n: 26, group: 'national', cc: 'CY' },
  { id: 'cy-nis-dsa-kdp-389-2020', name: 'DSA decision 389/2020', n: 113, group: 'national', cc: 'CY' },
  { id: 'cy-nis-dsa-kdp-41-2022', name: 'DSA decision 41/2022', n: 78, group: 'national', cc: 'CY' },
  { id: 'cz-nis2-zkb-2025', name: 'Act 264/2025 on cybersecurity', n: 42, group: 'national', cc: 'CZ' },
  { id: 'cz-nis2-vyhl409-2025', name: 'Decree 409/2025, higher obligations', n: 264, group: 'national', cc: 'CZ' },
  { id: 'cz-nis2-vyhl410-2025', name: 'Decree 410/2025, lower obligations', n: 71, group: 'national', cc: 'CZ' },
  { id: 'de-nis2-bsig-2025', name: 'BSIG 2025', n: 56, group: 'national', cc: 'DE' },
  { id: 'dk-nis2-lov-434-2025', name: 'NIS 2 Act, law 434/2025', n: 35, group: 'national', cc: 'DK' },
  { id: 'dk-nis2-energi-bek-260-2025', name: 'Energy sector order 260/2025', n: 198, group: 'national', cc: 'DK' },
  { id: 'dk-nis2-tele-bek-621-2025', name: 'Telecom sector order 621/2025', n: 46, group: 'national', cc: 'DK' },
  { id: 'ee-nis2-kyts-2025', name: 'Cybersecurity Act (KüTS)', n: 20, group: 'national', cc: 'EE' },
  { id: 'ee-nis2-vv-121-2022', name: 'Government regulation 121', n: 75, group: 'national', cc: 'EE' },
  { id: 'ee-nis2-vv-1-2024', name: 'Government regulation 1/2024, cloud services', n: 16, group: 'national', cc: 'EE' },
  { id: 'ee-eits-jdm-30-2026', name: 'E-ITS information security standard', n: 167, group: 'national', cc: 'EE' },
  { id: 'es-nis2-anteproyecto-ley-ciberseguridad-2025', name: 'Draft cybersecurity law, 2025', n: 43, group: 'national', cc: 'ES' },
  { id: 'es-ens-rd-311-2022', name: 'ENS, Royal Decree 311/2022', n: 251, group: 'national', cc: 'ES' },
  { id: 'es-nis-rdl-12-2018', name: 'Royal Decree-law 12/2018', n: 16, group: 'national', cc: 'ES' },
  { id: 'es-nis-rd-43-2021', name: 'Royal Decree 43/2021', n: 39, group: 'national', cc: 'ES' },
  { id: 'fi-nis2-kyberturvallisuuslaki-2025', name: 'Cybersecurity Act 124/2025', n: 36, group: 'national', cc: 'FI' },
  { id: 'fi-nis2-tiedonhallintalaki-2025', name: 'Information management act, chapter 4 a', n: 28, group: 'national', cc: 'FI' },
  { id: 'fr-nis2-pjl-resilience-2026', name: 'Resilience bill, title II', n: 39, group: 'national', cc: 'FR' },
  { id: 'fr-nis2-anssi-recyf-2.5', name: 'ANSSI ReCyF 2.5, draft', n: 152, group: 'national', cc: 'FR' },
  { id: 'gr-nis2-law-5160-2024', name: 'Law 5160/2024', n: 36, group: 'national', cc: 'GR' },
  { id: 'gr-nis2-kya-1689-2025', name: 'Joint ministerial decision 1689/2025', n: 111, group: 'national', cc: 'GR' },
  { id: 'hr-nis2-zakon-2024', name: 'Cybersecurity Act, NN 14/2024', n: 48, group: 'national', cc: 'HR' },
  { id: 'hr-nis2-uredba-2024', name: 'Cybersecurity regulation, NN 135/2024', n: 121, group: 'national', cc: 'HR' },
  { id: 'hu-nis2-kibertv-2024', name: 'Act LXIX of 2024', n: 121, group: 'national', cc: 'HU' },
  { id: 'hu-nis2-kormr-418-2024', name: 'Government decree 418/2024', n: 118, group: 'national', cc: 'HU' },
  { id: 'hu-nis2-mkr-7-2024', name: 'Ministerial decree 7/2024', n: 396, group: 'national', cc: 'HU' },
  { id: 'it-nis2-dlgs-138-2024', name: 'Legislative Decree 138/2024', n: 45, group: 'national', cc: 'IT' },
  { id: 'it-nis2-acn-misure-base-2025', name: 'ACN NIS 2 baseline measures', n: 116, group: 'national', cc: 'IT' },
  { id: 'it-l90-2024', name: 'Law 90/2024', n: 26, group: 'national', cc: 'IT' },
  { id: 'it-agid-misure-minime-2017', name: 'AgID minimum measures', n: 121, group: 'national', cc: 'IT' },
  { id: 'lt-nis2-kibernetinio-saugumo-istatymas-2024', name: 'Cybersecurity Act, 2024', n: 45, group: 'national', cc: 'LT' },
  { id: 'lt-nis2-kibernetinio-saugumo-reikalavimai-2024', name: 'Cybersecurity requirements', n: 185, group: 'national', cc: 'LT' },
  { id: 'lu-nis2-law-2026', name: 'Law of 5 May 2026', n: 39, group: 'national', cc: 'LU' },
  { id: 'lu-nis2-ilr-mesures-2026', name: 'ILR regulation N26/10 and measures', n: 64, group: 'national', cc: 'LU' },
  { id: 'lv-nis2-nkdl-2024', name: 'National Cybersecurity Law, 2024', n: 35, group: 'national', cc: 'LV' },
  { id: 'lv-nis2-mk397-2025', name: 'Cabinet regulation 397', n: 122, group: 'national', cc: 'LV' },
  { id: 'mt-nis2-order-2025', name: 'NIS 2 Order, S.L. 460.41', n: 46, group: 'national', cc: 'MT' },
  { id: 'nl-nis2-cbw-2026', name: 'Cyberbeveiligingswet (Cbw)', n: 42, group: 'national', cc: 'NL' },
  { id: 'nl-nis2-cbb-2026', name: 'Cyberbeveiligingsbesluit (Cbb)', n: 53, group: 'national', cc: 'NL' },
  { id: 'pl-nis2-ksc-2026', name: 'National Cybersecurity System Act (KSC)', n: 147, group: 'national', cc: 'PL' },
  { id: 'pt-nis2-dl-125-2025', name: 'Decree-Law 125/2025', n: 91, group: 'national', cc: 'PT' },
  { id: 'pt-nis2-cncs-reg-756-2026', name: 'CNCS regulation 756/2026', n: 227, group: 'national', cc: 'PT' },
  { id: 'ro-nis2-oug-155-2024', name: 'Emergency ordinance 155/2024', n: 62, group: 'national', cc: 'RO' },
  { id: 'ro-nis2-ordin-dnsc-1-2026', name: 'DNSC order 1/2026', n: 220, group: 'national', cc: 'RO' },
  { id: 'se-nis2-cybersakerhetslag-2025', name: 'Cybersecurity Act 2025:1506', n: 25, group: 'national', cc: 'SE' },
  { id: 'se-nis2-mcffs-2026-11', name: 'MCFFS 2026:11, security measures', n: 57, group: 'national', cc: 'SE' },
  { id: 'se-nis2-mcffs-2026-8', name: 'MCFFS 2026:8, incident reporting', n: 9, group: 'national', cc: 'SE' },
  { id: 'si-nis2-zinfv1-2025', name: 'Information Security Act (ZInfV-1)', n: 101, group: 'national', cc: 'SI' },
  { id: 'sk-nis2-zakon-69-2018', name: 'Act 69/2018 on cybersecurity', n: 61, group: 'national', cc: 'SK' },
  { id: 'sk-nis2-vyhlaska-227-2025', name: 'NBÚ decree 227/2025', n: 179, group: 'national', cc: 'SK' },
];

/** The common catalogue every library maps to (aio: requirements-core.yaml, controls-core.yaml). */
export const core = { requirements: 681, controls: 268 };

// For each framework page: of its `of` requirements, how many map to a common requirement the other
// framework maps to as well. NIS 2 is the directive and Regulation 2024/2690; DORA the regulation
// with its RTS and ITS. Counted from the library files of aio, December 2026.
export const overlap = {
  nis2: { of: 192, with: { dora: 149, iso27001: 138, nist: 117, cis: 78 } },
  dora: { of: 203, with: { nis2: 150, iso27001: 115, nist: 112, cis: 75 } },
  iso27001: { of: 123, with: { nis2: 79, dora: 72, nist: 55, cis: 27 } },
  cis: { of: 153, with: { nis2: 68, dora: 53, nist: 45, iso27001: 42 } },
  cra: { of: 32, with: { enisa: 17, nis2: 11, cis: 7, iso27001: 6 } },
  aiact: { of: 32, with: { iso42001: 14, gpai: 14, cra: 9, gdpr: 5 } },
  gdpr: { of: 42, with: { iso27018: 17, nis2: 12, dora: 10, iso27001: 9 } },
  // The ACN baseline measures, for the Italian section of the NIS 2 page (same count, essential entities).
  acn: { of: 116, with: { nis2: 93, dora: 91, nist: 66, iso27001: 59, cis: 53 } },
};
export type FrameworkId = keyof typeof overlap;

export const library = (id: string) => libraries.find((l) => l.id === id)!;
/** A library's name in a language (src/lib/libraries.i18n.ts), English when it has none. */
export const libraryName = (l: Library, lang: Lang) => (lang === 'en' ? l.name : (libraryNames[lang][l.id] ?? l.name));
/** National libraries by member state, in the order above. */
export const byCountry = Map.groupBy(libraries.filter((l) => l.cc), (l) => l.cc!);
