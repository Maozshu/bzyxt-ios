CrossChatSingle: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "1f510S643pIFLnoK2Z6+6qT", "CrossChatSingle");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.CrossChatSingle = void 0;
var i = t("../../core/events/MessageCenter"), n = t("../../net/Net"), r = t("./../WorldChatModel"), a = t("../../utils/EvName"), s = t("../CrossServiceModel"), l = function() {
function t() {
this.name = "CrossChat";
this.netState = 0;
this.curSocketState = 0;
this.name = "CrossChat";
this.netState = 0;
this.curSocketState = 0;
}
t.prototype.connectWork = function() {
n.Net.isInit || n.Net.connectWebSocket();
};
t.prototype.reconnectWork = function() {
switch (r.WorldChatModel.curChatType) {
case 1:
r.WorldChatModel.reqOpenChatChannel("WorldChannel");
break;

case 2:
r.WorldChatModel.reqOpenChatChannel("DoubleMajorChannel");
}
};
t.prototype.successConnect = function() {
if (0 == this.netState) {
this.netState = 1;
if (s.CrossServiceModel.isHaveChatMain) {
i.MessageCenter.dispatch(a.EvName.OPEN_CROSS_CHAT);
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
o.CrossChatSingle = new l();
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../net/Net": "Net",
"../../utils/EvName": "EvName",
"../CrossServiceModel": "CrossServiceModel",
"./../WorldChatModel": "WorldChatModel"
} ],