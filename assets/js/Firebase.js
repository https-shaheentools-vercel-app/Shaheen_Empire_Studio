
/* =====================================================
   SHAHEEN EMPIRE STUDIO
   FIREBASE CORE ENGINE
   File: assets/js/firebase.js
   ===================================================== */

import { initializeApp } from
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getDatabase,
  ref,
  push,
  set,
  get,
  update,
  remove,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";

import {
  getStorage,
  ref as storageRef,
  uploadBytes,
  getDownloadURL,
  deleteObject
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-storage.js";

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
  getAnalytics,
  isSupported
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-analytics.js";


/* =====================================================
   1. FIREBASE CONFIGURATION
   ===================================================== */

const firebaseConfig = {
  apiKey: "AIzaSyC-tlde-ZAInwxUC1qoCUe1Pl1PmRFvWsU",
  authDomain: "shaheen-empire-studio.firebaseapp.com",
  databaseURL: "https://shaheen-empire-studio-default-rtdb.firebaseio.com",
  projectId: "shaheen-empire-studio",
  storageBucket: "shaheen-empire-studio.firebasestorage.app",
  messagingSenderId: "193176596125",
  appId: "1:193176596125:web:de3508f89c00e532b8ee74",
  measurementId: "G-C0ENCFC2E4"
};


/* =====================================================
   2. OWNER CONFIGURATION
   ===================================================== */

// Replace with your Firebase Authentication UID.
// Obtain it after your first successful Google Sign-In.

const OWNER_UID = "ADD_YOUR_FIREBASE_AUTH_UID_HERE";


/* =====================================================
   3. INITIALIZE FIREBASE
   ===================================================== */

const app = initializeApp(firebaseConfig);

const database = getDatabase(app);
const storage = getStorage(app);
const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account"
});

let analytics = null;

try {
  if (await isSupported()) {
    analytics = getAnalytics(app);
  }
} catch (error) {
  console.warn("Firebase Analytics unavailable:", error);
}


/* =====================================================
   4. CORE HELPERS
   ===================================================== */

function requireOwner() {

  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please sign in with Google first.");
  }

  if (
    !OWNER_UID ||
    OWNER_UID === "ADD_YOUR_FIREBASE_AUTH_UID_HERE"
  ) {
    throw new Error("Owner UID has not been configured.");
  }

  if (user.uid !== OWNER_UID) {
    throw new Error("Access denied. Private owner only.");
  }

  return user;
}

function clean(value) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error("A valid text value is required.");
  }

  return value.trim();
}

function makePath(...parts) {
  return parts.join("/");
}

function safeData(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Invalid data.");
  }

  return data;
}

function getOwnerPath(collection) {
  const user = requireOwner();
  return `users/${user.uid}/${collection}`;
}


/* =====================================================
   5. GOOGLE AUTHENTICATION
   ===================================================== */

async function signInGoogle() {

  const result = await signInWithPopup(
    auth,
    googleProvider
  );

  return {
    uid: result.user.uid,
    name: result.user.displayName,
    email: result.user.email,
    photo: result.user.photoURL
  };
}

async function logout() {
  await signOut(auth);
}

function watchAuth(callback) {

  return onAuthStateChanged(auth, user => {

    callback(user ? {
      uid: user.uid,
      name: user.displayName,
      email: user.email,
      photo: user.photoURL
    } : null);

  });
}


/* =====================================================
   6. PROJECT MANAGEMENT
   ===================================================== */

