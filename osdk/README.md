<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-xlsx — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-xlsx-v1`
- **Display Name**: Itonami XLSX Workbook Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiXlsxOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiXlsxOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `WorkbookDocument` (PK: `entityId`) — A top-level XLSX workbook artifact managed by the Itonami editor, containing one or more worksheets and governed by validation and execution-mode policies.
- `WorksheetSheet` (PK: `entityId`) — An individual sheet within a WorkbookDocument, holding cell records and participating in formula evaluation.
- `CellRecord` (PK: `entityId`) — A single cell within a WorksheetSheet, storing its value, type, formatting, and formula reference.
- `FormulaEngineRule` (PK: `entityId`) — A rule governing formula evaluation within the Itonami formula engine, defining allowed functions, coercion policies, and error handling.
- `OoxmlArtifact` (PK: `entityId`) — A parsed OOXML (Office Open XML) artifact produced during XLSX import or export, containing structural metadata about the source file.
- `EditorSession` (PK: `entityId`) — An active editing session bound to a WorkbookDocument, tracking user interaction state, clipboard operations, and undo/redo history.
