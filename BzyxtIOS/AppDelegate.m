#import "AppDelegate.h"
#import "BZYNodeRunner.h"
#import <WebKit/WebKit.h>

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application
didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {
    NSString *docs = NSSearchPathForDirectoriesInDomains(NSDocumentDirectory, NSUserDomainMask, YES).firstObject;
    NSString *proj = [docs stringByAppendingPathComponent:@"nodejs-project"];
    NSFileManager *fm = [NSFileManager defaultManager];
    [fm createDirectoryAtPath:proj withIntermediateDirectories:YES attributes:nil error:nil];

    // 只拷贝极小的 bootstrap main.js（绝不整体拷贝 1GB 的 parts zip）
    NSString *bundleMain = [[[NSBundle mainBundle] pathForResource:@"nodejs-project" ofType:nil]
                            stringByAppendingPathComponent:@"main.js"];
    NSString *docMain = [proj stringByAppendingPathComponent:@"main.js"];
    if (bundleMain && ![fm fileExistsAtPath:docMain]) {
        [fm copyItemAtPath:bundleMain toPath:docMain error:nil];
    }

    // 启动内嵌 Node 服务器（127.0.0.1:9898）
    [BZYNodeRunner startWithProjectDir:proj];

    self.window = [[UIWindow alloc] initWithFrame:[UIScreen mainScreen].bounds];
    WKWebViewConfiguration *cfg = [[WKWebViewConfiguration alloc] init];
    [cfg.preferences setJavaScriptEnabled:YES];
    WKWebView *web = [[WKWebView alloc] initWithFrame:self.window.bounds configuration:cfg];
    web.scrollView.contentInsetAdjustmentBehavior = UIScrollViewContentInsetAdjustmentNever;
    dispatch_async(dispatch_get_global_queue(DISPATCH_QUEUE_PRIORITY_DEFAULT, 0), ^{
        for (int i = 0; i < 120; i++) {
            NSURL *u = [NSURL URLWithString:@"http://127.0.0.1:9898/"];
            NSURLRequest *r = [NSURLRequest requestWithURL:u cachePolicy:NSURLRequestReloadIgnoringCacheData timeoutInterval:1];
            NSURLResponse *resp = nil; NSError *err = nil;
            [NSURLConnection sendSynchronousRequest:r returningResponse:&resp error:&err];
            if (resp && [(NSHTTPURLResponse *)resp statusCode] == 200) {
                dispatch_async(dispatch_get_main_queue(), ^{
                    [web loadRequest:[NSURLRequest requestWithURL:u]];
                });
                return;
            }
            [NSThread sleepForTimeInterval:0.3];
        }
    });
    UIViewController *vc = [[UIViewController alloc] init];
    vc.view = web;
    self.window.rootViewController = vc;
    [self.window makeKeyAndVisible];
    return YES;
}
@end
