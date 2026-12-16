import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWorkbookDocument = defineObject({
  apiName: "WorkbookDocument",
  displayName: "Workbook Document",
  pluralDisplayName: "Workbook Documents",
  description: "A top-level XLSX workbook artifact managed by the Itonami editor, containing one or more worksheets and governed by validation and execution-mode policies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentName: str(),
    sheetCount: int(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorksheetSheet = defineObject({
  apiName: "WorksheetSheet",
  displayName: "Worksheet Sheet",
  pluralDisplayName: "Worksheet Sheets",
  description: "An individual sheet within a WorkbookDocument, holding cell records and participating in formula evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sheetName: str(),
    sheetIndex: int(),
    isVisible: bool(),
    cellCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellRecord = defineObject({
  apiName: "CellRecord",
  displayName: "Cell Record",
  pluralDisplayName: "Cell Records",
  description: "A single cell within a WorksheetSheet, storing its value, type, formatting, and formula reference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellReference: str(),
    rowIndex: int(),
    columnIndex: int(),
    cellValue: str(),
    numericValue: dbl(),
    hasFormula: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFormulaEngineRule = defineObject({
  apiName: "FormulaEngineRule",
  displayName: "Formula Engine Rule",
  pluralDisplayName: "Formula Engine Rules",
  description: "A rule governing formula evaluation within the Itonami formula engine, defining allowed functions, coercion policies, and error handling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    allowedFunctions: str(),
    coercionEnabled: bool(),
    errorThreshold: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOoxmlArtifact = defineObject({
  apiName: "OoxmlArtifact",
  displayName: "OOXML Artifact",
  pluralDisplayName: "OOXML Artifacts",
  description: "A parsed OOXML (Office Open XML) artifact produced during XLSX import or export, containing structural metadata about the source file.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceFilename: str(),
    fileSizeBytes: int(),
    parseStatus: str(),
    sharedStringsCount: int(),
    parsedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditorSession = defineObject({
  apiName: "EditorSession",
  displayName: "Editor Session",
  pluralDisplayName: "Editor Sessions",
  description: "An active editing session bound to a WorkbookDocument, tracking user interaction state, clipboard operations, and undo/redo history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionToken: str(),
    activeCellReference: str(),
    selectionRange: str(),
    clipboardActive: bool(),
    undoDepth: int(),
    startedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkbookContainsSheet = defineLink({
  apiName: "workbookContainsSheet",
  one: {
    object: objWorkbookDocument,
    metadata: {
      apiName: "sheetRecords",
      displayName: "sheetRecords",
      pluralDisplayName: "sheetRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorksheetSheet,
    metadata: {
      apiName: "parentWorkbook",
      displayName: "parentWorkbook",
      pluralDisplayName: "parentWorkbook",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSheetHoldsCell = defineLink({
  apiName: "sheetHoldsCell",
  one: {
    object: objWorksheetSheet,
    metadata: {
      apiName: "cellRecords",
      displayName: "cellRecords",
      pluralDisplayName: "cellRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellRecord,
    metadata: {
      apiName: "parentSheet",
      displayName: "parentSheet",
      pluralDisplayName: "parentSheet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellReferencesRule = defineLink({
  apiName: "cellReferencesRule",
  one: {
    object: objCellRecord,
    metadata: {
      apiName: "appliedRules",
      displayName: "appliedRules",
      pluralDisplayName: "appliedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormulaEngineRule,
    metadata: {
      apiName: "referencingCell",
      displayName: "referencingCell",
      pluralDisplayName: "referencingCell",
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
      apiName: "editedWorkbooks",
      displayName: "editedWorkbooks",
      pluralDisplayName: "editedWorkbooks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkbookDocument,
    metadata: {
      apiName: "activeSessions",
      displayName: "activeSessions",
      pluralDisplayName: "activeSessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactYieldsWorkbook = defineLink({
  apiName: "artifactYieldsWorkbook",
  one: {
    object: objOoxmlArtifact,
    metadata: {
      apiName: "producedWorkbooks",
      displayName: "producedWorkbooks",
      pluralDisplayName: "producedWorkbooks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkbookDocument,
    metadata: {
      apiName: "sourceArtifact",
      displayName: "sourceArtifact",
      pluralDisplayName: "sourceArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiXlsxOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiXlsxOntologyGovernedRecords",
      displayName: "itonamiXlsxOntologyGovernedRecords",
      pluralDisplayName: "itonamiXlsxOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkbookDocument,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiXlsxOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiXlsxOntologyDomainItems",
      displayName: "itonamiXlsxOntologyDomainItems",
      pluralDisplayName: "itonamiXlsxOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkbookDocument,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateWorkbookDocument = defineCreateObjectAction({
  objectType: objWorkbookDocument,
  apiName: "create-workbook-document",
  displayName: "Create Workbook Document",
  description: "Creates a new WorkbookDocument with default validation digest and VALIDATE_ONLY execution mode, optionally seeding initial worksheets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentName: reqStr(),
    sheetCount: reqInt(),
    statusLabel: reqStr(),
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
  description: "Updates the cellValue, numericValue, and formulaText of a CellRecord, triggering formula re-evaluation if the cell has a formula.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellReference: reqStr(),
    rowIndex: reqInt(),
    columnIndex: reqInt(),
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
  description: "Parses an uploaded XLSX file into an OoxmlArtifact, extracting shared strings, sheet structure, and cell data for downstream workbook creation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFilename: reqStr(),
    fileSizeBytes: reqInt(),
    parseStatus: reqStr(),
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
  description: "Runs the formula engine against a FormulaEngineRule to validate or execute formula expressions across linked CellRecords.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    allowedFunctions: reqStr(),
    coercionEnabled: reqBool(),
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
  description: "Creates or reactivates an EditorSession bound to a WorkbookDocument, initializing clipboard state and undo/redo history.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionToken: reqStr(),
    activeCellReference: reqStr(),
    selectionRange: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
