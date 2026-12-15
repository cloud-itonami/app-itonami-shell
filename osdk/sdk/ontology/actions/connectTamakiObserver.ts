import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace connectTamakiObserver {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildTool: {
      displayName: 'BuildTool';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    connectedGuests: {
      displayName: 'ConnectedGuests';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    eventStreamActive: {
      displayName: 'EventStreamActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    observerUrl: {
      displayName: 'ObserverUrl';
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
   * Establishes the event stream connection for the observer and sets eventStreamActive to true.
   */
  export interface Params {
    readonly buildTool: ActionParam.PrimitiveType<'string'>;

    readonly connectedGuests?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventStreamActive: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastHeartbeat?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly observerUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Establishes the event stream connection for the observer and sets eventStreamActive to true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: connectTamakiObserver.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<connectTamakiObserver.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Establishes the event stream connection for the observer and sets eventStreamActive to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildTool
 * @param {ActionParam.PrimitiveType<"integer">} [connectedGuests]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} eventStreamActive
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeat]
 * @param {ActionParam.PrimitiveType<"string">} observerUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface connectTamakiObserver extends ActionDefinition<connectTamakiObserver.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'connectTamakiObserver';
    description: 'Establishes the event stream connection for the observer and sets eventStreamActive to true.';
    displayName: 'Connect Tamaki Observer';
    modifiedEntities: {
      TamakiObserver: {
        created: true;
        modified: false;
      };
    };
    parameters: connectTamakiObserver.ParamsDefinition;
    rid: 'ri.action.connect-tamaki-observer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'connect-tamaki-observer';

    signatures: connectTamakiObserver.Signatures;
  };
  apiName: 'connectTamakiObserver';
  type: 'action';
  unsanitizedApiName: 'connect-tamaki-observer';
  osdkMetadata: typeof $osdkMetadata;
}

export const connectTamakiObserver: connectTamakiObserver = {
  apiName: 'connectTamakiObserver',
  type: 'action',
  unsanitizedApiName: 'connect-tamaki-observer',
  osdkMetadata: $osdkMetadata,
};
