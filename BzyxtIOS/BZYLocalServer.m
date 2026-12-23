#import "BZYLocalServer.h"

@interface BZYLocalServer ()
@property (nonatomic, copy) NSString *root;
@property (nonatomic, strong) NSMutableDictionary *save;   // 本地存档，落盘到 Documents/save.json
@end

@implementation BZYLocalServer
+ (instancetype)shared { static BZYLocalServer *s; static dispatch_once_t o; dispatch_once(&o, ^{ s = [self new]; }); return s; }
- (instancetype)init { if ((self = [super init])) { _save = [NSMutableDictionary dictionary]; } return self; }

- (void)startWithRoot:(NSString *)root {
    self.root = root;
    NSString *p = [NSSearchPathForDirectoriesInDomains(NSDocumentDirectory, NSUserDomainMask, YES).firstObject
                   stringByAppendingPathComponent:@"save.json"];
    NSData *d = [NSData dataWithContentsOfFile:p];
    if (d) { id j = [NSJSONSerialization JSONObjectWithData:d options:0 error:nil]; if ([j isKindOfClass:[NSDictionary class]]) self.save = [j mutableCopy]; }
}

- (void)webView:(WKWebView *)webView startURLSchemeTask:(id<WKURLSchemeTask>)task {
    NSURL *u = task.request.URL;
    NSString *path = u.path.length ? u.path : @"/index.html";
    if ([path isEqualToString:@"/cheat"] && [task.request.HTTPMethod isEqualToString:@"POST"]) {
        // 作弊接口：自定义金条数量，写回本地存档
        NSDictionary *body = [NSJSONSerialization JSONObjectWithData:task.request.HTTPBody ?: [NSData data] options:0 error:nil];
        NSString *action = body[@"action"] ?: @"";
        NSInteger amount = [body[@"amount"] integerValue];
        NSInteger gold = [self.save[@"curGold"] integerValue];
        NSInteger yuanbao = [self.save[@"curYuanbao"] integerValue];
        if ([action isEqualToString:@"addgold"] || [action isEqualToString:@"gold"]) gold += amount ?: 10000;
        else if ([action isEqualToString:@"setgold"]) gold = amount;
        else if ([action isEqualToString:@"addyuanbao"]) yuanbao += amount ?: 10000;
        self.save[@"curGold"] = @(gold);
        self.save[@"curYuanbao"] = @(yuanbao);
        [self persist];
        NSDictionary *res = @{ @"eRet": @1, @"action": action, @"gold": @(gold), @"yuanbao": @(yuanbao) };
        NSData *data = [NSJSONSerialization dataWithJSONObject:res options:0 error:nil];
        [task didReceiveResponse:[[NSURLResponse alloc] initWithURL:u MIMEType:@"application/json"
                                           expectedContentLength:data.length textEncodingName:@"utf-8"]];
        [task didReceiveData:data]; [task didFinish]; return;
    }
    NSString *file = [self.root stringByAppendingPathComponent:path];
    NSData *data = [NSData dataWithContentsOfFile:file];
    if (!data) { [task didFailWithError:[NSError errorWithDomain:@"BZY" code:404 userInfo:nil]]; return; }
    NSString *ext = file.pathExtension.lowercaseString;
    NSDictionary *mime = @{ @"html": @"text/html", @"js": @"application/javascript", @"json": @"application/json",
                            @"css": @"text/css", @"png": @"image/png", @"jpg": @"image/jpeg", @"atlas": @"text/plain" };
    [task didReceiveResponse:[[NSURLResponse alloc] initWithURL:u MIMEType:mime[ext] ?: @"application/octet-stream"
                                       expectedContentLength:data.length textEncodingName:nil]];
    [task didReceiveData:data]; [task didFinish];
}
- (void)webView:(WKWebView *)webView stopURLSchemeTask:(id<WKURLSchemeTask>)task {}
- (void)persist {
    NSString *p = [NSSearchPathForDirectoriesInDomains(NSDocumentDirectory, NSUserDomainMask, YES).firstObject
                   stringByAppendingPathComponent:@"save.json"];
    [[NSJSONSerialization dataWithJSONObject:self.save options:0 error:nil] writeToFile:p atomically:YES];
}
@end
