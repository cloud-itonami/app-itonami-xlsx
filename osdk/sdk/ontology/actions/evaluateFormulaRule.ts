import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateFormulaRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arity: {
      displayName: 'Arity';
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
    functionName: {
      displayName: 'FunctionName';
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
    isNative: {
      displayName: 'IsNative';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastEvaluated: {
      displayName: 'LastEvaluated';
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
   * Trigger re-evaluation of a formula engine rule and propagate computed values.
   */
  export interface Params {
    readonly arity: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly functionName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isNative: ActionParam.PrimitiveType<'boolean'>;

    readonly lastEvaluated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger re-evaluation of a formula engine rule and propagate computed values.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateFormulaRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateFormulaRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger re-evaluation of a formula engine rule and propagate computed values.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} arity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} functionName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isNative
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateFormulaRule extends ActionDefinition<evaluateFormulaRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateFormulaRule';
    description: 'Trigger re-evaluation of a formula engine rule and propagate computed values.';
    displayName: 'Evaluate Formula Rule';
    modifiedEntities: {
      FormulaEngineRule: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateFormulaRule.ParamsDefinition;
    rid: 'ri.action.evaluate-formula-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-formula-rule';

    signatures: evaluateFormulaRule.Signatures;
  };
  apiName: 'evaluateFormulaRule';
  type: 'action';
  unsanitizedApiName: 'evaluate-formula-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateFormulaRule: evaluateFormulaRule = {
  apiName: 'evaluateFormulaRule',
  type: 'action',
  unsanitizedApiName: 'evaluate-formula-rule',
  osdkMetadata: $osdkMetadata,
};
