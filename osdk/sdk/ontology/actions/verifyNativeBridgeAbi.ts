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
    bridgeMode: {
      displayName: 'BridgeMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isConnected: {
      displayName: 'IsConnected';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastHeartbeatAt: {
      displayName: 'LastHeartbeatAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    latencyMs: {
      displayName: 'LatencyMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    processId: {
      displayName: 'ProcessId';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Runs the plugin ABI smoke test suite against the active native host bridge and records pass/fail status and latency metrics.
   */
  export interface Params {
    readonly bridgeMode: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConnected: ActionParam.PrimitiveType<'boolean'>;

    readonly lastHeartbeatAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly latencyMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly processId: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the plugin ABI smoke test suite against the active native host bridge and records pass/fail status and latency metrics.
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
 * Runs the plugin ABI smoke test suite against the active native host bridge and records pass/fail status and latency metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bridgeMode
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isConnected
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeatAt]
 * @param {ActionParam.PrimitiveType<"double">} [latencyMs]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} processId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyNativeBridgeAbi extends ActionDefinition<verifyNativeBridgeAbi.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyNativeBridgeAbi';
    description: 'Runs the plugin ABI smoke test suite against the active native host bridge and records pass/fail status and latency metrics.';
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
