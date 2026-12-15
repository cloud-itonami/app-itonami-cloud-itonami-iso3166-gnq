import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace catalogCultureEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogedAt: {
      displayName: 'CatalogedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    category: {
      displayName: 'Category';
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
    isProtected: {
      displayName: 'IsProtected';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nameLocal: {
      displayName: 'NameLocal';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nameRomaji: {
      displayName: 'NameRomaji';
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
   * Adds a new country-level regional-culture catalog entry (dish, beverage, craft, festival, or heritage site) for Equatorial Guinea.
   */
  export interface Params {
    readonly catalogedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProtected?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nameLocal: ActionParam.PrimitiveType<'string'>;

    readonly nameRomaji: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new country-level regional-culture catalog entry (dish, beverage, craft, festival, or heritage site) for Equatorial Guinea.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: catalogCultureEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<catalogCultureEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new country-level regional-culture catalog entry (dish, beverage, craft, festival, or heritage site) for Equatorial Guinea.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [catalogedAt]
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProtected]
 * @param {ActionParam.PrimitiveType<"string">} nameLocal
 * @param {ActionParam.PrimitiveType<"string">} nameRomaji
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface catalogCultureEntry extends ActionDefinition<catalogCultureEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogCultureEntry';
    description: 'Adds a new country-level regional-culture catalog entry (dish, beverage, craft, festival, or heritage site) for Equatorial Guinea.';
    displayName: 'Catalog Culture Entry';
    modifiedEntities: {
      CultureCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: catalogCultureEntry.ParamsDefinition;
    rid: 'ri.action.catalog-culture-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'catalog-culture-entry';

    signatures: catalogCultureEntry.Signatures;
  };
  apiName: 'catalogCultureEntry';
  type: 'action';
  unsanitizedApiName: 'catalog-culture-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const catalogCultureEntry: catalogCultureEntry = {
  apiName: 'catalogCultureEntry',
  type: 'action',
  unsanitizedApiName: 'catalog-culture-entry',
  osdkMetadata: $osdkMetadata,
};
