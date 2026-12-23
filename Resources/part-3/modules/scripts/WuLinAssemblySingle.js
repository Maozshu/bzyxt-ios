WuLinAssemblySingle: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "15cdfgjQqtKfIWeV8ZpJCjL", "WuLinAssemblySingle");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WulinAssemblySingle = void 0;
var i = t("../../net/Net"), n = t("../WorldChatModel"), r = t("../SServerFightModel"), a = t("../MultiPlayerModel"), s = t("../../gui/uicomponents/Alert"), l = t("../../gameconfigs/LangMgr"), c = t("../../mgrs/LoginMgr"), p = function() {
function e() {
this.name = "wulinAssembly";
this.netState = 0;
this.curSocketState = 0;
this.name = "wulinAssembly";
this.netState = 0;
this.curSocketState = 0;
}
e.prototype.connectWork = function() {
if (i.Net.isInit) {
this.netState = 1;
this.successConnect();
} else i.Net.connectWebSocket();
};
e.prototype.reconnectWork = function() {};
e.prototype.successConnect = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../../scripts3/mgrs3/WuLinAssemblyMgr");
}).then(function(t) {
var o = t.WuLinAssemblyMgr;
if (0 == e.netState) {
e.netState = 1;
o.onConnectSuccess();
} else {
2 == e.curSocketState && (1 == n.WorldChatModel.curChatType ? n.WorldChatModel.reqOpenChatChannel("WorldChannel") : 2 == n.WorldChatModel.curChatType ? n.WorldChatModel.reqOpenChatChannel("PrivateChannel") : 1e3 == n.WorldChatModel.curChatType && n.WorldChatModel.reqOpenChatChannel("SceneChannel"));
1 == o.getConnectType() ? a.MultiPlayerModel.reqEnterMapScene(r.SServerFightModel.sceneID, 1) : t.WuLinAssemblyMgr.onReconnectSuccess();
}
});
};
e.prototype.closeConnect = function() {
this.netState = 0;
this.curSocketState = 0;
i.Net.handCloseNetWork();
Promise.resolve().then(function() {
return t("../../../scripts3/mgrs3/WuLinAssemblyMgr");
}).then(function(t) {
t.WuLinAssemblyMgr.onCloseConnect();
});
};
e.prototype.connectFailed = function() {
s.default.show(l.getText(1501), [ {
name: l.getText(332),
flag: 0
} ], function() {
c.LoginMgr.relogin();
}, "", !1);
};
e.prototype.getName = function() {
return this.name;
};
e.prototype.setSceneId = function() {};
e.prototype.setConnectState = function(t) {
this.curSocketState = t;
};
return e;
}();
o.WulinAssemblySingle = new p();
cc._RF.pop();
}, {
"../../../scripts3/mgrs3/WuLinAssemblyMgr": void 0,
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/LoginMgr": "LoginMgr",
"../../net/Net": "Net",
"../MultiPlayerModel": "MultiPlayerModel",
"../SServerFightModel": "SServerFightModel",
"../WorldChatModel": "WorldChatModel"
} ],