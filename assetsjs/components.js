
/* =====================================================
 SHAHEEN EMPIRE STUDIO
 FILE: assets/js/components.js
 CORE COMPONENT REGISTRY
 ===================================================== */

const COMPONENT_GROUPS = {
  "Basic UI": [
    "Button","Label","TextBox","TextArea","Switch",
    "CheckBox","RadioButton","ProgressBar","CircularProgress",
    "RatingBar"
  ],
  "Layout": [
    "Column","Row","Container","Card","LinearLayout",
    "RelativeLayout","FrameLayout","ScrollView","HorizontalScrollView",
    "ConstraintLayout"
  ],
  "Navigation": [
    "SideMenu","NavigationDrawer","BottomNavigation","TabLayout",
    "NavigationRail","Toolbar","AppBar","NavigationHost"
  ],
  "Lists & Collections": [
    "ListView","RecyclerView","GridView","StaggeredGrid",
    "ExpandableList","Carousel","Pager","SwipeRefresh"
  ],
  "Input & Selection": [
    "DatePicker","TimePicker","Slider","RangeSlider",
    "Spinner","Dropdown","SearchBar","ChipGroup",
    "ColorPicker","NumberPicker"
  ],
  "Media": [
    "VideoPlayer","AudioPlayer","MediaRecorder","SoundPlayer",
    "CameraRecorder","MediaController","AudioVisualizer","LiveStreamPlayer"
  ],
  "Images": [
    "ImageView","ImagePicker","ImageViewer","ImageCropper",
    "ImageEditor","ImageGallery"
  ],
  "Dialogs & Popups": [
    "AlertDialog","CustomDialog","BottomSheet","PopupMenu",
    "Snackbar","Toast","Tooltip","ConfirmationDialog"
  ],
  "Animation": [
    "LottieAnimation","Animator","FadeAnimation","ScaleAnimation",
    "SlideAnimation","Transition"
  ],
  "Charts & Data": [
    "BarChart","LineChart","PieChart","DonutChart",
    "AreaChart","ProgressChart"
  ],
  "Storage": [
    "TinyDB","SQLiteDatabase","FileManager","SharedPreferences",
    "LocalStorage","CacheManager","DocumentManager"
  ],
  "Networking": [
    "HTTPClient","RESTAPI","WebSocket","NetworkMonitor",
    "DownloadManager","UploadManager","JSONParser"
  ],
  "Firebase": [
    "FirebaseAuthentication","RealtimeDatabase","CloudFirestore",
    "FirebaseStorage","FirebaseMessaging","FirebaseAppCheck",
    "FirebaseCrashlytics","FirebaseAnalytics"
  ],
  "Google Services": [
    "GoogleSignIn","GoogleMaps","GoogleLocation",
    "GooglePlaces","GoogleCredentialManager",
    "GoogleOneTap","GooglePlayIntegrity"
  ],
  "Monetization": [
    "AdMobBanner","AdMobInterstitial","AdMobRewarded",
    "AdMobNative","AdMobAppOpen","AdConsentManager",
    "AdRequestManager"
  ],
  "Security": [
    "SecureStorage","BiometricAuthentication","EncryptionManager",
    "PermissionManager","CertificatePinning","RootDetection",
    "IntegrityChecker","PrivacyManager"
  ],
  "Device & Sensors": [
    "Camera","Gallery","Location","GPS",
    "Accelerometer","Gyroscope","ProximitySensor",
    "Bluetooth","NFC","Vibration"
  ],
  "System & Utilities": [
    "Clipboard","Share","Notification","FCMNotification",
    "TextToSpeech","SpeechToText","BatteryMonitor","DeviceInfo"
  ],
  "Web Components": [
    "WebView","Browser","HTMLViewer","MarkdownViewer",
    "WebContentEditor","WebMessageBridge"
  ],
  "Advanced": [
    "CustomView","BackgroundService","ForegroundService",
    "WorkManager","BroadcastReceiver","DeepLinkManager",
    "AppShortcut","PluginHost"
  ]
};


/* =====================================================
 1. CATEGORY DEFINITIONS
 ===================================================== */

