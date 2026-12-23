ChatSocketSingle: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "cc314a76q9D26q/5uEtYntf", "ChatSocketSingle");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ChatSocketSingle = void 0;
var i = t("../../core/events/MessageCenter"), n = t("../../net/Net"), r = t("./../WorldChatModel"), a = t("../../utils/EvName"), s = t("../../models/ChatVSFightModel"), l = t("../CrossServiceModel"), c = function() {
function t() {
this.name = "chat";
this.netState = 0;
this.curSocketState = 0;
this.name = "chat";
this.netState = 0;
this.curSocketState = 0;
}
t.prototype.connectWork = function() {
if (n.Net.isInit) {
s.ChatVSFightModel.reqLoadRoleWorldData(s.ChatVSFightModel.roleUniqueId);
i.MessageCenter.dispatch(a.EvName.OPEN_NORMAL_CHAT_EVENT, 0);
} else n.Net.connectWebSocket();
};
t.prototype.reconnectWork = function() {
1 == r.WorldChatModel.curChatType ? r.WorldChatModel.reqOpenChatChannel("WorldChannel") : 2 == r.WorldChatModel.curChatType ? r.WorldChatModel.reqOpenChatChannel("PrivateChannel") : 1e3 == r.WorldChatModel.curChatType ? r.WorldChatModel.reqOpenChatChannel("SceneChannel") : 2e3 == r.WorldChatModel.curChatType && r.WorldChatModel.reqOpenChatChannel("TeamChannel");
};
t.prototype.successConnect = function() {
if (0 == this.netState) {
this.netState = 1;
if (l.CrossServiceModel.isHaveChatMain) {
i.MessageCenter.dispatch(a.EvName.BACK_LOCAL_CHAT);
r.WorldChatModel.reqOpenChatChannel("WorldChannel");
} else i.MessageCenter.dispatch(a.EvName.OPEN_NORMAL_CHAT_EVENT, 0);
} else this.reconnectWork();
};
t.prototype.closeConnect = function() {
this.netState = 0;
n.Net.handCloseNetWork();
};
t.prototype.getName = function() {
return this.name;
};
t.prototype.setSceneId = function() {};
t.prototype.setConnectState = function() {};
return t;
}();
o.ChatSocketSingle = new c();
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../models/ChatVSFightModel": "ChatVSFightModel",
"../../net/Net": "Net",
"../../utils/EvName": "EvName",
"../CrossServiceModel": "CrossServiceModel",
"./../WorldChatModel": "WorldChatModel"
} ],