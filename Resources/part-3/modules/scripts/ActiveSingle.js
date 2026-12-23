ActiveSingle: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "00b25+X/rhHSL3Q4XrzvaXm", "ActiveSingle");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ActiveSingle = void 0;
var i = t("../../net/Net"), n = t("./../WorldChatModel"), r = t("../../mgrs/BundleMgr"), a = t("../../mgrs/LayerMgr"), s = t("../../core/ui/mgrs/PopUpMgr"), l = t("./WebSocketFactory"), c = function() {
function t() {
this.name = "active";
this.netState = 0;
this.curSocketState = 0;
this.sceneId = 0;
this.name = "active";
this.netState = 0;
this.curSocketState = 0;
this.sceneId = 0;
}
t.prototype.connectWork = function() {
i.Net.isInit ? this.openSelectLineUI() : i.Net.connectWebSocket();
};
t.prototype.reconnectWork = function() {
var t = n.WorldChatModel.curChatType, e = {
1: "WorldChannel",
2: "PrivateChannel",
1e3: "SceneChannel",
2e3: "TeamChannel"
};
e.hasOwnProperty(t) && n.WorldChatModel.reqOpenChatChannel(e[t]);
};
t.prototype.successConnect = function() {
0 == this.netState ? this.openSelectLineUI() : this.reconnectWork();
};
t.prototype.openSelectLineUI = function() {
r.default.prefabs.load("huashan/ChooseLine", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("SelectChannelUI");
s.PopUpMgr.addPopUp(o, a.LayerMgr.popUpLayer, 2, !0, 1, function() {
l.WebSocketFactory.closeSocket();
});
});
this.netState = 1;
};
t.prototype.closeConnect = function() {
this.netState = 0;
i.Net.handCloseNetWork();
};
t.prototype.getName = function() {
return this.name;
};
t.prototype.setSceneId = function(t) {
this.sceneId = t;
};
t.prototype.setConnectState = function(t) {
this.curSocketState = t;
};
return t;
}();
o.ActiveSingle = new c();
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../net/Net": "Net",
"./../WorldChatModel": "WorldChatModel",
"./WebSocketFactory": "WebSocketFactory"
} ],