#!/bin/bash
# 纯 UIKit 诊断壳：不含 NodeMobile.framework、不含 Node、不含资源
set -e
SDK=$(xcrun --sdk iphoneos --show-sdk-path)
rm -rf build && mkdir -p build/Payload/Pure.app
cat > _PureApp.m <<'EOF'
#import <UIKit/UIKit.h>
@interface PureDelegate : UIResponder <UIApplicationDelegate>
@property (strong, nonatomic) UIWindow *window;
@end
@implementation PureDelegate
- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {
  self.window = [[UIWindow alloc] initWithFrame:[UIScreen mainScreen].bounds];
  UIView *v = [[UIView alloc] initWithFrame:self.window.bounds];
  v.backgroundColor = [UIColor colorWithRed:0.1 green:0.2 blue:0.1 alpha:1];
  UILabel *l = [[UILabel alloc] initWithFrame:CGRectMake(0, 120, self.window.bounds.size.width, 80)];
  l.text = @"PURE OK";
  l.textColor = [UIColor greenColor];
  l.font = [UIFont systemFontOfSize:48];
  l.textAlignment = NSTextAlignmentCenter;
  [v addSubview:l];
  UIViewController *vc = [[UIViewController alloc] init];
  vc.view = v;
  self.window.rootViewController = vc;
  [self.window makeKeyAndVisible];
  return YES;
}
@end
EOF
cat > _PureMain.m <<'EOF'
#import <UIKit/UIKit.h>
int main(int argc, char *argv[]) { @autoreleasepool { return UIApplicationMain(argc, argv, nil, @"PureDelegate"); } }
EOF
cat > _PureInfo.plist <<'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>CFBundleIdentifier</key><string>com.bzyxt.pure</string>
<key>CFBundleName</key><string>Pure</string>
<key>CFBundleExecutable</key><string>Pure</string>
<key>CFBundleShortVersionString</key><string>1.0</string>
<key>CFBundleVersion</key><string>1</string>
<key>MinimumOSVersion</key><string>13.0</string>
<key>UILaunchScreen</key><dict/>
</dict></plist>
EOF
xcrun -sdk iphoneos clang -arch arm64 -isysroot "$SDK" \
  -miphoneos-version-min=13.0 -fobjc-arc \
  -framework UIKit -framework Foundation \
  -o build/Payload/Pure.app/Pure _PureMain.m _PureApp.m
cp _PureInfo.plist build/Payload/Pure.app/Info.plist
(cd build && zip -qry BzyxtIOS.ipa Payload)
ls -lh build/BzyxtIOS.ipa
