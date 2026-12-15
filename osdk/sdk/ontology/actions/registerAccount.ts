import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAccount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountHandle: {
      displayName: 'AccountHandle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    enrollmentTimestamp: {
      displayName: 'EnrollmentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMultiFactorEnabled: {
      displayName: 'IsMultiFactorEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastActivityTimestamp: {
      displayName: 'LastActivityTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lifecycleState: {
      displayName: 'LifecycleState';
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
   * Creates a new ItonamiAccount record during enrolment at itonami.cloud/signin/.
   */
  export interface Params {
    readonly accountHandle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrollmentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMultiFactorEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastActivityTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lifecycleState: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new ItonamiAccount record during enrolment at itonami.cloud/signin/.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAccount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAccount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new ItonamiAccount record during enrolment at itonami.cloud/signin/.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accountHandle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enrollmentTimestamp
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMultiFactorEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastActivityTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} lifecycleState
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAccount extends ActionDefinition<registerAccount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAccount';
    description: 'Creates a new ItonamiAccount record during enrolment at itonami.cloud/signin/.';
    displayName: 'Register Account';
    modifiedEntities: {
      ItonamiAccount: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAccount.ParamsDefinition;
    rid: 'ri.action.register-account';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-account';

    signatures: registerAccount.Signatures;
  };
  apiName: 'registerAccount';
  type: 'action';
  unsanitizedApiName: 'register-account';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAccount: registerAccount = {
  apiName: 'registerAccount',
  type: 'action',
  unsanitizedApiName: 'register-account',
  osdkMetadata: $osdkMetadata,
};
