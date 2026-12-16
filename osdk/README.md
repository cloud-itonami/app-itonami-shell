<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shell — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shell-v1`
- **Display Name**: Kotoba Shell Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kotobaShellOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kotobaShellOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `HostContract` (PK: `entityId`) — A platform-specific native-host contract defining the ABI surface between the Kotoba guest runtime and a native OS host (macOS, iOS, Android, Windows).
- `NativeHostBridge` (PK: `entityId`) — The Tauri-like native-host bridge process that mediates communication between the Kotoba WASM guest and platform-native APIs.
- `OperatorLauncher` (PK: `entityId`) — A Kotoba operator entry point that compiles and instantiates a guest program via the kotoba compile + instantiateKotoba path.
- `ProviderCatalog` (PK: `entityId`) — A self-hosted catalog of AI and service providers available to the Kotoba shell runtime, including availability and configuration metadata.
- `SidecarProcess` (PK: `entityId`) — A spawned sidecar process managed by the shell runtime, used for platform-specific tasks such as calendar access, keychain operations, or webview hosting.
- `TamakiObserver` (PK: `entityId`) — The Tamaki observer application that provides web-based monitoring of Kotoba shell runtime state, events, and operator activity.
