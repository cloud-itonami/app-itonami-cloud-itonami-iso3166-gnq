export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-gnq" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gnqmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Gnq" as const;
export const ONTOLOGY_DISPLAY_NAME = "Equatorial Guinea Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Equatorial Guinea (GNQ) public-sector market-entry compliance, covering company registration, governor checks, audit ledger, and culture catalog under OHADA AUSCGIE and World Bank Doing B" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gnq-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegistrationDossier": "entityId",
  "GovernorCheck": "entityId",
  "AuditLedgerEntry": "entityId",
  "CultureCatalogEntry": "entityId",
  "StatuteProvision": "entityId",
  "MarketEntryPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-paid-in-capital-floor": {
    "objectType": "RegistrationDossier",
    "primaryKey": "entityId"
  },
  "record-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "catalog-culture-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entityId"
  },
  "register-statute-provision": {
    "objectType": "StatuteProvision",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
