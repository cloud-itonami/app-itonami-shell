export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shell" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shell-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kotobashelladapter" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShell" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotoba Shell Adapter Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Kotoba shell adapter covering native-host bridges, operator launchers, provider catalogs, and cross-platform host contracts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kotoba-shell-adapter-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "NativeHostBridge": "entityId",
  "OperatorLauncher": "entityId",
  "ProviderCatalog": "entityId",
  "HostContract": "entityId",
  "TamakiObserver": "entityId",
  "SidecarProcess": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-native-bridge-abi": {
    "objectType": "NativeHostBridge",
    "primaryKey": "entityId"
  },
  "compile-operator-launcher": {
    "objectType": "OperatorLauncher",
    "primaryKey": "entityId"
  },
  "probe-provider-availability": {
    "objectType": "ProviderCatalog",
    "primaryKey": "entityId"
  },
  "spawn-sidecar-process": {
    "objectType": "SidecarProcess",
    "primaryKey": "entityId"
  },
  "connect-tamaki-observer": {
    "objectType": "TamakiObserver",
    "primaryKey": "entityId"
  },
  "enforce-host-contract": {
    "objectType": "HostContract",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
