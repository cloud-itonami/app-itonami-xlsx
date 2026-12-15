import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-xlsx under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWorkbookDocument = defineObject({
  apiName: "WorkbookDocument",
  displayName: "Workbook Document",
  pluralDisplayName: "Workbook Documents",
  description: "A top-level XLSX workbook artifact containing one or more sheets and metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fileName: str(),
    sheetCount: int(),
    lastModified: ts(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorksheetSheet = defineObject({
  apiName: "WorksheetSheet",
  displayName: "Worksheet Sheet",
  pluralDisplayName: "Worksheet Sheets",
  description: "An individual sheet within a workbook containing cell data and formatting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sheetName: str(),
    rowExtent: int(),
    columnExtent: int(),
    isVisible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellRecord = defineObject({
  apiName: "CellRecord",
  displayName: "Cell Record",
  pluralDisplayName: "Cell Records",
  description: "A single cell within a worksheet holding a value, formula, or comment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellReference: str(),
    rawValue: str(),
    formulaText: str(),
    computedValue: dbl(),
    hasComment: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFormulaEngineRule = defineObject({
  apiName: "FormulaEngineRule",
  displayName: "Formula Engine Rule",
  pluralDisplayName: "Formula Engine Rules",
  description: "A rule or function definition within the formula evaluation engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    functionName: str(),
    arity: int(),
    isNative: bool(),
    lastEvaluated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOoxmlArtifact = defineObject({
  apiName: "OoxmlArtifact",
  displayName: "OOXML Artifact",
  pluralDisplayName: "OOXML Artifacts",
  description: "An Open Office XML package artifact parsed from the XLSX binary structure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partName: str(),
    contentType: str(),
    byteSize: int(),
    parseTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditorSession = defineObject({
  apiName: "EditorSession",
  displayName: "Editor Session",
  pluralDisplayName: "Editor Sessions",
  description: "A user editing session tracking state, selection, and clipboard operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionToken: str(),
    activeCellRange: str(),
    clipboardPayload: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkbookContainsSheet = defineLink({
  apiName: "workbookContainsSheet",
  one: {
    object: objWorkbookDocument,
    metadata: {
      apiName: "parentWorkbook",
      displayName: "parentWorkbook",
      pluralDisplayName: "parentWorkbook",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorksheetSheet,
    metadata: {
      apiName: "childSheets",
      displayName: "childSheets",
      pluralDisplayName: "childSheets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSheetContainsCell = defineLink({
  apiName: "sheetContainsCell",
  one: {
    object: objWorksheetSheet,
    metadata: {
      apiName: "parentSheet",
      displayName: "parentSheet",
      pluralDisplayName: "parentSheet",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellRecord,
    metadata: {
      apiName: "childCells",
      displayName: "childCells",
      pluralDisplayName: "childCells",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellReferencesFormula = defineLink({
  apiName: "cellReferencesFormula",
  one: {
    object: objCellRecord,
    metadata: {
      apiName: "referencingCell",
      displayName: "referencingCell",
      pluralDisplayName: "referencingCell",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormulaEngineRule,
    metadata: {
      apiName: "referencedRules",
      displayName: "referencedRules",
      pluralDisplayName: "referencedRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkbookParsedAsOoxml = defineLink({
  apiName: "workbookParsedAsOoxml",
  one: {
    object: objWorkbookDocument,
    metadata: {
      apiName: "parentWorkbookViaWorkbookParsedAsOoxml",
      displayName: "parentWorkbookViaWorkbookParsedAsOoxml",
      pluralDisplayName: "parentWorkbookViaWorkbookParsedAsOoxml",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOoxmlArtifact,
    metadata: {
      apiName: "parsedParts",
      displayName: "parsedParts",
      pluralDisplayName: "parsedParts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionEditsWorkbook = defineLink({
  apiName: "sessionEditsWorkbook",
  one: {
    object: objEditorSession,
    metadata: {
      apiName: "editingSession",
      displayName: "editingSession",
      pluralDisplayName: "editingSession",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkbookDocument,
    metadata: {
      apiName: "editedWorkbooks",
      displayName: "editedWorkbooks",
      pluralDisplayName: "editedWorkbooks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateWorkbookDocument = defineCreateObjectAction({
  objectType: objWorkbookDocument,
  apiName: "create-workbook-document",
  displayName: "Create Workbook Document",
  description: "Instantiate a new workbook document from an uploaded XLSX file or blank template.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fileName: reqStr(),
    sheetCount: reqInt(),
    lastModified: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCellValue = defineCreateObjectAction({
  objectType: objCellRecord,
  apiName: "update-cell-value",
  displayName: "Update Cell Value",
  description: "Set or modify the raw value or formula of a specific cell record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellReference: reqStr(),
    rawValue: reqStr(),
    formulaText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateFormulaRule = defineCreateObjectAction({
  objectType: objFormulaEngineRule,
  apiName: "evaluate-formula-rule",
  displayName: "Evaluate Formula Rule",
  description: "Trigger re-evaluation of a formula engine rule and propagate computed values.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    functionName: reqStr(),
    arity: reqInt(),
    isNative: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionParseOoxmlArtifact = defineCreateObjectAction({
  objectType: objOoxmlArtifact,
  apiName: "parse-ooxml-artifact",
  displayName: "Parse OOXML Artifact",
  description: "Run the OOXML parser on a workbook part to extract structured metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    partName: reqStr(),
    contentType: reqStr(),
    byteSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateEditorSession = defineCreateObjectAction({
  objectType: objEditorSession,
  apiName: "activate-editor-session",
  displayName: "Activate Editor Session",
  description: "Open or resume an editing session bound to a workbook document.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionToken: reqStr(),
    activeCellRange: reqStr(),
    clipboardPayload: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
