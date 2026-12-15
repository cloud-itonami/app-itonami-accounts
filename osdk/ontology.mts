import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-accounts under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objItonamiAccount = defineObject({
  apiName: "ItonamiAccount",
  displayName: "Itonami Account",
  pluralDisplayName: "Itonami Accounts",
  description: "A user account registered under the itonami.cloud platform with lifecycle state tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accountHandle: str(),
    lifecycleState: str(),
    enrollmentTimestamp: ts(),
    lastActivityTimestamp: ts(),
    isMultiFactorEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthProviderLink = defineObject({
  apiName: "AuthProviderLink",
  displayName: "Auth Provider Link",
  pluralDisplayName: "Auth Provider Links",
  description: "A connection between an ItonamiAccount and an external identity provider for federated authentication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    externalSubjectId: str(),
    linkedTimestamp: ts(),
    isPrimaryProvider: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthMethod = defineObject({
  apiName: "AuthMethod",
  displayName: "Authentication Method",
  pluralDisplayName: "Authentication Methods",
  description: "An individual authentication credential or method associated with an ItonamiAccount.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    methodType: str(),
    credentialHash: str(),
    createdTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccountRecoveryRequest = defineObject({
  apiName: "AccountRecoveryRequest",
  displayName: "Account Recovery Request",
  pluralDisplayName: "Account Recovery Requests",
  description: "A request initiated by a user to recover access to their ItonamiAccount.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestReason: str(),
    submittedTimestamp: ts(),
    resolvedTimestamp: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSessionRecord = defineObject({
  apiName: "SessionRecord",
  displayName: "Session Record",
  pluralDisplayName: "Session Records",
  description: "An authenticated session tied to an ItonamiAccount, tracking access events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionTokenHash: str(),
    issuedTimestamp: ts(),
    expiresTimestamp: ts(),
    deviceFingerprint: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasAuthProviderLink = defineLink({
  apiName: "hasAuthProviderLink",
  one: {
    object: objItonamiAccount,
    metadata: {
      apiName: "authProviderLinks",
      displayName: "authProviderLinks",
      pluralDisplayName: "authProviderLinks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthProviderLink,
    metadata: {
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasAuthMethod = defineLink({
  apiName: "hasAuthMethod",
  one: {
    object: objItonamiAccount,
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
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInitiatedRecoveryRequest = defineLink({
  apiName: "initiatedRecoveryRequest",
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
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducedSession = defineLink({
  apiName: "producedSession",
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
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBelongsToAccount = defineLink({
  apiName: "belongsToAccount",
  one: {
    object: objSessionRecord,
    metadata: {
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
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

export const actionRegisterAccount = defineCreateObjectAction({
  objectType: objItonamiAccount,
  apiName: "register-account",
  displayName: "Register Account",
  description: "Creates a new ItonamiAccount record during enrolment at itonami.cloud/signin/.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accountHandle: reqStr(),
    lifecycleState: reqStr(),
    enrollmentTimestamp: reqTs(),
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
  description: "Establishes a new federated identity provider link for an existing account.",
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
  description: "Removes a federated identity provider link from an account, enforcing minimum-provider constraints.",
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

export const actionSubmitRecoveryRequest = defineCreateObjectAction({
  objectType: objAccountRecoveryRequest,
  apiName: "submit-recovery-request",
  displayName: "Submit Recovery Request",
  description: "Initiates an account recovery workflow for a locked or compromised account.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestReason: reqStr(),
    submittedTimestamp: reqTs(),
    resolvedTimestamp: reqTs(),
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
  description: "Immediately invalidates an active session, forcing re-authentication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionTokenHash: reqStr(),
    issuedTimestamp: reqTs(),
    expiresTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
