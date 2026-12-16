export const REPO_FULL_NAME = "cloud-itonami/app-itonami-accounts" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-accounts-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiaccountlifecycle" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAccounts" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Account Lifecycle" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Itonami account registration, authentication-provider linking, session management, and account recovery workflows." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiAccountLifecycleToRepositoryAnchor",
    "fromObject": "ItonamiAccount",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiAccountLifecycleToCanonicalParent",
    "fromObject": "ItonamiAccount",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-account-lifecycle-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ItonamiAccount": "entityId",
  "AuthProviderLink": "entityId",
  "SessionRecord": "entityId",
  "AccountRecoveryRequest": "entityId",
  "AuthMethod": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-account": {
    "objectType": "ItonamiAccount",
    "primaryKey": "entityId"
  },
  "link-auth-provider": {
    "objectType": "AuthProviderLink",
    "primaryKey": "entityId"
  },
  "unlink-auth-provider": {
    "objectType": "AuthProviderLink",
    "primaryKey": "entityId"
  },
  "revoke-session": {
    "objectType": "SessionRecord",
    "primaryKey": "entityId"
  },
  "submit-recovery-request": {
    "objectType": "AccountRecoveryRequest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
