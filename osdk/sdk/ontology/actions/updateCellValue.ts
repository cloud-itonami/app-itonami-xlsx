import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateCellValue {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cellReference: {
      displayName: 'CellReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellValue: {
      displayName: 'CellValue';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    columnIndex: {
      displayName: 'ColumnIndex';
      multiplicity: false;
      nullable: false;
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
    hasFormula: {
      displayName: 'HasFormula';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    numericValue: {
      displayName: 'NumericValue';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rowIndex: {
      displayName: 'RowIndex';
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
   * Updates the cellValue, numericValue, and formulaText of a CellRecord, triggering formula re-evaluation if the cell has a formula.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cellReference: ActionParam.PrimitiveType<'string'>;

    readonly cellValue?: ActionParam.PrimitiveType<'string'> | null;

    readonly columnIndex: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasFormula?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly numericValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rowIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the cellValue, numericValue, and formulaText of a CellRecord, triggering formula re-evaluation if the cell has a formula.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateCellValue.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateCellValue.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the cellValue, numericValue, and formulaText of a CellRecord, triggering formula re-evaluation if the cell has a formula.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} cellReference
 * @param {ActionParam.PrimitiveType<"string">} [cellValue]
 * @param {ActionParam.PrimitiveType<"integer">} columnIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasFormula]
 * @param {ActionParam.PrimitiveType<"double">} [numericValue]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} rowIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateCellValue extends ActionDefinition<updateCellValue.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateCellValue';
    description: 'Updates the cellValue, numericValue, and formulaText of a CellRecord, triggering formula re-evaluation if the cell has a formula.';
    displayName: 'Update Cell Value';
    modifiedEntities: {
      CellRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateCellValue.ParamsDefinition;
    rid: 'ri.action.update-cell-value';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-cell-value';

    signatures: updateCellValue.Signatures;
  };
  apiName: 'updateCellValue';
  type: 'action';
  unsanitizedApiName: 'update-cell-value';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateCellValue: updateCellValue = {
  apiName: 'updateCellValue',
  type: 'action',
  unsanitizedApiName: 'update-cell-value',
  osdkMetadata: $osdkMetadata,
};
