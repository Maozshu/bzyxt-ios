WebSocketFactory: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e9474M2N9dKSq+FLrJRO8Q8", "WebSocketFactory");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WebSocketFactory = void 0;
var i = t("./ChatSocketSingle"), n = t("./MountSocketSingle"), r = t("./CrossServerSingle"), a = t("./TeamSocketSingle"), s = t("./CrossSTeamSingle"), l = t("./SchoolSingle"), c = t("./SchoolSquareSingle"), p = t("./WuLinAssemblySingle"), h = t("./ActiveSingle"), u = t("./CrossChatSingle"), f = function() {
function t() {
this.socketMgr = null;
this.socketNetMap = {};
}
t.prototype.init = function() {
this.socketMgr = null;
this.socketNetMap = {
chat: null,
mount: null,
crossServer: null,
team: null,
crossSTeam: null
};
this.socketNetMap.chat = i.ChatSocketSingle;
this.socketNetMap.CrossChat = u.CrossChatSingle;
this.socketNetMap.mount = n.MountSocketSingle;
this.socketNetMap.crossServer = r.CrossServerSingle;
this.socketNetMap.team = a.TeamSocketSingle;
this.socketNetMap.crossSTeam = s.CrossSTeamSingle;
this.socketNetMap.school = l.SchoolSingle;
this.socketNetMap.schoolSquare = c.SchoolSquareSingle;
this.socketNetMap.wulinAssembly = p.WulinAssemblySingle;
this.socketNetMap.active = h.ActiveSingle;
};
t.prototype.createSocketObject = function(t, e) {
this.socketMgr = this.socketNetMap[t];
void 0 === e && (e = 0);
this.socketMgr.netState = e;
this.reconnectSocket();
};
t.prototype.reconnectSocket = function() {
this.socketMgr && this.socketMgr.connectWork();
};
t.prototype.successConnect = function(t) {
void 0 === t && (t = !1);
t || this.socketMgr && this.socketMgr.successConnect();
};
t.prototype.closeSocket = function() {
this.socketMgr && this.socketMgr.closeConnect();
this.socketMgr = null;
};
t.prototype.setConnectStateValue = function(t) {
this.socketMgr && this.socketMgr.setConnectState(t);
};
t.prototype.setNetSceneID = function(t) {
this.socketMgr && this.socketMgr.setSceneId(t);
};
t.prototype.cleanSocketMgr = function() {
this.socketMgr = null;
};
t.prototype.reconnectFailed = function(t) {
t && this.socketMgr && this.socketMgr.connectFailed ? this.socketMgr.connectFailed() : t();
};
t.prototype.isCrossChat = function() {
return this.socketMgr && "CrossChat" == this.socketMgr.name;
};
return t;
}();
o.WebSocketFactory = new f();
cc._RF.pop();
}, {
"./ActiveSingle": "ActiveSingle",
"./ChatSocketSingle": "ChatSocketSingle",
"./CrossChatSingle": "CrossChatSingle",
"./CrossSTeamSingle": "CrossSTeamSingle",
"./CrossServerSingle": "CrossServerSingle",
"./MountSocketSingle": "MountSocketSingle",
"./SchoolSingle": "SchoolSingle",
"./SchoolSquareSingle": "SchoolSquareSingle",
"./TeamSocketSingle": "TeamSocketSingle",
"./WuLinAssemblySingle": "WuLinAssemblySingle"
} ],