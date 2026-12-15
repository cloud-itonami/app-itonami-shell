import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace spawnSidecarProcess {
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
    exitCode: {
      displayName: 'ExitCode';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRunning: {
      displayName: 'IsRunning';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    processCommand: {
      displayName: 'ProcessCommand';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runtimeKind: {
      displayName: 'RuntimeKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    spawnedAt: {
      displayName: 'SpawnedAt';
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
   * Spawns a new sidecar child process with the given command and runtime kind, setting isRunning to true.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exitCode: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRunning?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly processCommand: ActionParam.PrimitiveType<'string'>;

    readonly runtimeKind: ActionParam.PrimitiveType<'string'>;

    readonly spawnedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Spawns a new sidecar child process with the given command and runtime kind, setting isRunning to true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: spawnSidecarProcess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<spawnSidecarProcess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Spawns a new sidecar child process with the given command and runtime kind, setting isRunning to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} exitCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRunning]
 * @param {ActionParam.PrimitiveType<"string">} processCommand
 * @param {ActionParam.PrimitiveType<"string">} runtimeKind
 * @param {ActionParam.PrimitiveType<"timestamp">} [spawnedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface spawnSidecarProcess extends ActionDefinition<spawnSidecarProcess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'spawnSidecarProcess';
    description: 'Spawns a new sidecar child process with the given command and runtime kind, setting isRunning to true.';
    displayName: 'Spawn Sidecar Process';
    modifiedEntities: {
      SidecarProcess: {
        created: true;
        modified: false;
      };
    };
    parameters: spawnSidecarProcess.ParamsDefinition;
    rid: 'ri.action.spawn-sidecar-process';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'spawn-sidecar-process';

    signatures: spawnSidecarProcess.Signatures;
  };
  apiName: 'spawnSidecarProcess';
  type: 'action';
  unsanitizedApiName: 'spawn-sidecar-process';
  osdkMetadata: typeof $osdkMetadata;
}

export const spawnSidecarProcess: spawnSidecarProcess = {
  apiName: 'spawnSidecarProcess',
  type: 'action',
  unsanitizedApiName: 'spawn-sidecar-process',
  osdkMetadata: $osdkMetadata,
};
