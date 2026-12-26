#!/bin/bash
# macOS + Xcode：编译 arm64，给内嵌 NodeMobile.framework ad-hoc 签名（否则全能签只签主程序导致启动即崩）
set -e
APP=BzyxtIOS
SDK=$(xcrun --sdk iphoneos --show-sdk-path)
MINOS=13.0
FW=NodeMobile.xcframework/ios-arm64/NodeMobile.framework

rm -rf build && mkdir -p "build/$APP.app"

xcrun -sdk iphoneos clang -arch arm64 \
  -isysroot "$SDK" -miphoneos-version-min=$MINOS \
  -F NodeMobile.xcframework/ios-arm64 \
  -framework NodeMobile -framework UIKit -framework WebKit -framework Foundation \
  -Wl,-rpath,@executable_path/Frameworks \
  -o "build/$APP.app/$APP" \
  "$APP/main.m" "$APP/AppDelegate.m" "$APP/BZYNodeRunner.m"

cp "$APP/Info.plist" "build/$APP.app/Info.plist"
mkdir -p "build/$APP.app/Frameworks"
cp -R "$FW" "build/$APP.app/Frameworks/NodeMobile.framework"

# 关键：给 dylib 做 ad-hoc 签名，使全能签重签主程序时 dyld 能加载它
codesign --force --sign - --timestamp=none \
  "build/$APP.app/Frameworks/NodeMobile.framework/NodeMobile"
codesign --force --sign - --timestamp=none \
  "build/$APP.app/Frameworks/NodeMobile.framework"

mkdir -p "build/$APP.app/nodejs-project"
cp bootstrap_main.js "build/$APP.app/nodejs-project/main.js"

mkdir -p build/Payload
cp -R "build/$APP.app" build/Payload/
(cd build && zip -qry BzyxtIOS.ipa Payload)
echo "IPA: build/BzyxtIOS.ipa"
ls -lh build/BzyxtIOS.ipa
