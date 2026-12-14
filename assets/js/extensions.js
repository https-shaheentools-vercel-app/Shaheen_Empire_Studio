
/* =====================================================
 SHAHEEN EMPIRE STUDIO
 FILE: assets/js/extensions.js
 PRIVATE EXTENSIONS MANAGER
 ===================================================== */

const EXTENSION_DEFINITIONS = [

  // GOOGLE IDENTITY & SERVICES

  ["google-signin-web","Google Sign-In (Web)","Google","Web Google authentication.","Web","Google Identity Services"],
  ["google-credential-manager","Android Credential Manager","Google","Native Android sign-in integration.","Android","AndroidX Credentials"],
  ["google-identity","Google Identity Services","Google","Google identity and OAuth integration.","Web","Google Identity Services"],
  ["google-maps","Google Maps SDK","Google","Maps, markers and map interactions.","Android","Google Maps SDK"],
  ["google-places","Google Places SDK","Google","Place search and place details.","Android","Google Places SDK"],
  ["google-location","Google Location Services","Google","Location and device positioning.","Android","Google Play Services"],
  ["google-play-integrity","Google Play Integrity","Google","App integrity verification.","Android","Play Integrity API"],
  ["google-play-billing","Google Play Billing","Google","Digital product and subscription billing.","Android","Google Play Billing Library"],
  ["google-analytics","Google Analytics","Google","Application usage analytics.","Both","Google Analytics"],
  ["google-mobile-ads","Google Mobile Ads SDK","Google","Google AdMob advertising integration.","Android","Google Mobile Ads SDK"],

  // FIREBASE

  ["firebase-auth","Firebase Authentication","Firebase","Authentication and account management.","Both","Firebase Auth SDK"],
  ["firebase-rtdb","Firebase Realtime Database","Firebase","Realtime JSON database integration.","Both","Firebase Database SDK"],
  ["firebase-firestore","Cloud Firestore","Firebase","Cloud document database integration.","Both","Firestore SDK"],
  ["firebase-storage","Firebase Storage","Firebase","Cloud file and media storage.","Both","Firebase Storage SDK"],
  ["firebase-fcm","Firebase Cloud Messaging","Firebase","Push notifications and messaging.","Android","Firebase Messaging SDK"],
  ["firebase-app-check","Firebase App Check","Firebase","Protect supported backend resources.","Both","Firebase App Check SDK"],
  ["firebase-crashlytics","Firebase Crashlytics","Firebase","Crash reporting and diagnostics.","Android","Crashlytics SDK"],
  ["firebase-performance","Firebase Performance","Firebase","Application performance monitoring.","Android","Performance SDK"],

  // ADMOB

  ["admob-banner","AdMob Banner Ads","AdMob","Standard banner advertisements.","Android","Google Mobile Ads SDK"],
  ["admob-interstitial","AdMob Interstitial Ads","AdMob","Full-screen advertisements.","Android","Google Mobile Ads SDK"],
  ["admob-rewarded","AdMob Rewarded Ads","AdMob","Reward-based advertisements.","Android","Google Mobile Ads SDK"],
  ["admob-native","AdMob Native Ads","AdMob","Custom-designed native advertisements.","Android","Google Mobile Ads SDK"],
  ["admob-app-open","AdMob App Open Ads","AdMob","App launch advertisements.","Android","Google Mobile Ads SDK"],
  ["admob-ump","Google UMP Consent","AdMob","Privacy and advertising consent management.","Android","Google UMP SDK"],

  // SECURITY

  ["secure-preferences","Encrypted Preferences","Security","Encrypted local preference storage.","Android","AndroidX Security Crypto"],
  ["android-keystore","Android Keystore","Security","Protected cryptographic key management.","Android","Android Keystore"],
  ["biometric-auth","Biometric Authentication","Security","Biometric user verification.","Android","AndroidX Biometric"],
  ["network-security","Network Security Config","Security","Network trust and cleartext traffic policies.","Android","Android Network Security Config"],
  ["certificate-pinning","Certificate Pinning","Security","Server certificate/public key pinning.","Android","Networking security layer"],
  ["permission-audit","Permission Auditor","Security","Inspect requested Android permissions.","Android","Android Manifest Analyzer"],
  ["dependency-audit","Dependency Security Scanner","Security","Check dependency versions and advisories.","Both","Dependency audit engine"],
  ["privacy-inspector","Privacy Inspector","Security","Inspect data access and privacy declarations.","Both","Privacy analysis engine"],

  // DEVELOPMENT TOOLS

  ["rest-api","REST API Connector","Developer Tools","Create and manage API requests.","Both","HTTP client"],
  ["json-tools","JSON Tools","Developer Tools","Parse, validate and transform JSON.","Both","JSON engine"],
  ["websocket-tools","WebSocket Connector","Developer Tools","Realtime network communication.","Both","WebSocket client"],
  ["file-manager","Project File Manager","Developer Tools","Manage app assets and project files.","Both","File management engine"],
  ["custom-components","Custom Component Builder","Developer Tools","Create reusable custom components.","Both","Component compiler"],
  ["custom-blocks","Custom Blocks Builder","Developer Tools","Create reusable programming blocks.","Both","Blocks compiler"],
  ["gradle-manager","Gradle Dependency Manager","Developer Tools","Manage Android build dependencies.","Android","Gradle"],
  ["build-diagnostics","Build Diagnostics","Developer Tools","Inspect build errors and diagnostics.","Android","Build engine"]

];


