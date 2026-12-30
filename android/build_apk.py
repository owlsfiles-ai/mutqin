#!/usr/bin/env python3
"""Reproducible debug APK build for the WebView app."""
import os
import shutil
import subprocess
import sys
import zipfile

ROOT = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(ROOT, "app")
ANDROID = os.path.join(ROOT, "android")
ASSETS = os.path.join(ANDROID, "assets")
BUILD = os.path.join(ANDROID, "build")
TOOLS = os.path.join(ROOT, "tools")
JDK = os.path.join(TOOLS, "jdk-17.0.21.1+2", "bin")


def run(cmd, **kwargs):
    print("+", " ".join(cmd))
    subprocess.run(cmd, check=True, **kwargs)


def main():
    if os.path.isdir(ASSETS):
        shutil.rmtree(ASSETS)
    # Exclude dead/unreachable assets (no UI path): hires dupes, scripts, docs.
    shutil.copytree(APP, ASSETS, ignore=shutil.ignore_patterns(
        "maps-hires", "generate_visuals.py", "README.md", "*.py",
        "mubarat-education-book.pdf", "mubarat-education-book.docx", "voice", "voice-aliases.js",
        "educational-plates.pdf", "maps-highres"))
    if os.path.isdir(BUILD):
        shutil.rmtree(BUILD)
    os.makedirs(os.path.join(BUILD, "classes"))
    os.makedirs(os.path.join(BUILD, "dex"))
    os.makedirs(os.path.join(BUILD, "res"))

    aapt2 = os.path.join(TOOLS, "aapt2")
    android_jar = os.path.join(TOOLS, "android-4.1.1.4.jar")
    run([aapt2, "compile", "--dir", os.path.join(ANDROID, "res"),
         "-o", os.path.join(BUILD, "res", "compiled.zip")])
    unsigned = os.path.join(BUILD, "unsigned.apk")
    run([aapt2, "link", "-o", unsigned, "-I", android_jar,
         "--manifest", os.path.join(ANDROID, "AndroidManifest.xml"),
         "-A", ASSETS, "--min-sdk-version", "24", "--target-sdk-version", "36",
         # Store educational media uncompressed for fast offline opening.
         "-0", "pdf", "-0", "png", "-0", "docx",
         os.path.join(BUILD, "res", "compiled.zip")])

    import glob as _gj
    sources = sorted(_gj.glob(os.path.join(
        ANDROID, "src", "ma", "mubarati", "app", "*.java")))
    run([os.path.join(JDK, "javac"), "-encoding", "UTF-8", "-cp", android_jar,
         "-d", os.path.join(BUILD, "classes")] + sources)
    import glob as _g
    class_files = _g.glob(os.path.join(BUILD, "classes", "**", "*.class"), recursive=True)
    run([os.path.join(JDK, "java"), "-cp", os.path.join(TOOLS, "r8.jar"),
         "com.android.tools.r8.D8", "--lib", android_jar,
         "--output", os.path.join(BUILD, "dex")] + class_files)
    with zipfile.ZipFile(unsigned, "a", zipfile.ZIP_DEFLATED) as apk:
        apk.write(os.path.join(BUILD, "dex", "classes.dex"), "classes.dex")

    # targetSdk 34 requires APK Signature Scheme v2+ (Android 11+ rejects
    # v1-only jarsigner signatures): zipalign first, then apksigner v1+v2+v3
    # with the same keystore so upgrades over earlier installs keep working.
    aligned = os.path.join(BUILD, "aligned.apk")
    env = dict(os.environ, LD_LIBRARY_PATH=TOOLS)
    run([os.path.join(TOOLS, "zipalign"), "-f", "-p", "4", unsigned, aligned], env=env)
    output = os.path.join(ROOT, "mubarati.apk")
    run([os.path.join(JDK, "java"), "-jar", os.path.join(TOOLS, "apksigner.jar"),
         "sign", "--ks", os.path.join(ANDROID, "debug.keystore"),
         "--ks-pass", "pass:android", "--key-pass", "pass:android",
         "--ks-key-alias", "androiddebugkey",
         "--v1-signing-enabled", "true", "--v2-signing-enabled", "true",
         "--v3-signing-enabled", "true", "--out", output, aligned])
    run([os.path.join(JDK, "java"), "-jar", os.path.join(TOOLS, "apksigner.jar"),
         "verify", "--verbose", output])
    badging = subprocess.run([aapt2, "dump", "badging", output],
                            check=True, text=True, capture_output=True).stdout
    print("\n".join(badging.splitlines()[:8]))
    size = os.path.getsize(output)
    print(f"APK {output} {size} bytes {size / 1024 / 1024:.2f} MiB")
    if not (150 * 1024 * 1024 <= size <= 220 * 1024 * 1024):
        print("ERROR: APK size outside 150-220 MiB", file=sys.stderr)
        return 1
    with zipfile.ZipFile(output) as apk:
        names = apk.namelist()
        required = ["AndroidManifest.xml", "classes.dex", "assets/index.html",
                    "assets/maps-v2/01-morocco-regions.png",
                    "assets/lessons-extra.js", "assets/boards-data.js"]
        missing = [name for name in required if name not in names]
        icons = [name for name in names if "ic_launcher" in name]
        print("entries", len(names), "icons", icons)
        if missing or not icons:
            print("ERROR missing", missing, file=sys.stderr)
            return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