const CATEGORY_INFO = {
  "Basic UI": "Essential visual elements and controls.",
  "Layout": "Arrange and organize application interfaces.",
  "Navigation": "Move between screens and destinations.",
  "Lists & Collections": "Display, filter and manage collections.",
  "Input & Selection": "Collect user input and selections.",
  "Media": "Audio, video and recording.",
  "Images": "Image selection, viewing and editing.",
  "Dialogs & Popups": "Alerts, dialogs and temporary messages.",
  "Animation": "Motion and visual transitions.",
  "Charts & Data": "Charts, statistics and visualization.",
  "Storage": "Local data and file management.",
  "Networking": "Internet requests and communication.",
  "Firebase": "Firebase platform integrations.",
  "Google Services": "Google APIs and identity services.",
  "Monetization": "Advertising and consent management.",
  "Security": "Application and data protection.",
  "Device & Sensors": "Android hardware and device APIs.",
  "System & Utilities": "Android system features.",
  "Web Components": "Embedded web content.",
  "Advanced": "Advanced Android development features."
};


/* =====================================================
 2. CATEGORY BLOCK PROFILES
 ===================================================== */

const BLOCK_PROFILES = {

  "Basic UI": [
    ["set-text","Set Text","property"],
    ["get-text","Get Text","property"],
    ["set-visible","Set Visibility","property"],
    ["set-enabled","Set Enabled","property"],
    ["on-click","When Clicked","event"],
    ["on-change","When Value Changes","event"],
    ["set-background","Set Background","method"]
  ],

  "Layout": [
    ["add-child","Add Child","method"],
    ["remove-child","Remove Child","method"],
    ["clear-children","Clear Children","method"],
    ["set-padding","Set Padding","property"],
    ["set-spacing","Set Spacing","property"],
    ["set-orientation","Set Orientation","property"],
    ["on-layout","When Layout Changes","event"]
  ],

  "Navigation": [
    ["open-drawer","Open Side Menu","method"],
    ["close-drawer","Close Side Menu","method"],
    ["navigate-to","Navigate To Screen","method"],
    ["go-back","Go Back","method"],
    ["select-tab","Select Tab","method"],
    ["on-navigation","When Destination Selected","event"],
    ["on-back","When Back Pressed","event"]
  ],

  "Lists & Collections": [
    ["set-items","Set Items","method"],
    ["add-item","Add Item","method"],
    ["remove-item","Remove Item","method"],
    ["clear-items","Clear Items","method"],
    ["get-item","Get Item","method"],
    ["on-item-click","When Item Clicked","event"],
    ["on-item-long-click","When Item Long Clicked","event"]
  ],

  "Input & Selection": [
    ["set-value","Set Value","property"],
    ["get-value","Get Value","property"],
    ["set-minimum","Set Minimum","property"],
    ["set-maximum","Set Maximum","property"],
    ["on-value-change","When Value Changes","event"],
    ["on-selected","When Item Selected","event"],
    ["reset-input","Reset Input","method"]
  ],

  "Media": [
    ["play","Play","method"],
    ["pause","Pause","method"],
    ["stop","Stop","method"],
    ["seek-to","Seek To","method"],
    ["set-volume","Set Volume","method"],
    ["on-completed","When Completed","event"],
    ["on-error","When Media Error","event"]
  ],

  "Images": [
    ["load-image","Load Image","method"],
    ["set-image","Set Image","property"],
    ["get-image-uri","Get Image URI","property"],
    ["crop-image","Crop Image","method"],
    ["on-image-selected","When Image Selected","event"],
    ["on-image-error","When Image Error","event"]
  ],

  "Dialogs & Popups": [
    ["show-dialog","Show Dialog","method"],
    ["dismiss-dialog","Dismiss Dialog","method"],
    ["set-title","Set Title","property"],
    ["set-message","Set Message","property"],
    ["on-confirm","When Confirmed","event"],
    ["on-cancel","When Cancelled","event"]
  ],

  "Animation": [
    ["start-animation","Start Animation","method"],
    ["pause-animation","Pause Animation","method"],
    ["cancel-animation","Cancel Animation","method"],
    ["set-duration","Set Duration","property"],
    ["on-animation-end","When Animation Ends","event"]
  ],

  "Charts & Data": [
    ["set-data","Set Chart Data","method"],
    ["add-data","Add Data Point","method"],
    ["clear-data","Clear Chart Data","method"],
    ["refresh-chart","Refresh Chart","method"],
    ["on-point-selected","When Point Selected","event"]
  ],

  "Storage": [
    ["store-value","Store Value","method"],
    ["get-value","Get Stored Value","method"],
    ["remove-value","Remove Value","method"],
    ["clear-storage","Clear Storage","method"],
    ["on-storage-error","When Storage Error","event"]
  ],

  "Networking": [
    ["send-request","Send HTTP Request","method"],
    ["set-header","Set Header","method"],
    ["get-response","Get Response","property"],
    ["parse-json","Parse JSON","method"],
    ["on-success","When Request Succeeds","event"],
    ["on-failure","When Request Fails","event"]
  ],

  "Firebase": [
    ["firebase-connect","Connect Firebase","method"],
    ["firebase-write","Write Data","method"],
    ["firebase-read","Read Data","method"],
    ["firebase-update","Update Data","method"],
    ["firebase-delete","Delete Data","method"],
    ["on-data-change","When Data Changes","event"],
    ["on-firebase-error","When Firebase Error","event"]
  ],

  "Google Services": [
    ["google-sign-in","Google Sign In","method"],
    ["google-sign-out","Google Sign Out","method"],
    ["get-user-profile","Get User Profile","method"],
    ["request-permission","Request Google Permission","method"],
    ["on-google-success","When Google Sign In Succeeds","event"],
    ["on-google-error","When Google Sign In Fails","event"]
  ],

  "Monetization": [
    ["load-ad","Load Ad","method"],
    ["show-ad","Show Ad","method"],
    ["hide-ad","Hide Ad","method"],
    ["load-rewarded","Load Rewarded Ad","method"],
    ["show-rewarded","Show Rewarded Ad","method"],
    ["on-ad-loaded","When Ad Loaded","event"],
    ["on-ad-failed","When Ad Fails","event"],
    ["on-reward-earned","When Reward Earned","event"]
  ],

  "Security": [
    ["secure-store","Securely Store Data","method"],
    ["secure-read","Read Secure Data","method"],
    ["encrypt-data","Encrypt Data","method"],
    ["decrypt-data","Decrypt Data","method"],
    ["check-permission","Check Permission","method"],
    ["request-permission","Request Permission","method"],
    ["on-security-error","When Security Error","event"]
  ],

  "Device & Sensors": [
    ["get-device-info","Get Device Info","method"],
    ["get-location","Get Location","method"],
    ["start-listening","Start Sensor","method"],
    ["stop-listening","Stop Sensor","method"],
    ["on-location-change","When Location Changes","event"],
    ["on-sensor-change","When Sensor Changes","event"]
  ],

  "System & Utilities": [
    ["send-notification","Send Notification","method"],
    ["share-content","Share Content","method"],
    ["copy-text","Copy Text","method"],
    ["speak-text","Speak Text","method"],
    ["on-notification","When Notification Received","event"]
  ],

  "Web Components": [
    ["load-url","Load URL","method"],
    ["load-html","Load HTML","method"],
    ["run-javascript","Run JavaScript","method"],
    ["go-forward","Go Forward","method"],
    ["go-back","Go Back","method"],
    ["on-page-loaded","When Page Loaded","event"]
  ],

  "Advanced": [
    ["start-service","Start Service","method"],
    ["stop-service","Stop Service","method"],
    ["send-broadcast","Send Broadcast","method"],
    ["schedule-task","Schedule Task","method"],
    ["cancel-task","Cancel Task","method"],
    ["on-service-started","When Service Starts","event"]
  ]
};


