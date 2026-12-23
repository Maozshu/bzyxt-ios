SchoolSquareSingle: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2f1fcmIXIFEJpCXF/U3PvH0", "SchoolSquareSingle");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SchoolSquareSingle = void 0;
var i = t("../../net/Net"), n = t("../SchoolSquareModel"), r = t("../WorldChatModel"), a = function() {
function t() {
this.name = "schoolSquare";
this.netState = 0;
this.curSocketState = 0;
this.name = "schoolSquare";
this.netState = 0;
this.curSocketState = 0;
}
t.prototype.connectWork = function() {
if (i.Net.isInit) {
this.netState = 1;
n.SchoolSquareModel.reqEnterMapByMapID();
} else i.Net.connectWebSocket();
};
t.prototype.reconnectWork = function() {};
t.prototype.successConnect = function() {
if (0 == this.netState) {
this.netState = 1;
n.SchoolSquareModel.reqEnterMapByMapID();
} else 1 == this.curSocketState ? n.SchoolSquareModel.reqEnterMapByMapID() : 2 == this.curSocketState ? 1 == r.WorldChatModel.curChatType ? r.WorldChatModel.reqOpenChatChannel("WorldChannel") : 2 == r.WorldChatModel.curChatType ? r.WorldChatModel.reqOpenChatChannel("PrivateChannel") : 1e3 == r.WorldChatModel.curChatType && r.WorldChatModel.reqOpenChatChannel("SceneChannel") : n.SchoolSquareModel.reqEnterMapByMapID();
};
t.prototype.closeConnect = function() {
this.netState = 0;
this.curSocketState = 0;
i.Net.handCloseNetWork();
};
t.prototype.getName = function() {
return this.name;
};
t.prototype.setSceneId = function() {};
t.prototype.setConnectState = function() {};
return t;
}();
o.SchoolSquareSingle = new a();
cc._RF.pop();
}, {
"../../net/Net": "Net",
"../SchoolSquareModel": "SchoolSquareModel",
"../WorldChatModel": "WorldChatModel"
} ],