import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace parseOoxmlArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    fileSizeBytes: {
      displayName: 'FileSizeBytes';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    parsedAt: {
      displayName: 'ParsedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    parseStatus: {
      displayName: 'ParseStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sharedStringsCount: {
      displayName: 'SharedStringsCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sourceFilename: {
      displayName: 'SourceFilename';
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
   * Parses an uploaded XLSX file into an OoxmlArtifact, extracting shared strings, sheet structure, and cell data for downstream workbook creation.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fileSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly parsedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly parseStatus: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sharedStringsCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sourceFilename: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Parses an uploaded XLSX file into an OoxmlArtifact, extracting shared strings, sheet structure, and cell data for downstream workbook creation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: parseOoxmlArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<parseOoxmlArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Parses an uploaded XLSX file into an OoxmlArtifact, extracting shared strings, sheet structure, and cell data for downstream workbook creation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} fileSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [parsedAt]
 * @param {ActionParam.PrimitiveType<"string">} parseStatus
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [sharedStringsCount]
 * @param {ActionParam.PrimitiveType<"string">} sourceFilename
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface parseOoxmlArtifact extends ActionDefinition<parseOoxmlArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'parseOoxmlArtifact';
    description: 'Parses an uploaded XLSX file into an OoxmlArtifact, extracting shared strings, sheet structure, and cell data for downstream workbook creation.';
    displayName: 'Parse OOXML Artifact';
    modifiedEntities: {
      OoxmlArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: parseOoxmlArtifact.ParamsDefinition;
    rid: 'ri.action.parse-ooxml-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'parse-ooxml-artifact';

    signatures: parseOoxmlArtifact.Signatures;
  };
  apiName: 'parseOoxmlArtifact';
  type: 'action';
  unsanitizedApiName: 'parse-ooxml-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const parseOoxmlArtifact: parseOoxmlArtifact = {
  apiName: 'parseOoxmlArtifact',
  type: 'action',
  unsanitizedApiName: 'parse-ooxml-artifact',
  osdkMetadata: $osdkMetadata,
};
