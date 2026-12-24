#import <Foundation/Foundation.h>
// 在后台线程启动内嵌 Node.js 引擎，运行原版 main.js -> harness/server.js
@interface BZYNodeRunner : NSObject
+ (void)startWithProjectDir:(NSString *)projectDir;
@end
