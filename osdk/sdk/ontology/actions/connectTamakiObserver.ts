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
    buildTarget: {
      displayName: 'BuildTarget';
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
    eventBufferDepth: {
      displayName: 'EventBufferDepth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
      nullable: false;
      type: 'boolean';
    };
    lastEventAt: {
      displayName: 'LastEventAt';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Establishes a streaming connection between the native host bridge and the Tamaki observer web application for real-time event monitoring.
   */
  export interface Params {
    readonly buildTarget: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventBufferDepth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEventAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly observerUrl: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Establishes a streaming connection between the native host bridge and the Tamaki observer web application for real-time event monitoring.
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
 * Establishes a streaming connection between the native host bridge and the Tamaki observer web application for real-time event monitoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildTarget
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [eventBufferDepth]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEventAt]
 * @param {ActionParam.PrimitiveType<"string">} observerUrl
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface connectTamakiObserver extends ActionDefinition<connectTamakiObserver.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'connectTamakiObserver';
    description: 'Establishes a streaming connection between the native host bridge and the Tamaki observer web application for real-time event monitoring.';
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
