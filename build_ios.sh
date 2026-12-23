#!/bin/bash
# macOS + Xcode 交叉编译 arm64 iOS App 并打成 IPA（无签名，供全能签重签）
set -e
APP=BzyxtIOS
SDK=$(xcrun --sdk iphoneos --show-sdk-path)
CC="xcrun -sdk iphoneos clang"
MINOS=13.0

rm -rf build && mkdir -p "build/$APP.app"

# 编译 arm64 iOS Mach-O 可执行文件（链接 UIKit / WebKit / Foundation）
xcrun -sdk iphoneos clang -arch arm64 \
  -isysroot "$SDK" -miphoneos-version-min=$MINOS \
  -fobjc-arc -framework UIKit -framework WebKit -framework Foundation \
  -o "build/$APP.app/$APP" \
  "$APP/main.m" "$APP/AppDelegate.m" "$APP/BZYLocalServer.m"

cp "$APP/Info.plist" "build/$APP.app/Info.plist"
cp -R Resources "build/$APP.app/nodejs-project"

# 不签名直接打 IPA，由用户设备上的「全能签」重签安装
mkdir -p build/Payload
cp -R "build/$APP.app" build/Payload/
(cd build && zip -qry BzyxtIOS.ipa Payload)
echo "IPA: build/BzyxtIOS.ipa"
ls -lh build/BzyxtIOS.ipa
