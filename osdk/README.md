<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-accounts — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-accounts-v1`
- **Display Name**: Itonami Account Lifecycle
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiAccountLifecycleToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiAccountLifecycleToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ItonamiAccount` (PK: `entityId`) — A registered user account in the Itonami identity platform, tracking lifecycle state and linked authentication methods.
- `AuthProviderLink` (PK: `entityId`) — A binding between an Itonami account and an external authentication provider (OAuth, passkey, etc.).
- `SessionRecord` (PK: `entityId`) — An authenticated session issued to an Itonami account, tracking validity and revocation state.
- `AccountRecoveryRequest` (PK: `entityId`) — A request submitted by a user to recover access to a locked or compromised Itonami account.
- `AuthMethod` (PK: `entityId`) — A supported authentication method available to Itonami accounts, governing which providers may be linked.
