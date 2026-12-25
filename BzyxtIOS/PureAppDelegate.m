#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>

@interface AppDelegate : UIResponder <UIApplicationDelegate>
@property (strong, nonatomic) UIWindow *window;
@end

@implementation AppDelegate
- (BOOL)application:(UIApplication *)application
didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {
    self.window = [[UIWindow alloc] initWithFrame:[UIScreen mainScreen].bounds];
    WKWebView *web = [[WKWebView alloc] initWithFrame:self.window.bounds];
    [web loadHTMLString:@"<html><body style='background:#222;color:#0f0;font-size:48px;text-align:center;margin-top:120px'>PURE OK</body></html>" baseURL:nil];
    UIViewController *vc = [[UIViewController alloc] init];
    vc.view = web;
    self.window.rootViewController = vc;
    [self.window makeKeyAndVisible];
    return YES;
}
@end
