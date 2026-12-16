import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objItonamiAccount = defineObject({
  apiName: "ItonamiAccount",
  displayName: "Itonami Account",
  pluralDisplayName: "Itonami Accounts",
  description: "A registered user account in the Itonami identity platform, tracking lifecycle state and linked authentication methods.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accountHandle: str(),
    registrationTimestamp: ts(),
    lastActiveTimestamp: ts(),
    accountLocked: bool(),
    enrolmentTier: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthProviderLink = defineObject({
  apiName: "AuthProviderLink",
  displayName: "Auth Provider Link",
  pluralDisplayName: "Auth Provider Links",
  description: "A binding between an Itonami account and an external authentication provider (OAuth, passkey, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    externalSubjectId: str(),
    linkedTimestamp: ts(),
    linkActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSessionRecord = defineObject({
  apiName: "SessionRecord",
  displayName: "Session Record",
  pluralDisplayName: "Session Records",
  description: "An authenticated session issued to an Itonami account, tracking validity and revocation state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    issuedTimestamp: ts(),
    expiresTimestamp: ts(),
    sessionRevoked: bool(),
    sessionDurationSeconds: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccountRecoveryRequest = defineObject({
  apiName: "AccountRecoveryRequest",
  displayName: "Account Recovery Request",
  pluralDisplayName: "Account Recovery Requests",
  description: "A request submitted by a user to recover access to a locked or compromised Itonami account.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    submittedTimestamp: ts(),
    recoveryStatus: str(),
    verificationDigest: str(),
    resolutionTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthMethod = defineObject({
  apiName: "AuthMethod",
  displayName: "Auth Method",
  pluralDisplayName: "Auth Methods",
  description: "A supported authentication method available to Itonami accounts, governing which providers may be linked.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    methodLabel: str(),
    methodEnabled: bool(),
    minVerificationLevel: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAccountHasProviderLink = defineLink({
  apiName: "accountHasProviderLink",
  one: {
    object: objItonamiAccount,
    metadata: {
      apiName: "providerLinks",
      displayName: "providerLinks",
      pluralDisplayName: "providerLinks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthProviderLink,
    metadata: {
      apiName: "accountRecord",
      displayName: "accountRecord",
      pluralDisplayName: "accountRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAccountHasSession = defineLink({
  apiName: "accountHasSession",
  one: {
    object: objItonamiAccount,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSessionRecord,
    metadata: {
      apiName: "accountRecord",
      displayName: "accountRecord",
      pluralDisplayName: "accountRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAccountHasRecoveryRequest = defineLink({
  apiName: "accountHasRecoveryRequest",
  one: {
    object: objItonamiAccount,
    metadata: {
      apiName: "recoveryRequests",
      displayName: "recoveryRequests",
      pluralDisplayName: "recoveryRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccountRecoveryRequest,
    metadata: {
      apiName: "accountRecord",
      displayName: "accountRecord",
      pluralDisplayName: "accountRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProviderLinkUsesAuthMethod = defineLink({
  apiName: "providerLinkUsesAuthMethod",
  one: {
    object: objAuthProviderLink,
    metadata: {
      apiName: "authMethods",
      displayName: "authMethods",
      pluralDisplayName: "authMethods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthMethod,
    metadata: {
      apiName: "providerLinkRecord",
      displayName: "providerLinkRecord",
      pluralDisplayName: "providerLinkRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionBelongsToAccount = defineLink({
  apiName: "sessionBelongsToAccount",
  one: {
    object: objSessionRecord,
    metadata: {
      apiName: "accountRecord",
      displayName: "accountRecord",
      pluralDisplayName: "accountRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItonamiAccount,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiAccountLifecycleToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiAccountLifecycleGovernedRecords",
      displayName: "itonamiAccountLifecycleGovernedRecords",
      pluralDisplayName: "itonamiAccountLifecycleGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItonamiAccount,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiAccountLifecycleToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiAccountLifecycleDomainItems",
      displayName: "itonamiAccountLifecycleDomainItems",
      pluralDisplayName: "itonamiAccountLifecycleDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItonamiAccount,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAccount = defineCreateObjectAction({
  objectType: objItonamiAccount,
  apiName: "register-account",
  displayName: "Register Account",
  description: "Creates a new Itonami account record with initial enrolment tier and locks the account until first verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accountHandle: reqStr(),
    registrationTimestamp: reqTs(),
    lastActiveTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLinkAuthProvider = defineCreateObjectAction({
  objectType: objAuthProviderLink,
  apiName: "link-auth-provider",
  displayName: "Link Auth Provider",
  description: "Binds an external authentication provider to an existing Itonami account, validating the provider link against the allowed auth methods.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    externalSubjectId: reqStr(),
    linkedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUnlinkAuthProvider = defineCreateObjectAction({
  objectType: objAuthProviderLink,
  apiName: "unlink-auth-provider",
  displayName: "Unlink Auth Provider",
  description: "Deactivates a provider link, ensuring at least one active auth method remains on the account.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    externalSubjectId: reqStr(),
    linkedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeSession = defineCreateObjectAction({
  objectType: objSessionRecord,
  apiName: "revoke-session",
  displayName: "Revoke Session",
  description: "Marks a session as revoked, immediately invalidating the associated access token.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    issuedTimestamp: reqTs(),
    expiresTimestamp: reqTs(),
    sessionRevoked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRecoveryRequest = defineCreateObjectAction({
  objectType: objAccountRecoveryRequest,
  apiName: "submit-recovery-request",
  displayName: "Submit Recovery Request",
  description: "Submits a new account recovery request with a verification digest for downstream adjudication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    submittedTimestamp: reqTs(),
    recoveryStatus: reqStr(),
    verificationDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
