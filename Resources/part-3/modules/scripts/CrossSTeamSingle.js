CrossSTeamSingle: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "926fbJXS/FAx61I5ypOh7vH", "CrossSTeamSingle");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.CrossSTeamSingle = void 0;
var i = t("../../net/Net"), n = t("./../MultiPlayerModel"), r = t("./../SServerFightModel"), a = t("./WebSocketModel"), s = t("../../models/WorldChatModel"), l = function() {
function t() {
this.name = "crossSTeam";
this.netState = 0;
this.curSocketState = 0;
this.sceneId = 0;
this.name = "crossSTeam";
this.netState = 0;
this.curSocketState = 0;
}
t.prototype.connectWork = function() {
if (i.Net.isInit) {
n.MultiPlayerModel.reqEnterMapScene(r.SServerFightModel.sceneID, 1);
this.netState = 1;
} else i.Net.connectWebSocket();
};
t.prototype.reconnectWork = function() {};
t.prototype.successConnect = function() {
if (0 == this.netState) {
this.netState = 1;
0 == a.WebSocketModel.teamID && n.MultiPlayerModel.reqEnterMapScene(r.SServerFightModel.sceneID, 1);
} else if (0 == this.curSocketState) n.MultiPlayerModel.reqEnterMapScene(r.SServerFightModel.sceneID, 1); else if (2 == this.curSocketState) {
1 == s.WorldChatModel.curChatType ? s.WorldChatModel.reqOpenChatChannel("WorldChannel") : 2 == s.WorldChatModel.curChatType ? s.WorldChatModel.reqOpenChatChannel("PrivateChannel") : 1e3 == s.WorldChatModel.curChatType ? s.WorldChatModel.reqOpenChatChannel("SceneChannel") : 2e3 == s.WorldChatModel.curChatType && s.WorldChatModel.reqOpenChatChannel("TeamChannel");
n.MultiPlayerModel.reqJoinMap(this.sceneId);
}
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
o.CrossSTeamSingle = new l();
cc._RF.pop();
}, {
"../../models/WorldChatModel": "WorldChatModel",
"../../net/Net": "Net",
"./../MultiPlayerModel": "MultiPlayerModel",
"./../SServerFightModel": "SServerFightModel",
"./WebSocketModel": "WebSocketModel"
} ],