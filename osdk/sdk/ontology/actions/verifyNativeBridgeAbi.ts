import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyNativeBridgeAbi {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    abiVersion: {
      displayName: 'AbiVersion';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    bridgeLanguage: {
      displayName: 'BridgeLanguage';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastVerified: {
      displayName: 'LastVerified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    platform: {
      displayName: 'Platform';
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
   * Runs the plugin ABI smoke test against the specified native host bridge and updates the lastVerified timestamp.
   */
  export interface Params {
    readonly abiVersion: ActionParam.PrimitiveType<'integer'>;

    readonly bridgeLanguage: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastVerified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly platform: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the plugin ABI smoke test against the specified native host bridge and updates the lastVerified timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyNativeBridgeAbi.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyNativeBridgeAbi.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the plugin ABI smoke test against the specified native host bridge and updates the lastVerified timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} abiVersion
 * @param {ActionParam.PrimitiveType<"string">} bridgeLanguage
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerified]
 * @param {ActionParam.PrimitiveType<"string">} platform
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyNativeBridgeAbi extends ActionDefinition<verifyNativeBridgeAbi.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyNativeBridgeAbi';
    description: 'Runs the plugin ABI smoke test against the specified native host bridge and updates the lastVerified timestamp.';
    displayName: 'Verify Native Bridge ABI';
    modifiedEntities: {
      NativeHostBridge: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyNativeBridgeAbi.ParamsDefinition;
    rid: 'ri.action.verify-native-bridge-abi';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-native-bridge-abi';

    signatures: verifyNativeBridgeAbi.Signatures;
  };
  apiName: 'verifyNativeBridgeAbi';
  type: 'action';
  unsanitizedApiName: 'verify-native-bridge-abi';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyNativeBridgeAbi: verifyNativeBridgeAbi = {
  apiName: 'verifyNativeBridgeAbi',
  type: 'action',
  unsanitizedApiName: 'verify-native-bridge-abi',
  osdkMetadata: $osdkMetadata,
};