/* =====================================================
 1. EXTENSION BLOCK DEFINITIONS
 ===================================================== */

const EXTENSION_BLOCKS = [
  {
    id:"extension-enable",
    label:"When Extension Enabled",
    type:"event"
  },
  {
    id:"extension-disable",
    label:"When Extension Disabled",
    type:"event"
  },
  {
    id:"extension-configure",
    label:"Configure Extension",
    type:"method"
  },
  {
    id:"extension-check",
    label:"Check Extension Status",
    type:"method"
  },
  {
    id:"extension-error",
    label:"When Extension Error",
    type:"event"
  }
];


/* =====================================================
 2. CONFIGURATION REQUIREMENTS
 ===================================================== */

const EXTENSION_REQUIREMENTS = {

  "google-signin-web": [
    "clientId"
  ],

  "google-credential-manager": [
    "webClientId",
    "androidPackage",
    "sha256Fingerprint"
  ],

  "google-maps": [
    "mapsApiKey"
  ],

  "google-places": [
    "placesApiKey"
  ],

  "google-mobile-ads": [
    "admobAppId"
  ],

  "admob-banner": [
    "bannerAdUnitId"
  ],

  "admob-interstitial": [
    "interstitialAdUnitId"
  ],

  "admob-rewarded": [
    "rewardedAdUnitId"
  ],

  "admob-native": [
    "nativeAdUnitId"
  ],

  "admob-app-open": [
    "appOpenAdUnitId"
  ],

  "admob-ump": [
    "privacyPolicyUrl"
  ],

  "firebase-auth": [
    "firebaseProjectId"
  ],

  "firebase-rtdb": [
    "databaseURL"
  ],

  "firebase-firestore": [
    "firebaseProjectId"
  ],

  "firebase-storage": [
    "storageBucket"
  ]

};


/* =====================================================
 3. BUILD EXTENSION REGISTRY
 ===================================================== */

function createExtension(item) {

  const [
    id,
    name,
    category,
    description,
    platform,
    dependency
  ]=item;

  return {

    id,
    name,
    category,
    description,
    platform,
    dependency,

    version:"1.0.0",

    author:"SHAHEEN EMPIRE",

    visibility:"private",

    requiredConfig:
      EXTENSION_REQUIREMENTS[id] || [],

    blocks:EXTENSION_BLOCKS.map(block=>({
      ...block,
      id:`${id}-${block.id}`
    })),

    status:"catalog-ready",

    integrationStatus:"native-integration-required"

  };
}

const EXTENSION_CATALOG =
  EXTENSION_DEFINITIONS.map(createExtension);


/* =====================================================
 4. LOCAL EXTENSION SETTINGS
 ===================================================== */

const STORAGE_KEY =
  "shaheen_studio_extensions_v1";

function readState() {

  try {

    const data=JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "{}"
    );

    return data && typeof data==="object" && !Array.isArray(data)
      ? data
      : {};

  } catch(error) {

    console.warn("Extension state could not be read.",error);
    return {};

  }
}

let extensionState=readState();

function saveState() {

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(extensionState)
  );

}

function findExtension(id) {

  const extension=EXTENSION_CATALOG.find(
    item=>item.id===id
  );

  if(!extension) {
    throw new Error("Extension not found.");
  }

  return extension;
}


