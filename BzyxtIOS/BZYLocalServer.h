#import <Foundation/Foundation.h>
#import <WebKit/WebKit.h>
// 用 WKURLSchemeHandler 在 App 进程内直接响应 bzyxt://local/* 请求，
// 等价替代 Android 上的 Node.js 127.0.0.1:9898 服务（iOS 不允许内嵌可执行 Node 进程）。
@interface BZYLocalServer : NSObject <WKURLSchemeHandler>
+ (instancetype)shared;
- (void)startWithRoot:(NSString *)root;
@end
