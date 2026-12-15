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
  description: "Common governed interface for cloud-itonami/app-itonami-shell under ADR-2608130100 and ADR-0093.",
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

export const objNativeHostBridge = defineObject({
  apiName: "NativeHostBridge",
  displayName: "Native Host Bridge",
  pluralDisplayName: "Native Host Bridges",
  description: "A platform-specific native bridge that connects the Kotoba guest runtime to a desktop or mobile host OS.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    bridgeLanguage: str(),
    abiVersion: int(),
    isActive: bool(),
    lastVerified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorLauncher = defineObject({
  apiName: "OperatorLauncher",
  displayName: "Operator Launcher",
  pluralDisplayName: "Operator Launchers",
  description: "The compile-and-instantiate entry point for running Kotoba guest programs via the shell CLI.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    launcherPath: str(),
    compileTarget: str(),
    languagePinSha: str(),
    guestRunSupported: bool(),
    lastGreenRun: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProviderCatalog = defineObject({
  apiName: "ProviderCatalog",
  displayName: "Provider Catalog",
  pluralDisplayName: "Provider Catalogs",
  description: "A self-hosted catalog of AI and service providers available to the shell runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    endpointUrl: str(),
    authMethod: str(),
    availabilityScore: dbl(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHostContract = defineObject({
  apiName: "HostContract",
  displayName: "Host Contract",
  pluralDisplayName: "Host Contracts",
  description: "A formal contract defining the interface between the Kotoba guest and a native host platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractName: str(),
    contractFormat: str(),
    schemaVersion: int(),
    isEnforced: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTamakiObserver = defineObject({
  apiName: "TamakiObserver",
  displayName: "Tamaki Observer",
  pluralDisplayName: "Tamaki Observers",
  description: "A web-based observer application for monitoring Kotoba shell runtime events and state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observerUrl: str(),
    buildTool: str(),
    eventStreamActive: bool(),
    connectedGuests: int(),
    lastHeartbeat: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSidecarProcess = defineObject({
  apiName: "SidecarProcess",
  displayName: "Sidecar Process",
  pluralDisplayName: "Sidecar Processes",
  description: "A child process spawned by the shell to run auxiliary tasks alongside the main guest runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processCommand: str(),
    runtimeKind: str(),
    exitCode: int(),
    isRunning: bool(),
    spawnedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHostBridgeServesContract = defineLink({
  apiName: "hostBridgeServesContract",
  one: {
    object: objNativeHostBridge,
    metadata: {
      apiName: "servedContracts",
      displayName: "servedContracts",
      pluralDisplayName: "servedContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHostContract,
    metadata: {
      apiName: "servingBridges",
      displayName: "servingBridges",
      pluralDisplayName: "servingBridges",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorLauncherInvokesBridge = defineLink({
  apiName: "operatorLauncherInvokesBridge",
  one: {
    object: objOperatorLauncher,
    metadata: {
      apiName: "invokedBridges",
      displayName: "invokedBridges",
      pluralDisplayName: "invokedBridges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNativeHostBridge,
    metadata: {
      apiName: "invokingLaunchers",
      displayName: "invokingLaunchers",
      pluralDisplayName: "invokingLaunchers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProviderCatalogFeedsLauncher = defineLink({
  apiName: "providerCatalogFeedsLauncher",
  one: {
    object: objProviderCatalog,
    metadata: {
      apiName: "feedingLaunchers",
      displayName: "feedingLaunchers",
      pluralDisplayName: "feedingLaunchers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorLauncher,
    metadata: {
      apiName: "fedCatalogs",
      displayName: "fedCatalogs",
      pluralDisplayName: "fedCatalogs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTamakiObserverWatchesSidecar = defineLink({
  apiName: "tamakiObserverWatchesSidecar",
  one: {
    object: objTamakiObserver,
    metadata: {
      apiName: "watchedSidecars",
      displayName: "watchedSidecars",
      pluralDisplayName: "watchedSidecars",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSidecarProcess,
    metadata: {
      apiName: "watchingObservers",
      displayName: "watchingObservers",
      pluralDisplayName: "watchingObservers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSidecarProcessEmitsEvent = defineLink({
  apiName: "sidecarProcessEmitsEvent",
  one: {
    object: objSidecarProcess,
    metadata: {
      apiName: "emittedContracts",
      displayName: "emittedContracts",
      pluralDisplayName: "emittedContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHostContract,
    metadata: {
      apiName: "emittingSidecars",
      displayName: "emittingSidecars",
      pluralDisplayName: "emittingSidecars",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyNativeBridgeAbi = defineCreateObjectAction({
  objectType: objNativeHostBridge,
  apiName: "verify-native-bridge-abi",
  displayName: "Verify Native Bridge ABI",
  description: "Runs the plugin ABI smoke test against the specified native host bridge and updates the lastVerified timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    bridgeLanguage: reqStr(),
    abiVersion: reqInt(),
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
  description: "Invokes kotoba compile on the launcher entry point for the specified target and records the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    launcherPath: reqStr(),
    compileTarget: reqStr(),
    languagePinSha: reqStr(),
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
  description: "Sends a health-check request to the provider endpoint and updates the availabilityScore.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    endpointUrl: reqStr(),
    authMethod: reqStr(),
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
  description: "Spawns a new sidecar child process with the given command and runtime kind, setting isRunning to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processCommand: reqStr(),
    runtimeKind: reqStr(),
    exitCode: reqInt(),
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
  description: "Establishes the event stream connection for the observer and sets eventStreamActive to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observerUrl: reqStr(),
    buildTool: reqStr(),
    eventStreamActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceHostContract = defineCreateObjectAction({
  objectType: objHostContract,
  apiName: "enforce-host-contract",
  displayName: "Enforce Host Contract",
  description: "Validates a guest event payload against the contract schema and toggles isEnforced accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractName: reqStr(),
    contractFormat: reqStr(),
    schemaVersion: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
