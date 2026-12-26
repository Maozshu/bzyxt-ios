#!/bin/bash
# 从 nodejs-mobile 源码编译静态库，把 Node 引擎静态链接进主程序（IPA 无 dylib）
set -e
SDK=$(xcrun --sdk iphoneos --show-sdk-path)
cd "$(dirname "$0")"

if [ ! -d nm_src ]; then
  git clone --depth 1 --branch nodejs-mobile-v0.3.3 \
    https://github.com/janeasystems/nodejs-mobile.git nm_src
fi

cd nm_src
if [ ! -f out/Release/libnode.a ]; then
  # Python 3.12 移除了 distutils，改为 shutil.which
  sed -i '' 's/from distutils.spawn import find_executable as which/from shutil import which/' configure
  sed -i '' 's/if sys.version_info\[:2\] != (2, 7):/if False:/' configure
  # Python 3.12 移除了 pipes 模块；提供 shlex.quote 兼容
  echo 'import shlex, sys, types; _p = types.ModuleType("pipes"); _p.quote = shlex.quote; sys.modules["pipes"] = _p' > _compat.py
  { echo 'import _compat'; cat configure.py; } > configure.py.new && mv configure.py.new configure.py
  export GYP_DEFINES="target_arch=arm64 host_os=mac target_os=ios"
  python3 ./configure --dest-os=ios --dest-cpu=arm64 --with-intl=none \
    --cross-compiling --enable-static --openssl-no-asm \
    --v8-options=--jitless --without-node-code-cache --without-node-snapshot
  make -j$(sysctl -n hw.ncpu)
fi
cd ..

LIBS=$(ls nm_src/out/Release/*.a | tr '\n' ' ')
echo "STATIC LIBS: $LIBS"

mkdir -p build/Payload/BzyxtIOS.app
xcrun -sdk iphoneos clang -arch arm64 \
  -isysroot "$SDK" -miphoneos-version-min=13.0 -fobjc-arc \
  -Inm_src/src -Inm_src/deps/v8/include -Inm_src/deps/uv/include \
  -framework UIKit -framework WebKit -framework Foundation \
  -o build/Payload/BzyxtIOS.app/BzyxtIOS \
  BzyxtIOS/main.m BzyxtIOS/AppDelegate.m BzyxtIOS/BZYNodeRunner.m \
  _node_start.mm \
  -Wl,-force_load,nm_src/out/Release/libnode.a \
  $LIBS

cp BzyxtIOS/Info.plist build/Payload/BzyxtIOS.app/Info.plist
mkdir -p build/Payload/BzyxtIOS.app/nodejs-project
cp bootstrap_main.js build/Payload/BzyxtIOS.app/nodejs-project/main.js
(cd build && zip -qry BzyxtIOS.ipa Payload)
echo "=== STATIC IPA ==="
ls -lh build/BzyxtIOS.ipa
