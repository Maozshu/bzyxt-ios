#!/bin/bash
# macOS + Xcode 编译 arm64 iOS App（内嵌 NodeMobile + 原版 server.js），打未签名 IPA 供全能签重签
set -e
APP=BzyxtIOS
SDK=$(xcrun --sdk iphoneos --show-sdk-path)
MINOS=13.0
FW=NodeMobile.xcframework/ios-arm64/NodeMobile.framework

rm -rf build && mkdir -p "build/$APP.app"

# 编译 arm64 Mach-O，链接内嵌 NodeMobile.framework
xcrun -sdk iphoneos clang -arch arm64 \
  -isysroot "$SDK" -miphoneos-version-min=$MINOS \
  -F NodeMobile.xcframework/ios-arm64 \
  -framework NodeMobile -framework UIKit -framework WebKit -framework Foundation \
  -o "build/$APP.app/$APP" \
  "$APP/main.m" "$APP/AppDelegate.m" "$APP/BZYNodeRunner.m"

cp "$APP/Info.plist" "build/$APP.app/Info.plist"
# 内嵌 Node 引擎 framework
mkdir -p "build/$APP.app/Frameworks"
cp -R "$FW" "build/$APP.app/Frameworks/NodeMobile.framework"
# 游戏资源（nodejs-project）
cp -R Resources "build/$APP.app/nodejs-project"

# 不签名打 IPA，交由全能签重签安装
mkdir -p build/Payload
cp -R "build/$APP.app" build/Payload/
(cd build && zip -qry BzyxtIOS.ipa Payload)
echo "IPA: build/BzyxtIOS.ipa"
ls -lh build/BzyxtIOS.ipa
