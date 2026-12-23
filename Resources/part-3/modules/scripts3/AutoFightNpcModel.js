AutoFightNpcModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4894bEd1etJiYq4ajs2z4rM", "AutoFightNpcModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AutoFightNpcModel = void 0;
var i = t("../../scripts/net/NetMgr"), s = t("../net3/HttpConst3"), n = function() {
function t() {}
t.prototype.reqSetState = function(t) {
i.NetMgr.http.sendRequest(s.HttpConst3.CHANGE_AUTOMATICFIGHT, {
state: t
});
};
return t;
}();
o.AutoFightNpcModel = new n();
cc._RF.pop();
}, {
"../../scripts/net/NetMgr": void 0,
"../net3/HttpConst3": "HttpConst3"
} ],