import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createWorkbookDocument {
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
    fileName: {
      displayName: 'FileName';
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
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sheetCount: {
      displayName: 'SheetCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Instantiate a new workbook document from an uploaded XLSX file or blank template.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fileName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModified: ActionParam.PrimitiveType<'timestamp'>;

    readonly sheetCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Instantiate a new workbook document from an uploaded XLSX file or blank template.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createWorkbookDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createWorkbookDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Instantiate a new workbook document from an uploaded XLSX file or blank template.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fileName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLocked]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastModified
 * @param {ActionParam.PrimitiveType<"integer">} sheetCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createWorkbookDocument extends ActionDefinition<createWorkbookDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createWorkbookDocument';
    description: 'Instantiate a new workbook document from an uploaded XLSX file or blank template.';
    displayName: 'Create Workbook Document';
    modifiedEntities: {
      WorkbookDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: createWorkbookDocument.ParamsDefinition;
    rid: 'ri.action.create-workbook-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-workbook-document';

    signatures: createWorkbookDocument.Signatures;
  };
  apiName: 'createWorkbookDocument';
  type: 'action';
  unsanitizedApiName: 'create-workbook-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const createWorkbookDocument: createWorkbookDocument = {
  apiName: 'createWorkbookDocument',
  type: 'action',
  unsanitizedApiName: 'create-workbook-document',
  osdkMetadata: $osdkMetadata,
};
