import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateEditorSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeCellRange: {
      displayName: 'ActiveCellRange';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    clipboardPayload: {
      displayName: 'ClipboardPayload';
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
    sessionToken: {
      displayName: 'SessionToken';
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
   * Open or resume an editing session bound to a workbook document.
   */
  export interface Params {
    readonly activeCellRange: ActionParam.PrimitiveType<'string'>;

    readonly clipboardPayload: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionToken: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Open or resume an editing session bound to a workbook document.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateEditorSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateEditorSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Open or resume an editing session bound to a workbook document.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} activeCellRange
 * @param {ActionParam.PrimitiveType<"string">} clipboardPayload
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} sessionToken
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateEditorSession extends ActionDefinition<activateEditorSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateEditorSession';
    description: 'Open or resume an editing session bound to a workbook document.';
    displayName: 'Activate Editor Session';
    modifiedEntities: {
      EditorSession: {
        created: true;
        modified: false;
      };
    };
    parameters: activateEditorSession.ParamsDefinition;
    rid: 'ri.action.activate-editor-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-editor-session';

    signatures: activateEditorSession.Signatures;
  };
  apiName: 'activateEditorSession';
  type: 'action';
  unsanitizedApiName: 'activate-editor-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateEditorSession: activateEditorSession = {
  apiName: 'activateEditorSession',
  type: 'action',
  unsanitizedApiName: 'activate-editor-session',
  osdkMetadata: $osdkMetadata,
};
