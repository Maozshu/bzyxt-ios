#import "BZYNodeRunner.h"
extern "C" int node_start(int argc, char *argv[]);

@implementation BZYNodeRunner

+ (void)startWithProjectDir:(NSString *)projectDir {
    NSString *docs = NSSearchPathForDirectoriesInDomains(NSDocumentDirectory, NSUserDomainMask, YES).firstObject;
    NSString *saveDir = [docs stringByAppendingPathComponent:@"data"];
    [[NSFileManager defaultManager] createDirectoryAtPath:saveDir withIntermediateDirectories:YES attributes:nil error:nil];
    setenv("BZYXT_SAVE_FILE", [[saveDir stringByAppendingPathComponent:@"save.json"] UTF8String], 1);
    setenv("PORT", "9898", 1);
    setenv("HOST", "127.0.0.1", 1);
    setenv("BZYXT_RELEASE", "0", 1);
    setenv("BZYXT_WS_PORT", "9899", 1);
    // 三个 part zip 留在 App Bundle 只读，bootstrap 从此处流式解压
    NSString *parts = [[NSBundle mainBundle] pathForResource:@"nodejs-project/parts" ofType:nil];
    if (parts) setenv("BZYXT_PARTS_DIR", [parts UTF8String], 1);

    NSThread *th = [[NSThread alloc] initWithBlock:^{
        NSString *mainPath = [projectDir stringByAppendingPathComponent:@"main.js"];
        const char *argv[] = { "node", [mainPath UTF8String] };
        node_start(2, (char **)argv);
    }];
    th.stackSize = 2 * 1024 * 1024;
    [th start];
}
@end
