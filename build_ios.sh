#!/bin/bash
# macOS + Xcode 编译 arm64 iOS App（内嵌 NodeMobile + bootstrap main.js），打未签名 IPA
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
  -Wl,-rpath,@loader_path/Frameworks \
  -o "build/$APP.app/$APP" \
  "$APP/main.m" "$APP/AppDelegate.m" "$APP/BZYNodeRunner.m"

cp "$APP/Info.plist" "build/$APP.app/Info.plist"
mkdir -p "build/$APP.app/Frameworks"
cp -R "$FW" "build/$APP.app/Frameworks/NodeMobile.framework"

# 极简 nodejs-project：只放 bootstrap main.js（资源由 parts/*.zip 首次启动解压）
mkdir -p "build/$APP.app/nodejs-project" "build/$APP.app/parts"
cp bootstrap_main.js "build/$APP.app/nodejs-project/main.js"

# 三个完整 part zip 作为整文件放入（IPA 仅 ~10 个条目，全能签可轻松重签）
cp Resources/part-1.zip "build/$APP.app/nodejs-project/parts/part-1.zip" 2>/dev/null || true
cp Resources/part-2.zip "build/$APP.app/nodejs-project/parts/part-2.zip" 2>/dev/null || true
cp Resources/part-3.zip "build/$APP.app/nodejs-project/parts/part-3.zip" 2>/dev/null || true

mkdir -p build/Payload
cp -R "build/$APP.app" build/Payload/
(cd build && zip -qry BzyxtIOS.ipa Payload)
echo "IPA: build/BzyxtIOS.ipa"
ls -lh build/BzyxtIOS.ipa
