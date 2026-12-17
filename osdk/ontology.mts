import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProcurementEligibilityRecord = defineObject({
  apiName: "ProcurementEligibilityRecord",
  displayName: "Procurement Eligibility Record",
  pluralDisplayName: "Procurement Eligibility Records",
  description: "A supplier's eligibility status under the Eswatini Public Procurement Act No. 7 of 2011, governed by ESPPRA.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    registrationNumber: str(),
    eligibilityStatus: str(),
    suspensionReason: str(),
    lastReviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompanyRegistration = defineObject({
  apiName: "CompanyRegistration",
  displayName: "Company Registration",
  pluralDisplayName: "Company Registrations",
  description: "A business or company registration filed with the Eswatini Registrar of Companies under the Ministry of Commerce, Industry and Trade.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyName: str(),
    registrationDate: ts(),
    registrationStatus: str(),
    registrationPortal: str(),
    isForeignEntity: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxpayerObligation = defineObject({
  apiName: "TaxpayerObligation",
  displayName: "Taxpayer Obligation",
  pluralDisplayName: "Taxpayer Obligations",
  description: "A tax registration or obligation record managed by the Eswatini Revenue Service (ERS), including TIN and VAT registration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taxpayerIdNumber: str(),
    vatRegistrationStatus: str(),
    taxFilingFrequency: str(),
    complianceScore: dbl(),
    lastFilingDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A phase in the public-sector procurement lifecycle as defined by ESPPRA and the Public Procurement Act.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isMandatory: bool(),
    estimatedDurationDays: int(),
    governingStatute: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A specific provision or clause within a governing statute such as the Public Procurement Act No. 7 of 2011.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    provisionNumber: str(),
    provisionText: str(),
    sourceAuthority: str(),
    effectiveDate: ts(),
    isAmended: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The governance actor that orchestrates market-entry compliance checks across ESPPRA, ERS, and the Registrar of Companies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    iso3166Code: str(),
    activePhaseCount: int(),
    lastRunAt: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSupplierEligibilityForRegistration = defineLink({
  apiName: "supplierEligibilityForRegistration",
  one: {
    object: objProcurementEligibilityRecord,
    metadata: {
      apiName: "registration",
      displayName: "registration",
      pluralDisplayName: "registration",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "eligibilityRecords",
      displayName: "eligibilityRecords",
      pluralDisplayName: "eligibilityRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationTaxObligation = defineLink({
  apiName: "registrationTaxObligation",
  one: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "taxObligations",
      displayName: "taxObligations",
      pluralDisplayName: "taxObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxpayerObligation,
    metadata: {
      apiName: "registration",
      displayName: "registration",
      pluralDisplayName: "registration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseGoverningProvision = defineLink({
  apiName: "phaseGoverningProvision",
  one: {
    object: objProcurementPhase,
    metadata: {
      apiName: "provisions",
      displayName: "provisions",
      pluralDisplayName: "provisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesPhases = defineLink({
  apiName: "governorOverseesPhases",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorMonitorsEligibility = defineLink({
  apiName: "governorMonitorsEligibility",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "eligibilityRecords",
      displayName: "eligibilityRecords",
      pluralDisplayName: "eligibilityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementEligibilityRecord,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifySupplierEligibility = defineCreateObjectAction({
  objectType: objProcurementEligibilityRecord,
  apiName: "verify-supplier-eligibility",
  displayName: "Verify Supplier Eligibility",
  description: "Re-evaluates a supplier's eligibility against ESPPRA criteria and updates the eligibility status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    registrationNumber: reqStr(),
    eligibilityStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCompany = defineCreateObjectAction({
  objectType: objCompanyRegistration,
  apiName: "register-company",
  displayName: "Register Company",
  description: "Initiates or completes a company registration via the Government Online Services portal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    companyName: reqStr(),
    registrationDate: reqTs(),
    registrationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileTaxReturn = defineCreateObjectAction({
  objectType: objTaxpayerObligation,
  apiName: "file-tax-return",
  displayName: "File Tax Return",
  description: "Records a tax filing event and updates the compliance score and last filing date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taxpayerIdNumber: reqStr(),
    vatRegistrationStatus: reqStr(),
    taxFilingFrequency: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Transitions a procurement process to the next phase in the lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isMandatory: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "run-compliance-governor",
  displayName: "Run Compliance Governor",
  description: "Executes the market-entry compliance governor to audit all active registrations and eligibility records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorName: reqStr(),
    iso3166Code: reqStr(),
    activePhaseCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
