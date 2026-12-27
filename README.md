# Chess Arrow WebView APK

Android app that opens Chess.com in a WebView and injects the floating Arrow toggle script.

## Build APK using GitHub Actions
1. Open the repository's **Actions** tab.
2. Choose **Android APK Build**.
3. Press **Run workflow** on the main branch.
4. Open the completed workflow run and download the **chess-arrow-debug-apk** artifact.
5. Extract the artifact ZIP, then install app-debug.apk on your Android phone.

A push to main also starts the workflow automatically.

## Build configuration
- Android Gradle Plugin 8.7.3
- Gradle 8.9
- JDK 17
- compileSdk/targetSdk 35, minSdk 23

Note: The app automatically injects the supplied arrow.js into Chess.com WebView. Chess.com may change its board DOM/events, so test the arrow gesture on a casual board; behavior is not guaranteed for every site update.
