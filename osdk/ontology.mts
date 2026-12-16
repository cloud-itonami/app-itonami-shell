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

export const objHostContract = defineObject({
  apiName: "HostContract",
  displayName: "Host Contract",
  pluralDisplayName: "Host Contracts",
  description: "A platform-specific native-host contract defining the ABI surface between the Kotoba guest runtime and a native OS host (macOS, iOS, Android, Windows).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    abiVersion: str(),
    lastValidatedAt: ts(),
    contractDigest: str(),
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

export const objNativeHostBridge = defineObject({
  apiName: "NativeHostBridge",
  displayName: "Native Host Bridge",
  pluralDisplayName: "Native Host Bridges",
  description: "The Tauri-like native-host bridge process that mediates communication between the Kotoba WASM guest and platform-native APIs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bridgeMode: str(),
    processId: int(),
    isConnected: bool(),
    lastHeartbeatAt: ts(),
    latencyMs: dbl(),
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

export const objOperatorLauncher = defineObject({
  apiName: "OperatorLauncher",
  displayName: "Operator Launcher",
  pluralDisplayName: "Operator Launchers",
  description: "A Kotoba operator entry point that compiles and instantiates a guest program via the kotoba compile + instantiateKotoba path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    launcherPath: str(),
    compileTarget: str(),
    launchedAt: ts(),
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

export const objProviderCatalog = defineObject({
  apiName: "ProviderCatalog",
  displayName: "Provider Catalog",
  pluralDisplayName: "Provider Catalogs",
  description: "A self-hosted catalog of AI and service providers available to the Kotoba shell runtime, including availability and configuration metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    endpointUrl: str(),
    isAvailable: bool(),
    probedAt: ts(),
    responseLatencyMs: dbl(),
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

export const objSidecarProcess = defineObject({
  apiName: "SidecarProcess",
  displayName: "Sidecar Process",
  pluralDisplayName: "Sidecar Processes",
  description: "A spawned sidecar process managed by the shell runtime, used for platform-specific tasks such as calendar access, keychain operations, or webview hosting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processName: str(),
    spawnCommand: str(),
    isRunning: bool(),
    spawnedAt: ts(),
    exitCode: int(),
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

export const objTamakiObserver = defineObject({
  apiName: "TamakiObserver",
  displayName: "Tamaki Observer",
  pluralDisplayName: "Tamaki Observers",
  description: "The Tamaki observer application that provides web-based monitoring of Kotoba shell runtime state, events, and operator activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observerUrl: str(),
    buildTarget: str(),
    isActive: bool(),
    lastEventAt: ts(),
    eventBufferDepth: int(),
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

export const linkHostContractBridges = defineLink({
  apiName: "hostContractBridges",
  one: {
    object: objHostContract,
    metadata: {
      apiName: "bridges",
      displayName: "bridges",
      pluralDisplayName: "bridges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNativeHostBridge,
    metadata: {
      apiName: "contract",
      displayName: "contract",
      pluralDisplayName: "contract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLauncherSpawnsSidecar = defineLink({
  apiName: "launcherSpawnsSidecar",
  one: {
    object: objOperatorLauncher,
    metadata: {
      apiName: "sidecarProcesses",
      displayName: "sidecarProcesses",
      pluralDisplayName: "sidecarProcesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSidecarProcess,
    metadata: {
      apiName: "launcher",
      displayName: "launcher",
      pluralDisplayName: "launcher",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLauncherProbesProviders = defineLink({
  apiName: "launcherProbesProviders",
  one: {
    object: objOperatorLauncher,
    metadata: {
      apiName: "probedProviders",
      displayName: "probedProviders",
      pluralDisplayName: "probedProviders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderCatalog,
    metadata: {
      apiName: "launcher",
      displayName: "launcher",
      pluralDisplayName: "launcher",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBridgeObserves = defineLink({
  apiName: "bridgeObserves",
  one: {
    object: objNativeHostBridge,
    metadata: {
      apiName: "observers",
      displayName: "observers",
      pluralDisplayName: "observers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTamakiObserver,
    metadata: {
      apiName: "bridge",
      displayName: "bridge",
      pluralDisplayName: "bridge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSidecarUsesBridge = defineLink({
  apiName: "sidecarUsesBridge",
  one: {
    object: objSidecarProcess,
    metadata: {
      apiName: "bridge",
      displayName: "bridge",
      pluralDisplayName: "bridge",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNativeHostBridge,
    metadata: {
      apiName: "sidecarProcesses",
      displayName: "sidecarProcesses",
      pluralDisplayName: "sidecarProcesses",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kotobaShellOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kotobaShellOntologyGovernedRecords",
      displayName: "kotobaShellOntologyGovernedRecords",
      pluralDisplayName: "kotobaShellOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHostContract,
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
  apiName: "kotobaShellOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kotobaShellOntologyDomainItems",
      displayName: "kotobaShellOntologyDomainItems",
      pluralDisplayName: "kotobaShellOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHostContract,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionEnforceHostContract = defineCreateObjectAction({
  objectType: objHostContract,
  apiName: "enforce-host-contract",
  displayName: "Enforce Host Contract",
  description: "Validates the ABI surface of a host contract against the current native bridge and updates the validation digest and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    abiVersion: reqStr(),
    lastValidatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSpawnSidecarProcess = defineCreateObjectAction({
  objectType: objSidecarProcess,
  apiName: "spawn-sidecar-process",
  displayName: "Spawn Sidecar Process",
  description: "Spawns a new sidecar process for a platform-specific task and records the spawn command, timestamp, and initial state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processName: reqStr(),
    spawnCommand: reqStr(),
    isRunning: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProbeProviderAvailability = defineCreateObjectAction({
  objectType: objProviderCatalog,
  apiName: "probe-provider-availability",
  displayName: "Probe Provider Availability",
  description: "Executes an availability probe against a provider endpoint and updates the isAvailable flag, latency, and probe timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    endpointUrl: reqStr(),
    isAvailable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConnectTamakiObserver = defineCreateObjectAction({
  objectType: objTamakiObserver,
  apiName: "connect-tamaki-observer",
  displayName: "Connect Tamaki Observer",
  description: "Establishes a streaming connection between the native host bridge and the Tamaki observer web application for real-time event monitoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observerUrl: reqStr(),
    buildTarget: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyNativeBridgeAbi = defineCreateObjectAction({
  objectType: objNativeHostBridge,
  apiName: "verify-native-bridge-abi",
  displayName: "Verify Native Bridge ABI",
  description: "Runs the plugin ABI smoke test suite against the active native host bridge and records pass/fail status and latency metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bridgeMode: reqStr(),
    processId: reqInt(),
    isConnected: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileOperatorLauncher = defineCreateObjectAction({
  objectType: objOperatorLauncher,
  apiName: "compile-operator-launcher",
  displayName: "Compile Operator Launcher",
  description: "Invokes kotoba compile on the launcher source with the specified target and updates the execution mode and validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    launcherPath: reqStr(),
    compileTarget: reqStr(),
    launchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
