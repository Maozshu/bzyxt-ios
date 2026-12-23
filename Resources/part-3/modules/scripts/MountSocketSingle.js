MountSocketSingle: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "5624av+ZrJCw6TV+wuZCz2k", "MountSocketSingle");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MountSocketSingle = void 0;
var i = t("../../net/Net"), n = t("./../WorldChatModel"), r = t("../../mgrs/BundleMgr"), a = t("../../mgrs/LayerMgr"), s = t("../../core/ui/mgrs/PopUpMgr"), l = t("./WebSocketFactory"), c = function() {
function t() {
this.name = "mount";
this.netState = 0;
this.curSocketState = 0;
this.sceneId = 0;
this.name = "mount";
this.netState = 0;
this.curSocketState = 0;
this.sceneId = 0;
}
t.prototype.connectWork = function() {
if (i.Net.isInit) {
r.default.prefabs.load("huashan/ChooseLine", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("SelectChannelUI");
s.PopUpMgr.addPopUp(o, a.LayerMgr.popUpLayer, 2, !0, 1, function() {
cc.log("关闭退出websoket");
l.WebSocketFactory.closeSocket();
});
});
this.netState = 1;
} else i.Net.connectWebSocket();
};
t.prototype.reconnectWork = function() {
1 == n.WorldChatModel.curChatType ? n.WorldChatModel.reqOpenChatChannel("WorldChannel") : 2 == n.WorldChatModel.curChatType ? n.WorldChatModel.reqOpenChatChannel("PrivateChannel") : 1e3 == n.WorldChatModel.curChatType ? n.WorldChatModel.reqOpenChatChannel("SceneChannel") : 2e3 == n.WorldChatModel.curChatType && n.WorldChatModel.reqOpenChatChannel("TeamChannel");
};
t.prototype.successConnect = function() {
if (0 == this.netState) {
r.default.prefabs.load("huashan/ChooseLine", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("SelectChannelUI");
s.PopUpMgr.addPopUp(o, a.LayerMgr.popUpLayer, 2, !0, 1, function() {
cc.log("关闭退出websoket");
l.WebSocketFactory.closeSocket();
});
});
this.netState = 1;
} else this.reconnectWork();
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
o.MountSocketSingle = new c();
cc._RF.pop();
}, {
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../mgrs/BundleMgr": "BundleMgr",
"../../mgrs/LayerMgr": "LayerMgr",
"../../net/Net": "Net",
"./../WorldChatModel": "WorldChatModel",
"./WebSocketFactory": "WebSocketFactory"
} ],