/* =====================================================
 3. COMPONENT PROPERTY PRESETS
 ===================================================== */

const COMMON_PROPERTIES = [
  {name:"width",type:"dimension",default:"wrap_content"},
  {name:"height",type:"dimension",default:"wrap_content"},
  {name:"visible",type:"boolean",default:true},
  {name:"enabled",type:"boolean",default:true},
  {name:"backgroundColor",type:"color",default:"#FFFFFFFF"},
  {name:"padding",type:"dimension",default:0},
  {name:"margin",type:"dimension",default:0},
  {name:"id",type:"string",default:""}
];

const CATEGORY_PROPERTIES = {

  "Basic UI": ["text","textColor","textSize","fontFamily","gravity","clickable"],

  "Layout": ["orientation","alignment","spacing","cornerRadius","elevation"],

  "Navigation": ["selectedIndex","menuItems","navigationMode","showLabels"],

  "Lists & Collections": ["items","itemLayout","columns","divider","selectionMode"],

  "Input & Selection": ["value","minimum","maximum","hint","inputType"],

  "Media": ["source","autoplay","loop","volume","duration"],

  "Images": ["imageSource","scaleType","imageQuality","cropMode"],

  "Dialogs & Popups": ["title","message","cancelable","positiveText","negativeText"],

  "Animation": ["duration","delay","repeatCount","interpolator"],

  "Charts & Data": ["data","labels","legend","chartType","animation"],

  "Storage": ["databaseName","tableName","storageKey","encrypted"],

  "Networking": ["url","method","headers","timeout","contentType"],

  "Firebase": ["firebaseProject","databasePath","collection","documentId"],

  "Google Services": ["clientId","scopes","apiKey","requestPermissions"],

  "Monetization": ["adUnitId","adSize","testMode","personalizedAds"],

  "Security": ["encryptionAlgorithm","biometricRequired","permissionType"],

  "Device & Sensors": ["sensorType","updateInterval","accuracy","permissions"],

  "System & Utilities": ["notificationTitle","notificationChannel","shareText"],

  "Web Components": ["url","javascriptEnabled","zoomEnabled","userAgent"],

  "Advanced": ["serviceName","taskInterval","foreground","priority"]
};


