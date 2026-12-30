# WebView bridge must keep its JS-facing names.
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
