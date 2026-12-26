#!/bin/bash
# 把 NodeMobile.framework/NodeMobile (MH_DYLIB) 用 ld -r 转成静态对象并链入主程序，IPA 无 dylib
set -e
SDK=$(xcrun --sdk iphoneos --show-sdk-path)
cd "$(dirname "$0")"
FW=NodeMobile.xcframework/ios-arm64/NodeMobile.framework/NodeMobile

xcrun -sdk iphoneos ld -arch arm64 -r -o node_static.o "$FW" 2>&1 | grep -v 'ignoring unexpected dylib' || true
echo "=== node_static.o ==="
file node_static.o

mkdir -p build/Payload/BzyxtIOS.app
cat > _node_start.mm <<'EOF'
extern "C" int node_start(int argc, char *argv[]);
// node_start 已由 node_static.o 提供，这里仅占位确保 C++ 链接
EOF

xcrun -sdk iphoneos clang -arch arm64 \
  -isysroot "$SDK" -miphoneos-version-min=13.0 -fobjc-arc \
  -framework UIKit -framework WebKit -framework Foundation \
  -o build/Payload/BzyxtIOS.app/BzyxtIOS \
  BzyxtIOS/main.m BzyxtIOS/AppDelegate.m BzyxtIOS/BZYNodeRunner.m \
  node_static.o

echo "=== linked executable ==="
file build/Payload/BzyxtIOS.app/BzyxtIOS
otool -L build/Payload/BzyxtIOS.app/BzyxtIOS

cp BzyxtIOS/Info.plist build/Payload/BzyxtIOS.app/Info.plist
mkdir -p build/Payload/BzyxtIOS.app/nodejs-project
cp bootstrap_main.js build/Payload/BzyxtIOS.app/nodejs-project/main.js
(cd build && zip -qry BzyxtIOS.ipa Payload)
echo "=== STATIC IPA ==="
ls -lh build/BzyxtIOS.ipa
