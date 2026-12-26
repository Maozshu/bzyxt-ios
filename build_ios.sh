#!/bin/bash
# 探测：把 NodeMobile 的 Mach-O 当作静态对象链接进主程序（无 dylib）
set -e
SDK=$(xcrun --sdk iphoneos --show-sdk-path)
FW=NodeMobile.xcframework/ios-arm64/NodeMobile.framework/NodeMobile
echo "=== file ==="
file "$FW"
cat > _t.m <<'EOF'
#import <Foundation/Foundation.h>
int node_start(int argc, char *argv[]);
int main(int argc, char *argv[]) { @autoreleasepool { node_start(argc, argv); return 0; } }
EOF
xcrun -sdk iphoneos clang -arch arm64 -isysroot "$SDK" \
  -miphoneos-version-min=13.0 -fobjc-arc \
  -framework UIKit -framework Foundation \
  -o _t_bin _t.m "$FW" 2>&1 | head -40 || true
if [ -f _t_bin ]; then
  echo "=== STATIC LINK OK ==="
  file _t_bin
  otool -L _t_bin
  mkdir -p build
  zip -qry build/probe.zip _t_bin
else
  echo "=== STATIC LINK FAILED ==="
fi
