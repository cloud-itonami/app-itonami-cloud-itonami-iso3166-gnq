import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validatePaidInCapitalFloor {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    legalForm: {
      displayName: 'LegalForm';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    paidInCapitalXaf: {
      displayName: 'PaidInCapitalXaf';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    registryReference: {
      displayName: 'RegistryReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Executes the flagship governor check: validates that the SARL paid-in capital meets the XAF 1,000,000 minimum floor documented by World Bank Doing Business 2020.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legalForm: ActionParam.PrimitiveType<'string'>;

    readonly paidInCapitalXaf: ActionParam.PrimitiveType<'double'>;

    readonly registryReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the flagship governor check: validates that the SARL paid-in capital meets the XAF 1,000,000 minimum floor documented by World Bank Doing Business 2020.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validatePaidInCapitalFloor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validatePaidInCapitalFloor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the flagship governor check: validates that the SARL paid-in capital meets the XAF 1,000,000 minimum floor documented by World Bank Doing Business 2020.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"string">} legalForm
 * @param {ActionParam.PrimitiveType<"double">} paidInCapitalXaf
 * @param {ActionParam.PrimitiveType<"string">} [registryReference]
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validatePaidInCapitalFloor extends ActionDefinition<validatePaidInCapitalFloor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validatePaidInCapitalFloor';
    description: 'Executes the flagship governor check: validates that the SARL paid-in capital meets the XAF 1,000,000 minimum floor documented by World Bank Doing Business 2020.';
    displayName: 'Validate Paid-In Capital Floor';
    modifiedEntities: {
      RegistrationDossier: {
        created: true;
        modified: false;
      };
    };
    parameters: validatePaidInCapitalFloor.ParamsDefinition;
    rid: 'ri.action.validate-paid-in-capital-floor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-paid-in-capital-floor';

    signatures: validatePaidInCapitalFloor.Signatures;
  };
  apiName: 'validatePaidInCapitalFloor';
  type: 'action';
  unsanitizedApiName: 'validate-paid-in-capital-floor';
  osdkMetadata: typeof $osdkMetadata;
}

export const validatePaidInCapitalFloor: validatePaidInCapitalFloor = {
  apiName: 'validatePaidInCapitalFloor',
  type: 'action',
  unsanitizedApiName: 'validate-paid-in-capital-floor',
  osdkMetadata: $osdkMetadata,
};
