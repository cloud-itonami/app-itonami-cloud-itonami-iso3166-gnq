import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerStatuteProvision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    articleNumber: {
      displayName: 'ArticleNumber';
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
    effectiveFrom: {
      displayName: 'EffectiveFrom';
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
    isDirectlyApplicable: {
      displayName: 'IsDirectlyApplicable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceInstrument: {
      displayName: 'SourceInstrument';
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
   * Registers a new legal provision from OHADA AUSCGIE or other applicable statute into the statute catalog.
   */
  export interface Params {
    readonly articleNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDirectlyApplicable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceInstrument: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new legal provision from OHADA AUSCGIE or other applicable statute into the statute catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerStatuteProvision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerStatuteProvision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new legal provision from OHADA AUSCGIE or other applicable statute into the statute catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} articleNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveFrom
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDirectlyApplicable]
 * @param {ActionParam.PrimitiveType<"string">} sourceInstrument
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerStatuteProvision extends ActionDefinition<registerStatuteProvision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerStatuteProvision';
    description: 'Registers a new legal provision from OHADA AUSCGIE or other applicable statute into the statute catalog.';
    displayName: 'Register Statute Provision';
    modifiedEntities: {
      StatuteProvision: {
        created: true;
        modified: false;
      };
    };
    parameters: registerStatuteProvision.ParamsDefinition;
    rid: 'ri.action.register-statute-provision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-statute-provision';

    signatures: registerStatuteProvision.Signatures;
  };
  apiName: 'registerStatuteProvision';
  type: 'action';
  unsanitizedApiName: 'register-statute-provision';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerStatuteProvision: registerStatuteProvision = {
  apiName: 'registerStatuteProvision',
  type: 'action',
  unsanitizedApiName: 'register-statute-provision',
  osdkMetadata: $osdkMetadata,
};
