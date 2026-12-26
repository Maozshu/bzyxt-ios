#!/bin/bash
# 把 NodeMobile.framework/NodeMobile (MH_DYLIB) 转成静态库并链入主程序，IPA 无 dylib
set -e
SDK=$(xcrun --sdk iphoneos --show-sdk-path)
cd "$(dirname "$0")"
FW=NodeMobile.xcframework/ios-arm64/NodeMobile.framework/NodeMobile

# 从 dylib 中提取所有目标文件（用 ld -r 合并成一个可重定位对象）
xcrun -sdk iphoneos ld -arch arm64 -r -o node_static.o "$FW"
echo "=== node_static.o ==="
file node_static.o

mkdir -p build/Payload/BzyxtIOS.app
cat > _node_start.mm <<'EOF'
#include <node.h>
extern "C" int node_start(int argc, char *argv[]) {
  return node::Start(argc, argv);
}
EOF

xcrun -sdk iphoneos clang -arch arm64 \
  -isysroot "$SDK" -miphoneos-version-min=13.0 -fobjc-arc \
  -framework UIKit -framework WebKit -framework Foundation \
  -o build/Payload/BzyxtIOS.app/BzyxtIOS \
  BzyxtIOS/main.m BzyxtIOS/AppDelegate.m BzyxtIOS/BZYNodeRunner.m \
  _node_start.mm node_static.o

echo "=== linked executable ==="
file build/Payload/BzyxtIOS.app/BzyxtIOS
otool -L build/Payload/BzyxtIOS.app/BzyxtIOS

cp BzyxtIOS/Info.plist build/Payload/BzyxtIOS.app/Info.plist
mkdir -p build/Payload/BzyxtIOS.app/nodejs-project
cp bootstrap_main.js build/Payload/BzyxtIOS.app/nodejs-project/main.js
(cd build && zip -qry BzyxtIOS.ipa Payload)
echo "=== STATIC IPA ==="
ls -lh build/BzyxtIOS.ipa
