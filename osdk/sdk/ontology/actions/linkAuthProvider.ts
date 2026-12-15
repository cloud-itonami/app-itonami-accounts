import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace linkAuthProvider {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    externalSubjectId: {
      displayName: 'ExternalSubjectId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPrimaryProvider: {
      displayName: 'IsPrimaryProvider';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    linkedTimestamp: {
      displayName: 'LinkedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    providerName: {
      displayName: 'ProviderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Establishes a new federated identity provider link for an existing account.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly externalSubjectId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPrimaryProvider?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly linkedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly providerName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Establishes a new federated identity provider link for an existing account.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: linkAuthProvider.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<linkAuthProvider.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Establishes a new federated identity provider link for an existing account.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} externalSubjectId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPrimaryProvider]
 * @param {ActionParam.PrimitiveType<"timestamp">} linkedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} providerName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface linkAuthProvider extends ActionDefinition<linkAuthProvider.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'linkAuthProvider';
    description: 'Establishes a new federated identity provider link for an existing account.';
    displayName: 'Link Auth Provider';
    modifiedEntities: {
      AuthProviderLink: {
        created: true;
        modified: false;
      };
    };
    parameters: linkAuthProvider.ParamsDefinition;
    rid: 'ri.action.link-auth-provider';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'link-auth-provider';

    signatures: linkAuthProvider.Signatures;
  };
  apiName: 'linkAuthProvider';
  type: 'action';
  unsanitizedApiName: 'link-auth-provider';
  osdkMetadata: typeof $osdkMetadata;
}

export const linkAuthProvider: linkAuthProvider = {
  apiName: 'linkAuthProvider',
  type: 'action',
  unsanitizedApiName: 'link-auth-provider',
  osdkMetadata: $osdkMetadata,
};
