#import "AppDelegate.h"
#import "BZYLocalServer.h"
#import <WebKit/WebKit.h>

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application
didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {
    // 在内存中挂载从 APK 解出的 nodejs-project 资源，并启动本地 HTTP 服务（127.0.0.1:9898）
    [[BZYLocalServer shared] startWithRoot:[[NSBundle mainBundle] pathForResource:@"nodejs-project" ofType:nil]];

    self.window = [[UIWindow alloc] initWithFrame:[UIScreen mainScreen].bounds];
    WKWebViewConfiguration *cfg = [[WKWebViewConfiguration alloc] init];
    [cfg setURLSchemeHandler:[BZYLocalServer shared] forURLScheme:@"bzyxt"];
    WKWebView *web = [[WKWebView alloc] initWithFrame:self.window.bounds configuration:cfg];
    web.scrollView.contentInsetAdjustmentBehavior = UIScrollViewContentInsetAdjustmentNever;
    NSURL *url = [NSURL URLWithString:@"bzyxt://local/?imgcanvas=1"];
    [web loadRequest:[NSURLRequest requestWithURL:url]];
    UIViewController *vc = [[UIViewController alloc] init];
    vc.view = web;
    self.window.rootViewController = vc;
    [self.window makeKeyAndVisible];
    return YES;
}
@end