/* =====================================================
 4. BUILD THE FULL COMPONENT CATALOG
 ===================================================== */

function slugify(value) {
  return value
    .replace(/([a-z])([A-Z])/g,"$1-$2")
    .toLowerCase();
}

function makeComponent(name, category) {

  const profile = BLOCK_PROFILES[category] || [];

  const properties = [
    ...COMMON_PROPERTIES,
    ...(CATEGORY_PROPERTIES[category] || []).map(name => ({
      name,
      type:"configurable",
      default:null
    }))
  ];

  const blocks = profile.map(([id,label,type]) => ({
    id: `${slugify(name)}-${id}`,
    label,
    type,
    component:name,
    category
  }));

  return {
    id:slugify(name),
    name,
    category,
    description:`${name} component for SHAHEEN EMPIRE Android applications.`,
    icon:"◈",
    platform:"Android",
    properties,
    methods:blocks.filter(b=>b.type==="method"),
    events:blocks.filter(b=>b.type==="event"),
    blocks,
    status:"catalog-ready",
    implementation:"native-engine-required"
  };
}

const COMPONENT_CATALOG = Object.entries(COMPONENT_GROUPS)
  .flatMap(([category,names]) =>
    names.map(name=>makeComponent(name,category))
  );


/* =====================================================
 5. COMPONENT LIBRARY API
 ===================================================== */

const ShaheenComponents = {

  getAll() {
    return COMPONENT_CATALOG;
  },

  getById(id) {
    return COMPONENT_CATALOG.find(
      item=>item.id===id
    ) || null;
  },

  getByCategory(category) {
    return COMPONENT_CATALOG.filter(
      item=>item.category===category
    );
  },

  getCategories() {
    return Object.keys(COMPONENT_GROUPS).map(name=>({
      name,
      description:CATEGORY_INFO[name],
      count:COMPONENT_GROUPS[name].length
    }));
  },

  search(query) {
    const q=String(query || "").toLowerCase().trim();

    if(!q) return this.getAll();

    return COMPONENT_CATALOG.filter(item=>
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    );
  },

  getBlocks(componentId) {
    const component=this.getById(componentId);
    return component ? component.blocks : [];
  },

  getTotalBlocks() {
    return COMPONENT_CATALOG.reduce(
      (total,item)=>total+item.blocks.length,0
    );
  },

  getStats() {
    return {
      components:COMPONENT_CATALOG.length,
      categories:Object.keys(COMPONENT_GROUPS).length,
      blocks:this.getTotalBlocks()
    };
  },

  addToDesigner(componentId, screenId="main-screen") {

    const component=this.getById(componentId);

    if(!component) {
      throw new Error("Component not found.");
    }

    const instance={
      instanceId:crypto.randomUUID(),
      componentId:component.id,
      name:component.name,
      category:component.category,
      screenId,
      properties:Object.fromEntries(
        component.properties.map(p=>[p.name,p.default])
      )
    };

    window.dispatchEvent(
      new CustomEvent("shaheen:add-component",{
        detail:instance
      })
    );

    return instance;
  }

};


/* =====================================================
 6. GLOBAL REGISTRATION
 ===================================================== */

window.ShaheenComponents=ShaheenComponents;

console.log(
  "SHAHEEN COMPONENTS:",
  ShaheenComponents.getStats()
);

export {
  ShaheenComponents,
  COMPONENT_CATALOG,
  COMPONENT_GROUPS,
  BLOCK_PROFILES
};
