import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AuthProviderLink } from './AuthProviderLink.js';
import type { AuthMethod } from './AuthMethod.js';
import type { AccountRecoveryRequest } from './AccountRecoveryRequest.js';
import type { SessionRecord } from './SessionRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ItonamiAccount {
  export type PropertyKeys =
    | 'accountHandle'
    | 'createdAt'
    | 'egressPermitted'
    | 'enrollmentTimestamp'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isMultiFactorEnabled'
    | 'lastActivityTimestamp'
    | 'lifecycleState'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authMethods: AuthMethod.ObjectSet;
    readonly authProviderLinks: AuthProviderLink.ObjectSet;
    readonly recoveryRequests: AccountRecoveryRequest.ObjectSet;
    readonly sessions: $SingleLinkAccessor<SessionRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccountHandle'
     */
    readonly accountHandle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnrollmentTimestamp'
     */
    readonly enrollmentTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsMultiFactorEnabled'
     */
    readonly isMultiFactorEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastActivityTimestamp'
     */
    readonly lastActivityTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LifecycleState'
     */
    readonly lifecycleState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ItonamiAccount, ItonamiAccount.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiAccount.Props = keyof ItonamiAccount.Props,
  > = $Osdk.Instance<ItonamiAccount, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiAccount.Props = keyof ItonamiAccount.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ItonamiAccount extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ItonamiAccount';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ItonamiAccount.ObjectSet;
    props: ItonamiAccount.Props;
    linksType: ItonamiAccount.Links;
    strictProps: ItonamiAccount.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ItonamiAccount';
    description: 'A user account registered under the itonami.cloud platform with lifecycle state tracking.';
    displayName: 'Itonami Account';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      authMethods: $ObjectMetadata.Link<AuthMethod, true>;
      authProviderLinks: $ObjectMetadata.Link<AuthProviderLink, true>;
      recoveryRequests: $ObjectMetadata.Link<AccountRecoveryRequest, true>;
      sessions: $ObjectMetadata.Link<SessionRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccountHandle'
       */
      accountHandle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnrollmentTimestamp'
       */
      enrollmentTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsMultiFactorEnabled'
       */
      isMultiFactorEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastActivityTimestamp'
       */
      lastActivityTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LifecycleState'
       */
      lifecycleState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ItonamiAccount';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ItonamiAccount = {
  type: 'object',
  apiName: 'ItonamiAccount',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ItonamiAccount',
  },
} satisfies ItonamiAccount & { internalDoNotUseMetadata: { rid: string } } as ItonamiAccount;
