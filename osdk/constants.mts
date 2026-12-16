export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shell" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shell-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kotobashellontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShell" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotoba Shell Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Kotoba shell adapter covering native-host bridges, operator launchers, provider catalogs, sidecar processes, and the Tamaki observer application." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kotobaShellOntologyToRepositoryAnchor",
    "fromObject": "HostContract",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kotobaShellOntologyToCanonicalParent",
    "fromObject": "HostContract",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/kotoba-shell-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HostContract": "entityId",
  "NativeHostBridge": "entityId",
  "OperatorLauncher": "entityId",
  "ProviderCatalog": "entityId",
  "SidecarProcess": "entityId",
  "TamakiObserver": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "enforce-host-contract": {
    "objectType": "HostContract",
    "primaryKey": "entityId"
  },
  "spawn-sidecar-process": {
    "objectType": "SidecarProcess",
    "primaryKey": "entityId"
  },
  "probe-provider-availability": {
    "objectType": "ProviderCatalog",
    "primaryKey": "entityId"
  },
  "connect-tamaki-observer": {
    "objectType": "TamakiObserver",
    "primaryKey": "entityId"
  },
  "verify-native-bridge-abi": {
    "objectType": "NativeHostBridge",
    "primaryKey": "entityId"
  },
  "compile-operator-launcher": {
    "objectType": "OperatorLauncher",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
