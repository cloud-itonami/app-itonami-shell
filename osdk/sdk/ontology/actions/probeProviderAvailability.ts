import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace probeProviderAvailability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authMethod: {
      displayName: 'AuthMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    availabilityScore: {
      displayName: 'AvailabilityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    endpointUrl: {
      displayName: 'EndpointUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    providerName: {
      displayName: 'ProviderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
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
   * Sends a health-check request to the provider endpoint and updates the availabilityScore.
   */
  export interface Params {
    readonly authMethod: ActionParam.PrimitiveType<'string'>;

    readonly availabilityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointUrl: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly providerName: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sends a health-check request to the provider endpoint and updates the availabilityScore.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: probeProviderAvailability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<probeProviderAvailability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sends a health-check request to the provider endpoint and updates the availabilityScore.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authMethod
 * @param {ActionParam.PrimitiveType<"double">} [availabilityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointUrl
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} providerName
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface probeProviderAvailability extends ActionDefinition<probeProviderAvailability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'probeProviderAvailability';
    description: 'Sends a health-check request to the provider endpoint and updates the availabilityScore.';
    displayName: 'Probe Provider Availability';
    modifiedEntities: {
      ProviderCatalog: {
        created: true;
        modified: false;
      };
    };
    parameters: probeProviderAvailability.ParamsDefinition;
    rid: 'ri.action.probe-provider-availability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'probe-provider-availability';

    signatures: probeProviderAvailability.Signatures;
  };
  apiName: 'probeProviderAvailability';
  type: 'action';
  unsanitizedApiName: 'probe-provider-availability';
  osdkMetadata: typeof $osdkMetadata;
}

export const probeProviderAvailability: probeProviderAvailability = {
  apiName: 'probeProviderAvailability',
  type: 'action',
  unsanitizedApiName: 'probe-provider-availability',
  osdkMetadata: $osdkMetadata,
};
