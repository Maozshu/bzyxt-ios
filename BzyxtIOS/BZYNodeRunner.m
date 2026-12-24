#import "BZYNodeRunner.h"
#import <NodeMobile/NodeMobile.h>

@implementation BZYNodeRunner

+ (void)startWithProjectDir:(NSString *)projectDir {
    // 把存档目录指向 App 的 Documents/data，使 save.json 本地保留
    NSString *docs = NSSearchPathForDirectoriesInDomains(NSDocumentDirectory, NSUserDomainMask, YES).firstObject;
    NSString *saveDir = [docs stringByAppendingPathComponent:@"data"];
    [[NSFileManager defaultManager] createDirectoryAtPath:saveDir withIntermediateDirectories:YES attributes:nil error:nil];
    setenv("BZYXT_SAVE_FILE", [[saveDir stringByAppendingPathComponent:@"save.json"] UTF8String], 1);
    setenv("PORT", "9898", 1);
    setenv("HOST", "127.0.0.1", 1);
    setenv("BZYXT_RELEASE", "0", 1);
    setenv("BZYXT_WS_PORT", "9899", 1);

    NSThread *th = [[NSThread alloc] initWithBlock:^{
        NSString *mainPath = [projectDir stringByAppendingPathComponent:@"main.js"];
        const char *argv[] = { "node", [mainPath UTF8String] };
        node_start(2, (char **)argv);
    }];
    th.stackSize = 2 * 1024 * 1024;
    [th start];
}
@end
