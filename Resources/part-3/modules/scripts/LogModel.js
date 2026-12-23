LogModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "405c29SDbVPxJZ62JdOJzj/", "LogModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.logModel = void 0;
var i = t("../net/HttpConst"), n = t("../net/NetMgr"), r = function() {
function t() {
this.errTs = 0;
if (jsb) {
var t = this;
cc._throw = function(e) {
console.error(e.stack);
try {
var o = Date.now(), i = t.errTs;
t.errTs = o;
o - i > 1e4 && t.sendLogReq("js error>>>" + o + ">> Msg: " + e.message + " - stack: " + e.stack);
} catch (t) {
console.error(t.stack);
}
};
}
}
t.prototype.sendLogReq = function(t) {
var e = {
loginfo: t,
flag: 0,
macAddress: ""
};
n.NetMgr.http.sendRequest(i.HttpConst.GAME_LOG, e, null, !1, !1, !1);
};
return t;
}();
o.logModel = new r();
cc._RF.pop();
}, {
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr"
} ],