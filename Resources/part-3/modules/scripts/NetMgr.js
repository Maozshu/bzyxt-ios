NetMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fa642eyYT5BcochPhRD/Apf", "NetMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NetMgr = void 0;
var i = t("./MadHttpClient"), n = t("./ChatPkHttp"), r = t("./MadHttpClientNew");
o.NetMgr = {
selectHttp: new i.MadHttpClient(),
loginHttp: new r.MadHttpClientNew(),
http: new r.MadHttpClientNew(),
chatPkHttp: new n.ChatPkHttp(),
chatFightHttp: new n.ChatPkHttp(),
wulinHttp: new n.ChatPkHttp()
};
cc._RF.pop();
}, {
"./ChatPkHttp": "ChatPkHttp",
"./MadHttpClient": "MadHttpClient",
"./MadHttpClientNew": "MadHttpClientNew"
} ],