async function createProject(data) {

  requireOwner();

  const projectName = clean(data.name);
  const packageName = clean(data.packageName);

  const projectsPath = getOwnerPath("projects");

  const projectRef = push(ref(database, projectsPath));

  const project = {
    id: projectRef.key,
    name: projectName,
    packageName: packageName,
    platform: "Android",
    language: "Kotlin",
    version: "1.0.0",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  await set(projectRef, project);

  return project;
}


async function getProjects() {

  requireOwner();

  const snapshot = await get(
    ref(database, getOwnerPath("projects"))
  );

  if (!snapshot.exists()) return [];

  const data = snapshot.val();

  return Object.values(data).sort(
    (a, b) => (b.createdAt || 0) - (a.createdAt || 0)
  );
}


async function getProject(projectId) {

  requireOwner();

  const snapshot = await get(
    ref(database, makePath(
      getOwnerPath("projects"),
      clean(projectId)
    ))
  );

  return snapshot.exists() ? snapshot.val() : null;
}


async function updateProject(projectId, changes) {

  requireOwner();

  safeData(changes);

  const allowed = [
    "name",
    "packageName",
    "version",
    "description"
  ];

  const updateData = {};

  for (const key of allowed) {
    if (changes[key] !== undefined) {
      updateData[key] = changes[key];
    }
  }

  updateData.updatedAt = serverTimestamp();

  await update(
    ref(database, makePath(
      getOwnerPath("projects"),
      clean(projectId)
    )),
    updateData
  );

  return true;
}


async function deleteProject(projectId) {

  requireOwner();

  await remove(
    ref(database, makePath(
      getOwnerPath("projects"),
      clean(projectId)
    ))
  );

  return true;
}


/* =====================================================
   7. COMPONENTS LIBRARY
   ===================================================== */

async function addComponent(data) {

  requireOwner();

  safeData(data);

  const component = {
    name: clean(data.name),
    category: clean(data.category),
    description: data.description || "",
    type: data.type || "UI",
    properties: data.properties || {},
    methods: data.methods || [],
    events: data.events || [],
    blocks: data.blocks || [],
    createdAt: serverTimestamp()
  };

  const componentRef = push(
    ref(database, getOwnerPath("components"))
  );

  component.id = componentRef.key;

  await set(componentRef, component);

  return component;
}


async function getComponents(category = null) {

  requireOwner();

  const snapshot = await get(
    ref(database, getOwnerPath("components"))
  );

  if (!snapshot.exists()) return [];

  let components = Object.values(snapshot.val());

  if (category) {
    components = components.filter(
      item => item.category === category
    );
  }

  return components;
}


async function updateComponent(id, changes) {

  requireOwner();

  safeData(changes);

  await update(
    ref(database, makePath(
      getOwnerPath("components"),
      clean(id)
    )),
    changes
  );

  return true;
}


async function deleteComponent(id) {

  requireOwner();

  await remove(
    ref(database, makePath(
      getOwnerPath("components"),
      clean(id)
    ))
  );

  return true;
}


/* =====================================================
   8. EXTENSIONS LIBRARY
   ===================================================== */

async function addExtension(data) {

  requireOwner();

  safeData(data);

  const extension = {
    name: clean(data.name),
    version: data.version || "1.0.0",
    description: data.description || "",
    category: data.category || "Custom",
    author: "SHAHEEN EMPIRE",
    status: "private",
    createdAt: serverTimestamp()
  };

  const extensionRef = push(
    ref(database, getOwnerPath("extensions"))
  );

  extension.id = extensionRef.key;

  await set(extensionRef, extension);

  return extension;
}


async function getExtensions() {

  requireOwner();

  const snapshot = await get(
    ref(database, getOwnerPath("extensions"))
  );

  if (!snapshot.exists()) return [];

  return Object.values(snapshot.val());
}


async function updateExtension(id, changes) {

  requireOwner();

  safeData(changes);

  await update(
    ref(database, makePath(
      getOwnerPath("extensions"),
      clean(id)
    )),
    changes
  );

  return true;
}


async function deleteExtension(id) {

  requireOwner();

  await remove(
    ref(database, makePath(
      getOwnerPath("extensions"),
      clean(id)
    ))
  );

  return true;
}


/* =====================================================
   9. FIREBASE STORAGE
   ===================================================== */

async function uploadAsset(file, projectId) {

  requireOwner();

  if (!(file instanceof File)) {
    throw new Error("Please select a valid file.");
  }

  const id = clean(projectId);

  const fileName = file.name.replace(
    /[^a-zA-Z0-9._-]/g,
    "_"
  );

  const path =
    `users/${auth.currentUser.uid}/projects/${id}/assets/${Date.now()}_${fileName}`;

  const fileRef = storageRef(storage, path);

  const uploaded = await uploadBytes(
    fileRef,
    file,
    {
      contentType: file.type || "application/octet-stream"
    }
  );

  const downloadURL = await getDownloadURL(
    uploaded.ref
  );

  return {
    name: file.name,
    path: path,
    url: downloadURL,
    size: file.size,
    contentType: file.type
  };
}


async function deleteAsset(path) {

  requireOwner();

  const expectedPrefix =
    `users/${auth.currentUser.uid}/projects/`;

  if (
    typeof path !== "string" ||
    !path.startsWith(expectedPrefix)
  ) {
    throw new Error("Invalid asset path.");
  }

  await deleteObject(
    storageRef(storage, path)
  );

  return true;
}


/* =====================================================
   10. PROJECT ASSET MANAGEMENT
   ===================================================== */

async function saveAssetMetadata(projectId, asset) {

  requireOwner();

  safeData(asset);

  const assetRef = push(
    ref(database, makePath(
      getOwnerPath("projects"),
      clean(projectId),
      "assets"
    ))
  );

  const record = {
    id: assetRef.key,
    name: clean(asset.name),
    path: clean(asset.path),
    url: clean(asset.url),
    size: asset.size || 0,
    contentType: asset.contentType || "",
    createdAt: serverTimestamp()
  };

  await set(assetRef, record);

  return record;
}


async function getProjectAssets(projectId) {

  requireOwner();

  const snapshot = await get(
    ref(database, makePath(
      getOwnerPath("projects"),
      clean(projectId),
      "assets"
    ))
  );

  if (!snapshot.exists()) return [];

  return Object.values(snapshot.val());
}


/* =====================================================
   11. STUDIO API
   ===================================================== */

const ShaheenFirebase = {

  app,
  database,
  storage,
  auth,
  analytics,

  auth: {
    signInGoogle,
    logout,
    watchAuth
  },

  projects: {
    create: createProject,
    getAll: getProjects,
    get: getProject,
    update: updateProject,
    delete: deleteProject
  },

  components: {
    add: addComponent,
    getAll: getComponents,
    update: updateComponent,
    delete: deleteComponent
  },

  extensions: {
    add: addExtension,
    getAll: getExtensions,
    update: updateExtension,
    delete: deleteExtension
  },

  storage: {
    upload: uploadAsset,
    delete: deleteAsset,
    saveMetadata: saveAssetMetadata,
    getProjectAssets
  }

};


/* =====================================================
   12. GLOBAL FRONTEND ACCESS
   ===================================================== */

window.ShaheenFirebase = ShaheenFirebase;

console.log(
  "🦅 SHAHEEN EMPIRE STUDIO Firebase Core Loaded"
);

export { ShaheenFirebase };
      
