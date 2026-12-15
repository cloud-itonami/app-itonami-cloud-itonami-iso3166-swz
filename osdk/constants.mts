export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-swz" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.swzmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Swz" as const;
export const ONTOLOGY_DISPLAY_NAME = "Eswatini Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Eswatini (SWZ) public-sector market-entry compliance covering ESPPRA procurement eligibility, company registration, and ERS tax obligations under the Public Procurement Act No. 7" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/swz-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementEligibilityRecord": "entityId",
  "CompanyRegistration": "entityId",
  "TaxpayerObligation": "entityId",
  "ProcurementPhase": "entityId",
  "StatuteProvision": "entityId",
  "ComplianceGovernor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-supplier-eligibility": {
    "objectType": "ProcurementEligibilityRecord",
    "primaryKey": "entityId"
  },
  "register-company": {
    "objectType": "CompanyRegistration",
    "primaryKey": "entityId"
  },
  "file-tax-return": {
    "objectType": "TaxpayerObligation",
    "primaryKey": "entityId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "entityId"
  },
  "run-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
