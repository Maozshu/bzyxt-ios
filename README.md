# 暴走英雄坛 iOS 移植骨架

## 不能直接把 APK 转 IPA 的原因
- `classes.dex` / `AndroidManifest.xml` / `lib*.so`（含 `libnode.so`）是 Android/ELF 格式，iOS 需要 Mach-O + Objective-C/Swift。
- Android WebView ≠ WKWebView，Android 内嵌 Node 进程在 iOS 上受代码签名/JIT 限制无法直接运行。

## 可复用的部分（已提取到 Resources/）
- `harness/`（index.html、server.js、harness.js、配置 JSON）—— 纯 JS/HTML
- `configs/`、`configs_new2/`、`apk/assets/`、`full/assets/`、`modules/` —— Cocos 脚本与配置
- 作弊器逻辑（`/cheat` 接口、自定义金条、本地存档）已迁到 `BZYLocalServer.m`

## 在 macOS 上编译
1. 需要 Xcode + Apple Developer 账号（签名 IPA 必需，Windows 无法生成合法 IPA 签名）。
2. 修改 `build_ios.sh` 里的签名证书名和 `Info.plist` / `Bzyxt.entitlements` 里的 TEAMID。
3. `bash build_ios.sh`，产出 `build/BzyxtIOS.ipa`。

## 仍需补齐的工作
- `BZYLocalServer.m` 目前是静态文件 + `/cheat` 的原生实现；原 `server.js` 的 AES+LZString 协议、Cocos bundle 解密、WebSocket 对战需要按同样方式移植（或在 iOS 上用 JavaScriptCore 直接跑 `server.js`，替换 fs/path 为内存虚拟文件系统）。
- 图片/音频/spine 等二进制资源未随本脚本提取，需从 `part-1/2/3.zip` 全量解出后加入 Bundle。
