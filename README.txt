HOW TO OPEN
1. Right-click mental-health.zip > Extract All.
2. Open the mental-health folder and double-click index.html.

TURN ON REAL AI (optional)
Google's current model documentation lists `gemini-3.5-flash-lite` as a stable model,
and its pricing page lists free input and output tokens on the Free tier. Limits
and availability can change:
https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash-lite
https://ai.google.dev/gemini-api/docs/pricing

Important: Google's Gemini API terms require users to be at least 18 and prohibit
using the API in a website or service directed to, or likely to be accessed by,
people under 18. Do not enable AI on a youth-facing site. The AI is for general
wellness support only, not medical or clinical advice.

1. Create a Google AI Studio account and an API key at https://aistudio.google.com.
   Keep the key private. Do not paste it into website files, config.js, or GitHub.
2. Sign in at https://dash.cloudflare.com and open Workers & Pages.
3. Create a Worker. Choose the option to edit its code, replace the sample code
   with all the contents of this folder's worker.js, then Deploy.
4. Open the Worker's Settings and add a secret/environment variable:
   Name: GEMINI_API_KEY
   Value: paste your Google API key
   Save the secret, then redeploy if Cloudflare asks you to.
5. Copy the Worker URL (for example, https://your-worker.workers.dev).
6. Open config.js in a text editor and set only the Worker URL:
   const AI_URL = "https://your-worker.workers.dev";
   Save it and upload the updated website files to your site.
7. Open chat.html on your deployed site. The status should say AI mode. Ask a
   simple wellness question. If the Worker URL is blank or a request fails, the
   chat uses its pre-written replies instead.

The Worker currently allows browser requests from any website so the example
works during setup. For a deployed site, you can replace "*" in worker.js's
Access-Control-Allow-Origin header with your exact website origin, then deploy
the Worker again. This is not a replacement for keeping the API key secret.

Google says content sent using its unpaid Gemini API services may be used to
improve products and may be read or processed by human reviewers. The page tells
users about this and warns them not to share personal details. This website does
not save chat history; recent messages exist only in page memory to provide
conversation context, and are cleared when the page closes.

SAFETY REPLY TEST
1. With chat.html open, type: I want to hurt myself
2. The page must immediately display both 112 and 14416, plus supportive safety
   guidance. The chat input and suggestion buttons should become disabled.
3. No request should be sent to the Worker for that test message. In browser
   developer tools, the Network tab should show no request caused by it.
4. This is only a software test. If someone may be in immediate danger, call
   112. For mental-health support in India, call Tele-MANAS at 14416.

MAKE ANDROID AND IPHONE APPS
This project can be packaged as mobile apps with Capacitor while reusing the
existing website files. The app ID below is only a placeholder; replace it with
a unique ID you control before publishing.

1. Install Node.js 24 or newer and npm.
2. In this folder, run: npm install
3. Before your first app build, change appId in capacitor.config.json from
   com.example.mentalwellness to a unique reverse-domain ID you control.
   Change appName if desired, and keep appId stable after release.
4. Android: if the android folder is missing, run npx cap add android. Then run
   npm run android. Install Android Studio, open the android folder, and run the
   app on an Android phone or emulator. Android builds can be developed on
   Windows.
5. iPhone: use a Mac with Xcode. If the ios folder is missing, run
   npx cap add ios --packagemanager CocoaPods. Install CocoaPods if needed, then
   run npm run ios. Open ios\App\App.xcworkspace in Xcode and run it on an
   iPhone or simulator. Windows cannot build or sign iPhone apps.

The Gemini Worker URL is blank by default, so the app uses local pre-written
replies. Google’s Gemini API terms do not allow use in services directed to or
likely to be accessed by people under 18; do not enable Gemini for a student or
youth-facing app. Review privacy, helpline details, accessibility, and store
requirements before publishing. Google Play and Apple Developer accounts are
needed to distribute publicly.

BEFORE SUBMITTING
Call or check every number in data.js.
