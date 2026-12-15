export const REPO_FULL_NAME = "cloud-itonami/app-itonami-xlsx" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-xlsx-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamixlsxspreadsheet" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiXlsx" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami XLSX Spreadsheet Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for a WASM-backed XLSX spreadsheet editor with formula engine, OOXML parsing, and Svelte-based grid rendering." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-xlsx-spreadsheet-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkbookDocument": "entityId",
  "WorksheetSheet": "entityId",
  "CellRecord": "entityId",
  "FormulaEngineRule": "entityId",
  "OoxmlArtifact": "entityId",
  "EditorSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-workbook-document": {
    "objectType": "WorkbookDocument",
    "primaryKey": "entityId"
  },
  "update-cell-value": {
    "objectType": "CellRecord",
    "primaryKey": "entityId"
  },
  "evaluate-formula-rule": {
    "objectType": "FormulaEngineRule",
    "primaryKey": "entityId"
  },
  "parse-ooxml-artifact": {
    "objectType": "OoxmlArtifact",
    "primaryKey": "entityId"
  },
  "activate-editor-session": {
    "objectType": "EditorSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