/* =====================================================
 5. EXTENSION CONFIGURATION
 ===================================================== */

function validateConfig(id,config) {

  const extension=findExtension(id);

  if(!config || typeof config!=="object" || Array.isArray(config)) {
    throw new Error("Invalid extension configuration.");
  }

  const missing=extension.requiredConfig.filter(key=>
    typeof config[key]!=="string" ||
    !config[key].trim()
  );

  if(missing.length) {

    return {
      valid:false,
      missing,
      message:"Required configuration is missing."
    };

  }

  return {
    valid:true,
    missing:[],
    message:"Required fields are present."
  };

}

function configure(id,config) {

  findExtension(id);

  const validation=validateConfig(id,config);

  if(!validation.valid) {
    throw new Error(
      "Missing configuration: "+
      validation.missing.join(", ")
    );
  }

  extensionState[id]={
    ...(extensionState[id] || {}),
    config,
    configured:true,
    updatedAt:new Date().toISOString()
  };

  saveState();

  return true;

}


/* =====================================================
 6. ENABLE / DISABLE EXTENSIONS
 ===================================================== */

function enable(id) {

  const extension=findExtension(id);

  const current=extensionState[id] || {};

  extensionState[id]={
    ...current,
    enabled:true,
    updatedAt:new Date().toISOString()
  };

  saveState();

  window.dispatchEvent(
    new CustomEvent("shaheen:extension-enabled",{
      detail:{
        id,
        name:extension.name,
        integrationStatus:extension.integrationStatus
      }
    })
  );

  return {
    success:true,
    id,
    name:extension.name,
    message:"Enabled in Studio registry. Native SDK integration may still be required."
  };

}


function disable(id) {

  const extension=findExtension(id);

  extensionState[id]={
    ...(extensionState[id] || {}),
    enabled:false,
    updatedAt:new Date().toISOString()
  };

  saveState();

  window.dispatchEvent(
    new CustomEvent("shaheen:extension-disabled",{
      detail:{id,name:extension.name}
    })
  );

  return true;

}


/* =====================================================
 7. EXTENSION SEARCH & FILTER
 ===================================================== */

function getAll() {

  return EXTENSION_CATALOG.map(extension=>({

    ...extension,

    enabled:!!extensionState[extension.id]?.enabled,

    configured:!!extensionState[extension.id]?.configured

  }));

}


function getById(id) {

  const extension=findExtension(id);

  return {

    ...extension,

    enabled:!!extensionState[id]?.enabled,

    configured:!!extensionState[id]?.configured,

    config:extensionState[id]?.config || {}

  };

}


function getByCategory(category) {

  return getAll().filter(
    item=>item.category===category
  );

}


function search(query) {

  const q=String(query || "").toLowerCase().trim();

  if(!q) return getAll();

  return getAll().filter(extension=>

    extension.name.toLowerCase().includes(q) ||

    extension.category.toLowerCase().includes(q) ||

    extension.description.toLowerCase().includes(q) ||

    extension.dependency.toLowerCase().includes(q)

  );

}


/* =====================================================
 8. EXTENSION STATISTICS
 ===================================================== */

function getStats() {

  const all=getAll();

  return {

    total:all.length,

    enabled:all.filter(item=>item.enabled).length,

    configured:all.filter(item=>item.configured).length,

    categories:[
      ...new Set(all.map(item=>item.category))
    ],

    nativeIntegrationRequired:
      all.filter(item=>
        item.integrationStatus==="native-integration-required"
      ).length

  };

}


/* =====================================================
 9. EXTENSION MANAGER API
 ===================================================== */

const ShaheenExtensions = {

  getAll,

  getById,

  getByCategory,

  search,

  enable,

  disable,

  configure,

  validateConfig,

  getStats,

  getBlocks(id) {

    return findExtension(id).blocks;

  },

  reset(id) {

    findExtension(id);

    delete extensionState[id];

    saveState();

    return true;

  },

  resetAll() {

    extensionState={};

    saveState();

    return true;

  }

};


/* =====================================================
 10. GLOBAL REGISTRATION
 ===================================================== */

window.ShaheenExtensions=ShaheenExtensions;

console.log(
  "SHAHEEN EXTENSIONS:",
  ShaheenExtensions.getStats()
);

export {
  ShaheenExtensions,
  EXTENSION_CATALOG,
  EXTENSION_BLOCKS
};
